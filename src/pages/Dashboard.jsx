import Nav from "../Components/Nav";
import React, { useState, useEffect } from "react";
import { AreaChart } from "recharts";
import PMchartComponent from "../Components/PMchart";
import TempChartComponent from "../Components/THchart";
import HumiChartComponent from "../Components/HumiChart";
import Timer from "../Components/Timer";
import devicesData from "../Components/Devices";
import mqtt from "mqtt"; // ✅ เพิ่ม MQTT
import MqttComponent from "../Components/MQTTcomponent";


function Dashboard() {
  const storedDevices = JSON.parse(localStorage.getItem("devices")) || [];
  const messageData = JSON.parse(localStorage.getItem("mqttMessage") || "{}");
  console.log(messageData.pm1); // ใช้ messageData ในโค้ดอื่นๆ ได้เลย
  console.log(messageData);
  // const Options = [
  //   { label: "Device 1", value: 1 },
  //   { label: "Device 2", value: 2 },
  //   { label: "Device 3", value: 3 },
  // ];

  const [ThisDevice, setThisDevice] = useState(devicesData[0]);

  // อัปเดตข้อมูล PM ทุก 10 วินาที
  useEffect(() => {
    const interval = setInterval(() => {
      const updatedMessageData = JSON.parse(localStorage.getItem("mqttMessage") || "{}");
      
      setThisDevice((prevDevice) => ({
        ...prevDevice,
        PMdata: [
          ...prevDevice.PMdata.slice(-5), // เก็บแค่ 5 ค่าเก่าสุด
          {
            timestamp: Date.now(),
            PM1: updatedMessageData.pm1 || 0,
            PM25: updatedMessageData.pm25 || 0,
            PM10: updatedMessageData.pm10 || 0
          } 
        ]
      }));
    }, 10000); // อัปเดตทุก 10 วินาที

    return () => clearInterval(interval);
  }, []);

  // อัปเดตข้อมูล temp ทุก 10 วินาที
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //       setThisDevice((prevDevice) => ({
  //           ...prevDevice,
  //           temperatureData: prevDevice.temperatureData.map((entry, index) => ({
  //               timestamp: Date.now() - index * 60000, // อัปเดตเวลาปัจจุบัน
  //               temp: Math.floor(Math.random() * 401) + 100 // ค่าสุ่มระหว่าง 100 - 500
  //           }))
  //       }));
  //   }, 10000); // รีเฟรชทุก 10 วินาที

  //   return () => clearInterval(interval);
  // }, []);

  const Options = storedDevices.map((device) => {
    return { label: device.name, value: device.uniqueId };
  });

  function handleSelect(event) {
    const TarVar = event.target.value;
    //ThisDevice จะได้มาจาก database
    const ThisDevice = devicesData.filter((device) => {
      return device.deviceID === TarVar;
    })[0];

    setThisDevice((ThisValue) => {
      return (
        ThisDevice || {
          deviceID: "",
          temperatureData: [],
          humidityData: [],
          PMdata: [],
        }
      );
    });
  }

  return (
    <div>
      <Nav />

      <div className="h-screen w-full flex-col justify-end items-end">
        <div className="flex flex-col items-start justify-items-end pl-6 pt-24">
          <select
            className="form-select rounded p-1 text-[#ffffff] bg-slate-900"
            onChange={handleSelect}
          >
            <option>select device</option>
            {Options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid w-full h-[90%] md:grid-cols-3 md:grid-rows-2 gap-[22px] p-[22px]">
          <div
            className="col-span-1 row-span-1 md:row-span-2 rounded-xl bg-slate-900 grid place-items-center overflow-hidden
                                 drop-shadow-md transition-all"
          >
            <h4 className="fixed text-[24px] text-white right top-10 font-bold">
              PM Level
            </h4>
            <PMchartComponent PMdata={ThisDevice.PMdata} />
          </div>

          {/* <div
            className="col-span-1 row-span-1 rounded-xl bg-slate-900 grid place-items-center overflow-hidden
                                drop-shadow-md transition-all"
          >
            <h4 className="fixed text-[12px] text-white right top-4 font-bold">
              Temperature Level
            </h4>

            <TempChartComponent temperatureData={ThisDevice.temperatureData} />
          </div> */}

          <div
            className="col-span-1 row-span-1 rounded-xl bg-slate-900 flex justify-center items-center overflow-hidden
                                 drop-shadow-md transition-all"
          >
              <MqttComponent/>
            {/* <div className="flex flex-col justify-center items-center p-14">
              <h1 className="pb-8 text-[28px] font-bold text-white">UV State</h1>
              <button 
                className="bg-slate-600 text-white p-8 rounded-xl"
                onClick={() => publishMessage("uv")} // ✅ ใช้ฟังก์ชันข้ามไฟล์
              >
                
                  Toggle UV
              </button>
            </div>
            <div className="flex flex-col justify-center items-center p-10">
              <h1 className="pb-8 text-[28px] font-bold text-white">Ozone State</h1>
              <button className="bg-slate-600 text-white p-8 rounded-xl">
                ON
              </button>
            </div> */}
          </div>

          {/* <div
            className="col-span-1 row-span-1 rounded-xl bg-slate-900 grid place-items-center overflow-hidden
                                drop-shadow-md transition-all"
          >
            <h4 className="fixed text-[12px] text-white right top-4 font-bold">
              Humidity Level
            </h4>
            <HumiChartComponent humidityData={ThisDevice.humidityData} />
          </div> */}

          <div
            href="#"
            className="col-span-1 row-span-1 rounded-xl bg-slate-900 grid place-items-center overflow-hidden
                                drop-shadow-md transition-all"
          >
            <Timer />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
