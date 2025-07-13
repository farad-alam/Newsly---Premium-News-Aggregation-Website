import React, { createContext, useContext, useState, useEffect } from "react";
// import { articlesData } from "../data/articles.js";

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

  useEffect(() => {
    // Load articles from localStorage or use default data
    async function fetchArticles() {
      const response = await fetch("/articles-data.json");
      const data = await response.json();
      console.log(data);
      setArticles(data.articles);
    }
    fetchArticles();
  }, []);

  useEffect(() => {
    // Save articles to localStorage whenever articles change
    if (articles.length > 0) {
      localStorage.setItem("articles", JSON.stringify(articles));
    }
  }, [articles]);

  const incrementViewCount = (articleId) => {
    setArticles((prevArticles) =>
      prevArticles.map((article) =>
        article.id === parseInt(articleId)
          ? { ...article, viewCount: (article.viewCount || 0) + 1 }
          : article
      )
    );
  };

  const getArticleById = (id) => {
    return articles.find((article) => article.id === parseInt(id));
  };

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
        getArticleById,
        getTrendingArticles,
        deleteArticle,
      }}
    >
      {children}
    </ArticleContext.Provider>
  );
};
