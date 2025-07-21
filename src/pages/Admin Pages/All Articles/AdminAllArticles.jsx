import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Crown,
  Trash2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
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
import { useNavigate } from "react-router-dom";
import { deleteArticleById, getAllArticles, updateArticle } from "@/apiHandler/ArticleApiHandler";
import { getAllUser } from "@/apiHandler/userApiHandler";
import Swal from "sweetalert2";

const AdminAllArticles = () => {
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [declineReason, setDeclineReason] = useState("");
  const [selectedArticle, setSelectedArticle] = useState(null);

  // initilize effect fetch data
  const fetchData = async () => {
    try {
      const [articlesRes, usersRes] = await Promise.all([
        getAllArticles(),
        getAllUser(),
      ]);

      const articlesData = articlesRes.data.data;
      const usersData = usersRes.data.data;

      setArticles(articlesData);
      setUsers(usersData);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApprove = async (articleId) => {
    const finalData = {
      status: "approved",
    };
    const result = await updateArticle(articleId, finalData);
    if (result.success) {
      Swal.fire("Success", "Article approve successfull!", "success");
      fetchData();
    } else {
      Swal.fire("Error", result.error || "Failed to update article", "error");
    }
  };

  const handleDecline = async(articleId) => {
    const finalData = {
      status: "rejected",
      declineReson: declineReason
    };
    const result = await updateArticle(articleId, finalData);
    if (result.success) {
      Swal.fire("Info", "Article Rejection submited!", "info");
      fetchData();
    } else {
      Swal.fire("Error", result.error || "Failed to reject article", "error");
    }
    setDeclineReason("");
    setSelectedArticle(null);
  };

  const handleMakePremium = async(articleId) => {
    const finalData = {
      isPremium: true,
    };
    const result = await updateArticle(articleId, finalData);
    if (result.success) {
      Swal.fire("Success", "Article Convert to Premium!", "success");
      fetchData();
    } else {
      Swal.fire(
        "Error",
        result.error || "Failed to Convert Premium article",
        "error"
      );
    }
  };

  const handleDelete = async(articleId) => {
    const result = await deleteArticleById(articleId);
    if (result.success) {
      Swal.fire("Success", "Article deleted successfull", "success");
      fetchData();
    } else {
      Swal.fire(
        "Error",
        result.error || "Failed to delete article",
        "error"
      );
    }
  };

  const handleDetailsClick = (articleId) => {
    navigate(`/article/${articleId}`);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Approved
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-800">
            <XCircle className="w-3 h-3 mr-1" />
            Declined
          </Badge>
        );
      default:
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        );
    }
  };

  const stats = [
    {
      name: "Total Articles",
      value: articles.length,
      icon: Eye,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      name: "Approved",
      value: articles.filter((a) => a.status === "approved").length,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      name: "Pending",
      value: articles.filter((a) => a.status === "pending").length,
      icon: Clock,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
    },
    {
      name: "Premium",
      value: articles.filter((a) => a.isPremium).length,
      icon: Crown,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading articles...</div>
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
        <h1 className="text-3xl font-bold">All Articles</h1>
        <p className="text-muted-foreground mt-2">
          Manage and moderate all articles on the platform
        </p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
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

      {/* Articles Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Article Management</CardTitle>
            <CardDescription>
              Review, approve, and manage all submitted articles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16">S.No</TableHead>
                    <TableHead className="min-w-[200px]">Article</TableHead>
                    <TableHead className="min-w-[150px]">Author</TableHead>
                    <TableHead>Publisher</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Premium</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {articles.map((article, index) => (
                    <TableRow key={article._id}>
                      <TableCell className="font-medium">{index + 1}</TableCell>

                      <TableCell>
                        <div className="flex items-start space-x-3">
                          <img
                            src={article.image}
                            alt={article.title}
                            className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <h3 className="font-medium line-clamp-2 leading-tight">
                              {article.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1">
                              {new Date(
                                article.publishedDate
                              ).toLocaleDateString()}
                            </p>
                            <Button
                              variant="link"
                              size="sm"
                              className="p-0 h-auto text-blue-600"
                              onClick={() => handleDetailsClick(article._id)}
                            >
                              <Eye className="w-4 h-4 mr-1" />
                              View Details
                            </Button>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <img
                            // src={article.authorPhoto}
                            // alt={article.authorName}
                            src={article.author?.photo}
                            alt={article.author?.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div>
                            <div className="font-medium">
                              {article.author?.name}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {article.author?.email}
                            </div>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline">
                          {article.publisher.name}
                        </Badge>
                      </TableCell>

                      <TableCell>{getStatusBadge(article.status)}</TableCell>

                      <TableCell>
                        <Button
                          variant={article.isPremium ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleMakePremium(article._id)}
                          className={
                            article.isPremium
                              ? "bg-amber-600 hover:bg-amber-700"
                              : ""
                          }
                        >
                          {article.isPremium ? (
                            <>
                              <Crown className="w-4 h-4 mr-1" />
                              Premium
                            </>
                          ) : (
                            "Make Premium"
                          )}
                        </Button>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {article.status === "pending" && (
                            <>
                              <Button
                                size="sm"
                                onClick={() => handleApprove(article._id)}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Approve
                              </Button>

                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => setSelectedArticle(article)}
                                  >
                                    <XCircle className="w-4 h-4 mr-1" />
                                    Decline
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Decline Article</DialogTitle>
                                    <DialogDescription>
                                      Please provide a reason for declining this
                                      article.
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="py-4">
                                    <Input
                                      placeholder="Enter decline reason..."
                                      value={declineReason}
                                      onChange={(e) =>
                                        setDeclineReason(e.target.value)
                                      }
                                      className="w-full"
                                    />
                                  </div>
                                  <DialogFooter>
                                    <Button
                                      variant="outline"
                                      onClick={() => {
                                        setDeclineReason("");
                                        setSelectedArticle(null);
                                      }}
                                    >
                                      Cancel
                                    </Button>
                                    <Button
                                      variant="destructive"
                                      onClick={() => handleDecline(article._id)}
                                      disabled={!declineReason.trim()}
                                    >
                                      Decline Article
                                    </Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>
                            </>
                          )}

                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Delete Article
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete "
                                  {article.title}"? This action cannot be
                                  undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(article._id)}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default AdminAllArticles;
