import { Outlet } from "react-router-dom";
import { useState } from "react";

const Layout = () => {
  const [data, setData] = useState([]); // single source of truth

  return <Outlet context={{ data, setData }} />;
};

export default Layout;
