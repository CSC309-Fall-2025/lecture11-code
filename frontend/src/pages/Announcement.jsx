import { useMemo, useEffect, useState } from "react";
import { useParams, useNavigate, useSearchParams, Link } from "react-router-dom";
import { useAnnouncements } from "../contexts/useAnnouncements";

export default function Announcement() {
  const { announcements, removeAnnouncement } = useAnnouncements();
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [renderCount, setRenderCount] = useState(0);

  const query = useMemo(
    () => ({
      highlight: searchParams.get("highlight") === "true",
    }),
    [searchParams]
  );

  useEffect(() => {
    console.log("Query changed:", query);
  }, [query]);

  const announcement = announcements.find((a) => a.id === parseInt(id));

  const [shouldTranslate, setShouldTranslate] = useState(false);

  const slowTranslate = (announcement) => {
    console.log("Translating...");
    const start = performance.now();
    while (performance.now() - start < 2000) {}
    return {
      title: "Les informations sur le projet ont été publiées sur MarkUs.",
      content:
        "Vous devriez avoir reçu un courriel de ma part. Si vous n'êtes pas satisfait·e ou si les dispositions vous surprennent, c’est tout à fait correct — veuillez remplir ce formulaire : https://forms.office.com/r/BnxpmJDx1W",
    };
  };

  const translated = useMemo(() => {
    if (!shouldTranslate || !announcement) return null;
    return slowTranslate(announcement);
  }, [shouldTranslate, announcement]);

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
        <Link to="/">Back to Announcements</Link>

        <button style={{ marginLeft: "0.5rem" }} onClick={handleMarkAsRead}>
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

        <button
          style={{ marginLeft: "0.5rem" }}
          onClick={() => {
            const newParams = new URLSearchParams(searchParams);
            newParams.set("highlight", "true");
            setSearchParams(newParams);
          }}
        >
          Highlight this Announcement
        </button>
      </div>
    </div>
  );
}
