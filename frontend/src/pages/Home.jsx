import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AnnouncementContext } from "../contexts/AnnouncementContext";

export default function Home() {
  const { announcements } = useContext(AnnouncementContext);
  const navigate = useNavigate();

  return (
    <div>
      <h1>Latest Announcements</h1>
      {announcements.length === 0 ? (
        <p>No announcements available.</p>
      ) : (
        <ul>
          {announcements.map((a) => (
            <li key={a.id} style={{ marginBottom: "0.5rem" }}>
              <strong>{a.title}</strong>
              {" "}
              <button
                onClick={() => navigate(`/announcement/${a.id}`)}
                style={{ marginLeft: "0.5rem" }}
              >Read</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
