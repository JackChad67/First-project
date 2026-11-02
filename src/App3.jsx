import Fourth2 from "./ui/component/Fourth2";
import Header2 from "./ui/component/Header2";
import Hero2 from "./ui/component/Hero2";
import Second2 from "./ui/component/Second2";
import Third2 from "./ui/component/Third2";
import Fith2 from "./ui/component/Fith2";
import Footer2 from "./ui/component/Footer2";
import Card from "./ui/component/Card";
import Card2 from "./ui/component/Card2";
function App () {
  return (
    <>
        <Header2 />
        <Hero2 />
        <Second2 />
        <Third2 />
        <Fourth2/>
        <Fith2 />
        <Footer2/>
        <Card
            img1={"https://i.pinimg.com/736x/b6/e8/9f/b6e89fe5eba9c61d8e83e1e3333aa55e.jpg"}
            img2={"https://i.pinimg.com/736x/a9/c1/f2/a9c1f2819d0b9180277251e5a6e3c756.jpg"}
            img3={"https://i.pinimg.com/736x/20/c9/7c/20c97c2edf06bf33306f08714d60430f.jpg"}
            text={"Three fantastic skins!"}
        />
        <Card2
            img1={"https://i.pinimg.com/736x/02/8d/2a/028d2a66fbe63ba13e2dc118aa1b9494.jpg"}
            text1={"Fredrinn"}
            text2={"Fredrinn Vance, known as the Rogue Appraiser, is a popular Fighter / Tank hero in Mobile Legends: Bang Bang (MLBB) who hails from Los Pecados in the Agelta Drylands. He is most commonly played as a high-sustainability utility jungler."}
            img2={"https://i.pinimg.com/736x/06/33/67/063367d50d87a2d68ea302d7cc341213.jpg"}
            text3={"Karrie"}
            text4={"Karrie, also known as the Lost Star, is a popular Marksman hero in Mobile Legends: Bang Bang (MLBB) famed for her ability to shred high-HP tanks and frontliners."}
        />

    </>
  )
}


export default App