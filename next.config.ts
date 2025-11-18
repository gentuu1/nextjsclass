import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images:{
   remotePatterns:[
    {
      protocol:'https',
      hostname:'imsges.unsplash'
    },
    {
      protocol:'https',
      hostname:''
    }
   ]
  }
};

export default nextConfig;
