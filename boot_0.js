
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
    loadPackage({"files": [{"filename": "/Assets/Data/cards.json", "start": 0, "end": 86508}, {"filename": "/Assets/Data/effects.json", "start": 86508, "end": 173204}, {"filename": "/Assets/Data/encounters.json", "start": 173204, "end": 191780}, {"filename": "/Assets/Data/enemies.json", "start": 191780, "end": 302000}, {"filename": "/Assets/Data/events.json", "start": 302000, "end": 335055}, {"filename": "/Assets/Data/glossary.json", "start": 335055, "end": 344816}, {"filename": "/Assets/Data/materials.json", "start": 344816, "end": 358114}, {"filename": "/Assets/Data/post_look.json", "start": 358114, "end": 361690}, {"filename": "/Assets/Data/quickplay.json", "start": 361690, "end": 363445}, {"filename": "/Assets/Data/relics.json", "start": 363445, "end": 386852}, {"filename": "/Assets/Data/terrains.json", "start": 386852, "end": 390147}, {"filename": "/Assets/Data/textures.json", "start": 390147, "end": 415158}, {"filename": "/Assets/Enemy/fireEnemy.png", "start": 415158, "end": 707845}, {"filename": "/Assets/Enemy/goblin.png", "start": 707845, "end": 1095945}, {"filename": "/Assets/Enemy/slime.png", "start": 1095945, "end": 1461548}, {"filename": "/Assets/Event/shade.png", "start": 1461548, "end": 1461709}, {"filename": "/Assets/Field/CardSelect.jpeg", "start": 1461709, "end": 1472064}, {"filename": "/Assets/Field/CardSelect.png", "start": 1472064, "end": 3220667}, {"filename": "/Assets/Field/cell_panel.png", "start": 3220667, "end": 3225597}, {"filename": "/Assets/Field/cell_stone_0.png", "start": 3225597, "end": 3240210}, {"filename": "/Assets/Field/cell_stone_1.png", "start": 3240210, "end": 3254644}, {"filename": "/Assets/Field/cell_stone_2.png", "start": 3254644, "end": 3269065}, {"filename": "/Assets/Field/cell_stone_3.png", "start": 3269065, "end": 3283405}, {"filename": "/Assets/Field/deco_bush.png", "start": 3283405, "end": 3503672}, {"filename": "/Assets/Field/deco_rock.png", "start": 3503672, "end": 3694795}, {"filename": "/Assets/Field/deco_shadow.png", "start": 3694795, "end": 3698594}, {"filename": "/Assets/Field/deco_tree.png", "start": 3698594, "end": 3974234}, {"filename": "/Assets/Field/ground_grass.png", "start": 3974234, "end": 4451692}, {"filename": "/Assets/Font/MPLUS1p-Bold.ttf", "start": 4451692, "end": 4760900}, {"filename": "/Assets/Font/NotoSerifJP-Bold.ttf", "start": 4760900, "end": 5330560}, {"filename": "/Assets/Font/OFL.txt", "start": 5330560, "end": 5334996}, {"filename": "/Assets/Particles/Slash.png", "start": 5334996, "end": 5358836}, {"filename": "/Assets/Particles/arrow_up.png", "start": 5358836, "end": 5360638}, {"filename": "/Assets/Particles/blood.png", "start": 5360638, "end": 5374208}, {"filename": "/Assets/Particles/circle.png", "start": 5374208, "end": 5440203}, {"filename": "/Assets/Particles/circle_01.png", "start": 5440203, "end": 5487101}, {"filename": "/Assets/Particles/cross.png", "start": 5487101, "end": 5514490}, {"filename": "/Assets/Particles/crosshair.png", "start": 5514490, "end": 5515728}, {"filename": "/Assets/Particles/defend.png", "start": 5515728, "end": 5559627}, {"filename": "/Assets/Particles/fire.png", "start": 5559627, "end": 5659518}, {"filename": "/Assets/Particles/fx_arrow.png", "start": 5659518, "end": 5662940}, {"filename": "/Assets/Particles/fx_bite.png", "start": 5662940, "end": 5728489}, {"filename": "/Assets/Particles/fx_burst.png", "start": 5728489, "end": 5733010}, {"filename": "/Assets/Particles/fx_cloud.png", "start": 5733010, "end": 5807819}, {"filename": "/Assets/Particles/fx_crystal.png", "start": 5807819, "end": 5812176}, {"filename": "/Assets/Particles/fx_curtain.png", "start": 5812176, "end": 5812980}, {"filename": "/Assets/Particles/fx_devour_bottom.png", "start": 5812980, "end": 5928054}, {"filename": "/Assets/Particles/fx_devour_top.png", "start": 5928054, "end": 6043457}, {"filename": "/Assets/Particles/fx_drop_poison.png", "start": 6043457, "end": 6045453}, {"filename": "/Assets/Particles/fx_glitch.png", "start": 6045453, "end": 6046327}, {"filename": "/Assets/Particles/fx_gloss.png", "start": 6046327, "end": 6049905}, {"filename": "/Assets/Particles/fx_muzzle.png", "start": 6049905, "end": 6108270}, {"filename": "/Assets/Particles/fx_noise.png", "start": 6108270, "end": 6143968}, {"filename": "/Assets/Particles/fx_pillar.png", "start": 6143968, "end": 6147657}, {"filename": "/Assets/Particles/fx_ramp_aura.png", "start": 6147657, "end": 6147778}, {"filename": "/Assets/Particles/fx_ramp_fire.png", "start": 6147778, "end": 6148034}, {"filename": "/Assets/Particles/fx_ramp_miasma.png", "start": 6148034, "end": 6148230}, {"filename": "/Assets/Particles/fx_ramp_poison.png", "start": 6148230, "end": 6148405}, {"filename": "/Assets/Particles/fx_ramp_smoke.png", "start": 6148405, "end": 6148637}, {"filename": "/Assets/Particles/fx_ring.png", "start": 6148637, "end": 6161838}, {"filename": "/Assets/Particles/fx_rock_throw.png", "start": 6161838, "end": 6168852}, {"filename": "/Assets/Particles/fx_scale.png", "start": 6168852, "end": 6183363}, {"filename": "/Assets/Particles/fx_shafts_a.png", "start": 6183363, "end": 6229599}, {"filename": "/Assets/Particles/fx_shafts_b.png", "start": 6229599, "end": 6254023}, {"filename": "/Assets/Particles/fx_shape_blob.png", "start": 6254023, "end": 6258420}, {"filename": "/Assets/Particles/fx_shape_burn.png", "start": 6258420, "end": 6259925}, {"filename": "/Assets/Particles/fx_shape_edge.png", "start": 6259925, "end": 6260813}, {"filename": "/Assets/Particles/fx_shape_flame.png", "start": 6260813, "end": 6264679}, {"filename": "/Assets/Particles/fx_shape_miasma.png", "start": 6264679, "end": 6269912}, {"filename": "/Assets/Particles/fx_shape_side_rise.png", "start": 6269912, "end": 6275900}, {"filename": "/Assets/Particles/fx_shape_top_arch.png", "start": 6275900, "end": 6286282}, {"filename": "/Assets/Particles/fx_shard.png", "start": 6286282, "end": 6287202}, {"filename": "/Assets/Particles/fx_shield.png", "start": 6287202, "end": 6301061}, {"filename": "/Assets/Particles/fx_shield_cracked.png", "start": 6301061, "end": 6319564}, {"filename": "/Assets/Particles/fx_softdot.png", "start": 6319564, "end": 6321049}, {"filename": "/Assets/Particles/fx_spark_a.png", "start": 6321049, "end": 6416119}, {"filename": "/Assets/Particles/fx_spark_b.png", "start": 6416119, "end": 6517732}, {"filename": "/Assets/Particles/fx_spike.png", "start": 6517732, "end": 6554744}, {"filename": "/Assets/Particles/fx_splat.png", "start": 6554744, "end": 6568567}, {"filename": "/Assets/Particles/fx_streak.png", "start": 6568567, "end": 6570077}, {"filename": "/Assets/Particles/fx_sweep.png", "start": 6570077, "end": 6592827}, {"filename": "/Assets/Particles/fx_tentacle.png", "start": 6592827, "end": 6594051}, {"filename": "/Assets/Particles/fx_tentacle_tip.png", "start": 6594051, "end": 6598433}, {"filename": "/Assets/Particles/fx_test.png", "start": 6598433, "end": 6618232}, {"filename": "/Assets/Particles/fx_tongue.png", "start": 6618232, "end": 6618532}, {"filename": "/Assets/Particles/fx_tongue_tip.png", "start": 6618532, "end": 6620583}, {"filename": "/Assets/Particles/fx_trail.png", "start": 6620583, "end": 6620786}, {"filename": "/Assets/Particles/fx_twirl_a.png", "start": 6620786, "end": 6671846}, {"filename": "/Assets/Particles/fx_twirl_b.png", "start": 6671846, "end": 6753309}, {"filename": "/Assets/Particles/fx_vignette.png", "start": 6753309, "end": 6755379}, {"filename": "/Assets/Particles/fx_wall.png", "start": 6755379, "end": 6767613}, {"filename": "/Assets/Particles/fx_web.png", "start": 6767613, "end": 6785674}, {"filename": "/Assets/Particles/knife.png", "start": 6785674, "end": 6792414}, {"filename": "/Assets/Particles/magic.png", "start": 6792414, "end": 6867208}, {"filename": "/Assets/Particles/meteor.png", "start": 6867208, "end": 7691121}, {"filename": "/Assets/Particles/meteor2.png", "start": 7691121, "end": 7721724}, {"filename": "/Assets/Particles/skull.png", "start": 7721724, "end": 7768943}, {"filename": "/Assets/Particles/smash.png", "start": 7768943, "end": 7806889}, {"filename": "/Assets/Particles/smoke.png", "start": 7806889, "end": 7904341}, {"filename": "/Assets/Particles/star.png", "start": 7904341, "end": 7946459}, {"filename": "/Assets/Player/kakashi.png", "start": 7946459, "end": 8023909}, {"filename": "/Assets/Player/player.png", "start": 8023909, "end": 8657332}, {"filename": "/Assets/Player/player_back.png", "start": 8657332, "end": 8982132}, {"filename": "/Assets/Player/player_back_attack.png", "start": 8982132, "end": 9329660}, {"filename": "/Assets/Player/player_back_hurt.png", "start": 9329660, "end": 9650909}, {"filename": "/Assets/Player/player_back_idle.png", "start": 9650909, "end": 9956714}, {"filename": "/Assets/Player/player_back_skill.png", "start": 9956714, "end": 10513413}, {"filename": "/Assets/Player/player_front.png", "start": 10513413, "end": 10947019}, {"filename": "/Assets/Player/player_front_attack.png", "start": 10947019, "end": 11326652}, {"filename": "/Assets/Player/player_front_hurt.png", "start": 11326652, "end": 11722905}, {"filename": "/Assets/Player/player_front_idle.png", "start": 11722905, "end": 12098786}, {"filename": "/Assets/Player/player_front_skill.png", "start": 12098786, "end": 12729359}, {"filename": "/Assets/Player/player_side.png", "start": 12729359, "end": 13160805}, {"filename": "/Assets/Player/player_side_attack.png", "start": 13160805, "end": 13597112}, {"filename": "/Assets/Player/player_side_hurt.png", "start": 13597112, "end": 14008325}, {"filename": "/Assets/Player/player_side_idle.png", "start": 14008325, "end": 14411358}, {"filename": "/Assets/Player/player_side_skill.png", "start": 14411358, "end": 15052475}, {"filename": "/Assets/Sound/bgm/Title.mp3", "start": 15052475, "end": 17582425}, {"filename": "/Assets/Sound/se/bite.mp3", "start": 17582425, "end": 17603205}, {"filename": "/Assets/Sound/se/buff.mp3", "start": 17603205, "end": 17640113}, {"filename": "/Assets/Sound/se/card.mp3", "start": 17640113, "end": 17657821}, {"filename": "/Assets/Sound/se/card_burn.mp3", "start": 17657821, "end": 17680905}, {"filename": "/Assets/Sound/se/claw.mp3", "start": 17680905, "end": 17697077}, {"filename": "/Assets/Sound/se/click.mp3", "start": 17697077, "end": 17733217}, {"filename": "/Assets/Sound/se/coin.wav", "start": 17733217, "end": 17906149}, {"filename": "/Assets/Sound/se/coin_get.wav", "start": 17906149, "end": 18148163}, {"filename": "/Assets/Sound/se/crystal.mp3", "start": 18148163, "end": 18175855}, {"filename": "/Assets/Sound/se/crystal_spike.mp3", "start": 18175855, "end": 18188955}, {"filename": "/Assets/Sound/se/debuff.wav", "start": 18188955, "end": 18361833}, {"filename": "/Assets/Sound/se/dragon_roar.mp3", "start": 18361833, "end": 18423317}, {"filename": "/Assets/Sound/se/draw.mp3", "start": 18423317, "end": 18438721}, {"filename": "/Assets/Sound/se/egg_hatch.mp3", "start": 18438721, "end": 18459501}, {"filename": "/Assets/Sound/se/egg_wobble.mp3", "start": 18459501, "end": 18485657}, {"filename": "/Assets/Sound/se/enemy_die.mp3", "start": 18485657, "end": 18527173}, {"filename": "/Assets/Sound/se/explosion.wav", "start": 18527173, "end": 18949703}, {"filename": "/Assets/Sound/se/faith_engrave.wav", "start": 18949703, "end": 19431327}, {"filename": "/Assets/Sound/se/faith_smite.wav", "start": 19431327, "end": 19745081}, {"filename": "/Assets/Sound/se/fire_breath.mp3", "start": 19745081, "end": 19785061}, {"filename": "/Assets/Sound/se/fuse_beep.wav", "start": 19785061, "end": 19793779}, {"filename": "/Assets/Sound/se/gas.mp3", "start": 19793779, "end": 19830687}, {"filename": "/Assets/Sound/se/heartbeat.wav", "start": 19830687, "end": 19888379}, {"filename": "/Assets/Sound/se/hit.mp3", "start": 19888379, "end": 19902247}, {"filename": "/Assets/Sound/se/hover.mp3", "start": 19902247, "end": 19909203}, {"filename": "/Assets/Sound/se/player_hurt.wav", "start": 19909203, "end": 19970773}, {"filename": "/Assets/Sound/se/poison.wav", "start": 19970773, "end": 20159011}, {"filename": "/Assets/Sound/se/quake.mp3", "start": 20159011, "end": 20226639}, {"filename": "/Assets/Sound/se/roar.mp3", "start": 20226639, "end": 20305019}, {"filename": "/Assets/Sound/se/rock_hit.mp3", "start": 20305019, "end": 20335783}, {"filename": "/Assets/Sound/se/shield.mp3", "start": 20335783, "end": 20367315}, {"filename": "/Assets/Sound/se/shock.mp3", "start": 20367315, "end": 20386559}, {"filename": "/Assets/Sound/se/slime.mp3", "start": 20386559, "end": 20401195}, {"filename": "/Assets/Sound/se/step3_1.wav", "start": 20401195, "end": 20557181}, {"filename": "/Assets/Sound/se/step3_2.wav", "start": 20557181, "end": 20839883}, {"filename": "/Assets/Sound/se/step3_3.wav", "start": 20839883, "end": 21076509}, {"filename": "/Assets/Sound/se/step_1.wav", "start": 21076509, "end": 21122667}, {"filename": "/Assets/Sound/se/step_2.wav", "start": 21122667, "end": 21172665}, {"filename": "/Assets/Sound/se/step_3.wav", "start": 21172665, "end": 21218823}, {"filename": "/Assets/Sound/se/sword_1.mp3", "start": 21218823, "end": 21235763}, {"filename": "/Assets/Sound/se/sword_2.mp3", "start": 21235763, "end": 21252703}, {"filename": "/Assets/Sound/se/sword_3.mp3", "start": 21252703, "end": 21269643}, {"filename": "/Assets/Sound/se/sword_4.mp3", "start": 21269643, "end": 21286583}, {"filename": "/Assets/Sound/se/title_sword.wav", "start": 21286583, "end": 21497861}, {"filename": "/Assets/Sound/se/transform.mp3", "start": 21497861, "end": 21537073}, {"filename": "/Assets/Sound/se/trap_set.wav", "start": 21537073, "end": 21587167}, {"filename": "/Assets/Sound/se/turn_enemy.mp3", "start": 21587167, "end": 21614859}, {"filename": "/Assets/Sound/se/turn_player.mp3", "start": 21614859, "end": 21642551}, {"filename": "/Assets/Sound/se/upgrade.wav", "start": 21642551, "end": 21946059}, {"filename": "/Assets/Sound/se/warp.mp3", "start": 21946059, "end": 21973751}, {"filename": "/Assets/Sound/se/web.mp3", "start": 21973751, "end": 21985315}, {"filename": "/Assets/Test/White.png", "start": 21985315, "end": 21986037}, {"filename": "/Assets/UI/CREDITS.txt", "start": 21986037, "end": 22001390}, {"filename": "/Assets/UI/Cursor/camera.cur", "start": 22001390, "end": 22032284}, {"filename": "/Assets/UI/Cursor/hover.cur", "start": 22032284, "end": 22063178}, {"filename": "/Assets/UI/Cursor/hover_press.cur", "start": 22063178, "end": 22094072}, {"filename": "/Assets/UI/Cursor/mouse_mclick.png", "start": 22094072, "end": 22100727}, {"filename": "/Assets/UI/Cursor/mouse_rdrag.png", "start": 22100727, "end": 22108381}, {"filename": "/Assets/UI/Cursor/mouse_wheel.png", "start": 22108381, "end": 22115508}, {"filename": "/Assets/UI/Cursor/normal.cur", "start": 22115508, "end": 22146402}, {"filename": "/Assets/UI/Cursor/touch_home.png", "start": 22146402, "end": 22152235}, {"filename": "/Assets/UI/Cursor/touch_pan.png", "start": 22152235, "end": 22159767}, {"filename": "/Assets/UI/Cursor/touch_pinch.png", "start": 22159767, "end": 22169113}, {"filename": "/Assets/UI/ago_face.png", "start": 22169113, "end": 22779545}, {"filename": "/Assets/UI/aim_chevron.png", "start": 22779545, "end": 22781132}, {"filename": "/Assets/UI/aim_head.png", "start": 22781132, "end": 22782555}, {"filename": "/Assets/UI/battle_sword.png", "start": 22782555, "end": 22820201}, {"filename": "/Assets/UI/buff_attackdown.png", "start": 22820201, "end": 22842067}, {"filename": "/Assets/UI/buff_attackgrowth.png", "start": 22842067, "end": 22864592}, {"filename": "/Assets/UI/buff_attackup.png", "start": 22864592, "end": 22885723}, {"filename": "/Assets/UI/buff_attackupturn.png", "start": 22885723, "end": 22907803}, {"filename": "/Assets/UI/buff_barricade.png", "start": 22907803, "end": 22929432}, {"filename": "/Assets/UI/buff_berserker.png", "start": 22929432, "end": 22953840}, {"filename": "/Assets/UI/buff_bloodflash.png", "start": 22953840, "end": 22976680}, {"filename": "/Assets/UI/buff_bloodthirst.png", "start": 22976680, "end": 22999371}, {"filename": "/Assets/UI/buff_burn.png", "start": 22999371, "end": 23019759}, {"filename": "/Assets/UI/buff_burnguard.png", "start": 23019759, "end": 23042266}, {"filename": "/Assets/UI/buff_burnstrike.png", "start": 23042266, "end": 23066187}, {"filename": "/Assets/UI/buff_cardblock.png", "start": 23066187, "end": 23089521}, {"filename": "/Assets/UI/buff_cathedral.png", "start": 23089521, "end": 23108803}, {"filename": "/Assets/UI/buff_charge.png", "start": 23108803, "end": 23130236}, {"filename": "/Assets/UI/buff_deepstand.png", "start": 23130236, "end": 23152523}, {"filename": "/Assets/UI/buff_defensedown.png", "start": 23152523, "end": 23174810}, {"filename": "/Assets/UI/buff_defenseup.png", "start": 23174810, "end": 23193856}, {"filename": "/Assets/UI/buff_drawperturn.png", "start": 23193856, "end": 23216600}, {"filename": "/Assets/UI/buff_embertrail.png", "start": 23216600, "end": 23239711}, {"filename": "/Assets/UI/buff_frail.png", "start": 23239711, "end": 23261531}, {"filename": "/Assets/UI/buff_frenzy.png", "start": 23261531, "end": 23286154}, {"filename": "/Assets/UI/buff_guardianvow.png", "start": 23286154, "end": 23305439}, {"filename": "/Assets/UI/buff_halfcarry.png", "start": 23305439, "end": 23328460}, {"filename": "/Assets/UI/buff_headweak.png", "start": 23328460, "end": 23350362}, {"filename": "/Assets/UI/buff_hitandrun.png", "start": 23350362, "end": 23373088}, {"filename": "/Assets/UI/buff_holyground.png", "start": 23373088, "end": 23395431}, {"filename": "/Assets/UI/buff_immovable.png", "start": 23395431, "end": 23417635}, {"filename": "/Assets/UI/buff_invincible.png", "start": 23417635, "end": 23438999}, {"filename": "/Assets/UI/buff_knifegen.png", "start": 23438999, "end": 23462212}, {"filename": "/Assets/UI/buff_knifepower.png", "start": 23462212, "end": 23483099}, {"filename": "/Assets/UI/buff_knifethrow.png", "start": 23483099, "end": 23504610}, {"filename": "/Assets/UI/buff_laststand.png", "start": 23504610, "end": 23527758}, {"filename": "/Assets/UI/buff_mire.png", "start": 23527758, "end": 23551063}, {"filename": "/Assets/UI/buff_molt.png", "start": 23551063, "end": 23573573}, {"filename": "/Assets/UI/buff_momentum.png", "start": 23573573, "end": 23594484}, {"filename": "/Assets/UI/buff_movelock.png", "start": 23594484, "end": 23614139}, {"filename": "/Assets/UI/buff_moveup.png", "start": 23614139, "end": 23635887}, {"filename": "/Assets/UI/buff_noxiousfumes.png", "start": 23635887, "end": 23659757}, {"filename": "/Assets/UI/buff_poison.png", "start": 23659757, "end": 23681200}, {"filename": "/Assets/UI/buff_rangeup.png", "start": 23681200, "end": 23705218}, {"filename": "/Assets/UI/buff_reposition.png", "start": 23705218, "end": 23726577}, {"filename": "/Assets/UI/buff_riposte.png", "start": 23726577, "end": 23750708}, {"filename": "/Assets/UI/buff_root.png", "start": 23750708, "end": 23773655}, {"filename": "/Assets/UI/buff_sanctuary.png", "start": 23773655, "end": 23796407}, {"filename": "/Assets/UI/buff_slow.png", "start": 23796407, "end": 23817406}, {"filename": "/Assets/UI/buff_standfirm.png", "start": 23817406, "end": 23840514}, {"filename": "/Assets/UI/buff_thorns.png", "start": 23840514, "end": 23861127}, {"filename": "/Assets/UI/buff_toxicrhythm.png", "start": 23861127, "end": 23880560}, {"filename": "/Assets/UI/buff_trappower.png", "start": 23880560, "end": 23903616}, {"filename": "/Assets/UI/buff_vulnerable.png", "start": 23903616, "end": 23923792}, {"filename": "/Assets/UI/buff_weak.png", "start": 23923792, "end": 23943702}, {"filename": "/Assets/UI/faith_1.png", "start": 23943702, "end": 23950877}, {"filename": "/Assets/UI/faith_10.png", "start": 23950877, "end": 23969905}, {"filename": "/Assets/UI/faith_2.png", "start": 23969905, "end": 23978739}, {"filename": "/Assets/UI/faith_3.png", "start": 23978739, "end": 23988659}, {"filename": "/packs/boot_0.ok", "start": 23988659, "end": 23988659}], "remote_package_size": 23988659});

  })();
