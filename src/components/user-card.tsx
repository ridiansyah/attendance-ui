import React from "react";
import { getGreeting } from "../utils/utils";
import { userData } from "../data";

const UserCard: React.FC = () => {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-gray-900">{getGreeting()}</p>
      <div className="bg-linear-to-r from-red-600 to-pink-600 rounded-2xl p-5 text-white relative overflow-hidden flex flex-col gap-4 shadow-lg">
        <div className="flex justify-center gap-4">
          <img
            src={`https://avatar.iran.liara.run/public/${
              userData?.gender === "Female" ? "girl" : "boy"
            }?username=${userData?.name}`}
            alt="User Avatar"
            className="w-14 h-14 rounded-full"
          />
          <div className="flex-1 flex flex-col gap-0 mt-[-5px]">
            <p className="text-lg font-semibold">{userData?.name}</p>
            <p className="text-xs">{userData?.position}</p>
          </div>
          <div className="flex-1 flex flex-col gap-0 items-end">
            <p className="text-xs">Member since</p>
            <p className="text-lg font-semibold">{userData?.member_since}</p>
          </div>
        </div>
        <div className="flex justify-center gap-4">
          <div className="flex-1 flex flex-col gap-0">
            <p className="text-xs">Location</p>
            <p className="text-lg font-semibold">{userData?.office}</p>
          </div>
          <span className="text-xs self-end">ICO</span>
        </div>
      </div>
    </div>
  );
};
export default UserCard;
