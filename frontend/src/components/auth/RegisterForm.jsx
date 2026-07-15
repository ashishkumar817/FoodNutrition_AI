import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import api from "../../services/api";

function RegisterForm() {

  const navigate = useNavigate();

  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const [loading,setLoading]=useState(false);

  const handleRegister = async (e)=>{

    e.preventDefault();

    if(!name || !email || !password){

      alert("Fill all fields");

      return;

    }

    try{

      setLoading(true);

      await api.post("/register",{

        name,
        email,
        password

      });

      alert("Registration Successful");

      navigate("/login");

    }

    catch(error){

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );

    }

    finally{

      setLoading(false);

    }

  };

  return (

    <div className="bg-white/90 backdrop-blur-xl w-full max-w-md rounded-2xl border border-slate-200/80 shadow-2xl p-10 z-10">

      <div className="text-center">

        <h1 className="text-4xl font-bold text-slate-800">
          Create Account
        </h1>

        <p className="text-slate-500 mt-3 font-medium">
          Join FoodVision AI today
        </p>

      </div>

      <form className="mt-10" onSubmit={handleRegister}>

        <div className="mb-5">

          <label className="text-sm font-semibold text-slate-700">
            Full Name
          </label>

          <div className="flex items-center border border-slate-200 rounded-xl mt-2 px-4 bg-white/50 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50 transition duration-200">

            <FaUser className="text-slate-400"/>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-4 outline-none bg-transparent text-slate-800"
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />

          </div>

        </div>

        <div className="mb-5">

          <label className="text-sm font-semibold text-slate-700">
            Email Address
          </label>

          <div className="flex items-center border border-slate-200 rounded-xl mt-2 px-4 bg-white/50 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50 transition duration-200">

            <FaEnvelope className="text-slate-400"/>

            <input
              type="email"
              placeholder="Enter email"
              className="w-full p-4 outline-none bg-transparent text-slate-800"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />

          </div>

        </div>

        <div className="mb-5">

          <label className="text-sm font-semibold text-slate-700">
            Password
          </label>

          <div className="flex items-center border border-slate-200 rounded-xl mt-2 px-4 bg-white/50 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50 transition duration-200">

            <FaLock className="text-slate-400"/>

            <input
              type="password"
              placeholder="Enter password"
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
          {loading ? "Registering..." : "Register"}
        </button>

      </form>

      <p className="text-center text-slate-600 mt-8">

        Already have an account?

        <Link
          to="/login"
          className="text-blue-600 ml-2 font-semibold hover:underline"
        >
          Login
        </Link>

      </p>

    </div>

  );

}

export default RegisterForm;