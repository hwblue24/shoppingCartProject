import { useState } from "react";
const Home = () => {

  const [homePageImg, setHomePageImage] = useState("https://plus.unsplash.com/premium_photo-1744954006511-5c200f95875d?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")


  return (
    <div className="flex flex-col items-center gap-5">
      <div>
        <img className = "size-140"
        src={homePageImg}/>
      </div>
      <div className="bg-black text-lg text-white w-full flex justify-center">
          Established 2026 H+D 
        </div>
    </div>
  );
};

export default Home;
