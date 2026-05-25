export default function SearchForm({
  form,
  handleChange,
  handleSubmit,
  cities,
  depNeighborhoods,
  arrNeighborhoods,
  fetchNeighborhoods
}) {
  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>

      <label>Ville de départ</label>
      <select
        name="departure_city_id"
        value={form.departure_city_id}
        onChange={(e) => {
          handleChange(e)
          fetchNeighborhoods(e.target.value, 'departure')
        }}
      >
        <option value="">Choisir une ville</option>
        {cities.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <label>Quartier de départ (optionnel)</label>
      <select
        name="departure_neighborhood_id"
        value={form.departure_neighborhood_id}
        onChange={handleChange}
      >
        <option value="">Tous les quartiers</option>
        {depNeighborhoods.map(n => (
          <option key={n.id} value={n.id}>{n.name}</option>
        ))}
      </select>

      <label>Ville d’arrivée</label>
      <select
        name="arrival_city_id"
        value={form.arrival_city_id}
        onChange={(e) => {
          handleChange(e)
          fetchNeighborhoods(e.target.value, 'arrival')
        }}
      >
        <option value="">Choisir une ville</option>
        {cities.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <label>Quartier d’arrivée (optionnel)</label>
      <select
        name="arrival_neighborhood_id"
        value={form.arrival_neighborhood_id}
        onChange={handleChange}
      >
        <option value="">Tous les quartiers</option>
        {arrNeighborhoods.map(n => (
          <option key={n.id} value={n.id}>{n.name}</option>
        ))}
      </select>

      <label>Date et heure (approx.)</label>
      <input
        type="datetime-local"
        name="departure_datetime"
        value={form.departure_datetime}
        onChange={handleChange}
      />

      <button type="submit">Rechercher</button>
    </form>
  )
}