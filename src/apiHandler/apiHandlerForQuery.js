const root_url = import.meta.env.VITE_ROOT_URL;

export const fetchAllPublishers = async () => {
  const response = await fetch(`${root_url}/api/publishers`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to retrieve publishers");
  }

  return data; // return just the data to keep it clean
};
