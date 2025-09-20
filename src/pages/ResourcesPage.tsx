import React from 'react';
import Resources from '../components/Resources';

const ResourcesPage: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-3xl font-semibold mb-4">Mental Health Resources</h1>
            <Resources />
        </div>
    );
};

export default ResourcesPage;