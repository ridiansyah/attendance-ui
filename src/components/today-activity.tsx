import { Clock6, Clock9, TimerReset } from "lucide-react";
import React from "react";
import { userData } from "../data";
import { useWorkingTime } from "../utils/useWorkingTime";

const TodayActivity: React.FC = () => {
  const { formatted } = useWorkingTime(userData?.today_activity, {
    tickMs: 1000,
    allowOvernight: true,
  });
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-bold text-gray-900">Today's activity</h2>
      <div className="flex gap-2">
        <div className="flex flex-1 flex-col gap-2 items-center">
          <div className="w-12 h-12 mx-auto flex items-center justify-center bg-red-50 rounded-full">
            <Clock9 className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex flex-col items-center">
            <p className="text-xl font-bold text-gray-900">
              {userData?.today_activity?.check_in ?? "--:--"}
            </p>
            <p className="text-xs text-gray-900">Check In</p>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2 items-center">
          <div className="w-12 h-12 mx-auto flex items-center justify-center bg-red-50 rounded-full">
            <TimerReset className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex flex-col items-center">
            <p className="text-xl font-bold text-red-600">{formatted}</p>
            <p className="text-xs text-gray-900">Working Hours</p>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2 items-center">
          <div className="w-12 h-12 mx-auto flex items-center justify-center bg-red-50 rounded-full">
            <Clock6 className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex flex-col items-center">
            <p className="text-xl font-bold text-gray-900">
              {userData?.today_activity?.check_out ?? "--:--"}
            </p>
            <p className="text-xs text-gray-900">Check Out</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default TodayActivity;
