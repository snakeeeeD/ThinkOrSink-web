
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
      var PACKAGE_NAME = 'video_0.data';
      var REMOTE_PACKAGE_BASE = 'video_0.data';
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
Module['FS_createPath']("/Assets", "Video", true, true);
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
          Module['removeRunDependency']('datafile_video_0.data');
      }
      Module['addRunDependency']('datafile_video_0.data');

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
    loadPackage({"files": [{"filename": "/Assets/Video/gloss_big_enemy.mpg", "start": 0, "end": 1425408}, {"filename": "/Assets/Video/gloss_burn.mpg", "start": 1425408, "end": 2203648}, {"filename": "/Assets/Video/gloss_dash.mpg", "start": 2203648, "end": 2795520}, {"filename": "/Assets/Video/gloss_engrave.mpg", "start": 2795520, "end": 3209216}, {"filename": "/Assets/Video/gloss_faith.mpg", "start": 3209216, "end": 3643392}, {"filename": "/Assets/Video/gloss_floor.mpg", "start": 3643392, "end": 4208640}, {"filename": "/Assets/Video/gloss_floor_fire.mpg", "start": 4208640, "end": 4700160}, {"filename": "/Assets/Video/gloss_floor_ice.mpg", "start": 4700160, "end": 5765120}, {"filename": "/Assets/Video/gloss_floor_swamp.mpg", "start": 5765120, "end": 6897664}, {"filename": "/Assets/Video/gloss_floor_thorn.mpg", "start": 6897664, "end": 7680000}, {"filename": "/Assets/Video/gloss_holy_ground.mpg", "start": 7680000, "end": 8601600}, {"filename": "/Assets/Video/gloss_immovable.mpg", "start": 8601600, "end": 9715712}, {"filename": "/Assets/Video/gloss_intent.mpg", "start": 9715712, "end": 10524672}, {"filename": "/Assets/Video/gloss_knockback.mpg", "start": 10524672, "end": 11104256}, {"filename": "/Assets/Video/gloss_molt.mpg", "start": 11104256, "end": 12228608}, {"filename": "/Assets/Video/gloss_pull.mpg", "start": 12228608, "end": 13574144}, {"filename": "/Assets/Video/gloss_sanctuary.mpg", "start": 13574144, "end": 14735360}, {"filename": "/Assets/Video/gloss_summon.mpg", "start": 14735360, "end": 15556608}, {"filename": "/Assets/Video/gloss_threat_area.mpg", "start": 15556608, "end": 16795648}, {"filename": "/Assets/Video/gloss_trap.mpg", "start": 16795648, "end": 17072128}, {"filename": "/Assets/Video/gloss_trap_explosion.mpg", "start": 17072128, "end": 17577984}, {"filename": "/Assets/Video/gloss_trap_expose.mpg", "start": 17577984, "end": 18231296}, {"filename": "/Assets/Video/gloss_trap_poison.mpg", "start": 18231296, "end": 19169280}, {"filename": "/Assets/Video/gloss_trap_root.mpg", "start": 19169280, "end": 20193280}, {"filename": "/Assets/Video/gloss_trap_weaken.mpg", "start": 20193280, "end": 21063680}, {"filename": "/Assets/Video/gloss_weak_point.mpg", "start": 21063680, "end": 21907456}, {"filename": "/packs/video.ok", "start": 21907456, "end": 21907456}, {"filename": "/packs/video_0.ok", "start": 21907456, "end": 21907456}], "remote_package_size": 21907456});

  })();
