import { supabase } from '@/integrations/supabase/client';

/** Records a total only: no account, device, IP or coaching content is attached. */
export async function recordSessionGenerated() {
  try {
    await supabase.rpc('record_session_generated');
  } catch {
    // Usage measurement must never interrupt session planning.
  }
}
