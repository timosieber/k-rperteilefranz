import React from "react";

export const Card = ({ className = "", children, ...props }) => (
  <div className={`bg-white shadow-sm border border-gray-200 rounded-lg ${className}`} {...props}>
    {children}
  </div>
);

export const CardContent = ({ className = "", children, ...props }) => (
  <div className={`p-4 ${className}`} {...props}>
    {children}
  </div>
);