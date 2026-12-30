
import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/prisma";
import { verifyZarinPalPayment } from "@/actions/payment/zarinpal";


// export const runtime = "nodejs";
// export const dynamic = "force-dynamic";

function getRedirectUrl(path: string) {
  const appUrl = process.env.APP_URL;

  if (!appUrl) {
    throw new Error("APP_URL is missing.");
  }

  return new URL(path, appUrl);
}

export async function GET(request: NextRequest) {
  const authority =
    request.nextUrl.searchParams.get("Authority");

  const status =
    request.nextUrl.searchParams.get("Status");

  if (!authority) {
    return NextResponse.redirect(
      getRedirectUrl("/checkout"),
    );
  }

  const payment = await prisma.payment.findUnique({
    where: {
      authority,
    },
    include: {
      order: true,
    },
  });

  if (!payment) {
    return NextResponse.redirect(
      getRedirectUrl("/checkout"),
    );
  }

  const paymentUrl =
    `/checkout/payment/${encodeURIComponent(
      payment.order.orderNumber,
    )}`;

  const successUrl =
    `/checkout/success/${encodeURIComponent(
      payment.order.orderNumber,
    )}`;

  // Idempotency: callback may be called more than once.
  if (
    payment.status === "SUCCESS" &&
    payment.order.paymentStatus === "PAID"
  ) {
    return NextResponse.redirect(
      getRedirectUrl(successUrl),
    );
  }

  if (payment.status !== "PENDING") {
    return NextResponse.redirect(
      getRedirectUrl(
        payment.order.paymentStatus === "PAID"
          ? successUrl
          : paymentUrl,
      ),
    );
  }

  // User cancelled payment at the gateway.
  if (status !== "OK") {
    await prisma.$transaction([
      prisma.payment.updateMany({
        where: {
          id: payment.id,
          status: "PENDING",
        },
        data: {
          status: "CANCELLED",
          gatewayMessage: "Payment cancelled by user.",
        },
      }),

      prisma.order.updateMany({
        where: {
          id: payment.orderId,
          paymentStatus: "PENDING",
          status: "PENDING",
        },
        data: {
          paymentStatus: "FAILED",
        },
      }),
    ]);

    return NextResponse.redirect(
      getRedirectUrl(paymentUrl),
    );
  }

  try {
    // Always verify with ZarinPal server-to-server.
    const verification = await verifyZarinPalPayment(
      authority,
      payment.amountRial,
    );

    if (!verification.success) {
      await prisma.$transaction([
        prisma.payment.updateMany({
          where: {
            id: payment.id,
            status: "PENDING",
          },
          data: {
            status: "FAILED",
            gatewayMessage: verification.message,
          },
        }),

        prisma.order.updateMany({
          where: {
            id: payment.orderId,
            paymentStatus: "PENDING",
            status: "PENDING",
          },
          data: {
            paymentStatus: "FAILED",
          },
        }),
      ]);

      return NextResponse.redirect(
        getRedirectUrl(paymentUrl),
      );
    }

    // Persist the verified transaction atomically.
    await prisma.$transaction(async (tx) => {
      const updatedPayment = await tx.payment.updateMany({
        where: {
          id: payment.id,
          status: "PENDING",
        },
        data: {
          status: "SUCCESS",
          refId: verification.refId,
          verifiedAt: new Date(),
          gatewayMessage: verification.message,
        },
      });

      // Another callback may already have processed this payment.
      if (updatedPayment.count === 0) {
        return;
      }

      await tx.order.updateMany({
        where: {
          id: payment.orderId,
          paymentStatus: {
            not: "PAID",
          },
          status: "PENDING",
        },
        data: {
          paymentStatus: "PAID",
          paymentReference: verification.refId,
          paidAt: new Date(),
          status: "CONFIRMED",
        },
      });
    });

    // Re-read the order to make sure it was actually marked paid.
    const updatedOrder = await prisma.order.findUnique({
      where: {
        id: payment.orderId,
      },
      select: {
        paymentStatus: true,
        status: true,
      },
    });

    if (
      updatedOrder?.paymentStatus === "PAID" &&
      updatedOrder.status !== "CANCELLED"
    ) {
      return NextResponse.redirect(
        getRedirectUrl(successUrl),
      );
    }

    return NextResponse.redirect(
      getRedirectUrl(paymentUrl),
    );
  } catch (error) {
    console.error("ZarinPal Callback Error:", error);

    // Keep payment pending on temporary verification errors.
    // The callback can be retried without losing the authority.

    return NextResponse.redirect(
      getRedirectUrl(paymentUrl),
    );
  }
}
