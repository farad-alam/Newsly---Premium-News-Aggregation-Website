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
import ArticleCard from "./article-card";
import { useNavigate } from "react-router";
import { useArticles } from "@/context/ArticleContext";
import { useAuth } from "@/context/AuthContext";
import { tagOptions } from "../Add Article/add-article-form";
import { getAllPublisher } from "@/apiHandler/publisherApiHandler";
const root_url = import.meta.env.VITE_ROOT_URL;

export default function AllArticles() {
  const [filteredArticles, setFilteredArticles] = useState([]);
  const { articles } = useArticles();
  const [publishers, setPublishers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPublisher, setSelectedPublisher] = useState("All");
  const [selectedTags, setSelectedTags] = useState([]);
  const { user } = useAuth();
  // const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const hasSubscription = user.dbdata.premiumStatus;

  async function fetchArticles(filters = {}) {
    setLoading(true);
    const queryParams = new URLSearchParams(filters).toString();
    const response = await fetch(`${root_url}/api/articles?${queryParams}`);
    const data = await response.json();
    setLoading(false);
    return data.data;
  }

  // Fetch articles data
  useEffect(() => {
    const filters = {
      publisher: selectedPublisher,
      tag: selectedTags,
      search: searchTerm,
    };
    // console.log("Filter query", filters);
    const fetchArticlesInEffect = async () => {
      try {
        const articles = await fetchArticles(filters);
        // console.log("Articles from db", articles);
        setFilteredArticles(articles);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching articles:", error);
        setLoading(false);
      }
    };

    fetchArticlesInEffect();
  }, [searchTerm, selectedTags, selectedPublisher]);

  // console.log("filteredArticles :", filteredArticles);

  useEffect(() => {
    const fetchPublishers = async () => {
      try {
        const publisher = await getAllPublisher();
        if (publisher.success) {
          setPublishers(
            publisher.data.data.sort((a, b) => a.name.localeCompare(b.name))
          );
        } else {
          setPublishers([]);
        }
      } catch (error) {
        console.error("Error fetching publishers:", error);
        setPublishers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPublishers();
  }, []);
  
  const allTags = useMemo(() => {
    const tags = tagOptions.map((option) => option.label);
    return [...new Set(tags)].sort();
  }, []);

  // console.log("selected tags", selectedTags);
  const handleTagSelect = (tag) => {
    if (!selectedTags.includes(tag)) {
      setSelectedTags((prevTags) => [...prevTags, tag]);
    }
  };

  const handleTagRemove = (tag) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
  };

  const handleDetailsClick = (articleId) => {
    // Navigate to article details page
    // console.log(`Navigate to article details: ${articleId}`);
    // You can implement navigation logic here
    navigate(`/article/${articleId}`);
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedPublisher("All");
    setSelectedTags([]);
  };

  // if (loading) {
  //   return (
  //     <div className="container mx-auto px-4 py-8">
  //       <div className="flex items-center justify-center h-64">
  //         <div className="text-lg">Loading articles...</div>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">All Articles</h1>
        <p className="text-muted-foreground">
          Discover approved articles from various publishers
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            key="search-input"
            placeholder="Search articles by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            autoFocus={true}
          />
        </div>

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Publisher Filter */}
          <div className="flex-1">
            <Select
              value={selectedPublisher}
              onValueChange={setSelectedPublisher}
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by publisher" />
              </SelectTrigger>
              <SelectContent defaultSelect={"All"}>
                <SelectItem value="All">All Publishers</SelectItem>
                {publishers.map((publisher) => (
                  <SelectItem key={publisher} value={publisher._id}>
                    {publisher.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Tags Filter */}
          <div className="flex-1">
            <Select onValueChange={handleTagSelect}>
              <SelectTrigger>
                <SelectValue placeholder="Add tag filter" />
              </SelectTrigger>
              <SelectContent>
                {allTags.map((tag) => (
                  <SelectItem
                    key={tag}
                    value={tag}
                    disabled={selectedTags.includes(tag)}
                  >
                    {tag}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Clear Filters */}
          {(searchTerm ||
            selectedPublisher !== "all" ||
            selectedTags.length > 0) && (
            <Button variant="outline" onClick={clearAllFilters}>
              <X className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          )}
        </div>

        {/* Selected Tags */}
        {selectedTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-muted-foreground">Tags:</span>
            {selectedTags.map((tag) => (
              <Badge key={tag} variant="secondary" className="cursor-pointer">
                {tag}
                <X
                  className="w-3 h-3 ml-1"
                  onClick={() => handleTagRemove(tag)}
                />
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-muted-foreground">
          Showing {filteredArticles.length} of {articles.length} articles
        </p>
      </div>

      {/* Articles Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <ArticleCard
              key={article.id}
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
