import { beforeEach, describe, expect, it, vi } from 'vitest';

const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { rpc } }));

import { recordSessionGenerated } from './anonymousUsage';

describe('anonymous usage recording', () => {
  beforeEach(() => rpc.mockReset());

  it('records only the generated-session total with no identifying payload', async () => {
    rpc.mockResolvedValue({ data: null, error: null });
    await recordSessionGenerated();
    expect(rpc).toHaveBeenCalledTimes(1);
    expect(rpc).toHaveBeenCalledWith('record_session_generated');
  });

  it('never interrupts planning when the usage service returns an error', async () => {
    rpc.mockResolvedValue({ data: null, error: new Error('unavailable') });
    await expect(recordSessionGenerated()).resolves.toBeUndefined();
  });
});
