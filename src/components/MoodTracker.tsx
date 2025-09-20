import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const MoodTracker = () => {
    const [moodData, setMoodData] = useState([
        { name: 'Happy', value: 0 },
        { name: 'Sad', value: 0 },
        { name: 'Anxious', value: 0 },
        { name: 'Calm', value: 0 },
    ]);

    const handleMoodChange = (mood: string) => {
        setMoodData(prevData =>
            prevData.map(item =>
                item.name === mood ? { ...item, value: item.value + 1 } : item
            )
        );
    };

    const COLORS = ['#FFBB28', '#FF8042', '#0088FE', '#00C49F'];

    return (
        <div className="flex flex-col items-center justify-center p-4">
            <h2 className="text-xl font-semibold mb-4">Daily Mood Tracker</h2>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={moodData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                    >
                        {moodData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="mt-4">
                {moodData.map(mood => (
                    <button
                        key={mood.name}
                        className="m-2 p-2 bg-blue-500 text-white rounded"
                        onClick={() => handleMoodChange(mood.name)}
                    >
                        {mood.name}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default MoodTracker;