import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Crown, Shield, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAllUser, updateUser } from "@/apiHandler/userApiHandler";
import Swal from "sweetalert2";

const AdminAllUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);


  // Effect user fetching
  const fetchUsers = async () => {
    try {
      const resData = await getAllUser();
      // const resData = await response.json();
      if (resData.success) {
        setUsers(resData.data.data);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching users:", error);
      setLoading(false);
    }
  };
  useEffect(() => {
    

    fetchUsers();
  }, []);

  const handleMakeAdmin = async (userId) => {
    const updatedData ={
      role : "admin"
    }
    const updatedUser = await updateUser(updatedData, userId)
    if (updatedUser.success) {
      Swal.fire("Success", "User updated to admin successfully!", "success");
      fetchUsers()
    } else {
      Swal.fire(
        "Error",
        updatedUser.error || "Failed to update user",
        "error"
      );
    }
  };

  const stats = [
    {
      name: "Total Users",
      value: users.length,
      icon: User,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      name: "Admin Users",
      value: users.filter((u) => u.role === "admin").length,
      icon: Shield,
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
    {
      name: "Premium Users",
      value: users.filter((u) => u.premiumStatus).length,
      icon: Crown,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading users...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold">All Users</h1>
        <p className="text-muted-foreground mt-2">
          Manage user accounts and permissions
        </p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 * index }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.name}
                    </p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Users Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>User Management</CardTitle>
            <CardDescription>
              View and manage all registered users
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">S.No</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Premium Status</TableHead>
                  <TableHead>Join Date</TableHead>
                  <TableHead className="w-32">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user, index) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{index + 1}</TableCell>

                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <img
                          src={user.photo}
                          alt={user.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <div className="font-medium">{user.name}</div>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>{user.email}</TableCell>

                    <TableCell>
                      <Badge
                        variant={
                          user.role === "admin" ? "destructive" : "secondary"
                        }
                        className={
                          user.role === "admin" ? "bg-red-100 text-red-800" : ""
                        }
                      >
                        {user.role === "admin" ? (
                          <>
                            <Shield className="w-3 h-3 mr-1" />
                            Admin
                          </>
                        ) : (
                          <>
                            <User className="w-3 h-3 mr-1" />
                            User
                          </>
                        )}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      {user.premiumStatus ? (
                        <Badge className="bg-amber-100 text-amber-800">
                          <Crown className="w-3 h-3 mr-1" />
                          Premium
                        </Badge>
                      ) : (
                        <Badge variant="outline">Regular</Badge>
                      )}
                    </TableCell>

                    <TableCell>
                      {new Date(user.joinDate).toLocaleDateString()}
                    </TableCell>

                    <TableCell>
                      {user.role === "admin" ? (
                        <Badge
                          variant="outline"
                          className="text-muted-foreground"
                        >
                          Admin
                        </Badge>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleMakeAdmin(user._id)}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <Shield className="w-4 h-4 mr-1" />
                          Make Admin
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default AdminAllUsers;
