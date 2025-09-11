import React, { useContext, useState } from "react";
import UserContext from "../Context/UserContext";

const Login = () => {
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");

  const { setUser } = useContext(UserContext);

  const submitHandler = (event) => {
    event.preventDefault();
    setUser({ userName, password });
  };


  return (

    <div className="flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">

      <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-8">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
            05-Context Api <br />
          Login
        </h2>
        <form onSubmit={submitHandler} className="space-y-4">
          <input
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-800 placeholder-gray-400"
            type="text"
            placeholder="Username"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-800 placeholder-gray-400"
            type="password"
            placeholder="Password"
          />
          <button
            type="submit"
            className="w-full py-2 px-4 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-md hover:from-indigo-500 hover:to-purple-500 transition-all duration-200"
            onClick={submitHandler}
          >
            Sign In
          </button>
        </form>

      </div>
    </div>
  );
};

export default Login;
