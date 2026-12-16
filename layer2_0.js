
  var Module = typeof Module !== 'undefined' ? Module : {};

  if (!Module['expectedDataFileDownloads']) Module['expectedDataFileDownloads'] = 0;
  Module['expectedDataFileDownloads']++;
  (() => {
    // Do not attempt to redownload the virtual filesystem data when in a pthread or a Wasm Worker context.
    var isPthread = typeof ENVIRONMENT_IS_PTHREAD !== 'undefined' && ENVIRONMENT_IS_PTHREAD;
    var isWasmWorker = typeof ENVIRONMENT_IS_WASM_WORKER !== 'undefined' && ENVIRONMENT_IS_WASM_WORKER;
    if (isPthread || isWasmWorker) return;
    async function loadPackage(metadata) {

      var PACKAGE_PATH = '';
      if (typeof window === 'object') {
        PACKAGE_PATH = window['encodeURIComponent'](window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/')) + '/');
      } else if (typeof process === 'undefined' && typeof location !== 'undefined') {
        // web worker
        PACKAGE_PATH = encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf('/')) + '/');
      }
      var PACKAGE_NAME = 'layer2_0.data';
      var REMOTE_PACKAGE_BASE = 'layer2_0.data';
      var REMOTE_PACKAGE_NAME = Module['locateFile'] ? Module['locateFile'](REMOTE_PACKAGE_BASE, '') : REMOTE_PACKAGE_BASE;
      var REMOTE_PACKAGE_SIZE = metadata['remote_package_size'];

      async function fetchRemotePackage(packageName, packageSize) {
        
        if (!Module['dataFileDownloads']) Module['dataFileDownloads'] = {};
        try {
          var response = await fetch(packageName);
        } catch (e) {
          throw new Error(`Network Error: ${packageName}`, {e});
        }
        if (!response.ok) {
          throw new Error(`${response.status}: ${response.url}`);
        }

        const chunks = [];
        const headers = response.headers;
        const total = Number(headers.get('Content-Length') || packageSize);
        let loaded = 0;

        Module['setStatus'] && Module['setStatus']('Downloading data...');
        const reader = response.body.getReader();

        while (1) {
          var {done, value} = await reader.read();
          if (done) break;
          chunks.push(value);
          loaded += value.length;
          Module['dataFileDownloads'][packageName] = {loaded, total};

          let totalLoaded = 0;
          let totalSize = 0;

          for (const download of Object.values(Module['dataFileDownloads'])) {
            totalLoaded += download.loaded;
            totalSize += download.total;
          }

          Module['setStatus'] && Module['setStatus'](`Downloading data... (${totalLoaded}/${totalSize})`);
        }

        const packageData = new Uint8Array(chunks.map((c) => c.length).reduce((a, b) => a + b, 0));
        let offset = 0;
        for (const chunk of chunks) {
          packageData.set(chunk, offset);
          offset += chunk.length;
        }
        return packageData.buffer;
      }

      var fetchPromise;
      var fetched = Module['getPreloadedPackage'] && Module['getPreloadedPackage'](REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);

      if (!fetched) {
        // Note that we don't use await here because we want to execute the
        // the rest of this function immediately.
        fetchPromise = fetchRemotePackage(REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);
      }

    async function runWithFS(Module) {

      function assert(check, msg) {
        if (!check) throw new Error(msg);
      }
Module['FS_createPath']("/", "Assets", true, true);
Module['FS_createPath']("/Assets", "Enemy", true, true);
Module['FS_createPath']("/Assets", "Field", true, true);
Module['FS_createPath']("/Assets", "Sound", true, true);
Module['FS_createPath']("/Assets/Sound", "bgm", true, true);
Module['FS_createPath']("/", "packs", true, true);

      async function processPackageData(arrayBuffer) {
        assert(arrayBuffer, 'Loading data file failed.');
        assert(arrayBuffer.constructor.name === ArrayBuffer.name, 'bad input to processPackageData ' + arrayBuffer.constructor.name);
        var byteArray = new Uint8Array(arrayBuffer);
        var curr;
        // Reuse the bytearray from the XHR as the source for file reads.
          for (var file of metadata['files']) {
            var name = file['filename'];
            var data = byteArray.subarray(file['start'], file['end']);
            // canOwn this data in the filesystem, it is a slice into the heap that will never change
        Module['FS_createDataFile'](name, null, data, true, true, true);
          }
          Module['removeRunDependency']('datafile_layer2_0.data');
      }
      Module['addRunDependency']('datafile_layer2_0.data');

      if (!Module['preloadResults']) Module['preloadResults'] = {};

      Module['preloadResults'][PACKAGE_NAME] = {fromCache: false};
      if (!fetched) {
        fetched = await fetchPromise;
      }
      await processPackageData(fetched);

    }
    // Detect whether the module JS file has already been loaded.
    if (Module['FS_createPath']) {
      runWithFS(Module);
    } else {
      if (!Module['preRun']) Module['preRun'] = [];
      Module['preRun'].push(runWithFS); // FS is not initialized yet, wait for it
    }

    }
    loadPackage({"files": [{"filename": "/Assets/Enemy/bat.png", "start": 0, "end": 332512}, {"filename": "/Assets/Enemy/broodmother.png", "start": 332512, "end": 1000120}, {"filename": "/Assets/Enemy/cavegolem.png", "start": 1000120, "end": 1623391}, {"filename": "/Assets/Enemy/caveslime.png", "start": 1623391, "end": 2028920}, {"filename": "/Assets/Enemy/crawler.png", "start": 2028920, "end": 2496695}, {"filename": "/Assets/Enemy/crystalguard.png", "start": 2496695, "end": 3127604}, {"filename": "/Assets/Enemy/gloomwing.png", "start": 3127604, "end": 3814849}, {"filename": "/Assets/Enemy/myconid.png", "start": 3814849, "end": 4275363}, {"filename": "/Assets/Enemy/shrieker.png", "start": 4275363, "end": 4848353}, {"filename": "/Assets/Enemy/snake_head.png", "start": 4848353, "end": 5057825}, {"filename": "/Assets/Enemy/spider.png", "start": 5057825, "end": 5361854}, {"filename": "/Assets/Enemy/stonelord.png", "start": 5361854, "end": 6054187}, {"filename": "/Assets/Enemy/venomancer.png", "start": 6054187, "end": 6602926}, {"filename": "/Assets/Field/Map2.png", "start": 6602926, "end": 9724064}, {"filename": "/Assets/Field/MapSheet2.png", "start": 9724064, "end": 12306708}, {"filename": "/Assets/Field/deco_bones.png", "start": 12306708, "end": 12493582}, {"filename": "/Assets/Field/deco_caverock.png", "start": 12493582, "end": 12688331}, {"filename": "/Assets/Field/deco_crystal.png", "start": 12688331, "end": 12907325}, {"filename": "/Assets/Field/deco_darkspike.png", "start": 12907325, "end": 13057766}, {"filename": "/Assets/Field/deco_egg.png", "start": 13057766, "end": 13299484}, {"filename": "/Assets/Field/deco_stalagmite.png", "start": 13299484, "end": 13416453}, {"filename": "/Assets/Field/ground_cave.png", "start": 13416453, "end": 13760706}, {"filename": "/Assets/Field/ground_snakepit.png", "start": 13760706, "end": 14176874}, {"filename": "/Assets/Sound/bgm/Field2.mp3", "start": 14176874, "end": 15715842}, {"filename": "/packs/layer2.ok", "start": 15715842, "end": 15715842}, {"filename": "/packs/layer2_0.ok", "start": 15715842, "end": 15715842}], "remote_package_size": 15715842});

  })();
