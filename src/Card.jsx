function Card({children, myColor, myText}) {
  return (
    <div className="w-58 h-64 bg-gray-200 flex flex-col">
        {children}
        <button className={`block w-full p-2 mt-auto ${myColor}`}>{myText}</button>
    </div>
  )
}

export default Card