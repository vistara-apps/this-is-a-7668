import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const PerformanceChart = () => {
  // Mock performance data
  const data = [
    { time: '00:00', value: 100 },
    { time: '04:00', value: 110 },
    { time: '08:00', value: 105 },
    { time: '12:00', value: 120 },
    { time: '16:00', value: 115 },
    { time: '20:00', value: 125 },
    { time: '24:00', value: 130 },
  ]

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 25%, 30%)" />
          <XAxis 
            dataKey="time" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'hsl(0, 0%, 70%)', fontSize: 12 }}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fill: 'hsl(0, 0%, 70%)', fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'hsl(220, 25%, 18%)',
              border: '1px solid hsl(210, 25%, 30%)',
              borderRadius: '8px',
              color: 'hsl(0, 0%, 95%)'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="hsl(140, 60%, 45%)" 
            strokeWidth={2}
            dot={{ fill: 'hsl(140, 60%, 45%)', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: 'hsl(140, 60%, 45%)', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PerformanceChart