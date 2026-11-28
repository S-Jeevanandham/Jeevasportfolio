/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/portfolio" : "";

const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: isProd ? "/portfolio/" : "",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_EMAILJS_SERVICE_ID:
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ||
      process.env.REACT_APP_EMAILJS_SERVICE_ID ||
      "",
    NEXT_PUBLIC_EMAILJS_TEMPLATE_ID:
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ||
      process.env.REACT_APP_EMAILJS_TEMPLATE_ID ||
      "",
    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY:
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ||
      process.env.REACT_APP_EMAILJS_PUBLIC_KEY ||
      "",
  },
};

export default nextConfig;
