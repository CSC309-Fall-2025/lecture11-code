import { useContext } from "react";
import { AnnouncementContext } from "./AnnouncementContext";

// A helper hook to access the context easily, not really necessary!
export const useAnnouncements = () => {
  const context = useContext(AnnouncementContext);
  if (!context) {
    throw new Error("useAnnouncements must be used within an AnnouncementProvider");
  }
  return context;
};
