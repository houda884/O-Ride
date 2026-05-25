import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const styles = {
  screen: {
    minHeight: '100vh',
    background: '#FAF9F7',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 24px',
    fontFamily: 'system-ui, sans-serif',
  },
  container: {
    width: '100%',
    maxWidth: '400px',
  },
  logoBlock: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  logoCircle: {
    width: '72px',
    height: '72px',
    borderRadius: '50%',
    background: '#F97316',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 14px',
    fontSize: '28px',
    fontWeight: '700',
    color: '#fff',
  },
  logoTitle: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#111',
    margin: '0 0 6px',
  },
  logoSub: {
    fontSize: '14px',
    color: '#888',
    margin: 0,
  },
  card: {
    background: '#fff',
    borderRadius: '20px',
    padding: '28px 24px',
    border: '0.5px solid #E8E6E1',
    boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#111',
    margin: '0 0 8px',
  },
  cardDesc: {
    fontSize: '14px',
    color: '#888',
    margin: '8px 0 10px',
    lineHeight: '1.5',
  },
  field: {
    marginBottom: '16px',
  },
  label: {
    display: 'block',
    fontSize: '13px',
    color: '#888',
    fontWeight: '500',
    marginBottom: '7px',
  },
  input: {
    width: '100%',
    padding: '13px 16px',
    background: '#FAF9F7',
    border: '1px solid #E8E6E1',
    borderRadius: '12px',
    color: '#111',
    fontSize: '15px',
    outline: 'none',
    boxSizing: 'border-box',
    fontFamily: 'system-ui, sans-serif',
  },
  btnMain: {
    width: '100%',
    padding: '15px',
    background: '#F97316',
    color: '#fff',
    border: 'none',
    borderRadius: '50px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    marginTop: '8px',
    fontFamily: 'system-ui, sans-serif',
  },
  btnDisabled: {
    opacity: '0.6',
    cursor: 'not-allowed',
  },
  msgError: {
    background: '#FEF2F2',
    color: '#DC2626',
    border: '1px solid #FECACA',
    borderRadius: '10px',
    padding: '10px 14px',
    fontSize: '14px',
    marginBottom: '16px',
  },
}

export default function UpdatePasswordPage() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { updatePassword } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas')
      return
    }
    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères')
      return
    }

    setLoading(true)
    const { error } = await updatePassword(password)
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      navigate('/dashboard')
    }
  }

  return (
    <div style={styles.screen}>
      <div style={styles.container}>

        {/* Logo */}
        <div style={styles.logoBlock}>
          <div style={styles.logoCircle}>O</div>
          <h1 style={styles.logoTitle}>O'Ride</h1>
          <p style={styles.logoSub}>Partagez la route, réduisez l'empreinte</p>
        </div>

        {/* Carte formulaire */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Nouveau mot de passe</h2>
          <p style={styles.cardDesc}>Choisissez un mot de passe sécurisé pour votre compte.</p>

          {error && <p style={styles.msgError}>{error}</p>}

          <form onSubmit={handleSubmit}>
            <div style={styles.field}>
              <label style={styles.label}>Nouveau mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Confirmer le mot de passe</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="••••••••"
                style={styles.input}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{ ...styles.btnMain, ...(loading ? styles.btnDisabled : {}) }}
            >
              {loading ? 'Mise à jour...' : 'Mettre à jour le mot de passe'}
            </button>
          </form>
        </div>

      </div>
    </div>
  )
}