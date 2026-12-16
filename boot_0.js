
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
    loadPackage({"files": [{"filename": "/Assets/Data/cards.json", "start": 0, "end": 86508}, {"filename": "/Assets/Data/effects.json", "start": 86508, "end": 173204}, {"filename": "/Assets/Data/encounters.json", "start": 173204, "end": 191780}, {"filename": "/Assets/Data/enemies.json", "start": 191780, "end": 302000}, {"filename": "/Assets/Data/events.json", "start": 302000, "end": 335055}, {"filename": "/Assets/Data/glossary.json", "start": 335055, "end": 344816}, {"filename": "/Assets/Data/materials.json", "start": 344816, "end": 358114}, {"filename": "/Assets/Data/post_look.json", "start": 358114, "end": 361690}, {"filename": "/Assets/Data/quickplay.json", "start": 361690, "end": 363445}, {"filename": "/Assets/Data/relics.json", "start": 363445, "end": 386852}, {"filename": "/Assets/Data/terrains.json", "start": 386852, "end": 390147}, {"filename": "/Assets/Data/textures.json", "start": 390147, "end": 415090}, {"filename": "/Assets/Enemy/fireEnemy.png", "start": 415090, "end": 707777}, {"filename": "/Assets/Enemy/goblin.png", "start": 707777, "end": 1095877}, {"filename": "/Assets/Enemy/slime.png", "start": 1095877, "end": 1461480}, {"filename": "/Assets/Event/shade.png", "start": 1461480, "end": 1461641}, {"filename": "/Assets/Field/CardSelect.jpeg", "start": 1461641, "end": 1471996}, {"filename": "/Assets/Field/CardSelect.png", "start": 1471996, "end": 3220599}, {"filename": "/Assets/Field/cell_panel.png", "start": 3220599, "end": 3225529}, {"filename": "/Assets/Field/cell_stone_0.png", "start": 3225529, "end": 3240142}, {"filename": "/Assets/Field/cell_stone_1.png", "start": 3240142, "end": 3254576}, {"filename": "/Assets/Field/cell_stone_2.png", "start": 3254576, "end": 3268997}, {"filename": "/Assets/Field/cell_stone_3.png", "start": 3268997, "end": 3283337}, {"filename": "/Assets/Field/deco_bush.png", "start": 3283337, "end": 3503604}, {"filename": "/Assets/Field/deco_rock.png", "start": 3503604, "end": 3694727}, {"filename": "/Assets/Field/deco_shadow.png", "start": 3694727, "end": 3698526}, {"filename": "/Assets/Field/deco_tree.png", "start": 3698526, "end": 3974166}, {"filename": "/Assets/Field/ground_grass.png", "start": 3974166, "end": 4451624}, {"filename": "/Assets/Font/MPLUS1p-Bold.ttf", "start": 4451624, "end": 4760832}, {"filename": "/Assets/Font/NotoSerifJP-Bold.ttf", "start": 4760832, "end": 5330492}, {"filename": "/Assets/Font/OFL.txt", "start": 5330492, "end": 5334928}, {"filename": "/Assets/Particles/Slash.png", "start": 5334928, "end": 5358768}, {"filename": "/Assets/Particles/arrow_up.png", "start": 5358768, "end": 5360570}, {"filename": "/Assets/Particles/blood.png", "start": 5360570, "end": 5374140}, {"filename": "/Assets/Particles/circle.png", "start": 5374140, "end": 5440135}, {"filename": "/Assets/Particles/circle_01.png", "start": 5440135, "end": 5487033}, {"filename": "/Assets/Particles/cross.png", "start": 5487033, "end": 5514422}, {"filename": "/Assets/Particles/crosshair.png", "start": 5514422, "end": 5515660}, {"filename": "/Assets/Particles/defend.png", "start": 5515660, "end": 5559559}, {"filename": "/Assets/Particles/fire.png", "start": 5559559, "end": 5659450}, {"filename": "/Assets/Particles/fx_arrow.png", "start": 5659450, "end": 5662872}, {"filename": "/Assets/Particles/fx_bite.png", "start": 5662872, "end": 5728421}, {"filename": "/Assets/Particles/fx_burst.png", "start": 5728421, "end": 5732942}, {"filename": "/Assets/Particles/fx_cloud.png", "start": 5732942, "end": 5807751}, {"filename": "/Assets/Particles/fx_crystal.png", "start": 5807751, "end": 5812108}, {"filename": "/Assets/Particles/fx_curtain.png", "start": 5812108, "end": 5812912}, {"filename": "/Assets/Particles/fx_devour_bottom.png", "start": 5812912, "end": 5927986}, {"filename": "/Assets/Particles/fx_devour_top.png", "start": 5927986, "end": 6043389}, {"filename": "/Assets/Particles/fx_drop_poison.png", "start": 6043389, "end": 6045385}, {"filename": "/Assets/Particles/fx_glitch.png", "start": 6045385, "end": 6046259}, {"filename": "/Assets/Particles/fx_gloss.png", "start": 6046259, "end": 6049837}, {"filename": "/Assets/Particles/fx_muzzle.png", "start": 6049837, "end": 6108202}, {"filename": "/Assets/Particles/fx_noise.png", "start": 6108202, "end": 6143900}, {"filename": "/Assets/Particles/fx_pillar.png", "start": 6143900, "end": 6147589}, {"filename": "/Assets/Particles/fx_ramp_aura.png", "start": 6147589, "end": 6147710}, {"filename": "/Assets/Particles/fx_ramp_fire.png", "start": 6147710, "end": 6147966}, {"filename": "/Assets/Particles/fx_ramp_miasma.png", "start": 6147966, "end": 6148162}, {"filename": "/Assets/Particles/fx_ramp_poison.png", "start": 6148162, "end": 6148337}, {"filename": "/Assets/Particles/fx_ramp_smoke.png", "start": 6148337, "end": 6148569}, {"filename": "/Assets/Particles/fx_ring.png", "start": 6148569, "end": 6161770}, {"filename": "/Assets/Particles/fx_rock_throw.png", "start": 6161770, "end": 6168784}, {"filename": "/Assets/Particles/fx_scale.png", "start": 6168784, "end": 6183295}, {"filename": "/Assets/Particles/fx_shafts_a.png", "start": 6183295, "end": 6229531}, {"filename": "/Assets/Particles/fx_shafts_b.png", "start": 6229531, "end": 6253955}, {"filename": "/Assets/Particles/fx_shape_blob.png", "start": 6253955, "end": 6258352}, {"filename": "/Assets/Particles/fx_shape_burn.png", "start": 6258352, "end": 6259857}, {"filename": "/Assets/Particles/fx_shape_edge.png", "start": 6259857, "end": 6260745}, {"filename": "/Assets/Particles/fx_shape_flame.png", "start": 6260745, "end": 6264611}, {"filename": "/Assets/Particles/fx_shape_miasma.png", "start": 6264611, "end": 6269844}, {"filename": "/Assets/Particles/fx_shape_side_rise.png", "start": 6269844, "end": 6275832}, {"filename": "/Assets/Particles/fx_shape_top_arch.png", "start": 6275832, "end": 6286214}, {"filename": "/Assets/Particles/fx_shard.png", "start": 6286214, "end": 6287134}, {"filename": "/Assets/Particles/fx_shield.png", "start": 6287134, "end": 6300993}, {"filename": "/Assets/Particles/fx_shield_cracked.png", "start": 6300993, "end": 6319496}, {"filename": "/Assets/Particles/fx_softdot.png", "start": 6319496, "end": 6320981}, {"filename": "/Assets/Particles/fx_spark_a.png", "start": 6320981, "end": 6416051}, {"filename": "/Assets/Particles/fx_spark_b.png", "start": 6416051, "end": 6517664}, {"filename": "/Assets/Particles/fx_spike.png", "start": 6517664, "end": 6554676}, {"filename": "/Assets/Particles/fx_splat.png", "start": 6554676, "end": 6568499}, {"filename": "/Assets/Particles/fx_streak.png", "start": 6568499, "end": 6570009}, {"filename": "/Assets/Particles/fx_sweep.png", "start": 6570009, "end": 6592759}, {"filename": "/Assets/Particles/fx_tentacle.png", "start": 6592759, "end": 6593983}, {"filename": "/Assets/Particles/fx_tentacle_tip.png", "start": 6593983, "end": 6598365}, {"filename": "/Assets/Particles/fx_test.png", "start": 6598365, "end": 6618164}, {"filename": "/Assets/Particles/fx_tongue.png", "start": 6618164, "end": 6618464}, {"filename": "/Assets/Particles/fx_tongue_tip.png", "start": 6618464, "end": 6620515}, {"filename": "/Assets/Particles/fx_trail.png", "start": 6620515, "end": 6620718}, {"filename": "/Assets/Particles/fx_twirl_a.png", "start": 6620718, "end": 6671778}, {"filename": "/Assets/Particles/fx_twirl_b.png", "start": 6671778, "end": 6753241}, {"filename": "/Assets/Particles/fx_vignette.png", "start": 6753241, "end": 6755311}, {"filename": "/Assets/Particles/fx_wall.png", "start": 6755311, "end": 6767545}, {"filename": "/Assets/Particles/fx_web.png", "start": 6767545, "end": 6785606}, {"filename": "/Assets/Particles/knife.png", "start": 6785606, "end": 6792346}, {"filename": "/Assets/Particles/magic.png", "start": 6792346, "end": 6867140}, {"filename": "/Assets/Particles/meteor.png", "start": 6867140, "end": 7691053}, {"filename": "/Assets/Particles/meteor2.png", "start": 7691053, "end": 7721656}, {"filename": "/Assets/Particles/skull.png", "start": 7721656, "end": 7768875}, {"filename": "/Assets/Particles/smash.png", "start": 7768875, "end": 7806821}, {"filename": "/Assets/Particles/smoke.png", "start": 7806821, "end": 7904273}, {"filename": "/Assets/Particles/star.png", "start": 7904273, "end": 7946391}, {"filename": "/Assets/Player/kakashi.png", "start": 7946391, "end": 8023841}, {"filename": "/Assets/Player/player.png", "start": 8023841, "end": 8657264}, {"filename": "/Assets/Player/player_back.png", "start": 8657264, "end": 8982064}, {"filename": "/Assets/Player/player_back_attack.png", "start": 8982064, "end": 9329592}, {"filename": "/Assets/Player/player_back_hurt.png", "start": 9329592, "end": 9650841}, {"filename": "/Assets/Player/player_back_idle.png", "start": 9650841, "end": 9956646}, {"filename": "/Assets/Player/player_back_skill.png", "start": 9956646, "end": 10513345}, {"filename": "/Assets/Player/player_front.png", "start": 10513345, "end": 10946951}, {"filename": "/Assets/Player/player_front_attack.png", "start": 10946951, "end": 11326584}, {"filename": "/Assets/Player/player_front_hurt.png", "start": 11326584, "end": 11722837}, {"filename": "/Assets/Player/player_front_idle.png", "start": 11722837, "end": 12098718}, {"filename": "/Assets/Player/player_front_skill.png", "start": 12098718, "end": 12729291}, {"filename": "/Assets/Player/player_side.png", "start": 12729291, "end": 13160737}, {"filename": "/Assets/Player/player_side_attack.png", "start": 13160737, "end": 13597044}, {"filename": "/Assets/Player/player_side_hurt.png", "start": 13597044, "end": 14008257}, {"filename": "/Assets/Player/player_side_idle.png", "start": 14008257, "end": 14411290}, {"filename": "/Assets/Player/player_side_skill.png", "start": 14411290, "end": 15052407}, {"filename": "/Assets/Sound/bgm/Title.mp3", "start": 15052407, "end": 17582357}, {"filename": "/Assets/Sound/se/bite.mp3", "start": 17582357, "end": 17603137}, {"filename": "/Assets/Sound/se/buff.mp3", "start": 17603137, "end": 17640045}, {"filename": "/Assets/Sound/se/card.mp3", "start": 17640045, "end": 17657753}, {"filename": "/Assets/Sound/se/card_burn.mp3", "start": 17657753, "end": 17680837}, {"filename": "/Assets/Sound/se/claw.mp3", "start": 17680837, "end": 17697009}, {"filename": "/Assets/Sound/se/click.mp3", "start": 17697009, "end": 17733149}, {"filename": "/Assets/Sound/se/coin.wav", "start": 17733149, "end": 17906081}, {"filename": "/Assets/Sound/se/coin_get.wav", "start": 17906081, "end": 18148095}, {"filename": "/Assets/Sound/se/crystal.mp3", "start": 18148095, "end": 18175787}, {"filename": "/Assets/Sound/se/crystal_spike.mp3", "start": 18175787, "end": 18188887}, {"filename": "/Assets/Sound/se/debuff.wav", "start": 18188887, "end": 18361765}, {"filename": "/Assets/Sound/se/dragon_roar.mp3", "start": 18361765, "end": 18423249}, {"filename": "/Assets/Sound/se/draw.mp3", "start": 18423249, "end": 18438653}, {"filename": "/Assets/Sound/se/egg_hatch.mp3", "start": 18438653, "end": 18459433}, {"filename": "/Assets/Sound/se/egg_wobble.mp3", "start": 18459433, "end": 18485589}, {"filename": "/Assets/Sound/se/enemy_die.mp3", "start": 18485589, "end": 18527105}, {"filename": "/Assets/Sound/se/explosion.wav", "start": 18527105, "end": 18949635}, {"filename": "/Assets/Sound/se/faith_engrave.wav", "start": 18949635, "end": 19431259}, {"filename": "/Assets/Sound/se/faith_smite.wav", "start": 19431259, "end": 19745013}, {"filename": "/Assets/Sound/se/fire_breath.mp3", "start": 19745013, "end": 19784993}, {"filename": "/Assets/Sound/se/fuse_beep.wav", "start": 19784993, "end": 19793711}, {"filename": "/Assets/Sound/se/gas.mp3", "start": 19793711, "end": 19830619}, {"filename": "/Assets/Sound/se/heartbeat.wav", "start": 19830619, "end": 19888311}, {"filename": "/Assets/Sound/se/hit.mp3", "start": 19888311, "end": 19902179}, {"filename": "/Assets/Sound/se/hover.mp3", "start": 19902179, "end": 19909135}, {"filename": "/Assets/Sound/se/player_hurt.wav", "start": 19909135, "end": 19970705}, {"filename": "/Assets/Sound/se/poison.wav", "start": 19970705, "end": 20158943}, {"filename": "/Assets/Sound/se/quake.mp3", "start": 20158943, "end": 20226571}, {"filename": "/Assets/Sound/se/roar.mp3", "start": 20226571, "end": 20304951}, {"filename": "/Assets/Sound/se/rock_hit.mp3", "start": 20304951, "end": 20335715}, {"filename": "/Assets/Sound/se/shield.mp3", "start": 20335715, "end": 20367247}, {"filename": "/Assets/Sound/se/shock.mp3", "start": 20367247, "end": 20386491}, {"filename": "/Assets/Sound/se/slime.mp3", "start": 20386491, "end": 20401127}, {"filename": "/Assets/Sound/se/step3_1.wav", "start": 20401127, "end": 20557113}, {"filename": "/Assets/Sound/se/step3_2.wav", "start": 20557113, "end": 20839815}, {"filename": "/Assets/Sound/se/step3_3.wav", "start": 20839815, "end": 21076441}, {"filename": "/Assets/Sound/se/step_1.wav", "start": 21076441, "end": 21122599}, {"filename": "/Assets/Sound/se/step_2.wav", "start": 21122599, "end": 21172597}, {"filename": "/Assets/Sound/se/step_3.wav", "start": 21172597, "end": 21218755}, {"filename": "/Assets/Sound/se/sword_1.mp3", "start": 21218755, "end": 21235695}, {"filename": "/Assets/Sound/se/sword_2.mp3", "start": 21235695, "end": 21252635}, {"filename": "/Assets/Sound/se/sword_3.mp3", "start": 21252635, "end": 21269575}, {"filename": "/Assets/Sound/se/sword_4.mp3", "start": 21269575, "end": 21286515}, {"filename": "/Assets/Sound/se/title_sword.wav", "start": 21286515, "end": 21497793}, {"filename": "/Assets/Sound/se/transform.mp3", "start": 21497793, "end": 21537005}, {"filename": "/Assets/Sound/se/trap_set.wav", "start": 21537005, "end": 21587099}, {"filename": "/Assets/Sound/se/turn_enemy.mp3", "start": 21587099, "end": 21614791}, {"filename": "/Assets/Sound/se/turn_player.mp3", "start": 21614791, "end": 21642483}, {"filename": "/Assets/Sound/se/upgrade.wav", "start": 21642483, "end": 21945991}, {"filename": "/Assets/Sound/se/warp.mp3", "start": 21945991, "end": 21973683}, {"filename": "/Assets/Sound/se/web.mp3", "start": 21973683, "end": 21985247}, {"filename": "/Assets/Test/White.png", "start": 21985247, "end": 21985969}, {"filename": "/Assets/UI/CREDITS.txt", "start": 21985969, "end": 22001322}, {"filename": "/Assets/UI/Cursor/camera.cur", "start": 22001322, "end": 22032216}, {"filename": "/Assets/UI/Cursor/hover.cur", "start": 22032216, "end": 22063110}, {"filename": "/Assets/UI/Cursor/hover_press.cur", "start": 22063110, "end": 22094004}, {"filename": "/Assets/UI/Cursor/mouse_mclick.png", "start": 22094004, "end": 22100659}, {"filename": "/Assets/UI/Cursor/mouse_rdrag.png", "start": 22100659, "end": 22108313}, {"filename": "/Assets/UI/Cursor/mouse_wheel.png", "start": 22108313, "end": 22115440}, {"filename": "/Assets/UI/Cursor/normal.cur", "start": 22115440, "end": 22146334}, {"filename": "/Assets/UI/ago_face.png", "start": 22146334, "end": 22756766}, {"filename": "/Assets/UI/battle_sword.png", "start": 22756766, "end": 22794412}, {"filename": "/Assets/UI/buff_attackdown.png", "start": 22794412, "end": 22816278}, {"filename": "/Assets/UI/buff_attackgrowth.png", "start": 22816278, "end": 22838803}, {"filename": "/Assets/UI/buff_attackup.png", "start": 22838803, "end": 22859934}, {"filename": "/Assets/UI/buff_attackupturn.png", "start": 22859934, "end": 22882014}, {"filename": "/Assets/UI/buff_barricade.png", "start": 22882014, "end": 22903643}, {"filename": "/Assets/UI/buff_berserker.png", "start": 22903643, "end": 22928051}, {"filename": "/Assets/UI/buff_bloodflash.png", "start": 22928051, "end": 22950891}, {"filename": "/Assets/UI/buff_bloodthirst.png", "start": 22950891, "end": 22973582}, {"filename": "/Assets/UI/buff_burn.png", "start": 22973582, "end": 22993970}, {"filename": "/Assets/UI/buff_burnguard.png", "start": 22993970, "end": 23016477}, {"filename": "/Assets/UI/buff_burnstrike.png", "start": 23016477, "end": 23040398}, {"filename": "/Assets/UI/buff_cardblock.png", "start": 23040398, "end": 23063732}, {"filename": "/Assets/UI/buff_cathedral.png", "start": 23063732, "end": 23083014}, {"filename": "/Assets/UI/buff_charge.png", "start": 23083014, "end": 23104447}, {"filename": "/Assets/UI/buff_deepstand.png", "start": 23104447, "end": 23126734}, {"filename": "/Assets/UI/buff_defensedown.png", "start": 23126734, "end": 23149021}, {"filename": "/Assets/UI/buff_defenseup.png", "start": 23149021, "end": 23168067}, {"filename": "/Assets/UI/buff_drawperturn.png", "start": 23168067, "end": 23190811}, {"filename": "/Assets/UI/buff_embertrail.png", "start": 23190811, "end": 23213922}, {"filename": "/Assets/UI/buff_frail.png", "start": 23213922, "end": 23235742}, {"filename": "/Assets/UI/buff_frenzy.png", "start": 23235742, "end": 23260365}, {"filename": "/Assets/UI/buff_guardianvow.png", "start": 23260365, "end": 23279650}, {"filename": "/Assets/UI/buff_halfcarry.png", "start": 23279650, "end": 23302671}, {"filename": "/Assets/UI/buff_headweak.png", "start": 23302671, "end": 23324573}, {"filename": "/Assets/UI/buff_hitandrun.png", "start": 23324573, "end": 23347299}, {"filename": "/Assets/UI/buff_holyground.png", "start": 23347299, "end": 23369642}, {"filename": "/Assets/UI/buff_immovable.png", "start": 23369642, "end": 23391846}, {"filename": "/Assets/UI/buff_invincible.png", "start": 23391846, "end": 23413210}, {"filename": "/Assets/UI/buff_knifegen.png", "start": 23413210, "end": 23436423}, {"filename": "/Assets/UI/buff_knifepower.png", "start": 23436423, "end": 23457310}, {"filename": "/Assets/UI/buff_knifethrow.png", "start": 23457310, "end": 23478821}, {"filename": "/Assets/UI/buff_laststand.png", "start": 23478821, "end": 23501969}, {"filename": "/Assets/UI/buff_mire.png", "start": 23501969, "end": 23525274}, {"filename": "/Assets/UI/buff_molt.png", "start": 23525274, "end": 23547784}, {"filename": "/Assets/UI/buff_momentum.png", "start": 23547784, "end": 23568695}, {"filename": "/Assets/UI/buff_movelock.png", "start": 23568695, "end": 23588350}, {"filename": "/Assets/UI/buff_moveup.png", "start": 23588350, "end": 23610098}, {"filename": "/Assets/UI/buff_noxiousfumes.png", "start": 23610098, "end": 23633968}, {"filename": "/Assets/UI/buff_poison.png", "start": 23633968, "end": 23655411}, {"filename": "/Assets/UI/buff_rangeup.png", "start": 23655411, "end": 23679429}, {"filename": "/Assets/UI/buff_reposition.png", "start": 23679429, "end": 23700788}, {"filename": "/Assets/UI/buff_riposte.png", "start": 23700788, "end": 23724919}, {"filename": "/Assets/UI/buff_root.png", "start": 23724919, "end": 23747866}, {"filename": "/Assets/UI/buff_sanctuary.png", "start": 23747866, "end": 23770618}, {"filename": "/Assets/UI/buff_slow.png", "start": 23770618, "end": 23791617}, {"filename": "/Assets/UI/buff_standfirm.png", "start": 23791617, "end": 23814725}, {"filename": "/Assets/UI/buff_thorns.png", "start": 23814725, "end": 23835338}, {"filename": "/Assets/UI/buff_toxicrhythm.png", "start": 23835338, "end": 23854771}, {"filename": "/Assets/UI/buff_trappower.png", "start": 23854771, "end": 23877827}, {"filename": "/Assets/UI/buff_vulnerable.png", "start": 23877827, "end": 23898003}, {"filename": "/Assets/UI/buff_weak.png", "start": 23898003, "end": 23917913}, {"filename": "/Assets/UI/faith_1.png", "start": 23917913, "end": 23925088}, {"filename": "/Assets/UI/faith_10.png", "start": 23925088, "end": 23944116}, {"filename": "/Assets/UI/faith_2.png", "start": 23944116, "end": 23952950}, {"filename": "/Assets/UI/faith_3.png", "start": 23952950, "end": 23962870}, {"filename": "/Assets/UI/faith_4.png", "start": 23962870, "end": 23974312}, {"filename": "/Assets/UI/faith_5.png", "start": 23974312, "end": 23986995}, {"filename": "/packs/boot_0.ok", "start": 23986995, "end": 23986995}], "remote_package_size": 23986995});

  })();
