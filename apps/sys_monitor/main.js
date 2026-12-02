'use strict';

var fs = require('fs');
var path = require('path');

var BRAND_INFO = {
  title: 'Alakina BMW',
  location: 'Duhok - Service, Diagnostics & Coding',
  whatsappPrimary: '07506258000',
  whatsappSecondary: '07504208888',
  handle: 'alakina_bmw',
  assets: {
    logo: 'alakina.png',
    instagram: 'insta.png',
    tiktok: 'tiktok.png'
  }
};

function resolveAssetPath(fileName) {
  var candidate = path.join(__dirname, fileName);
  if (fs.existsSync(candidate)) {
    return candidate;
  }
  return fileName;
}

function getScreenPayload() {
  return {
    title: BRAND_INFO.title,
    subtitle: BRAND_INFO.location,
    whatsapp: [BRAND_INFO.whatsappPrimary, BRAND_INFO.whatsappSecondary],
    socialHandle: BRAND_INFO.handle,
    logoPath: resolveAssetPath(BRAND_INFO.assets.logo),
    instagramQrPath: resolveAssetPath(BRAND_INFO.assets.instagram),
    tiktokQrPath: resolveAssetPath(BRAND_INFO.assets.tiktok)
  };
}

module.exports = {
  BRAND_INFO: BRAND_INFO,
  resolveAssetPath: resolveAssetPath,
  getScreenPayload: getScreenPayload
};
