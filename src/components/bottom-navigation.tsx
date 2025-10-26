import React from "react";
import { CalendarCheck, FileText, Home, LogOut, Settings } from "lucide-react";

const BottomNavigation: React.FC = () => {
  return (
    <div className="bg-white border-t border-gray-200 py-2 absolute bottom-0 left-0 right-0 z-50">
      <div className="flex justify-around items-center">
        <button className="flex flex-1 flex-col items-center text-red-600 cursor-pointer">
          <Home className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Home</span>
        </button>
        <button className="flex flex-1 flex-col items-center text-gray-400  cursor-pointer">
          <CalendarCheck className="w-6 h-6 mb-1" />
          <span className="text-xs">Attendance</span>
        </button>
        <button className="flex flex-1 flex-col items-center -mt-10  cursor-pointer">
          <div className="bg-red-600 rounded-full p-4 shadow-lg mb-2">
            <LogOut className="w-6 h-6 text-white" />
          </div>
          <span className="text-xs text-red-600 font-medium">Check Out</span>
        </button>
        <button className="flex flex-1 flex-col items-center text-gray-400  cursor-pointer">
          <FileText className="w-6 h-6 mb-1" />
          <span className="text-xs">Form</span>
        </button>
        <button className="flex flex-1 flex-col items-center text-gray-400  cursor-pointer">
          <Settings className="w-6 h-6 mb-1" />
          <span className="text-xs">Setting</span>
        </button>
      </div>
    </div>
  );
};
export default BottomNavigation;
