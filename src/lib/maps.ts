/**
 * Builds a clean Google Maps search URL from a verified location name.
 * Never invents latitude/longitude coordinates.
 */
export function buildGoogleMapsSearchUrl(locationQuery: string): string {
  const params = new URLSearchParams({
    api: "1",
    query: locationQuery,
  });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}
