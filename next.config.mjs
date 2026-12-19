/** @type {import('next').NextConfig} */
export default {
  experimental: {
    // Keep pages you just visited for a minute, so going back and forth is instant.
    // Saving a rating, note or log refreshes them straight away.
    staleTimes: { dynamic: 60 },
  },
};
