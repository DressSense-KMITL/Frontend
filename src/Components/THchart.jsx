"use client";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import moment from "moment";

const TempChartComponent = ({ temperatureData }) => {
  // แปลง timestamp ให้เป็น "HH:mm:ss"
 const formattedData = temperatureData.map((entry) => ({
     time: moment(entry.timestamp).format("HH:mm:ss"), // ใช้เวลาปัจจุบัน
     temp: entry.temp,   // ✅ เพิ่ม temp
     humi: entry.humi
  
 }));
  return (
    <ResponsiveContainer width="90%" height="80%">
      <AreaChart
        width={500}
        height={400}
        data={formattedData}
        margin={{ right: 40, top: 20 }}
      >
        <YAxis
          type="number"
          tick={{ fill: "#ffffff" }}
          domain={[
            (dataMin) => Math.max(0, dataMin - 10),  // ค่าต่ำสุดของ Y (ลดลง 10 หน่วย)
            (dataMax) => dataMax + 10  // ค่าสูงสุดของ Y (เพิ่มขึ้น 10 หน่วย)
          ]}
        />
        <XAxis
          dataKey="time"
          tickFormatter={(time) => time} // แสดงเวลาในแกน X
          // angle={-90}
          textAnchor="start"
          tick={{ fill: "#ffffff" }}
        />
        <CartesianGrid strokeDasharray="3 3" />

        <Tooltip content={<CustomTooltip />} />
        <Legend />

        <Area
          type="monotone"
          dataKey="temp"
          stroke="#2563eb"
          fill="#3b82f6"
        />

        <Area
          type="monotone"
          dataKey="humi"
          stroke="#2563eb"
          fill="#8b5cf6"
        />
        
      </AreaChart>
    </ResponsiveContainer>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-slate-900 flex flex-col gap-4 rounded-md">
        <p className="text-medium text-lg text-[#ffffff]">{label}</p>
        <p className="text-sm text-blue-400">
          Temp:
          <span className="ml-2">{payload[0].value}%</span>
        </p>
      </div>
    );
  }
};

export default TempChartComponent;
