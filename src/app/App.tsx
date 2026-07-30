import "../styles/fonts.css";
import { useState } from "react";
import { motion } from "motion/react";
import { Header } from "./components/Header";
import { MusicPlayer } from "./components/MusicPlayer";
import { PhotoCarousel } from "./components/PhotoCarousel";
import { DateOracle } from "./components/DateOracle";
import { CouponSection } from "./components/CouponSection";

export default function App() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div
      className={isDark ? "dark" : ""}
      style={{
        minHeight: "100vh",
        background: isDark
          ? "#020c1b"
          : "linear-gradient(150deg, #e8f4ff 0%, #d0eaff 50%, #e0f0ff 100%)",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      {/* Ambient glow orbs */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        {/* Top-left cyan orb */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          style={{
            position: "absolute",
            top: "-15%",
            left: "-20%",
            width: "70vw",
            height: "70vw",
            background: isDark
              ? "radial-gradient(circle, rgba(0,200,255,0.14) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(0,150,255,0.18) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
        {/* Bottom-right deep blue orb */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1 }}
          style={{
            position: "absolute",
            bottom: "-20%",
            right: "-15%",
            width: "75vw",
            height: "75vw",
            background: isDark
              ? "radial-gradient(circle, rgba(0,80,255,0.14) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(0,80,255,0.12) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
        {/* Mid electric blue accent */}
        <motion.div
          animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ repeat: Infinity, duration: 12, ease: "easeInOut", delay: 2 }}
          style={{
            position: "absolute",
            top: "40%",
            left: "20%",
            width: "50vw",
            height: "50vw",
            background: isDark
              ? "radial-gradient(circle, rgba(0,150,255,0.07) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(0,150,255,0.09) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />

        {/* Floating particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -(20 + i * 5), 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4 + i * 0.5,
              delay: i * 0.7,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              left: `${8 + i * 8}%`,
              bottom: `${15 + (i % 4) * 12}%`,
              width: i % 3 === 0 ? "4px" : "2px",
              height: i % 3 === 0 ? "4px" : "2px",
              borderRadius: "50%",
              background:
                i % 3 === 0
                  ? "rgba(0,200,255,0.55)"
                  : i % 3 === 1
                  ? "rgba(0,120,255,0.55)"
                  : "rgba(0,180,255,0.45)",
            }}
          />
        ))}
      </div>

      {/* App frame — mobile-first, max 430px */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "430px",
          margin: "0 auto",
          minHeight: "100vh",
        }}
      >
        <Header isDark={isDark} onToggle={() => setIsDark((d) => !d)} />

        {/* Hero tagline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            padding: "28px 20px 0",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: "16px",
              color: isDark ? "rgba(0,200,255,0.65)" : "rgba(0,100,200,0.75)",
              marginBottom: "6px",
            }}
          >
            Para ti, con todo mi amor ♡
          </p>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "32px",
              fontWeight: 700,
              fontStyle: "italic",
              background: isDark
                ? "linear-gradient(135deg, #00c8ff 0%, #0066ff 60%, #00aaee 100%)"
                : "linear-gradient(135deg, #0088cc 0%, #0044aa 60%, #0066cc 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            Nuestro Mundo
          </h1>

          {/* Divider */}
          <div
            style={{
              width: "60px",
              height: "1px",
              background: isDark
                ? "linear-gradient(90deg, transparent, rgba(0,200,255,0.5), transparent)"
                : "linear-gradient(90deg, transparent, rgba(0,120,255,0.4), transparent)",
              margin: "16px auto 0",
            }}
          />
        </motion.div>

        <main>
          <PhotoCarousel isDark={isDark} />

          {/* Section divider */}
          <div style={{ padding: "0 20px 8px" }}>
            <div
              style={{
                height: "1px",
                background: isDark
                  ? "linear-gradient(90deg, transparent, rgba(0,200,255,0.1), transparent)"
                  : "linear-gradient(90deg, transparent, rgba(0,120,255,0.15), transparent)",
              }}
            />
          </div>

          <DateOracle isDark={isDark} />

          <div style={{ padding: "0 20px 8px" }}>
            <div
              style={{
                height: "1px",
                background: isDark
                  ? "linear-gradient(90deg, transparent, rgba(0,200,255,0.1), transparent)"
                  : "linear-gradient(90deg, transparent, rgba(0,120,255,0.15), transparent)",
              }}
            />
          </div>

          <CouponSection isDark={isDark} />
        </main>
      </div>

      {/* Floating music player */}
      <MusicPlayer isDark={isDark} />

      {/* Global scrollbar hide */}
      <style>{`
        * { scrollbar-width: none; -ms-overflow-style: none; }
        *::-webkit-scrollbar { display: none; }
        ::placeholder {
          color: ${isDark ? "rgba(224,244,255,0.3)" : "rgba(3,13,31,0.35)"} !important;
        }
        textarea::placeholder {
          font-family: 'DM Sans', sans-serif;
        }
      `}</style>
    </div>
  );
}
