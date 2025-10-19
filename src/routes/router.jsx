import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Components/Pages/Home";
import CategoryNews from "../Components/Pages/CategoryNews";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
      {
        path:"",
        element:<Home></Home>,
      },
      {
        path:"/category/:id",
        element:<CategoryNews></CategoryNews>,
        loader: ()=> fetch("/news.json")
      },
    ],
  },
  {
    path: "/auth",
    element: <h1>Authentication Layout</h1>,
  },
  {
    path: "/news",
    element: <h1>News Layout</h1>,
  },
  {
    path: "/*",
    element: <h1>404 Error Layout</h1>,
  },

]);

export default router;