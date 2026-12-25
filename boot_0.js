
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
    loadPackage({"files": [{"filename": "/Assets/Data/cards.json", "start": 0, "end": 86518}, {"filename": "/Assets/Data/effects.json", "start": 86518, "end": 173214}, {"filename": "/Assets/Data/encounters.json", "start": 173214, "end": 191790}, {"filename": "/Assets/Data/enemies.json", "start": 191790, "end": 302010}, {"filename": "/Assets/Data/events.json", "start": 302010, "end": 335065}, {"filename": "/Assets/Data/glossary.json", "start": 335065, "end": 344826}, {"filename": "/Assets/Data/materials.json", "start": 344826, "end": 358124}, {"filename": "/Assets/Data/post_look.json", "start": 358124, "end": 361700}, {"filename": "/Assets/Data/quickplay.json", "start": 361700, "end": 363455}, {"filename": "/Assets/Data/relics.json", "start": 363455, "end": 386862}, {"filename": "/Assets/Data/terrains.json", "start": 386862, "end": 390157}, {"filename": "/Assets/Data/textures.json", "start": 390157, "end": 415527}, {"filename": "/Assets/Enemy/fireEnemy.png", "start": 415527, "end": 708214}, {"filename": "/Assets/Enemy/goblin.png", "start": 708214, "end": 1096314}, {"filename": "/Assets/Enemy/slime.png", "start": 1096314, "end": 1461917}, {"filename": "/Assets/Event/shade.png", "start": 1461917, "end": 1462078}, {"filename": "/Assets/Field/CardSelect.jpeg", "start": 1462078, "end": 1472433}, {"filename": "/Assets/Field/CardSelect.png", "start": 1472433, "end": 3221036}, {"filename": "/Assets/Field/cell_panel.png", "start": 3221036, "end": 3225966}, {"filename": "/Assets/Field/cell_stone_0.png", "start": 3225966, "end": 3240579}, {"filename": "/Assets/Field/cell_stone_1.png", "start": 3240579, "end": 3255013}, {"filename": "/Assets/Field/cell_stone_2.png", "start": 3255013, "end": 3269434}, {"filename": "/Assets/Field/cell_stone_3.png", "start": 3269434, "end": 3283774}, {"filename": "/Assets/Field/deco_bush.png", "start": 3283774, "end": 3504041}, {"filename": "/Assets/Field/deco_rock.png", "start": 3504041, "end": 3695164}, {"filename": "/Assets/Field/deco_shadow.png", "start": 3695164, "end": 3698963}, {"filename": "/Assets/Field/deco_tree.png", "start": 3698963, "end": 3974603}, {"filename": "/Assets/Field/ground_grass.png", "start": 3974603, "end": 4452061}, {"filename": "/Assets/Font/MPLUS1p-Bold.ttf", "start": 4452061, "end": 4761269}, {"filename": "/Assets/Font/NotoSerifJP-Bold.ttf", "start": 4761269, "end": 5330929}, {"filename": "/Assets/Font/OFL.txt", "start": 5330929, "end": 5335365}, {"filename": "/Assets/Particles/Slash.png", "start": 5335365, "end": 5359205}, {"filename": "/Assets/Particles/arrow_up.png", "start": 5359205, "end": 5361007}, {"filename": "/Assets/Particles/blood.png", "start": 5361007, "end": 5374577}, {"filename": "/Assets/Particles/circle.png", "start": 5374577, "end": 5440572}, {"filename": "/Assets/Particles/circle_01.png", "start": 5440572, "end": 5487470}, {"filename": "/Assets/Particles/cross.png", "start": 5487470, "end": 5514859}, {"filename": "/Assets/Particles/crosshair.png", "start": 5514859, "end": 5516097}, {"filename": "/Assets/Particles/defend.png", "start": 5516097, "end": 5559996}, {"filename": "/Assets/Particles/fire.png", "start": 5559996, "end": 5659887}, {"filename": "/Assets/Particles/fx_arrow.png", "start": 5659887, "end": 5663309}, {"filename": "/Assets/Particles/fx_bite.png", "start": 5663309, "end": 5728858}, {"filename": "/Assets/Particles/fx_burst.png", "start": 5728858, "end": 5733379}, {"filename": "/Assets/Particles/fx_cloud.png", "start": 5733379, "end": 5808188}, {"filename": "/Assets/Particles/fx_crystal.png", "start": 5808188, "end": 5812545}, {"filename": "/Assets/Particles/fx_curtain.png", "start": 5812545, "end": 5813349}, {"filename": "/Assets/Particles/fx_devour_bottom.png", "start": 5813349, "end": 5928423}, {"filename": "/Assets/Particles/fx_devour_top.png", "start": 5928423, "end": 6043826}, {"filename": "/Assets/Particles/fx_drop_poison.png", "start": 6043826, "end": 6045822}, {"filename": "/Assets/Particles/fx_glitch.png", "start": 6045822, "end": 6046696}, {"filename": "/Assets/Particles/fx_gloss.png", "start": 6046696, "end": 6050274}, {"filename": "/Assets/Particles/fx_muzzle.png", "start": 6050274, "end": 6108639}, {"filename": "/Assets/Particles/fx_noise.png", "start": 6108639, "end": 6144337}, {"filename": "/Assets/Particles/fx_pillar.png", "start": 6144337, "end": 6148026}, {"filename": "/Assets/Particles/fx_ramp_aura.png", "start": 6148026, "end": 6148147}, {"filename": "/Assets/Particles/fx_ramp_fire.png", "start": 6148147, "end": 6148403}, {"filename": "/Assets/Particles/fx_ramp_miasma.png", "start": 6148403, "end": 6148599}, {"filename": "/Assets/Particles/fx_ramp_poison.png", "start": 6148599, "end": 6148774}, {"filename": "/Assets/Particles/fx_ramp_smoke.png", "start": 6148774, "end": 6149006}, {"filename": "/Assets/Particles/fx_ring.png", "start": 6149006, "end": 6162207}, {"filename": "/Assets/Particles/fx_rock_throw.png", "start": 6162207, "end": 6169221}, {"filename": "/Assets/Particles/fx_scale.png", "start": 6169221, "end": 6183732}, {"filename": "/Assets/Particles/fx_shafts_a.png", "start": 6183732, "end": 6229968}, {"filename": "/Assets/Particles/fx_shafts_b.png", "start": 6229968, "end": 6254392}, {"filename": "/Assets/Particles/fx_shape_blob.png", "start": 6254392, "end": 6258789}, {"filename": "/Assets/Particles/fx_shape_burn.png", "start": 6258789, "end": 6260294}, {"filename": "/Assets/Particles/fx_shape_edge.png", "start": 6260294, "end": 6261182}, {"filename": "/Assets/Particles/fx_shape_flame.png", "start": 6261182, "end": 6265048}, {"filename": "/Assets/Particles/fx_shape_miasma.png", "start": 6265048, "end": 6270281}, {"filename": "/Assets/Particles/fx_shape_side_rise.png", "start": 6270281, "end": 6276269}, {"filename": "/Assets/Particles/fx_shape_top_arch.png", "start": 6276269, "end": 6286651}, {"filename": "/Assets/Particles/fx_shard.png", "start": 6286651, "end": 6287571}, {"filename": "/Assets/Particles/fx_shield.png", "start": 6287571, "end": 6301430}, {"filename": "/Assets/Particles/fx_shield_cracked.png", "start": 6301430, "end": 6319933}, {"filename": "/Assets/Particles/fx_softdot.png", "start": 6319933, "end": 6321418}, {"filename": "/Assets/Particles/fx_spark_a.png", "start": 6321418, "end": 6416488}, {"filename": "/Assets/Particles/fx_spark_b.png", "start": 6416488, "end": 6518101}, {"filename": "/Assets/Particles/fx_spike.png", "start": 6518101, "end": 6555113}, {"filename": "/Assets/Particles/fx_splat.png", "start": 6555113, "end": 6568936}, {"filename": "/Assets/Particles/fx_streak.png", "start": 6568936, "end": 6570446}, {"filename": "/Assets/Particles/fx_sweep.png", "start": 6570446, "end": 6593196}, {"filename": "/Assets/Particles/fx_tentacle.png", "start": 6593196, "end": 6594420}, {"filename": "/Assets/Particles/fx_tentacle_tip.png", "start": 6594420, "end": 6598802}, {"filename": "/Assets/Particles/fx_test.png", "start": 6598802, "end": 6618601}, {"filename": "/Assets/Particles/fx_tongue.png", "start": 6618601, "end": 6618901}, {"filename": "/Assets/Particles/fx_tongue_tip.png", "start": 6618901, "end": 6620952}, {"filename": "/Assets/Particles/fx_trail.png", "start": 6620952, "end": 6621155}, {"filename": "/Assets/Particles/fx_twirl_a.png", "start": 6621155, "end": 6672215}, {"filename": "/Assets/Particles/fx_twirl_b.png", "start": 6672215, "end": 6753678}, {"filename": "/Assets/Particles/fx_vignette.png", "start": 6753678, "end": 6755748}, {"filename": "/Assets/Particles/fx_wall.png", "start": 6755748, "end": 6767982}, {"filename": "/Assets/Particles/fx_web.png", "start": 6767982, "end": 6786043}, {"filename": "/Assets/Particles/knife.png", "start": 6786043, "end": 6792783}, {"filename": "/Assets/Particles/magic.png", "start": 6792783, "end": 6867577}, {"filename": "/Assets/Particles/meteor.png", "start": 6867577, "end": 7691490}, {"filename": "/Assets/Particles/meteor2.png", "start": 7691490, "end": 7722093}, {"filename": "/Assets/Particles/skull.png", "start": 7722093, "end": 7769312}, {"filename": "/Assets/Particles/smash.png", "start": 7769312, "end": 7807258}, {"filename": "/Assets/Particles/smoke.png", "start": 7807258, "end": 7904710}, {"filename": "/Assets/Particles/star.png", "start": 7904710, "end": 7946828}, {"filename": "/Assets/Player/kakashi.png", "start": 7946828, "end": 8024278}, {"filename": "/Assets/Player/player.png", "start": 8024278, "end": 8657701}, {"filename": "/Assets/Player/player_back.png", "start": 8657701, "end": 8982501}, {"filename": "/Assets/Player/player_back_attack.png", "start": 8982501, "end": 9330029}, {"filename": "/Assets/Player/player_back_hurt.png", "start": 9330029, "end": 9651278}, {"filename": "/Assets/Player/player_back_idle.png", "start": 9651278, "end": 9957083}, {"filename": "/Assets/Player/player_back_skill.png", "start": 9957083, "end": 10513782}, {"filename": "/Assets/Player/player_front.png", "start": 10513782, "end": 10947388}, {"filename": "/Assets/Player/player_front_attack.png", "start": 10947388, "end": 11327021}, {"filename": "/Assets/Player/player_front_hurt.png", "start": 11327021, "end": 11723274}, {"filename": "/Assets/Player/player_front_idle.png", "start": 11723274, "end": 12099155}, {"filename": "/Assets/Player/player_front_skill.png", "start": 12099155, "end": 12729728}, {"filename": "/Assets/Player/player_side.png", "start": 12729728, "end": 13161174}, {"filename": "/Assets/Player/player_side_attack.png", "start": 13161174, "end": 13597481}, {"filename": "/Assets/Player/player_side_hurt.png", "start": 13597481, "end": 14008694}, {"filename": "/Assets/Player/player_side_idle.png", "start": 14008694, "end": 14411727}, {"filename": "/Assets/Player/player_side_skill.png", "start": 14411727, "end": 15052844}, {"filename": "/Assets/Sound/bgm/Title.mp3", "start": 15052844, "end": 17582794}, {"filename": "/Assets/Sound/se/bite.mp3", "start": 17582794, "end": 17603574}, {"filename": "/Assets/Sound/se/buff.mp3", "start": 17603574, "end": 17640482}, {"filename": "/Assets/Sound/se/card.mp3", "start": 17640482, "end": 17658190}, {"filename": "/Assets/Sound/se/card_burn.mp3", "start": 17658190, "end": 17681274}, {"filename": "/Assets/Sound/se/claw.mp3", "start": 17681274, "end": 17697446}, {"filename": "/Assets/Sound/se/click.mp3", "start": 17697446, "end": 17733586}, {"filename": "/Assets/Sound/se/coin.wav", "start": 17733586, "end": 17906518}, {"filename": "/Assets/Sound/se/coin_get.wav", "start": 17906518, "end": 18148532}, {"filename": "/Assets/Sound/se/crystal.mp3", "start": 18148532, "end": 18176224}, {"filename": "/Assets/Sound/se/crystal_spike.mp3", "start": 18176224, "end": 18189324}, {"filename": "/Assets/Sound/se/debuff.wav", "start": 18189324, "end": 18362202}, {"filename": "/Assets/Sound/se/dragon_roar.mp3", "start": 18362202, "end": 18423686}, {"filename": "/Assets/Sound/se/draw.mp3", "start": 18423686, "end": 18439090}, {"filename": "/Assets/Sound/se/egg_hatch.mp3", "start": 18439090, "end": 18459870}, {"filename": "/Assets/Sound/se/egg_wobble.mp3", "start": 18459870, "end": 18486026}, {"filename": "/Assets/Sound/se/enemy_die.mp3", "start": 18486026, "end": 18527542}, {"filename": "/Assets/Sound/se/explosion.wav", "start": 18527542, "end": 18950072}, {"filename": "/Assets/Sound/se/faith_engrave.wav", "start": 18950072, "end": 19431696}, {"filename": "/Assets/Sound/se/faith_smite.wav", "start": 19431696, "end": 19745450}, {"filename": "/Assets/Sound/se/fire_breath.mp3", "start": 19745450, "end": 19785430}, {"filename": "/Assets/Sound/se/fuse_beep.wav", "start": 19785430, "end": 19794148}, {"filename": "/Assets/Sound/se/gas.mp3", "start": 19794148, "end": 19831056}, {"filename": "/Assets/Sound/se/heartbeat.wav", "start": 19831056, "end": 19888748}, {"filename": "/Assets/Sound/se/hit.mp3", "start": 19888748, "end": 19902616}, {"filename": "/Assets/Sound/se/hover.mp3", "start": 19902616, "end": 19909572}, {"filename": "/Assets/Sound/se/player_hurt.wav", "start": 19909572, "end": 19971142}, {"filename": "/Assets/Sound/se/poison.wav", "start": 19971142, "end": 20159380}, {"filename": "/Assets/Sound/se/quake.mp3", "start": 20159380, "end": 20227008}, {"filename": "/Assets/Sound/se/roar.mp3", "start": 20227008, "end": 20305388}, {"filename": "/Assets/Sound/se/rock_hit.mp3", "start": 20305388, "end": 20336152}, {"filename": "/Assets/Sound/se/shield.mp3", "start": 20336152, "end": 20367684}, {"filename": "/Assets/Sound/se/shock.mp3", "start": 20367684, "end": 20386928}, {"filename": "/Assets/Sound/se/slime.mp3", "start": 20386928, "end": 20401564}, {"filename": "/Assets/Sound/se/step3_1.wav", "start": 20401564, "end": 20557550}, {"filename": "/Assets/Sound/se/step3_2.wav", "start": 20557550, "end": 20840252}, {"filename": "/Assets/Sound/se/step3_3.wav", "start": 20840252, "end": 21076878}, {"filename": "/Assets/Sound/se/step_1.wav", "start": 21076878, "end": 21123036}, {"filename": "/Assets/Sound/se/step_2.wav", "start": 21123036, "end": 21173034}, {"filename": "/Assets/Sound/se/step_3.wav", "start": 21173034, "end": 21219192}, {"filename": "/Assets/Sound/se/sword_1.mp3", "start": 21219192, "end": 21236132}, {"filename": "/Assets/Sound/se/sword_2.mp3", "start": 21236132, "end": 21253072}, {"filename": "/Assets/Sound/se/sword_3.mp3", "start": 21253072, "end": 21270012}, {"filename": "/Assets/Sound/se/sword_4.mp3", "start": 21270012, "end": 21286952}, {"filename": "/Assets/Sound/se/title_sword.wav", "start": 21286952, "end": 21498230}, {"filename": "/Assets/Sound/se/transform.mp3", "start": 21498230, "end": 21537442}, {"filename": "/Assets/Sound/se/trap_set.wav", "start": 21537442, "end": 21587536}, {"filename": "/Assets/Sound/se/turn_enemy.mp3", "start": 21587536, "end": 21615228}, {"filename": "/Assets/Sound/se/turn_player.mp3", "start": 21615228, "end": 21642920}, {"filename": "/Assets/Sound/se/upgrade.wav", "start": 21642920, "end": 21946428}, {"filename": "/Assets/Sound/se/warp.mp3", "start": 21946428, "end": 21974120}, {"filename": "/Assets/Sound/se/web.mp3", "start": 21974120, "end": 21985684}, {"filename": "/Assets/Test/White.png", "start": 21985684, "end": 21986406}, {"filename": "/Assets/UI/CREDITS.txt", "start": 21986406, "end": 22001759}, {"filename": "/Assets/UI/Cursor/camera.cur", "start": 22001759, "end": 22032653}, {"filename": "/Assets/UI/Cursor/hover.cur", "start": 22032653, "end": 22063547}, {"filename": "/Assets/UI/Cursor/hover_press.cur", "start": 22063547, "end": 22094441}, {"filename": "/Assets/UI/Cursor/mouse_mclick.png", "start": 22094441, "end": 22101096}, {"filename": "/Assets/UI/Cursor/mouse_rdrag.png", "start": 22101096, "end": 22108750}, {"filename": "/Assets/UI/Cursor/mouse_wheel.png", "start": 22108750, "end": 22115877}, {"filename": "/Assets/UI/Cursor/normal.cur", "start": 22115877, "end": 22146771}, {"filename": "/Assets/UI/Cursor/touch_home.png", "start": 22146771, "end": 22152604}, {"filename": "/Assets/UI/Cursor/touch_pan.png", "start": 22152604, "end": 22160136}, {"filename": "/Assets/UI/Cursor/touch_pinch.png", "start": 22160136, "end": 22169482}, {"filename": "/Assets/UI/ago_face.png", "start": 22169482, "end": 22779914}, {"filename": "/Assets/UI/aim_chevron.png", "start": 22779914, "end": 22781501}, {"filename": "/Assets/UI/aim_head.png", "start": 22781501, "end": 22782924}, {"filename": "/Assets/UI/battle_sword.png", "start": 22782924, "end": 22820570}, {"filename": "/Assets/UI/buff_attackdown.png", "start": 22820570, "end": 22842436}, {"filename": "/Assets/UI/buff_attackgrowth.png", "start": 22842436, "end": 22864961}, {"filename": "/Assets/UI/buff_attackup.png", "start": 22864961, "end": 22886092}, {"filename": "/Assets/UI/buff_attackupturn.png", "start": 22886092, "end": 22908172}, {"filename": "/Assets/UI/buff_barricade.png", "start": 22908172, "end": 22929801}, {"filename": "/Assets/UI/buff_berserker.png", "start": 22929801, "end": 22954209}, {"filename": "/Assets/UI/buff_bloodflash.png", "start": 22954209, "end": 22977049}, {"filename": "/Assets/UI/buff_bloodthirst.png", "start": 22977049, "end": 22999740}, {"filename": "/Assets/UI/buff_burn.png", "start": 22999740, "end": 23020128}, {"filename": "/Assets/UI/buff_burnguard.png", "start": 23020128, "end": 23042635}, {"filename": "/Assets/UI/buff_burnstrike.png", "start": 23042635, "end": 23066556}, {"filename": "/Assets/UI/buff_cardblock.png", "start": 23066556, "end": 23089890}, {"filename": "/Assets/UI/buff_cathedral.png", "start": 23089890, "end": 23109172}, {"filename": "/Assets/UI/buff_charge.png", "start": 23109172, "end": 23130605}, {"filename": "/Assets/UI/buff_deepstand.png", "start": 23130605, "end": 23152892}, {"filename": "/Assets/UI/buff_defensedown.png", "start": 23152892, "end": 23175179}, {"filename": "/Assets/UI/buff_defenseup.png", "start": 23175179, "end": 23194225}, {"filename": "/Assets/UI/buff_drawperturn.png", "start": 23194225, "end": 23216969}, {"filename": "/Assets/UI/buff_embertrail.png", "start": 23216969, "end": 23240080}, {"filename": "/Assets/UI/buff_frail.png", "start": 23240080, "end": 23261900}, {"filename": "/Assets/UI/buff_frenzy.png", "start": 23261900, "end": 23286523}, {"filename": "/Assets/UI/buff_guardianvow.png", "start": 23286523, "end": 23305808}, {"filename": "/Assets/UI/buff_halfcarry.png", "start": 23305808, "end": 23328829}, {"filename": "/Assets/UI/buff_headweak.png", "start": 23328829, "end": 23350731}, {"filename": "/Assets/UI/buff_hitandrun.png", "start": 23350731, "end": 23373457}, {"filename": "/Assets/UI/buff_holyground.png", "start": 23373457, "end": 23395800}, {"filename": "/Assets/UI/buff_immovable.png", "start": 23395800, "end": 23418004}, {"filename": "/Assets/UI/buff_invincible.png", "start": 23418004, "end": 23439368}, {"filename": "/Assets/UI/buff_knifegen.png", "start": 23439368, "end": 23462581}, {"filename": "/Assets/UI/buff_knifepower.png", "start": 23462581, "end": 23483468}, {"filename": "/Assets/UI/buff_knifethrow.png", "start": 23483468, "end": 23504979}, {"filename": "/Assets/UI/buff_laststand.png", "start": 23504979, "end": 23528127}, {"filename": "/Assets/UI/buff_mire.png", "start": 23528127, "end": 23551432}, {"filename": "/Assets/UI/buff_molt.png", "start": 23551432, "end": 23573942}, {"filename": "/Assets/UI/buff_momentum.png", "start": 23573942, "end": 23594853}, {"filename": "/Assets/UI/buff_movelock.png", "start": 23594853, "end": 23614508}, {"filename": "/Assets/UI/buff_moveup.png", "start": 23614508, "end": 23636256}, {"filename": "/Assets/UI/buff_noxiousfumes.png", "start": 23636256, "end": 23660126}, {"filename": "/Assets/UI/buff_poison.png", "start": 23660126, "end": 23681569}, {"filename": "/Assets/UI/buff_rangeup.png", "start": 23681569, "end": 23705587}, {"filename": "/Assets/UI/buff_reposition.png", "start": 23705587, "end": 23726946}, {"filename": "/Assets/UI/buff_riposte.png", "start": 23726946, "end": 23751077}, {"filename": "/Assets/UI/buff_root.png", "start": 23751077, "end": 23774024}, {"filename": "/Assets/UI/buff_sanctuary.png", "start": 23774024, "end": 23796776}, {"filename": "/Assets/UI/buff_slow.png", "start": 23796776, "end": 23817775}, {"filename": "/Assets/UI/buff_standfirm.png", "start": 23817775, "end": 23840883}, {"filename": "/Assets/UI/buff_thorns.png", "start": 23840883, "end": 23861496}, {"filename": "/Assets/UI/buff_toxicrhythm.png", "start": 23861496, "end": 23880929}, {"filename": "/Assets/UI/buff_trappower.png", "start": 23880929, "end": 23903985}, {"filename": "/Assets/UI/buff_vulnerable.png", "start": 23903985, "end": 23924161}, {"filename": "/Assets/UI/buff_weak.png", "start": 23924161, "end": 23944071}, {"filename": "/Assets/UI/faith_1.png", "start": 23944071, "end": 23951246}, {"filename": "/Assets/UI/faith_10.png", "start": 23951246, "end": 23970274}, {"filename": "/Assets/UI/faith_2.png", "start": 23970274, "end": 23979108}, {"filename": "/Assets/UI/faith_3.png", "start": 23979108, "end": 23989028}, {"filename": "/packs/boot_0.ok", "start": 23989028, "end": 23989028}], "remote_package_size": 23989028});

  })();
