import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Home from "./Home";
import Blog from "./Blog";
import Legal from "./Legal";
import Medical from "./Medical";
import Engineering from "./Engineering";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/Legal" element={<Legal />} />
        <Route path="/Medical" element={<Medical />} />
        <Route path="/Engineering" element={<Engineering />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}
