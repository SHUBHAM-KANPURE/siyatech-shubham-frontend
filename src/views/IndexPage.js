import React, { useEffect, useState } from "react";
import Header from "../layout/Header";
import ManageTables from "../components/ManageTables";
import Cookies from "js-cookie";

export default function IndexPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const checkAuth = () => {
    const token = localStorage.getItem("AuthToken");
    const user = Cookies.get("AuthUser");
    setIsLoggedIn(!!(token && user));
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <>
      <Header onLogout={checkAuth} />

      <div className="d-flex justify-content-center align-items-center mt-5">
        <h1>Welcome to Our Site</h1>
      </div>

      {isLoggedIn && <ManageTables />}
    </>
  );
}
