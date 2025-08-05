import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const LiveWeatherChart = () => {
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: 'Temperature (°C)',
        data: [],
        borderColor: '#f87171',
        tension: 0.4,
      },
    ],
  });

  const fetchWeather = async () => {
    try {
      const res = await axios.get(
        'https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current_weather=true'
      );

      const time = new Date().toLocaleTimeString();
      const temp = res.data.current_weather.temperature;

      setChartData(prev => ({
        ...prev,
        labels: [...prev.labels, time].slice(-10),
        datasets: [
          {
            ...prev.datasets[0],
            data: [...prev.datasets[0].data, temp].slice(-10),
          },
        ],
      }));
    } catch (err) {
      console.error("Weather API Error:", err);
    }
  };

  useEffect(() => {
    fetchWeather(); // initial fetch
    const interval = setInterval(fetchWeather, 3000); // update every 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Live Temperature in New Delhi</h2>
      <Line data={chartData} />
    </div>
  );
};

export default LiveWeatherChart;
