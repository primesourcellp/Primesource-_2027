export default {
  trailingSlash: true,
  images: {
    unoptimized: true
  },

  // Lets phones and tablets on your Wi-Fi use the dev server (npm run dev).
  // Without this, Next.js blocks its scripts for anything that is not localhost,
  // so buttons like the mobile menu do nothing when you open the site on a phone.
  // Only affects `next dev`; the built site is not changed.
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '172.*.*.*', '*.local']
}
