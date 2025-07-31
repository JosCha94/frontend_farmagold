import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "https",
        hostname: "drogueriadicar.com.pe",
      },
      {
        protocol: "https",
        hostname: "i.postimg.cc",
      },
      {
        protocol: "http", // El protocolo de tu servidor Laravel
        hostname: "localhost", // El hostname de tu servidor Laravel
        port: "8000", // El puerto de tu servidor Laravel
        pathname: "/storage/**", // La ruta específica donde Laravel sirve los archivos públicos
      },
    ],
  },
};

export default nextConfig;
