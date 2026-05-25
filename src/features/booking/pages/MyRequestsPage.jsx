import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../config/supabase";
import { useAuth } from "../../auth/context/AuthContext";

// ─── Icons ───────────────────────────────────────────────────────────────────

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

const IconClock = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#AAA" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

const IconPlus = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const IconInfo = ({ color }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8v4M12 16h.01" />
  </svg>
);

const IconCheck = ({ color }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const IconX = ({ color }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M15 9l-6 6M9 9l6 6" />
  </svg>
);

// ─── Tabs ─────────────────────────────────────────────────────────────────────

const TABS = [
  { key: "pending",   label: "En attente " },
  { key: "accepted",  label: "Acceptées "  },
  { key: "refused",   label: "Refusées "   },
];

// ─── FIX : les deux valeurs possibles pour "refusé" ──────────────────────────
const REFUSED_STATUSES = ["refused", "rejected"];

// ─── Status helpers ───────────────────────────────────────────────────────────

function getStatusMessage(status) {
  switch (status) {
    case "pending":   return "Demande envoyée · en attente du conducteur";
    case "accepted":  return "Votre demande a été acceptée";
    case "refused":
    case "rejected":  return "Votre demande a été refusée";   // ← FIX
    default:          return "";
  }
}

// ─── StatusBanner ─────────────────────────────────────────────────────────────

function StatusBanner({ status, info }) {
  const styles = {
    pending:   { bg: "#FFFBEA", color: "#B45309", Icon: () => <IconInfo  color="#B45309" /> },
    accepted:  { bg: "#E8F5E9", color: "#2E7D32", Icon: () => <IconCheck color="#2E7D32" /> },
    refused:   { bg: "#FFEBEE", color: "#C62828", Icon: () => <IconX     color="#C62828" /> },
    rejected:  { bg: "#FFEBEE", color: "#C62828", Icon: () => <IconX     color="#C62828" /> }, // ← FIX
    cancelled: { bg: "#F5F5F5", color: "#888",    Icon: () => <IconX     color="#888"    /> },
  };
  const { bg, color, Icon } = styles[status] || styles.pending;
  return (
    <div style={{ background: bg, borderRadius: 10, padding: "8px 12px", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
      <Icon />
      <span style={{ fontSize: 12, color }}>{info}</span>
    </div>
  );
}

// ─── DemandCard ───────────────────────────────────────────────────────────────

function DemandCard({ demande, onCancel }) {
  const { id, status, conducteur, initiale, couleurBg, couleurText, date, time, from, to, prix, places, info } = demande;

  // ← FIX : inclure "rejected" dans isInactive
  const isInactive = REFUSED_STATUSES.includes(status) || status === "cancelled";

  const badgeStyles = {
    pending:  { bg: "#FFF8E1", color: "#B45309", label: " En attente" },
    accepted: { bg: "#E8F5E9", color: "#2E7D32", label: " Acceptée"   },
    refused:  { bg: "#FFEBEE", color: "#C62828", label: " Refusée"    },
    rejected: { bg: "#FFEBEE", color: "#C62828", label: " Refusée"    }, // ← FIX
  };
  const badge = badgeStyles[status] || badgeStyles.pending;

  return (
    <div style={{
      background: "#fff", borderRadius: 18, padding: 16,
      border: "1px solid #EBEBEB", marginBottom: 12,
      opacity: isInactive ? 0.75 : 1,
    }}>
      {/* Top */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 44, height: 44, borderRadius: "50%",
            background: isInactive ? "#F0F0F0" : couleurBg,
            color: isInactive ? "#888" : couleurText,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 700,
          }}>
            {initiale}
          </div>
          <div>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#111" }}>{conducteur}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
              <IconClock />
              <span style={{ fontSize: 12, color: "#999" }}>{date} · {time}</span>
            </div>
          </div>
        </div>
        <span style={{ background: badge.bg, color: badge.color, fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 20 }}>
          {badge.label}
        </span>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: "#F2F2F2", margin: "12px 0" }} />

      {/* Route */}
      <div style={{ background: "#F7F7F7", borderRadius: 12, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: isInactive ? "#CCC" : "#F97316" }} />
          <div style={{ width: 1.5, height: 16, background: "#DDD", margin: "2px 0" }} />
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: isInactive ? "#CCC" : "#111" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
          <span style={{ fontSize: 12, color: isInactive ? "#999" : "#333" }}>{from}</span>
          <span style={{ fontSize: 12, color: isInactive ? "#999" : "#333" }}>{to}</span>
        </div>
        <div style={{ textAlign: "right" }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: isInactive ? "#AAA" : "#111" }}>{prix}</span>
          <p style={{ margin: "2px 0 0", fontSize: 11, color: "#AAA" }}>{places} place</p>
        </div>
      </div>

      {/* Status Banner */}
      <StatusBanner status={status} info={info} />

      {/* Actions */}
      {status === "pending" && (
        <div style={{ display: "flex", gap: 8 }}>
          <button style={btnCancel} onClick={() => onCancel(id)}>Annuler</button>
          <button style={btnMsg}>💬</button>
        </div>
      )}
      {status === "accepted" && (
        <div style={{ display: "flex", gap: 8 }}>
          <button style={btnCancel} onClick={() => onCancel(id)}>Annuler</button>
          <button style={{ ...btnMsg, flex: 1.5 }}>💬 Contacter</button>
        </div>
      )}
      {/* ← FIX : inclure "rejected" */}
      {REFUSED_STATUSES.includes(status)}
      {status === "cancelled" }
    </div>
  );
}

// ─── Button styles ────────────────────────────────────────────────────────────

const btnCancel = {
  flex: 1, background: "#F5F5F5", color: "#555", border: "none",
  borderRadius: 12, padding: "10px 18px", fontSize: 13, fontWeight: 600,
  cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
};
const btnMsg = {
  background: "#000000", color: "#ffffff", border: "1.5px solid #000000",
  borderRadius: 12, padding: "10px 14px", fontSize: 13, fontWeight: 600,
  cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
};
const btnRetry = {
  width: "100%", background: "linear-gradient(135deg,#F97316,#EA580C)",
  color: "#fff", border: "none", borderRadius: 12, padding: "10px 18px",
  fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
};

// ─── Loading ──────────────────────────────────────────────────────────────────

function LoadingScreen() {
  return (
    <div style={{ minHeight: "100vh", background: "#FAFAFA", fontFamily: "'DM Sans', sans-serif", maxWidth: 430, margin: "0 auto" }}>
      <div style={{ background: "linear-gradient(135deg,#F97316,#EA580C)", padding: "14px 20px 20px", borderRadius: "0 0 24px 24px" }}>
        <div style={{ height: 38, width: 120, background: "rgba(255,255,255,0.3)", borderRadius: 10, marginBottom: 10 }} />
        <div style={{ height: 16, width: 160, background: "rgba(255,255,255,0.3)", borderRadius: 8 }} />
      </div>
      <div style={{ padding: "40px 22px", textAlign: "center", color: "#AAA", fontSize: 14 }}>
        Chargement de vos demandes...
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function MyRequestsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [demandes, setDemandes] = useState([]);
  const [rides, setRides] = useState([]);
  const [cities, setCities] = useState([]);
  const [neighborhoods, setNeighborhoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("pending");

  // ← FIX : filtrage qui prend en compte "refused" ET "rejected"
  const filtered = activeTab === "refused"
    ? demandes.filter((d) => REFUSED_STATUSES.includes(d.status))
    : demandes.filter((d) => d.status === activeTab);

  const countByStatus = (s) =>
    s === "refused"
      ? demandes.filter((d) => REFUSED_STATUSES.includes(d.status)).length
      : demandes.filter((d) => d.status === s).length;

  const handleCancel = async (id) => {
    const { error } = await supabase
      .from("requests")
      .update({ status: "cancelled" })
      .eq("id", id);

    if (!error) {
      setDemandes(prev =>
        prev.map(d => d.id === id ? { ...d, status: "cancelled" } : d)
      );
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      setLoading(true);

      // 1. Récupérer l'utilisateur interne
      const { data: userData } = await supabase
        .from("users")
        .select("id")
        .eq("auth_user_id", user.id)
        .single();

      if (!userData) { setLoading(false); return; }

      // 2. Récupérer les demandes (tous statuts)
      const { data: requestsData } = await supabase
        .from("requests")
        .select("*")
        .eq("passenger_id", userData.id);

      const rideIds = requestsData?.map(r => r.ride_id) || [];

      // 3. Récupérer les rides avec le nom du conducteur
      let ridesData = [];
      if (rideIds.length > 0) {
        const { data } = await supabase
          .from("rides")
          .select(`*, driver:users!rides_driver_id_fkey (id, full_name)`)
          .in("id", rideIds);

        ridesData = data || [];
      }

      // 4. Villes + quartiers
      const { data: citiesData } = await supabase.from("cities").select("*");
      const { data: neighborhoodsData } = await supabase.from("neighborhoods").select("*");

      setDemandes(requestsData || []);
      setRides(ridesData);
      setCities(citiesData || []);
      setNeighborhoods(neighborhoodsData || []);
      setLoading(false);
    };

    fetchData();
  }, [user]);

  if (loading) return <LoadingScreen />;

  return (
    <div style={{
      minHeight: "100vh", background: "#FAFAFA",
      fontFamily: "'DM Sans', 'Avenir', sans-serif",
      maxWidth: 430, margin: "0 auto", position: "relative",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* PAGE TITLE */}
      <div style={{ padding: "20px 22px 0", display: "flex", alignItems: "center", gap: 12 }}>
        <div onClick={() => navigate(-1)} style={{ width: 36, height: 36, borderRadius: "50%", background: "#F5F5F5", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <IconBack />
        </div>
        <div>
          <p style={{ margin: 0, fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: 0.8, textTransform: "uppercase" }}>Mode Passager</p>
          <h1 style={{ margin: "2px 0 0", fontSize: 22, fontWeight: 700, color: "#111", letterSpacing: -0.5 }}>Mes demandes</h1>
        </div>
      </div>

      {/* TABS */}
      <div style={{ display: "flex", margin: "16px 22px 0", background: "#fff", borderRadius: 14, border: "1px solid #EBEBEB", overflow: "hidden" }}>
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              flex: 1, padding: "10px 2px", border: "none", background: "none",
              fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600,
              color: activeTab === tab.key ? "#F97316" : "#999",
              borderBottom: activeTab === tab.key ? "2px solid #F97316" : "2px solid transparent",
              cursor: "pointer", transition: "all 0.2s",
            }}
          >
            {tab.label}
            {countByStatus(tab.key) > 0 && (
              <span style={{ marginLeft: 3, background: activeTab === tab.key ? "#FFF0E5" : "#F0F0F0", color: activeTab === tab.key ? "#F97316" : "#888", borderRadius: 10, padding: "1px 6px", fontSize: 10, fontWeight: 700 }}>
                {countByStatus(tab.key)}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* CARDS */}
      <div style={{ padding: "14px 22px 120px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "50px 0" }}>
            <p style={{ fontSize: 28, marginBottom: 8 }}>
              {{ pending: "⏳", accepted: "✅", refused: "❌", cancelled: "🚫" }[activeTab]}
            </p>
            <p style={{ fontSize: 14, fontWeight: 600, color: "#555" }}>Aucune demande ici</p>
            <p style={{ fontSize: 13, color: "#AAA", marginTop: 4 }}>
              {{ pending: "Vos demandes en attente apparaîtront ici", accepted: "Vos demandes acceptées apparaîtront ici", refused: "Vos demandes refusées apparaîtront ici", cancelled: "Vos demandes annulées apparaîtront ici" }[activeTab]}
            </p>
          </div>
        ) : (
          filtered.map((req) => {
            const ride = rides.find(r => r.id === req.ride_id);
            if (!ride) return null;

            const from = neighborhoods.find(n => n.id === ride.departure_neighborhood_id)?.name;
            const to   = neighborhoods.find(n => n.id === ride.arrival_neighborhood_id)?.name;

            const dateObj = ride.departure_datetime ? new Date(ride.departure_datetime) : null;

            const driverName = ride.driver?.full_name || "Conducteur inconnu";
            const driverInitiale = driverName[0]?.toUpperCase() || "?";

            return (
              <DemandCard
                key={req.id}
                demande={{
                  id: req.id,
                  status: req.status,
                  conducteur: driverName,
                  initiale: driverInitiale,
                  couleurBg: "#FFF0E5",
                  couleurText: "#F97316",
                  date: dateObj ? dateObj.toLocaleDateString("fr-FR") : "Date inconnue",
                  time: dateObj ? dateObj.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : "--:--",
                  from: from || "Non défini",
                  to: to   || "Non défini",
                  prix: ride.price_per_seat ? `${ride.price_per_seat} MAD` : "Prix inconnu",
                  places: req.seats_requested || 1,
                  info: getStatusMessage(req.status),
                }}
                onCancel={handleCancel}
              />
            );
          })
        )}
      </div>

      <style>{`* { box-sizing: border-box; } button:active { transform: scale(0.97) !important; }`}</style>
    </div>
  );
}