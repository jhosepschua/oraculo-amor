import { useState } from "react";
import { Music, Play, Pause } from "lucide-react";

interface MusicPlayerProps {
  isDark: boolean;
}

export function MusicPlayer({ isDark }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  // INSTRUCCIÓN: Copia el ID de tu video de YouTube y pégalo aquí entre las comillas.
  // Ejemplo: Si el enlace de tu canción es https://www.youtube.com/watch?v=dQw4w9WgXcQ
  // el ID es lo que va después de "v=", es decir: "dQw4w9WgXcQ"
  const youtubeVideoId = "m1a_GqJf02M";

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "10px 16px",
        borderRadius: "30px",
        background: isDark ? "rgba(2,12,27,0.85)" : "rgba(255,255,255,0.85)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: isDark
          ? "1px solid rgba(0,200,255,0.2)"
          : "1px solid rgba(0,150,255,0.3)",
        boxShadow: isDark
          ? "0 8px 32px rgba(0,0,0,0.5)"
          : "0 8px 32px rgba(0,120,255,0.2)",
      }}
    >
      <div
        style={{
          width: "28px",
          height: "28px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #00c8ff, #0044ff)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Music size={14} color="white" />
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "12px",
            fontWeight: 600,
            color: isDark ? "#e0f4ff" : "#030d1f",
          }}
        >
          Nuestra Canción
        </span>
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "10px",
            color: isDark ? "rgba(224,244,255,0.5)" : "rgba(3,13,31,0.5)",
          }}
        >
          {isPlaying ? "Reproduciendo..." : "Pausado"}
        </span>
      </div>

      <button
        onClick={() => setIsPlaying(!isPlaying)}
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #00c8ff, #0055ff)",
          border: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 0 12px rgba(0,200,255,0.4)",
        }}
      >
        {isPlaying ? <Pause size={14} color="white" /> : <Play size={14} color="white" />}
      </button>

      {/* Reproductor oculto de YouTube para emitir el audio de fondo */}
      {isPlaying && (
        <iframe
          src={`https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&loop=1&playlist=${youtubeVideoId}`}
          allow="autoplay"
          style={{ display: "none" }}
          title="YouTube background audio"
        />
      )}
    </div>
  );
}