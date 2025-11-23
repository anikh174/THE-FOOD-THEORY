import React from 'react'

export default function Hero() {
  return (
    <div className="flex flex-col items-center justify-center py-10 bg-white">
      {/* Time Text */}
      <div className="text-center text-yellow-600 italic font-medium text-lg flex items-center">
        <span className="h-[1px] w-10 bg-yellow-500 mr-2"></span>
        From 11:00am to 10:00pm
        <span className="h-[1px] w-10 bg-yellow-500 ml-2"></span>
      </div>

      {/* Divider */}
      <div className="w-40 border-t border-yellow-500 mt-3 mb-5"></div>

      {/* Main Heading */}
      <h2 className="text-3xl font-bold text-gray-900 tracking-wide">
        ORDER ONLINE
      </h2>

      {/* Bottom Divider */}
      <div className="w-40 border-t border-yellow-500 mt-5"></div>
    </div>
  );
}
