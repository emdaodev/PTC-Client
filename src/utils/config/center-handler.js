export const handleCenterSelect = (
  centerId,
  setSelectedCenter,
  setFilters,
  setPage,
  handleQuery
) => {
  console.log("Center selected:", centerId);
  setSelectedCenter(centerId);
  setFilters((prevFilters) => ({
    ...prevFilters,
    center: [centerId],
  }));
  setPage(0);
  handleQuery();
};
