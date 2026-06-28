import React from "react";
import SideBar from "../components/templates/SideBar";
import Main from "../components/templates/Main";

const style = { display: "flex" };
function HomePage() {
  return (
    <div style={style}>
      <SideBar />
      <Main />
    </div>
  );
}

export default HomePage;
