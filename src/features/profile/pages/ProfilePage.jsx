import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/context/AuthContext'
import { supabase } from '../../../config/supabase'
import '../components/ProfilePage.css'

// ─── i18n ────────────────────────────────────────────────
const t = {
  en: {
    myProfile: 'My Profile',
    edit: 'Edit',
    save: 'Save',
    cancel: 'Cancel',
    loading: 'Loading profile...',
    errorLoad: 'Could not load profile',
    personalInfo: 'Personal Info',
    fullName: 'Full name',
    email: 'Professional email',
    phone: 'Phone',
    company: 'Company',
    workSite: 'Work site',
    notSet: 'Not set',
    preferences: 'Preferences',
    smokingOk: 'Smoking allowed',
    petsOk: 'Pets allowed',
    womenOnly: 'Women only',
    yes: 'Yes',
    no: 'No',
    vehicle: 'Vehicle',
    brand: 'Brand',
    model: 'Model',
    color: 'Color',
    plate: 'License plate',
    seats: 'Available seats',
    stats: 'Statistics',
    ridesDriver: 'Rides (driver)',
    ridesPassenger: 'Rides (passenger)',
    ratingDriver: 'Driver rating',
    ratingPassenger: 'Passenger rating',
    co2Saved: 'CO₂ saved',
    changePassword: 'Change password',
    deleteAccount: 'Delete my account',
    deleteConfirm: 'Are you sure? This action is irreversible.',
    deleteYes: 'Yes, delete',
    deleting: 'Deleting...',
    logout: 'Sign out',
    accountCreated: 'Account created on',
    passwordSent: 'A password reset email has been sent.',
    changePhoto: 'Tap to change photo',
    profileUpdated: 'Profile updated!',
  },
  fr: {
    myProfile: 'Mon Profil',
    edit: 'Modifier',
    save: 'Enregistrer',
    cancel: 'Annuler',
    loading: 'Chargement du profil...',
    errorLoad: 'Impossible de charger le profil',
    personalInfo: 'Informations personnelles',
    fullName: 'Nom complet',
    email: 'Email professionnel',
    phone: 'Téléphone',
    company: 'Entreprise',
    workSite: 'Site de travail',
    notSet: 'Non renseigné',
    preferences: 'Préférences',
    smokingOk: 'Fumeur accepté',
    petsOk: 'Animaux acceptés',
    womenOnly: 'Femmes uniquement',
    yes: 'Oui',
    no: 'Non',
    vehicle: 'Véhicule',
    brand: 'Marque',
    model: 'Modèle',
    color: 'Couleur',
    plate: 'Plaque',
    seats: 'Places disponibles',
    stats: 'Statistiques',
    ridesDriver: 'Trajets (conducteur)',
    ridesPassenger: 'Trajets (passager)',
    ratingDriver: 'Note conducteur',
    ratingPassenger: 'Note passager',
    co2Saved: 'CO₂ économisé',
    changePassword: 'Modifier le mot de passe',
    deleteAccount: 'Supprimer mon compte',
    deleteConfirm: 'Êtes-vous sûr ? Cette action est irréversible.',
    deleteYes: 'Oui, supprimer',
    deleting: 'Suppression...',
    logout: 'Se déconnecter',
    accountCreated: 'Compte créé le',
    passwordSent: 'Un email de réinitialisation a été envoyé.',
    changePhoto: 'Appuyez pour changer la photo',
    profileUpdated: 'Profil mis à jour !',
  },
}

// ─── SVG Icons ───────────────────────────────────────────
const Icon = {
  back: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  ),
  edit: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  ),
  camera: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  ),
  lock: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  ),
  trash: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
    </svg>
  ),
  logout: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
    </svg>
  ),
  star: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  check: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  ),
  warning: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
}

// ─── Sub-components ──────────────────────────────────────
function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      className={`vp-toggle ${checked ? 'vp-toggle--active' : ''}`}
      onClick={onChange}
    >
      <div className="vp-toggle__knob" />
    </button>
  )
}

function Stars({ rating }) {
  const full = Math.floor(rating || 0)
  return (
    <div className="vp-rating">
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className={i <= full ? 'vp-rating__star--filled' : 'vp-rating__star--empty'}>
          {Icon.star}
        </span>
      ))}
      {rating ? <span className="vp-rating__text">{rating}/5</span> : <span className="vp-rating__text">-</span>}
    </div>
  )
}

// ─── Helper: get profile photo URL from Supabase Storage ─
function getProfilePhotoUrl(userId) {
  // Images are stored at: users-profile-pictures/{userId}/avatar.png
  // We use getPublicUrl and append a cache-buster to force refresh after upload
  const { data } = supabase.storage
    .from('users-profile-pictures')
    .getPublicUrl(`${userId}/avatar.png`)

  return data?.publicUrl || null
}

// ─── Main Component ──────────────────────────────────────
export default function ViewProfilePage() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const [lang, setLang] = useState('fr')
  const l = t[lang]

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(false)
  const [editForm, setEditForm] = useState({})
  const [deleting, setDeleting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [saving, setSaving] = useState(false)

  const fileRef = useRef(null)
  const [previewImage, setPreviewImage] = useState(null)

  // Profile photo from Supabase storage (not from DB column)
  const [profilePhotoUrl, setProfilePhotoUrl] = useState(null)
  const [photoExists, setPhotoExists] = useState(false)

  // ─── Fetch profile ────────────────────────────────────
  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return

      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('auth_user_id', user.id)
        .single()

      if (error) {
        setError(l.errorLoad)
      } else {
        setProfile(data)
      }
      setLoading(false)
    }

    fetchProfile()
  }, [user])

  // ─── Fetch profile photo from Supabase Storage ────────
  useEffect(() => {
    const fetchPhoto = async () => {
      if (!user) return

      // Check if the file actually exists in the bucket
      const { data: fileList, error: listError } = await supabase.storage
        .from('users-profile-pictures')
        .list(user.id, { limit: 1, search: 'avatar' })

      if (!listError && fileList && fileList.length > 0) {
        // File exists — get the public URL with cache buster
        const url = getProfilePhotoUrl(user.id)
        setProfilePhotoUrl(`${url}?t=${Date.now()}`)
        setPhotoExists(true)
      } else {
        setProfilePhotoUrl(null)
        setPhotoExists(false)
      }
    }

    fetchPhoto()
  }, [user])

  // ─── Start editing ────────────────────────────────────
  const startEdit = () => {
    setEditForm({
      full_name: profile.full_name || '',
      phone: profile.phone || '',
      company: profile.company || '',
      work_site: profile.work_site || '',
      accepts_smoking: profile.accepts_smoking || false,
      accepts_pets: profile.accepts_pets || false,
      women_only: profile.women_only || false,
      vehicle_brand: profile.vehicle_brand || '',
      vehicle_model: profile.vehicle_model || '',
      vehicle_color: profile.vehicle_color || '',
      vehicle_plate: profile.vehicle_plate || '',
      vehicle_seats: profile.vehicle_seats || '',
    })
    setEditing(true)
    setPreviewImage(null)
  }

  const cancelEdit = () => {
    setEditing(false)
    setPreviewImage(null)
  }

  // ─── Save profile ─────────────────────────────────────
  const handleSave = async () => {
    setSaving(true)
    setError(null)

    // Upload new photo if selected
    if (fileRef.current?.files?.[0]) {
      const file = fileRef.current.files[0]
      const { error: uploadError } = await supabase.storage
        .from('users-profile-pictures')
        .upload(`${user.id}/avatar.png`, file, { upsert: true })

      if (uploadError) {
        setError(uploadError.message)
        setSaving(false)
        return
      }

      // Refresh the photo URL with new cache buster
      const url = getProfilePhotoUrl(user.id)
      setProfilePhotoUrl(`${url}?t=${Date.now()}`)
      setPhotoExists(true)
    }

    const { data, error: updateError } = await supabase
      .from('users')
      .update({
        full_name: editForm.full_name,
        phone: editForm.phone || null,
        company: editForm.company || null,
        work_site: editForm.work_site || null,
        accepts_smoking: editForm.accepts_smoking,
        accepts_pets: editForm.accepts_pets,
        women_only: editForm.women_only,
        vehicle_brand: editForm.vehicle_brand || null,
        vehicle_model: editForm.vehicle_model || null,
        vehicle_color: editForm.vehicle_color || null,
        vehicle_plate: editForm.vehicle_plate || null,
        vehicle_seats: editForm.vehicle_seats ? Number(editForm.vehicle_seats) : null,
      })
      .eq('auth_user_id', user.id)
      .select()
      .single()

    if (updateError) {
      setError(updateError.message)
    } else {
      setProfile(data)
      setEditing(false)
      setPreviewImage(null)
    }
    setSaving(false)
  }

  // ─── Change photo (preview) ───────────────────────────
  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setPreviewImage(ev.target.result)
    reader.readAsDataURL(file)
  }

  // ─── Password reset ───────────────────────────────────
  const handlePasswordReset = async () => {
    const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
      redirectTo: `${window.location.origin}/update-password`,
    })

    if (error) {
      setError(error.message)
    } else {
      alert(l.passwordSent)
    }
  }

  // ─── Delete account ───────────────────────────────────
  const handleDeleteAccount = async () => {
    setDeleting(true)
    setError(null)

    try {
      // Delete profile photo from storage
      if (photoExists) {
        await supabase.storage
          .from('users-profile-pictures')
          .remove([`${user.id}/avatar.png`])
      }

      // Delete profile from users table
      const { error: deleteError } = await supabase
        .from('users')
        .delete()
        .eq('auth_user_id', user.id)

      if (deleteError) throw deleteError

      // Sign out and redirect
      await signOut()
      navigate('/login')
    } catch (err) {
      setError(err.message)
      setDeleting(false)
    }
  }

  // ─── Guards ───────────────────────────────────────────
  if (!user) {
    navigate('/login')
    return null
  }

  if (loading) {
    return (
      <div className="vp-page">
        <div className="vp-loading">{l.loading}</div>
      </div>
    )
  }

  if (!profile) {
    navigate('/create-profile')
    return null
  }

  // ─── Helpers ──────────────────────────────────────────
  // Show preview image first (during edit), then storage photo, then fallback
  const avatarUrl = previewImage || (photoExists ? profilePhotoUrl : null)
  const initial = profile.full_name?.charAt(0)?.toUpperCase() || '?'
  const val = (v, fallback) => v || <span className="vp-row__value--empty">{fallback || l.notSet}</span>

  return (
    <div className="vp-page">

      {/* ── Top Bar ── */}
      <div className="vp-topbar">
        <div className="vp-topbar__left">
          <button className="vp-topbar__back" onClick={() => navigate(-1)}>
            {Icon.back}
          </button>
          <span className="vp-topbar__title">{l.myProfile}</span>
        </div>
        <div className="vp-topbar__right">
          <button
            type="button"
            className="vp-topbar__lang-btn"
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
          >
            <span>{lang === 'fr' ? '🇫🇷' : '🇬🇧'}</span>
            {lang === 'fr' ? 'FR' : 'EN'}
          </button>
          {!editing && (
            <button className="vp-topbar__edit-btn" onClick={startEdit}>
              {Icon.edit}
              {l.edit}
            </button>
          )}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="vp-content">

        {/* Error */}
        {error && (
          <div className="vp-error">
            {Icon.warning}
            {error}
          </div>
        )}

        {/* ── Avatar ── */}
        <div className="vp-avatar-section">
          <div
            className="vp-avatar"
            style={avatarUrl ? { backgroundImage: `url(${avatarUrl})`, color: 'transparent' } : {}}
            onClick={editing ? () => fileRef.current?.click() : undefined}
          >
            {!avatarUrl && initial}
            {editing && (
              <div className="vp-avatar__overlay" style={{ opacity: 1, background: 'rgba(0,0,0,0.4)' }}>
                {Icon.camera}
              </div>
            )}
          </div>
          {editing && (
            <p className="vp-avatar__email" style={{ marginTop: 8 }}>{l.changePhoto}</p>
          )}
          <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="vp-avatar__input" />
          <p className="vp-avatar__name">{profile.full_name}</p>
          <p className="vp-avatar__email">{profile.professional_email}</p>
          <p className="vp-avatar__date">
            {l.accountCreated} {new Date(profile.created_at).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US')}
          </p>
        </div>

        {/* ── Stats ── */}
        <div className="vp-stats">
          <div className="vp-stat">
            <p className="vp-stat__value vp-stat__value--orange">{profile.total_rides_driver || 0}</p>
            <p className="vp-stat__label">{l.ridesDriver}</p>
          </div>
          <div className="vp-stat">
            <p className="vp-stat__value">{profile.total_rides_passenger || 0}</p>
            <p className="vp-stat__label">{l.ridesPassenger}</p>
          </div>
          <div className="vp-stat">
            <p className="vp-stat__value vp-stat__value--green">{profile.co2_saved_kg || 0} kg</p>
            <p className="vp-stat__label">{l.co2Saved}</p>
          </div>
        </div>

        {/* ── Personal Info ── */}
        <div className="vp-card">
          <p className="vp-card__title">{l.personalInfo}</p>
          {editing ? (
            <>
              <div className="vp-edit-row">
                <label className="vp-edit-row__label">{l.fullName}</label>
                <input className="vp-input" value={editForm.full_name}
                  onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })} />
              </div>
              <div className="vp-edit-row">
                <label className="vp-edit-row__label">{l.phone}</label>
                <input className="vp-input" value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} />
              </div>
              <div className="vp-edit-row">
                <label className="vp-edit-row__label">{l.company}</label>
                <input className="vp-input" value={editForm.company}
                  onChange={(e) => setEditForm({ ...editForm, company: e.target.value })} />
              </div>
              <div className="vp-edit-row">
                <label className="vp-edit-row__label">{l.workSite}</label>
                <input className="vp-input" value={editForm.work_site}
                  onChange={(e) => setEditForm({ ...editForm, work_site: e.target.value })} />
              </div>
            </>
          ) : (
            <>
              <div className="vp-row">
                <span className="vp-row__label">{l.fullName}</span>
                <span className="vp-row__value">{val(profile.full_name)}</span>
              </div>
              <div className="vp-row">
                <span className="vp-row__label">{l.email}</span>
                <span className="vp-row__value">{val(profile.professional_email)}</span>
              </div>
              <div className="vp-row">
                <span className="vp-row__label">{l.phone}</span>
                <span className="vp-row__value">{val(profile.phone)}</span>
              </div>
              <div className="vp-row">
                <span className="vp-row__label">{l.company}</span>
                <span className="vp-row__value">{val(profile.company)}</span>
              </div>
              <div className="vp-row">
                <span className="vp-row__label">{l.workSite}</span>
                <span className="vp-row__value">{val(profile.work_site)}</span>
              </div>
            </>
          )}
        </div>

        {/* ── Preferences ── */}
        <div className="vp-card">
          <p className="vp-card__title">{l.preferences}</p>
          {editing ? (
            <>
              <div className="vp-toggle-row">
                <span className="vp-toggle-row__label">{l.smokingOk}</span>
                <Toggle checked={editForm.accepts_smoking}
                  onChange={() => setEditForm({ ...editForm, accepts_smoking: !editForm.accepts_smoking })} />
              </div>
              <div className="vp-toggle-row">
                <span className="vp-toggle-row__label">{l.petsOk}</span>
                <Toggle checked={editForm.accepts_pets}
                  onChange={() => setEditForm({ ...editForm, accepts_pets: !editForm.accepts_pets })} />
              </div>
              <div className="vp-toggle-row">
                <span className="vp-toggle-row__label">{l.womenOnly}</span>
                <Toggle checked={editForm.women_only}
                  onChange={() => setEditForm({ ...editForm, women_only: !editForm.women_only })} />
              </div>
            </>
          ) : (
            <div className="vp-tags-wrap">
              <span className={`vp-tag ${profile.accepts_smoking ? 'vp-tag--yes' : 'vp-tag--no'}`}>
                {l.smokingOk}: {profile.accepts_smoking ? l.yes : l.no}
              </span>
              <span className={`vp-tag ${profile.accepts_pets ? 'vp-tag--yes' : 'vp-tag--no'}`}>
                {l.petsOk}: {profile.accepts_pets ? l.yes : l.no}
              </span>
              <span className={`vp-tag ${profile.women_only ? 'vp-tag--yes' : 'vp-tag--no'}`}>
                {l.womenOnly}: {profile.women_only ? l.yes : l.no}
              </span>
            </div>
          )}
        </div>

        {/* ── Vehicle (if driver) ── */}
        {profile.is_driver && (
          <div className="vp-card">
            <p className="vp-card__title">{l.vehicle}</p>
            {editing ? (
              <>
                <div className="vp-edit-row">
                  <label className="vp-edit-row__label">{l.brand}</label>
                  <input className="vp-input" value={editForm.vehicle_brand}
                    onChange={(e) => setEditForm({ ...editForm, vehicle_brand: e.target.value })} />
                </div>
                <div className="vp-edit-row">
                  <label className="vp-edit-row__label">{l.model}</label>
                  <input className="vp-input" value={editForm.vehicle_model}
                    onChange={(e) => setEditForm({ ...editForm, vehicle_model: e.target.value })} />
                </div>
                <div className="vp-edit-row">
                  <label className="vp-edit-row__label">{l.color}</label>
                  <input className="vp-input" value={editForm.vehicle_color}
                    onChange={(e) => setEditForm({ ...editForm, vehicle_color: e.target.value })} />
                </div>
                <div className="vp-edit-row">
                  <label className="vp-edit-row__label">{l.plate}</label>
                  <input className="vp-input" value={editForm.vehicle_plate}
                    onChange={(e) => setEditForm({ ...editForm, vehicle_plate: e.target.value })} />
                </div>
                <div className="vp-edit-row">
                  <label className="vp-edit-row__label">{l.seats}</label>
                  <input className="vp-input" type="number" value={editForm.vehicle_seats}
                    onChange={(e) => setEditForm({ ...editForm, vehicle_seats: e.target.value })} />
                </div>
              </>
            ) : (
              <>
                <div className="vp-row">
                  <span className="vp-row__label">{l.brand}</span>
                  <span className="vp-row__value">{val(profile.vehicle_brand)}</span>
                </div>
                <div className="vp-row">
                  <span className="vp-row__label">{l.model}</span>
                  <span className="vp-row__value">{val(profile.vehicle_model)}</span>
                </div>
                <div className="vp-row">
                  <span className="vp-row__label">{l.color}</span>
                  <span className="vp-row__value">{val(profile.vehicle_color)}</span>
                </div>
                <div className="vp-row">
                  <span className="vp-row__label">{l.plate}</span>
                  <span className="vp-row__value">{val(profile.vehicle_plate)}</span>
                </div>
                <div className="vp-row">
                  <span className="vp-row__label">{l.seats}</span>
                  <span className="vp-row__value">{val(profile.vehicle_seats)}</span>
                </div>
              </>
            )}
          </div>
        )}

        {/* ── Ratings ── */}
        {!editing && (
          <div className="vp-card">
            <p className="vp-card__title">{l.stats}</p>
            <div className="vp-row">
              <span className="vp-row__label">{l.ratingDriver}</span>
              <Stars rating={profile.rating_as_driver} />
            </div>
            <div className="vp-row">
              <span className="vp-row__label">{l.ratingPassenger}</span>
              <Stars rating={profile.rating_as_passenger} />
            </div>
          </div>
        )}

        {/* ── Actions ── */}
        <div className="vp-actions">
          {editing ? (
            <>
              <button className="vp-btn vp-btn--save" onClick={handleSave} disabled={saving}>
                {Icon.check}
                {saving ? '...' : l.save}
              </button>
              <button className="vp-btn vp-btn--cancel" onClick={cancelEdit}>
                {l.cancel}
              </button>
            </>
          ) : (
            <>
              <button className="vp-btn vp-btn--password" onClick={handlePasswordReset}>
                {Icon.lock}
                {l.changePassword}
              </button>

              {!showDeleteConfirm ? (
                <button className="vp-btn vp-btn--delete" onClick={() => setShowDeleteConfirm(true)}>
                  {Icon.trash}
                  {l.deleteAccount}
                </button>
              ) : (
                <div className="vp-delete-confirm">
                  <p className="vp-delete-confirm__text">{l.deleteConfirm}</p>
                  <div className="vp-delete-confirm__row">
                    <button
                      className="vp-btn vp-btn--delete-confirm"
                      onClick={handleDeleteAccount}
                      disabled={deleting}
                      style={{ flex: 1 }}
                    >
                      {deleting ? l.deleting : l.deleteYes}
                    </button>
                    <button
                      className="vp-btn vp-btn--cancel"
                      onClick={() => setShowDeleteConfirm(false)}
                      style={{ flex: 1 }}
                    >
                      {l.cancel}
                    </button>
                  </div>
                </div>
              )}

              <button className="vp-btn vp-btn--logout" onClick={signOut}>
                {Icon.logout}
                {l.logout}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}