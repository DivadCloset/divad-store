import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import { NavBar } from "./components";
import HomePage from "./pages/home/HomePage";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
