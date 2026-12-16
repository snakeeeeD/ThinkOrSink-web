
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
      var PACKAGE_NAME = 'layer3_0.data';
      var REMOTE_PACKAGE_BASE = 'layer3_0.data';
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
          Module['removeRunDependency']('datafile_layer3_0.data');
      }
      Module['addRunDependency']('datafile_layer3_0.data');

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
    loadPackage({"files": [{"filename": "/Assets/Enemy/augmented_soldier.png", "start": 0, "end": 521396}, {"filename": "/Assets/Enemy/boss3_piller1.png", "start": 521396, "end": 590972}, {"filename": "/Assets/Enemy/boss3_piller2.png", "start": 590972, "end": 723655}, {"filename": "/Assets/Enemy/boss3_piller3.png", "start": 723655, "end": 913629}, {"filename": "/Assets/Enemy/boss3_piller4.png", "start": 913629, "end": 1169714}, {"filename": "/Assets/Enemy/chem_hound.png", "start": 1169714, "end": 1539004}, {"filename": "/Assets/Enemy/chimera.png", "start": 1539004, "end": 2191428}, {"filename": "/Assets/Enemy/corrupted_core.png", "start": 2191428, "end": 2678679}, {"filename": "/Assets/Enemy/finai_boss.png", "start": 2678679, "end": 3057914}, {"filename": "/Assets/Enemy/final_boss_awaken.png", "start": 3057914, "end": 3885413}, {"filename": "/Assets/Enemy/glitch_phantom.png", "start": 3885413, "end": 4405303}, {"filename": "/Assets/Enemy/grav_anomaly.png", "start": 4405303, "end": 4971171}, {"filename": "/Assets/Enemy/mutant_stalker.png", "start": 4971171, "end": 5314845}, {"filename": "/Assets/Enemy/nanite_swarm.png", "start": 5314845, "end": 5584227}, {"filename": "/Assets/Enemy/plasma_wraith.png", "start": 5584227, "end": 6006198}, {"filename": "/Assets/Enemy/psi_watcher.png", "start": 6006198, "end": 6531478}, {"filename": "/Assets/Enemy/toxic_bloom.png", "start": 6531478, "end": 7010801}, {"filename": "/Assets/Enemy/void_weaver.png", "start": 7010801, "end": 7637729}, {"filename": "/Assets/Field/Map3.png", "start": 7637729, "end": 11012288}, {"filename": "/Assets/Field/MapSheet3.png", "start": 11012288, "end": 13798906}, {"filename": "/Assets/Field/deco_debris.png", "start": 13798906, "end": 14038610}, {"filename": "/Assets/Field/deco_pillar.png", "start": 14038610, "end": 14125084}, {"filename": "/Assets/Field/deco_rift.png", "start": 14125084, "end": 14299319}, {"filename": "/Assets/Field/deco_techblock.png", "start": 14299319, "end": 14574981}, {"filename": "/Assets/Field/deco_terminal.png", "start": 14574981, "end": 14896982}, {"filename": "/Assets/Field/deco_throne.png", "start": 14896982, "end": 15051041}, {"filename": "/Assets/Field/ground_future.png", "start": 15051041, "end": 15373248}, {"filename": "/Assets/Field/ground_void.png", "start": 15373248, "end": 15802801}, {"filename": "/Assets/Field/ground_void_awake.png", "start": 15802801, "end": 16247941}, {"filename": "/Assets/Sound/bgm/Field3.mp3", "start": 16247941, "end": 17907282}, {"filename": "/packs/layer3.ok", "start": 17907282, "end": 17907282}, {"filename": "/packs/layer3_0.ok", "start": 17907282, "end": 17907282}], "remote_package_size": 17907282});

  })();
