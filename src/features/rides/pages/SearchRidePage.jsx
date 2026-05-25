import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../../../config/supabase'
import { useAuth } from '../../auth/context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { requestRide } from '../../booking/services/bookingService'
import '../../../shared/components/styles/SuccessMessage.css'
import '../../../shared/components/styles/ErrorMessage.css'

// ─── Toast Components ─────────────────────────────────────────────────────────

function SuccessToast({ title, message, onClose }) {
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setHiding(true)
      setTimeout(onClose, 300)
    }, 3500)
    return () => clearTimeout(timer)
  }, [onClose])

  const handleClose = () => {
    setHiding(true)
    setTimeout(onClose, 300)
  }

  return (
    <div className="success-toast-wrapper">
      <div className={`success-toast${hiding ? ' hiding' : ''}`}>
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
  )
}

function ErrorToast({ title, message, onClose }) {
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setHiding(true)
      setTimeout(onClose, 300)
    }, 4000)
    return () => clearTimeout(timer)
  }, [onClose])

  const handleClose = () => {
    setHiding(true)
    setTimeout(onClose, 300)
  }

  return (
    <div className="error-toast-wrapper">
      <div className={`error-toast shaking${hiding ? ' hiding' : ''}`}>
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
  )
}

// ─── Icons ────────────────────────────────────────────────────────────────────

const IconBell = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" />
  </svg>
)

const IconUser = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const IconBack = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round">
    <path d="M15 18l-6-6 6-6" />
  </svg>
)

const IconChevronDown = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2.5" strokeLinecap="round">
    <path d="M6 9l6 6 6-6" />
  </svg>
)

const IconSearch = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
)

// ─── SectionCard ──────────────────────────────────────────────────────────────

function SectionCard({ icon, iconBg, title, badge, children }) {
  return (
    <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #EBEBEB', overflow: 'hidden' }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid #F5F5F5', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {icon}
        </div>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#111' }}>{title}</span>
        {badge && <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 600, color: '#AAA' }}>{badge}</span>}
      </div>
      {children}
    </div>
  )
}

// ─── SelectField ──────────────────────────────────────────────────────────────

function SelectField({ label, name, value, onChange, options, placeholder, disabled, isLast }) {
  return (
    <div style={{ padding: '14px 16px', borderBottom: isLast ? 'none' : '1px solid #F5F5F5' }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: '#999', letterSpacing: 0.5, textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <select
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          style={{
            width: '100%', padding: '12px 36px 12px 14px',
            borderRadius: 12, border: '1.5px solid #EBEBEB',
            background: disabled ? '#F5F5F5' : '#FAFAFA',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14, fontWeight: 500,
            color: value ? '#111' : '#BBB',
            cursor: disabled ? 'not-allowed' : 'pointer',
            appearance: 'none', WebkitAppearance: 'none', outline: 'none',
            opacity: disabled ? 0.6 : 1,
          }}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.id} value={o.id}>{o.name}</option>
          ))}
        </select>
        <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
          <IconChevronDown />
        </div>
      </div>
    </div>
  )
}

// ─── Stars ────────────────────────────────────────────────────────────────────

function Stars({ count, note }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 2, marginTop: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} style={{ color: i <= count ? '#F97316' : '#DDD', fontSize: 12 }}>★</span>
      ))}
      <span style={{ fontSize: 11, color: '#888', marginLeft: 2 }}>{note}</span>
    </div>
  )
}

// ─── RideResultCard ───────────────────────────────────────────────────────────

function RideResultCard({ ride, cities, neighborhoods, onRequest }) {
  const [hovered, setHovered] = useState(false)
  const [loading, setLoading] = useState(false)

  const depCity = cities.find(c => c.id === ride.departure_city_id)?.name || '—'
  const arrCity = cities.find(c => c.id === ride.arrival_city_id)?.name || '—'
  const depNeigh = neighborhoods.find(n => n.id === ride.departure_neighborhood_id)?.name
  const arrNeigh = neighborhoods.find(n => n.id === ride.arrival_neighborhood_id)?.name

  const depLabel = depNeigh ? `${depNeigh}, ${depCity}` : depCity
  const arrLabel = arrNeigh ? `${arrNeigh}, ${arrCity}` : arrCity

  const time = ride.departure_datetime
    ? new Date(ride.departure_datetime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    : '—'

  const date = ride.departure_datetime
    ? new Date(ride.departure_datetime).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })
    : '—'

  const initiale = ride.driver_name?.[0] || 'D'
  const avatarColors = ['#FFF0E5/#F97316', '#E8F0FE/#1A73E8', '#F0FFF4/#22863A', '#F5F0FF/#7C3AED']
  const [avatarBg, avatarColor] = (avatarColors[ride.id % avatarColors.length] || avatarColors[0]).split('/')

  const handleRequest = async () => {
    setLoading(true)
    await onRequest(ride.id)
    setLoading(false)
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff', borderRadius: 18, padding: 16,
        border: '1px solid #EBEBEB', marginBottom: 12,
        transition: 'transform 0.2s, box-shadow 0.2s',
        transform: hovered ? 'translateY(-2px)' : 'none',
        boxShadow: hovered ? '0 8px 24px rgba(0,0,0,0.07)' : 'none',
      }}
    >
      {/* Top */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: avatarBg, color: avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700 }}>
            {initiale}
          </div>
          <div>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#111' }}>{ride.driver_name || 'Conducteur'}</p>
            <Stars count={ride.rating || 5} note={ride.rating || '5.0'} />
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div>
            <span style={{ fontSize: 20, fontWeight: 800, color: '#111' }}>{ride.price_per_seat}</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#888' }}> MAD</span>
          </div>
          <p style={{ margin: '2px 0 0', fontSize: 11, color: '#AAA' }}>/ place</p>
        </div>
      </div>

      {/* Route */}
      <div style={{ background: '#F7F7F7', borderRadius: 12, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#F97316' }} />
          <div style={{ width: 1.5, height: 16, background: '#DDD', margin: '2px 0' }} />
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#111' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
          <span style={{ fontSize: 12, color: '#333' }}>{depLabel}</span>
          <span style={{ fontSize: 12, color: '#333' }}>{arrLabel}</span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#111' }}>{time}</p>
          <p style={{ margin: '2px 0 0', fontSize: 11, color: '#AAA' }}>{date}</p>
        </div>
      </div>

      {/* Infos */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ background: '#E8F5E9', color: '#2E7D32', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 20 }}>
          {ride.available_seats} place{ride.available_seats > 1 ? 's' : ''} dispo
        </span>
      </div>

      {/* CTA */}
      <button
        onClick={handleRequest}
        disabled={loading}
        style={{
          width: '100%', padding: '13px', borderRadius: 14, border: 'none',
          background: loading ? '#DDD' : 'linear-gradient(135deg,#F97316,#EA580C)',
          color: '#fff', fontSize: 14, fontWeight: 700,
          fontFamily: "'DM Sans', sans-serif", cursor: loading ? 'not-allowed' : 'pointer',
        }}
      >
        {loading ? 'Envoi en cours...' : 'Demander à rejoindre'}
      </button>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function SearchRidePage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [rides, setRides] = useState([])
  const [cities, setCities] = useState([])
  const [neighborhoods, setNeighborhoods] = useState([])
  const [depNeighborhoods, setDepNeighborhoods] = useState([])
  const [arrNeighborhoods, setArrNeighborhoods] = useState([])
  const [searched, setSearched] = useState(false)
  const [loading, setLoading] = useState(false)

  // ─── Toast state ───────────────────────────────────────────────────────────
  const [successToast, setSuccessToast] = useState(null) // { title, message }
  const [errorToast, setErrorToast]     = useState(null) // { title, message }

  const showSuccess = useCallback((title, message) => {
    setSuccessToast({ title, message })
  }, [])

  const showError = useCallback((title, message) => {
    setErrorToast({ title, message })
  }, [])

  const [form, setForm] = useState({
    departure_city_id: '',
    departure_neighborhood_id: '',
    arrival_city_id: '',
    arrival_neighborhood_id: '',
    departure_datetime: '',
  })

  useEffect(() => {
    const fetchData = async () => {
      const { data: citiesData } = await supabase.from('cities').select('*')
      const { data: neighData } = await supabase.from('neighborhoods').select('*')
      setCities(citiesData || [])
      setNeighborhoods(neighData || [])
    }
    fetchData()
  }, [])

  const fetchNeighborhoods = (cityId, type) => {
    const id = Number(cityId)
    if (!id) {
      if (type === 'departure') setDepNeighborhoods([])
      else setArrNeighborhoods([])
      return
    }
    const filtered = neighborhoods.filter(n => n.city_id === id)
    if (type === 'departure') {
      setDepNeighborhoods(filtered)
      setForm(prev => ({ ...prev, departure_neighborhood_id: '' }))
    } else {
      setArrNeighborhoods(filtered)
      setForm(prev => ({ ...prev, arrival_neighborhood_id: '' }))
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSearch = async () => {
    setLoading(true)
    setSearched(false)

    let query = supabase
      .from('rides')
      .select('*')
      .eq('status', 'active')
      .gt('available_seats', 0)

    if (form.departure_city_id) query = query.eq('departure_city_id', form.departure_city_id)
    if (form.arrival_city_id) query = query.eq('arrival_city_id', form.arrival_city_id)
    if (form.departure_neighborhood_id) query = query.eq('departure_neighborhood_id', form.departure_neighborhood_id)
    if (form.arrival_neighborhood_id) query = query.eq('arrival_neighborhood_id', form.arrival_neighborhood_id)

    if (form.departure_datetime) {
      const selected = new Date(form.departure_datetime)
      const start = new Date(selected); start.setHours(start.getHours() - 2)
      const end = new Date(selected); end.setHours(end.getHours() + 2)
      query = query.gte('departure_datetime', start.toISOString()).lte('departure_datetime', end.toISOString())
    }

    const { data, error } = await query.order('departure_datetime', { ascending: true })

    if (error) {
      console.error(error)
      showError('Erreur de recherche', 'Impossible de récupérer les trajets. Veuillez réessayer.')
    } else {
      setRides(data || [])
    }

    setSearched(true)
    setLoading(false)
  }

  const handleRequest = async (rideId) => {
    try {
      const { data: userData, error } = await supabase
        .from('users')
        .select('id')
        .eq('auth_user_id', user.id)
        .single()

      if (error || !userData) {
        showError('Utilisateur introuvable', "Impossible de récupérer votre profil.")
        return
      }

      await requestRide(rideId, userData.id)
      showSuccess('Demande envoyée !', 'Le conducteur a été notifié de votre demande.')
    } catch (err) {
      console.error(err)
      showError('Erreur', "La demande n'a pas pu être envoyée. Veuillez réessayer.")
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAFA', fontFamily: "'DM Sans', 'Avenir', sans-serif", maxWidth: 430, margin: '0 auto', position: 'relative' }}>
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
      <div style={{ padding: '20px 22px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div onClick={() => navigate(-1)} style={{ width: 36, height: 36, borderRadius: '50%', background: '#F5F5F5', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <IconBack />
        </div>
        <div>
          <p style={{ margin: 0, fontSize: 11, fontWeight: 600, color: '#999', letterSpacing: 0.8, textTransform: 'uppercase' }}>Mode Passager</p>
          <h1 style={{ margin: '2px 0 0', fontSize: 22, fontWeight: 700, color: '#111', letterSpacing: -0.5 }}>Trouver un trajet</h1>
        </div>
      </div>

      {/* FORM */}
      <div style={{ padding: '20px 22px 0', display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* Départ */}
        <SectionCard
          iconBg="#FFF0E5" title="Point de départ"
          icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3"/></svg>}
        >
          <SelectField label="Ville de départ" name="departure_city_id" value={form.departure_city_id}
            onChange={(e) => { handleChange(e); fetchNeighborhoods(e.target.value, 'departure') }}
            options={cities} placeholder="Sélectionner une ville" isLast={false} />
          <SelectField label="Quartier de départ" name="departure_neighborhood_id" value={form.departure_neighborhood_id}
            onChange={handleChange} options={depNeighborhoods} placeholder="Sélectionner un quartier"
            disabled={!form.departure_city_id} isLast={true} />
        </SectionCard>

        {/* Arrivée */}
        <SectionCard
          iconBg="#111" title="Point d'arrivée"
          icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>}
        >
          <SelectField label="Ville d'arrivée" name="arrival_city_id" value={form.arrival_city_id}
            onChange={(e) => { handleChange(e); fetchNeighborhoods(e.target.value, 'arrival') }}
            options={cities} placeholder="Sélectionner une ville" isLast={false} />
          <SelectField label="Quartier d'arrivée" name="arrival_neighborhood_id" value={form.arrival_neighborhood_id}
            onChange={handleChange} options={arrNeighborhoods} placeholder="Sélectionner un quartier"
            disabled={!form.arrival_city_id} isLast={true} />
        </SectionCard>

        {/* Date */}
        <SectionCard
          iconBg="#E8F0FE" title="Date et heure"
          icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1A73E8" strokeWidth="2.5" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>}
        >
          <div style={{ padding: '14px 16px' }}>
            <label style={{ fontSize: 11, fontWeight: 600, color: '#999', letterSpacing: 0.5, textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Départ souhaité</label>
            <input
              type="datetime-local"
              name="departure_datetime"
              value={form.departure_datetime}
              onChange={handleChange}
              style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1.5px solid #EBEBEB', background: '#FAFAFA', fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, color: '#111', outline: 'none' }}
            />
            <p style={{ margin: '6px 0 0', fontSize: 12, color: '#AAA' }}>Trajets dans une fenêtre de ±2h autour de l'heure choisie</p>
          </div>
        </SectionCard>

        {/* Bouton rechercher */}
        <button
          onClick={handleSearch}
          disabled={loading}
          style={{
            width: '100%', padding: '17px', borderRadius: 18, border: 'none',
            background: loading ? '#DDD' : 'linear-gradient(135deg, #1a1a1a, #333)',
            boxShadow: loading ? 'none' : '0 8px 24px rgba(0,0,0,0.18)',
            color: '#fff', fontSize: 15, fontWeight: 700,
            fontFamily: "'DM Sans', sans-serif", cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            marginBottom: 4,
          }}
        >
          <IconSearch />
          {loading ? 'Recherche en cours...' : 'Rechercher'}
        </button>

      </div>

      {/* RÉSULTATS */}
      {searched && (
        <div style={{ padding: '20px 22px 120px' }}>
          {rides.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <p style={{ fontSize: 32, marginBottom: 12 }}>🔍</p>
              <p style={{ fontSize: 15, fontWeight: 600, color: '#555' }}>Aucun trajet trouvé</p>
              <p style={{ fontSize: 13, color: '#AAA', marginTop: 4 }}>Essayez d'autres critères de recherche</p>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontSize: 15, fontWeight: 600, color: '#111' }}>
                  {rides.length} trajet{rides.length > 1 ? 's' : ''} trouvé{rides.length > 1 ? 's' : ''}
                </span>
              </div>
              {rides.map((r) => (
                <RideResultCard
                  key={r.id}
                  ride={r}
                  cities={cities}
                  neighborhoods={neighborhoods}
                  onRequest={handleRequest}
                />
              ))}
            </>
          )}
        </div>
      )}

      <style>{`* { box-sizing: border-box; } button:active { transform: scale(0.97) !important; } select option { color: #111; }`}</style>
    </div>
  )
}