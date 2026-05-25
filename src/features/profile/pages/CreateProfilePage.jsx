import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/context/AuthContext'
import { supabase } from '../../../config/supabase'

// ─── i18n ────────────────────────────────────────────────
const t = {
  en: {
    title: "Create Profile",
    subtitle: "Set up your account to start carpooling",
    uploadPhoto: "Upload a photo",
    changePhoto: "Click to change",
    firstName: "First Name",
    lastName: "Last Name",
    phone: "Phone Number",
    selectCity: "Select City",
    selectNeighborhood: "Select Neighborhood",
    vehicleBrand: "Vehicle Brand",
    vehicleModel: "Vehicle Model",
    vehicleColor: "Vehicle Color",
    vehiclePlate: "License Plate",
    vehicleSeats: "Available Seats",
    preferences: "Preferences",
    womenOnly: "Women only",
    noSmoking: "No smoking",
    noPets: "No pets",
    save: "Save Profile",
    personalInfo: "Personal Info",
    location: "Location",
    vehicle: "Vehicle Details",
    driverSection: "Driver Mode",
    driverDesc: "Enable this if you want to offer rides",
  },
  fr: {
    title: "Créer un Profil",
    subtitle: "Configurez votre compte pour commencer le covoiturage",
    uploadPhoto: "Ajouter une photo",
    changePhoto: "Cliquer pour changer",
    firstName: "Prénom",
    lastName: "Nom",
    phone: "Numéro de téléphone",
    selectCity: "Choisir une ville",
    selectNeighborhood: "Choisir un quartier",
    vehicleBrand: "Marque du véhicule",
    vehicleModel: "Modèle du véhicule",
    vehicleColor: "Couleur du véhicule",
    vehiclePlate: "Plaque d'immatriculation",
    vehicleSeats: "Places disponibles",
    preferences: "Préférences",
    womenOnly: "Femmes uniquement",
    noSmoking: "Non-fumeur",
    noPets: "Pas d'animaux",
    save: "Enregistrer le Profil",
    personalInfo: "Informations personnelles",
    location: "Localisation",
    vehicle: "Détails du véhicule",
    driverSection: "Mode Conducteur",
    driverDesc: "Activez si vous souhaitez proposer des trajets",
  },
}

// ─── Icons ───────────────────────────────────────────────
const CameraIcon = ({ color = "#999" }) => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
)

const CarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 17h14M5 17a2 2 0 01-2-2V9a2 2 0 012-2h1l2-3h8l2 3h1a2 2 0 012 2v6a2 2 0 01-2 2M5 17a2 2 0 002 2h1a2 2 0 002-2M14 17a2 2 0 002 2h1a2 2 0 002-2" />
  </svg>
)

const ChevronDown = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9l6 6 6-6" />
  </svg>
)

// ─── Styles ──────────────────────────────────────────────
const inputStyle = {
  width: '100%',
  padding: '14px 16px',
  borderRadius: 12,
  border: '1.5px solid #E8E8E8',
  fontSize: 14,
  fontFamily: 'inherit',
  fontWeight: 500,
  color: '#111',
  background: '#fff',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  boxSizing: 'border-box',
}

const selectWrapStyle = { position: 'relative', width: '100%' }

const selectStyle = {
  ...inputStyle,
  appearance: 'none',
  cursor: 'pointer',
  paddingRight: 40,
}

const sectionTitleStyle = {
  margin: '0 0 4px',
  fontSize: 13,
  fontWeight: 700,
  color: '#F97316',
  letterSpacing: 1,
  textTransform: 'uppercase',
}

const sectionSubStyle = {
  margin: '0 0 14px',
  fontSize: 12,
  color: '#AAA',
  fontWeight: 500,
}

const focusHandlers = {
  onFocus: (e) => { e.target.style.borderColor = '#F97316'; e.target.style.boxShadow = '0 0 0 3px rgba(249,115,22,0.1)' },
  onBlur: (e) => { e.target.style.borderColor = '#E8E8E8'; e.target.style.boxShadow = 'none' },
}

// ─── Toggle Switch ───────────────────────────────────────
function Toggle({ checked, onChange }) {
  return (
    <div onClick={onChange} style={{
      width: 48, height: 28, borderRadius: 14,
      background: checked ? '#F97316' : '#DDD',
      cursor: 'pointer', position: 'relative',
      transition: 'background 0.3s ease', flexShrink: 0,
    }}>
      <div style={{
        width: 22, height: 22, borderRadius: '50%', background: '#fff',
        position: 'absolute', top: 3, left: checked ? 23 : 3,
        transition: 'left 0.3s cubic-bezier(.4,0,.2,1)',
        boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
      }} />
    </div>
  )
}

// ─── Checkbox ────────────────────────────────────────────
function StyledCheckbox({ checked, name, onChange, label }) {
  return (
    <label style={{
      display: 'flex', alignItems: 'center', gap: 10,
      fontSize: 14, fontWeight: 500, color: '#333',
      cursor: 'pointer', padding: '10px 0',
    }}>
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        style={{ display: 'none' }}
      />
      <div style={{
        width: 22, height: 22, borderRadius: 7,
        border: checked ? 'none' : '2px solid #DDD',
        background: checked ? '#F97316' : '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.2s', flexShrink: 0,
      }}>
        {checked && (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        )}
      </div>
      {label}
    </label>
  )
}

// ─── Main Component ──────────────────────────────────────
export default function CreateProfilePage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [lang, setLang] = useState('fr')
  const l = t[lang]

  const [cities, setCities] = useState([])
  const [neighborhoods, setNeighborhoods] = useState([])

  const [image, setImage] = useState(null)
  const [hovering, setHovering] = useState(false)
  const fileRef = useRef(null)

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    phone: '',
    home_city_id: '',
    home_neighborhood_id: '',
    is_driver: false,
    vehicle_brand: '',
    vehicle_model: '',
    vehicle_color: '',
    vehicle_plate: '',
    vehicle_seats: '',
    women_only: true,
    no_smoker: false,
    no_pets: false,
  })

  useEffect(() => {
    const fetchCities = async () => {
      const { data } = await supabase.from('cities').select('*')
      setCities(data || [])
    }
    fetchCities()
  }, [])

  const fetchNeighborhoods = async (cityId) => {
    const { data } = await supabase
      .from('neighborhoods')
      .select('*')
      .eq('city_id', cityId)
    setNeighborhoods(data || [])
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setImage(ev.target.result)
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    // Upload profile picture if selected
    if (fileRef.current?.files?.[0]) {
      const file = fileRef.current.files[0]
      const { error: uploadError } = await supabase.storage
        .from('users-profile-pictures')
        .upload(`${user.id}/avatar.png`, file, { upsert: true })

      if (uploadError) {
        setError('Image upload failed: ' + uploadError.message)
        setSubmitting(false)
        return
      }
    }

    // ✅ upsert instead of update — creates row if it doesn't exist
    const { error: upsertError } = await supabase
      .from('users')
      .upsert({
        auth_user_id: user.id,
        full_name: form.first_name + ' ' + form.last_name,
        phone: form.phone || null,
        home_city_id: Number(form.home_city_id),
        professional_email: user.email,
        home_neighborhood_id: Number(form.home_neighborhood_id),
        is_driver: form.is_driver,
        vehicle_brand: form.is_driver ? form.vehicle_brand : null,
        vehicle_model: form.is_driver ? form.vehicle_model : null,
        vehicle_color: form.is_driver ? form.vehicle_color : null,
        vehicle_plate: form.is_driver ? form.vehicle_plate : null,
        vehicle_seats: form.is_driver ? Number(form.vehicle_seats) : null,
        women_only: form.women_only,
        accepts_smoking: !form.no_smoker,
        accepts_pets: !form.no_pets,
      }, { onConflict: 'auth_user_id' })

    if (upsertError) {
      setError(upsertError.message)
      setSubmitting(false)
      return
    }

    navigate('/dashboard')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#F5F5F5',
      fontFamily: "'Outfit', 'DM Sans', sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* ── Top Bar ── */}
      <div style={{
        background: '#fff', borderBottom: '1px solid #EEE',
        padding: '14px 20px', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center',
        position: 'sticky', top: 0, zIndex: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 9,
            background: '#F97316', display: 'flex',
            alignItems: 'center', justifyContent: 'center', color: '#fff',
          }}>
            <CarIcon />
          </div>
          <span style={{ fontSize: 17, fontWeight: 700, color: '#111', letterSpacing: -0.3 }}>
            O'Ride
          </span>
        </div>

        <button
          type="button"
          onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '8px 14px', borderRadius: 10,
            border: '1.5px solid #E8E8E8', background: '#fff',
            cursor: 'pointer', fontSize: 13, fontWeight: 700, color: '#111',
            transition: 'all 0.2s',
          }}
        >
          <span style={{ fontSize: 16 }}>{lang === 'fr' ? '🇫🇷' : '🇬🇧'}</span>
          {lang === 'fr' ? 'FR' : 'EN'}
        </button>
      </div>

      {/* ── Content ── */}
      <div style={{ maxWidth: 520, margin: '0 auto', padding: '28px 20px 100px' }}>

        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: '#111', letterSpacing: -0.5 }}>
            {l.title}
          </h1>
          <p style={{ margin: '6px 0 0', fontSize: 14, color: '#999', fontWeight: 500 }}>
            {l.subtitle}
          </p>
        </div>

        {/* ── Error message ── */}
        {error && (
          <div style={{
            background: '#FEF2F2', color: '#DC2626',
            border: '1px solid #FECACA', borderRadius: 12,
            padding: '12px 16px', fontSize: 14, marginBottom: 16,
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* ── Avatar ── */}
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            marginBottom: 32, animation: 'fadeIn 0.5s ease both',
          }}>
            <div
              onClick={() => fileRef.current?.click()}
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              style={{
                width: 110, height: 110, borderRadius: '50%',
                border: `3px solid ${hovering ? '#F97316' : '#E5E5E5'}`,
                background: image ? `url(${image}) center/cover no-repeat` : '#EEE',
                cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                position: 'relative', overflow: 'hidden',
                transition: 'border-color 0.25s, transform 0.25s',
                transform: hovering ? 'scale(1.04)' : 'scale(1)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              }}
            >
              <div style={{
                position: 'absolute', inset: 0, borderRadius: '50%',
                background: hovering ? 'rgba(0,0,0,0.4)' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 0.25s',
              }}>
                {(hovering || !image) && <CameraIcon color={image && hovering ? '#fff' : '#999'} />}
              </div>
            </div>
            <p style={{ margin: '10px 0 0', fontSize: 13, color: '#999', fontWeight: 500 }}>
              {image ? l.changePhoto : l.uploadPhoto}
            </p>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
          </div>

          {/* ── Personal Info ── */}
          <div style={{
            background: '#fff', borderRadius: 18, padding: '20px 18px',
            border: '1px solid #EEE', marginBottom: 14,
            animation: 'slideUp 0.4s ease 0.05s both',
          }}>
            <p style={sectionTitleStyle}>{l.personalInfo}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <input
                  placeholder={l.firstName}
                  name="first_name"
                  value={form.first_name}
                  onChange={handleChange}
                  style={inputStyle}
                  {...focusHandlers}
                />
                <input
                  placeholder={l.lastName}
                  name="last_name"
                  value={form.last_name}
                  onChange={handleChange}
                  style={inputStyle}
                  {...focusHandlers}
                />
              </div>
              <input
                placeholder={l.phone}
                name="phone"
                value={form.phone}
                onChange={handleChange}
                style={inputStyle}
                {...focusHandlers}
              />
            </div>
          </div>

          {/* ── Location ── */}
          <div style={{
            background: '#fff', borderRadius: 18, padding: '20px 18px',
            border: '1px solid #EEE', marginBottom: 14,
            animation: 'slideUp 0.4s ease 0.1s both',
          }}>
            <p style={sectionTitleStyle}>{l.location}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={selectWrapStyle}>
                <select
                  value={form.home_city_id}
                  onChange={(e) => {
                    setForm({ ...form, home_city_id: e.target.value })
                    fetchNeighborhoods(e.target.value)
                  }}
                  style={{ ...selectStyle, color: form.home_city_id ? '#111' : '#999' }}
                >
                  <option value="">{l.selectCity}</option>
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <div style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                  <ChevronDown />
                </div>
              </div>
              <div style={selectWrapStyle}>
                <select
                  value={form.home_neighborhood_id}
                  onChange={(e) => setForm({ ...form, home_neighborhood_id: e.target.value })}
                  style={{ ...selectStyle, color: form.home_neighborhood_id ? '#111' : '#999' }}
                >
                  <option value="">{l.selectNeighborhood}</option>
                  {neighborhoods.map((n) => (
                    <option key={n.id} value={n.id}>{n.name}</option>
                  ))}
                </select>
                <div style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                  <ChevronDown />
                </div>
              </div>
            </div>
          </div>

          {/* ── Driver Mode ── */}
          <div style={{
            background: '#fff', borderRadius: 18, padding: '20px 18px',
            border: form.is_driver ? '1.5px solid #F97316' : '1px solid #EEE',
            marginBottom: 14, transition: 'border-color 0.3s',
            animation: 'slideUp 0.4s ease 0.15s both',
          }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginBottom: form.is_driver ? 16 : 0,
            }}>
              <div>
                <p style={{ ...sectionTitleStyle, color: form.is_driver ? '#F97316' : '#AAA' }}>{l.driverSection}</p>
                <p style={sectionSubStyle}>{l.driverDesc}</p>
              </div>
              <Toggle
                checked={form.is_driver}
                onChange={() => setForm({ ...form, is_driver: !form.is_driver })}
              />
            </div>

            {form.is_driver && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, animation: 'slideUp 0.3s ease both' }}>
                <p style={{ ...sectionTitleStyle, fontSize: 11, marginTop: 4 }}>{l.vehicle}</p>
                <div style={{ display: 'flex', gap: 10 }}>
                  <input placeholder={l.vehicleBrand} name="vehicle_brand" value={form.vehicle_brand}
                    onChange={handleChange} style={inputStyle} {...focusHandlers} />
                  <input placeholder={l.vehicleModel} name="vehicle_model" value={form.vehicle_model}
                    onChange={handleChange} style={inputStyle} {...focusHandlers} />
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <input placeholder={l.vehicleColor} name="vehicle_color" value={form.vehicle_color}
                    onChange={handleChange} style={inputStyle} {...focusHandlers} />
                  <input placeholder={l.vehiclePlate} name="vehicle_plate" value={form.vehicle_plate}
                    onChange={handleChange} style={inputStyle} {...focusHandlers} />
                </div>
                <input placeholder={l.vehicleSeats} name="vehicle_seats" type="number" value={form.vehicle_seats}
                  onChange={handleChange} style={{ ...inputStyle, maxWidth: 160 }} {...focusHandlers} />
              </div>
            )}
          </div>

          {/* ── Preferences ── */}
          <div style={{
            background: '#fff', borderRadius: 18, padding: '20px 18px',
            border: '1px solid #EEE', marginBottom: 28,
            animation: 'slideUp 0.4s ease 0.2s both',
          }}>
            <p style={sectionTitleStyle}>{l.preferences}</p>
            <StyledCheckbox checked={form.women_only} name="women_only" onChange={handleChange} label={l.womenOnly} />
            <StyledCheckbox checked={form.no_smoker} name="no_smoker" onChange={handleChange} label={l.noSmoking} />
            <StyledCheckbox checked={form.no_pets} name="no_pets" onChange={handleChange} label={l.noPets} />
          </div>

          {/* ── Submit ── */}
          <button
            type="submit"
            disabled={submitting}
            style={{
              width: '100%', padding: '16px 20px', borderRadius: 16,
              border: 'none',
              background: submitting ? '#ccc' : 'linear-gradient(135deg, #F97316, #EA580C)',
              color: '#fff', fontSize: 16, fontWeight: 700,
              cursor: submitting ? 'not-allowed' : 'pointer',
              boxShadow: submitting ? 'none' : '0 6px 24px rgba(249,115,22,0.35)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              letterSpacing: -0.2,
              animation: 'slideUp 0.4s ease 0.25s both',
            }}
          >
            {submitting ? 'Enregistrement...' : l.save}
          </button>
        </form>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        input::placeholder, select { font-family: 'Outfit', 'DM Sans', sans-serif; }
        input:focus, select:focus { outline: none; border-color: #F97316; box-shadow: 0 0 0 3px rgba(249,115,22,0.1); }
        button:active { transform: scale(0.98) !important; }
      `}</style>
    </div>
  )
}