import { Link, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";

export default function Layout() {
  const location = useLocation();
  useEffect(() => {
    console.log("Navigated to:", location.pathname);
  }, [location]);

  return (
    <div>
      <nav style={{ marginBottom: "1rem" }}>
        <Link to="/">Home</Link>
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}


