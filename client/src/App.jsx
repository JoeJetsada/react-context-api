import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import HomePage from "./pages/HomePage.jsx";
import ViewProductPage from "./pages/ViewProductPage.jsx";
import { DataProvider } from "./context/userD.jsx";

function App() {

  return (
    <div className="App">
      <Router>
        <DataProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/view/:id" element={<ViewProductPage />} />
        </Routes>
        </DataProvider>
      </Router>
    </div>
  );
}

export default App;
