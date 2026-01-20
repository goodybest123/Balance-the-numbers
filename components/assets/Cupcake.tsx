
import React from 'react';

const Cupcake: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Cupcake" role="img">
        {/* Wrapper */}
        <path d="M6 14L4 22H20L18 14H6Z" fill="#EC4899"/>
        <path d="M7 14L5.5 22" stroke="#BE185D" strokeWidth="0.5"/>
        <path d="M10 14L9.5 22" stroke="#BE185D" strokeWidth="0.5"/>
        <path d="M14 14L14.5 22" stroke="#BE185D" strokeWidth="0.5"/>
        <path d="M17 14L18.5 22" stroke="#BE185D" strokeWidth="0.5"/>
        {/* Frosting */}
        <path d="M2 14C2 14 3 10 6 10C6 10 7 6 12 6C17 6 18 10 18 10C21 10 22 14 22 14H2Z" fill="#F472B6"/>
        {/* Cherry */}
        <circle cx="12" cy="5" r="2.5" fill="#EF4444"/>
        <path d="M12 5L14 2" stroke="#166534" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
);

export default Cupcake;
