const BoxDetail = ({ border, label, detail }) => {
  return (
    <div
      className={`flex flex-col md:flex-row md:items-center w-full border-b-2 ${border} gap-4 md:gap-[60px]`}
    >
      <div className="flex w-[175px] justify-start items-start">
        <h6>{label}</h6>
      </div>
      <div className="flex justify-start items-start">
        <h6 className="text-orange font-semibold">{detail}</h6>
      </div>
    </div>
  );
};

export default BoxDetail;
