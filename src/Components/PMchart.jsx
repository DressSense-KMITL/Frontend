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

const PMchartComponent = ({ PMdata }) => {
  // แปลง timestamp ให้เป็น "HH:mm:ss"
  const formattedData = PMdata.map((entry) => ({
    time: moment(entry.timestamp).format("HH:mm:ss"), // ใช้เวลาปัจจุบัน
    PM1: entry.PM1,   // ✅ เพิ่ม PM1
    PM25: entry.PM25, // ✅ เพิ่ม PM2.5
    PM10: entry.PM10  // ✅ เพิ่ม PM10
}));

  // console.log(formattedData);

  return (
    <ResponsiveContainer width="90%" height="60%">
      <AreaChart
        width={500}
        height={400}
        data={formattedData}
        margin={{ right: 50, left: -5 }}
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
        //   angle={-20}
          textAnchor="start"
          tick={{ fill: "#ffffff" }}
        />
        <CartesianGrid strokeDasharray="5 5" />

        <Tooltip content={<CustomTooltip />} />
        <Legend />

        <Area
          type="monotone"
          dataKey="PM1"
          stroke="#2563eb"
          fill="#3b82f6"
          stackId="1"
        />

        <Area 
            type="monotone" 
            dataKey="PM25"
            stroke="#7c3aed"
            fill="#8b5cf6"
            stackId="1"
        />
        <Area 
            type="monotone" 
            dataKey="PM10"
            stroke="#7c3aed"
            fill="#e961f4"
            stackId="1"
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
            PM1: <span className="ml-2">{payload[0]?.value || "N/A"}</span>
          </p>
          <p className="text-sm text-indigo-400">
            PM2.5: <span className="ml-2">{payload[1]?.value || "N/A"}</span>
          </p>
          <p className="text-sm text-red-400">
            PM10: <span className="ml-2">{payload[2]?.value || "N/A"}</span>
          </p>
        </div>
      );
    }
  };
  

export default PMchartComponent;
