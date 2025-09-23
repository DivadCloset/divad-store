import type { StatCard } from "../../types";
import StatsCard from "./components/StatsCard";
import { HiOutlineShoppingCart, HiOutlineUserGroup } from "react-icons/hi";
import { HiOutlineSignal } from "react-icons/hi2";
import { BsBox2 } from "react-icons/bs";
import { MdOutlineCalendarToday } from "react-icons/md";


const EventDashboard: React.FC = () => {
  const statsData: StatCard[] = [
    {
      key: "liveEvents",
      title: "Live Events",
      value: 2,
      icon: (
        <HiOutlineSignal style={{ color: "var(--color-green-1)" }} size={40} />
      ),
      color: "text-success",
      description: "Currently broadcasting",
    },
    {
      key: "totalProducts",
      title: "Featured Products",
      value: 1200, // luego puedes aplicar tu animatedStats?.totalProducts?.toLocaleString()
      icon: (
        <BsBox2 style={{ color: "var(--color-indigo)" }} size={40} />
      ),
      color: "text-secondary",
      description: "Available in events",
    },
    {
      key: "events",
      title: "Upcoming Events",
      value: 3,
      icon: (
        <MdOutlineCalendarToday
          style={{ color: "var(--color-orange)" }}
          size={40}
        />
      ),
      color: "text-primary",
      description: "Next 24 hours",
    },
    {
      key: "totalUsers",
      title: "Users",
      value: 900,
      icon: (
        <HiOutlineUserGroup
          style={{ color: "var(--color-indigo)" }}
          size={40}
        />
      ),
      color: "text-accent",
      description: "Active users this week",
    },
  ];

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold">Event Dashboard</h1>
      <p className="text-(--color-muted-foreground)">
        Central command center for all live events and activities
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 mt-8">
        {statsData.map((stat) => {
          const showPulseIcon = stat.key === "liveEvents";
          return (
            <StatsCard
              key={stat.key}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              description={stat.description}
              showPulseIcon={showPulseIcon}
            />
          );
        })}
      </div>
    </div>
  );
};

export default EventDashboard;
