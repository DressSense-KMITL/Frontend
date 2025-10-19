import React, { useEffect, useState } from "react";
import mqtt from "mqtt";
import { data } from "react-router";
import Pubbtn from "./publishbtn";

const mac_dresssense = "543204336d40";
// ✅ เปลี่ยนเป็นค่าจริงจาก HiveMQ Cloud
const MQTT_BROKER = "ws://ws.dresssense.in.th/mqtt";
const MQTT_USERNAME = "dresssense"; // ใส่ Username ที่สมัคร
const MQTT_PASSWORD = "dresssense"; // ใส่ Password ที่สมัคร
const TOPIC = "dresssense/543204336d40/+/stat_t";
const PUBLISH_TOPIC = "dresssense/543204336d40/"; // ส่งข้อมูล

let client; // เก็บ MQTT client
var messageData;
const MqttComponent = () => {
  const [message, setMessage] = useState(() => {
    // โหลดค่าล่าสุดจาก localStorage (ถ้ามี)
    return localStorage.getItem("mqttMessage") || "";
  });
  const [sendMessage, setSendMessage] = useState(""); // ข้อความที่ต้องการส่ง

  const [state, setState] = useState({
    ventilation: localStorage.getItem("ventilation"),
    uv: localStorage.getItem("uv"),
    ozone: localStorage.getItem("ozone"),
  })

  // ✅ เชื่อมต่อโดยใช้ Username/Password
  client = mqtt.connect(MQTT_BROKER, {
    clientId: "react-client-" + Math.random().toString(16).substr(2, 8),
    username: MQTT_USERNAME,
    password: MQTT_PASSWORD,
    clean: true,
    reconnectPeriod: 1000,
    protocolVersion: 4,
  });
  useEffect(() => {
    client.on("connect", () => {
      console.log("✅ Connected to Dresssense MQTT Cloud");
      client.subscribe(TOPIC, (err) => {
        if (!err) {
          console.log(`📡 Subscribed to topic: ${TOPIC}`);
        } else {
          console.error("❌ Subscribe error:", err);
        }
      });
    });

    client.on("message", (topic, payload) => {
      console.log(`📩 Received message: ${payload.toString()}`);

      // ✅ เก็บ messageData ลง localStorage
      let arraytopic = topic.split("/");
      console.log(arraytopic);
      console.log(arraytopic[1]);
      console.log(arraytopic[2]);
      console.log(state);

      if (arraytopic[1] === mac_dresssense) {
        
        if (arraytopic[2] === "environment") {
          messageData = JSON.parse(payload.toString());
          localStorage.setItem("mqttMessage", JSON.stringify(messageData));
        } else if (arraytopic[2] === "particulatematter") {
          messageData = JSON.parse(payload.toString());
          localStorage.setItem("mqttMessage", JSON.stringify(messageData));
        } else if (arraytopic[2] === "ventilation") {
          localStorage.setItem("ventilation", `${payload.toString()}`);
          setState((state) => {
            return {
              ventilation: localStorage.getItem("ventilation"),
              uv: localStorage.getItem("uv"),
              ozone: localStorage.getItem("ozone"),          
            }
          })
        } else if (arraytopic[2] === "ozone") {
          localStorage.setItem("ozone", `${payload.toString()}`);
          setState((state) => {
            return {
              ventilation: localStorage.getItem("ventilation"),
              uv: localStorage.getItem("uv"),
              ozone: localStorage.getItem("ozone"),          
            }
          })
        } else if (arraytopic[2] === "uv") {
          localStorage.setItem("uv", `${payload.toString()}`);
          setState((state) => {
            return {
              ventilation: localStorage.getItem("ventilation"),
              uv: localStorage.getItem("uv"),
              ozone: localStorage.getItem("ozone"),          
            }
          })
        }
      }
      console.log(messageData);

      // ✅ อัพเดต state เพื่อแสดงผล
      setMessage(payload.toString());
    });

    client.on("error", (err) => {
      console.error("❌ MQTT Error:", err);
    });

    return () => {
      client.end(); // ปิดการเชื่อมต่อเมื่อ component ถูก unmount
    };
  }, []);
  return (
    <div className="flex flex-auto gap-8 justify-center items-center">
      <div className="flex flex-col w-[20%]">
        <div className="place-items-center">
          <h1 className="flex text-[20px] font-bold text-white">UV</h1>
          <h1 className="flex text-[20px] pb-4 font-bold text-white">State</h1>
        </div>
      <Pubbtn client={client} status={state.uv} topic="uv" />
      </div>
      <div className="flex flex-col w-[20%]">
      <div className="place-items-center">
          <h1 className="flex text-[20px] font-bold text-white">Ozone</h1>
          <h1 className="flex text-[20px] pb-4 font-bold text-white">State</h1>
        </div>
        <Pubbtn client={client} status={state.ozone} topic="ozone" />
      </div>
      <div className="flex flex-col w-[20%]">
      <div className="place-items-center">
          <h1 className="flex text-[20px] font-bold text-white">Ventilation</h1>
          <h1 className="flex text-[20px] pb-4 font-bold text-white">State</h1>
        </div>
        <Pubbtn client={client} status={state.ventilation} topic="ventilation" />
      </div>
    </div>
  );
};
export default MqttComponent;
