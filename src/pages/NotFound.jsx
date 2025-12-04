import React from 'react';
import { Link } from 'react-router-dom';
import { Camera } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="min-h-screen bg-primary flex flex-col items-center justify-center text-white p-4 text-center">
            <div className="p-4 bg-accent/10 rounded-full mb-6">
                <Camera size={48} className="text-accent" />
            </div>
            <h1 className="font-serif text-6xl md:text-8xl mb-4 text-accent">404</h1>
            <h2 className="font-serif text-2xl md:text-4xl mb-6">Page Not Found</h2>
            <p className="text-gray-400 max-w-md mb-8">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <Link to="/" className="btn-accent">
                Back to Home
            </Link>
        </div>
    );
};

export default NotFound;
