import { useState } from "react";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  function handleSubmit(e) {
    e.preventDefault();
    setUsername(formData.username);
    setEmail(formData.email);
    setPassword(formData.password);
  }
  return (
    <div className="flex flex-col items-center ">
      <h1 className="text-xl font-semibold m-4 ">Login Form Component</h1>

      <div>
        <form
          className="m-3 p-3 border-2 rounded-2xl shadow-2xl bg-gray-50 inline-block"
          onSubmit={(e) => {
            handleSubmit(e);
          }}
        >
          <label htmlFor="username">Username: </label>
          <input
            type="text"
            name="Username"
            className="border-2 border-black shadow-xl rounded-xl p-1 m-1 ml-5"
            id="username"
            placeholder="Enter your username"
            onChange={(e) => {
              setFormData({ ...formData, username: e.target.value });
            }}
          />
          <br />
          <label htmlFor="email">E-mail: </label>
          <input
            type="email"
            name="Email"
            className="border-2 border-black shadow-xl rounded-xl p-1 m-1 ml-12"
            id="email"
            placeholder="Enter your email"
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
            }}
          />
          <br />
          <label htmlFor="password">Password: </label>
          <input
            type="password"
            name="Password"
            className="border-2 border-black shadow-xl rounded-xl p-1 m-1 ml-6"
            id="password"
            placeholder="Enter your password"
            onChange={(e) => {
              setFormData({ ...formData, password: e.target.value });
            }}
          />
          <br />
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-2xl shadow-xl m-2"
          >
            Submit
          </button>
        </form>

        <div className="m-4 p-2">
          <p>Username: {username}</p>
          <p>Email: {email}</p>
          <p>Password: {password}</p>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
