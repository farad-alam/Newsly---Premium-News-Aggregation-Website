import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router";
import Navbar1 from "./Navbar";

function Root() {
  return (
    <>
      <Navbar1></Navbar1>
      <Outlet></Outlet>
      <Footer></Footer>
    </>
  );
}

export default Root;
