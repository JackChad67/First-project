import React from 'react'

function Normalcard({img,lorem}) {
  return (
    <>
        <div className="group relative    overflow-hidden  text-transparent">
            <img className=' w-full h-full' src={img} alt="" />
            <div className="absolute flex flex-col justify-end  group-hover:bg-black/75 group-hover:text-white p-20 top-0 left-0 w-full h-full">

            <div className="text-3xl ">{lorem}</div>
            </div>
        </div>
    </>
  )
}

export default Normalcard