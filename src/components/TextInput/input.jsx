import Image from "next/image";

const TextInput = ({
  text,
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  style,
  icon,
  background,
  disabled,
}) => {
  return (
    <div className={`flex flex-col w-full`}>
      <div className="flex mb-2 items-center">
        <h6 className={`${error ? "text-red-500" : `${text}`} mr-3`}>
          {label}
        </h6>
        {error && <h6 className="text-red-400 font-normal">{error}</h6>}
      </div>
      <div
        className={`flex items-center border  bg-transparent bg-opacity-60 focus-within:ring-2 focus-within:ring-black`}
      >
        <input
          type={type}
          placeholder={label}
          value={value}
          name={name}
          onChange={onChange}
          disabled={disabled}
          className={`${background} flex-grow px-4 py-3 text-base font-normal placeholder: border-none focus:outline-none ${
            error ? "border-red-500" : `${style}`
          }`}
          style={{ paddingRight: icon ? "2rem" : undefined }}
        />
        {icon && (
          <div className="px-3">
            <Image
              src={icon}
              width={16}
              height={16}
              className="w-4 h-4"
              style={{ width: "auto", height: "auto" }}
              alt="icon"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default TextInput;
