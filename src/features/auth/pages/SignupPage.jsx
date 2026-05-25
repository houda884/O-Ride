import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import logo from "../../../assets/logo.png";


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
    margin: '0 0 22px',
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
  msgSuccess: {
    background: '#F0FDF4',
    color: '#16A34A',
    border: '1px solid #BBF7D0',
    borderRadius: '10px',
    padding: '10px 14px',
    fontSize: '14px',
    marginBottom: '16px',
  },
  links: {
    marginTop: '20px',
    textAlign: 'center',
  },
  linkText: {
    fontSize: '14px',
    color: '#888',
  },
  link: {
    color: '#F97316',
    textDecoration: 'none',
    fontWeight: '600',
  },
}

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState(null)
  const [message, setMessage] = useState(null)
  const [loading, setLoading] = useState(false)
  const { signUp } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setMessage(null)

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    const { error } = await signUp(email, password)

    if (error) {
      setError(error.message)
    } else {
      setMessage('Check your email for a confirmation link!')
    }
    setLoading(false)
  }

  return (
    <div style={styles.screen}>
      <div style={styles.container}>

        {/* Logo */}
        <div style={styles.logoBlock}>
          <div style={{ width: '90px', height: '90px', margin: '20px auto 27px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <img src={logo} alt="logo" style={{ width: '500%', height: '500%', objectFit: 'contain' }}/>
          </div>
          <h1 style={styles.logoTitle}>O'Ride</h1>
          <p style={styles.logoSub}>Partagez la route, réduisez l'empreinte</p>
        </div>

        {/* Carte formulaire */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Créez votre compte</h2>

          {error && <p style={styles.msgError}>{error}</p>}
          {message && <p style={styles.msgSuccess}>{message}</p>}

          <form onSubmit={handleSubmit}>
            <div style={styles.field}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Min. 6 caractères"
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Confirmer votre mot de passe</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="Répéter le mot de passe"
                style={styles.input}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{ ...styles.btnMain, ...(loading ? styles.btnDisabled : {}) }}
            >
              {loading ? 'Création du compte...' : 'Créer un compte'}
            </button>
          </form>
        </div>

        {/* Liens */}
        <div style={styles.links}>
          <p style={styles.linkText}>
            Vous avez déjà un compte ?{' '}
            <Link to="/login" style={styles.link}> Se connecter</Link>
          </p>
        </div>

      </div>
    </div>
  )
}