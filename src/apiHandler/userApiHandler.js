const root_url = import.meta.env.VITE_ROOT_URL;
export const createUser = async (userData) => {
  try {
    const response = await fetch(`${root_url}/api/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create user");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};


export const getUserByFirebaseID = async (firebaseID) => {
  try {
    const response = await fetch(`${root_url}/api/users/${firebaseID}`, );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create user");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updatePremiumUserStatus = async (userPrimiumData, userID) => {
  try {
    const response = await fetch(`${root_url}/api/users/premium/${userID}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userPrimiumData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update premium user");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateUser = async (userData, userID) => {
  try {
    const response = await fetch(`${root_url}/api/users/${userID}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update user");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getAllUser = async () => {
  try {
    const response = await fetch(`${root_url}/api/users`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to get all user");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};