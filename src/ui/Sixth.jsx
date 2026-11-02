import React from "react";
import Normalcard from "./component/Normalcard";

function Sixth() {
  return (
    <>
      <div className="h-32"></div>

      <footer className="bg-[#f7f6f3] px-[2.5%] pt-20 text-gray-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
          <div>
            <h2 className="text-sm tracking-[4px] mb-8">COMPANY</h2>
            <div className="flex flex-col gap-5">
              <a href="#" className="hover:text-gray-400">
                About Us
              </a>
              <a href="#" className="hover:text-gray-400">
                Contact
              </a>
              <a href="#" className="hover:text-gray-400">
                Careers
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-sm tracking-[4px] mb-8">HELP</h2>
            <div className="flex flex-col gap-5">
              <a href="#" className="hover:text-gray-400">
                FAQ's
              </a>
              <a href="#" className="hover:text-gray-400">
                Delivery Policy
              </a>
              <a href="#" className="hover:text-gray-400">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gray-400">
                Returns & Exchanges
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-sm tracking-[4px] mb-8">SHOP</h2>
            <div className="flex flex-col gap-5">
              <a href="#" className="hover:text-gray-400">
                Topwear
              </a>
              <a href="#" className="hover:text-gray-400">
                Outerwear
              </a>
              <a href="#" className="hover:text-gray-400">
                Pants
              </a>
              <a href="#" className="hover:text-gray-400">
                Accessories
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-sm tracking-[4px] mb-8">FOLLOW US</h2>

            <p className="leading-7 mb-6">
              Keep up-to-date with our latest things by following us on our
              social media channels.
            </p>

            <div className="flex gap-4">
              <a
                href=""
                className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-black hover:text-white"
              >
                f
              </a>

              <a
                href=""
                className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-black hover:text-white"
              >
                ◎
              </a>

              <a
                href=""
                className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-black hover:text-white"
              >
                in
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-300 min-h-20 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 NOVÆ</p>
          <p className="tracking-[4px]">MODERN ESSENTIALS</p>
        </div>
      </footer>
     
    </>
  );
}

export default Sixth;
