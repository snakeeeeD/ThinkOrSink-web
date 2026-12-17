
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
      var PACKAGE_NAME = 'boot_0.data';
      var REMOTE_PACKAGE_BASE = 'boot_0.data';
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
Module['FS_createPath']("/Assets", "Data", true, true);
Module['FS_createPath']("/Assets", "Enemy", true, true);
Module['FS_createPath']("/Assets", "Event", true, true);
Module['FS_createPath']("/Assets", "Field", true, true);
Module['FS_createPath']("/Assets", "Font", true, true);
Module['FS_createPath']("/Assets", "Particles", true, true);
Module['FS_createPath']("/Assets", "Player", true, true);
Module['FS_createPath']("/Assets", "Sound", true, true);
Module['FS_createPath']("/Assets/Sound", "bgm", true, true);
Module['FS_createPath']("/Assets/Sound", "se", true, true);
Module['FS_createPath']("/Assets", "Test", true, true);
Module['FS_createPath']("/Assets", "UI", true, true);
Module['FS_createPath']("/Assets/UI", "Cursor", true, true);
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
          Module['removeRunDependency']('datafile_boot_0.data');
      }
      Module['addRunDependency']('datafile_boot_0.data');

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
    loadPackage({"files": [{"filename": "/Assets/Data/cards.json", "start": 0, "end": 86508}, {"filename": "/Assets/Data/effects.json", "start": 86508, "end": 173204}, {"filename": "/Assets/Data/encounters.json", "start": 173204, "end": 191780}, {"filename": "/Assets/Data/enemies.json", "start": 191780, "end": 302000}, {"filename": "/Assets/Data/events.json", "start": 302000, "end": 335055}, {"filename": "/Assets/Data/glossary.json", "start": 335055, "end": 344816}, {"filename": "/Assets/Data/materials.json", "start": 344816, "end": 358114}, {"filename": "/Assets/Data/post_look.json", "start": 358114, "end": 361690}, {"filename": "/Assets/Data/quickplay.json", "start": 361690, "end": 363445}, {"filename": "/Assets/Data/relics.json", "start": 363445, "end": 386852}, {"filename": "/Assets/Data/terrains.json", "start": 386852, "end": 390147}, {"filename": "/Assets/Data/textures.json", "start": 390147, "end": 415517}, {"filename": "/Assets/Enemy/fireEnemy.png", "start": 415517, "end": 708204}, {"filename": "/Assets/Enemy/goblin.png", "start": 708204, "end": 1096304}, {"filename": "/Assets/Enemy/slime.png", "start": 1096304, "end": 1461907}, {"filename": "/Assets/Event/shade.png", "start": 1461907, "end": 1462068}, {"filename": "/Assets/Field/CardSelect.jpeg", "start": 1462068, "end": 1472423}, {"filename": "/Assets/Field/CardSelect.png", "start": 1472423, "end": 3221026}, {"filename": "/Assets/Field/cell_panel.png", "start": 3221026, "end": 3225956}, {"filename": "/Assets/Field/cell_stone_0.png", "start": 3225956, "end": 3240569}, {"filename": "/Assets/Field/cell_stone_1.png", "start": 3240569, "end": 3255003}, {"filename": "/Assets/Field/cell_stone_2.png", "start": 3255003, "end": 3269424}, {"filename": "/Assets/Field/cell_stone_3.png", "start": 3269424, "end": 3283764}, {"filename": "/Assets/Field/deco_bush.png", "start": 3283764, "end": 3504031}, {"filename": "/Assets/Field/deco_rock.png", "start": 3504031, "end": 3695154}, {"filename": "/Assets/Field/deco_shadow.png", "start": 3695154, "end": 3698953}, {"filename": "/Assets/Field/deco_tree.png", "start": 3698953, "end": 3974593}, {"filename": "/Assets/Field/ground_grass.png", "start": 3974593, "end": 4452051}, {"filename": "/Assets/Font/MPLUS1p-Bold.ttf", "start": 4452051, "end": 4761259}, {"filename": "/Assets/Font/NotoSerifJP-Bold.ttf", "start": 4761259, "end": 5330919}, {"filename": "/Assets/Font/OFL.txt", "start": 5330919, "end": 5335355}, {"filename": "/Assets/Particles/Slash.png", "start": 5335355, "end": 5359195}, {"filename": "/Assets/Particles/arrow_up.png", "start": 5359195, "end": 5360997}, {"filename": "/Assets/Particles/blood.png", "start": 5360997, "end": 5374567}, {"filename": "/Assets/Particles/circle.png", "start": 5374567, "end": 5440562}, {"filename": "/Assets/Particles/circle_01.png", "start": 5440562, "end": 5487460}, {"filename": "/Assets/Particles/cross.png", "start": 5487460, "end": 5514849}, {"filename": "/Assets/Particles/crosshair.png", "start": 5514849, "end": 5516087}, {"filename": "/Assets/Particles/defend.png", "start": 5516087, "end": 5559986}, {"filename": "/Assets/Particles/fire.png", "start": 5559986, "end": 5659877}, {"filename": "/Assets/Particles/fx_arrow.png", "start": 5659877, "end": 5663299}, {"filename": "/Assets/Particles/fx_bite.png", "start": 5663299, "end": 5728848}, {"filename": "/Assets/Particles/fx_burst.png", "start": 5728848, "end": 5733369}, {"filename": "/Assets/Particles/fx_cloud.png", "start": 5733369, "end": 5808178}, {"filename": "/Assets/Particles/fx_crystal.png", "start": 5808178, "end": 5812535}, {"filename": "/Assets/Particles/fx_curtain.png", "start": 5812535, "end": 5813339}, {"filename": "/Assets/Particles/fx_devour_bottom.png", "start": 5813339, "end": 5928413}, {"filename": "/Assets/Particles/fx_devour_top.png", "start": 5928413, "end": 6043816}, {"filename": "/Assets/Particles/fx_drop_poison.png", "start": 6043816, "end": 6045812}, {"filename": "/Assets/Particles/fx_glitch.png", "start": 6045812, "end": 6046686}, {"filename": "/Assets/Particles/fx_gloss.png", "start": 6046686, "end": 6050264}, {"filename": "/Assets/Particles/fx_muzzle.png", "start": 6050264, "end": 6108629}, {"filename": "/Assets/Particles/fx_noise.png", "start": 6108629, "end": 6144327}, {"filename": "/Assets/Particles/fx_pillar.png", "start": 6144327, "end": 6148016}, {"filename": "/Assets/Particles/fx_ramp_aura.png", "start": 6148016, "end": 6148137}, {"filename": "/Assets/Particles/fx_ramp_fire.png", "start": 6148137, "end": 6148393}, {"filename": "/Assets/Particles/fx_ramp_miasma.png", "start": 6148393, "end": 6148589}, {"filename": "/Assets/Particles/fx_ramp_poison.png", "start": 6148589, "end": 6148764}, {"filename": "/Assets/Particles/fx_ramp_smoke.png", "start": 6148764, "end": 6148996}, {"filename": "/Assets/Particles/fx_ring.png", "start": 6148996, "end": 6162197}, {"filename": "/Assets/Particles/fx_rock_throw.png", "start": 6162197, "end": 6169211}, {"filename": "/Assets/Particles/fx_scale.png", "start": 6169211, "end": 6183722}, {"filename": "/Assets/Particles/fx_shafts_a.png", "start": 6183722, "end": 6229958}, {"filename": "/Assets/Particles/fx_shafts_b.png", "start": 6229958, "end": 6254382}, {"filename": "/Assets/Particles/fx_shape_blob.png", "start": 6254382, "end": 6258779}, {"filename": "/Assets/Particles/fx_shape_burn.png", "start": 6258779, "end": 6260284}, {"filename": "/Assets/Particles/fx_shape_edge.png", "start": 6260284, "end": 6261172}, {"filename": "/Assets/Particles/fx_shape_flame.png", "start": 6261172, "end": 6265038}, {"filename": "/Assets/Particles/fx_shape_miasma.png", "start": 6265038, "end": 6270271}, {"filename": "/Assets/Particles/fx_shape_side_rise.png", "start": 6270271, "end": 6276259}, {"filename": "/Assets/Particles/fx_shape_top_arch.png", "start": 6276259, "end": 6286641}, {"filename": "/Assets/Particles/fx_shard.png", "start": 6286641, "end": 6287561}, {"filename": "/Assets/Particles/fx_shield.png", "start": 6287561, "end": 6301420}, {"filename": "/Assets/Particles/fx_shield_cracked.png", "start": 6301420, "end": 6319923}, {"filename": "/Assets/Particles/fx_softdot.png", "start": 6319923, "end": 6321408}, {"filename": "/Assets/Particles/fx_spark_a.png", "start": 6321408, "end": 6416478}, {"filename": "/Assets/Particles/fx_spark_b.png", "start": 6416478, "end": 6518091}, {"filename": "/Assets/Particles/fx_spike.png", "start": 6518091, "end": 6555103}, {"filename": "/Assets/Particles/fx_splat.png", "start": 6555103, "end": 6568926}, {"filename": "/Assets/Particles/fx_streak.png", "start": 6568926, "end": 6570436}, {"filename": "/Assets/Particles/fx_sweep.png", "start": 6570436, "end": 6593186}, {"filename": "/Assets/Particles/fx_tentacle.png", "start": 6593186, "end": 6594410}, {"filename": "/Assets/Particles/fx_tentacle_tip.png", "start": 6594410, "end": 6598792}, {"filename": "/Assets/Particles/fx_test.png", "start": 6598792, "end": 6618591}, {"filename": "/Assets/Particles/fx_tongue.png", "start": 6618591, "end": 6618891}, {"filename": "/Assets/Particles/fx_tongue_tip.png", "start": 6618891, "end": 6620942}, {"filename": "/Assets/Particles/fx_trail.png", "start": 6620942, "end": 6621145}, {"filename": "/Assets/Particles/fx_twirl_a.png", "start": 6621145, "end": 6672205}, {"filename": "/Assets/Particles/fx_twirl_b.png", "start": 6672205, "end": 6753668}, {"filename": "/Assets/Particles/fx_vignette.png", "start": 6753668, "end": 6755738}, {"filename": "/Assets/Particles/fx_wall.png", "start": 6755738, "end": 6767972}, {"filename": "/Assets/Particles/fx_web.png", "start": 6767972, "end": 6786033}, {"filename": "/Assets/Particles/knife.png", "start": 6786033, "end": 6792773}, {"filename": "/Assets/Particles/magic.png", "start": 6792773, "end": 6867567}, {"filename": "/Assets/Particles/meteor.png", "start": 6867567, "end": 7691480}, {"filename": "/Assets/Particles/meteor2.png", "start": 7691480, "end": 7722083}, {"filename": "/Assets/Particles/skull.png", "start": 7722083, "end": 7769302}, {"filename": "/Assets/Particles/smash.png", "start": 7769302, "end": 7807248}, {"filename": "/Assets/Particles/smoke.png", "start": 7807248, "end": 7904700}, {"filename": "/Assets/Particles/star.png", "start": 7904700, "end": 7946818}, {"filename": "/Assets/Player/kakashi.png", "start": 7946818, "end": 8024268}, {"filename": "/Assets/Player/player.png", "start": 8024268, "end": 8657691}, {"filename": "/Assets/Player/player_back.png", "start": 8657691, "end": 8982491}, {"filename": "/Assets/Player/player_back_attack.png", "start": 8982491, "end": 9330019}, {"filename": "/Assets/Player/player_back_hurt.png", "start": 9330019, "end": 9651268}, {"filename": "/Assets/Player/player_back_idle.png", "start": 9651268, "end": 9957073}, {"filename": "/Assets/Player/player_back_skill.png", "start": 9957073, "end": 10513772}, {"filename": "/Assets/Player/player_front.png", "start": 10513772, "end": 10947378}, {"filename": "/Assets/Player/player_front_attack.png", "start": 10947378, "end": 11327011}, {"filename": "/Assets/Player/player_front_hurt.png", "start": 11327011, "end": 11723264}, {"filename": "/Assets/Player/player_front_idle.png", "start": 11723264, "end": 12099145}, {"filename": "/Assets/Player/player_front_skill.png", "start": 12099145, "end": 12729718}, {"filename": "/Assets/Player/player_side.png", "start": 12729718, "end": 13161164}, {"filename": "/Assets/Player/player_side_attack.png", "start": 13161164, "end": 13597471}, {"filename": "/Assets/Player/player_side_hurt.png", "start": 13597471, "end": 14008684}, {"filename": "/Assets/Player/player_side_idle.png", "start": 14008684, "end": 14411717}, {"filename": "/Assets/Player/player_side_skill.png", "start": 14411717, "end": 15052834}, {"filename": "/Assets/Sound/bgm/Title.mp3", "start": 15052834, "end": 17582784}, {"filename": "/Assets/Sound/se/bite.mp3", "start": 17582784, "end": 17603564}, {"filename": "/Assets/Sound/se/buff.mp3", "start": 17603564, "end": 17640472}, {"filename": "/Assets/Sound/se/card.mp3", "start": 17640472, "end": 17658180}, {"filename": "/Assets/Sound/se/card_burn.mp3", "start": 17658180, "end": 17681264}, {"filename": "/Assets/Sound/se/claw.mp3", "start": 17681264, "end": 17697436}, {"filename": "/Assets/Sound/se/click.mp3", "start": 17697436, "end": 17733576}, {"filename": "/Assets/Sound/se/coin.wav", "start": 17733576, "end": 17906508}, {"filename": "/Assets/Sound/se/coin_get.wav", "start": 17906508, "end": 18148522}, {"filename": "/Assets/Sound/se/crystal.mp3", "start": 18148522, "end": 18176214}, {"filename": "/Assets/Sound/se/crystal_spike.mp3", "start": 18176214, "end": 18189314}, {"filename": "/Assets/Sound/se/debuff.wav", "start": 18189314, "end": 18362192}, {"filename": "/Assets/Sound/se/dragon_roar.mp3", "start": 18362192, "end": 18423676}, {"filename": "/Assets/Sound/se/draw.mp3", "start": 18423676, "end": 18439080}, {"filename": "/Assets/Sound/se/egg_hatch.mp3", "start": 18439080, "end": 18459860}, {"filename": "/Assets/Sound/se/egg_wobble.mp3", "start": 18459860, "end": 18486016}, {"filename": "/Assets/Sound/se/enemy_die.mp3", "start": 18486016, "end": 18527532}, {"filename": "/Assets/Sound/se/explosion.wav", "start": 18527532, "end": 18950062}, {"filename": "/Assets/Sound/se/faith_engrave.wav", "start": 18950062, "end": 19431686}, {"filename": "/Assets/Sound/se/faith_smite.wav", "start": 19431686, "end": 19745440}, {"filename": "/Assets/Sound/se/fire_breath.mp3", "start": 19745440, "end": 19785420}, {"filename": "/Assets/Sound/se/fuse_beep.wav", "start": 19785420, "end": 19794138}, {"filename": "/Assets/Sound/se/gas.mp3", "start": 19794138, "end": 19831046}, {"filename": "/Assets/Sound/se/heartbeat.wav", "start": 19831046, "end": 19888738}, {"filename": "/Assets/Sound/se/hit.mp3", "start": 19888738, "end": 19902606}, {"filename": "/Assets/Sound/se/hover.mp3", "start": 19902606, "end": 19909562}, {"filename": "/Assets/Sound/se/player_hurt.wav", "start": 19909562, "end": 19971132}, {"filename": "/Assets/Sound/se/poison.wav", "start": 19971132, "end": 20159370}, {"filename": "/Assets/Sound/se/quake.mp3", "start": 20159370, "end": 20226998}, {"filename": "/Assets/Sound/se/roar.mp3", "start": 20226998, "end": 20305378}, {"filename": "/Assets/Sound/se/rock_hit.mp3", "start": 20305378, "end": 20336142}, {"filename": "/Assets/Sound/se/shield.mp3", "start": 20336142, "end": 20367674}, {"filename": "/Assets/Sound/se/shock.mp3", "start": 20367674, "end": 20386918}, {"filename": "/Assets/Sound/se/slime.mp3", "start": 20386918, "end": 20401554}, {"filename": "/Assets/Sound/se/step3_1.wav", "start": 20401554, "end": 20557540}, {"filename": "/Assets/Sound/se/step3_2.wav", "start": 20557540, "end": 20840242}, {"filename": "/Assets/Sound/se/step3_3.wav", "start": 20840242, "end": 21076868}, {"filename": "/Assets/Sound/se/step_1.wav", "start": 21076868, "end": 21123026}, {"filename": "/Assets/Sound/se/step_2.wav", "start": 21123026, "end": 21173024}, {"filename": "/Assets/Sound/se/step_3.wav", "start": 21173024, "end": 21219182}, {"filename": "/Assets/Sound/se/sword_1.mp3", "start": 21219182, "end": 21236122}, {"filename": "/Assets/Sound/se/sword_2.mp3", "start": 21236122, "end": 21253062}, {"filename": "/Assets/Sound/se/sword_3.mp3", "start": 21253062, "end": 21270002}, {"filename": "/Assets/Sound/se/sword_4.mp3", "start": 21270002, "end": 21286942}, {"filename": "/Assets/Sound/se/title_sword.wav", "start": 21286942, "end": 21498220}, {"filename": "/Assets/Sound/se/transform.mp3", "start": 21498220, "end": 21537432}, {"filename": "/Assets/Sound/se/trap_set.wav", "start": 21537432, "end": 21587526}, {"filename": "/Assets/Sound/se/turn_enemy.mp3", "start": 21587526, "end": 21615218}, {"filename": "/Assets/Sound/se/turn_player.mp3", "start": 21615218, "end": 21642910}, {"filename": "/Assets/Sound/se/upgrade.wav", "start": 21642910, "end": 21946418}, {"filename": "/Assets/Sound/se/warp.mp3", "start": 21946418, "end": 21974110}, {"filename": "/Assets/Sound/se/web.mp3", "start": 21974110, "end": 21985674}, {"filename": "/Assets/Test/White.png", "start": 21985674, "end": 21986396}, {"filename": "/Assets/UI/CREDITS.txt", "start": 21986396, "end": 22001749}, {"filename": "/Assets/UI/Cursor/camera.cur", "start": 22001749, "end": 22032643}, {"filename": "/Assets/UI/Cursor/hover.cur", "start": 22032643, "end": 22063537}, {"filename": "/Assets/UI/Cursor/hover_press.cur", "start": 22063537, "end": 22094431}, {"filename": "/Assets/UI/Cursor/mouse_mclick.png", "start": 22094431, "end": 22101086}, {"filename": "/Assets/UI/Cursor/mouse_rdrag.png", "start": 22101086, "end": 22108740}, {"filename": "/Assets/UI/Cursor/mouse_wheel.png", "start": 22108740, "end": 22115867}, {"filename": "/Assets/UI/Cursor/normal.cur", "start": 22115867, "end": 22146761}, {"filename": "/Assets/UI/Cursor/touch_home.png", "start": 22146761, "end": 22152594}, {"filename": "/Assets/UI/Cursor/touch_pan.png", "start": 22152594, "end": 22160126}, {"filename": "/Assets/UI/Cursor/touch_pinch.png", "start": 22160126, "end": 22169472}, {"filename": "/Assets/UI/ago_face.png", "start": 22169472, "end": 22779904}, {"filename": "/Assets/UI/aim_chevron.png", "start": 22779904, "end": 22781491}, {"filename": "/Assets/UI/aim_head.png", "start": 22781491, "end": 22782914}, {"filename": "/Assets/UI/battle_sword.png", "start": 22782914, "end": 22820560}, {"filename": "/Assets/UI/buff_attackdown.png", "start": 22820560, "end": 22842426}, {"filename": "/Assets/UI/buff_attackgrowth.png", "start": 22842426, "end": 22864951}, {"filename": "/Assets/UI/buff_attackup.png", "start": 22864951, "end": 22886082}, {"filename": "/Assets/UI/buff_attackupturn.png", "start": 22886082, "end": 22908162}, {"filename": "/Assets/UI/buff_barricade.png", "start": 22908162, "end": 22929791}, {"filename": "/Assets/UI/buff_berserker.png", "start": 22929791, "end": 22954199}, {"filename": "/Assets/UI/buff_bloodflash.png", "start": 22954199, "end": 22977039}, {"filename": "/Assets/UI/buff_bloodthirst.png", "start": 22977039, "end": 22999730}, {"filename": "/Assets/UI/buff_burn.png", "start": 22999730, "end": 23020118}, {"filename": "/Assets/UI/buff_burnguard.png", "start": 23020118, "end": 23042625}, {"filename": "/Assets/UI/buff_burnstrike.png", "start": 23042625, "end": 23066546}, {"filename": "/Assets/UI/buff_cardblock.png", "start": 23066546, "end": 23089880}, {"filename": "/Assets/UI/buff_cathedral.png", "start": 23089880, "end": 23109162}, {"filename": "/Assets/UI/buff_charge.png", "start": 23109162, "end": 23130595}, {"filename": "/Assets/UI/buff_deepstand.png", "start": 23130595, "end": 23152882}, {"filename": "/Assets/UI/buff_defensedown.png", "start": 23152882, "end": 23175169}, {"filename": "/Assets/UI/buff_defenseup.png", "start": 23175169, "end": 23194215}, {"filename": "/Assets/UI/buff_drawperturn.png", "start": 23194215, "end": 23216959}, {"filename": "/Assets/UI/buff_embertrail.png", "start": 23216959, "end": 23240070}, {"filename": "/Assets/UI/buff_frail.png", "start": 23240070, "end": 23261890}, {"filename": "/Assets/UI/buff_frenzy.png", "start": 23261890, "end": 23286513}, {"filename": "/Assets/UI/buff_guardianvow.png", "start": 23286513, "end": 23305798}, {"filename": "/Assets/UI/buff_halfcarry.png", "start": 23305798, "end": 23328819}, {"filename": "/Assets/UI/buff_headweak.png", "start": 23328819, "end": 23350721}, {"filename": "/Assets/UI/buff_hitandrun.png", "start": 23350721, "end": 23373447}, {"filename": "/Assets/UI/buff_holyground.png", "start": 23373447, "end": 23395790}, {"filename": "/Assets/UI/buff_immovable.png", "start": 23395790, "end": 23417994}, {"filename": "/Assets/UI/buff_invincible.png", "start": 23417994, "end": 23439358}, {"filename": "/Assets/UI/buff_knifegen.png", "start": 23439358, "end": 23462571}, {"filename": "/Assets/UI/buff_knifepower.png", "start": 23462571, "end": 23483458}, {"filename": "/Assets/UI/buff_knifethrow.png", "start": 23483458, "end": 23504969}, {"filename": "/Assets/UI/buff_laststand.png", "start": 23504969, "end": 23528117}, {"filename": "/Assets/UI/buff_mire.png", "start": 23528117, "end": 23551422}, {"filename": "/Assets/UI/buff_molt.png", "start": 23551422, "end": 23573932}, {"filename": "/Assets/UI/buff_momentum.png", "start": 23573932, "end": 23594843}, {"filename": "/Assets/UI/buff_movelock.png", "start": 23594843, "end": 23614498}, {"filename": "/Assets/UI/buff_moveup.png", "start": 23614498, "end": 23636246}, {"filename": "/Assets/UI/buff_noxiousfumes.png", "start": 23636246, "end": 23660116}, {"filename": "/Assets/UI/buff_poison.png", "start": 23660116, "end": 23681559}, {"filename": "/Assets/UI/buff_rangeup.png", "start": 23681559, "end": 23705577}, {"filename": "/Assets/UI/buff_reposition.png", "start": 23705577, "end": 23726936}, {"filename": "/Assets/UI/buff_riposte.png", "start": 23726936, "end": 23751067}, {"filename": "/Assets/UI/buff_root.png", "start": 23751067, "end": 23774014}, {"filename": "/Assets/UI/buff_sanctuary.png", "start": 23774014, "end": 23796766}, {"filename": "/Assets/UI/buff_slow.png", "start": 23796766, "end": 23817765}, {"filename": "/Assets/UI/buff_standfirm.png", "start": 23817765, "end": 23840873}, {"filename": "/Assets/UI/buff_thorns.png", "start": 23840873, "end": 23861486}, {"filename": "/Assets/UI/buff_toxicrhythm.png", "start": 23861486, "end": 23880919}, {"filename": "/Assets/UI/buff_trappower.png", "start": 23880919, "end": 23903975}, {"filename": "/Assets/UI/buff_vulnerable.png", "start": 23903975, "end": 23924151}, {"filename": "/Assets/UI/buff_weak.png", "start": 23924151, "end": 23944061}, {"filename": "/Assets/UI/faith_1.png", "start": 23944061, "end": 23951236}, {"filename": "/Assets/UI/faith_10.png", "start": 23951236, "end": 23970264}, {"filename": "/Assets/UI/faith_2.png", "start": 23970264, "end": 23979098}, {"filename": "/Assets/UI/faith_3.png", "start": 23979098, "end": 23989018}, {"filename": "/packs/boot_0.ok", "start": 23989018, "end": 23989018}], "remote_package_size": 23989018});

  })();
