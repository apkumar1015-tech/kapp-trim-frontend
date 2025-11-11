import React from 'react';

interface ActiveMachinesChartProps {
  count: number;
}

const ActiveMachinesChart: React.FC<ActiveMachinesChartProps> = ({ count }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: 120,
        width: 120,
      }}
    >
      <span
        style={{
          fontSize: '100px',
          fontWeight: 'bold',
          color: 'green',
        }}
      >
        {count}
      </span>
    </div>
  );
};

export default ActiveMachinesChart;
