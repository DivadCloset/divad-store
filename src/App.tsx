import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import { EventDashboard } from "./pages";
import { NavBar } from "./components";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<EventDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
