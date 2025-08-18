export const getQueryParam = (name: string) => {
  const match = window.location.search.match(new RegExp(`[?&]${name}=([^&]*)`))
  return match ? decodeURIComponent(match[1]) : null
}
