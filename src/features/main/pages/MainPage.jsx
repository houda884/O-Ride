import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../../../assets/logo.png";


const MainPage = () => {
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={styles.wrapper}>
      {/* Top accent bar */}
      <div style={styles.accentBar} />

      {/* Subtle grid */}
      <div style={styles.gridOverlay} />

      <div
        style={{
          ...styles.container,
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(24px)",
        }}
      >
        {/* O'Ride Logo */}
        <div style={{ width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center"}}>
          <img src={logo} alt="logo" style={{ width: "1200%", height: "1200%", objectFit: "contain" }} />
        </div>

        {/* Brand name */}
        <h1 style={styles.appName}>O'Ride</h1>
        <p style={styles.tagline}>Bienvenue dans votre espace</p>

        {/* Thin separator */}
        <div style={styles.separator} />

        {/* Buttons */}
        <div style={styles.buttonGroup}>
          <button
            onClick={()=> navigate('/signup')}
            style={styles.primaryBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 10px 32px rgba(255, 121, 0, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 4px 20px rgba(255, 121, 0, 0.25)";
            }}
          >
            Créer un compte
          </button>

          <button
            onClick={()=> navigate('/login')}
            style={styles.secondaryBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.12)";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.borderColor = "rgba(0, 0, 0, 0.35)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.borderColor = "rgba(0, 0, 0, 0.2)";
            }}
          >
            Se connecter
          </button>
        </div>

        {/* Quick links */}
        <div style={styles.linksRow}>
          <span style={styles.link}>Offres</span>
          <span style={styles.linkDot}>·</span>
          <span style={styles.link}>Assistance</span>
          <span style={styles.linkDot}>·</span>
          <span style={styles.link}>Boutique</span>
        </div>

        {/* Footer */}
        <p style={styles.footer}>
          En continuant, vous acceptez nos{" "}
          <span style={styles.footerLink}>conditions générales</span> et notre{" "}
          <span style={styles.footerLink}>politique de confidentialité</span>.
        </p>
      </div>
    </div>
  );
};

/* ─── Palette ─── */
const ORANGE = "#FF7900";
const BLACK = "#000000";
const WHITE = "#FFFFFF";

const styles = {
  wrapper: {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: WHITE,
    fontFamily: "system-ui, sans-serif",
    position: "relative",
    overflow: "hidden",
    padding: "24px",
  },
  accentBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: ORANGE,
    zIndex: 2,
  },
  gridOverlay: {
    position: "absolute",
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
    `,
    backgroundSize: "48px 48px",
    pointerEvents: "none",
  },
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    maxWidth: "380px",
    width: "100%",
    zIndex: 1,
    transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
  },
  logoWrap: {
    marginBottom: "28px",
  },
  appName: {
    fontSize: "34px",
    fontWeight: "700",
    color: BLACK,
    margin: "60px 0 0 0",
    letterSpacing: "-0.3px",
  },
  tagline: {
    fontSize: "15px",
    fontWeight: "400",
    color: "rgba(0, 0, 0, 0.45)",
    margin: "0 0 28px 0",
    letterSpacing: "0.3px",
  },
  separator: {
    width: "36px",
    height: "3px",
    borderRadius: "2px",
    background: ORANGE,
    marginBottom: "22px",
    opacity: 0.7,
  },
  buttonGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    width: "100%",
    marginBottom: "28px",
  },
  primaryBtn: {
    width: "100%",
    padding: "16px 24px",
    fontSize: "15px",
    fontWeight: "600",
    fontFamily: "system-ui, sans-serif",
    color: WHITE,
    background: ORANGE,
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    boxShadow: "0 4px 20px rgba(255, 121, 0, 0.25)",
    transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
    letterSpacing: "0.2px",
  },
  secondaryBtn: {
    width: "100%",
    padding: "16px 24px",
    fontSize: "15px",
    fontWeight: "500",
    fontFamily: "system-ui, sans-serif",
    color: BLACK,
    background: "WHITE",
    border: "1.5px solid rgba(27, 25, 0, 0.14)",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
    letterSpacing: "0.2px",
  },
  linksRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "32px",
  },
  link: {
    fontSize: "13px",
    color: ORANGE,
    cursor: "pointer",
    opacity: 0.75,
    letterSpacing: "0.2px",
  },
  linkDot: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.15)",
  },
  footer: {
    fontSize: "11px",
    color: "rgb(0, 0, 0)",
    textAlign: "center",
    lineHeight: "1.7",
    margin: 0,
    maxWidth: "300px",
  },
  footerLink: {
    color: "rgb(255, 119, 0)",
    cursor: "pointer",
    textDecoration: "underline",
    textDecorationColor: "rgba(255, 121, 0, 0.2)",
    textUnderlineOffset: "2px",
  },
};

if (typeof document !== "undefined") {
  const s = document.createElement("style");
  s.textContent = `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { margin: 0; background: #000; }
  `;
  document.head.appendChild(s);
}

export default MainPage;