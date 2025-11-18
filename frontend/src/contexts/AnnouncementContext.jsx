import { createContext, useState, useEffect } from "react";

export const AnnouncementContext = createContext(null);

export function useAnnouncementContext() {
  const [announcements, setAnnouncements] = useState([]);

  // Read backend URL from Vite env
  const BACKEND_URL =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

  useEffect(() => {
    fetch(`${BACKEND_URL}/api/announcements`)
      .then((res) => res.json())
      .then((data) => setAnnouncements(data))
      .catch((err) =>
        console.error("Failed to fetch announcements:", err)
      );
  }, []);

  const removeAnnouncement = (id) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
  };

  return { announcements, setAnnouncements, removeAnnouncement };
}

export function AnnouncementProvider({ children }) {
  const value = useAnnouncementContext();
  return (
    <AnnouncementContext.Provider value={value}>
      {children}
    </AnnouncementContext.Provider>
  );
}
