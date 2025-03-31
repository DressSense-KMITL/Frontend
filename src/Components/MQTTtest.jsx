import mqtt from "mqtt";
import React, { useEffect, useState } from "react";

const [client, setClient] = useState(null);
const mqttConnect = (host, mqttOption) => {
  setConnectStatus("Connecting");
  setClient(mqtt.connect(host, mqttOption));
};

useEffect(() => {
  if (client) {
    console.log(client);
    client.on("connect", () => {
      setConnectStatus("Connected");
    });
    client.on("error", (err) => {
      console.error("Connection error: ", err);
      client.end();
    });
    client.on("reconnect", () => {
      setConnectStatus("Reconnecting");
    });
    client.on("message", (topic, message) => {
      const payload = { topic, message: message.toString() };
      setPayload(payload);
    });
  }
}, [client]);

const mqttSub = (subscription) => {
  if (client) {
    const { topic, qos } = subscription;
    client.subscribe(topic, { qos }, (error) => {
      if (error) {
        console.log("Subscribe to topics error", error);
        return;
      }
      setIsSub(true);
    });
  }
};

const mqttUnSub = (subscription) => {
  if (client) {
    const { topic } = subscription;
    client.unsubscribe(topic, (error) => {
      if (error) {
        console.log("Unsubscribe error", error);
        return;
      }
      setIsSub(false);
    });
  }
};

const mqttPublish = (context) => {
  if (client) {
    const { topic, qos, payload } = context;
    client.publish(topic, payload, { qos }, (error) => {
      if (error) {
        console.log("Publish error: ", error);
      }
    });
  }
};

const mqttDisconnect = () => {
  if (client) {
    client.end(() => {
      setConnectStatus("Disconnected");
    });
  }
};

const mqttTest = () => {
  return (
    <div>
      <button onClick={() => mqttConnect("mqtt://broker.emqx.io:1883", {})}>
        Connect MQTT
      </button>

      <button onClick={() => mqttSub({ topic: "test/topic", qos: 0 })}>
        Subscribe Topic
      </button>

      <button
        onClick={() =>
          mqttPublish({ topic: "test/topic", qos: 0, payload: "Hello MQTT" })
        }
      >
        Publish Message
      </button>

      <button onClick={() => mqttUnSub({ topic: "test/topic" })}>
        Unsubscribe
      </button>

      <button onClick={mqttDisconnect}>Disconnect</button>
    </div>
  );
};

export default mqttTest;
