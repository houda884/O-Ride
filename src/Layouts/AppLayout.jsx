import useOnlineStatus from '../hooks/useOnlineStatus'
import Offline from '../components/Offline'

export default function AppLayout({ children }) {
  const isOnline = useOnlineStatus()

  return (
    <div style={{
      backgroundColor: '#f5f6f8',
      minHeight: '100vh',
      fontFamily: 'Segoe UI, Arial, sans-serif'
    }}>

      {/* NAVBAR */}
      <div style={{
        backgroundColor: 'white',
        padding: '15px 30px',
        borderBottom: '1px solid #e0e0e0',
        fontWeight: 'bold',
        color: '#FF7900',
        fontSize: '18px'
      }}>
        Orange Carpooling
      </div>

      {/* OFFLINE MODE */}
      {!isOnline && (
        <div style={{
          backgroundColor: '#ff6b6b',
          color: 'white',
          padding: '10px',
          textAlign: 'center'
        }}>
          ⚠️ Vous êtes hors ligne
        </div>
      )}

      {/* PAGE CONTENT */}
      <div style={{
        maxWidth: '900px',
        margin: '30px auto',
        padding: '0 20px'
      }}>
        {!isOnline ? <Offline /> : children}
      </div>

    </div>
  )
}