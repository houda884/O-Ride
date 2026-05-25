import { useAuth } from '../../features/auth/context/AuthContext'
import { Navigate, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from '../../config/supabase'

export default function ProtectedRoute({ children }) {
  const { user, loading: authLoading } = useAuth()
  const location = useLocation()
  const [profileLoading, setProfileLoading] = useState(true)
  const [hasProfile, setHasProfile] = useState(false)

  useEffect(() => {
    const checkProfile = async () => {
      // ✅ Skip profile check if already on create-profile
      if (!user || location.pathname === '/create-profile') {
        setProfileLoading(false)
        return
      }

      const { data } = await supabase
        .from('users')
        .select('*')
        .eq('auth_user_id', user.id)
        .maybeSingle()

      const isComplete = data && data.full_name && data.home_city_id
      setHasProfile(!!isComplete)
      setProfileLoading(false)
    }
    checkProfile()
  }, [user, location.pathname])

  // ✅ Wait for both auth + profile before doing anything
  if (authLoading || profileLoading) return <p>Loading...</p>

  // ✅ Only redirect after loading is done
  if (!user) return <Navigate to="/login" replace />

  if (!hasProfile && location.pathname !== '/create-profile') {
    return <Navigate to="/create-profile" replace />
  }

  if (hasProfile && location.pathname === '/create-profile') {
    return <Navigate to="/dashboard" replace />
  }

  return children
}