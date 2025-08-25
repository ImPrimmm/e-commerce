import React from "react";
import { IconType } from "react-icons";

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: IconType;
  color?: string; // optional background color untuk icon
}

const DashboardCard = ({ title, value, icon: Icon, color = "bg-blue-500" }: DashboardCardProps) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md flex items-center space-x-4 hover:shadow-lg transition-shadow">
      <div className={`p-4 rounded-full text-white ${color} flex items-center justify-center`}>
        <Icon className="text-2xl" />
      </div>
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <p className="text-2xl font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  );
};

export default DashboardCard;
