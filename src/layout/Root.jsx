import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router";
import Navbar1 from "./Navbar";
import { TwentyFirstToolbar } from "@21st-extension/toolbar-react";
import { ReactPlugin } from "@21st-extension/react";

function Root() {
  return (
    <>
      {process.env.NODE_ENV === "development" && (
        <TwentyFirstToolbar config={{ plugins: [ReactPlugin] }} />
      )}
      <div className="pt-8 w-11/12 max-w-[1200px]   mx-auto">
        <Navbar1></Navbar1>
      </div>
      <div className="pt-6 w-11/12 max-w-[1200px] mx-auto">
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </>
  );
}

export default Root;
