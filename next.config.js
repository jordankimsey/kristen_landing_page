/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Bundle dependencies for the server so MUI and Emotion share one instance.
  // Otherwise server and client class names differ and hydration fails.
  bundlePagesRouterDependencies: true,
}

module.exports = nextConfig
