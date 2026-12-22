import { createClient } from 'npm:@supabase/supabase-js@2';
import { z } from 'npm:zod@3.25.76';
import { authenticateCronRequest } from '../_shared/cron-auth.ts';
import { inactiveForTwelveMonths } from './retention.ts';

const Body = z.object({ kind: z.literal('daily') }).strict();
const PAGE_SIZE = 1000;

Deno.serve(async (request) => {
  const authFailure = authenticateCronRequest(request);
  if (authFailure) return authFailure;

  if (request.method !== 'POST') return Response.json({ error: 'Method not allowed' }, { status: 405 });
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: 'Invalid request' }, { status: 400 });

  const url = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !serviceKey) return Response.json({ error: 'Service unavailable' }, { status: 500 });

  try {
    const admin = createClient(url, serviceKey);
    const inactive = [];
    let page = 1;

    while (true) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: PAGE_SIZE });
      if (error) throw error;
      inactive.push(...data.users.filter((account) => inactiveForTwelveMonths(account)));
      if (data.users.length < PAGE_SIZE) break;
      page += 1;
    }

    let deleted = 0;
    for (const account of inactive) {
      // These are eligible for permanent deletion. Remove coaching data first;
      // a temporary auth failure can then be retried by the next daily run.
      for (const table of ['ai_generation_log', 'session_reflections', 'training_sessions', 'teams', 'profiles'] as const) {
        const { error } = await admin.from(table).delete().eq('user_id', account.id);
        if (error) throw error;
      }
      const { error } = await admin.auth.admin.deleteUser(account.id);
      if (error) throw error;
      deleted += 1;
    }

    return Response.json({ success: true, deleted });
  } catch (error) {
    console.error('Inactive account clean-up failed', error);
    return Response.json({ error: 'Clean-up failed' }, { status: 500 });
  }
});
