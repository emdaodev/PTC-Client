"use client";

import PurchasePage from "@/components/QRCode/page";

const ResultPage = ({ user, course }) => {
  return (
    <div className="flex flex-col items-center">
      <PurchasePage user={user} course={course} />
    </div>
  );
};

export default ResultPage;
