import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { updateUser } from "@/apiHandler/userApiHandler";
import Swal from "sweetalert2";


function MyProfile() {
  const { user, loading } = useAuth();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(user?.dbdata?.name || "");
  const [photo, setPhoto] = useState(user?.dbdata?.photo || "");
  const [submitting, setSubmitting] = useState(false);

  const handleUpdate = async () => {
    if (!name.trim() || !photo.trim()) {
      toast.error("Please fill all fields.");
      return;
    }

    setSubmitting(true);
    const userData = { name, photo };
    const res = await updateUser(userData, user.dbdata._id);

    if (res.success) {
      Swal.fire("Success","User updated successfully", "success")
      setOpen(false);
      window.location.reload(); // or trigger context re-fetch
    } else {
      Swal.fire("Error", res.error || "Update failed", "error");

    }
    setSubmitting(false);
  };

  if (loading) {
    return <div className="text-center text-muted-foreground">Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 my-17 border border-r-4 border-r-blue-500 pr-5 bg-white dark:bg-gray-900 rounded-lg shadow-md transition-all">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center gap-6">
        <img
          src={user?.dbdata?.photo}
          alt={user?.dbdata?.name}
          className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-md"
        />
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            {user?.dbdata?.name}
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

      {/* Action Buttons */}
      <div className="mt-6 flex gap-4 justify-center md:justify-start">
        <Button onClick={() => setOpen(true)}>Edit Profile</Button>
        <Button variant="secondary">Settings</Button>
      </div>

      {/* Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Your Profile</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Name
              </label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Photo URL
              </label>
              <Input
                value={photo}
                onChange={(e) => setPhoto(e.target.value)}
                placeholder="Enter image URL"
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleUpdate} disabled={submitting}>
              {submitting ? "Updating..." : "Update"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default MyProfile;

// import React from "react";
// import { useAuth } from "@/context/AuthContext";

// function MyProfile() {
//   const { user, loading } = useAuth();

//   if (loading) {
//     return <div className="text-center text-muted-foreground">Loading...</div>;
//   }

//     return (
//       <div className="max-w-4xl mx-auto p-6 my-17 border border-r-4 border-r-blue-500 pr-5 bg-white dark:bg-gray-900 rounded-lg shadow-md transition-all">
//         {/* Profile Header */}
//         <div className="flex flex-col md:flex-row items-center gap-6">
//           <img
//             src={user.photoURL}
//             alt={user.displayName}
//             className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-md"
//           />
//           <div className="text-center md:text-left">
//             <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
//               {user.displayName}
//             </h1>
//             <p className="text-gray-600 dark:text-gray-300">{user.email}</p>
//             <div className="mt-2 flex gap-2 justify-center md:justify-start">
//               <span className="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
//                 Role: {user.dbdata.role}
//               </span>
//               <span
//                 className={`px-3 py-1 text-sm rounded-full ${
//                   user.dbdata.premiumStatus
//                     ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
//                     : "bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
//                 }`}
//               >
//                 Premium: {user.dbdata.premiumStatus ? "Active" : "Inactive"}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Additional Info */}
//         <div className="mt-8 space-y-4">
//           <div className="text-gray-700 dark:text-gray-300">
//             {/* <span className="font-semibold">User ID:</span> {user.id} */}
//           </div>
//           <div className="text-gray-700 dark:text-gray-300">
//             <span className="font-semibold">Joined:</span>{" "}
//             {new Date(user.dbdata.joinDate).toLocaleDateString()}
//           </div>
//           {user.premiumTaken && (
//             <div className="text-gray-700 dark:text-gray-300">
//               <span className="font-semibold">Premium Since:</span>{" "}
//               {new Date(user.premiumTaken).toLocaleDateString()}
//             </div>
//           )}
//         </div>

//         {/* Action Buttons (optional) */}
//         <div className="mt-6 flex gap-4 justify-center md:justify-start">
//           <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
//             Edit Profile
//           </button>
//           <button className="px-4 py-2 bg-gray-300 text-gray-800 dark:bg-gray-700 dark:text-gray-200 rounded hover:bg-gray-400 dark:hover:bg-gray-600 transition">
//             Settings
//           </button>
//         </div>
//       </div>
//     );
// }

// export default MyProfile;
