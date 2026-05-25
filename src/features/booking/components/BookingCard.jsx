import { useState } from 'react'
import { useAuth } from '../../auth/context/AuthContext'
import { requestRide } from '../services/bookingService'
import './BookingCard.css'

export default function BookingCard({ ride }) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [envoye, setEnvoye] = useState(false)

  async function handleReserver() {
    setLoading(true)
    try {
      await requestRide(ride.id, user.id)
      setEnvoye(true)
    } catch (err) {
      alert('Erreur : ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="booking-card">
      <div className="booking-card__infos">
        <p><span className="booking-card__label">Départ :</span> {ride.departure}</p>
        <p><span className="booking-card__label">Destination :</span> {ride.destination}</p>
        <p><span className="booking-card__label">Date :</span> {ride.date_time}</p>
        <p><span className="booking-card__label">Places disponibles :</span> {ride.seats}</p>
        <p><span className="booking-card__label">Prix :</span> {ride.price} MAD</p>
      </div>

      {envoye ? (
        <p className="booking-card__success">
          ✅ Demande envoyée ! En attente du conducteur.
        </p>
      ) : (
        <button
          onClick={handleReserver}
          disabled={loading}
          className="booking-card__btn"
        >
          {loading ? 'Envoi en cours...' : 'Réserver ce trajet'}
        </button>
      )}
    </div>
  )
}
