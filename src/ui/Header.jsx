import { RxPerson } from "react-icons/rx";
import { IoSearch } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { IoMenu } from "react-icons/io5";
import { SiGooglegemini } from "react-icons/si";
import { BsPerson } from "react-icons/bs";
import Header1 from './component/Header1'


function Header() {
  return (
     <header className="fixed  top-0 left-0 z-50 w-full">
        <div className="relative backdrop-blur-sm  bg-neutral-100/80 py-5 px-8 flex justify-between items-center">
          <div className="flex gap-6 text-sm items-center ">
            <a className="text-xl" href="">
              <IoMenu />
            </a>
            <a className="hover:opacity-75" href="">
              Home
            </a>
            <a className="hover:opacity-75" href="">
              Products
            </a>
            <a className="hover:opacity-75" href="">
              The power of every thread
            </a>
            <a className="hover:opacity-75 underline" href="">
              Shop
            </a>
            <a className="hover:opacity-75" href="">
              Info
            </a>
          </div>
          <div className="flex items-center gap-4 text-xl">
            <a className="hover:opacity-75" href="">
              <BsPerson className="text-2xl" />
            </a>
            <a className="hover:opacity-75" href="">
              <IoSearch />
            </a>
            <a className="hover:opacity-75" href="">
              <FaRegHeart />
            </a>
            <a className="hover:opacity-75" href="">
              <HiOutlineShoppingCart />
            </a>
          </div>

          <div className="absolute  top-0 left-1/2 -translate-x-1/2  mt-3.5">
            <SiGooglegemini className="text-3xl" />
          </div>
        </div>

      </header>

      
)
}

export default Header