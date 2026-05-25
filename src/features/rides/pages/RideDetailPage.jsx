import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../../../config/supabase";
import { useAuth } from "../../auth/context/AuthContext";

// ─── Helper : résout date + heure peu importe la structure DB ─────────────────
function resolveDateTime(ride) {
  if (ride.departure_datetime) {
    const d = new Date(ride.departure_datetime);
    return {
      dateLabel: d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }),
      timeLabel: d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
    };
  }
  if (ride.date) {
    const d = new Date(ride.date + "T00:00:00");
    const today    = new Date(); today.setHours(0,0,0,0);
    const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
    let label;
    if (d.getTime() === today.getTime())         label = "Aujourd'hui";
    else if (d.getTime() === tomorrow.getTime()) label = "Demain";
    else label = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    return { dateLabel: label, timeLabel: ride.departure_time?.slice(0, 5) ?? "—" };
  }
  return { dateLabel: "—", timeLabel: "—" };
}

function resolvePrice(ride) {
  const p = ride.price ?? ride.price_per_seat ?? ride.prix;
  return p != null ? `${p} MAD` : "—";
}

// ─── Icons ────────────────────────────────────────────────────────────────────
const IconBack = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round">
    <path d="M15 18l-6-6 6-6" />
  </svg>
);
const IconCar = ({ color = "#F97316" }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h1l2-3h8l2 3h1a2 2 0 012 2v6a2 2 0 01-2 2h-2M5 17a2 2 0 002 2h1a2 2 0 002-2M14 17a2 2 0 002 2h1a2 2 0 002-2" />
  </svg>
);
const IconPhone = ({ color = "#F97316" }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
  </svg>
);
const IconUsers = ({ color = "#F97316" }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
  </svg>
);
const IconSteering = ({ color = "#F97316" }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="1" fill={color} />
    <path d="M12 3a9 9 0 00-9 9h4.5M12 3a9 9 0 019 9h-4.5" />
  </svg>
);
const IconCheck = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const IconX = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);
const IconStar = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="#F97316" stroke="none">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

// ─── RequestCard (mode conducteur) ────────────────────────────────────────────
function RequestCard({ req, accent, accentLight, onAccept, onReject }) {
  const [loading, setLoading] = useState(false);
  const name = req.passenger?.full_name || "Passager";
  const statusCfg = {
    accepted: { bg: "#ECFDF5", color: "#065F46", label: "Accepté" },
    rejected: { bg: "#FEF2F2", color: "#991B1B", label: "Refusé"  },
    refused:  { bg: "#FEF2F2", color: "#991B1B", label: "Refusé"  },
    pending:  { bg: "#FFF8E5", color: "#B45309", label: "En attente" },
  }[req.status] || { bg: "#F5F5F5", color: "#666", label: req.status };

  return (
    <div style={{ background: "#FAFAFA", borderRadius: 12, padding: "12px 14px", border: "0.5px solid #EBEBEB", marginBottom: 8 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 38, height: 38, borderRadius: "50%", background: accentLight, color: accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, flexShrink: 0 }}>
          {name[0]?.toUpperCase()}
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "#111" }}>{name}</p>
          <div style={{ display: "inline-flex", marginTop: 3, background: statusCfg.bg, borderRadius: 8, padding: "2px 8px" }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: statusCfg.color }}>{statusCfg.label}</span>
          </div>
        </div>
        {req.status === "pending" && (
          <div style={{ display: "flex", gap: 6 }}>
            <button disabled={loading} onClick={async () => { setLoading(true); await onAccept(req.id); setLoading(false); }}
              style={{ width: 34, height: 34, borderRadius: 10, border: "none", background: "linear-gradient(135deg,#F97316,#EA580C)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <IconCheck />
            </button>
            <button disabled={loading} onClick={async () => { setLoading(true); await onReject(req.id); setLoading(false); }}
              style={{ width: 34, height: 34, borderRadius: 10, border: "1.5px solid #EEE", background: "#fff", color: "#999", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <IconX />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SectionCard ──────────────────────────────────────────────────────────────
function SectionCard({ label, accent, children }) {
  return (
    <div style={{ background: "#fff", borderRadius: 16, border: "0.5px solid #EBEBEB", overflow: "hidden" }}>
      <div style={{ padding: "12px 16px 8px", borderBottom: "0.5px solid #F0F0F0" }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: accent, textTransform: "uppercase", letterSpacing: 0.8 }}>{label}</span>
      </div>
      <div style={{ padding: "14px 16px" }}>{children}</div>
    </div>
  );
}

function MetaBox({ label, value, sub, orange }) {
  return (
    <div style={{ background: "#F9F9F9", borderRadius: 12, padding: "10px 12px" }}>
      <p style={{ margin: "0 0 4px", fontSize: 10, fontWeight: 500, color: "#AAA", textTransform: "uppercase", letterSpacing: 0.4 }}>{label}</p>
      <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: orange ? "#F97316" : "#111" }}>{value}</p>
      <p style={{ margin: "2px 0 0", fontSize: 11, color: "#AAA" }}>{sub}</p>
    </div>
  );
}

const labelStyle = { margin: 0, fontSize: 10, fontWeight: 500, color: "#AAA", textTransform: "uppercase", letterSpacing: 0.5 };
const valueStyle = { margin: "2px 0 0", fontSize: 14, fontWeight: 600, color: "#111" };

const btnSecondary = { flex: 1, padding: 15, borderRadius: 14, border: "1.5px solid #EEE", background: "#fff", color: "#888", fontSize: 14, fontWeight: 700, fontFamily: "'DM Sans',sans-serif", cursor: "pointer" };
const btnPrimary   = { flex: 2, padding: 15, borderRadius: 14, border: "none", color: "#fff", fontSize: 14, fontWeight: 700, fontFamily: "'DM Sans',sans-serif", cursor: "pointer" };

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function RideDetailPage() {
  const { rideId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const mode     = searchParams.get("mode") || "rider";
  const isDriver = mode === "driver";

  const [ride,          setRide]          = useState(null);
  const [driver,        setDriver]        = useState(null);
  const [requests,      setRequests]      = useState([]);
  const [myRequest,     setMyRequest]     = useState(null);
  const [neighborhoods, setNeighborhoods] = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [requesting,    setRequesting]    = useState(false);
  const [cancelling,    setCancelling]    = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);

      const { data: nbData } = await supabase.from("neighborhoods").select("*");
      setNeighborhoods(nbData || []);

      const { data: rideData } = await supabase.from("rides").select("*").eq("id", rideId).single();
      if (!rideData) { setLoading(false); return; }
      setRide(rideData);

      const { data: driverData } = await supabase.from("users").select("*").eq("id", rideData.driver_id).single();
      setDriver(driverData);

      if (user) {
        const { data: userData } = await supabase.from("users").select("id").eq("auth_user_id", user.id).single();
        if (userData) {
          setCurrentUserId(userData.id);
          if (isDriver) {
            const { data: reqData } = await supabase
              .from("requests")
              .select("*, passenger:users!requests_passenger_id_fkey(id, full_name, phone)")
              .eq("ride_id", rideId);
            setRequests(reqData || []);
          } else {
            const { data: myReq } = await supabase
              .from("requests").select("*")
              .eq("ride_id", rideId).eq("passenger_id", userData.id).maybeSingle();
            setMyRequest(myReq || null);
          }
        }
      }
      setLoading(false);
    };
    load();
  }, [rideId, isDriver, user]);

  const getNb = (id) => neighborhoods.find(n => n.id === id)?.name || "—";

  const handleCancelRide = async () => {
    if (!window.confirm("Annuler ce trajet ?")) return;
    setCancelling(true);
    await supabase.from("rides").update({ status: "cancelled" }).eq("id", rideId);
    navigate(-1);
  };
  const handleAccept = async (reqId) => {
    await supabase.from("requests").update({ status: "accepted" }).eq("id", reqId);
    setRequests(prev => prev.map(r => r.id === reqId ? { ...r, status: "accepted" } : r));
    if (ride) {
      const seats = Math.max(0, (ride.available_seats ?? 1) - 1);
      await supabase.from("rides").update({ available_seats: seats }).eq("id", rideId);
      setRide(prev => ({ ...prev, available_seats: seats }));
    }
  };
  const handleReject = async (reqId) => {
    await supabase.from("requests").update({ status: "rejected" }).eq("id", reqId);
    setRequests(prev => prev.map(r => r.id === reqId ? { ...r, status: "rejected" } : r));
  };
  const handleRequest = async () => {
    if (!currentUserId) return;
    setRequesting(true);
    const { data: newReq } = await supabase
      .from("requests")
      .insert({ ride_id: parseInt(rideId), passenger_id: currentUserId, status: "pending" })
      .select().single();
    setMyRequest(newReq);
    setRequesting(false);
  };
  const handleCancelRequest = async () => {
    if (!myRequest) return;
    setCancelling(true);
    await supabase.from("requests").delete().eq("id", myRequest.id);
    setMyRequest(null);
    setCancelling(false);
  };

  if (loading) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", fontFamily: "'DM Sans',sans-serif" }}>
      <p style={{ color: "#999", fontSize: 14 }}>Chargement...</p>
    </div>
  );
  if (!ride) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", fontFamily: "'DM Sans',sans-serif" }}>
      <p style={{ color: "#999", fontSize: 14 }}>Trajet introuvable.</p>
    </div>
  );

  const accent      = isDriver ? "#F97316" : "#111";
  const accentLight = isDriver ? "#FFF0E5" : "#F0F0F0";
  const gradient    = isDriver ? "linear-gradient(135deg,#F97316,#EA580C)" : "linear-gradient(135deg,#1a1a1a,#333)";

  const pending  = requests.filter(r => r.status === "pending").length;
  const accepted = requests.filter(r => r.status === "accepted").length;
  const rejected = requests.filter(r => r.status === "rejected" || r.status === "refused").length;

  const reqStatus = myRequest?.status;
  const scCfg = {
    accepted: { bg: "#ECFDF5", border: "#A7F3D0", text: "#065F46" },
    rejected: { bg: "#FEF2F2", border: "#FECACA", text: "#991B1B" },
    refused:  { bg: "#FEF2F2", border: "#FECACA", text: "#991B1B" },
    pending:  { bg: "#FFF8E5", border: "#FDE68A", text: "#B45309" },
  };
  const sc = scCfg[reqStatus] || scCfg.pending;

  const { dateLabel, timeLabel } = resolveDateTime(ride);
  const price = resolvePrice(ride);

  return (
    <div style={{ minHeight: "100vh", background: '#FAFAFA', fontFamily: "'DM Sans','Avenir',sans-serif", maxWidth: 430, margin: "0 auto", position: "relative" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* ── Header style MyRequestsPage ── */}
      <div style={{ padding: "20px 22px 16px", display: "flex", alignItems: "center", gap: 12, background:'#FAFAFA', borderBottom: "0.5px solid #F0F0F0" }}>
        <div
          onClick={() => navigate(-1)}
          style={{ width: 36, height: 36, borderRadius: "50%", background: "#F5F5F5", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
          <IconBack />
        </div>
        <div>
          <p style={{ margin: 0, fontSize: 11, fontWeight: 600, color: '#999', letterSpacing: 0.8, textTransform: "uppercase" }}>
            {isDriver ? "Mode Conducteur" : "Mode Passager"}
          </p>
          <h1 style={{ margin: "2px 0 0", fontSize: 22, fontWeight: 700, color: "#111", letterSpacing: -0.5 }}>
            Détails du trajet
          </h1>
        </div>
       
      </div>

      {/* ── Content ── */}
      <div style={{ padding: "16px 16px 140px", display: "flex", flexDirection: "column", gap: 12 }}>

        {/* Conducteur */}
        <SectionCard label="Conducteur" accent={accent} >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: accentLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700, color: accent, flexShrink: 0 }}>
              {driver?.full_name?.[0]?.toUpperCase() ?? "?"}
            </div>
            <div>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#111" }}>{driver?.full_name ?? "—"}</p>
              <p style={{ margin: "2px 0 0", fontSize: 12, color: "#AAA" }}>
                {driver?.created_at
                  ? `Membre depuis ${new Date(driver.created_at).toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}`
                  : "Conducteur vérifié"}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 2, marginTop: 4 }}>
                {[1,2,3,4,5].map(i => <IconStar key={i} />)}
                <span style={{ fontSize: 12, fontWeight: 600, color: "#F97316", marginLeft: 3 }}>{driver?.rating ?? "5.0"}</span>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* Itinéraire */}
        <SectionCard label="Itinéraire" accent={accent}>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 4 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: accent }} />
              <div style={{ flex: 1, width: 2, background: "#E5E5E5", margin: "3px 0", minHeight: 30 }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#111" }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: 8 }}>
                <p style={labelStyle}>Départ</p>
                <p style={valueStyle}>{getNb(ride.departure_neighborhood_id)}</p>
              </div>
              {ride.pickup_points?.length > 0 && (
                <div style={{ background: "#F9F9F9", borderRadius: 10, padding: "10px 12px", margin: "6px 0" }}>
                  <p style={{ ...labelStyle, marginBottom: 6 }}>Points de ramassage</p>
                  {ride.pickup_points.map((pt, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, padding: "3px 0", fontSize: 12, color: "#666" }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#CCC", display: "inline-block" }} />
                      {pt}
                    </div>
                  ))}
                </div>
              )}
              <div style={{ marginTop: 8 }}>
                <p style={labelStyle}>Destination</p>
                <p style={valueStyle}>{getNb(ride.arrival_neighborhood_id)}</p>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* Date / Heure / Places / Prix */}
        <div style={{ background: "#fff", borderRadius: 16, border: "0.5px solid #EBEBEB" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, padding: "14px 16px" }}>
            <MetaBox label="Date"          value={dateLabel}                                         sub="Prochain départ" />
            <MetaBox label="Heure"         value={timeLabel}                                         sub="Départ estimé" />
            <MetaBox label="Places dispo"  value={<span style={{ display:"flex", justifyContent: "center",  alignItems:"center", gap:4 }}><IconUsers color={accent}/>{ride.available_seats ?? "—"}</span>} sub={`sur ${ride.total_seats ?? ride.available_seats ?? "—"} total`} />
            <MetaBox label="Prix"          value={price}                                             sub="par personne"  />
          </div>
        </div>

        {/* Véhicule */}
        {(ride.vehicle_model || ride.vehicle_plate) && (
          <SectionCard label="Véhicule" accent={accent}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: accentLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IconCar color={accent} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#111" }}>{ride.vehicle_model ?? "—"}</p>
                <p style={{ margin: "2px 0 0", fontSize: 12, color: "#AAA" }}>{ride.vehicle_plate ?? "—"}</p>
                {ride.vehicle_color && (
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 4, marginTop: 4, fontSize: 11, color: "#999" }}>
                    <span style={{ width: 10, height: 10, borderRadius: "50%", background: ride.vehicle_color_hex ?? "#C0392B", display: "inline-block" }} />
                    {ride.vehicle_color}
                  </div>
                )}
              </div>
              {ride.vehicle_year && (
                <div style={{ background: "#F9F9F9", borderRadius: 10, padding: "6px 10px", fontSize: 12, color: "#999", fontWeight: 600 }}>
                  {ride.vehicle_year}
                </div>
              )}
            </div>
          </SectionCard>
        )}

        {/* Préférences */}
        {ride.preferences?.length > 0 && (
          <SectionCard label="Préférences" accent={accent}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {ride.preferences.map(p => (
                <div key={p} style={{ background: "#F9F9F9", borderRadius: 10, padding: "8px 12px", fontSize: 12, color: "#666", fontWeight: 500 }}>{p}</div>
              ))}
            </div>
          </SectionCard>
        )}

        {/* DRIVER : demandes */}
        {isDriver && (
          <SectionCard label="Demandes reçues" accent={accent}>
            <div style={{ display: "flex", justifyContent: "center", gap: 6, flexWrap: "wrap", marginBottom: requests.length > 0 ? 14 : 0 }}>
              <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 20, background: "#FFF8E5", color: "#B45309" }}>{pending} en attente</span>
              <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 20, background: "#ECFDF5", color: "#065F46" }}>{accepted} acceptée{accepted > 1 ? "s" : ""}</span>
              <span style={{ fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 20, background: "#FEF2F2", color: "#991B1B" }}>{rejected} refusée{rejected > 1 ? "s" : ""}</span>
            </div>
            {requests.length === 0
              ? <p style={{ margin: 0, fontSize: 13, color: "#AAA", textAlign: "center" }}>Aucune demande pour ce trajet.</p>
              : requests.map(req => (
                  <RequestCard key={req.id} req={req} accent={accent} accentLight={accentLight} onAccept={handleAccept} onReject={handleReject} />
                ))
            }
          </SectionCard>
        )}

        {/* RIDER : statut demande */}
        {!isDriver && myRequest && (
          <div style={{ background: sc.bg, borderRadius: 16, padding: "14px 16px", border: `0.5px solid ${sc.border}` }}>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: sc.text, textTransform: "uppercase", letterSpacing: 0.5 }}>
              {reqStatus === "accepted" ? "Demande acceptée ✓" : reqStatus === "rejected" || reqStatus === "refused" ? "Demande refusée" : "En attente de réponse"}
            </p>
            <p style={{ margin: "4px 0 0", fontSize: 12, color: sc.text }}>
              {reqStatus === "accepted" ? "Le conducteur a accepté votre demande. Bonne route !"
               : reqStatus === "rejected" || reqStatus === "refused" ? "Le conducteur a refusé votre demande."
               : "Le conducteur n'a pas encore répondu."}
            </p>
          </div>
        )}
      </div>

      {/* ── Bottom Bar ── */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, padding: "12px 16px 32px", background: "linear-gradient(to top,#F5F5F5 75%,transparent)", display: "flex", gap: 10, zIndex: 10 }}>
        {isDriver ? (
          <>
            <button onClick={handleCancelRide} disabled={cancelling} style={btnSecondary}>{cancelling ? "Annulation..." : "Annuler le trajet"}</button>
            <button onClick={() => navigate(`/driver-requests?rideId=${rideId}`)} style={{ ...btnPrimary, background: gradient }}>Gérer les demandes</button>
          </>
        ) : myRequest ? (
          <>
            <button onClick={() => navigate(-1)} style={btnSecondary}>Retour</button>
            {reqStatus === "pending" && (
              <button onClick={handleCancelRequest} disabled={cancelling} style={{ ...btnPrimary, background: "linear-gradient(135deg,#1a1a1a,#333)" }}>
                {cancelling ? "Annulation..." : "Annuler ma demande"}
              </button>
            )}
          </>
        ) : (
          <>
            <button onClick={() => navigate(-1)} style={btnSecondary}>Retour</button>
            <button onClick={handleRequest} disabled={requesting} style={{ ...btnPrimary, background: "linear-gradient(135deg,#1a1a1a,#333)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              {requesting ? "Envoi..." : <><IconCheck /> Demander une place</>}
            </button>
          </>
        )}
      </div>

      <style>{`* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; } button:active { transform: scale(0.97) !important; }`}</style>
    </div>
  );
}