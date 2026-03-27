const { useSearchParams } = require("next/navigation");

const useGetParams = (key) => {
  const searchParams = useSearchParams();
  const search = searchParams.get(key);
  return search;
};

export default useGetParams;
