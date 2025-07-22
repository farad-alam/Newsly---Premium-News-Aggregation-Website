import { useState, useEffect, useMemo } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
import ArticleCard from "../All Articles/article-card";
import { getAllArticles } from "@/apiHandler/ArticleApiHandler";
import { useAuth } from "@/context/AuthContext";


export default function PremiumArticles() {
  const [articles, setArticles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPublisher, setSelectedPublisher] = useState("all");
  const [selectedTags, setSelectedTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate()
  const {user} =useAuth()
  const hasSubscription = user.dbdata.isPremium

  // Fetch articles data
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await getAllArticles()
        const data = response.data.data
        const premium = data.filter(
          (article) => article.isPremium === true
        );
        setArticles(premium);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching articles:", error);
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

 

  const handleDetailsClick = (articleId) => {
    // Navigate to article details page
    // console.log(`Navigate to article details: ${articleId}`);
    // You can implement navigation logic here
    navigate(`/article/${articleId}`);
  };


  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">Loading articles...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Premium Articles</h1>
        <p className="text-muted-foreground">
          Discover approved articles from various publishers
        </p>
      </div>

      {/* Articles Grid */}
      {articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard
              key={article._id}
              article={article}
              hasSubscription={hasSubscription}
              onDetailsClick={handleDetailsClick}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No articles found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search terms or filters
          </p>
        </div>
      )}
    </div>
  );
}