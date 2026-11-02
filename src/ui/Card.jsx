function Card({p, img, title}) {
  return (
    <div className="hover:scale-105 duration-300 group">
      <div className="relative">
        <img
        className="rounded-lg h-96 w-full object-cover"
        src={img}
        alt=""
      />
      <div className="absolute bottom-0 left-0 z-10 w-full p-2">

      <button className="py-2 px-5 w-full text-white font-semibold opacity-0 group-hover:opacity-100 hover:invert cursor-pointer duration-200 bg-black rounded-3xl ">
        Quick add
      </button>
      </div>
      </div>
      <div className="font-semibold pt-2">{title}</div>
      <div className="text-black text-sm pb-2">{p} mmk</div>
    </div>
  )
}

export default Card;
