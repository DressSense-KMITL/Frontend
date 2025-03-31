import React from 'react';
import Nav from '../Components/Nav';
import Footer from '../Components/Footer';


function Home() {
  return (
    <div>
      <Nav />
      <div className="pb-32">
        <div className="h-screen w-full flex justify-center items-end">
          <div className="grid w-full h-[90%] md:grid-cols-2 md:grid-rows-2 gap-[22px] p-[22px]">
            
            <a href="#" className="col-span-1 row-span-1 md:row-span-2 rounded-xl bg-indigo-100 grid place-items-center overflow-hidden
                                  hover:scale-95 drop-shadow-md transition-all">

              <img className="max-w-[25%] max-h-[70%] object-cover relative md:right-0 right-[25%] md:top-[6%]" src="/pngwing.com.png" alt="Small Box"/>

              <div className="absolute top-[50%] left-[60%] md:top-[38%] md:left-[50%] transform -translate-x-1/2 -translate-y-1/2 
                  text-[3vw] font-bold text-black rounded-lg"
                  style={{fontFamily : "Poppins, sans-serif"}}>
                DressSense
              </div>

            </a>


            <a href="./Dashboard" className="col-span-1 row-span-1 rounded-xl bg-indigo-100 grid place-items-center overflow-hidden
                                  hover:scale-95 drop-shadow-md transition-all">

              <img className="max-w-[30%] max-h-[70%] object-cover relative right-[25%]" src="/dashboard.png" />

              <div className="absolute top-[50%] left-[67%] transform -translate-x-1/2 -translate-y-1/2 
                  text-[3vw] font-bold text-black rounded-lg"
                  style={{fontFamily : "Poppins, sans-serif"}}>
                Live Data & Control
              </div>

            </a>


            <a href="#" className="col-span-1 row-span-1 rounded-xl bg-indigo-100 grid place-items-center overflow-hidden
                                  hover:scale-95 drop-shadow-md transition-all">
              <img className="max-w-[30%] max-h-[70%] object-cover relative right-[25%]" src="/tie.png" />

              <div className="absolute top-[50%] left-[67%] transform -translate-x-1/2 -translate-y-1/2 
                  text-[3vw] font-bold text-black rounded-lg"
                  style={{fontFamily : "Poppins, sans-serif"}}>
                Go Beyond Cleanliness
              </div>

            </a>


          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Home;