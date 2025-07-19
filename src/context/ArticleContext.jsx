import { fetchArticleById } from "@/apiHandler/ArticleApiHandler";
import { getAllPublisher } from "@/apiHandler/publisherApiHandler";
import React, { createContext, useContext, useState, useEffect } from "react";
// import { articlesData } from "../data/articles.js";
const root_url = import.meta.env.VITE_ROOT_URL;

const ArticleContext = createContext();

export const useArticles = () => {
  const context = useContext(ArticleContext);
  if (!context) {
    throw new Error("useArticles must be used within an ArticleProvider");
  }
  return context;
};

export const ArticleProvider = ({ children }) => {
  const [articles, setArticles] = useState([]);
  const [publishers, setPublishers] = useState([]);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load articles from localStorage or use default data
    async function fetchArticles() {
      setLoading(true)
      const response = await fetch(`${root_url}/api/articles`);
      const data = await response.json();
      console.log(data.data);
      setArticles(data.data);
      setLoading(false)
    }
    fetchArticles();
  }, []);

  // Load publisher form database
  useEffect(() => {
    async function fetchPublishers() {
      setLoading(true)
      const response = await getAllPublisher()
      if (response.success) {
        console.log(response.data.data);
        setPublishers(response.data.data)
        setLoading(false)
      } else{
        console.error(response.error)
        setLoading(false);
      }
      
    }
    fetchPublishers();
  }, []);

  // useEffect(() => {
  //   // Save articles to localStorage whenever articles change
  //   if (articles.length > 0) {
  //     localStorage.setItem("articles", JSON.stringify(articles));
  //   }
  // }, [articles]);

  const incrementViewCount = (articleId) => {
    setArticles((prevArticles) =>
      prevArticles.map((article) =>
        article.id === parseInt(articleId)
          ? { ...article, viewCount: (article.viewCount || 0) + 1 }
          : article
      )
    );
  };

  // const getArticleById = async (id) => {
  //   setLoading(true)
  //   const response = await fetchArticleById(id)
  //   if (response.success) {
  //     return response.data.data
  //   }
  //   console.error("some error occured", response.error)
  // };

  const getTrendingArticles = () => {
    return [...articles]
      .sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0))
      .slice(0, 5);
  };
  const deleteArticle = (articleId) => {
    setArticles((prevArticles) =>
      prevArticles.filter((article) => article.id !== parseInt(articleId))
    );
  };

  return (
    <ArticleContext.Provider
      value={{
        articles,
        incrementViewCount,
        getTrendingArticles,
        deleteArticle,
        publishers,
        loading,
      }}
    >
      {children}
    </ArticleContext.Provider>
  );
};
