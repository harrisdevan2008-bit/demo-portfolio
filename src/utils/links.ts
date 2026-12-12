/**
 * Checks whether a configured URL is a real external/mailto/tel link
 * rather than an unfilled [PLACEHOLDER: ...] token.
 */
export function isConfiguredUrl(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.includes('[PLACEHOLDER')) return false;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('#')
  );
}

/**
 * Checks whether a video embed ID is a real ID rather than a placeholder token.
 */
export function isConfiguredEmbedId(embedId?: string): embedId is string {
  if (!embedId) return false;
  const trimmed = embedId.trim();
  return trimmed.length > 0 && !trimmed.includes('[PLACEHOLDER');
}
