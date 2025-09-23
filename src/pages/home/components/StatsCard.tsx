import React from "react";
import { TbPointFilled } from "react-icons/tb";
import "./styles.css";
import type { StatsCardProps } from "../../../types";

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon,
  description,
  showPulseIcon = false,
}) => {
  return (
    <div
      className="bg-card border rounded-xl p-6 card-stat"
      style={{ borderColor: "var(--color-gray-light-1)" }}
    >
      {/* ICON */}
      <div className="flex items-center justify-between mb-4">
        {icon}
        {showPulseIcon && (
          <TbPointFilled
            style={{ color: "var(--color-green-1)" }}
            size={30}
            className="pulse-icon"
          />
        )}
      </div>

      {/* Value */}
      <div className="mb-2">
        <h3
          className="text-3xl font-bold"
          style={{ fontFamily: "var(--font-secundary)" }}
        >
          {value}
        </h3>
        <p
          className={`text-sm font-medium mt-1`}
          style={{ color: "var(--color-muted-foreground)" }}
        >
          {title}
        </p>
      </div>

      {/* Description */}
      {description && (
        <p
          className="text-xs mb-3"
          style={{ color: "var(--color-muted-foreground)" }}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default StatsCard;
