import React from "react";

export function Card({ children, className = "" }) {
  return (
    <div className={`bg-white shadow-md rounded-2xl p-5 border ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ children }) {
  return <div className="mb-3">{children}</div>;
}

export function CardTitle({ children }) {
  return <h2 className="text-xl font-semibold text-blue-900">{children}</h2>;
}

export function CardContent({ children }) {
  return <div className="text-gray-700">{children}</div>;
}
