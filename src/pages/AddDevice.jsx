import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";

const AddDevice = () => {
    const navigate = useNavigate();

    // State เก็บข้อมูลจากฟอร์ม
    const [deviceData, setDeviceData] = useState({
        name: "",
        sensor1: "",
        sensor2: "",
        sensor3: "",
        uniqueId: "",
    });

    // ฟังก์ชันอัปเดตค่าใน State
    const handleChange = (e) => {
        setDeviceData({ ...deviceData, [e.target.name]: e.target.value });
    };

    // ฟังก์ชันเมื่อกดปุ่มบันทึก
    const handleSubmit = (e) => {
        e.preventDefault();

        //To Do ส่งข้อมูลไปที่ backend และรอ ถ้า error ไม่ต้อง save item

        // เก็บข้อมูลลง Local Storage (หรือส่งไป Backend)
        const storedDevices = JSON.parse(localStorage.getItem("devices")) || [];
        localStorage.setItem("devices", JSON.stringify([...storedDevices, deviceData]));

        const UpdateDevice = [...storedDevices, deviceData];
        console.log(UpdateDevice);

        // กลับไปที่หน้า Profile
        navigate("/profile");
    };



    return (
        <div>
            <Nav />
            <div className="flex flex-col items-center justify-center min-h-screen pt-20">
                <h1 className="text-3xl font-bold mb-6 text-[#8b5cf6] pt-6">Add New Device</h1>
                <form onSubmit={handleSubmit} className="bg-slate-900 p-6 rounded-lg shadow-md w-96">
                    <label className="block mb-2 text-white pb-2">
                        Device Name:
                        <input type="text" name="name" value={deviceData.name} onChange={handleChange}
                            placeholder="Enter device name"
                            className="mt-2 block w-full px-4 py-3 bg-slate-800 rounded-xl text-white focus:ring-2 focus:ring-[#8b5cf6]" required />
                    </label>

                    <label className="block mb-2 text-white pb-2">
                        Sensor 1:
                        <input type="text" name="sensor1" value={deviceData.sensor1} onChange={handleChange}
                            placeholder="Enter sensor 1"
                            className="mt-2 block w-full px-4 py-3 bg-slate-800 rounded-xl text-white focus:ring-2 focus:ring-[#8b5cf6]" required />
                    </label>

                    <label className="block mb-2 text-white pb-2">
                        Sensor 2:
                        <input type="text" name="sensor2" value={deviceData.sensor2} onChange={handleChange}
                            placeholder="Enter sensor 2"
                            className="mt-2 block w-full px-4 py-3 bg-slate-800 rounded-xl text-white focus:ring-2 focus:ring-[#8b5cf6]" required />
                    </label>

                    <label className="block mb-2 text-white pb-2">
                        Sensor 3:
                        <input type="text" name="sensor3" value={deviceData.sensor3} onChange={handleChange}
                            placeholder="Enter sensor 3"
                            className="mt-2 block w-full px-4 py-3 bg-slate-800 rounded-xl text-white focus:ring-2 focus:ring-[#8b5cf6]" required />
                    </label>

                    <label className="block mb-4 text-white pb-2">
                        Unique ID:
                        <input type="text" name="uniqueId" value={deviceData.uniqueId} onChange={handleChange}
                            placeholder="Enter unique ID"
                            className="mt-2 block w-full px-4 py-3 bg-slate-800 rounded-xl text-white focus:ring-2 focus:ring-[#8b5cf6]" required />
                    </label>

                    <button type="submit"
                        className="w-full bg-[#8b5cf6] text-white py-2 rounded hover:opacity-70 transition">
                        Save Device
                    </button>
                </form>

                <button onClick={() => navigate("/profile")}
                    className="mt-4 text-[#8b5cf6] hover:opacity-70 mb-32">
                    Back to Profile
                </button>
            </div>

            <Footer />
        </div>
    );
};

export default AddDevice;
