import { useEffect, useState } from "react";

const useFetch = (api) => {
  const [sources, setSources] = useState(null);
  const [loading, setIsLoading] = useState(false);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const res = await api;
      setSources(res);
      setIsLoading(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [sources, loading, setSources];
};

export default useFetch;
