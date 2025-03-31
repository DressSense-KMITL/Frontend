import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import { useNavigate } from "react-router-dom";

const Profile = () => {
    const navigate = useNavigate();
    const storedDevices = JSON.parse(localStorage.getItem("devices")) || [];
    console.log(storedDevices);
  return (
    <div>
      <Nav />
      <div className="flex flex-row w-auto h-[400px] bg-slate-900 items-center justify-start pt-12">
        <div className="flex w-[200px] h-[200px] rounded-full bg-white ml-24">
          <img src="" alt="" />
        </div>
        <div>
          <h1 className="flex text-white text-[52px] ml-24">User name</h1>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid w-full h-[50vh] md:grid-cols-4 md:grid-rows-2 gap-[22px] p-[22px] mb-40">
        {/* พื้นที่สำหรับกดไปหน้าอื่น (2 column, 2 row) */}
        <a href="#" className="col-span-2 row-span-2 rounded-xl bg-indigo-100 grid place-items-center overflow-hidden
                                hover:scale-95 drop-shadow-md transition-all">

            <img className="max-w-[30%] max-h-[70%] object-cover relative right-[25%]" src="/dashboard.png" />

            <div className="absolute top-[50%] left-[67%] transform -translate-x-1/2 -translate-y-1/2 
                text-[3vw] font-bold text-black rounded-lg"
                style={{fontFamily : "Poppins, sans-serif"}}>
              Live Data & Control
            </div>

          </a>

        {/* พื้นที่แสดง Device List และปุ่มเพิ่มอุปกรณ์ (1 column, 1 row) */}
        <div
          className="col-span-1 row-span-2 rounded-xl bg-indigo-200 grid place-items-center overflow-hidden
                drop-shadow-md transition-all"
        >
          <div className="flex-col">
            <h2 className="font-bold">Device List</h2>
            <div className="pt-4 justify-items-center">
              {storedDevices.map((device) => <div>{device.name}</div>)}
            </div>
          </div>
          <button className="mt-2 px-4 py-2 border bg-slate-900 text-white rounded-xl" onClick={() => navigate("/AddDevice")}>
            Add Device +
          </button>
        </div>

        {/* พื้นที่เปล่าทึบๆ ไม่ได้ใช้งาน (1 column, 2 row) */}
        <div className="col-span-1 row-span-2 rounded-xl bg-slate-900 overflow-hidden"></div>

        {/* ปุ่ม Logout (1 column, 1 row ต่อข้างล่าง)
        <div
          className="col-span-1 row-span-1 rounded-xl bg-red-400 grid place-items-center overflow-hidden
                hover:scale-95 drop-shadow-md transition-all"
        >
          <button className="px-6 py-3 bg-white text-red-600 font-bold rounded-md">
            Log Out
          </button>
        </div> */}

      </div>

      <Footer />
    </div>
  );
};

export default Profile;
