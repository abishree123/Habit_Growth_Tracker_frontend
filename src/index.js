import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Pages
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Managehabits from "./Pages/Managehabits";
import Dashboard from "./Pages/Dashboard";
import Progress from "./Pages/Progress";
import Reminder from "./Pages/Reminder";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

const routerVariables = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "managehabits",
        element: <Managehabits />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "progress",
        element: <Progress />,
      },
      {
        path: "reminder",
        element: <Reminder />,
      },
      {
        path: "reminder/:remId",
        element: <Reminder />,
      },
      {
        path: "about",
        element: <About Us />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "*",
        element: <h1>Page Not Found - Check URL</h1>,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider router={routerVariables} />
  </React.StrictMode>
);

reportWebVitals();
