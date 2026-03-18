import { supabase } from '@/lib/supabase/client';

export async function getVetByName(name: string) {
  console.log('will search', name);

  const { data, error } = await supabase
    .from('veterinaries')
    .select('*')
    .eq('name', name)
    .maybeSingle();

  if (error) throw error;

  return data;
}