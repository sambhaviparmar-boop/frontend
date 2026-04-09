import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

const Login = () => {
  const navigate = useNavigate();

  const { register, handleSubmit, reset } = useForm();

  const formSubmit = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (users) =>
        users?.email === data.email.trim() &&
        users?.password === data.password.trim(),
    );
    if (validUser) {
      alert("Loggin Successfully");
       navigate("/home")
    } else {
      alert("invalid Credentials ,Registered first ");
      navigate("/register")
    }
    reset();
   
  };
  return (
    <div className="h-screen bg-black flex  ">
      <div className="h-screen w-[50%] border-r text-white p-4">
        <h1 className="text-green-500 font-semibold text-2xl mt-60 ml-10">
          SkyMart
        </h1>
        <h2 className="text-xl font-semibold p-4 ml-6 text-green-500">
          Welcome back
        </h2>
        <h1 className="text-5xl font-semibold  ml-10">Shop the future today</h1>
        <p className="p-9 text-gray-300">
          Thousands of products, lightning-fast delivery, and prices that <br />{" "}
          make your wallet happy.
        </p>
        <div>
          <button className="border border-gray-100 p-5 text-amber-400 text-xl ml-10 rounded">
            20k+
          </button>

          <button className="border border-gray-100 p-5 text-green-400 text-xl ml-10 rounded">
            50k+
          </button>
          <button className="border border-gray-100 p-5 text-yellow-400 text-xl ml-10 rounded">
            4.9 Rating
          </button>
        </div>
      </div>

      <div className="h-[50%] w-[25%] rounded-xl ml-50 mt-50 bg-gray-800">
        <h1 className="font-semibold text-white p-4 text-4xl ml-30">Sign in</h1>
        <div className="flex flex-col outline-0 p-8 gap-4">
          <form
            onSubmit={handleSubmit(formSubmit)}
            className="flex flex-col gap-4"
          >
            <input
              {...register("email")}
              className="text-white outline-0 border-1 p-4 rounded"
              type="email"
              placeholder="Email address"
            />
            <input
              {...register("password")}
              className="text-white outline-0 border-1 p-4 rounded"
              type="text"
              placeholder="Password"
            />
            <button
              type="submit"
              className="bg-green-300 p-4 rounded active:scale-90"
            >
              Sign in{" "}
            </button>
            <p className="text-gray-100 ml-6">
              Don't have an account?{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-green-500 cursor-pointer active:scale-50"
              >
                Create one{" "}
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
