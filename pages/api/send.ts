import type { NextApiRequest, NextApiResponse } from 'next';

import { Resend } from 'resend';
import AdCodeRequestEmail from '../../emails/ad-code/email';
import { AD_CODE_LIMITS } from '../../src/adCodeLimits';

const resend = new Resend(process.env.RESEND_API_KEY);

export const config = {
  api: { bodyParser: { sizeLimit: '64kb' } },
};

// Returns the trimmed text, or '' if it isn't usable.
const cleanText = (value: unknown, maxLength: number) => {
  const text = typeof value === 'string' ? value.trim() : '';
  return text.length <= maxLength ? text : '';
};

const cleanUrl = (value: unknown) => {
  const url = cleanText(value, AD_CODE_LIMITS.url);
  return /^https?:\/\//i.test(url) && URL.canParse(url) ? url : '';
};

// Returns only the fields we expect, or null if any are missing or invalid.
const parseRequest = (body: any) => {
  const company = cleanText(body?.company, AD_CODE_LIMITS.company);
  const details = cleanText(body?.details, AD_CODE_LIMITS.details);
  const videoLinks: string[] = Array.isArray(body?.videoLinks)
    ? body.videoLinks.map((link: any) => cleanUrl(link?.url))
    : [];

  const isValid =
    company &&
    details &&
    videoLinks.length > 0 &&
    videoLinks.length <= AD_CODE_LIMITS.videoLinks &&
    videoLinks.every(Boolean);
  return isValid ? { company, details, videoLinks } : null;
};

// Browsers always send Origin on a POST, so this blocks other websites.
const isSameOrigin = ({ headers: { origin, host } }: NextApiRequest) =>
  origin === `https://${host}` || origin === `http://${host}`;

// Held in memory, so each server instance counts separately and a restart
// resets it. It slows down casual abuse but is not a hard limit.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const requestCounts = new Map<string, number>();
let windowStart = Date.now();

const isRateLimited = (req: NextApiRequest) => {
  if (Date.now() - windowStart > RATE_WINDOW_MS) {
    requestCounts.clear();
    windowStart = Date.now();
  }
  // Vercel overwrites this header, so clients can't fake it there.
  const ip = String(req.headers['x-forwarded-for']);
  const count = (requestCounts.get(ip) ?? 0) + 1;
  requestCounts.set(ip, count);
  return count > RATE_LIMIT;
};

export default async function send(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!isSameOrigin(req)) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  const request = parseRequest(req.body);
  if (!request) {
    return res.status(400).json({ error: 'Invalid request' });
  }
  if (isRateLimited(req)) {
    return res.status(429).json({ error: 'Too many requests' });
  }

  const { error } = await resend.emails.send({
    from: 'Ad Code Requests <noreply@kristensvintagehome.com>',
    to: ['jordankimsey@gmail.com', 'kristensvintagehome@gmail.com'],
    subject: 'Ad Code Request',
    react: AdCodeRequestEmail(request),
  });
  if (error) {
    // Log the reason here, but keep provider details out of the response.
    console.error('Failed to send ad code request:', error);
    return res.status(502).json({ error: 'Could not send request' });
  }

  return res.status(200).json({ ok: true });
}
