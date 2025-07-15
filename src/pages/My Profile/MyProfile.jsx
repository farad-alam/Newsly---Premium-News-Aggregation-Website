import React from "react";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

function MyProfile() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="text-center text-muted-foreground">Loading...</div>;
  }

    return (
      <div className="max-w-4xl mx-auto p-6 my-17 border border-r-4 border-r-blue-500 pr-5 bg-white dark:bg-gray-900 rounded-lg shadow-md transition-all">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center gap-6">
          <img
            src={user.photoURL}
            alt={user.displayName}
            className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-md"
          />
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              {user.displayName}
            </h1>
            <p className="text-gray-600 dark:text-gray-300">{user.email}</p>
            <div className="mt-2 flex gap-2 justify-center md:justify-start">
              <span className="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                Role: {user.dbdata.role}
              </span>
              <span
                className={`px-3 py-1 text-sm rounded-full ${
                  user.dbdata.premiumStatus
                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                    : "bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
                }`}
              >
                Premium: {user.dbdata.premiumStatus ? "Active" : "Inactive"}
              </span>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 space-y-4">
          <div className="text-gray-700 dark:text-gray-300">
            {/* <span className="font-semibold">User ID:</span> {user.id} */}
          </div>
          <div className="text-gray-700 dark:text-gray-300">
            <span className="font-semibold">Joined:</span>{" "}
            {new Date(user.dbdata.joinDate).toLocaleDateString()}
          </div>
          {user.premiumTaken && (
            <div className="text-gray-700 dark:text-gray-300">
              <span className="font-semibold">Premium Since:</span>{" "}
              {new Date(user.premiumTaken).toLocaleDateString()}
            </div>
          )}
        </div>

        {/* Action Buttons (optional) */}
        <div className="mt-6 flex gap-4 justify-center md:justify-start">
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
            Edit Profile
          </button>
          <button className="px-4 py-2 bg-gray-300 text-gray-800 dark:bg-gray-700 dark:text-gray-200 rounded hover:bg-gray-400 dark:hover:bg-gray-600 transition">
            Settings
          </button>
        </div>
      </div>
    );
}

export default MyProfile;
