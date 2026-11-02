import Card from "./Card";

function Second() {
  return (
    <div className="min-h-screen mt-10 bg-white flex flex-col justify-center">
      <div className="flex flex-col justify-center items-center mt-20">
        <div className="text-2xl font-bold text-black uppercase">
          new products
        </div>
        <div className="">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. At natus
          sequi, magni atque. 
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-5 py-10 grid md:grid-cols-3  justify-center gap-20 bg-white">
        <Card
          p={"50000"}
          title={"NOVÆ Full Speed Cotton Shirt"}
          img={"cloth1.png"}
        ></Card>
        <Card
          p={"56000"}
          title={"NOVÆ Studio Overshirt"}
          img={"cloth2.png"}
        ></Card>
        <Card
          p={"75000"}
          title={"NOVÆ Human is Humaning Vol-5"}
          img={"cloth3.png"}
        ></Card>
      </div>
    </div>
  );
}

export default Second;
