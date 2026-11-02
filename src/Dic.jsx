function Dic({ children, HI }) {
  return (
    <>
      <div className="flex flex-col items-center w-fit">
        <div className={`size-20 rounded-full ${HI ? HI : "bg-orange-400"} flex items-center justify-center uppercase`}>
          {children}
        </div>
        <div className="w-2 h-20 bg-orange-700"></div>
      </div>
    </>
  );
}

export default Dic;


