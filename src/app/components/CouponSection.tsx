import { useState } from "react";
import { Gift, Lock, CheckCircle, Send, Sparkles, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

// Actualizamos las claves para que solo sean la palabra que ella debe escribir
const validCoupons: Record<
  string,
  { prize: string; description: string; emoji: string; color: string }
> = {
  "CENA": {
    prize: "Cena Romántica en Casa",
    description:
      "Una cena especial preparada con amor, con tu plato favorito, velas y flores. Por una noche, tú eres toda la atención.",
    emoji: "🍷",
    color: "#0088ff",
  },
  "PELICULA": {
    prize: "Noche de Películas Sin Límite",
    description:
      "Maratón de películas con todas tus series favoritas. Palomitas, snacks y manta incluida. Tú eliges todo.",
    emoji: "🎬",
    color: "#00aaee",
  },
  "DESAYUNO": {
    prize: "Desayuno en la Cama",
    description:
      "Un delicioso desayuno sorpresa servido en la cama. Incluye café o jugo, frutas y tu pan o keke favorito.",
    emoji: "🥐",
    color: "#00bbff",
  },
  "POSTRE": {
    prize: "Antojo de emergencia: Postre Especial",
    description:
      "Vale por ir por su postre favorito a la hora que sea, sin importar si es tarde o temprano. Chocolate, helado o lo que se le antoje.",
    emoji: "🍰",
    color: "#00ccff",
  },
  "COCINA": {
    prize: "Cocino lo que quieras",
    description:
      "Vale por preparar cualquier plato que se le antoje, sin importar la hora. Mientras tu te relajas y yo me encargo de la cocina.",
    emoji: "🍳",
    color: "#00ddff",
  },
  "SIESTA": {
    prize: "Siesta sin interrupciones",
    description:
      "Vale por una siesta larga y tranquila, sin interrupciones. Yo me encargo de todo mientras tú descansas.",
    emoji: "😴",
    color: "#00eeff",
  },
  "PICNIC": {
    prize: "Picnic sorpresa",
    description:
      "Vale por un picnic sorpresa en el parque o el lugar que elijas. Comida, bebida y manta incluida. Tú solo disfruta del momento.",
    emoji: "🧺",
    color: "#00ffff",
  },
  "ESCAPADA": {
    prize: "Escapada de fin de semana",
    description:
      "Vale por una escapada romántica de fin de semana a un lugar sorpresa. Transporte y actividades incluidas.",
    emoji: "🏞️",
    color: "#00aaff",
  },
  "FAVOR": {
    prize: "Vale por un favor especial",
    description:
      "Vale por un favor especial que tú elijas. Puede ser cualquier cosa que necesites, y yo me encargaré de hacerlo realidad.",
    emoji: "🤝",
    color: "#00bbcc",
  },
  "SALON DE BELLEZA": {
    prize: "uñas,  pestañas y cejas", 
    description:
      "Vale por un día de belleza. Incluye manicura, pedicura, pestañas y cejas. Tú eliges el estilo y yo me encargo de todo.",
    emoji: "💅",
    color: "#00ccdd",
  },  
};

interface CouponSectionProps {
  isDark: boolean;
}

export function CouponSection({ isDark }: CouponSectionProps) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [prize, setPrize] = useState<(typeof validCoupons)[string] | null>(null);
  const [shakeError, setShakeError] = useState(false);
  const [isFocused, setIsFocused] = useState(false); // Nuevo estado para los bordes del input

  const handleValidate = () => {
    if (!code.trim() || status === "loading") return;
    setStatus("loading");
    setTimeout(() => {
      const upper = code.toUpperCase().trim();
      const found = validCoupons[upper];
      if (found) {
        setPrize(found);
        setStatus("success");
      } else {
        setStatus("error");
        setShakeError(true);
        setTimeout(() => {
          setShakeError(false);
          setStatus("idle");
        }, 1200);
      }
    }, 1000);
  };

  const handleReset = () => {
    setCode("");
    setStatus("idle");
    setPrize(null);
  };

  const handleWhatsAppClaim = () => {
    // IMPORTANTE: TU NÚMERO AQUÍ
    const phoneNumber = "51968814529"; 
    
    // Texto usando símbolos clásicos que ningún sistema puede romper
    const text = `¡Hola mi amor! <3 Acabo de canjear mi sorpresa: VALE - ${code.toUpperCase()}.\nMe gané: ${prize?.prize} :)\n¡Estoy lista!`;
    
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
    window.open(whatsappUrl, "_blank");
  };

  const glassPanel = {
    background: isDark ? "rgba(0,200,255,0.03)" : "rgba(255,255,255,0.62)",
    backdropFilter: "blur(24px)",
    WebkitBackdropFilter: "blur(24px)",
    border: isDark
      ? "1px solid rgba(0,200,255,0.1)"
      : "1px solid rgba(0,150,255,0.22)",
    borderRadius: "20px",
  };

  return (
    <section style={{ padding: "8px 20px 120px" }}>
      <div style={{ marginBottom: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "8px",
              background: isDark
                ? "linear-gradient(135deg, rgba(0,200,255,0.15), rgba(0,60,255,0.15))"
                : "linear-gradient(135deg, rgba(0,150,255,0.16), rgba(0,60,255,0.16))",
              border: isDark
                ? "1px solid rgba(0,200,255,0.22)"
                : "1px solid rgba(0,150,255,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Gift size={13} color={isDark ? "#00c8ff" : "#0055bb"} />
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
            Cupones Secretos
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
          Tus Regalos Especiales
        </h2>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            color: isDark ? "rgba(224,244,255,0.4)" : "rgba(3,13,31,0.45)",
            marginTop: "4px",
          }}
        >
          Ingresa tu código secreto para revelar tu sorpresa 🎁
        </p>
      </div>

      <AnimatePresence mode="wait">
        {status !== "success" ? (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {/* Floating gift icon */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  background: isDark
                    ? "linear-gradient(135deg, rgba(0,200,255,0.1), rgba(0,80,255,0.1))"
                    : "linear-gradient(135deg, rgba(0,150,255,0.12), rgba(0,80,255,0.12))",
                  border: isDark
                    ? "1px solid rgba(0,200,255,0.18)"
                    : "1px solid rgba(0,150,255,0.28)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: isDark
                    ? "0 0 40px rgba(0,200,255,0.12), 0 0 80px rgba(0,80,255,0.06)"
                    : "0 0 30px rgba(0,150,255,0.16)",
                }}
              >
                <Gift size={28} color={isDark ? "#00c8ff" : "#0055bb"} strokeWidth={1.5} />
              </motion.div>
            </div>

            {/* Input panel */}
            <div style={{ ...glassPanel, padding: "20px" }}>
              <label
                style={{
                  display: "block",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  color: isDark ? "rgba(224,244,255,0.4)" : "rgba(3,13,31,0.4)",
                  marginBottom: "10px",
                }}
              >
                Código secreto
              </label>

              {/* CONTENEDOR REDISEÑADO PARA "VALE -" FIJO */}
              <motion.div
                animate={shakeError ? { x: [-8, 8, -8, 8, -4, 4, 0] } : { x: 0 }}
                transition={{ duration: 0.5 }}
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  background: isDark ? "rgba(0,200,255,0.04)" : "rgba(0,150,255,0.05)",
                  border: status === "error"
                    ? "1px solid rgba(255,68,68,0.5)"
                    : isFocused
                    ? "1px solid #00c8ff"
                    : isDark
                    ? "1px solid rgba(0,200,255,0.12)"
                    : "1px solid rgba(0,150,255,0.18)",
                  borderRadius: "12px",
                  padding: "0 16px 0 42px",
                  boxShadow: status === "error"
                    ? "0 0 0 3px rgba(255,68,68,0.1)"
                    : isFocused
                    ? "0 0 0 3px rgba(0,200,255,0.12)"
                    : "none",
                  transition: "all 0.2s",
                }}
              >
                <Lock
                  size={15}
                  color={
                    status === "error"
                      ? "#ff4444"
                      : isDark
                      ? "rgba(224,244,255,0.28)"
                      : "rgba(3,13,31,0.28)"
                  }
                  style={{
                    position: "absolute",
                    left: "14px",
                    pointerEvents: "none",
                    transition: "color 0.2s",
                  }}
                />
                
                {/* Texto estático "VALE -" */}
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "15px",
                    fontWeight: 600,
                    letterSpacing: "2px",
                    color: isDark ? "rgba(224,244,255,0.5)" : "rgba(3,13,31,0.5)",
                    marginRight: "6px",
                    whiteSpace: "nowrap",
                  }}
                >
                  VALE -
                </span>

                {/* Input real donde ella escribe */}
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  onKeyDown={(e) => e.key === "Enter" && handleValidate()}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="CENA"
                  style={{
                    flex: 1,
                    background: "transparent",
                    border: "none",
                    padding: "14px 0",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "15px",
                    fontWeight: 600,
                    letterSpacing: "2px",
                    color: isDark ? "#e0f4ff" : "#030d1f",
                    outline: "none",
                  }}
                />
              </motion.div>

              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "12px",
                    color: "#ff4444",
                    marginTop: "8px",
                  }}
                >
                  Código no válido. Revisa que esté bien escrito.
                </motion.p>
              )}

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleValidate}
                disabled={status === "loading" || !code.trim()}
                style={{
                  width: "100%",
                  marginTop: "14px",
                  padding: "15px",
                  borderRadius: "14px",
                  background: !code.trim()
                    ? isDark
                      ? "rgba(0,200,255,0.06)"
                      : "rgba(0,150,255,0.08)"
                    : "linear-gradient(135deg, #00c8ff 0%, #0044ff 100%)",
                  border: "none",
                  cursor: code.trim() ? "pointer" : "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  boxShadow: code.trim() ? "0 4px 24px rgba(0,200,255,0.38)" : "none",
                  transition: "all 0.3s",
                  opacity: !code.trim() ? 0.5 : 1,
                }}
              >
                {status === "loading" ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    >
                      <Sparkles size={16} color="white" />
                    </motion.div>
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "white",
                      }}
                    >
                      Validando...
                    </span>
                  </>
                ) : (
                  <>
                    <Gift
                      size={16}
                      color={
                        code.trim()
                          ? "white"
                          : isDark
                          ? "rgba(224,244,255,0.35)"
                          : "rgba(3,13,31,0.35)"
                      }
                    />
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "15px",
                        fontWeight: 600,
                        color: code.trim()
                          ? "white"
                          : isDark
                          ? "rgba(224,244,255,0.35)"
                          : "rgba(3,13,31,0.35)",
                      }}
                    >
                      Validar Cupón
                    </span>
                  </>
                )}
              </motion.button>

              <p
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: "12px",
                  textAlign: "center",
                  color: isDark ? "rgba(224,244,255,0.28)" : "rgba(3,13,31,0.28)",
                  marginTop: "12px",
                }}
              >
                Prueba: LO QUE SE TE VENGA A LA CABEZA MI VIDA
              </p>
            </div>
          </motion.div>
        ) : (
          /* Success card */
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <div
              style={{
                ...glassPanel,
                padding: "28px 20px",
                textAlign: "center",
                boxShadow: isDark
                  ? `0 0 60px ${prize?.color}22, 0 8px 40px rgba(0,0,0,0.5)`
                  : `0 0 40px ${prize?.color}28, 0 8px 32px rgba(0,0,0,0.06)`,
                border: isDark
                  ? `1px solid ${prize?.color}28`
                  : `1px solid ${prize?.color}38`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Decorative stars */}
              {[
                { top: "10%", left: "8%", size: 14 },
                { top: "15%", right: "10%", size: 10 },
                { top: "5%", left: "50%", size: 12 },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: 360, scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 3 + i, ease: "linear" }}
                  style={{
                    position: "absolute",
                    top: s.top,
                    left: (s as { left?: string }).left,
                    right: (s as { right?: string }).right,
                    opacity: 0.2,
                    color: prize?.color,
                  }}
                >
                  <Star size={s.size} fill="currentColor" color="currentColor" />
                </motion.div>
              ))}

              {/* Success check */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 18 }}
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${prize?.color}, #0033ff)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                  boxShadow: `0 0 30px ${prize?.color}55`,
                }}
              >
                <CheckCircle size={28} color="white" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: prize?.color,
                    marginBottom: "8px",
                  }}
                >
                  ✦ Cupón canjeado
                </p>

                <div style={{ fontSize: "40px", marginBottom: "10px" }}>{prize?.emoji}</div>

                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "22px",
                    fontWeight: 700,
                    color: isDark ? "#e0f4ff" : "#030d1f",
                    marginBottom: "10px",
                    lineHeight: 1.3,
                  }}
                >
                  {prize?.prize}
                </h3>

                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "13px",
                    color: isDark ? "rgba(224,244,255,0.68)" : "rgba(3,13,31,0.68)",
                    lineHeight: 1.7,
                    marginBottom: "20px",
                    maxWidth: "280px",
                    margin: "0 auto 20px",
                  }}
                >
                  {prize?.description}
                </p>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleWhatsAppClaim}
                  style={{
                    width: "100%",
                    padding: "14px",
                    borderRadius: "14px",
                    background: "linear-gradient(135deg, #25D366, #128C7E)",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    boxShadow: "0 4px 20px rgba(37,211,102,0.35)",
                    marginBottom: "12px",
                  }}
                >
                  <WhatsAppIcon />
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "white",
                    }}
                  >
                    Reclamar por WhatsApp
                  </span>
                  <Send size={14} color="white" />
                </motion.button>

                <button
                  onClick={handleReset}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "12px",
                    color: isDark ? "rgba(224,244,255,0.32)" : "rgba(3,13,31,0.32)",
                    textDecoration: "underline",
                    textDecorationStyle: "dotted",
                  }}
                >
                  Usar otro cupón
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}