import { Line } from "react-chartjs-2";
import { 
    Chart as ChartJS, 
    CategoryScale, 
    LinearScale, 
    PointElement, 
    LineElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";
import { lineChartData } from "./FakeData";

ChartJS.register(
    CategoryScale, 
    LinearScale, 
    PointElement, 
    LineElement,
    Title,
    Tooltip,
    Legend
);

export const LineGraph = () => {

    const options ={};

    const data ={};


    return <Line option={options} data={lineChartData} />
};