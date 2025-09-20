import React from 'react';

const Journal: React.FC = () => {
    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold mb-2">Journal</h2>
            <textarea
                className="w-full h-40 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="How are you feeling today?"
            />
        </div>
    );
};

export default Journal;