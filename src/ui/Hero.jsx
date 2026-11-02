import Button from "./component/Button";

function Hero() {
  return (
    <section className="h-[90vh] relative border flex  items-center">
      <img
        className=" w-full h-full"
        src="https://i.pinimg.com/1200x/4f/9d/51/4f9d5155305b8605ada76cb3ed6ea7dc.jpg"
        alt=""
      />
      <div className="absolute top-0 left-0 size-full z-10  flex flex-col justify-center text-white  pt-10 px-10">
        <div className="    text-sm font-extrabold  uppercase">
          spring / summer 2026
        </div>
        <div className="  text-5xl w-96  font-extrabold">
          The power of every thread
        </div>
        <div className="w-96 my-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore.
        </div>

        <div className="flex gap-2 pt-2">
          <Button text="Shop the collection ➜" />
          <Button text="Learn More" />
          
        </div>
      </div>

      
    </section>
  );
}

export default Hero;
