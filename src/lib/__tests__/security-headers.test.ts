import { readFileSync } from 'fs';
import { join } from 'path';

// Limit from https://developers.cloudflare.com/pages/configuration/headers/
const CLOUDFLARE_MAX_LINE_LENGTH = 2000;

const lines = readFileSync(join(process.cwd(), 'public/_headers'), 'utf8')
  .split('\n')
  .filter((line) => line.trim() !== '' && !line.startsWith('#'));

describe('public/_headers', () => {
  it('has one rule that covers every path', () => {
    expect(lines.filter((line) => !line.startsWith(' '))).toEqual(['/*']);
  });

  it.each([
    ['Content-Security-Policy', /^default-src 'self'; .*frame-ancestors 'none'/],
    ['X-Frame-Options', /^DENY$/],
    ['X-Content-Type-Options', /^nosniff$/],
    ['Referrer-Policy', /^origin-when-cross-origin$/],
    ['Permissions-Policy', /^camera=\(\), microphone=\(\), geolocation=\(\)$/],
  ])('sets %s', (name, value) => {
    const line = lines.find((entry) => entry.trim().startsWith(`${name}: `));
    expect(line?.trim().slice(name.length + 2)).toMatch(value);
  });

  it('stays under the Cloudflare line length limit', () => {
    lines.forEach((line) => expect(line.length).toBeLessThanOrEqual(CLOUDFLARE_MAX_LINE_LENGTH));
  });
});
