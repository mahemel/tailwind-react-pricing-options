import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';


const resultData = [
    {
      "id": 1,
      "name": "Rahim",
      "physics": 85,
      "chemistry": 78,
      "math": 92
    },
    {
      "id": 2,
      "name": "Karim",
      "physics": 74,
      "chemistry": 81,
      "math": 88
    },
    {
      "id": 3,
      "name": "Ayesha",
      "physics": 90,
      "chemistry": 86,
      "math": 95
    },
    {
      "id": 4,
      "name": "Ayeshas",
      "physics": 90,
      "chemistry": 34,
      "math": 95
    }
];

const ResultsChart = () => {
    return (
        <div>
            <LineChart width={500} height={300} data={resultData}>
                <XAxis dataKey='name'></XAxis>
                <YAxis></YAxis>
                <Line dataKey="math" stroke="red"></Line>
                <Line dataKey="chemistry" stroke="blue"></Line>
            </LineChart>
        </div>
    );
};

export default ResultsChart;