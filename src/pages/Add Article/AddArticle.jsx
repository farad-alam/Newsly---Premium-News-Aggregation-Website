import React, { useEffect, useState } from "react";
import AddArticleForm from "./add-article-form";
import { useAuth } from "@/context/AuthContext";
import { fetchArticleByUserId } from "@/apiHandler/ArticleApiHandler";
import ArticleLimitNotice from "@/components/ArticleLimitNotice";

function AddArticle() {
  const { user } = useAuth();
  const [isNormal, setIsNormal] = useState(true);

  const checkNormal = async () => {
    if (user?.dbdata.role === "user" && user.dbdata.premiumStatus === false) {
      const articleByuser = await fetchArticleByUserId(user.dbdata._id);
      if (articleByuser.success) {
        articleByuser.data.data.length >= 1
          ? setIsNormal(true)
          : setIsNormal(false);
      }
    } else {
      setIsNormal(false);
    }
  };

  useEffect(() => {
    checkNormal();
  }, [user]);

  return (
    <main className="flex w-full min-h-screen flex-col items-center justify-center p-24">
      {isNormal ? (
        <ArticleLimitNotice />
      ) : (
        <>
          <div>
            <h2 className="text-4xl font-semibold py-5">Add New Article</h2>
          </div>
          <AddArticleForm checkNormalUser={checkNormal} />
        </>
      )}
    </main>
  );
}

export default AddArticle;
