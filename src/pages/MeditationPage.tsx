import React from 'react';
import MeditationPlayer from '../components/MeditationPlayer';

const MeditationPage: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <h1 className="text-3xl font-semibold mb-4">Meditation</h1>
            <p className="text-lg text-gray-600 mb-8">Take a moment to relax and find your inner peace.</p>
            <MeditationPlayer />
        </div>
    );
};

export default MeditationPage;