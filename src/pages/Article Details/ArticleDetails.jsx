import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Eye,
  Calendar,
  Clock,
  User,
  Tag,
  Share2,
  Bookmark,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useArticles } from "@/context/ArticleContext";
import { fetchArticleById } from "@/apiHandler/ArticleApiHandler";


const ArticleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { incrementViewCount, getTrendingArticles } =
    useArticles();
  const [article, setArticle] = useState(null);
  const [trendingArticles, setTrendingArticles] = useState([]);
  const [isBookmarked, setIsBookmarked] = useState(false);

  // console.log("article id", id);
  useEffect(() => {
    async function fetchSingleArticle(id) {
      const foundArticle = await fetchArticleById(id);
      if (foundArticle.success) {
        setArticle(foundArticle.data.data);
        // Increment view count when article is loaded
        incrementViewCount(id);
        // Get trending articles
        setTrendingArticles(getTrendingArticles());
      }
    }
    if (id) {
      fetchSingleArticle(id)
    }
  }, [id, incrementViewCount, getTrendingArticles]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.description,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Article not found
          </h2>
          <p className="text-gray-600 mb-4">
            The article you're looking for doesn't exist.
          </p>
          <Button onClick={() => navigate("/")} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen border rounded-2xl">
      {/* Header */}
      <header className="shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/articles">
              <Button className="flex items-center">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Articles
              </Button>
            </Link>

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" onClick={handleShare}>
                <Share2 className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleBookmark}
                className={isBookmarked ? "text-blue-600" : ""}
              >
                <Bookmark
                  className="w-4 h-4"
                  fill={isBookmarked ? "currentColor" : "none"}
                />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-xl shadow-lg overflow-hidden"
            >
              {/* Hero Image */}
              <div className="relative h-64 sm:h-80 lg:h-96">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                {article.isPremium && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Premium
                    </span>
                  </div>
                )}
              </div>

              {/* Article Content */}
              <div className="p-6 sm:p-8">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {article.tags.map((tag, index) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </motion.span>
                  ))}
                </div>

                {/* Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl sm:text-4xl font-bold mb-4 leading-tight"
                >
                  {article.title}
                </motion.h1>

                {/* Meta Information */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-wrap items-center gap-4 text-sm  mb-6 pb-6 border-b border-gray-200"
                >
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    {article.author.name}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(article.publishedDate).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }
                    )}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {article.readTime} min read
                  </div>
                  <div className="flex items-center">
                    <Eye className="w-4 h-4 mr-1" />
                    {article.viewCount || 0} views
                  </div>
                </motion.div>

                {/* Publisher */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mb-6"
                >
                  <span className="text-sm text-gray-500">Published by</span>
                  <div className="text-lg font-semibold text-blue-600">
                    {article.publisher.name}
                  </div>
                </motion.div>

                {/* Description */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mb-8"
                >
                  <p className="text-lg leading-relaxed font-medium italic border-l-4 border-blue-500 pl-4 bg-accent p-4 rounded-r-lg">
                    {article.description}
                  </p>
                </motion.div>

                {/* Long Description */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="prose prose-lg max-w-none"
                >
                  <div className=" leading-relaxed space-y-4">
                    {article?.longDescription?.split("\n")
                      .map((paragraph, index) => (
                        <p key={index} className="text-base leading-7">
                          {paragraph}
                        </p>
                      ))}
                  </div>
                </motion.div>
              </div>
            </motion.article>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              {/* Trending Articles */}
              <div className=" rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold  mb-4 flex items-center">
                  <Eye className="w-5 h-5 mr-2 text-orange-500" />
                  Trending Articles
                </h3>
                <div className="space-y-4">
                  {trendingArticles
                    .slice(0, 3)
                    .map((trendingArticle, index) => (
                      <motion.div
                        key={trendingArticle.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0"
                      >
                        <div className="flex space-x-3">
                          <img
                            src={trendingArticle.image}
                            alt={trendingArticle.title}
                            className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <button
                              onClick={() =>
                                navigate(`/article/${trendingArticle._id}`)
                              }
                              className="text-sm font-medium hover:text-blue-600 transition-colors duration-200 line-clamp-2 text-left"
                            >
                              {trendingArticle.title}
                            </button>
                            <div className="flex items-center mt-1 text-xs text-gray-500">
                              <Eye className="w-3 h-3 mr-1" />
                              {trendingArticle.viewCount || 0} views
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                </div>
              </div>

              {/* Article Stats */}
              <div className=" rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold  mb-4">Article Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="">Views</span>
                    <span className="font-semibold ">
                      {article.viewCount || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="">Read Time</span>
                    <span className="font-semibold t">{article.readTime}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="">Published</span>
                    <span className="font-semibold ">
                      {new Date(article.publishedDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetails;
