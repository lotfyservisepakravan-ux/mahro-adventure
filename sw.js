/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-b1bafff1'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": null
  }, {
    "url": "pwa-512x512.png",
    "revision": "a610cdcc6ba68f1dbf0f321ec3086160"
  }, {
    "url": "pwa-192x192.png",
    "revision": "f4aa91a696a83139c553421506656e27"
  }, {
    "url": "index.html",
    "revision": "5968fbab5c052304b6ae0a01a69dc880"
  }, {
    "url": "icon.svg",
    "revision": "7fffc8fedb6fb8dd85ac43db62f1bd4a"
  }, {
    "url": "favicon.ico",
    "revision": "a25404824cc904a99e3ad8ce2bf1b6e7"
  }, {
    "url": "apple-touch-icon.png",
    "revision": null
  }, {
    "url": "src/assets/images/mahro_app_icon_1797336545105.jpg",
    "revision": "8043dbaece601c5f2ad9c991a26c49b0"
  }, {
    "url": "src/assets/images/land_wonder_forest_1797239705387.jpg",
    "revision": "f3b96795d9625a9f80e9d09a5af354f1"
  }, {
    "url": "src/assets/images/land_tech_city_1797239706472.jpg",
    "revision": "52c8aecc5158bbd226d4926632386094"
  }, {
    "url": "src/assets/images/land_numbers_island_1797239706707.jpg",
    "revision": "f63d291a6d76492def1d218e545b4530"
  }, {
    "url": "src/assets/images/land_knowledge_castle_1797239702257.jpg",
    "revision": "f39ae039129610a08eab4a0bc3019f23"
  }, {
    "url": "src/assets/images/land_english_city_1797239706587.jpg",
    "revision": "2244b58740ec9111730b2a1cf7fd1b71"
  }, {
    "url": "src/assets/images/land_adventure_realm_1797239704172.jpg",
    "revision": "3bdc70d815dd880f3ac06960e746fb19"
  }, {
    "url": "models/puppy.glb",
    "revision": "bb945fe16ffcb8dbf45124050c0e16ae"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/webAudioMainBus-CESvjiWo.js",
    "revision": null
  }, {
    "url": "assets/webAudioBus-CPff5EiW.js",
    "revision": null
  }, {
    "url": "assets/volumetricLightingRenderVolume.vertex-DU1HmWaU.js",
    "revision": null
  }, {
    "url": "assets/volumetricLightingRenderVolume.vertex-BmiQyNzq.js",
    "revision": null
  }, {
    "url": "assets/volumetricLightingRenderVolume.fragment-CcbkDR0U.js",
    "revision": null
  }, {
    "url": "assets/volumetricLightingRenderVolume.fragment-BkSnV-5e.js",
    "revision": null
  }, {
    "url": "assets/volumetricLightingBlendVolume.fragment-Dou_qGd7.js",
    "revision": null
  }, {
    "url": "assets/volumetricLightingBlendVolume.fragment-DU_0vWD6.js",
    "revision": null
  }, {
    "url": "assets/tgaTextureLoader-DAhkcDoT.js",
    "revision": null
  }, {
    "url": "assets/textureProcessor.fragment-DvXP3XkD.js",
    "revision": null
  }, {
    "url": "assets/textureProcessor.fragment-CCHaGn6v.js",
    "revision": null
  }, {
    "url": "assets/textureMerger.fragment-xUriV0oa.js",
    "revision": null
  }, {
    "url": "assets/textureMerger.fragment-BOIrsl4d.js",
    "revision": null
  }, {
    "url": "assets/subSurfaceScattering.fragment-JByRQTSi.js",
    "revision": null
  }, {
    "url": "assets/subSurfaceScattering.fragment--DdCPrxg.js",
    "revision": null
  }, {
    "url": "assets/selectionOutline.fragment-pUEBUeC0.js",
    "revision": null
  }, {
    "url": "assets/selectionOutline.fragment-D0bmRjMs.js",
    "revision": null
  }, {
    "url": "assets/selection.vertex-DbCRb5-1.js",
    "revision": null
  }, {
    "url": "assets/selection.vertex-BYA1qQR-.js",
    "revision": null
  }, {
    "url": "assets/selection.fragment-LysgYJoj.js",
    "revision": null
  }, {
    "url": "assets/selection.fragment-D3uqyxzx.js",
    "revision": null
  }, {
    "url": "assets/screenSpaceCurvature.fragment-DZzVPAj4.js",
    "revision": null
  }, {
    "url": "assets/rolldown-runtime-BLXQ4ufn.js",
    "revision": null
  }, {
    "url": "assets/pbrMaterialLoadingAdapter-hnKm8Oic.js",
    "revision": null
  }, {
    "url": "assets/openpbrMaterialLoadingAdapter-DAES5OL0.js",
    "revision": null
  }, {
    "url": "assets/oitFinalSimpleBlend.fragment-_HUmzgUN.js",
    "revision": null
  }, {
    "url": "assets/oitFinalSimpleBlend.fragment-S0-B4GUN.js",
    "revision": null
  }, {
    "url": "assets/noise.fragment-Dz0hbsnG.js",
    "revision": null
  }, {
    "url": "assets/noise.fragment-94a4yH47.js",
    "revision": null
  }, {
    "url": "assets/meshBlending.fragment-DcCZVLYr.js",
    "revision": null
  }, {
    "url": "assets/meshBlending.fragment-D0VPPCz6.js",
    "revision": null
  }, {
    "url": "assets/mesh.vertexData.functions-CD4JOR2q.js",
    "revision": null
  }, {
    "url": "assets/lod3D.fragment-BR7cedXF.js",
    "revision": null
  }, {
    "url": "assets/lod3D.fragment-BIVLIvoA.js",
    "revision": null
  }, {
    "url": "assets/land_wonder_forest_1797239705387-BA7Na2rV.jpg",
    "revision": null
  }, {
    "url": "assets/land_tech_city_1797239706472-CjSIpSKu.jpg",
    "revision": null
  }, {
    "url": "assets/land_numbers_island_1797239706707-BJeVs_1L.jpg",
    "revision": null
  }, {
    "url": "assets/land_knowledge_castle_1797239702257-Cw9Zy7kV.jpg",
    "revision": null
  }, {
    "url": "assets/land_english_city_1797239706587-BzdlgoJa.jpg",
    "revision": null
  }, {
    "url": "assets/land_adventure_realm_1797239704172-Dn3lwANV.jpg",
    "revision": null
  }, {
    "url": "assets/ktxTextureLoader-1KnoZJeQ.js",
    "revision": null
  }, {
    "url": "assets/index-C9n-Xzo5.css",
    "revision": null
  }, {
    "url": "assets/index-B0A0ajsr.js",
    "revision": null
  }, {
    "url": "assets/iblCopyVoxelBufferToGrid.compute-Dejl0l6g.js",
    "revision": null
  }, {
    "url": "assets/hdrTextureLoader-CW4GOVfS.js",
    "revision": null
  }, {
    "url": "assets/gsSortScatter.compute-86KVis-2.js",
    "revision": null
  }, {
    "url": "assets/gsSortScanSums.compute-DUenQzvz.js",
    "revision": null
  }, {
    "url": "assets/gsSortScanLocal.compute-BJ-Op0D5.js",
    "revision": null
  }, {
    "url": "assets/gsSortOutput.compute-BhI0EFBA.js",
    "revision": null
  }, {
    "url": "assets/gsSortKeys.compute-liksczwX.js",
    "revision": null
  }, {
    "url": "assets/gsSortCount.compute-DjUfb1pX.js",
    "revision": null
  }, {
    "url": "assets/gpuRenderParticles.vertex-Dga9Qmdj.js",
    "revision": null
  }, {
    "url": "assets/gpuRenderParticles.fragment-AhFSIrk0.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplattingVoxel.vertex-DwK30COU.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplattingVoxel.vertex-Bi6hz97_.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplattingVoxel.fragment-DgSu-ER6.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplattingVoxel.fragment-CMnvizgO.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplatting.vertex-DE9tL18l.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplatting.vertex-B7dMneMJ.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplatting.fragment-DHnuaPfq.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplatting.fragment-BlqSQwAV.js",
    "revision": null
  }, {
    "url": "assets/flowGraphUnsupportedInteractivityBlock-BeiEYD2N.js",
    "revision": null
  }, {
    "url": "assets/flowGraphPointerUpEventBlock.pure-NZJDQE9O.js",
    "revision": null
  }, {
    "url": "assets/flowGraphPointerMoveEventBlock.pure-BUUAeP-6.js",
    "revision": null
  }, {
    "url": "assets/flowGraphPointerDownEventBlock.pure-DAWCSpYW.js",
    "revision": null
  }, {
    "url": "assets/flowGraphObjectReferenceBlock-BMFW5ICG.js",
    "revision": null
  }, {
    "url": "assets/flowGraphGLTFDataProvider-ThzgLRDQ.js",
    "revision": null
  }, {
    "url": "assets/flowGraphEventReferenceBlock-C9j07hxr.js",
    "revision": null
  }, {
    "url": "assets/flowGraphDelayReferenceBlock-Cwn6kXbb.js",
    "revision": null
  }, {
    "url": "assets/flowGraphDebugBlock.pure-CVxvk4tO.js",
    "revision": null
  }, {
    "url": "assets/flowGraphCodeExecutionBlock-COPi5PYc.js",
    "revision": null
  }, {
    "url": "assets/envTextureLoader-fpj1VXP-.js",
    "revision": null
  }, {
    "url": "assets/ddsTextureLoader-B71uj43s.js",
    "revision": null
  }, {
    "url": "assets/dds.pure-BpISRqeZ.js",
    "revision": null
  }, {
    "url": "assets/basisTextureLoader-GGug0B39.js",
    "revision": null
  }, {
    "url": "assets/abstractAudioBus-CciNDuIf.js",
    "revision": null
  }, {
    "url": "assets/characters/mahro-official-reference.png",
    "revision": null
  }, {
    "url": "assets/aistudio/file_0000000035ec8210b3a61ec8c0751c16_d335a0dc.png",
    "revision": "c23e47d3ea023c204f2b9ee1fe85bec5"
  }, {
    "url": "manifest.webmanifest",
    "revision": "9e2cc6d8c0f4ab84e204790cdcc35ba1"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html"), {
    denylist: [/\/models\//, /\/assets\//, /\/src\/assets\//, /\/api\//, /\.zip$/]
  }));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 16,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/\/models\/.*\.(?:glb|gltf)$/i, new workbox.CacheFirst({
    "cacheName": "glb-models-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 16,
      maxAgeSeconds: 7776000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/\/(?:assets|src\/assets)\/.*/i, new workbox.StaleWhileRevalidate({
    "cacheName": "game-assets-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 40,
      maxAgeSeconds: 5184000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
