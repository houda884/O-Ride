export default function RideCard({
  ride,
  cities,
  neighborhoods,
  onRequest,
  showRequestButton = true
}) {
  const departureCity = cities.find(c => c.id === ride.departure_city_id)
  const arrivalCity = cities.find(c => c.id === ride.arrival_city_id)

  const departureNeighborhood = neighborhoods.find(
    n => n.id === ride.departure_neighborhood_id
  )

  const arrivalNeighborhood = neighborhoods.find(
    n => n.id === ride.arrival_neighborhood_id
  )

  return (
    <div className="card" style={{ marginBottom: '12px' }}>

      <h3 style={{ margin: 0, color: 'var(--primary)' }}>
        {departureCity?.name} → {arrivalCity?.name}
      </h3>

      <p style={{ margin: '8px 0', color: 'var(--text-light)' }}>
        <strong>Départ :</strong>{' '}
        {departureNeighborhood?.name}, {departureCity?.name}
      </p>

      <p style={{ margin: '8px 0', color: 'var(--text-light)' }}>
        <strong>Arrivée :</strong>{' '}
        {arrivalNeighborhood?.name}, {arrivalCity?.name}
      </p>

      <p style={{ margin: '6px 0' }}>
        <strong>Date et heure :</strong>{' '}
        {new Date(ride.departure_datetime).toLocaleString()}
      </p>

      <p style={{ margin: '6px 0' }}>
        <strong>Places disponibles :</strong> {ride.available_seats}
      </p>

      {/* ✅ ONLY SHOW BUTTON WHEN ALLOWED */}
      {showRequestButton && (
        <div style={{ marginTop: '12px' }}>
          <button
            className="button-primary"
            onClick={() => onRequest(ride.id)}
          >
            Demander une place
          </button>
        </div>
      )}

    </div>
  )
}