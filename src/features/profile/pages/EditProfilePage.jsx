import { useState, useEffect } from 'react'
import { supabase } from '../../../config/supabase'
import { useAuth } from '../../auth/context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function EditProfilePage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({})

  useEffect(() => {
    const fetchProfile = async () => {
      const { data } = await supabase
        .from('users')
        .select('*')
        .eq('auth_user_id', user.id)
        .single()

      if (data) {
        setForm(data)
      }
    }

    fetchProfile()
  }, [])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleSubmit = async () => {
    await supabase
      .from('users')
      .update(form)
      .eq('auth_user_id', user.id)

    alert("Profile updated")
    navigate('/dashboard')
  }

  return (
    <div style={{ maxWidth: "450px", margin: "auto", padding: "20px" }}>
      <h2>Edit Profile</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>

        <input name="full_name" value={form.full_name || ''} onChange={handleChange} />
        <input name="phone" value={form.phone || ''} onChange={handleChange} />

        <label>
          <input
            type="checkbox"
            name="is_driver"
            checked={form.is_driver || false}
            onChange={handleChange}
          />
          Driver
        </label>

        <input name="vehicle_brand" placeholder="Vehicle Brand" value={form.vehicle_brand || ''} onChange={handleChange} />
        <input name="vehicle_model" placeholder="Vehicle Model" value={form.vehicle_model || ''} onChange={handleChange} />
        <input name="vehicle_color" placeholder="Vehicle Color" value={form.vehicle_color || ''} onChange={handleChange} />
        <input name="vehicle_plate" placeholder="Plate" value={form.vehicle_plate || ''} onChange={handleChange} />

        <button onClick={handleSubmit}>Save Changes</button>

      </div>
    </div>
  )
}