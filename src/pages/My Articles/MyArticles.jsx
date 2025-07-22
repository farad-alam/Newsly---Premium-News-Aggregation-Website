import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Eye,
  Edit,
  Trash2,
  Info,
  Crown,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import { useArticles } from "@/context/ArticleContext";
// import { useAuth } from "../context/AuthContext";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useAuth } from "@/context/AuthContext";
import { deleteArticleById, fetchArticleByUserId } from "@/apiHandler/ArticleApiHandler";
import Swal from "sweetalert2";

const MyArticles = () => {
  const navigate = useNavigate();
  const { articles, } = useArticles();
  const { user } = useAuth();

  const [selectedDeclineReason, setSelectedDeclineReason] = useState("");

  const [userArticles, setUserArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetching funtion for useeffect
  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetchArticleByUserId(user.dbdata._id);
      setUserArticles(response.data.data);
    } catch (error) {
      console.error("Error fetching articles:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {

    if (user?.dbdata?._id) {
      fetchData();
    }
  }, [user.dbdata._id]);


  const getStatusBadge = (status) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
            <CheckCircle className="w-3 h-3 mr-1" />
            Approved
          </Badge>
        );
      case "declined":
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-200">
            <XCircle className="w-3 h-3 mr-1" />
            Declined
          </Badge>
        );
      default:
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        );
    }
  };

  const handleDetailsClick = (articleId) => {
    navigate(`/article/${articleId}`);
  };

  const handleUpdateClick = (articleId) => {
    // Navigate to update page (you can implement this)
    // console.log(`Update article ${articleId}`);
    navigate(`/article/edit/${articleId}`);
  };

  const handleDeleteClick = async (articleId) => {
    try {
      const result = await deleteArticleById(articleId);
      if (result.success) {
        Swal.fire("Success", "Article deleted successfully!", "success");
        fetchData()
      } else {
        Swal.fire("Error", result.error || "Failed to delete article", "error");
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Unexpected error occurred", "error");
    }
    
  };

  const handleDeclineReasonClick = (reason) => {
    setSelectedDeclineReason(reason || "No specific reason provided by admin.");
  };

  // Mock decline reasons for demo
  const getDeclineReason = (articleId) => {
    const declinedArticle = userArticles.find((article)=>article._id === articleId)
    // const reasons = {
    //   7: "Content does not meet our quality standards. Please review our editorial guidelines and ensure proper fact-checking.",
    // };
    return (
      declinedArticle?.declineReson || "No specific reason provided by admin."
    );
  };

  
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold mb-2">My Articles</h1>
        <p className="text-muted-foreground">
          Manage and track your published articles
        </p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
      >
        <div className=" p-4 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Articles</p>
              <p className="text-2xl font-bold">{userArticles.length}</p>
            </div>
            <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
              <Eye className="h-4 w-4 text-blue-600" />
            </div>
          </div>
        </div>

        <div className=" p-4 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Approved</p>
              <p className="text-2xl font-bold text-green-600">
                {userArticles.filter((a) => a.status === "approved").length}
              </p>
            </div>
            <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-4 w-4 text-green-600" />
            </div>
          </div>
        </div>

        <div className=" p-4 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">
                {userArticles.filter((a) => a.status === "pending").length}
              </p>
            </div>
            <div className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
              <Clock className="h-4 w-4 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className=" p-4 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Premium</p>
              <p className="text-2xl font-bold text-amber-600">
                {userArticles.filter((a) => a.isPremium).length}
              </p>
            </div>
            <div className="h-8 w-8 bg-amber-100 rounded-full flex items-center justify-center">
              <Crown className="h-4 w-4 text-amber-600" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Articles Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="rounded-lg shadow-sm border overflow-hidden"
      >
        <Table>
          <TableHeader>
            <TableRow className="">
              <TableHead className="w-16">S.No</TableHead>
              <TableHead className="min-w-[300px]">Article Title</TableHead>
              <TableHead className="w-24">Details</TableHead>
              <TableHead className="w-32">Status</TableHead>
              <TableHead className="w-24">Premium</TableHead>
              <TableHead className="w-24">Update</TableHead>
              <TableHead className="w-24">Delete</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {userArticles.map((article, index) => (
              <TableRow key={article._id} className="hover:bg-neutral-700">
                <TableCell className="font-medium">{index + 1}</TableCell>

                <TableCell>
                  <div className="flex items-start space-x-3">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium line-clamp-2 leading-tight">
                        {article.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {article.publisher.name} •{" "}
                        {new Date(article.publishedDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDetailsClick(article._id)}
                    className="w-full"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                </TableCell>

                <TableCell>
                  <div className="flex items-center space-x-2">
                    {getStatusBadge(article.status)}
                    {article.status === "declined" && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              handleDeclineReasonClick(
                                getDeclineReason(article._id)
                              )
                            }
                            className="p-1 h-6 w-6"
                          >
                            <Info className="w-4 h-4 text-red-600" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="flex items-center text-red-600">
                              <AlertCircle className="w-5 h-5 mr-2" />
                              Article Declined
                            </DialogTitle>
                            <DialogDescription className="text-base pt-4">
                              <strong>Reason for decline:</strong>
                              <div className="mt-2 p-3 bg-neutral-800 border border-neutral-200 rounded-lg">
                                {getDeclineReason(article._id)}
                              </div>
                            </DialogDescription>
                          </DialogHeader>
                        </DialogContent>
                      </Dialog>
                    )}
                  </div>
                </TableCell>

                <TableCell>
                  {article.isPremium ? (
                    <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">
                      <Crown className="w-3 h-3 mr-1" />
                      Yes
                    </Badge>
                  ) : (
                    <Badge variant="outline">No</Badge>
                  )}
                </TableCell>
                {/* edit article */}
                <TableCell>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleUpdateClick(article._id)}
                    className="w-full"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                </TableCell>

                <TableCell>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Article</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{article.title}"?
                          This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDeleteClick(article._id)}
                          className="bg-red-600 hover:bg-red-700"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </motion.div>

      {userArticles.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center py-12"
        >
          <Eye className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No articles found</h3>
          <p className="text-muted-foreground">
            You haven't published any articles yet.
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default MyArticles;
