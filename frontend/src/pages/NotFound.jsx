import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you requested could not be found.</p>
      <Link to="/">Go Back to Announcements</Link>
    </div>
  );
}
