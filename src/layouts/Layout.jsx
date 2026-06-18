import React, { Children } from "react";
import Header from "./Header";
import Footer from "./Footer";
import styles from "./layout.module.css"

function Layout({ Children   }) {
  return (
    <>
      <Header />
      <div className={styles.main}> {Children} </div>
      <Footer />
    </>
  );
}

export default Layout;
