import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import AuthLayout from "../Layout/AuthLayout";
import Login from "../Pages/Login";
import Registration from "../Pages/Registration";
import Home from "../Pages/Home";
import Services from "../Pages/Services";
import About from "../Pages/About";
import ServiceDetails from "../Pages/ServiceDetails";
import PrivateRoute from "../Provider/PrivateRoute";
import UserDetails from "../Pages/UserDetails";
import UpdataUserDetails from "../Pages/UpdataUserDetails";
import Page404 from "../Pages/Page404";
import AddListing from "../Pages/AddListing";
import MyListings from "../Pages/MyListings";
import MyOrders from "../Pages/MyOrders";
import UpdateMyListing from "../Pages/UpdateMyListing";
import api from "../utils/api";

const fetchAllServices = async () => {
  try {
    const res = await api.get("/services");
    return Array.isArray(res.data) ? res.data : [];
  } catch (err) {
    console.error("Failed to fetch services:", err);
    return [];
  }
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomeLayout />,
    errorElement: <Page404 />,
    children: [
      {
        path: '/',
        element: <Home />,
        loader: fetchAllServices,
      },
      {
        path: '/services',
        element: <Services />,
        loader: fetchAllServices,
      },
      {
        path: '/services/:category',
        element: <Services />,
        loader: fetchAllServices,
      },
      {
        path: '/about',
        element: <About />,
      },
      {
        path: '/AddListing',
        element: <PrivateRoute><AddListing /></PrivateRoute>,
      },
      {
        path: '/MyListings',
        element: <PrivateRoute><MyListings /></PrivateRoute>,
      },
      {
        path: '/UpdateMyListings/:id',
        element: <PrivateRoute><UpdateMyListing /></PrivateRoute>,
      },
      {
        path: '/Orders',
        element: <PrivateRoute><MyOrders /></PrivateRoute>,
      },
      {
        path: 'serviceDetails/:id',
        element: <PrivateRoute><ServiceDetails /></PrivateRoute>,
      },
    ]
  },
  {
    path: 'auth',
    element: <AuthLayout />,
    errorElement: <Page404 />,
    children: [
      { path: '/auth/login', element: <Login /> },
      { path: '/auth/register', element: <Registration /> }
    ]
  },
  {
    path: '/user',
    element: <PrivateRoute><UserDetails /></PrivateRoute>,
  },
  {
    path: '/updateProfile',
    element: <PrivateRoute><UpdataUserDetails /></PrivateRoute>,
  },
  { path: '*', element: <Page404 /> }
]);

export default router;
