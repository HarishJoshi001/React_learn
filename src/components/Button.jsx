const Button = ({ text = "Click Me", onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        px-4 py-2
        text-base font-medium text-white
        rounded-xl
        bg-linear-to-r from-indigo-500 to-purple-500
        shadow-lg shadow-indigo-500/30
        transition-all duration-300 ease-out
        hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/40
        active:translate-y-0 active:shadow-md
        focus:outline-none
        
      "
    >
      {text}
    </button>
  );
};

export default Button;
