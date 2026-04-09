import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const { register, handleSubmit, reset } = useForm();

  const submit = (data) => {
   
    if (data.password !== data.confirmPassword) {
      alert("Password is incorrect");
      return;
    }

  

 
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(data);

    localStorage.setItem("users", JSON.stringify(users));

    reset();
    alert("Registered Successfully ✅");
    navigate("/");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white w-[400px] p-8 rounded-xl shadow-md">

        <h2 className="text-2xl font-semibold text-center mb-6">
          Register
        </h2>

        <form onSubmit={handleSubmit(submit)} className="space-y-4">


          <div>
            <label className="text-sm font-medium">Full Name</label>
            <input
              {...register("name")}
              type="text"
              placeholder="Enter your name"
              className="w-full mt-1 px-4 py-2 border rounded-md outline-none"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              {...register("email")}
              type="email"
              placeholder="Enter email"
              className="w-full mt-1 px-4 py-2 border rounded-md outline-none"
            />
          </div>


          <div>
            <label className="text-sm font-medium">Password</label>
            <input
              {...register("password")}
              type="password"
              placeholder="Enter password"
              className="w-full mt-1 px-4 py-2 border rounded-md outline-none"
            />
          </div>


          <div>
            <label className="text-sm font-medium">Confirm Password</label>
            <input
              {...register("confirmPassword")}
              type="password"
              placeholder="Confirm password"
              className="w-full mt-1 px-4 py-2 border rounded-md outline-none"
            />
          </div>

  
          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded-md active:scale-95"
          >
            Register
          </button>
        </form>

       
        <p className="text-sm text-center mt-4">
          Already have an account?
          <span
            onClick={() => navigate("/")}
            className="text-green-600 cursor-pointer"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}