import React from 'react'

function Fith() {
  return (
    <>
        <div className="h-32">
            <div className="flex flex-col justify-center items-center">
                <div className="text-2xl font-semibold">Visit Us</div>
                <div className="text-sm">Get ready to meet the new you by visiting our experience stores!</div>
                <div className="">See our <span className='underline'>store locations</span>.</div>
            </div>
        </div>

        <div className="p-10">
            <div className="Z-10  relative bg-amber-80">
                <img className='w-full h-[120vh] rounded-3xl' src="https://novae-clothing.vercel.app/_next/image?url=%2Fimages%2Fstore-interior.png&w=1920&q=75" alt="" />
                <div className="text-white text-4xl h-full flex justify-center  pt-4  absolute top-0 left-0 z-10 w-full">NOVÆ</div>
            </div>
        </div>
    </>
  ) 
}

export default Fith