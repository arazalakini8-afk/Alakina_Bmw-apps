'use strict';

var fs = require('fs');
var path = require('path');

var ALAKINA_CONFIG = {
  brandName: 'Alakina BMW',
  tagline: 'Alakina BMW Duhok - Service, Diagnostics & Coding',
  whatsapp: ['07506258000', '07504208888'],
  socialHandle: 'alakina_bmw',
  assets: {
    logo: 'alakina.png',
    instagram: 'insta.png',
    tiktok: 'tiktok.png'
  }
};

function resolveAsset(fileName) {
  var fullPath = path.join(__dirname, fileName);
  if (fs.existsSync(fullPath)) {
    return fullPath;
  }
  return fileName;
}

function getAppViewModel() {
  return {
    title: ALAKINA_CONFIG.brandName,
    subtitle: ALAKINA_CONFIG.tagline,
    whatsappNumbers: ALAKINA_CONFIG.whatsapp,
    handle: ALAKINA_CONFIG.socialHandle,
    logoAsset: resolveAsset(ALAKINA_CONFIG.assets.logo),
    instaAsset: resolveAsset(ALAKINA_CONFIG.assets.instagram),
    tiktokAsset: resolveAsset(ALAKINA_CONFIG.assets.tiktok)
  };
}

function createApp(host) {
  var state = {
    view: getAppViewModel(),
    active: false
  };

  function start() {
    state.active = true;
    state.view = getAppViewModel();
    if (host && typeof host.onReady === 'function') {
      host.onReady(state.view);
    }
    return state.view;
  }

  function stop() {
    state.active = false;
  }

  return {
    start: start,
    stop: stop,
    getState: function () {
      return state;
    }
  };
}

module.exports = createApp;
module.exports.createApp = createApp;
module.exports.getAppViewModel = getAppViewModel;
module.exports.ALAKINA_CONFIG = ALAKINA_CONFIG;
