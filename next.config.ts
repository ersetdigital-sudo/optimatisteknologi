import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // project ini berada di dalam home directory, jadi root Turbopack dipatok agar
  // tidak ikut memindai package-lock milik folder home
  turbopack: {
    root: path.resolve("."),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        // Gambar QRIS dari admin tersimpan di Storage project Supabase milik toko ini.
        hostname: new URL(process.env.NEXT_PUBLIC_SUPABASE_URL || "https://ztxalvzzprslxdwatibe.supabase.co").hostname,
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
