import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import SingUp from "./auth/singUp";
import SingIn from "./auth/SingIn";
import AllProdects from "./components/AllProducts";

function App() {
  return (
    <>
      {/* create react router  */}

      {/* <SingUp /> */}
      {/* <SingIn /> */}
      <AllProdects />
    </>
  );
}

export default App;
