import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../config/supabase";
import { useAuth } from "../../auth/context/AuthContext";
import logo from "../../../assets/logo.png";

// ─── Helper : résout date + heure peu importe la structure DB ─────────────────
function resolveDateTime(ride) {
  // Cas 1 : departure_datetime (timestamp ISO complet)
  if (ride.departure_datetime) {
    const d = new Date(ride.departure_datetime);
    return {
      date: d.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" }),
      time: d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
    };
  }
  // Cas 2 : colonnes date + departure_time séparées
  if (ride.date) {
    const d = new Date(ride.date + "T00:00:00");
    const today    = new Date(); today.setHours(0,0,0,0);
    const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
    let label;
    if (d.getTime() === today.getTime())         label = "Aujourd'hui";
    else if (d.getTime() === tomorrow.getTime()) label = "Demain";
    else label = d.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
    return { date: label, time: ride.departure_time?.slice(0, 5) ?? "—" };
  }
  return { date: "—", time: "—" };
}

function resolvePrice(ride) {
  const p = ride.price ?? ride.price_per_seat ?? ride.prix;
  return p != null ? `${p} MAD` : "—";
}

// ─── Icons ────────────────────────────────────────────────────────────────────
const IconPlus = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const IconClock = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#AAA" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
  </svg>
);
const IconCar = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#BBB" strokeWidth="2" strokeLinecap="round">
    <path d="M5 17h14M5 17a2 2 0 01-2-2V9a2 2 0 012-2h1l2-3h8l2 3h1a2 2 0 012 2v6a2 2 0 01-2 2M5 17a2 2 0 002 2h1a2 2 0 002-2M14 17a2 2 0 002 2h1a2 2 0 002-2" />
  </svg>
);
const IconSteering = ({ color = "#F97316" }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="1" fill={color} />
    <path d="M12 3a9 9 0 00-9 9h4.5M12 3a9 9 0 019 9h-4.5" />
  </svg>
);
const IconChevron = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2.5" strokeLinecap="round">
    <path d="M9 18l6-6-6-6" />
  </svg>
);
const IconWalk = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="5" r="1.5" />
    <path d="M13 9l2 7.5M11 9l-2 7.5M10 13h4M9 21l2-4M15 21l-2-4" />
  </svg>
);
const IconBell = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" />
  </svg>
);
const IconUser = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);

// ─── RideCard ─────────────────────────────────────────────────────────────────
function RideCard({ ride, isDriver, neighborhoods }) {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  const getNb = (id) => neighborhoods.find((n) => n.id === id)?.name || "—";
  const { date, time } = resolveDateTime(ride);
  const price = resolvePrice(ride);
  const pendingCount = ride.pending_requests_count ?? 0;
  const driverName = ride.driver_name || ride.driver?.full_name || "—";
  const initial = driverName[0]?.toUpperCase() ?? "?";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/ride/${ride.id}?mode=${isDriver ? "driver" : "rider"}`)}
      style={{
        background: "#fff", borderRadius: 18, padding: 16,
        border: "1px solid #EBEBEB", cursor: "pointer",
        transition: "transform 0.2s, box-shadow 0.2s",
        transform: hovered ? "translateY(-2px)" : "none",
        boxShadow: hovered ? "0 8px 24px rgba(0,0,0,0.07)" : "none",
      }}
    >
      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 40, height: 40, borderRadius: "50%",
            background: isDriver ? "#FFF0E5" : "#F0F0F0",
            color: isDriver ? "#F97316" : "#333",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 15, fontWeight: 700,
          }}>
            {initial}
          </div>
          <div>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#111" }}>{driverName}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
              <IconClock />
              <span style={{ fontSize: 12, color: "#999" }}>{date} · {time}</span>
            </div>
          </div>
        </div>
        {isDriver ? (
          pendingCount > 0 && (
            <span style={{ background: "#FFF0E5", color: "#E07010", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 20 }}>
              {pendingCount} demande{pendingCount > 1 ? "s" : ""}
            </span>
          )
        ) : (
          <span style={{ fontSize: 16, fontWeight: 700, color: "#111" }}>{price}</span>
        )}
      </div>

      {/* Route */}
      <div style={{ background: "#F7F7F7", borderRadius: 12, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#F97316" }} />
          <div style={{ width: 1.5, height: 16, background: "#DDD", margin: "2px 0" }} />
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#111" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: "#333" }}>{getNb(ride.departure_neighborhood_id)}</span>
          <span style={{ fontSize: 13, fontWeight: 500, color: "#333" }}>{getNb(ride.arrival_neighborhood_id)}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#AAA", fontSize: 12 }}>
          <IconCar />
          <span>{ride.available_seats ?? ride.total_seats ?? "—"} places</span>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function CarpoolDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isDriver, setIsDriver] = useState(true);
  const [rides, setRides] = useState([]);
  const [neighborhoods, setNeighborhoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pendingRequestsCount, setPendingRequestsCount] = useState(0);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [userName, setUserName] = useState("—");

  // Neighborhoods
  useEffect(() => {
    supabase.from("neighborhoods").select("*").then(({ data }) => setNeighborhoods(data || []));
  }, []);

  // User profile
  useEffect(() => {
    if (!user) return;
    supabase
      .from("users")
      .select("id, full_name")
      .eq("auth_user_id", user.id)
      .single()
      .then(({ data }) => {
        if (data) {
          setCurrentUserId(data.id);
          setUserName(data.full_name || "—");
        }
      });
  }, [user]);

  // Rides
  useEffect(() => {
    if (!currentUserId) return;
    setLoading(true);

    const fetchRides = async () => {
      if (isDriver) {
        // ── CONDUCTEUR : mes trajets créés (pending + confirmed) ──
        const { data: myRides } = await supabase
          .from("rides")
          .select("*")
          .eq("driver_id", currentUserId);

        const validRides = (myRides || []).filter(r =>
          !r.status || r.status === "pending" || r.status === "active" || r.status === "confirmed" || r.status === "open"
        );

        if (validRides.length > 0) {
          const rideIds = validRides.map(r => r.id);
          const { data: reqs } = await supabase
            .from("requests")
            .select("ride_id, status")
            .in("ride_id", rideIds)
            .eq("status", "pending");

          const countMap = {};
          (reqs || []).forEach(r => { countMap[r.ride_id] = (countMap[r.ride_id] || 0) + 1; });

          const enriched = validRides.map(r => ({
            ...r,
            pending_requests_count: countMap[r.id] || 0,
            driver_name: userName,
          }));
          setRides(enriched);
          setPendingRequestsCount(Object.values(countMap).reduce((a, b) => a + b, 0));
        } else {
          setRides([]);
          setPendingRequestsCount(0);
        }

      } else {
        // ── PASSAGER : rides où j'ai une demande en attente ──
        const { data: myRequests } = await supabase
          .from("requests")
          .select("ride_id")
          .eq("passenger_id", currentUserId)
          .eq("status", "pending");

        if (!myRequests || myRequests.length === 0) {
          setRides([]);
          setLoading(false);
          return;
        }

        const rideIds = myRequests.map(r => r.ride_id);
        const { data: ridesData } = await supabase
          .from("rides")
          .select("*")
          .in("id", rideIds);

        if (ridesData && ridesData.length > 0) {
          // Noms des conducteurs
          const driverIds = [...new Set(ridesData.map(r => r.driver_id).filter(Boolean))];
          const { data: driversData } = await supabase
            .from("users")
            .select("id, full_name")
            .in("id", driverIds);

          const driverMap = {};
          (driversData || []).forEach(d => { driverMap[d.id] = d.full_name; });

          const enriched = ridesData.map(r => ({
            ...r,
            driver_name: driverMap[r.driver_id] || "—",
          }));
          setRides(enriched);
        } else {
          setRides([]);
        }
      }
      setLoading(false);
    };

    fetchRides();
  }, [isDriver, currentUserId, userName]);

  const firstNameOnly = userName.split(" ")[0];

  return (
    <div style={{
      minHeight: "100vh", background: "#FAFAFA",
      fontFamily: "'DM Sans', 'Avenir', sans-serif",
      maxWidth: 430, margin: "0 auto", position: "relative", overflow: "hidden",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* HEADER */}
      <div style={{
        background: isDriver ? "linear-gradient(135deg,#F97316,#EA580C)" : "linear-gradient(135deg,#1a1a1a,#333)",
        boxShadow: isDriver ? "0 8px 24px rgba(249,115,22,0.28)" : "0 8px 24px rgba(0,0,0,0.18)",
        padding: "20px 20px", borderRadius: "0 0 10px 10px",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
            <div style={{ width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center"}}>
              <img src={logo} alt="logo" style={{ width: "450%", height: "450%", objectFit: "contain" }} />
            </div>
            <span style={{ fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: -0.5 }}>O'Ride</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ cursor: "pointer" }}><IconBell /></div>
            <div onClick={() => navigate("/profile")} style={{ cursor: "pointer" }}><IconUser /></div>
          </div>
        </div>
        <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,0.95)" }}>
          Bonjour, {firstNameOnly} 👋
        </p>
      </div>

      {/* PAGE HEADER */}
      <div style={{ padding: "20px 22px 0" }}>
        <p style={{ margin: 0, fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: 0.8, textTransform: "uppercase" }}>
          {isDriver ? "Mode Conducteur" : "Mode Passager"}
        </p>
        <h1 style={{ margin: "4px 0 0", fontSize: 28, fontWeight: 700, color: "#111", letterSpacing: -0.5 }}>
          Mes trajets
        </h1>
      </div>

      {/* BANNER */}
      <div
        onClick={() => isDriver ? navigate("/driver-requests") : navigate("/my-requests")}
        style={{
          margin: "18px 22px 0", padding: 16, borderRadius: 18,
          background: isDriver ? "linear-gradient(135deg,#F97316,#EA580C)" : "linear-gradient(135deg,#1a1a1a,#333)",
          boxShadow: isDriver ? "0 8px 24px rgba(249,115,22,0.28)" : "0 8px 24px rgba(0,0,0,0.18)",
          display: "flex", alignItems: "center", gap: 14, cursor: "pointer",
        }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {isDriver ? <IconSteering color="#fff" /> : <IconWalk />}
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#fff" }}>
            {isDriver ? "Demandes reçues" : "Mes demandes"}
          </p>
          <p style={{ margin: "2px 0 0", fontSize: 12, color: "rgba(255,255,255,0.8)" }}>
            {isDriver
              ? `${pendingRequestsCount} demande${pendingRequestsCount !== 1 ? "s" : ""} en attente`
              : `${rides.length} trajet${rides.length !== 1 ? "s" : ""} en attente`}
          </p>
        </div>
        <IconChevron />
      </div>

      {/* SECTION HEADER */}
      <div style={{ padding: "16px 22px 8px" }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: "#111" }}>À venir</span>
      </div>

      {/* RIDE CARDS */}
      <div style={{ padding: "0 22px", display: "flex", flexDirection: "column", gap: 12, paddingBottom: 120 }}>
        {loading ? (
          <p style={{ fontSize: 13, color: "#AAA", textAlign: "center", marginTop: 20 }}>Chargement...</p>
        ) : rides.length === 0 ? (
          <p style={{ fontSize: 13, color: "#AAA", textAlign: "center", marginTop: 20 }}>
            {isDriver ? "Aucun trajet créé." : "Aucune demande en attente."}
          </p>
        ) : (
          rides.map(ride => (
            <RideCard key={ride.id} ride={ride} isDriver={isDriver} neighborhoods={neighborhoods} />
          ))
        )}
      </div>

      {/* BOTTOM BAR */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 430, padding: "12px 22px 32px",
        background: "linear-gradient(to top, #FAFAFA 75%, transparent)",
        display: "flex", gap: 12, alignItems: "center", zIndex: 10,
      }}>
        <button
          onClick={() => isDriver ? navigate("/create-ride") : navigate("/search")}
          style={{
            flex: 1, padding: "17px 20px", borderRadius: 18, border: "none",
            background: isDriver ? "linear-gradient(135deg,#F97316,#EA580C)" : "#111",
            boxShadow: isDriver ? "0 6px 20px rgba(249,115,22,0.35)" : "0 6px 20px rgba(0,0,0,0.2)",
            color: "#fff", fontSize: 15, fontWeight: 700,
            fontFamily: "'DM Sans', sans-serif",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            cursor: "pointer",
          }}>
          <IconPlus />
          {isDriver ? "Créer un trajet" : "Trouver un trajet"}
        </button>
        <button
          onClick={() => setIsDriver(!isDriver)}
          style={{
            width: 58, height: 58, borderRadius: "50%", background: "#fff",
            border: isDriver ? "2.5px solid #F97316" : "2.5px solid #DDD",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
            position: "relative", flexShrink: 0,
          }}>
          {isDriver ? <IconSteering color="#F97316" /> : <IconCar />}
          <span style={{
            position: "absolute", bottom: -8,
            fontSize: 8, fontWeight: 700, letterSpacing: 0.5,
            textTransform: "uppercase", whiteSpace: "nowrap",
            color: isDriver ? "#F97316" : "#888",
          }}>
            {isDriver ? "DRIVER" : "RIDER"}
          </span>
        </button>
      </div>

      <style>{`* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; } button:active { transform: scale(0.97) !important; }`}</style>
    </div>
  );
}