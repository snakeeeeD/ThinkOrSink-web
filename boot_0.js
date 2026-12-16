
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
    loadPackage({"files": [{"filename": "/Assets/Data/cards.json", "start": 0, "end": 86508}, {"filename": "/Assets/Data/cards.json.bak", "start": 86508, "end": 172965}, {"filename": "/Assets/Data/effects.json", "start": 172965, "end": 259661}, {"filename": "/Assets/Data/effects.json.bak", "start": 259661, "end": 346337}, {"filename": "/Assets/Data/encounters.json", "start": 346337, "end": 364913}, {"filename": "/Assets/Data/encounters.json.bak", "start": 364913, "end": 383285}, {"filename": "/Assets/Data/enemies.json", "start": 383285, "end": 493505}, {"filename": "/Assets/Data/enemies.json.bak", "start": 493505, "end": 603104}, {"filename": "/Assets/Data/events.json", "start": 603104, "end": 636159}, {"filename": "/Assets/Data/events.json.bak", "start": 636159, "end": 669214}, {"filename": "/Assets/Data/glossary.json", "start": 669214, "end": 678975}, {"filename": "/Assets/Data/materials.json", "start": 678975, "end": 692273}, {"filename": "/Assets/Data/materials.json.bak", "start": 692273, "end": 704733}, {"filename": "/Assets/Data/post_look.json", "start": 704733, "end": 708309}, {"filename": "/Assets/Data/post_look.json.bak", "start": 708309, "end": 710480}, {"filename": "/Assets/Data/quickplay.json", "start": 710480, "end": 712235}, {"filename": "/Assets/Data/relics.json", "start": 712235, "end": 735642}, {"filename": "/Assets/Data/relics.json.bak", "start": 735642, "end": 759049}, {"filename": "/Assets/Data/terrains.json", "start": 759049, "end": 762344}, {"filename": "/Assets/Data/textures.json", "start": 762344, "end": 787287}, {"filename": "/Assets/Enemy/fireEnemy.png", "start": 787287, "end": 1079974}, {"filename": "/Assets/Enemy/goblin.png", "start": 1079974, "end": 1468074}, {"filename": "/Assets/Enemy/slime.png", "start": 1468074, "end": 1833677}, {"filename": "/Assets/Event/shade.png", "start": 1833677, "end": 1833838}, {"filename": "/Assets/Field/CardSelect.jpeg", "start": 1833838, "end": 1844193}, {"filename": "/Assets/Field/CardSelect.png", "start": 1844193, "end": 3592796}, {"filename": "/Assets/Field/cell_panel.png", "start": 3592796, "end": 3597726}, {"filename": "/Assets/Field/cell_stone_0.png", "start": 3597726, "end": 3612339}, {"filename": "/Assets/Field/cell_stone_1.png", "start": 3612339, "end": 3626773}, {"filename": "/Assets/Field/cell_stone_2.png", "start": 3626773, "end": 3641194}, {"filename": "/Assets/Field/cell_stone_3.png", "start": 3641194, "end": 3655534}, {"filename": "/Assets/Field/deco_bush.png", "start": 3655534, "end": 3875801}, {"filename": "/Assets/Field/deco_rock.png", "start": 3875801, "end": 4066924}, {"filename": "/Assets/Field/deco_shadow.png", "start": 4066924, "end": 4070723}, {"filename": "/Assets/Field/deco_tree.png", "start": 4070723, "end": 4346363}, {"filename": "/Assets/Field/ground_grass.png", "start": 4346363, "end": 4823821}, {"filename": "/Assets/Font/MPLUS1p-Bold.ttf", "start": 4823821, "end": 5133029}, {"filename": "/Assets/Font/NotoSerifJP-Bold.ttf", "start": 5133029, "end": 5702689}, {"filename": "/Assets/Font/OFL.txt", "start": 5702689, "end": 5707125}, {"filename": "/Assets/Particles/Slash.png", "start": 5707125, "end": 5730965}, {"filename": "/Assets/Particles/arrow_up.png", "start": 5730965, "end": 5732767}, {"filename": "/Assets/Particles/blood.png", "start": 5732767, "end": 5746337}, {"filename": "/Assets/Particles/circle.png", "start": 5746337, "end": 5812332}, {"filename": "/Assets/Particles/circle_01.png", "start": 5812332, "end": 5859230}, {"filename": "/Assets/Particles/cross.png", "start": 5859230, "end": 5886619}, {"filename": "/Assets/Particles/crosshair.png", "start": 5886619, "end": 5887857}, {"filename": "/Assets/Particles/defend.png", "start": 5887857, "end": 5931756}, {"filename": "/Assets/Particles/fire.png", "start": 5931756, "end": 6031647}, {"filename": "/Assets/Particles/fx_arrow.png", "start": 6031647, "end": 6035069}, {"filename": "/Assets/Particles/fx_bite.png", "start": 6035069, "end": 6100618}, {"filename": "/Assets/Particles/fx_burst.png", "start": 6100618, "end": 6105139}, {"filename": "/Assets/Particles/fx_cloud.png", "start": 6105139, "end": 6179948}, {"filename": "/Assets/Particles/fx_crystal.png", "start": 6179948, "end": 6184305}, {"filename": "/Assets/Particles/fx_curtain.png", "start": 6184305, "end": 6185109}, {"filename": "/Assets/Particles/fx_devour_bottom.png", "start": 6185109, "end": 6300183}, {"filename": "/Assets/Particles/fx_devour_top.png", "start": 6300183, "end": 6415586}, {"filename": "/Assets/Particles/fx_drop_poison.png", "start": 6415586, "end": 6417582}, {"filename": "/Assets/Particles/fx_glitch.png", "start": 6417582, "end": 6418456}, {"filename": "/Assets/Particles/fx_gloss.png", "start": 6418456, "end": 6422034}, {"filename": "/Assets/Particles/fx_muzzle.png", "start": 6422034, "end": 6480399}, {"filename": "/Assets/Particles/fx_noise.png", "start": 6480399, "end": 6516097}, {"filename": "/Assets/Particles/fx_pillar.png", "start": 6516097, "end": 6519786}, {"filename": "/Assets/Particles/fx_ramp_aura.png", "start": 6519786, "end": 6519907}, {"filename": "/Assets/Particles/fx_ramp_fire.png", "start": 6519907, "end": 6520163}, {"filename": "/Assets/Particles/fx_ramp_miasma.png", "start": 6520163, "end": 6520359}, {"filename": "/Assets/Particles/fx_ramp_poison.png", "start": 6520359, "end": 6520534}, {"filename": "/Assets/Particles/fx_ramp_smoke.png", "start": 6520534, "end": 6520766}, {"filename": "/Assets/Particles/fx_ring.png", "start": 6520766, "end": 6533967}, {"filename": "/Assets/Particles/fx_rock_throw.png", "start": 6533967, "end": 6540981}, {"filename": "/Assets/Particles/fx_scale.png", "start": 6540981, "end": 6555492}, {"filename": "/Assets/Particles/fx_shafts_a.png", "start": 6555492, "end": 6601728}, {"filename": "/Assets/Particles/fx_shafts_b.png", "start": 6601728, "end": 6626152}, {"filename": "/Assets/Particles/fx_shape_blob.png", "start": 6626152, "end": 6630549}, {"filename": "/Assets/Particles/fx_shape_burn.png", "start": 6630549, "end": 6632054}, {"filename": "/Assets/Particles/fx_shape_edge.png", "start": 6632054, "end": 6632942}, {"filename": "/Assets/Particles/fx_shape_flame.png", "start": 6632942, "end": 6636808}, {"filename": "/Assets/Particles/fx_shape_miasma.png", "start": 6636808, "end": 6642041}, {"filename": "/Assets/Particles/fx_shape_side_rise.png", "start": 6642041, "end": 6648029}, {"filename": "/Assets/Particles/fx_shape_top_arch.png", "start": 6648029, "end": 6658411}, {"filename": "/Assets/Particles/fx_shard.png", "start": 6658411, "end": 6659331}, {"filename": "/Assets/Particles/fx_shield.png", "start": 6659331, "end": 6673190}, {"filename": "/Assets/Particles/fx_shield_cracked.png", "start": 6673190, "end": 6691693}, {"filename": "/Assets/Particles/fx_softdot.png", "start": 6691693, "end": 6693178}, {"filename": "/Assets/Particles/fx_spark_a.png", "start": 6693178, "end": 6788248}, {"filename": "/Assets/Particles/fx_spark_b.png", "start": 6788248, "end": 6889861}, {"filename": "/Assets/Particles/fx_spike.png", "start": 6889861, "end": 6926873}, {"filename": "/Assets/Particles/fx_splat.png", "start": 6926873, "end": 6940696}, {"filename": "/Assets/Particles/fx_streak.png", "start": 6940696, "end": 6942206}, {"filename": "/Assets/Particles/fx_sweep.png", "start": 6942206, "end": 6964956}, {"filename": "/Assets/Particles/fx_tentacle.png", "start": 6964956, "end": 6966180}, {"filename": "/Assets/Particles/fx_tentacle_tip.png", "start": 6966180, "end": 6970562}, {"filename": "/Assets/Particles/fx_test.png", "start": 6970562, "end": 6990361}, {"filename": "/Assets/Particles/fx_tongue.png", "start": 6990361, "end": 6990661}, {"filename": "/Assets/Particles/fx_tongue_tip.png", "start": 6990661, "end": 6992712}, {"filename": "/Assets/Particles/fx_trail.png", "start": 6992712, "end": 6992915}, {"filename": "/Assets/Particles/fx_twirl_a.png", "start": 6992915, "end": 7043975}, {"filename": "/Assets/Particles/fx_twirl_b.png", "start": 7043975, "end": 7125438}, {"filename": "/Assets/Particles/fx_vignette.png", "start": 7125438, "end": 7127508}, {"filename": "/Assets/Particles/fx_wall.png", "start": 7127508, "end": 7139742}, {"filename": "/Assets/Particles/fx_web.png", "start": 7139742, "end": 7157803}, {"filename": "/Assets/Particles/knife.png", "start": 7157803, "end": 7164543}, {"filename": "/Assets/Particles/magic.png", "start": 7164543, "end": 7239337}, {"filename": "/Assets/Particles/meteor.png", "start": 7239337, "end": 8063250}, {"filename": "/Assets/Particles/meteor2.png", "start": 8063250, "end": 8093853}, {"filename": "/Assets/Particles/skull.png", "start": 8093853, "end": 8141072}, {"filename": "/Assets/Particles/smash.png", "start": 8141072, "end": 8179018}, {"filename": "/Assets/Particles/smoke.png", "start": 8179018, "end": 8276470}, {"filename": "/Assets/Particles/star.png", "start": 8276470, "end": 8318588}, {"filename": "/Assets/Player/kakashi.png", "start": 8318588, "end": 8396038}, {"filename": "/Assets/Player/player.png", "start": 8396038, "end": 9029461}, {"filename": "/Assets/Player/player_back.png", "start": 9029461, "end": 9354261}, {"filename": "/Assets/Player/player_back_attack.png", "start": 9354261, "end": 9701789}, {"filename": "/Assets/Player/player_back_hurt.png", "start": 9701789, "end": 10023038}, {"filename": "/Assets/Player/player_back_idle.png", "start": 10023038, "end": 10328843}, {"filename": "/Assets/Player/player_back_skill.png", "start": 10328843, "end": 10885542}, {"filename": "/Assets/Player/player_front.png", "start": 10885542, "end": 11319148}, {"filename": "/Assets/Player/player_front_attack.png", "start": 11319148, "end": 11698781}, {"filename": "/Assets/Player/player_front_hurt.png", "start": 11698781, "end": 12095034}, {"filename": "/Assets/Player/player_front_idle.png", "start": 12095034, "end": 12470915}, {"filename": "/Assets/Player/player_front_skill.png", "start": 12470915, "end": 13101488}, {"filename": "/Assets/Player/player_side.png", "start": 13101488, "end": 13532934}, {"filename": "/Assets/Player/player_side_attack.png", "start": 13532934, "end": 13969241}, {"filename": "/Assets/Player/player_side_hurt.png", "start": 13969241, "end": 14380454}, {"filename": "/Assets/Player/player_side_idle.png", "start": 14380454, "end": 14783487}, {"filename": "/Assets/Player/player_side_skill.png", "start": 14783487, "end": 15424604}, {"filename": "/Assets/Sound/bgm/Title.mp3", "start": 15424604, "end": 17954554}, {"filename": "/Assets/Sound/se/bite.mp3", "start": 17954554, "end": 17975334}, {"filename": "/Assets/Sound/se/buff.mp3", "start": 17975334, "end": 18012242}, {"filename": "/Assets/Sound/se/card.mp3", "start": 18012242, "end": 18029950}, {"filename": "/Assets/Sound/se/card_burn.mp3", "start": 18029950, "end": 18053034}, {"filename": "/Assets/Sound/se/claw.mp3", "start": 18053034, "end": 18069206}, {"filename": "/Assets/Sound/se/click.mp3", "start": 18069206, "end": 18105346}, {"filename": "/Assets/Sound/se/coin.wav", "start": 18105346, "end": 18278278}, {"filename": "/Assets/Sound/se/coin_get.wav", "start": 18278278, "end": 18520292}, {"filename": "/Assets/Sound/se/crystal.mp3", "start": 18520292, "end": 18547984}, {"filename": "/Assets/Sound/se/crystal_spike.mp3", "start": 18547984, "end": 18561084}, {"filename": "/Assets/Sound/se/debuff.wav", "start": 18561084, "end": 18733962}, {"filename": "/Assets/Sound/se/dragon_roar.mp3", "start": 18733962, "end": 18795446}, {"filename": "/Assets/Sound/se/draw.mp3", "start": 18795446, "end": 18810850}, {"filename": "/Assets/Sound/se/egg_hatch.mp3", "start": 18810850, "end": 18831630}, {"filename": "/Assets/Sound/se/egg_wobble.mp3", "start": 18831630, "end": 18857786}, {"filename": "/Assets/Sound/se/enemy_die.mp3", "start": 18857786, "end": 18899302}, {"filename": "/Assets/Sound/se/explosion.wav", "start": 18899302, "end": 19321832}, {"filename": "/Assets/Sound/se/faith_engrave.wav", "start": 19321832, "end": 19803456}, {"filename": "/Assets/Sound/se/faith_smite.wav", "start": 19803456, "end": 20117210}, {"filename": "/Assets/Sound/se/fire_breath.mp3", "start": 20117210, "end": 20157190}, {"filename": "/Assets/Sound/se/fuse_beep.wav", "start": 20157190, "end": 20165908}, {"filename": "/Assets/Sound/se/gas.mp3", "start": 20165908, "end": 20202816}, {"filename": "/Assets/Sound/se/heartbeat.wav", "start": 20202816, "end": 20260508}, {"filename": "/Assets/Sound/se/hit.mp3", "start": 20260508, "end": 20274376}, {"filename": "/Assets/Sound/se/hover.mp3", "start": 20274376, "end": 20281332}, {"filename": "/Assets/Sound/se/player_hurt.wav", "start": 20281332, "end": 20342902}, {"filename": "/Assets/Sound/se/poison.wav", "start": 20342902, "end": 20531140}, {"filename": "/Assets/Sound/se/quake.mp3", "start": 20531140, "end": 20598768}, {"filename": "/Assets/Sound/se/roar.mp3", "start": 20598768, "end": 20677148}, {"filename": "/Assets/Sound/se/rock_hit.mp3", "start": 20677148, "end": 20707912}, {"filename": "/Assets/Sound/se/shield.mp3", "start": 20707912, "end": 20739444}, {"filename": "/Assets/Sound/se/shock.mp3", "start": 20739444, "end": 20758688}, {"filename": "/Assets/Sound/se/slime.mp3", "start": 20758688, "end": 20773324}, {"filename": "/Assets/Sound/se/step3_1.wav", "start": 20773324, "end": 20929310}, {"filename": "/Assets/Sound/se/step3_2.wav", "start": 20929310, "end": 21212012}, {"filename": "/Assets/Sound/se/step3_3.wav", "start": 21212012, "end": 21448638}, {"filename": "/Assets/Sound/se/step_1.wav", "start": 21448638, "end": 21494796}, {"filename": "/Assets/Sound/se/step_2.wav", "start": 21494796, "end": 21544794}, {"filename": "/Assets/Sound/se/step_3.wav", "start": 21544794, "end": 21590952}, {"filename": "/Assets/Sound/se/sword_1.mp3", "start": 21590952, "end": 21607892}, {"filename": "/Assets/Sound/se/sword_2.mp3", "start": 21607892, "end": 21624832}, {"filename": "/Assets/Sound/se/sword_3.mp3", "start": 21624832, "end": 21641772}, {"filename": "/Assets/Sound/se/sword_4.mp3", "start": 21641772, "end": 21658712}, {"filename": "/Assets/Sound/se/title_sword.wav", "start": 21658712, "end": 21869990}, {"filename": "/Assets/Sound/se/transform.mp3", "start": 21869990, "end": 21909202}, {"filename": "/Assets/Sound/se/trap_set.wav", "start": 21909202, "end": 21959296}, {"filename": "/Assets/Sound/se/turn_enemy.mp3", "start": 21959296, "end": 21986988}, {"filename": "/Assets/Sound/se/turn_player.mp3", "start": 21986988, "end": 22014680}, {"filename": "/Assets/Sound/se/upgrade.wav", "start": 22014680, "end": 22318188}, {"filename": "/Assets/Sound/se/warp.mp3", "start": 22318188, "end": 22345880}, {"filename": "/Assets/Sound/se/web.mp3", "start": 22345880, "end": 22357444}, {"filename": "/Assets/Test/White.png", "start": 22357444, "end": 22358166}, {"filename": "/Assets/UI/CREDITS.txt", "start": 22358166, "end": 22373519}, {"filename": "/Assets/UI/Cursor/camera.cur", "start": 22373519, "end": 22404413}, {"filename": "/Assets/UI/Cursor/hover.cur", "start": 22404413, "end": 22435307}, {"filename": "/Assets/UI/Cursor/hover_press.cur", "start": 22435307, "end": 22466201}, {"filename": "/Assets/UI/Cursor/mouse_mclick.png", "start": 22466201, "end": 22472856}, {"filename": "/Assets/UI/Cursor/mouse_rdrag.png", "start": 22472856, "end": 22480510}, {"filename": "/Assets/UI/Cursor/mouse_wheel.png", "start": 22480510, "end": 22487637}, {"filename": "/Assets/UI/Cursor/normal.cur", "start": 22487637, "end": 22518531}, {"filename": "/Assets/UI/ago_face.png", "start": 22518531, "end": 23128963}, {"filename": "/Assets/UI/battle_sword.png", "start": 23128963, "end": 23166609}, {"filename": "/Assets/UI/buff_attackdown.png", "start": 23166609, "end": 23188475}, {"filename": "/Assets/UI/buff_attackgrowth.png", "start": 23188475, "end": 23211000}, {"filename": "/Assets/UI/buff_attackup.png", "start": 23211000, "end": 23232131}, {"filename": "/Assets/UI/buff_attackupturn.png", "start": 23232131, "end": 23254211}, {"filename": "/Assets/UI/buff_barricade.png", "start": 23254211, "end": 23275840}, {"filename": "/Assets/UI/buff_berserker.png", "start": 23275840, "end": 23300248}, {"filename": "/Assets/UI/buff_bloodflash.png", "start": 23300248, "end": 23323088}, {"filename": "/Assets/UI/buff_bloodthirst.png", "start": 23323088, "end": 23345779}, {"filename": "/Assets/UI/buff_burn.png", "start": 23345779, "end": 23366167}, {"filename": "/Assets/UI/buff_burnguard.png", "start": 23366167, "end": 23388674}, {"filename": "/Assets/UI/buff_burnstrike.png", "start": 23388674, "end": 23412595}, {"filename": "/Assets/UI/buff_cardblock.png", "start": 23412595, "end": 23435929}, {"filename": "/Assets/UI/buff_cathedral.png", "start": 23435929, "end": 23455211}, {"filename": "/Assets/UI/buff_charge.png", "start": 23455211, "end": 23476644}, {"filename": "/Assets/UI/buff_deepstand.png", "start": 23476644, "end": 23498931}, {"filename": "/Assets/UI/buff_defensedown.png", "start": 23498931, "end": 23521218}, {"filename": "/Assets/UI/buff_defenseup.png", "start": 23521218, "end": 23540264}, {"filename": "/Assets/UI/buff_drawperturn.png", "start": 23540264, "end": 23563008}, {"filename": "/Assets/UI/buff_embertrail.png", "start": 23563008, "end": 23586119}, {"filename": "/Assets/UI/buff_frail.png", "start": 23586119, "end": 23607939}, {"filename": "/Assets/UI/buff_frenzy.png", "start": 23607939, "end": 23632562}, {"filename": "/Assets/UI/buff_guardianvow.png", "start": 23632562, "end": 23651847}, {"filename": "/Assets/UI/buff_halfcarry.png", "start": 23651847, "end": 23674868}, {"filename": "/Assets/UI/buff_headweak.png", "start": 23674868, "end": 23696770}, {"filename": "/Assets/UI/buff_hitandrun.png", "start": 23696770, "end": 23719496}, {"filename": "/Assets/UI/buff_holyground.png", "start": 23719496, "end": 23741839}, {"filename": "/Assets/UI/buff_immovable.png", "start": 23741839, "end": 23764043}, {"filename": "/Assets/UI/buff_invincible.png", "start": 23764043, "end": 23785407}, {"filename": "/Assets/UI/buff_knifegen.png", "start": 23785407, "end": 23808620}, {"filename": "/Assets/UI/buff_knifepower.png", "start": 23808620, "end": 23829507}, {"filename": "/Assets/UI/buff_knifethrow.png", "start": 23829507, "end": 23851018}, {"filename": "/Assets/UI/buff_laststand.png", "start": 23851018, "end": 23874166}, {"filename": "/Assets/UI/buff_mire.png", "start": 23874166, "end": 23897471}, {"filename": "/Assets/UI/buff_molt.png", "start": 23897471, "end": 23919981}, {"filename": "/Assets/UI/buff_momentum.png", "start": 23919981, "end": 23940892}, {"filename": "/Assets/UI/buff_movelock.png", "start": 23940892, "end": 23960547}, {"filename": "/Assets/UI/buff_moveup.png", "start": 23960547, "end": 23982295}, {"filename": "/packs/boot_0.ok", "start": 23982295, "end": 23982295}], "remote_package_size": 23982295});

  })();
