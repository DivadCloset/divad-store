import type React from "react";
import EventDashboard from "./components/EventDashboard";
import { liveShows } from "../../testData";
import type { LiveEvent } from "../../types";
import LiveEventCard from "./components/LiveEventCard";
import { useState } from "react";
import { IoGrid } from "react-icons/io5";
import { FaList } from "react-icons/fa";
import Button from "../../components/ui/Button";

const HomePage: React.FC = () => {
  const [viewMode, setViewMode] = useState("grid"); // grid or list
  const [isToggle, setIsToggle] = useState(true);
  const handleToggle = () => {
    setViewMode(viewMode === 'grid' ? 'list' : 'grid');
    setIsToggle(!isToggle)

  }
  return (
    <>
      <EventDashboard />
      <div className="p-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">All Lives</h2>
          {/* View Mode Toggle */}
          <div className="flex items-center bg-muted rounded-lg p-1">
            <Button
              icon={<IoGrid />}
              iconToggle={<FaList />}
              isToggled={isToggle}
              color="primary"
              accion={handleToggle}
            />
          </div>
        </div>
        <div
          className={`mt-8 ${
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 gap-6"
              : "space-y-4"
          }`}
        >
          {liveShows.map((live: LiveEvent) => (
            <LiveEventCard event={live} />
          ))}
        </div>
      </div>
    </>
  );
};

export default HomePage;
