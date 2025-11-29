const { i18n } = require('./next-i18next.config');

module.exports = {
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en'
  },
  images: {
    domains: ['res.cloudinary.com', 'platform-lookaside.fbsbx.com', 'shippo-static.s3.amazonaws.com']
  },
  productionBrowserSourceMaps: true,
  // async rewrites() {
  //   return [
  //     {
  //       source: '/api/generate-barcodes',
  //       destination: '/api/barcodes/generate'
  //     }
  //   ];
  // },
  webpack(config) {
    config.module.rules.push({
      test: /\.ya?ml$/,
      type: 'json',
      use: 'yaml-loader'
    });
    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: '@svgr/webpack'
        }
      ]
    });
    return config;
  }
};