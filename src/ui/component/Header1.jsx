import React from 'react'

function Header1({a,b,c,d,e,f}) {
  return (
    <>
        <header className="fixed   w-full">
                <div className=" backdrop-blur-sm  bg-neutral-100/80 py-5 px-8 flex justify-between items-center">
                  <div className="flex gap-6 text-sm items-center ">
                    <a className="text-xl" href="">
                        {f}
                    </a>
                    <a className="hover:opacity-75 " href="">
                        {a}
                    </a>
                    <a className="hover:opacity-75 " href="">
                        {b}
                    </a>
                    <a className="hover:opacity-75 " href="">
                        {c}
                    </a>
                    <a className="hover:opacity-75  underline" href="">
                        {d}
                    </a>
                    <a className="hover:opacity-75 " href="">
                        {e}
                    </a>
                  </div>
                  
                </div>
        </header>
    </>
  )
}

export default Header1