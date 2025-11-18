import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Announcement from "./pages/Announcement.jsx";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="announcement/:id" element={<Announcement />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}



