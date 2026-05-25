import { useState, useEffect, useCallback } from "react";
import { supabase } from "../../../config/supabase";
import { useNavigate } from "react-router-dom";
import "../../../shared/components/styles/SuccessMessage.css";
import "../../../shared/components/styles/ErrorMessage.css";

// ─── Toast Components ─────────────────────────────────────────────────────────

function SuccessToast({ title, message, onClose }) {
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHiding(true);
      setTimeout(onClose, 300);
    }, 3500);
    return () => clearTimeout(timer);
  }, [onClose]);

  const handleClose = () => {
    setHiding(true);
    setTimeout(onClose, 300);
  };

  return (
    <div className="success-toast-wrapper">
      <div className={`success-toast${hiding ? " hiding" : ""}`}>
        <div className="success-toast__body">
          <div className="success-toast__icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div className="success-toast__content">
            <p className="success-toast__title">{title}</p>
            {message && <p className="success-toast__message">{message}</p>}
          </div>
          <button className="success-toast__close" onClick={handleClose} aria-label="Fermer">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2.8" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="success-toast__bar" />
      </div>
    </div>
  );
}

function ErrorToast({ title, message, onClose }) {
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHiding(true);
      setTimeout(onClose, 300);
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const handleClose = () => {
    setHiding(true);
    setTimeout(onClose, 300);
  };

  return (
    <div className="error-toast-wrapper">
      <div className={`error-toast shaking${hiding ? " hiding" : ""}`}>
        <div className="error-toast__body">
          <div className="error-toast__icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </div>
          <div className="error-toast__content">
            <p className="error-toast__title">{title}</p>
            {message && <p className="error-toast__message">{message}</p>}
          </div>
          <button className="error-toast__close" onClick={handleClose} aria-label="Fermer">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2.8" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="error-toast__bar" />
      </div>
    </div>
  );
}

// ─── Icons ────────────────────────────────────────────────────────────────────

const IconBell = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" />
  </svg>
);

const IconUser = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const IconBack = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round">
    <path d="M15 18l-6-6 6-6" />
  </svg>
);

const IconChevronDown = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2.5" strokeLinecap="round">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const IconPublish = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

// ─── Section Card ─────────────────────────────────────────────────────────────

function SectionCard({ icon, iconBg, title, children }) {
  return (
    <div style={{ background: "#fff", borderRadius: 18, border: "1px solid #EBEBEB", overflow: "hidden" }}>
      <div style={{ padding: "12px 16px", borderBottom: "1px solid #F5F5F5", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: iconBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {icon}
        </div>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#111" }}>{title}</span>
      </div>
      {children}
    </div>
  );
}

// ─── Field ────────────────────────────────────────────────────────────────────

function SelectField({ label, name, value, onChange, options, placeholder }) {
  return (
    <div style={{ padding: "14px 16px", borderBottom: "1px solid #F5F5F5" }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: "#000000", letterSpacing: 0.5, textTransform: "uppercase", display: "block", marginBottom: 8 }}>
        {label}
      </label>
      <div style={{ position: "relative" }}>
        <select
          name={name}
          value={value}
          onChange={onChange}
          style={{
            width: "100%", padding: "12px 36px 12px 14px",
            borderRadius: 12, border: "1.5px solid #EBEBEB",
            background: "#FAFAFA", fontFamily: "'DM Sans', sans-serif",
            fontSize: 14, fontWeight: 500, color: value ? "#111" : "#BBB",
            cursor: "pointer", appearance: "none", WebkitAppearance: "none", outline: "none",
          }}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.id} value={o.id}>{o.name}</option>
          ))}
        </select>
        <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
          <IconChevronDown />
        </div>
      </div>
    </div>
  );
}

function SelectFieldLast({ label, name, value, onChange, options, placeholder }) {
  return (
    <div style={{ padding: "14px 16px" }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: "#000000", letterSpacing: 0.5, textTransform: "uppercase", display: "block", marginBottom: 8 }}>
        {label}
      </label>
      <div style={{ position: "relative" }}>
        <select
          name={name}
          value={value}
          onChange={onChange}
          style={{
            width: "100%", padding: "12px 36px 12px 14px",
            borderRadius: 12, border: "1.5px solid #EBEBEB",
            background: "#FAFAFA", fontFamily: "'DM Sans', sans-serif",
            fontSize: 14, fontWeight: 500, color: value ? "#111" : "#BBB",
            cursor: "pointer", appearance: "none", WebkitAppearance: "none", outline: "none",
          }}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.id} value={o.id}>{o.name}</option>
          ))}
        </select>
        <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
          <IconChevronDown />
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function CreateRidePage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    departure_city_id: "",
    departure_neighborhood_id: "",
    arrival_city_id: "",
    arrival_neighborhood_id: "",
    departure_datetime: "",
    total_seats: 2,
    price_per_seat: 15,
  });

  const [cities, setCities] = useState([]);
  const [depNeighborhoods, setDepNeighborhoods] = useState([]);
  const [arrNeighborhoods, setArrNeighborhoods] = useState([]);

  // ─── Toast state ───────────────────────────────────────────────────────────
  const [successToast, setSuccessToast] = useState(null);
  const [errorToast, setErrorToast] = useState(null);

  const showSuccess = useCallback((title, message) => {
    setSuccessToast({ title, message });
  }, []);

  const showError = useCallback((title, message) => {
    setErrorToast({ title, message });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const fetchCities = async () => {
      const { data } = await supabase.from("cities").select("*");
      setCities(data || []);
    };
    fetchCities();
  }, []);

  const fetchNeighborhoods = async (cityId, type) => {
    const { data } = await supabase.from("neighborhoods").select("*").eq("city_id", cityId);
    if (type === "departure") setDepNeighborhoods(data || []);
    else setArrNeighborhoods(data || []);
  };

  const handleSeats = (delta) => {
    setForm((prev) => ({
      ...prev,
      total_seats: Math.min(7, Math.max(1, Number(prev.total_seats) + delta)),
    }));
  };

  const handleSubmit = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      showError("Non connecté", "Vous devez être connecté pour publier un trajet.");
      return;
    }

    if (!form.departure_city_id || !form.departure_neighborhood_id || !form.arrival_city_id || !form.arrival_neighborhood_id || !form.departure_datetime) {
      showError("Champs manquants", "Veuillez remplir tous les champs obligatoires.");
      return;
    }

    const { error } = await supabase.from("rides").insert({
      driver_id: user.id,
      departure_city_id: Number(form.departure_city_id),
      departure_neighborhood_id: Number(form.departure_neighborhood_id),
      arrival_city_id: Number(form.arrival_city_id),
      arrival_neighborhood_id: Number(form.arrival_neighborhood_id),
      departure_datetime: form.departure_datetime,
      total_seats: Number(form.total_seats),
      available_seats: Number(form.total_seats),
      price_per_seat: Number(form.price_per_seat),
      status: "active",
    });

    if (error) {
      console.error(error);
      showError("Erreur", "Impossible de créer le trajet. Veuillez réessayer.");
      return;
    }

    showSuccess("Trajet publié !", "Votre trajet est maintenant visible par les passagers.");
    setTimeout(() => navigate("/dashboard"), 2000);
  };

  const seats = Number(form.total_seats);
  const price = Number(form.price_per_seat);
  const total = seats * price;

  return (
    <div style={{ minHeight: "100vh", background: "#FAFAFA", fontFamily: "'DM Sans', 'Avenir', sans-serif", maxWidth: 430, margin: "0 auto", position: "relative" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* ─── Toasts ─────────────────────────────────────────────────────────── */}
      {successToast && (
        <SuccessToast
          title={successToast.title}
          message={successToast.message}
          onClose={() => setSuccessToast(null)}
        />
      )}
      {errorToast && (
        <ErrorToast
          title={errorToast.title}
          message={errorToast.message}
          onClose={() => setErrorToast(null)}
        />
      )}

      {/* PAGE TITLE */}
      <div style={{ padding: "20px 22px 0", display: "flex", alignItems: "center", gap: 12 }}>
        <div onClick={() => navigate(-1)} style={{ width: 36, height: 36, borderRadius: "50%", background: "#F5F5F5", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <IconBack />
        </div>
        <div>
          <p style={{ margin: 0, fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: 0.8, textTransform: "uppercase" }}>Mode Conducteur</p>
          <h1 style={{ margin: "2px 0 0", fontSize: 22, fontWeight: 700, color: "#111", letterSpacing: -0.5 }}>Publier un trajet</h1>
        </div>
      </div>

      {/* FORM */}
      <div style={{ padding: "20px 22px 120px", display: "flex", flexDirection: "column", gap: 14 }}>

        {/* ── Départ ── */}
        <SectionCard
          iconBg="#FFF0E5"
          title="Point de départ"
          icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3"/></svg>}
        >
          <SelectField
            label="Ville de départ"
            name="departure_city_id"
            value={form.departure_city_id}
            onChange={(e) => { handleChange(e); fetchNeighborhoods(e.target.value, "departure"); }}
            options={cities}
            placeholder="Sélectionner une ville"
          />
          <SelectFieldLast
            label="Quartier de départ"
            name="departure_neighborhood_id"
            value={form.departure_neighborhood_id}
            onChange={handleChange}
            options={depNeighborhoods}
            placeholder="Sélectionner un quartier"
          />
        </SectionCard>

        {/* ── Arrivée ── */}
        <SectionCard
          iconBg="#111"
          title="Point d'arrivée"
          icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>}
        >
          <SelectField
            label="Ville d'arrivée"
            name="arrival_city_id"
            value={form.arrival_city_id}
            onChange={(e) => { handleChange(e); fetchNeighborhoods(e.target.value, "arrival"); }}
            options={cities}
            placeholder="Sélectionner une ville"
          />
          <SelectFieldLast
            label="Quartier d'arrivée"
            name="arrival_neighborhood_id"
            value={form.arrival_neighborhood_id}
            onChange={handleChange}
            options={arrNeighborhoods}
            placeholder="Sélectionner un quartier"
          />
        </SectionCard>

        {/* ── Date & Heure ── */}
        <SectionCard
          iconBg="#E8F0FE"
          title="Date et heure"
          icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1A73E8" strokeWidth="2.5" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>}
        >
          <div style={{ padding: "14px 16px" }}>
            <label style={{ fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: 0.5, textTransform: "uppercase", display: "block", marginBottom: 8 }}>
              Départ prévu
            </label>
            <input
              type="datetime-local"
              name="departure_datetime"
              value={form.departure_datetime}
              onChange={handleChange}
              style={{
                width: "100%", padding: "12px 14px", borderRadius: 12,
                border: "1.5px solid #EBEBEB", background: "#FAFAFA",
                fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500,
                color: "#111", outline: "none",
              }}
            />
          </div>
        </SectionCard>

        {/* ── Places & Prix ── */}
        <SectionCard
          iconBg="#E8F5E9"
          title="Places & Tarif"
          icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>}
        >
          {/* Nombre de places */}
          <div style={{ padding: "14px 16px", borderBottom: "1px solid #F5F5F5" }}>
            <label style={{ fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: 0.5, textTransform: "uppercase", display: "block", marginBottom: 12 }}>
              Nombre de places
            </label>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button
                onClick={() => handleSeats(-1)}
                style={{ width: 40, height: 40, borderRadius: "50%", border: "1.5px solid #EBEBEB", background: "#FAFAFA", fontSize: 20, fontWeight: 600, color: "#555", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
              >−</button>
              <div style={{ flex: 1, textAlign: "center" }}>
                <span style={{ fontSize: 26, fontWeight: 700, color: "#111" }}>{seats}</span>
                <p style={{ margin: 0, fontSize: 11, color: "#AAA" }}>places disponibles</p>
              </div>
              <button
                onClick={() => handleSeats(1)}
                style={{ width: 40, height: 40, borderRadius: "50%", border: "none", background: "linear-gradient(135deg,#F97316,#EA580C)", fontSize: 20, fontWeight: 600, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
              >+</button>
            </div>
            {/* Indicateur visuel */}
            <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 12 }}>
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} style={{ width: 28, height: 6, borderRadius: 3, background: i <= seats ? "#F97316" : "#EEE", transition: "background 0.2s" }} />
              ))}
            </div>
          </div>

          {/* Prix */}
          <div style={{ padding: "14px 16px" }}>
            <label style={{ fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: 0.5, textTransform: "uppercase", display: "block", marginBottom: 8 }}>
              Prix par place
            </label>
            <div style={{ position: "relative" }}>
              <input
                type="number"
                name="price_per_seat"
                min="0"
                step="0.5"
                value={form.price_per_seat}
                onChange={handleChange}
                style={{
                  width: "100%", padding: "12px 60px 12px 14px",
                  borderRadius: 12, border: "1.5px solid #EBEBEB",
                  background: "#FAFAFA", fontFamily: "'DM Sans', sans-serif",
                  fontSize: 18, fontWeight: 700, color: "#111", outline: "none",
                }}
              />
              <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", fontSize: 14, fontWeight: 600, color: "#999" }}>MAD</span>
            </div>
          </div>
        </SectionCard>

      </div>

      {/* BOTTOM BAR */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, padding: "12px 22px 32px", background: "linear-gradient(to top,#FAFAFA 75%,transparent)", zIndex: 10 }}>
        <button
          onClick={handleSubmit}
          style={{
            width: "100%", padding: "17px", borderRadius: 18, border: "none",
            background: "linear-gradient(135deg,#F97316,#EA580C)",
            boxShadow: "0 6px 20px rgba(249,115,22,0.35)",
            color: "#fff", fontSize: 15, fontWeight: 700,
            fontFamily: "'DM Sans', sans-serif", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}
        >
          <IconPublish />
          Publier le trajet
        </button>
      </div>

      <style>{`* { box-sizing: border-box; } button:active { transform: scale(0.97) !important; } select option { color: #111; }`}</style>
    </div>
  );
}