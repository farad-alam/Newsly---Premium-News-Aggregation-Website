const root_url = import.meta.env.VITE_ROOT_URL;

export const createArticle = async (articleData) => {
  try {
    const response = await fetch(`${root_url}/api/articles`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(articleData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.data || "Failed to create articles");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const fetchArticleById = async (articleID) => {
  try {
    const response = await fetch(`${root_url}/api/articles/${articleID}`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.data || "Failed to create articles");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getAllArticles = async () => {
  try {
    const response = await fetch(`${root_url}/api/articles/all`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.data || "Failed to get all articles");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};


export const fetchArticleByUserId = async (userID) => {
  try {
    const response = await fetch(`${root_url}/api/articles/byuser/${userID}`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.data || "Failed to create articles");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
;
export const updateArticle = async (articleID, finalData) => {
  try {
    const response = await fetch(`${root_url}/api/articles/${articleID}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(finalData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.data || "Failed to Update articles");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteArticleById = async (articleID) => {
  try {
    const response = await fetch(`${root_url}/api/articles/${articleID}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();
    // console.log(data);

    if (!response.ok) {
      throw new Error(data.data || "Failed to Delete articles");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};