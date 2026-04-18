import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Family {
  id: string;
  name: string;
  animal: string;
  color: string;
  members: string[];
  visited_countries: string[];
}

export async function getPassword(): Promise<string | null> {
  const { data } = await supabase
    .from('app_config')
    .select('value')
    .eq('key', 'password')
    .maybeSingle();
  return data?.value ?? null;
}

export async function getFamilies(): Promise<Family[]> {
  const { data } = await supabase
    .from('families')
    .select('*')
    .order('created_at');
  return data ?? [];
}

export async function updateFamilyCountries(id: string, visited_countries: string[]): Promise<void> {
  await supabase
    .from('families')
    .update({ visited_countries })
    .eq('id', id);
}
