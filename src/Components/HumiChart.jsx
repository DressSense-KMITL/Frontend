'use client';
import { 
    AreaChart,
    Area,
    ResponsiveContainer,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from "recharts";
import moment from "moment";

const HumiChartComponent = ({humidityData}) => {
    // แปลง timestamp ให้เป็น "HH:mm:ss"
      const formattedData = humidityData.map((entry) => ({
        ...entry,
        time: moment(entry.timestamp).format("HH:mm"), // ใช้เวลาปัจจุบัน
      }));
    return (
        <ResponsiveContainer width="90%" height="80%">
            <AreaChart 
                width={500} 
                height={400} 
                data={formattedData}
                margin={{right: 30, top: 20}}
            >
                <YAxis 
                    tick={{ fill: "#ffffff" }}
                    domain={[0, 500]} // กำหนดให้ค่าอยู่ในช่วงหลักร้อย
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
                    dataKey="humi"
                    stroke="#7c3aed"
                    fill="#8b5cf6"
                    
                 />
            </AreaChart>
        </ResponsiveContainer>
    )
};

const CustomTooltip = ({active, payload, label}) => {
    if (active && payload && payload.length) {
        return (
            <div className="p-4 bg-slate-900 flex flex-col gap-4 rounded-md">
                <p className="text-medium text-lg text-[#ffffff]">{label}</p>

                <p className="text-sm text-indigo-400">
                    Humi:
                <span className="ml-2">{payload[0].value}%</span>
                </p>

            </div>
        )
    }
};

export default HumiChartComponent;