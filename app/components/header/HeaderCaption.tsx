import { ThemeToggle } from '@/components/theme-toggle'
import React from 'react'

const HeaderCaption = () => {
  return (
    <div className='w-full min-h-10  bg-rose-950 flex items-center justify-between z-0 sticky top-0'>
      <div />
        <p className='text-white text-xs md:text-sm '>
            با عضویت در کاستومی، اولین سفارش خود را ” رایگان” تحویل بگیرید 
        </p>
         <ThemeToggle />
    </div>
  )
}

export default HeaderCaption
