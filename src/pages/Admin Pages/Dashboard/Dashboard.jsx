import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Chart } from "react-google-charts";
import {
  Users,
  FileText,
  Building2,
  TrendingUp,
  Eye,
  Crown,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useArticles } from "@/context/ArticleContext";
import { getAllPublisher } from "@/apiHandler/publisherApiHandler";
import { getAllUser } from "@/apiHandler/userApiHandler";
import { getAllArticles } from "@/apiHandler/ArticleApiHandler";

const Dashboard = () => {
  const [articles, setArticles] = useState([]);
  // const { articles } = useArticles();
  const [users, setUsers] = useState([]);
  const [publishers, setPublishers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [publisherRes, userRes, allArticlesRes] = await Promise.all([
          getAllPublisher(),
          getAllUser(),
          getAllArticles(),
        ]);

        if (publisherRes.success) {
          setPublishers(publisherRes.data.data);
        } else {
          console.error("Publisher fetch error:", publisherRes.error);
        }

        if (userRes.success) {
          setUsers(userRes.data.data);
        } else {
          console.error("User fetch error:", userRes.error);
        }

        if (allArticlesRes.success) {
          setArticles(allArticlesRes.data.data);
        } else {
          console.error("User fetch error:", allArticlesRes.error);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  // Calculate publisher distribution for pie chart
  const getPublisherData = () => {
    const publisherCounts = {};
    articles.forEach((article) => {
      publisherCounts[article.publisher.name] =
        (publisherCounts[article.publisher.name] || 0) + 1;
    });

    const total = articles.length;
    const data = [["Publisher", "Articles"]];

    Object.entries(publisherCounts).forEach(([publisher, count]) => {
      data.push([publisher, count]);
    });

    return data;
  };

  // Monthly article data for line chart
  const getMonthlyData = () => {
    const monthlyData = {};
    articles.forEach((article) => {
      const month = new Date(article.publishedDate).toLocaleDateString(
        "en-US",
        {
          year: "numeric",
          month: "short",
        }
      );
      monthlyData[month] = (monthlyData[month] || 0) + 1;
    });

    const data = [["Month", "Articles Published"]];
    Object.entries(monthlyData)
      .sort(([a], [b]) => new Date(a) - new Date(b))
      .forEach(([month, count]) => {
        data.push([month, count]);
      });

    return data;
  };

  // Status distribution for bar chart
  const getStatusData = () => {
    const statusCounts = { approved: 0, pending: 0, declined: 0 };
    articles.forEach((article) => {
      statusCounts[article.status] = (statusCounts[article.status] || 0) + 1;
    });

    return [
      ["Status", "Count"],
      ["Approved", statusCounts.approved],
      ["Pending", statusCounts.pending],
      ["Declined", statusCounts.declined],
    ];
  };

  const stats = [
    {
      name: "Total Users",
      value: users.length,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      name: "Total Articles",
      value: articles.length,
      icon: FileText,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      name: "Publishers",
      value: publishers.length,
      icon: Building2,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      name: "Premium Articles",
      value: articles.filter((a) => a.isPremium).length,
      icon: Crown,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading dashboard...</div>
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
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Overview of your platform's performance and statistics
        </p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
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

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Publisher Distribution Pie Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Articles by Publisher</CardTitle>
              <CardDescription>
                Distribution of articles across different publishers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Chart
                chartType="PieChart"
                data={getPublisherData()}
                options={{
                  title: "Publisher Distribution",
                  pieHole: 0.4,
                  is3D: false,
                  colors: [
                    "#3B82F6",
                    "#10B981",
                    "#F59E0B",
                    "#EF4444",
                    "#8B5CF6",
                    "#06B6D4",
                  ],
                  legend: { position: "bottom" },
                  chartArea: { width: "90%", height: "70%" },
                }}
                width="100%"
                height="300px"
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Article Status Bar Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Article Status</CardTitle>
              <CardDescription>
                Current status distribution of all articles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Chart
                chartType="ColumnChart"
                data={getStatusData()}
                options={{
                  title: "Article Status Distribution",
                  colors: ["#10B981", "#F59E0B", "#EF4444"],
                  hAxis: { title: "Status" },
                  vAxis: { title: "Number of Articles" },
                  legend: { position: "none" },
                  chartArea: { width: "80%", height: "70%" },
                }}
                width="100%"
                height="300px"
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Monthly Articles Line Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Monthly Article Publications</CardTitle>
            <CardDescription>
              Trend of article publications over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Chart
              chartType="LineChart"
              data={getMonthlyData()}
              options={{
                title: "Articles Published Per Month",
                curveType: "function",
                legend: { position: "bottom" },
                hAxis: { title: "Month" },
                vAxis: { title: "Articles Published" },
                colors: ["#3B82F6"],
                chartArea: { width: "85%", height: "70%" },
              }}
              width="100%"
              height="400px"
            />
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Dashboard;
