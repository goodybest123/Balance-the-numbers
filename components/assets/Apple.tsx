import React from 'react';

const Apple: React.FC<{ className?: string }> = ({ className }) => (
    <svg 
        className={className}
        viewBox="0 0 24 24" 
        fill="currentColor" 
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Apple icon"
        role="img"
    >
        <path d="M18.84 13.31C18.84 11 17.5 9.04 15.5 8.5C16.14 7.23 16.29 5.83 15.75 4.61C14.76 2.33 12.38 2.05 11.25 3.39C10.74 2.17 9.17 1.89 7.96 2.89C6.18 4.29 6.31 6.82 7.72 8.35C5.22 8.94 4 10.94 4 13.41C4 16.05 6.03 18.22 8.63 18.5C9.3 20.61 11.13 22 13.5 22C14.73 22 15.86 21.46 16.68 20.62C18.91 18.49 18.84 15.11 18.84 13.31Z" fill="#F87171"/>
        <path d="M14.5 1.5C14.5 2.5 15.5 3 16 4C15.5 4.5 14.5 5 14.5 6C14.5 7 12 7.5 12 6C12 4.5 13 1.5 14.5 1.5Z" fill="#654321"/>
    </svg>
);

export default Apple;
