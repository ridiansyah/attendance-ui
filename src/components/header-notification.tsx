import { ChevronLeft } from "lucide-react";
import React from "react";

const HeaderNotification: React.FC<{
  onNavigate: (page: "home" | "notifications") => void;
}> = ({ onNavigate }) => {
  return (
    <div className="bg-white border-b border-gray-200 p-2 absolute top-0 left-0 right-0 z-50">
      <div className="flex items-center">
        <button
          onClick={() => onNavigate("home")}
          className="p-2 hover:bg-gray-100 rounded-full transition mr-3 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-red-600">Notification</h1>
      </div>
    </div>
  );
};
export default HeaderNotification;
