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
    "url": "index.html",
    "revision": "25191da03454487796bc42198de26db4"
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
    "url": "assets/webAudioMainBus-BUTaH56w.js",
    "revision": null
  }, {
    "url": "assets/webAudioBus-B9cHxPhS.js",
    "revision": null
  }, {
    "url": "assets/volumetricLightingRenderVolume.vertex-C7PKXfYu.js",
    "revision": null
  }, {
    "url": "assets/volumetricLightingRenderVolume.vertex-B2FIHjK_.js",
    "revision": null
  }, {
    "url": "assets/volumetricLightingRenderVolume.fragment-CE1chrrZ.js",
    "revision": null
  }, {
    "url": "assets/volumetricLightingRenderVolume.fragment-Bd7g0MzN.js",
    "revision": null
  }, {
    "url": "assets/volumetricLightingBlendVolume.fragment-iAu1pcbk.js",
    "revision": null
  }, {
    "url": "assets/volumetricLightingBlendVolume.fragment-YluYGxkr.js",
    "revision": null
  }, {
    "url": "assets/tgaTextureLoader-CkFpbOOG.js",
    "revision": null
  }, {
    "url": "assets/textureProcessor.fragment-_Oc7sbjq.js",
    "revision": null
  }, {
    "url": "assets/textureProcessor.fragment-C7a13K4I.js",
    "revision": null
  }, {
    "url": "assets/textureMerger.fragment-cJGe4xaK.js",
    "revision": null
  }, {
    "url": "assets/textureMerger.fragment-Cv3o21oY.js",
    "revision": null
  }, {
    "url": "assets/subSurfaceScattering.fragment-Tkg5W_HB.js",
    "revision": null
  }, {
    "url": "assets/subSurfaceScattering.fragment-CfdtrzZf.js",
    "revision": null
  }, {
    "url": "assets/selectionOutline.fragment-DXhwd93E.js",
    "revision": null
  }, {
    "url": "assets/selectionOutline.fragment-CcmZX2Ie.js",
    "revision": null
  }, {
    "url": "assets/selection.vertex-DXGs7zBZ.js",
    "revision": null
  }, {
    "url": "assets/selection.vertex-Coatfi-1.js",
    "revision": null
  }, {
    "url": "assets/selection.fragment-Bu71lviT.js",
    "revision": null
  }, {
    "url": "assets/selection.fragment-B6B8O7kw.js",
    "revision": null
  }, {
    "url": "assets/screenSpaceCurvature.fragment-BSZgqhY-.js",
    "revision": null
  }, {
    "url": "assets/rolldown-runtime-BLXQ4ufn.js",
    "revision": null
  }, {
    "url": "assets/pbrMaterialLoadingAdapter-C0s0g5SI.js",
    "revision": null
  }, {
    "url": "assets/openpbrMaterialLoadingAdapter-BDmboerm.js",
    "revision": null
  }, {
    "url": "assets/oitFinalSimpleBlend.fragment-BooJIlRk.js",
    "revision": null
  }, {
    "url": "assets/oitFinalSimpleBlend.fragment-BgAbsmB5.js",
    "revision": null
  }, {
    "url": "assets/noise.fragment-nGvhVe1x.js",
    "revision": null
  }, {
    "url": "assets/noise.fragment-DpBXcpvX.js",
    "revision": null
  }, {
    "url": "assets/meshBlending.fragment-Dge37jYi.js",
    "revision": null
  }, {
    "url": "assets/meshBlending.fragment-CR8dl73S.js",
    "revision": null
  }, {
    "url": "assets/mesh.vertexData.functions-CD4JOR2q.js",
    "revision": null
  }, {
    "url": "assets/lod3D.fragment-Dhrr4Brx.js",
    "revision": null
  }, {
    "url": "assets/lod3D.fragment-B1S5RZi5.js",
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
    "url": "assets/ktxTextureLoader-o6IIt05j.js",
    "revision": null
  }, {
    "url": "assets/index-Cd63CDLb.js",
    "revision": null
  }, {
    "url": "assets/index-C9n-Xzo5.css",
    "revision": null
  }, {
    "url": "assets/iblCopyVoxelBufferToGrid.compute-CXmLa7Bb.js",
    "revision": null
  }, {
    "url": "assets/hdrTextureLoader-CAtlILCV.js",
    "revision": null
  }, {
    "url": "assets/gsSortScatter.compute-KOCAS8FH.js",
    "revision": null
  }, {
    "url": "assets/gsSortScanSums.compute-I-F7hrUS.js",
    "revision": null
  }, {
    "url": "assets/gsSortScanLocal.compute-87o0bWZo.js",
    "revision": null
  }, {
    "url": "assets/gsSortOutput.compute-CmBmiwDz.js",
    "revision": null
  }, {
    "url": "assets/gsSortKeys.compute-CCul_FU7.js",
    "revision": null
  }, {
    "url": "assets/gsSortCount.compute-CJTwwyVA.js",
    "revision": null
  }, {
    "url": "assets/gpuRenderParticles.vertex-Ci9qaLbB.js",
    "revision": null
  }, {
    "url": "assets/gpuRenderParticles.fragment-CAQPXKhR.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplattingVoxel.vertex-EaekSRhk.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplattingVoxel.vertex-CwEW9P81.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplattingVoxel.fragment-Cm8IgI3E.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplattingVoxel.fragment-CZAl4fwX.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplatting.vertex-DRFk1lW7.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplatting.vertex-Cznd7qMU.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplatting.fragment-DhsBx5Mi.js",
    "revision": null
  }, {
    "url": "assets/gaussianSplatting.fragment-BmcPgJjW.js",
    "revision": null
  }, {
    "url": "assets/flowGraphUnsupportedInteractivityBlock-CFJduVUa.js",
    "revision": null
  }, {
    "url": "assets/flowGraphPointerUpEventBlock.pure-CoJOFffO.js",
    "revision": null
  }, {
    "url": "assets/flowGraphPointerMoveEventBlock.pure-xgGjDBdr.js",
    "revision": null
  }, {
    "url": "assets/flowGraphPointerDownEventBlock.pure-BoL6YWmH.js",
    "revision": null
  }, {
    "url": "assets/flowGraphObjectReferenceBlock-BcMUkNa8.js",
    "revision": null
  }, {
    "url": "assets/flowGraphGLTFDataProvider-nFRhP8dL.js",
    "revision": null
  }, {
    "url": "assets/flowGraphEventReferenceBlock-Cp5s_bWb.js",
    "revision": null
  }, {
    "url": "assets/flowGraphDelayReferenceBlock-UVAzW9UG.js",
    "revision": null
  }, {
    "url": "assets/flowGraphDebugBlock.pure-Bw0VOzVr.js",
    "revision": null
  }, {
    "url": "assets/flowGraphCodeExecutionBlock-CZfqUgC6.js",
    "revision": null
  }, {
    "url": "assets/envTextureLoader-D7zZW4jE.js",
    "revision": null
  }, {
    "url": "assets/ddsTextureLoader-DYWuTMaf.js",
    "revision": null
  }, {
    "url": "assets/dds.pure-D1okOd83.js",
    "revision": null
  }, {
    "url": "assets/basisTextureLoader-CpFB8_9O.js",
    "revision": null
  }, {
    "url": "assets/abstractAudioBus-Scens7i6.js",
    "revision": null
  }, {
    "url": "assets/characters/mahro-official-reference.png",
    "revision": null
  }, {
    "url": "assets/aistudio/file_0000000035ec8210b3a61ec8c0751c16_d335a0dc.png",
    "revision": "c23e47d3ea023c204f2b9ee1fe85bec5"
  }, {
    "url": "pwa-192x192.png",
    "revision": "f4aa91a696a83139c553421506656e27"
  }, {
    "url": "pwa-512x512.png",
    "revision": "a610cdcc6ba68f1dbf0f321ec3086160"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "1406d8419c287fee956f1939100518d9"
  }, {
    "url": "manifest.webmanifest",
    "revision": "68e08384e415ec27557be2e16a7ea3e3"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("/index.html"), {
    denylist: [/^\/models\//, /^\/assets\//, /^\/src\/assets\//, /^\/api\//, /^\/mahro-final-production\.zip$/]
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
