import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Journal, Insights, User } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-100 p-4">
            <nav className="flex justify-around">
                <Link to="/" className="flex flex-col items-center">
                    <Home className="h-6 w-6 text-gray-600" />
                    <span className="text-sm">Home</span>
                </Link>
                <Link to="/journal" className="flex flex-col items-center">
                    <Journal className="h-6 w-6 text-gray-600" />
                    <span className="text-sm">Journal</span>
                </Link>
                <Link to="/insights" className="flex flex-col items-center">
                    <Insights className="h-6 w-6 text-gray-600" />
                    <span className="text-sm">Insights</span>
                </Link>
                <Link to="/profile" className="flex flex-col items-center">
                    <User className="h-6 w-6 text-gray-600" />
                    <span className="text-sm">Profile</span>
                </Link>
            </nav>
        </footer>
    );
};

export default Footer;