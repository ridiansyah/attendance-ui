import { Bell } from "lucide-react";
import React from "react";
import { notifications } from "../data";

const Header: React.FC<{
  onNavigate: (page: "home" | "notifications") => void;
}> = ({ onNavigate }) => {
  const hasUnread = notifications.some((notif) => !notif.read);

  return (
    <div className="flex justify-between items-center">
      <h1 className="text-3xl font-bold text-red-600">KerjaYuk!</h1>
      <button
        onClick={() => onNavigate("notifications")}
        className="p-2 hover:bg-gray-100 rounded-full transition cursor-pointer relative"
      >
        <Bell className="w-6 h-6 text-gray-700" />
        {hasUnread && (
          <span className="absolute top-2.5 right-2 w-2 h-2 bg-red-600 rounded-full border border-white"></span>
        )}
      </button>
    </div>
  );
};
export default Header;
