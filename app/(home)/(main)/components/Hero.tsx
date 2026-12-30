import { Button } from '@/components/ui/button'
import { Brush } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const Hero = () => {
  return (
    <div className="w-full min-h-80 md:h-111 flex flex-col-reverse sm:flex-row bg-rose-200 gap-2 p-4 rounded-md relative">
        <div className="flex-1 w-full flex flex-col gap-y-3 h-full justify-center">
          <h1 className="text-foreground text-2xl md:text-4xl text-center md:text-start font-semibold">
            آنلاین شاپ کاستومی
          </h1>
          <p className="text-muted-foreground text-sm md:text-base line-clamp-3 text-center md:text-start  max-w-100">
            آنلاین شاپ کاستومی محصولات متنوعی داره و این امکان رو بهتون میده
            خودتون رنگ و طرح و نوشته ی روی محصولات رو انتخاب کنید
          </p>
          <div className="flex items-center flex-wrap justify-center  gap-2">
            <Button
              className={
                "bg-rose-800  h-10 flex-1  text-background text-sm md:text-base"
              }
            >
              <Brush className="w-4 h-4 " />
              <span>شروع طراحی</span>
            </Button>
            <Button
              variant={"outline"}
              className={
                "border-rose-800 flex-1  h-10  text-rose-800 text-sm md:text-base"
              }
            >
              <span>دیدن محصولات</span>
            </Button>
          </div>
        </div>
        <div className="flex-1 p-8 px-5 rounded-lg bg-pink-100 w-full h-full">
          <div className="w-full h-full min-w-60 min-h-60 relative">
            <div className="w-full h-full relative">
              <div className="top-[45%] absolute left-0 right-0 flex items-center justify-center md:gap-x-5">
                <div className="min-w-15 min-h-15 flex items-center justify-center   z-49">
                  <Image
                    className="object-cover"
                    width={50}
                    height={60}
                    src={"/img/goll4 1.png"}
                    alt=""
                  />
                </div>
                <div className="min-w-15 min-h-15 flex items-center justify-center   z-49">
                  <Image
                    className="object-cover"
                    width={50}
                    height={60}
                    src={"/img/goll 1.png"}
                    alt=""
                  />
                </div>
                <div className="min-w-15 min-h-15  flex items-center justify-center z-49">
                  <Image
                    className="object-cover"
                    width={50}
                    height={60}
                    src={"/img/goll2 1.png"}
                    alt=""
                  />
                </div>
              </div>
              <div className="w-full h-fw-full absolute inset-0">
                <Image
                  preload
                  src={"/img/3 girls 1.png"}
                  alt=""
                  fill
                  // placeholder="blur"
                  sizes="50%"
                  className="object-cover rounded-md"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

export default Hero
