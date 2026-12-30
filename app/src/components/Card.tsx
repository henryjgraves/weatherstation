import React from 'react';

interface CardProps {
  title: string;
  icon: React.ReactNode;
  value: string;
  description: string;
  iconColorClass: string;
  titleColorClass: string;
  draggableId: string; // Added ID for drag functionality
}

const Card: React.FC<CardProps> = ({
  title,
  icon,
  value,
  description,
  iconColorClass,
  titleColorClass,
  draggableId,
}) => {
  return (
    // The outer div needs to be wrapped by the actual Draggable component from the library
    <div 
      data-testid={`card-${draggableId}`} 
      className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border border-gray-100 cursor-pointer"
    >
      <div className="flex items-center justify-between">
        <h3 className={`text-xl font-semibold ${titleColorClass}`}>{title}</h3>
        {icon}
      </div >
      <p className="mt-2 text-4xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{description}</p>
    </div>
  );
};

export default Card;
