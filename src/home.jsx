import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
gsap.registerPlugin(useGSAP, DrawSVGPlugin);

const Home = () => {
  useGSAP (() => {
    

  })
  

  return (
    <div className="flex flex-col items-center gap-5">
          
   


      <div className="bg-black text-lg text-white w-full flex justify-center">
        Established 2026 H+D
      </div>
    </div>
  );
};

export default Home;
