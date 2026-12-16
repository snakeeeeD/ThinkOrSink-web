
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
      var PACKAGE_NAME = 'layer1_0.data';
      var REMOTE_PACKAGE_BASE = 'layer1_0.data';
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
          Module['removeRunDependency']('datafile_layer1_0.data');
      }
      Module['addRunDependency']('datafile_layer1_0.data');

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
    loadPackage({"files": [{"filename": "/Assets/Enemy/archer.png", "start": 0, "end": 362064}, {"filename": "/Assets/Enemy/bear.png", "start": 362064, "end": 912925}, {"filename": "/Assets/Enemy/bigfoot.png", "start": 912925, "end": 1487495}, {"filename": "/Assets/Enemy/boss_chain_hex.png", "start": 1487495, "end": 1551254}, {"filename": "/Assets/Enemy/boss_chain_shield.png", "start": 1551254, "end": 1620717}, {"filename": "/Assets/Enemy/boss_chain_sword.png", "start": 1620717, "end": 1701589}, {"filename": "/Assets/Enemy/boss_chain_venom.png", "start": 1701589, "end": 1781520}, {"filename": "/Assets/Enemy/bug.png", "start": 1781520, "end": 2181538}, {"filename": "/Assets/Enemy/cyaegha.png", "start": 2181538, "end": 2745424}, {"filename": "/Assets/Enemy/dragon_red.png", "start": 2745424, "end": 3195152}, {"filename": "/Assets/Enemy/golem.png", "start": 3195152, "end": 3790685}, {"filename": "/Assets/Enemy/hound.png", "start": 3790685, "end": 4159725}, {"filename": "/Assets/Enemy/mimic.png", "start": 4159725, "end": 4762867}, {"filename": "/Assets/Enemy/obake.png", "start": 4762867, "end": 5316296}, {"filename": "/Assets/Enemy/orc.png", "start": 5316296, "end": 5774398}, {"filename": "/Assets/Enemy/reaper.png", "start": 5774398, "end": 6303898}, {"filename": "/Assets/Enemy/shoggoth.png", "start": 6303898, "end": 6823173}, {"filename": "/Assets/Enemy/snake_body.png", "start": 6823173, "end": 7064138}, {"filename": "/Assets/Enemy/snake_corner.png", "start": 7064138, "end": 7276913}, {"filename": "/Assets/Enemy/spore.png", "start": 7276913, "end": 7831637}, {"filename": "/Assets/Enemy/zako.png", "start": 7831637, "end": 8186728}, {"filename": "/Assets/Field/Map1.png", "start": 8186728, "end": 11140183}, {"filename": "/Assets/Field/MapSheet1.png", "start": 11140183, "end": 13624681}, {"filename": "/Assets/Field/deco_darkrock.png", "start": 13624681, "end": 13862641}, {"filename": "/Assets/Field/deco_deadtree.png", "start": 13862641, "end": 14010176}, {"filename": "/Assets/Field/deco_ember.png", "start": 14010176, "end": 14231467}, {"filename": "/Assets/Field/ground_scorched.png", "start": 14231467, "end": 14659993}, {"filename": "/Assets/Field/shop.png", "start": 14659993, "end": 17078203}, {"filename": "/Assets/Sound/bgm/Field1.mp3", "start": 17078203, "end": 19058954}, {"filename": "/Assets/Sound/bgm/Rest.mp3", "start": 19058954, "end": 21620250}, {"filename": "/Assets/Sound/bgm/boss.mp3", "start": 21620250, "end": 23247408}, {"filename": "/packs/layer1_0.ok", "start": 23247408, "end": 23247408}], "remote_package_size": 23247408});

  })();
