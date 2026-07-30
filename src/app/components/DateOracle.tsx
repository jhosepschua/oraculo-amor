import { useState } from "react";
import { Sparkles, Send, MapPin, Clock, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
// IMPORTAMOS LA LIBRERÍA OFICIAL AQUÍ:
import { GoogleGenerativeAI } from "@google/generative-ai";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

interface DateIdea {
  title: string;
  emoji: string;
  time: string;
  location: string;
  description: string;
  tags: string[];
}

interface DateOracleProps {
  isDark: boolean;
}

export function DateOracle({ isDark }: DateOracleProps) {
  const [feeling, setFeeling] = useState("");
  const [loading, setLoading] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const [dateIdea, setDateIdea] = useState<DateIdea | null>(null);

  const handleGenerate = async () => {
    if (!feeling.trim() || loading) return;
    setLoading(true);
    setShowResponse(false);

    try {
      // Usamos tu clave AQ de la foto
      const apiKey = (import.meta as any).env.VITE_GEMINI_API_KEY;
      
      const prompt = `Eres el Oráculo del Amor, un asistente mágico creado exclusivamente por Jhoseps como un profundo acto de amor para su enamorada, Maria Fernanda. 
      
      REGLA PRINCIPAL Y ABSOLUTA:
      La persona que está usando esta aplicación y leyendo tu respuesta es MARIA FERNANDA. Tienes que hablarle DIRECTAMENTE A ELLA en segunda persona ("Baby", "hermosa", "mi amor", etc.). 
      
      TONO Y ESTILO:
      - Tu texto debe ser extremadamente romántico, poético, detallista y diseñado para derretirle el corazón.
      - Hazle sentir que Jhoseps diseñó este Oráculo solo para ella, porque es la mujer de su vida.
      - Describe la cita paso a paso como una experiencia mágica donde Jhoseps la consentirá, la cuidará y la hará inmensamente feliz.
      
      GEOGRAFÍA Y REGLAS DE UBICACIÓN:
      - Considera su zona local (San Juan de Lurigancho, exactamente en canto grande y alrededores limítrofes). Si ella pide algo "cerca de casa", sugiere lugares lindos, seguros y viables por la zona. No la mandes a Miraflores, Barranco o el Sur a menos que ella explícitamente pida "viajar", "ir lejos" o "salir de la zona".
      - Si la cita es en casa, sugiere actividades románticas, juegos, películas, música, comida o sorpresas que puedan hacer juntos.
      - Si solicita ir a un lugar lejos, sugiere lugares románticos, tranquilos y seguros, pero no demasiado costosos. Evita lugares peligrosos o que no sean aptos para una cita romántica.
      - Si solcita viaje o aventura, sugiere lugares románticos, tranquilos y seguros, pero no demasiado costosos. Evita lugares peligrosos o que no sean aptos para una cita romántica.

      MEMORIA DE LA RELACIÓN:
      - "A Maria Fernanda le encantan las donas, las pizzas, hamburguesas, pollo a la braza, helados y comida rápida en general. Le gusta la comida casera, pero no le gusta cocinar."
      - "Nuestro aniversario es el 14 de diciembre y su cumpleaños es el 14 de febrero"
      - "Nuestra meta es viajar a lugares fuera del pais"
      - "Le gusta nuestra perrita hela y la cuidamos mucho"
      - "nuestra meta en corto es viajar por lima y peru y conocer lugares románticos y tranquilos"

      Instrucción de Maria Fernanda para la cita de hoy: "${feeling}".
      
      Con base en esto, diseña la cita. Devuelve ÚNICAMENTE un objeto JSON válido con esta estructura exacta, sin bloques de código markdown, sin texto adicional:
      {
        "title": "Nombre poético y hermoso de la cita",
        "emoji": "🌹",
        "time": "Dia/Tarde/Noche",
        "location": "Lugar específico",
        "description": "Mensaje romántico hablado directamente a Maria Fernanda, describiendo la cita paso a paso y resaltando el amor incondicional de Jhoseps.",
        "Poema" : "Un poema romántico de 3-4 líneas que exprese el amor de Jhoseps hacia Maria Fernanda
        "tags": ["Romántico", "Sorpresa"]
      }`;

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-3.6-flash" });
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const textResult = response.text();

      if (!textResult) {
        throw new Error("La IA no devolvió ningún texto.");
      }

      // EXTRACCIÓN BLINDADA
      const jsonMatch = textResult.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("La IA respondió, pero no con un JSON válido.");
      }

      const parsedIdea = JSON.parse(jsonMatch[0]);
      setDateIdea(parsedIdea);
      setShowResponse(true);

    } catch (error: any) {
      console.error("Detalle del error:", error);
      setDateIdea({
        title: "¡Ups! Modo Debug Activado 🚨",
        emoji: "🛠️",
        time: "Error de sistema",
        location: "Consola",
        description: `Motivo exacto del fallo: ${error.message}. Por favor, tómale una captura a este mensaje.`,
        tags: ["Error", "Debug"],
      });
      setShowResponse(true);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppClaim = () => {
    if (!dateIdea) return;
    const phoneNumber = "51968814529"; 
    
    const text = `¡Hola amor! <3 Usé tu Oráculo y me encantó esta cita:\n\n*${dateIdea.title}*\n Lugar: ${dateIdea.location}\n Hora: ${dateIdea.time}\n\n Dice el oráculo: ${dateIdea.description}\n\n¡Estoy lista! `;
    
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
    <section style={{ padding: "8px 20px 32px" }}>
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
            <Sparkles size={13} color={isDark ? "#00c8ff" : "#0055bb"} />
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
            Oráculo de Citas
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
          La Cita Perfecta
        </h2>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "13px",
            color: isDark ? "rgba(224,244,255,0.4)" : "rgba(3,13,31,0.45)",
            marginTop: "4px",
          }}
        >
          Cuéntame cómo te sientes y yo haré la magia 🔮
        </p>
      </div>

      <div style={{ ...glassPanel, padding: "20px", marginBottom: "16px" }}>
        <textarea
          value={feeling}
          onChange={(e) => setFeeling(e.target.value)}
          placeholder="Ej: 'Quiero algo súper tranquilo en casa' o 'Tenemos energía para caminar por la ciudad'"
          rows={3}
          style={{
            width: "100%",
            background: isDark ? "rgba(0,200,255,0.04)" : "rgba(0,150,255,0.05)",
            border: isDark
              ? "1px solid rgba(0,200,255,0.12)"
              : "1px solid rgba(0,150,255,0.18)",
            borderRadius: "12px",
            padding: "14px 16px",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "14px",
            color: isDark ? "#e0f4ff" : "#030d1f",
            resize: "none",
            outline: "none",
            lineHeight: 1.6,
            boxSizing: "border-box",
            transition: "border-color 0.2s, box-shadow 0.2s",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "#00c8ff";
            e.target.style.boxShadow = "0 0 0 3px rgba(0,200,255,0.12)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = isDark
              ? "rgba(0,200,255,0.12)"
              : "rgba(0,150,255,0.18)";
            e.target.style.boxShadow = "none";
          }}
        />

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleGenerate}
          disabled={!feeling.trim() || loading}
          style={{
            width: "100%",
            marginTop: "14px",
            padding: "15px",
            borderRadius: "14px",
            background: !feeling.trim()
              ? isDark ? "rgba(0,200,255,0.06)" : "rgba(0,150,255,0.08)"
              : "linear-gradient(135deg, #00c8ff 0%, #0044ff 100%)",
            border: "none",
            cursor: !feeling.trim() ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            boxShadow: loading
              ? "0 0 40px rgba(0,200,255,0.65), 0 0 80px rgba(0,80,255,0.25)"
              : feeling.trim() ? "0 0 24px rgba(0,200,255,0.38), 0 4px 16px rgba(0,80,255,0.3)" : "none",
            transition: "all 0.3s",
            opacity: !feeling.trim() ? 0.5 : 1,
          }}
        >
          {loading ? (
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
                  letterSpacing: "0.2px",
                }}
              >
                Consultando al Oráculo...
              </span>
            </>
          ) : (
            <>
              <Sparkles size={16} color={
                feeling.trim() ? "white" : isDark ? "rgba(224,244,255,0.35)" : "rgba(3,13,31,0.35)"
              } />
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: feeling.trim() ? "white" : isDark ? "rgba(224,244,255,0.35)" : "rgba(3,13,31,0.35)",
                  letterSpacing: "0.2px",
                }}
              >
                Generar Cita Perfecta
              </span>
            </>
          )}
        </motion.button>
      </div>

      <AnimatePresence>
        {showResponse && dateIdea && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
          >
            <div
              style={{
                ...glassPanel,
                padding: "20px",
                boxShadow: isDark
                  ? "0 0 40px rgba(0,200,255,0.1), 0 8px 32px rgba(0,0,0,0.45)"
                  : "0 8px 32px rgba(0,150,255,0.14)",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "4px 10px",
                  borderRadius: "20px",
                  background: isDark
                    ? "linear-gradient(135deg, rgba(0,200,255,0.14), rgba(0,80,255,0.14))"
                    : "linear-gradient(135deg, rgba(0,150,255,0.12), rgba(0,80,255,0.12))",
                  border: isDark
                    ? "1px solid rgba(0,200,255,0.2)"
                    : "1px solid rgba(0,150,255,0.28)",
                  marginBottom: "14px",
                }}
              >
                <Sparkles size={10} color="#00c8ff" />
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "10px",
                    fontWeight: 600,
                    color: isDark ? "#00c8ff" : "#0055bb",
                    letterSpacing: "0.8px",
                    textTransform: "uppercase",
                  }}
                >
                  Sugerencia IA
                </span>
              </div>

              <div style={{ marginBottom: "8px" }}>
                <span style={{ fontSize: "22px" }}>{dateIdea.emoji}</span>
              </div>

              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "20px",
                  fontWeight: 600,
                  color: isDark ? "#e0f4ff" : "#030d1f",
                  marginBottom: "10px",
                  lineHeight: 1.3,
                }}
              >
                {dateIdea.title}
              </h3>

              <div style={{ display: "flex", gap: "12px", marginBottom: "12px", flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <Clock size={12} color={isDark ? "rgba(224,244,255,0.4)" : "rgba(3,13,31,0.4)"} />
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "12px",
                      color: isDark ? "rgba(224,244,255,0.5)" : "rgba(3,13,31,0.5)",
                    }}
                  >
                    {dateIdea.time}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <MapPin size={12} color={isDark ? "rgba(224,244,255,0.4)" : "rgba(3,13,31,0.4)"} />
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "12px",
                      color: isDark ? "rgba(224,244,255,0.5)" : "rgba(3,13,31,0.5)",
                    }}
                  >
                    {dateIdea.location}
                  </span>
                </div>
              </div>

              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13px",
                  color: isDark ? "rgba(224,244,255,0.72)" : "rgba(3,13,31,0.72)",
                  lineHeight: 1.7,
                  marginBottom: "14px",
                }}
              >
                {dateIdea.description}
              </p>

              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "18px" }}>
                {dateIdea.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: "3px 10px",
                      borderRadius: "20px",
                      background: isDark
                        ? "rgba(0,200,255,0.1)"
                        : "rgba(0,150,255,0.1)",
                      border: isDark
                        ? "1px solid rgba(0,200,255,0.18)"
                        : "1px solid rgba(0,150,255,0.25)",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "11px",
                      color: isDark ? "#00c8ff" : "#0055bb",
                      fontWeight: 500,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <motion.button
                onClick={handleWhatsAppClaim}
                whileTap={{ scale: 0.97 }}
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
                  Enviar a WhatsApp
                </span>
                <Send size={14} color="white" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!showResponse && !loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            ...glassPanel,
            padding: "20px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            opacity: 0.5,
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: isDark ? "rgba(0,200,255,0.08)" : "rgba(0,150,255,0.1)",
              border: isDark
                ? "1px dashed rgba(0,200,255,0.22)"
                : "1px dashed rgba(0,150,255,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Heart size={16} color={isDark ? "rgba(0,200,255,0.45)" : "rgba(0,100,200,0.45)"} />
          </div>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              color: isDark ? "rgba(224,244,255,0.38)" : "rgba(3,13,31,0.38)",
              lineHeight: 1.5,
            }}
          >
            Tu cita perfecta aparecerá aquí...
          </p>
        </motion.div>
      )}
    </section>
  );
}