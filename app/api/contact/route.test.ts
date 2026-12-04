import { describe, it, expect, beforeEach, vi } from 'vitest';
import { CONTACT_BUDGETS } from '@/lib/contact';

const sendMock = vi.fn();
vi.mock('resend', () => ({
  Resend: class {
    emails = { send: sendMock };
  },
}));

import { POST } from './route';
import { __resetRateLimit } from '@/lib/rate-limit';

const valid = {
  name: 'Pat Rivera',
  email: 'owner@example.com',
  business: 'Rivera Plumbing',
  services: ['New website', 'Local SEO'],
  budget: CONTACT_BUDGETS[1],
  message: 'Need it before spring.',
};

function req(body: unknown, ip = '1.2.3.4') {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': ip },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  __resetRateLimit();
  sendMock.mockReset();
  vi.stubEnv('RESEND_API_KEY', 'test-key');
  vi.stubEnv('LEAD_FROM_EMAIL', 'site@mgrtechsolutionsinc.com');
});

describe('POST /api/contact', () => {
  it('sends the enquiry with business, services and budget, replying to the sender', async () => {
    sendMock.mockResolvedValue({ data: { id: 'abc' }, error: null });
    const res = await POST(req({ ...valid, phone: '774-555-0100' }));
    expect(res.status).toBe(200);
    const sent = sendMock.mock.calls[0][0];
    expect(sent.replyTo).toBe('owner@example.com');
    expect(sent.subject).toBe('Enquiry: Pat Rivera, Rivera Plumbing (New website, Local SEO)');
    expect(sent.text).toContain('Business:   Rivera Plumbing');
    expect(sent.text).toContain('Phone:      774-555-0100');
    expect(sent.text).toContain(`Budget:     ${CONTACT_BUDGETS[1]}`);
  });

  it('accepts just a name and an email', async () => {
    sendMock.mockResolvedValue({ data: { id: 'abc' }, error: null });
    const res = await POST(req({ name: 'Pat', email: 'pat@example.com', budget: '', website: '' }));
    expect(res.status).toBe(200);
    const text = sendMock.mock.calls[0][0].text as string;
    expect(text).toContain('Interested: (none picked)');
    expect(text).toContain('Budget:     (not given)');
  });

  it('rejects a missing email with a field error', async () => {
    const res = await POST(req({ ...valid, email: '' }));
    expect(res.status).toBe(400);
    expect((await res.json()).errors.email).toBeTruthy();
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('rejects a service or budget that is not offered', async () => {
    expect((await POST(req({ ...valid, services: ['Hacking'] }))).status).toBe(400);
    expect((await POST(req({ ...valid, budget: 'Under $200' }))).status).toBe(400);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('rejects a website that is not a web address', async () => {
    const res = await POST(req({ ...valid, website: 'not a site' }));
    expect(res.status).toBe(400);
  });

  it('drops honeypot fills silently without sending', async () => {
    const res = await POST(req({ ...valid, hp_ref: 'bot fill' }));
    expect(res.status).toBe(200);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('returns 503 and does not claim success when the send fails', async () => {
    sendMock.mockResolvedValue({ data: null, error: { message: 'boom' } });
    const res = await POST(req(valid));
    expect(res.status).toBe(503);
    expect((await res.json()).ok).toBe(false);
  });
});
