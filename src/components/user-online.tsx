import React from "react";
import { onlineUsers } from "../data";

const UserOnline: React.FC = () => {
  const maxVisible = 8;
  const visibleUsers = onlineUsers.slice(0, maxVisible);
  const remainingCount = onlineUsers.length - maxVisible;
  const hasMore = remainingCount > 0;
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-bold text-gray-800 ">Online</h2>
      <div className="bg-white rounded-2xl shadow-lg p-4  border border-gray-200 ">
        <div className="flex items-center">
          {visibleUsers.map((user, index) => (
            <div
              key={user.id}
              className="flex flex-col items-center -ml-2 first:ml-0"
              style={{ zIndex: maxVisible + index }}
            >
              <div className="relative">
                <img
                  src={user.avatar}
                  alt={user.first_name}
                  className="w-11.5 h-11.5 rounded-full border-2 border-white object-cover"
                />
              </div>
              <div className="mt-2 text-center">
                <p className="text-[10px] font-semibold text-gray-800">
                  {user.first_name}
                </p>
                <p className="text-[8px] text-gray-500">{user.work_location}</p>
              </div>
            </div>
          ))}

          {hasMore && (
            <div
              className="flex flex-col items-center -ml-2"
              style={{ zIndex: 0 }}
            >
              <div className="relative">
                <div className="w-11.5 h-11.5 rounded-full border-4 border-white bg-red-500 flex flex-col items-center justify-center">
                  <span className="text-white text-[10px] text-center">
                    {remainingCount}
                  </span>
                  <span className="text-white text-[10px] -mt-1 text-center">
                    More
                  </span>
                </div>
              </div>
              <div className="h-9"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default UserOnline;
