
import React from 'react';

const Car: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Car" role="img">
        {/* Wheels */}
        <circle cx="6" cy="17" r="3" fill="#374151"/>
        <circle cx="18" cy="17" r="3" fill="#374151"/>
        <circle cx="6" cy="17" r="1.5" fill="#D1D5DB"/>
        <circle cx="18" cy="17" r="1.5" fill="#D1D5DB"/>
        {/* Body */}
        <path d="M2 12H22V16C22 16.55 21.55 17 21 17H3C2.45 17 2 16.55 2 16V12Z" fill="#3B82F6"/>
        {/* Top */}
        <path d="M5 12L7 7H17L19 12H5Z" fill="#60A5FA"/>
        {/* Window */}
        <path d="M8 8H16L17.5 12H6.5L8 8Z" fill="#DBEAFE"/>
    </svg>
);

export default Car;
