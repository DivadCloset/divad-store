import type { ReactNode } from "react";

export interface StatCard {
  key: string;
  title: string;
  value: string | number | undefined; // animación o valor numérico
  icon: ReactNode;
  color?: string;        // clase Tailwind u otra forma de estilizar color
  description?: string;
}

export interface StatsCardProps {
  title: string;
  value: string | number | undefined;
  icon: ReactNode;
  color?: string;        // clase Tailwind o estilo de color
  description?: string;
  showPulseIcon?: boolean;
}