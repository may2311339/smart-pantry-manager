import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

function ChartsSection({ items }) {
  const expired = items.filter(
    (item) => new Date(item.expiry) < new Date()
  ).length;

  const expiring = items.filter((item) => {
    const diff =
      (new Date(item.expiry) - new Date()) /
      (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 7;
  }).length;

  const fresh = items.length - expired - expiring;

  const pieData = {
    labels: ["Fresh", "Expiring", "Expired"],
    datasets: [
      {
        data: [fresh, expiring, expired],
        backgroundColor: [
          "#4CAF50",
          "#FFC107",
          "#F44336",
        ],
      },
    ],
  };

  const barData = {
    labels: ["Fresh", "Expiring", "Expired"],
    datasets: [
      {
        label: "Items",
        data: [fresh, expiring, expired],
        backgroundColor: [
          "#4CAF50",
          "#FFC107",
          "#F44336",
        ],
      },
    ],
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "30px",
        marginTop: "40px",
        justifyContent: "center",
        flexWrap: "wrap",
      }}
    >
      <div style={{ width: "320px" }}>
        <Pie data={pieData} />
      </div>

      <div style={{ width: "420px" }}>
        <Bar data={barData} />
      </div>
    </div>
  );
}

export default ChartsSection;
