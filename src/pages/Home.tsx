import React from 'react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <Header />
            <h1 className="text-2xl font-semibold mt-8">Start Your Journey</h1>
            <Link to="/mood-tracker" className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                Start Tracking
            </Link>
        </div>
    );
};

export default Home;