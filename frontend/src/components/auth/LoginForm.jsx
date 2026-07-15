import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import api from "../../services/api";

function LoginForm() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {

    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {

      setLoading(true);

      const response = await api.post("/login", {
        email,
        password
      });

      localStorage.setItem("token", response.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert("Login Successful");

      navigate("/dashboard");

    }
    catch (error) {

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );

    }
    finally {

      setLoading(false);

    }

  };

  return (

    <div className="bg-white/90 backdrop-blur-xl w-full max-w-md rounded-2xl border border-slate-200/80 shadow-2xl p-10 z-10">

      <div className="text-center">

        <h1 className="text-4xl font-bold text-slate-800">
          Welcome Back
        </h1>

        <p className="text-slate-500 mt-3 font-medium">
          Login to continue using FoodVision AI
        </p>

      </div>

      <form className="mt-10" onSubmit={handleLogin}>

        <div className="mb-6">

          <label className="text-sm font-semibold text-slate-700">
            Email Address
          </label>

          <div className="flex items-center border border-slate-200 rounded-xl mt-2 px-4 bg-white/50 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50 transition duration-200">

            <FaEnvelope className="text-slate-400"/>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-4 outline-none bg-transparent text-slate-800"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />

          </div>

        </div>

        <div className="mb-6">

          <label className="text-sm font-semibold text-slate-700">
            Password
          </label>

          <div className="flex items-center border border-slate-200 rounded-xl mt-2 px-4 bg-white/50 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50 transition duration-200">

            <FaLock className="text-slate-400"/>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full p-4 outline-none bg-transparent text-slate-800"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />

          </div>

        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-4 rounded-xl font-bold shadow-md hover:shadow-lg transform active:scale-95 transition duration-200"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>

      <p className="text-center text-slate-600 mt-8">

        Don't have an account?

        <Link
          to="/register"
          className="text-blue-600 ml-2 font-semibold hover:underline"
        >
          Register
        </Link>

      </p>

    </div>

  );

}

export default LoginForm;