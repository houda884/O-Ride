import { supabase } from '../lib/supabaseClient';

export const searchRides = async ({ departure, destination, time }) => {
  let query = supabase
    .from('rides')
    .select('*')
    .gt('available_seats', 0);

  if (departure) {
    query = query.ilike('departure_city', `%${departure}%`);
  }

  if (destination) {
    query = query.ilike('destination_city', `%${destination}%`);
  }

  if (time) {
    const selected = new Date(time);

    const start = new Date(selected);
    start.setHours(start.getHours() - 2);

    const end = new Date(selected);
    end.setHours(end.getHours() + 2);

    query = query
      .gte('departure_time', start.toISOString())
      .lte('departure_time', end.toISOString());
  }

  const { data, error } = await query.order('departure_time', { ascending: true });

  if (error) throw error;

  return data;
};