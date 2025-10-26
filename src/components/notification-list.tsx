import React from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { notifications } from "../data";

const NotificationList: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case "reimbursement":
        return "💵";
      case "sickness":
        return "💊";
      case "overtime":
        return "⏰";
      default:
        return "📋";
    }
  };
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid":
      case "approved":
        return (
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white">
            <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
          </div>
        );
      case "rejected":
        return (
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center border-2 border-white">
            <X className="w-3.5 h-3.5 text-white" strokeWidth={3} />
          </div>
        );
      case "processed":
      case "reviewed":
        return (
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
            <ArrowRight className="w-3.5 h-3.5 text-white" strokeWidth={3} />
          </div>
        );
      default:
        return null;
    }
  };

  const getBackgroundColor = (read: boolean) => {
    return !read ? "bg-blue-50" : "bg-white";
  };

  return (
    <div className="divide-y divide-gray-200">
      {notifications.map((notif) => (
        <div
          key={notif.id}
          className={`${getBackgroundColor(
            notif.read
          )} px-4 py-4 flex gap-4 items-start hover:bg-blue-100 cursor-pointer`}
        >
          {/* Icon Container */}
          <div className="relative shrink-0">
            <div className="w-14 h-14 bg-linear-to-br from-pink-500 to-red-500 rounded-2xl flex items-center justify-center text-3xl shadow-md">
              {getIcon(notif.type)}
            </div>
            {getStatusIcon(notif.status)}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start mb-1">
              <h3 className="text-lg font-bold text-gray-800">{notif.title}</h3>
              <span className="text-sm text-gray-400 ml-4 shrink-0">
                {notif.date}
              </span>
            </div>
            <p className="text-sm text-gray-900">
              {notif.message.split(" ").map((word, idx) => {
                if (
                  word.startsWith('"') ||
                  [
                    "paid",
                    "rejected",
                    "approved",
                    "processed",
                    "reviewed",
                  ].includes(word.replace(/[,.]/, ""))
                ) {
                  return (
                    <span key={idx} className="font-semibold">
                      {word}{" "}
                    </span>
                  );
                }
                return word + " ";
              })}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
export default NotificationList;
