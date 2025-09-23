import type { ReactNode } from "react";

interface ButtonProps {
  label?: string;
  icon: ReactNode;
  accion: () => void;
  iconToggle?: ReactNode; // Icono alternativo para toggle
  isToggled?: boolean; // Estado del toggle
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  label, 
  icon, 
  accion, 
  iconToggle,
  isToggled = false,
  color = 'primary',
  size = 'md',
  className = ''
}) => {
  // Estilos base
  const baseStyles = "inline-flex items-center gap-2 font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 active:scale-95";
  
  // Colores
  const colorStyles = {
    primary: "bg-(--color-indigo) hover:bg-(--color-indigo-accent) text-white",
    secondary: "bg-gray-600 hover:bg-gray-700 text-white focus:ring-gray-500",
    success: "bg-green-600 hover:bg-green-700 text-white focus:ring-green-500",
    warning: "bg-orange-500 hover:bg-orange-600 text-white focus:ring-orange-500",
    danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-500",
    ghost: "bg-transparent hover:bg-gray-100 text-gray-700 border border-gray-300 focus:ring-gray-500"
  };
  
  // Tamaños
  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base"
  };

  // Determinar qué icono mostrar
  const currentIcon = iconToggle && isToggled ? iconToggle : icon;

  return (
    <button 
      onClick={accion}
      className={`${baseStyles} ${colorStyles[color]} ${sizeStyles[size]} ${className}`}
    >
      {
        label && <span>{label}</span>
      }
      <span className="flex items-center justify-center">
        {currentIcon}
      </span>
    </button>
  );
};

export default Button;