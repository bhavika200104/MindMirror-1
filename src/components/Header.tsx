import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-white shadow-md p-4 text-center">
            <h1 className="text-2xl font-bold text-gray-800">Welcome to MindMirror 🌸</h1>
            <p className="text-gray-600 mt-2">A safe space for your thoughts and feelings.</p>
        </header>
    );
};

export default Header;