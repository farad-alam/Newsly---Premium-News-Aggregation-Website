const root_url = import.meta.env.VITE_ROOT_URL;

export const createPublisher = async (publisherData) => {
  try {
    const response = await fetch(`${root_url}/api/publishers`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(publisherData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create publisher");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getAllPublisher = async () => {
  try {
    const response = await fetch(`${root_url}/api/publishers`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to retrive all publisher");
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};