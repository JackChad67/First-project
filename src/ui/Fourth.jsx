import React from "react";
import Card from "./Card";

function fourth() {
  return (
    <div>
      <div className="h-32 flex justify-center">
        <div className="flex flex-col gap-2 justify-center">
          <div className="flex justify-center text-2xl font-semibold">
            Sustainable Fashion Forward
          </div>
          <div className="">
            Experience sustainable fashion that's both stylish and socially
            responsible with our latest eco-friendly collection.
          </div>
        </div>
      </div>

      <div className="px-20  py-10 grid md:grid-cols-2 lg:grid-cols-4 gap-5 bg-white">
       <Card p={"50000"} title={"NOVÆ Full Speed Cotton Shirt"} img={"cloth1.png"}></Card>
       <Card p={"56000"} title={"NOVÆ Studio Overshirt"} img={"cloth2.png"}></Card>
       <Card p={"75000"} title={"NOVÆ Human is Humaning Vol-5"} img={"cloth3.png"}></Card>
       <Card p={"45000"} title={"NOVÆ Format 01 Cropped Tee"} img={"cloth4.png"}></Card>
      </div>
    </div>
  );
}

export default fourth;
