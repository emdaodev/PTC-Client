export const convertDateTime = (date) => {
  const dateObj = new Date(date);
  const options = { year: "numeric", month: "long", day: "numeric" };
  const formattedDate = dateObj.toLocaleDateString("en-US", options);
  return formattedDate;
};

export const convertDateTimeString = (dateStr) => {
  const date = new Date(dateStr);
  const options = { day: "2-digit", month: "2-digit", year: "numeric" };
  const formattedDate = date.toLocaleDateString("en-GB", options);
  return formattedDate;
};

export const formatDate = (date) => {
  const cDate = new Date(date);
  const day = String(cDate.getDate()).padStart(2, '0');
  const month = String(cDate.getMonth() + 1).padStart(2, '0'); // Tháng trong JavaScript bắt đầu từ 0
  const year = cDate.getFullYear();

  return `${day}/${month}/${year}`;
}