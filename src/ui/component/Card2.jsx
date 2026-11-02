import React from 'react'

function Card2({img1,text1,text2,img2,text3,text4}) {
  return (
    <>
         <div class="min-h-screen  grid md:grid-cols-2 px-10 py-10 gap-10">
      <div
        class="flex flex-col border-2 bg-white rounded-3xl shadow-2xl shadow-red-900 hover:scale-105 duration-300"
      >
        <div class="flex justify-center items-center">
          <img
            class="w-72 py-8 rounded-2xl"
            src={img1}
            alt=""
          />
        </div>
        <div class="flex justify-center items-center text-2xl font-extrabold">
          <div class="">{text1}</div>
        </div>
        <div class="flex justify-center items-center py-5 text-2xl">
          <div class="w-96">
                {text2}
          </div>
        </div>
        <div className="flex flex-col py-4 px-20 ">

        <button className='py-3 px-8 border rounded-3xl bg-black text-white cursor-pointer'>Learn more</button>
        </div>
      </div>
      <div
        class="flex flex-col border-2 rounded-3xl shadow-2xl shadow-blue-400 bg-white hover:scale-105 duration-300"
      >
        <div class="flex justify-center items-center">
          <img
            className="w-80 py-8 rounded-2xl h-[580px]"
            src={img2}
            alt=""
          />
        </div>
        <div className="flex justify-center items-center text-2xl font-extrabold">
          <div class="">{text3}</div>
        </div>
        <div className="flex justify-center items-center py-5 text-2xl">
          <div class="w-96">
                {text4}
          </div>
        </div>
        <div className="flex flex-col pt-18.5 px-20 ">

        <button className='py-3 px-8 border rounded-3xl bg-black text-white cursor-pointer'>Learn more</button>
        </div>
      </div>
    </div>
    </>
  )
}

export default Card2