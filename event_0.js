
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
      var PACKAGE_NAME = 'event_0.data';
      var REMOTE_PACKAGE_BASE = 'event_0.data';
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
Module['FS_createPath']("/Assets", "Event", true, true);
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
          Module['removeRunDependency']('datafile_event_0.data');
      }
      Module['addRunDependency']('datafile_event_0.data');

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
    loadPackage({"files": [{"filename": "/Assets/Event/alchemist_deal.jpg", "start": 0, "end": 545117}, {"filename": "/Assets/Event/ambush.jpg", "start": 545117, "end": 926511}, {"filename": "/Assets/Event/cave_lake.jpg", "start": 926511, "end": 1355466}, {"filename": "/Assets/Event/cave_vein.jpg", "start": 1355466, "end": 1818501}, {"filename": "/Assets/Event/chest.jpg", "start": 1818501, "end": 2223274}, {"filename": "/Assets/Event/cursed_altar.jpg", "start": 2223274, "end": 2679680}, {"filename": "/Assets/Event/dark_altar.jpg", "start": 2679680, "end": 3076252}, {"filename": "/Assets/Event/devil_bargain.jpg", "start": 3076252, "end": 3633279}, {"filename": "/Assets/Event/forbidden_hoard.jpg", "start": 3633279, "end": 4373895}, {"filename": "/Assets/Event/forge.jpg", "start": 4373895, "end": 4763883}, {"filename": "/Assets/Event/layer1.jpg", "start": 4763883, "end": 5270512}, {"filename": "/Assets/Event/layer2.jpg", "start": 5270512, "end": 5650728}, {"filename": "/Assets/Event/layer3.jpg", "start": 5650728, "end": 6138234}, {"filename": "/Assets/Event/lost_cache.jpg", "start": 6138234, "end": 6514812}, {"filename": "/Assets/Event/merchant.jpg", "start": 6514812, "end": 6953629}, {"filename": "/Assets/Event/mimic_chest.jpg", "start": 6953629, "end": 7370149}, {"filename": "/Assets/Event/rest.jpg", "start": 7370149, "end": 7796793}, {"filename": "/Assets/Event/run_start.jpg", "start": 7796793, "end": 8124208}, {"filename": "/Assets/Event/scavenger_pile.jpg", "start": 8124208, "end": 8664740}, {"filename": "/Assets/Event/sealed_vault.jpg", "start": 8664740, "end": 9179469}, {"filename": "/Assets/Event/shrine.jpg", "start": 9179469, "end": 9704928}, {"filename": "/Assets/Event/spirit.jpg", "start": 9704928, "end": 10061087}, {"filename": "/Assets/Event/spring.jpg", "start": 10061087, "end": 10565249}, {"filename": "/Assets/Event/tech_drone.jpg", "start": 10565249, "end": 11030392}, {"filename": "/Assets/Event/tech_pod.jpg", "start": 11030392, "end": 11468948}, {"filename": "/Assets/Event/tech_terminal.jpg", "start": 11468948, "end": 11972805}, {"filename": "/Assets/Event/transmute_forge.jpg", "start": 11972805, "end": 12429868}, {"filename": "/Assets/Event/treasure.jpg", "start": 12429868, "end": 12855404}, {"filename": "/Assets/Event/wandering_artisan.jpg", "start": 12855404, "end": 13391410}, {"filename": "/packs/event.ok", "start": 13391410, "end": 13391410}, {"filename": "/packs/event_0.ok", "start": 13391410, "end": 13391410}], "remote_package_size": 13391410});

  })();
