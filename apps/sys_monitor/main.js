'use strict';

var fs = require('fs');
var path = require('path');

var ALAKINA_BRAND = {
  title: 'Alakina BMW',
  subtitle: 'Alakina BMW Duhok - Service, Diagnostics & Coding',
  whatsapp: ['07506258000', '07504208888'],
  socialHandle: 'alakina_bmw',
  assets: {
    logo: 'alakina.png',
    instagram: 'insta.png',
    tiktok: 'tiktok.png'
  }
};

function resolveAssetPath(fileName) {
  var fullPath = path.join(__dirname, fileName);
  if (fs.existsSync(fullPath)) {
    return fullPath;
  }
  return fileName;
}

function tryRequireLocal(relPath) {
  try {
    return require(relPath);
  } catch (err) {
    return null;
  }
}

function getBrandInfo() {
  return {
    title: ALAKINA_BRAND.title,
    subtitle: ALAKINA_BRAND.subtitle,
    whatsapp: ALAKINA_BRAND.whatsapp.slice(),
    socialHandle: ALAKINA_BRAND.socialHandle,
    logoPath: resolveAssetPath(ALAKINA_BRAND.assets.logo),
    instagramPath: resolveAssetPath(ALAKINA_BRAND.assets.instagram),
    tiktokPath: resolveAssetPath(ALAKINA_BRAND.assets.tiktok)
  };
}

function init(ctx) {
  var procsMod = tryRequireLocal('./procs');
  var sampleMod = tryRequireLocal('./sample');
  var info = getBrandInfo();

  if (ctx && typeof ctx.setBrand === 'function') {
    ctx.setBrand(info);
  }

  return {
    brand: info,
    procs: procsMod,
    sample: sampleMod
  };
}

var booted = init(
  typeof global !== 'undefined' && global.__MGU_APP_HOST__
    ? global.__MGU_APP_HOST__
    : null
);

module.exports = booted;
module.exports.init = init;
module.exports.getBrandInfo = getBrandInfo;
module.exports.ALAKINA_BRAND = ALAKINA_BRAND;
