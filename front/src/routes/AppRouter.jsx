import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../Auth/Login";
import Register from "../Auth/Register";
import Screens from "../MainScreen/Screens";
import Home from "../Pages/Home";
import Shop from "../Pages/Shop";
import About from "../Pages/About";

const AppRouter = () => {
  const router = createBrowserRouter([
    

    {
      path: "/",
      element: <Login />,   
    },
    {
      path: "/register",
      element: <Register />,
    },


    {
      path: "/home",
      element: <Screens />,
      children: [
        {
          index: true,
          element: <Home />,   
        },
      ],
    },
    {
      path: "/shop",
      element: <Screens />,
      children: [
        {
          index: true,
          element: <Shop />,
        },
      ],
    },
    {
      path: "/cart",
      element: <Screens />,
      children: [
        {
          index: true,
          element: <About />,
        },
      ],
    },
     

  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
