import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../../config/supabase'
import { useAuth } from '../../auth/context/AuthContext'

// ─── Icons ────────────────────────────────────────────────────────────────────

const IconBack = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round">
    <path d="M15 18l-6-6 6-6" />
  </svg>
)

const IconClock = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#AAA" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
)

const IconCheck = ({ color }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
)

const IconX = ({ color }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M15 9l-6 6M9 9l6 6" />
  </svg>
)

const IconInfo = ({ color }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8v4M12 16h.01" />
  </svg>
)

const IconUser = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#AAA" strokeWidth="2" strokeLinecap="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

// ─── Status helpers ───────────────────────────────────────────────────────────

function getStatusBadge(status) {
  switch (status) {
    case 'pending':  return { bg: '#FFF8E1', color: '#B45309', label: ' En attente' }
    case 'accepted': return { bg: '#E8F5E9', color: '#2E7D32', label: ' Acceptée'   }
    case 'rejected':
    case 'refused':  return { bg: '#FFEBEE', color: '#C62828', label: ' Refusée'    }
    case 'cancelled':return { bg: '#F5F5F5', color: '#888',    label: ' Annulée'   }
    default:         return { bg: '#F5F5F5', color: '#888',    label: status          }
  }
}

function StatusBanner({ status }) {
  const banners = {
    pending:   { bg: '#FFFBEA', color: '#B45309', text: 'En attente de votre réponse',    Icon: () => <IconInfo  color="#B45309" /> },
    accepted:  { bg: '#E8F5E9', color: '#2E7D32', text: 'Vous avez accepté ce passager',  Icon: () => <IconCheck color="#2E7D32" /> },
    rejected:  { bg: '#FFEBEE', color: '#C62828', text: 'Vous avez refusé ce passager',   Icon: () => <IconX     color="#C62828" /> },
    refused:   { bg: '#FFEBEE', color: '#C62828', text: 'Vous avez refusé ce passager',   Icon: () => <IconX     color="#C62828" /> },
    cancelled: { bg: '#F5F5F5', color: '#888',    text: 'Le passager a annulé sa demande',Icon: () => <IconX     color="#888"    /> },
  }
  const { bg, color, text, Icon } = banners[status] || banners.pending
  return (
    <div style={{ background: bg, borderRadius: 10, padding: '8px 12px', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
      <Icon />
      <span style={{ fontSize: 12, color }}>{text}</span>
    </div>
  )
}

// ─── RequestCard ──────────────────────────────────────────────────────────────

function RequestCard({ req, ride, neighborhoods, onAccept, onReject }) {
  const { status } = req

  const from = neighborhoods.find(n => n.id === ride.departure_neighborhood_id)?.name
  const to   = neighborhoods.find(n => n.id === ride.arrival_neighborhood_id)?.name
  const dateObj = ride.departure_datetime ? new Date(ride.departure_datetime) : null

  const passengerName = req.passenger?.full_name || 'Passager inconnu'
  const passengerInitiale = passengerName[0]?.toUpperCase() || '?'

  const badge = getStatusBadge(status)
  const isInactive = status === 'rejected' || status === 'refused' || status === 'cancelled'

  return (
    <div style={{
      background: '#fff', borderRadius: 18, padding: 16,
      border: '1px solid #EBEBEB', marginBottom: 12,
      opacity: isInactive ? 0.75 : 1,
    }}>
      {/* Top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 44, height: 44, borderRadius: '50%',
            background: isInactive ? '#F0F0F0' : '#FFF0E5',
            color: isInactive ? '#888' : '#F97316',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, fontWeight: 700,
          }}>
            {passengerInitiale}
          </div>
          <div>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#111' }}>{passengerName}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
              <IconClock />
              <span style={{ fontSize: 12, color: '#999' }}>
                {dateObj ? dateObj.toLocaleDateString('fr-FR') : 'Date inconnue'} · {dateObj ? dateObj.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '--:--'}
              </span>
            </div>
          </div>
        </div>
        <span style={{ background: badge.bg, color: badge.color, fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 20 }}>
          {badge.label}
        </span>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: '#F2F2F2', margin: '12px 0' }} />

      {/* Route + price */}
      <div style={{ background: '#F7F7F7', borderRadius: 12, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: isInactive ? '#CCC' : '#F97316' }} />
          <div style={{ width: 1.5, height: 16, background: '#DDD', margin: '2px 0' }} />
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: isInactive ? '#CCC' : '#111' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
          <span style={{ fontSize: 12, color: isInactive ? '#999' : '#333' }}>{from || 'Non défini'}</span>
          <span style={{ fontSize: 12, color: isInactive ? '#999' : '#333' }}>{to   || 'Non défini'}</span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: isInactive ? '#AAA' : '#111' }}>
            {ride.price_per_seat ? `${ride.price_per_seat} MAD` : 'Prix inconnu'}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3, justifyContent: 'flex-end', marginTop: 2 }}>
            <IconUser />
            <span style={{ fontSize: 11, color: '#AAA' }}>{req.seats_requested || 1} place</span>
          </div>
        </div>
      </div>

      {/* Status banner */}
      <StatusBanner status={status} />

      {/* Actions */}
      {status === 'pending' && (
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={btnReject}  onClick={() => onReject(req.id)}> Refuser</button>
          <button style={btnAccept}  onClick={() => onAccept(req.id)}> Accepter</button>
        </div>
      )}
      {status === 'accepted' && (
        <button style={btnContact}> Contacter le passager</button>
      )}
    </div>
  )
}

// ─── Button styles ────────────────────────────────────────────────────────────

const btnAccept = {
  flex: 2,
  background: 'linear-gradient(135deg,#F97316,#EA580C)',
  color: '#fff', border: 'none', borderRadius: 12,
  padding: '10px 18px', fontSize: 13, fontWeight: 700,
  cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
}
const btnReject = {
  flex: 1,
  background: '#F5F5F5', color: '#555', border: 'none',
  borderRadius: 12, padding: '10px 18px', fontSize: 13, fontWeight: 600,
  cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
}
const btnContact = {
  width: '100%',
  background: '#F97316', color: '#ffffff', border: '1.5px solid #F97316',
  borderRadius: 12, padding: '10px 18px', fontSize: 13, fontWeight: 600,
  cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────

const TABS = [
  { key: 'pending',  label: 'En attente ' },
  { key: 'accepted', label: 'Acceptées '  },
  { key: 'rejected', label: 'Refusées '   },
]

// ─── Loading ──────────────────────────────────────────────────────────────────

function LoadingScreen() {
  return (
    <div style={{ minHeight: '100vh', background: '#FAFAFA', fontFamily: "'DM Sans', sans-serif", maxWidth: 430, margin: '0 auto' }}>
      <div style={{ background: 'linear-gradient(135deg,#F97316,#EA580C)', padding: '14px 20px 20px', borderRadius: '0 0 24px 24px' }}>
        <div style={{ height: 38, width: 120, background: 'rgba(255,255,255,0.3)', borderRadius: 10, marginBottom: 10 }} />
        <div style={{ height: 16, width: 160, background: 'rgba(255,255,255,0.3)', borderRadius: 8 }} />
      </div>
      <div style={{ padding: '40px 22px', textAlign: 'center', color: '#AAA', fontSize: 14 }}>
        Chargement des demandes...
      </div>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function DriverRequestsPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [requests, setRequests]         = useState([])
  const [rides, setRides]               = useState([])
  const [neighborhoods, setNeighborhoods] = useState([])
  const [loading, setLoading]           = useState(true)
  const [activeTab, setActiveTab]       = useState('pending')

  const REJECTED_STATUSES = ['rejected', 'refused']

  const filtered = activeTab === 'rejected'
    ? requests.filter(r => REJECTED_STATUSES.includes(r.status))
    : requests.filter(r => r.status === activeTab)

  const countByTab = (key) =>
    key === 'rejected'
      ? requests.filter(r => REJECTED_STATUSES.includes(r.status)).length
      : requests.filter(r => r.status === key).length

  const handleAccept = async (id) => {
    await supabase.from('requests').update({ status: 'accepted' }).eq('id', id)
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'accepted' } : r))
  }

  const handleReject = async (id) => {
    await supabase.from('requests').update({ status: 'rejected' }).eq('id', id)
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'rejected' } : r))
  }

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return
      setLoading(true)

      // 1. Get internal user id
      const { data: userData } = await supabase
        .from('users')
        .select('id')
        .eq('auth_user_id', user.id)
        .single()

      if (!userData) { setLoading(false); return }

      // 2. Get driver rides
      const { data: ridesData } = await supabase
        .from('rides')
        .select('*')
        .eq('driver_id', userData.id)

      const rideIds = ridesData?.map(r => r.id) || []

      // 3. Get requests with passenger info
      let requestsData = []
      if (rideIds.length > 0) {
        const { data } = await supabase
          .from('requests')
          .select('*, passenger:users!requests_passenger_id_fkey (id, full_name)')
          .in('ride_id', rideIds)

        requestsData = data || []
      }

      // 4. Reference data
      const { data: neighborhoodsData } = await supabase.from('neighborhoods').select('*')

      setRides(ridesData || [])
      setRequests(requestsData)
      setNeighborhoods(neighborhoodsData || [])
      setLoading(false)
    }

    fetchData()
  }, [user])

  if (loading) return <LoadingScreen />

  return (
    <div style={{
      minHeight: '100vh', background: '#FAFAFA',
      fontFamily: "'DM Sans', 'Avenir', sans-serif",
      maxWidth: 430, margin: '0 auto', position: 'relative',
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* PAGE TITLE */}
      <div style={{ padding: '20px 22px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div onClick={() => navigate(-1)} style={{ width: 36, height: 36, borderRadius: '50%', background: '#F5F5F5', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <IconBack />
        </div>
        <div>
          <p style={{ margin: 0, fontSize: 11, fontWeight: 600, color: '#999', letterSpacing: 0.8, textTransform: 'uppercase' }}>Mode Conducteur</p>
          <h1 style={{ margin: '2px 0 0', fontSize: 22, fontWeight: 700, color: '#111', letterSpacing: -0.5 }}>Demandes reçues</h1>
        </div>
      </div>

      {/* TABS */}
      <div style={{ display: 'flex', margin: '16px 22px 0', background: '#fff', borderRadius: 14, border: '1px solid #EBEBEB', overflow: 'hidden' }}>
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              flex: 1, padding: '10px 2px', border: 'none', background: 'none',
              fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600,
              color: activeTab === tab.key ? '#F97316' : '#999',
              borderBottom: activeTab === tab.key ? '2px solid #F97316' : '2px solid transparent',
              cursor: 'pointer', transition: 'all 0.2s',
            }}
          >
            {tab.label}
            {countByTab(tab.key) > 0 && (
              <span style={{
                marginLeft: 3,
                background: activeTab === tab.key ? '#FFF0E5' : '#F0F0F0',
                color: activeTab === tab.key ? '#F97316' : '#888',
                borderRadius: 10, padding: '1px 6px', fontSize: 10, fontWeight: 700,
              }}>
                {countByTab(tab.key)}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* CARDS */}
      <div style={{ padding: '14px 22px 120px' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px 0' }}>
            <p style={{ fontSize: 28, marginBottom: 8 }}>
              {{ pending: '⏳', accepted: '✅', rejected: '❌' }[activeTab]}
            </p>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#555' }}>Aucune demande ici</p>
            <p style={{ fontSize: 13, color: '#AAA', marginTop: 4 }}>
              {{ pending: 'Les nouvelles demandes apparaîtront ici', accepted: 'Vos demandes acceptées apparaîtront ici', rejected: 'Vos demandes refusées apparaîtront ici' }[activeTab]}
            </p>
          </div>
        ) : (
          filtered.map((req) => {
            const ride = rides.find(r => r.id === req.ride_id)
            if (!ride) return null
            return (
              <RequestCard
                key={req.id}
                req={req}
                ride={ride}
                neighborhoods={neighborhoods}
                onAccept={handleAccept}
                onReject={handleReject}
              />
            )
          })
        )}
      </div>

      <style>{`* { box-sizing: border-box; } button:active { transform: scale(0.97) !important; }`}</style>
    </div>
  )
}