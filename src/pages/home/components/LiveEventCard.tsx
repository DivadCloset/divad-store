import type React from "react";
import { useState, useEffect } from "react";
import ImageComponent from "../../../components/ui/ImageComponent";

interface Host {
  id: string;
  name: string;
  title: string;
  avatar: string;
}

interface LiveEvent {
  id: number;
  title: string;
  description: string;
  image: string;
  status: "live" | "upcoming" | "ended";
  startTime: Date;
  duration: number;
  productCount: number;
  rating: number;
  category: string;
  host: Host;
}

interface LiveEventCardProps {
  event: LiveEvent;
  onJoinEvent?: (event: LiveEvent) => void;
  onViewDetails?: (event: LiveEvent) => void;
}

const LiveEventCard: React.FC<LiveEventCardProps> = ({
  event,
  onJoinEvent,
  onViewDetails,
}) => {
  // ESTADO: Tiempo restante para el evento
  const [timeLeft, setTimeLeft] = useState("");

  // EFECTO: Calcular y actualizar el tiempo restante cada segundo
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const eventTime = new Date(event.startTime);
      const diff = eventTime.getTime() - now.getTime();

      if (diff > 0) {
        // Evento próximo: mostrar cuenta regresiva
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft(
          `${hours?.toString()?.padStart(2, "0")}:${minutes
            ?.toString()
            ?.padStart(2, "0")}:${seconds?.toString()?.padStart(2, "0")}`
        );
      } else if (event?.status === "live") {
        // Evento en vivo
        setTimeLeft("LIVE NOW");
      } else {
        // Evento terminado
        setTimeLeft("Event Ended");
      }
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [event?.startTime, event?.status]);

  // FUNCIÓN: Obtener color del texto según el estado del evento
  const getStatusColor = () => {
    switch (event?.status) {
      case "live":
        return "text-success";
      case "upcoming":
        return "text-warning";
      case "ended":
        return "text-muted-foreground";
      default:
        return "text-muted-foreground";
    }
  };

  // FUNCIÓN: Obtener estilo del fondo del badge según el estado
  const getStatusBg = () => {
    switch (event?.status) {
      case "live":
        return "bg-success/10 border-success/20";
      case "upcoming":
        return "bg-warning/10 border-warning/20";
      case "ended":
        return "bg-muted/10 border-border";
      default:
        return "bg-muted/10 border-border";
    }
  };

  // FUNCIÓN: Agregar recordatorio a Google Calendar
  const handleSetReminder = () => {
    const startDate =
      event.startTime.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const endDate =
      new Date(event.startTime.getTime() + event.duration * 60000)
        .toISOString()
        .replace(/[-:]/g, "")
        .split(".")[0] + "Z";

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      event.title
    )}&dates=${startDate}/${endDate}&details=${encodeURIComponent(
      event.description
    )}&location=Online`;

    window.open(googleCalendarUrl, "_blank");
  };

  return (
    <div
      className={`live-event-card bg-card rounded-xl overflow-hidden ${
        event?.status === "live" ? "ring-2 ring-success/20" : ""
      }`}
    >
      {/* SECCIÓN: Imagen del evento con overlays */}
      <div className="relative h-48 overflow-hidden">
        <ImageComponent
          src={event?.image}
          alt={event?.title}
          className="card-image w-full h-full object-cover"
        />

        {/* Gradiente para mejor legibilidad del texto superpuesto */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* BADGE: Estado del evento (Live/Upcoming/Ended) */}
        <div
          className={`absolute top-4 left-4 px-3 py-1 rounded-full border ${getStatusBg()}`}
        >
          <div className="flex items-center space-x-2">
            {event?.status === "live" && (
              <div className="w-2 h-2 bg-success rounded-full live-pulse" />
            )}
            <span className={`text-sm font-medium ${getStatusColor()}`}>
              {event?.status?.toUpperCase()}
            </span>
          </div>
        </div>

        {/* INFO: Host */}
        <div className="absolute bottom-4 left-4 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20">
            <ImageComponent
              src={event?.host?.avatar}
              alt={event?.host?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-white font-medium text-sm">
              {event?.host?.name}
            </p>
            <p className="text-white/80 text-xs">{event?.host?.title}</p>
          </div>
        </div>
      </div>

      {/* SECCIÓN: Detalles del evento */}
      <div className="p-6">
        {/* TÍTULO Y DESCRIPCIÓN */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2">
              {event?.title}
            </h3>
            <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
              {event?.description}
            </p>
          </div>
        </div>

        {/* ESTADÍSTICAS */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          {/* Productos */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-1">
              <svg
                className="w-4 h-4 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
              <span className="text-sm font-mono text-foreground">
                {event?.productCount}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">Products</p>
          </div>

          {/* Duración */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-1">
              <svg
                className="w-4 h-4 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-sm font-mono text-foreground">
                {event?.duration}m
              </span>
            </div>
            <p className="text-xs text-muted-foreground">Duration</p>
          </div>

          {/* Rating */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-1">
              <svg
                className="w-4 h-4 text-warning"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="text-sm font-mono text-foreground">
                {event?.rating}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">Rating</p>
          </div>
        </div>

        {/* TEMPORIZADOR */}
        <div className="bg-muted/50 rounded-lg p-3 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              {event?.status === "live"
                ? "Live Now"
                : event?.status === "upcoming"
                ? "Starts In"
                : "Ended"}
            </span>
            <span
              className={`font-mono font-bold ${
                event?.status === "live"
                  ? "text-success countdown-urgent"
                  : event?.status === "upcoming"
                  ? "text-warning"
                  : "text-muted-foreground"
              }`}
            >
              {timeLeft}
            </span>
          </div>
        </div>

        {/* BOTONES DE ACCIÓN */}
        <div className="flex space-x-2">
          {event?.status === "live" ? (
            <button
              onClick={() => onJoinEvent?.(event)}
              className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-3 rounded-lg font-medium transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-9-4V8a2 2 0 012-2h8a2 2 0 012 2v2M7 22h10a2 2 0 002-2v-8a2 2 0 00-2-2H7a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
              Join Live
            </button>
          ) : event?.status === "upcoming" ? (
            <button
              onClick={handleSetReminder}
              className="flex-1 flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground px-4 py-3 rounded-lg font-medium transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Set Reminder
            </button>
          ) : (
            <button
              onClick={() => onViewDetails?.(event)}
              className="flex-1 flex items-center justify-center gap-2 bg-muted hover:bg-muted/80 text-muted-foreground px-4 py-3 rounded-lg font-medium transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-9-4V8a2 2 0 012-2h8a2 2 0 012 2v2M7 22h10a2 2 0 002-2v-8a2 2 0 00-2-2v8a2 2 0 002 2z"
                />
              </svg>
              Watch Replay
            </button>
          )}

          {/* Botón de menú */}
          <button
            onClick={() => onViewDetails?.(event)}
            className="p-3 text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveEventCard;
