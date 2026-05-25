import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { supabase } from '../../../config/supabase'

export default function AuthConfirmPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [error, setError] = useState(null)

  useEffect(() => {
    const tokenHash = searchParams.get('token_hash')
    const type = searchParams.get('type')
    const next = searchParams.get('next') || '/dashboard'

    if (tokenHash && type) {
      supabase.auth.verifyOtp({ token_hash: tokenHash, type })
        .then(({ error }) => {
          if (error) {
            setError(error.message)
          } else if (type === 'recovery') {
            navigate('/update-password')
          } else {
            navigate(next)
          }
        })
    } else {
      setError('Invalid confirmation link')
    }
  }, [searchParams, navigate])

  if (error) {
    return (
      <div style={{ maxWidth: '400px', margin: '80px auto', padding: '20px' }}>
        <h2>Error</h2>
        <p style={{ color: 'red' }}>{error}</p>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '400px', margin: '80px auto', padding: '20px' }}>
      <p>Confirming your email...</p>
    </div>
  )
}
