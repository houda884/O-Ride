import { supabase } from '../../../config/supabase'

export const requestRide = async (rideId, authUserId) => {

  // 1. Vérifier que authUserId est bien défini
  if (!authUserId) {
    throw new Error('Vous devez être connecté pour réserver.')
  }

  // 2. Récupérer l'ID interne du passager depuis la table users
  const { data: userData, error: userError } = await supabase
    .from('users')
    .select('id')
    .eq('auth_user_id', authUserId)
    .maybeSingle()

  if (userError) {
    console.error('Erreur recherche utilisateur:', userError)
    throw new Error('Erreur lors de la recherche du profil utilisateur.')
  }

  if (!userData) {
    throw new Error('Profil introuvable. Veuillez compléter votre inscription.')
  }

  // 3. Vérifier qu'une demande n'existe pas déjà
  const { data: dejaExiste } = await supabase
    .from('requests')
    .select('id')
    .eq('ride_id', rideId)
    .eq('passenger_id', userData.id)
    .maybeSingle()

  if (dejaExiste) {
    throw new Error('Vous avez déjà envoyé une demande pour ce trajet.')
  }

  // 4. Créer la demande de réservation
  const { error: insertError } = await supabase
    .from('requests')
    .insert({
      ride_id: rideId,
      passenger_id: userData.id,
      status: 'pending',
      seats_requested: 1,
      payment_method: 'cash',
      payment_status: 'pending',
      whatsapp_requested: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    })

  if (insertError) {
    console.error('Erreur insertion:', insertError)
    throw new Error('Impossible de créer la demande : ' + insertError.message)
  }
}
