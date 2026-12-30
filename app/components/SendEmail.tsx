import React from "react";

const SendEmail = () => {
  return (
    <div className="hidden md:flex flex-col  justify-center gap-y-2">
      <p className="text-white text-sm ">
        برای دریافت آخرین اخبار و تخفیف های جدید،ایمیل خود را وارد نمایید
      </p>
      <div className="flex items-center justify-center gap-2">
        <input
          type="email"
          placeholder="ایمیل شما"
          className="rounded-md p-2 outline-none text-white border-2  w-full border-zinc-300 placeholder:text-white"
        />
        <button className="h-10 w-20 rounded-3xl bg-rose-600 flex items-center justify-center text-white text-md font-semibold">
            ثبت
        </button>
      </div>
    </div>
  );
};

export default SendEmail;
