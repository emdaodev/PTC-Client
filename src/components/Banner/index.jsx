import Container from "@/components/Container";

const Banner = ({ className, title, description, image }) => {
  return (
    <div
      className={`${className} flex flex-col w-full justify-center item-center bg-no-repeat bg-cover`}
      style={{ backgroundImage: `url(${image})`, zIndex: "-1" }}
    >
      <div
        className="flex flex-col w-full h-full justify-center items-center bg-primary bg-opacity-60
       backdrop-blur-none md:py-[100px] py-[50px]"
      >
        <Container className={"justify-center"}>
          <div className="flex flex-col text-center">
            <h3 className="text-white">{title}</h3>
            <h1 className="text-orange">{description}</h1>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Banner;
