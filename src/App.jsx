import { HashRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Articles from "./pages/Articles";
import ArticleDetails from "./pages/ArticleDetails";

function App() {
  return (
    <HashRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Articles />} />
        <Route path="/article/:id" element={<ArticleDetails />} />
      </Routes>
    </HashRouter>
  );
}

export default App;