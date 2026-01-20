
import React from 'react';

const Pizza: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Pizza" role="img">
        {/* Crust/Base */}
        <path d="M12 2L3 20C3 20 8 22 12 22C16 22 21 20 21 20L12 2Z" fill="#FBBF24"/>
        <path d="M12 2L4.5 19C4.5 19 8.5 20.5 12 20.5C15.5 20.5 19.5 19 19.5 19L12 2Z" fill="#FCD34D"/>
        {/* Crust Top */}
        <path d="M4.5 19C4.5 19 8.5 20.5 12 20.5C15.5 20.5 19.5 19 19.5 19C19.5 19 16 22 12 22C8 22 4.5 19 4.5 19Z" fill="#D97706"/>
        {/* Pepperoni */}
        <circle cx="12" cy="10" r="1.5" fill="#EF4444"/>
        <circle cx="10" cy="15" r="1.5" fill="#EF4444"/>
        <circle cx="14" cy="14" r="1.5" fill="#EF4444"/>
        <circle cx="12" cy="18" r="1.5" fill="#EF4444"/>
    </svg>
);

export default Pizza;
