import Button from "./Button.jsx";

function Card(props) {
  return (
    <div
      className=" p-2 m-4 rounded-lg shadow-md bg-gray-100 flex items-center
                  transition-all duration-300 ease-out
                  hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/40"
    >
      <div className="inline-block">
        <p>Name: {props.name}</p>
        <p>Role: {props.role}</p>
      </div>

      <div className="ml-auto">
        <Button text="Click Me" />
      </div>
    </div>
  );
}

export default Card;
