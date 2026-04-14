import { BrowserRouter, Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import Bouillon from "./pages/Bouillon";
import Izel from "./pages/Izel";
import We from "./pages/We";
import NotFound from "./pages/NotFound";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/bouillon" element={<Bouillon />} />
      <Route path="/izel" element={<Izel />} />
      <Route path="/we" element={<We />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
