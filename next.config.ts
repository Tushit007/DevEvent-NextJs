import type { NextConfig } from "next";
import path from 'path'
const nextConfig: NextConfig = {
  //  reactCompiler:true,
  experimental:{
    turbopackFileSystemCacheForDev: true,
  },
    turbopack: {
      // This tells Turbopack to isolate its root scanning strictly to this project folder
      root: path.join(__dirname),
    },
};

export default nextConfig;
