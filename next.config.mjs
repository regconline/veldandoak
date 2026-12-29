

const supabaseHost = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/^https?:\/\//, "").replace(/\/.*$/, "");

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://*.supabase.co https://www.google-analytics.com https://*.googleusercontent.com`,
  `media-src 'self' blob: https://*.supabase.co`,
  `connect-src 'self' https://*.supabase.co wss://*.supabase.co https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com`,
  "font-src 'self' data:",
  "frame-src https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: supabaseHost ? [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/**" }] : [],
  },
  async redirects() {
    // Shoot-based services were withdrawn on 27 Dec 2026. On 29 Dec 2026 the separate AI video,
    // social media and ads packages were replaced by three packages on /packages.
    return [
      { source: "/services/:slug", destination: "/services", permanent: false },
      { source: "/ai-video-ads/construction", destination: "/construction", permanent: true },
      { source: "/ai-video-ads/solar", destination: "/solar", permanent: true },
      { source: "/ai-video-ads", destination: "/packages#video-adverts", permanent: false },
      { source: "/ai-video-ads/:path*", destination: "/packages", permanent: false },
      { source: "/social-media", destination: "/packages", permanent: false },
    ];
  },
  async headers() {
    return [
      // Keep the *.vercel.app copies of the site out of search results; only www.veldandoak.co.za should rank.
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
};

export default nextConfig;
