import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SqlIntro from "./pages/SqlIntro";
import SqlLab from "./pages/SqlLab";
import Navbar from "./pages/components/Navbar";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sql-intro" element={<SqlIntro />} />
        <Route path="/sql-lab" element={<SqlLab />} />
      </Routes>
    </BrowserRouter>
  );
}
