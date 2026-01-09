import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

export default function Header({ onLogout }) {
  const [token, setToken] = useState("");

  const navigate = useNavigate();

  let userInfo;
  if (Cookies.get("AuthUser")) {
    userInfo = JSON.parse(Cookies.get("AuthUser"));
  }

  let userToken;
  useEffect(() => {
    userToken = localStorage.getItem("AuthToken");
    if (userToken) {
      userToken = userToken.replace(/^"|"$/g, "");
      setToken(userToken);
    }
  }, [userToken]);

  const handleLogout = () => {
    localStorage.removeItem("AuthToken");
    Cookies.remove("AuthUser");

    if (onLogout) onLogout(); 

    navigate("/");
  };

  return (
    <>
      <nav class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid">
          <a class="navbar-brand" href="#">
            LOGO
          </a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div
            class="collapse navbar-collapse justify-content-end"
            id="navbarSupportedContent"
          >
            <form class="d-flex" role="search">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0 align-items-center">
                {!userInfo && (
                  <li className="nav-item nav-link-button">
                    <Link to="/signup" className="nav-link">
                      Signup
                    </Link>
                  </li>
                )}
                {!userInfo && (
                  <li className="nav-item nav-link-button">
                    <Link to="/signin" className="nav-link">
                      Login
                    </Link>
                  </li>
                )}
                {userInfo && (
                  <li className="nav-item px-2">
                    <Link className="" onClick={handleLogout}>
                      Logout
                    </Link>
                  </li>
                )}
              </ul>
            </form>
          </div>
        </div>
      </nav>
    </>
  );
}
