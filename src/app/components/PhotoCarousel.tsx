import { useState } from "react";
import { motion } from "motion/react";
import { Camera, Heart } from "lucide-react";

const photos = [
  {
    id: 1,
    url: "/images/foto1.jpg",
    caption: "Un hermoso recuerdo con tu teii 💖",
    date: "ESPECIAL",
    message: "Estoy seguro que este recuerdo te acompañará por siempre, y te recordará lo mucho que la amas.",
    rotate: "-2deg",
  },
  {
    id: 2,
    url: "/images/foto2.jpg",
    caption: "Te amo tanto 💕",
    date: "Pelicula de los minions",
    message: "Muy hermosa noche, y muy hermosa película. Pero lo más hermoso de todo fue estar a tu lado.",
    rotate: "1.5deg",
  },
  {
    id: 3,
    url: "/images/foto3.jpg",
    caption: "Uno de los mejores almuerzos juntos 🥰",
    date: "Almuercitoo",
    message: "Me encantó compartir este almuerzo contigo, y me encantará compartir muchos más a tu lado.",
    rotate: "-1deg",
  },
  {
    id: 4,
    url: "/images/foto4.jpg",
    caption: "Celebrando tu cumpleaños 🎉",
    date: "14 de febrero 2025",
    message: "Feliz cumpleaños mi amor, que este día sea tan especial como tú lo eres para mí. Te amo con todo mi corazón.",
    rotate: "2deg",
  },
  {
    id: 5,
    url: "/images/foto5.jpg",
    caption: "La boda de Jorge",
    date: "El mejor dia",
    message: "Me encantó compartir este día tan especial contigo, y me encantará compartir muchos más a tu lado.",
    rotate: "-1.5deg",
  },
  {
    id: 6,
    url: "/images/foto6.jpg",
    caption: "Mirándote siempre 🥰",
    date: "Algun dia de tu hermosa vida",
    message: "Me encanta mirarte, y me encantará mirarte por siempre. Eres la mujer más hermosa del mundo.",
    rotate: "1deg",
  },
];

interface FlipCardProps {
  photo: (typeof photos)[0];
  isDark: boolean;
}

function FlipCard({ photo, isDark }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ flexShrink: 0, width: "160px", cursor: "pointer", perspective: "1000px" }}
      onClick={() => setFlipped((f) => !f)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformStyle: "preserve-3d", position: "relative", height: "230px" }}
      >
        {/* Front — Polaroid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            background: isDark ? "#061222" : "#f4f9ff",
            borderRadius: "4px",
            padding: "8px 8px 40px",
            boxShadow: isDark
              ? "0 12px 40px rgba(0,0,0,0.65), 0 2px 8px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,200,255,0.06)"
              : "0 8px 32px rgba(0,120,255,0.15), 0 2px 8px rgba(0,0,0,0.06)",
            transform: `rotate(${photo.rotate})`,
          }}
        >
          <div style={{ position: "relative", overflow: "hidden", borderRadius: "2px" }}>
            <img
              src={photo.url}
              alt={photo.caption}
              style={{ width: "100%", height: "140px", objectFit: "cover", display: "block" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.3))",
              }}
            />
          </div>

          <div style={{ marginTop: "8px", textAlign: "center", padding: "0 4px" }}>
            <p
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "13px",
                fontWeight: 500,
                color: isDark ? "rgba(224,244,255,0.85)" : "#02284f",
                lineHeight: 1.3,
              }}
            >
              {photo.caption}
            </p>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "9px",
                color: isDark ? "rgba(224,244,255,0.3)" : "rgba(2,40,79,0.4)",
                marginTop: "4px",
                letterSpacing: "0.5px",
              }}
            >
              {photo.date}
            </p>
          </div>

          <div style={{ position: "absolute", bottom: "6px", right: "8px", opacity: 0.3 }}>
            <Heart size={9} fill={isDark ? "#00c8ff" : "#0066bb"} color={isDark ? "#00c8ff" : "#0066bb"} />
          </div>
        </div>

        {/* Back — Love message */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: isDark
              ? "linear-gradient(135deg, rgba(2,18,50,0.96), rgba(1,10,35,0.96))"
              : "linear-gradient(135deg, rgba(220,238,255,0.97), rgba(210,230,255,0.97))",
            borderRadius: "4px",
            padding: "16px 12px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: isDark
              ? "0 12px 40px rgba(0,0,0,0.65)"
              : "0 8px 32px rgba(0,120,255,0.15)",
            border: isDark
              ? "1px solid rgba(0,200,255,0.15)"
              : "1px solid rgba(0,150,255,0.3)",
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
              marginBottom: "10px",
              boxShadow: "0 0 16px rgba(0,200,255,0.5)",
            }}
          >
            <Heart size={12} fill="white" color="white" />
          </div>
          <p
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "13px",
              fontWeight: 500,
              color: isDark ? "#e0f4ff" : "#02284f",
              textAlign: "center",
              lineHeight: 1.5,
            }}
          >
            {photo.message}
          </p>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "9px",
              color: isDark ? "rgba(224,244,255,0.35)" : "rgba(2,40,79,0.4)",
              marginTop: "10px",
              letterSpacing: "0.5px",
            }}
          >
            toca para volver
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

interface PhotoCarouselProps {
  isDark: boolean;
}

export function PhotoCarousel({ isDark }: PhotoCarouselProps) {
  return (
    <section style={{ paddingTop: "32px" }}>
      <div style={{ padding: "0 20px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "8px",
              background: isDark
                ? "linear-gradient(135deg, rgba(0,200,255,0.12), rgba(0,100,255,0.12))"
                : "linear-gradient(135deg, rgba(0,150,255,0.14), rgba(0,80,255,0.14))",
              border: isDark
                ? "1px solid rgba(0,200,255,0.2)"
                : "1px solid rgba(0,150,255,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Camera size={13} color={isDark ? "#00c8ff" : "#0055bb"} />
          </div>
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "11px",
              fontWeight: 500,
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: isDark ? "rgba(0,200,255,0.7)" : "rgba(0,80,180,0.7)",
            }}
          >
            Cápsula del Tiempo
          </span>
        </div>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "26px",
            fontWeight: 600,
            color: isDark ? "#e0f4ff" : "#030d1f",
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          Nuestra Historia
        </h2>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            color: isDark ? "rgba(224,244,255,0.4)" : "rgba(3,13,31,0.45)",
            marginTop: "4px",
          }}
        >
          Toca una foto para revelar el mensaje ✨
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "16px",
          overflowX: "auto",
          padding: "8px 20px 24px",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {photos.map((photo, i) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 200, damping: 22 }}
          >
            <FlipCard photo={photo} isDark={isDark} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
