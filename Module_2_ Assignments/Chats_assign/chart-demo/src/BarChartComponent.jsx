import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LabelList
} from 'recharts';

const data = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 5000 },
  { name: 'Apr', sales: 2500 },
];

const BarChartComponent = () => {
  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Monthly Sales Report</h2>
      <BarChart width={600} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="sales" fill="#2b7cfeff">
          <LabelList dataKey="sales" position="top" />
        </Bar>
      </BarChart>
    </div>
  );
};

export default BarChartComponent;
