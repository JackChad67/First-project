import React from 'react'

function Card({img1,img2,img3,text}) {
  return (
    <div className="">
        <div className="flex justify-center items-center py-5">
            <div className="text-3xl font-bold uppercase">{text}</div>
        </div>
        <div className="flex justify-between items-center px-10 py-5 ">
            <div className="border rounded-3xl py-5 px-10 bg-red-500  hover:scale-105 duration-300">
                <img className='w-60 rounded-2xl' src={img1} alt="" />
            </div>
            <div className="border rounded-3xl py-5 px-10 bg-sky-500  hover:scale-105 duration-300">
                <img className='w-60 rounded-2xl' src={img2} alt="" />
            </div>
            <div className="border rounded-3xl py-5 px-10 bg-pink-500  hover:scale-105 duration-300">
                <img className='w-60 rounded-2xl' src={img3} alt="" />
            </div>
        </div>
    </div>
  )
}

export default Card