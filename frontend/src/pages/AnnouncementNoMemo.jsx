import { useEffect, useState } from "react";
import { useParams, useNavigate, useSearchParams, Link } from "react-router-dom";
import { useAnnouncements } from "../contexts/useAnnouncements";

export default function Announcement() {
  const { announcements, removeAnnouncement } = useAnnouncements();
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams,_setSearchParams] = useSearchParams();

  const [renderCount, setRenderCount] = useState(0);

  const query = {
    highlight: searchParams.get("highlight") === "true",
  };

  useEffect(() => {
    console.log("Query changed:", query);
  }, [query]);

  const announcement = announcements.find((a) => a.id === parseInt(id));

  const [shouldTranslate, setShouldTranslate] = useState(false);

  const slowTranslate = (announcement) => {
    console.log("Translating...");
    const start = performance.now();
    while (performance.now() - start < 2000) {
      // just to simulate high cost operation
    }
    return {
      title: "Les informations sur le projet ont été publiées sur MarkUs.",
      content: "Vous devriez avoir reçu un courriel de ma part. Si vous n'êtes pas satisfait·e ou si les dispositions vous surprennent, c’est tout à fait correct — veuillez remplir ce formulaire : https://forms.office.com/r/BnxpmJDx1W", // only support the first announcement....
    };
  };

  const translated = shouldTranslate && announcement ? slowTranslate(announcement) : null;

  if (!announcement) {
    navigate("/", { replace: true });
    return null;
  }

  const handleMarkAsRead = () => {
    removeAnnouncement(announcement.id);
    navigate("/");
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2 style={{ color: query.highlight ? "red" : "black" }}>
        {translated ? translated.title : announcement.title}
      </h2>
      <p>{translated ? translated.content : announcement.content}</p>

      <div style={{ marginTop: "1rem" }}>
        <Link to="/">← Back to Announcements</Link>

        <button
          style={{ marginLeft: "0.5rem" }}
          onClick={handleMarkAsRead}
        >
          I have read this announcement, remove it from my feed
        </button>

        <button
          style={{ marginLeft: "0.5rem" }}
          onClick={() => setShouldTranslate(true)}
          disabled={shouldTranslate}
        >
          {shouldTranslate ? "Translated" : "Translate to French"}
        </button>

        <button
          style={{ marginLeft: "0.5rem" }}
          onClick={() => setRenderCount((c) => c + 1)}
        >
          Force Re-render ({renderCount})
        </button>
      </div>
    </div>
  );
}
