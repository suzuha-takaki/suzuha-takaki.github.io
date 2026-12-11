// Relative links and links to this site's origin stay in the current tab.
export function externalLinkAttributes(href: string, site: URL | undefined) {
  try {
    const base = site ?? new URL('https://example.com');
    const url = new URL(href, base);
    if ((url.protocol === 'https:' || url.protocol === 'http:') && url.origin !== base.origin) {
      return { target: '_blank', rel: 'noopener noreferrer' };
    }
  } catch {
    // Leave invalid or non-web links unchanged.
  }
  return {};
}
