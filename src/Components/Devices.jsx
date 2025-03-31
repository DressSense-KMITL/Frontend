
// const generateRandomPMData = () => {
//     const data = [];
//     const now = Date.now();

//     for (let i = 0; i < 6; i++) { // เก็บข้อมูลย้อนหลัง 6 ค่า
//         data.push({
//             timestamp: now - i * 60000, // เวลาถอยหลังทีละ 1 นาที
//             PM: Math.floor(Math.random() * 401) + 100 // ค่าสุ่มระหว่าง 100 - 500
//         });
//     }
//     return data.reverse(); // ให้ค่าใหม่สุดอยู่ท้ายสุด
// };

const generateRandomtemperatureData = () => {
    const data = [];
    const now = Date.now();

    for (let i = 0; i < 6; i++) { // เก็บข้อมูลย้อนหลัง 6 ค่า
        data.push({
            timestamp: now - i * 60000, // เวลาถอยหลังทีละ 1 นาที
            temp: Math.floor(Math.random() * 401) + 100 // ค่าสุ่มระหว่าง 100 - 500
        });
    }
    return data.reverse(); // ให้ค่าใหม่สุดอยู่ท้ายสุด
};

const generateRandomhumidityData = () => {
    const data = [];
    const now = Date.now();

    for (let i = 0; i < 6; i++) { // เก็บข้อมูลย้อนหลัง 6 ค่า
        data.push({
            timestamp: now - i * 60000, // เวลาถอยหลังทีละ 1 นาที
            humi: Math.floor(Math.random() * 401) + 100 // ค่าสุ่มระหว่าง 100 - 500
        });
    }
    return data.reverse(); // ให้ค่าใหม่สุดอยู่ท้ายสุด
};




const getPMDataFromMessage = () => {
    const now = Date.now();

    return [{PM: messageData.pm1}, {PM: messageData.pm25}, {PM: messageData.pm10}]
}

const messageData = JSON.parse(localStorage.getItem("mqttMessage") || "{}");
console.log(messageData); // ใช้ messageData ในโค้ดอื่นๆ ได้เลย


const devicesData = [
    {
        deviceID: "wdwdwdwd",
        temperatureData: generateRandomtemperatureData(),

        humidityData: generateRandomhumidityData(),

        PMdata: getPMDataFromMessage()
    },

    {
        deviceID: "12121212",
        temperatureData: generateRandomtemperatureData(),

        humidityData: generateRandomhumidityData(),

        PMdata: getPMDataFromMessage() // ใช้ค่าที่สร้างแบบสุ่ม
    },

    // {
    //     deviceID: "",
    //     PM: [
    //         {PM1: ""},
    //         {PM25: ""},
    //         {PM10: ""}
    //     ],
    //     THP: [
    //         {Temperature: ""},
    //         {Humidity: ""},
    //         {Pressure: ""}
    //     ]
    // }
]

export default devicesData;