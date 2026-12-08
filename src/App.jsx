import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./General/Header";
import Footer from "./General/Footer";

import Home from "./Pages/Home";
import Citations from "./Pages/Citations";
import PBB1 from "./Pages/PBB1";
import PBB2 from "./Pages/PBB2";
import PBB3 from "./Pages/PBB3";
import PBB4 from "./Pages/PBB4";
import PBB5 from "./Pages/PBB5";
import PBB6 from "./Pages/PBB6";
import PBB7 from "./Pages/PBB7";
import PBB8 from "./Pages/PBB8";
import PBB9 from "./Pages/PBB9";
import Synthesis from "./Pages/Synthesis";

function App() {
  return (
    <Router>
      <div>
        <Header />
        <div>
          <Routes>
            <Route path="/engr-330-final-site" element={<Home />} />
            <Route path="/engr-330-final-site/Home" element={<Home />} />
            <Route path="/engr-330-final-site/PBB1" element={<PBB1 />} />
            <Route path="/engr-330-final-site/PBB2" element={<PBB2 />} />
            <Route path="/engr-330-final-site/PBB3" element={<PBB3 />} />
            <Route path="/engr-330-final-site/PBB4" element={<PBB4 />} />
            <Route path="/engr-330-final-site/PBB5" element={<PBB5 />} />
            <Route path="/engr-330-final-site/PBB6" element={<PBB6 />} />
            <Route path="/engr-330-final-site/PBB7" element={<PBB7 />} />
            <Route path="/engr-330-final-site/PBB8" element={<PBB8 />} />
            <Route path="/engr-330-final-site/PBB9" element={<PBB9 />} />
            <Route
              path="/engr-330-final-site/Citations"
              element={<Citations />}
            />
            <Route
              path="/engr-330-final-site/Synthesis"
              element={<Synthesis />}
            />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
