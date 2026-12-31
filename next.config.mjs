/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images:{
    remotePatterns:[
      {
        protocol:'https',
        hostname:'www.themealdb.com',
        pathname:'/images/media/**',
        search:"",
      },
      {
        protocol:'https',
        hostname:'randomuser.me',
        pathname:'/api/portraits/**',
        search:"",
      },
    ],
  },
  async redirects(){
    return[
      {
        source:'/food-details/:id',
        destination:'/foods/',
        permanent:true
      }
    ]
  }
};

export default nextConfig;
