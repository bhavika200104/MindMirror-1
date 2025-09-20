import React from 'react';
import Journal from '../components/Journal';

const JournalPage: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <h1 className="text-2xl font-semibold mb-4">Your Journal</h1>
            <Journal />
        </div>
    );
};

export default JournalPage;