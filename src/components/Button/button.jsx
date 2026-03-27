import React from "react";
import PropTypes from "prop-types";
import clsx from "clsx";

const ButtonTypes = {
  primary: "bg-primary text-white hover:bg-hoverPrimary px-5",
  secondary: "bg-indigo text-black hover:bg-hoverIndigo px-5",
  outline:
    "bg-transparent text-indigo border border-indigo hover:bg-indigo hover:text-black px-5",
  no_border: "bg-transparent text-orange px-0",
  outline1: "border border-primary rounded px-5",
  outline2: "border border-primary rounded border-white px-5",
};

const PhenikaaButton = ({
  onClick,
  title,
  type = "primary",
  icon: Icon = null,
  buttonType = "button",
}) => {
  return (
    <button
      className={clsx(
        "py-3 rounded flex justify-center items-center w-fit",
        ButtonTypes[type]
      )}
      type={buttonType}
      onClick={onClick}
    >
      <h6 className={clsx({ "mr-2": Icon })}>
        {title}
      </h6>
      {Icon && <Icon size={16} stroke={2} />}
    </button>
  );
};

PhenikaaButton.propTypes = {
  onClick: PropTypes.func,
  title: PropTypes.string.isRequired,
  type: PropTypes.oneOf([
    "primary",
    "secondary",
    "outline",
    "outline1",
    "outline2",
  ]),
  icon: PropTypes.elementType,
  buttonType: PropTypes.oneOf(["button", "submit", "reset"]),
};

export default PhenikaaButton;
