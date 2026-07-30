import { Moon, Sun, Heart } from "lucide-react";

interface HeaderProps {
  isDark: boolean;
  onToggle: () => void;
}

export function Header({ isDark, onToggle }: HeaderProps) {
  // 1. CAMBIA ESTA FECHA POR EL DÍA QUE EMPEZARON (Formato: "AAAA-MM-DD")
  const startDate = new Date("2023-12-14"); 
  const today = new Date();
  
  // Cálculo automático de los días transcurridos
  const diffTime = Math.abs(today.getTime() - startDate.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        padding: "14px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: isDark
          ? "rgba(2,12,27,0.75)"
          : "rgba(232,244,255,0.78)",
        backdropFilter: "blur(28px)",
        WebkitBackdropFilter: "blur(28px)",
        borderBottom: isDark
          ? "1px solid rgba(0,200,255,0.1)"
          : "1px solid rgba(0,150,255,0.18)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #00c8ff, #0055ff)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 16px rgba(0,200,255,0.5)",
          }}
        >
          <Heart size={14} fill="white" color="white" />
        </div>
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "20px",
            fontStyle: "italic",
            fontWeight: 600,
            background: isDark
              ? "linear-gradient(135deg, #00c8ff 0%, #0077ff 100%)"
              : "linear-gradient(135deg, #0066bb 0%, #0033aa 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "-0.3px",
          }}
        >
          Nosotros
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <div
          style={{
            padding: "4px 12px",
            borderRadius: "20px",
            background: isDark
              ? "rgba(0,200,255,0.1)"
              : "rgba(0,150,255,0.12)",
            border: isDark
              ? "1px solid rgba(0,200,255,0.18)"
              : "1px solid rgba(0,150,255,0.28)",
          }}
        >
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "11px",
              fontWeight: 500,
              color: isDark ? "rgba(0,200,255,0.8)" : "rgba(0,80,180,0.85)",
              letterSpacing: "0.5px",
            }}
          >
            ✦ {diffDays} días juntos
          </span>
        </div>

        <button
          onClick={onToggle}
          style={{
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            background: isDark
              ? "rgba(0,200,255,0.08)"
              : "rgba(0,150,255,0.1)",
            border: isDark
              ? "1px solid rgba(0,200,255,0.18)"
              : "1px solid rgba(0,150,255,0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.2s ease",
            color: isDark ? "#00c8ff" : "#0055bb",
          }}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}