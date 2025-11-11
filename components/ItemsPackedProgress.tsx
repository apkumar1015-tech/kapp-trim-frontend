import React from 'react';
import '../App.css';

// Define the shape of the props object
interface ItemsPackedProgressProps {
  percentage: number;
  size: number;
}

const ItemsPackedProgress = ({ percentage }: ItemsPackedProgressProps) => {
  const radius = 50;
  const stroke = 10;
  const normalizedRadius = radius - stroke * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <svg height={120} width={120}>
      <circle
        stroke="#ccc"
        fill="transparent"
        strokeWidth={stroke}
        r={normalizedRadius}
        cx="60"
        cy="60"
      />
      <circle
        stroke="green"
        fill="transparent"
        strokeWidth={stroke}
        strokeDasharray={circumference + ' ' + circumference}
        style={{ strokeDashoffset }}
        r={normalizedRadius}
        cx="60"
        cy="60"
      />
      <text x="60" y="65" textAnchor="middle" fontSize="20">{percentage}%</text>
    </svg>
  );
};

export default ItemsPackedProgress;
