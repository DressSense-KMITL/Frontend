import React, { useState, useEffect } from "react";

const PUBLISH_TOPIC = "dresssense/24ec4a309b3c/"; // ✅ Topic MQTT

const Pubbtn = ({ client, topic, status }) => {

  // ✅ โหลดค่าจาก localStorage ตอนเปิดหน้าใหม่

  useEffect(() => {
    console.log(status);
  },[status])

  const handleClick = () => {
    console.log("🔘 Button clicked!");
    const pubtopic = `${PUBLISH_TOPIC}${topic}/cmd_t`; // ✅ Topic ที่ใช้ publish

  const newStatus = localStorage.getItem(topic) == 'ON' ? 'OFF' : 'ON';  
  console.log(newStatus);

    console.log(`📤 Sending "${newStatus}" to topic: ${pubtopic}`);
    client.publish(pubtopic, newStatus, { qos: 0 }, (err) => {
      if (err) {
        console.error("❌ Publish error:", err);
      } else {
        console.log(`✅ Published: "${newStatus}" to ${pubtopic}`);
      }
    });
  };

  return (
    <button
      className={`w-auto p-8 rounded-xl ${
        status === "ON" ? "bg-[#22a463] hover:bg-[#1c834f]" : "bg-[#a42255] hover:bg-[#801b42]"
      } text-white transition-all`}
      onClick={handleClick}
    >
      {status}
    </button>
  );
};

export default Pubbtn;
