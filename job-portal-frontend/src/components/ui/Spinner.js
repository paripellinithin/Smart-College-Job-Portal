import React from 'react';
const Spinner = ({ size = 'h-8 w-8' }) => (
    <div className="flex justify-center items-center"><div className={`animate-spin rounded-full ${size} border-t-2 border-b-2 border-blue-600`}></div></div>
);
export default Spinner;
