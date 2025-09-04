"use client";

const Button = () => {
  return (
    <button
      className=" bg-green-500 rounded-2xl px-3 py-2 cursor-pointer"
      onClick={() => console.log("I have clicked here")}
    >
      Click here
    </button>
  );
};

export default Button;
