import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './features/auth/context/AuthContext'
import useOnlineStatus from './hooks/useOnlineStatus'
import Offline from './components/Offline'
import InstallPrompt from './components/InstallPrompt'
import ProtectedRoute from './shared/components/ProtectedRoute'

// 🔹 Auth pages
import LoginPage from './features/auth/pages/LoginPage'
import SignupPage from './features/auth/pages/SignupPage'
import ForgotPasswordPage from './features/auth/pages/ForgotPasswordPage'
import UpdatePasswordPage from './features/auth/pages/UpdatePasswordPage'
import AuthConfirmPage from './features/auth/pages/AuthConfirmPage'

// 🔹 Core pages
import DashboardPage from './features/dashboard/pages/Home'
import CreateProfilePage from './features/profile/pages/CreateProfilePage'
import EditProfilePage from './features/profile/pages/EditProfilePage'

// 🔹 Features
import CreateRidePage from './features/rides/pages/CreateRidePage'
import SearchRidePage from './features/rides/pages/SearchRidePage'
import MyRequestsPage from './features/booking/pages/MyRequestsPage'
import DriverRequestsPage from './features/booking/pages/DriverRequestsPage'
import RideDetailPage   from "./features/rides/pages/RideDetailPage";

// 🔹 Main pages
import MainPage from './features/main/pages/MainPage'
import ProfilePage  from './features/profile/pages/ProfilePage'

function App() {
  const isOnline = useOnlineStatus()

  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="App">

          {/* 🔴 OFFLINE MODE */}
          {!isOnline && (
            <div style={{
              position: 'fixed',
              top: 0,
              width: '100%',
              backgroundColor: '#ff6b6b',
              color: 'white',
              padding: '10px',
              textAlign: 'center',
              zIndex: 1000
            }}>
              ⚠️ You are currently offline
            </div>
          )}

          {!isOnline ? (
            <Offline />
          ) : (
            <Routes>

              {/* ================= PUBLIC ROUTES ================= */}
              <Route path="/" element={<MainPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/update-password" element={<UpdatePasswordPage />} />
              <Route path="/auth/confirm" element={<AuthConfirmPage />} />

              {/* ================= PROFILE ================= */}
              <Route
                path="/create-profile"
                element={
                  <ProtectedRoute>
                    <CreateProfilePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  
                    <ProfilePage />
                  
                }
              />
              <Route
                path="/edit-profile"
                element={
                  <ProtectedRoute>
                   <EditProfilePage />
                  </ProtectedRoute>
                }
              />

              {/* ================= PROTECTED ROUTES ================= */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />

              {/* Rides */}
              <Route
                path="/create-ride"
                element={
                  <ProtectedRoute>
                    <CreateRidePage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/search"
                element={
                  <ProtectedRoute>
                    <SearchRidePage />
                  </ProtectedRoute>
                }
              />
              <Route path="/ride/:rideId" element={
                <ProtectedRoute>
                  <RideDetailPage />
                </ProtectedRoute>
                
                } />

              <Route
                path="/driver-requests"
                element={
                  <ProtectedRoute>
                    <DriverRequestsPage />
                  </ProtectedRoute>
                }
              />

              {/* Booking */}
              <Route
                path="/my-requests"
                element={
                  <ProtectedRoute>
                    <MyRequestsPage />
                  </ProtectedRoute>
                }
              />

              {/* ================= DEFAULT ================= */}
              <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
          )}

          <InstallPrompt />
        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App