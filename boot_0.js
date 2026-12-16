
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
    loadPackage({"files": [{"filename": "/Assets/Data/cards.json", "start": 0, "end": 86508}, {"filename": "/Assets/Data/effects.json", "start": 86508, "end": 173204}, {"filename": "/Assets/Data/encounters.json", "start": 173204, "end": 191780}, {"filename": "/Assets/Data/enemies.json", "start": 191780, "end": 302000}, {"filename": "/Assets/Data/events.json", "start": 302000, "end": 335055}, {"filename": "/Assets/Data/glossary.json", "start": 335055, "end": 344816}, {"filename": "/Assets/Data/materials.json", "start": 344816, "end": 358114}, {"filename": "/Assets/Data/post_look.json", "start": 358114, "end": 361690}, {"filename": "/Assets/Data/quickplay.json", "start": 361690, "end": 363445}, {"filename": "/Assets/Data/relics.json", "start": 363445, "end": 386852}, {"filename": "/Assets/Data/terrains.json", "start": 386852, "end": 390147}, {"filename": "/Assets/Data/textures.json", "start": 390147, "end": 414936}, {"filename": "/Assets/Enemy/fireEnemy.png", "start": 414936, "end": 707623}, {"filename": "/Assets/Enemy/goblin.png", "start": 707623, "end": 1095723}, {"filename": "/Assets/Enemy/slime.png", "start": 1095723, "end": 1461326}, {"filename": "/Assets/Event/shade.png", "start": 1461326, "end": 1461487}, {"filename": "/Assets/Field/CardSelect.jpeg", "start": 1461487, "end": 1471842}, {"filename": "/Assets/Field/CardSelect.png", "start": 1471842, "end": 3220445}, {"filename": "/Assets/Field/cell_panel.png", "start": 3220445, "end": 3225375}, {"filename": "/Assets/Field/cell_stone_0.png", "start": 3225375, "end": 3239988}, {"filename": "/Assets/Field/cell_stone_1.png", "start": 3239988, "end": 3254422}, {"filename": "/Assets/Field/cell_stone_2.png", "start": 3254422, "end": 3268843}, {"filename": "/Assets/Field/cell_stone_3.png", "start": 3268843, "end": 3283183}, {"filename": "/Assets/Field/deco_bush.png", "start": 3283183, "end": 3503450}, {"filename": "/Assets/Field/deco_rock.png", "start": 3503450, "end": 3694573}, {"filename": "/Assets/Field/deco_shadow.png", "start": 3694573, "end": 3698372}, {"filename": "/Assets/Field/deco_tree.png", "start": 3698372, "end": 3974012}, {"filename": "/Assets/Field/ground_grass.png", "start": 3974012, "end": 4451470}, {"filename": "/Assets/Font/MPLUS1p-Bold.ttf", "start": 4451470, "end": 4760678}, {"filename": "/Assets/Font/NotoSerifJP-Bold.ttf", "start": 4760678, "end": 5330338}, {"filename": "/Assets/Font/OFL.txt", "start": 5330338, "end": 5334774}, {"filename": "/Assets/Particles/Slash.png", "start": 5334774, "end": 5358614}, {"filename": "/Assets/Particles/arrow_up.png", "start": 5358614, "end": 5360416}, {"filename": "/Assets/Particles/blood.png", "start": 5360416, "end": 5373986}, {"filename": "/Assets/Particles/circle.png", "start": 5373986, "end": 5439981}, {"filename": "/Assets/Particles/circle_01.png", "start": 5439981, "end": 5486879}, {"filename": "/Assets/Particles/cross.png", "start": 5486879, "end": 5514268}, {"filename": "/Assets/Particles/crosshair.png", "start": 5514268, "end": 5515506}, {"filename": "/Assets/Particles/defend.png", "start": 5515506, "end": 5559405}, {"filename": "/Assets/Particles/fire.png", "start": 5559405, "end": 5659296}, {"filename": "/Assets/Particles/fx_arrow.png", "start": 5659296, "end": 5662718}, {"filename": "/Assets/Particles/fx_bite.png", "start": 5662718, "end": 5728267}, {"filename": "/Assets/Particles/fx_burst.png", "start": 5728267, "end": 5732788}, {"filename": "/Assets/Particles/fx_cloud.png", "start": 5732788, "end": 5807597}, {"filename": "/Assets/Particles/fx_crystal.png", "start": 5807597, "end": 5811954}, {"filename": "/Assets/Particles/fx_curtain.png", "start": 5811954, "end": 5812758}, {"filename": "/Assets/Particles/fx_devour_bottom.png", "start": 5812758, "end": 5927832}, {"filename": "/Assets/Particles/fx_devour_top.png", "start": 5927832, "end": 6043235}, {"filename": "/Assets/Particles/fx_drop_poison.png", "start": 6043235, "end": 6045231}, {"filename": "/Assets/Particles/fx_glitch.png", "start": 6045231, "end": 6046105}, {"filename": "/Assets/Particles/fx_gloss.png", "start": 6046105, "end": 6049683}, {"filename": "/Assets/Particles/fx_muzzle.png", "start": 6049683, "end": 6108048}, {"filename": "/Assets/Particles/fx_noise.png", "start": 6108048, "end": 6143746}, {"filename": "/Assets/Particles/fx_pillar.png", "start": 6143746, "end": 6147435}, {"filename": "/Assets/Particles/fx_ramp_aura.png", "start": 6147435, "end": 6147556}, {"filename": "/Assets/Particles/fx_ramp_fire.png", "start": 6147556, "end": 6147812}, {"filename": "/Assets/Particles/fx_ramp_miasma.png", "start": 6147812, "end": 6148008}, {"filename": "/Assets/Particles/fx_ramp_poison.png", "start": 6148008, "end": 6148183}, {"filename": "/Assets/Particles/fx_ramp_smoke.png", "start": 6148183, "end": 6148415}, {"filename": "/Assets/Particles/fx_ring.png", "start": 6148415, "end": 6161616}, {"filename": "/Assets/Particles/fx_rock_throw.png", "start": 6161616, "end": 6168630}, {"filename": "/Assets/Particles/fx_scale.png", "start": 6168630, "end": 6183141}, {"filename": "/Assets/Particles/fx_shafts_a.png", "start": 6183141, "end": 6229377}, {"filename": "/Assets/Particles/fx_shafts_b.png", "start": 6229377, "end": 6253801}, {"filename": "/Assets/Particles/fx_shape_blob.png", "start": 6253801, "end": 6258198}, {"filename": "/Assets/Particles/fx_shape_burn.png", "start": 6258198, "end": 6259703}, {"filename": "/Assets/Particles/fx_shape_edge.png", "start": 6259703, "end": 6260591}, {"filename": "/Assets/Particles/fx_shape_flame.png", "start": 6260591, "end": 6264457}, {"filename": "/Assets/Particles/fx_shape_miasma.png", "start": 6264457, "end": 6269690}, {"filename": "/Assets/Particles/fx_shape_side_rise.png", "start": 6269690, "end": 6275678}, {"filename": "/Assets/Particles/fx_shape_top_arch.png", "start": 6275678, "end": 6286060}, {"filename": "/Assets/Particles/fx_shard.png", "start": 6286060, "end": 6286980}, {"filename": "/Assets/Particles/fx_shield.png", "start": 6286980, "end": 6300839}, {"filename": "/Assets/Particles/fx_shield_cracked.png", "start": 6300839, "end": 6319342}, {"filename": "/Assets/Particles/fx_softdot.png", "start": 6319342, "end": 6320827}, {"filename": "/Assets/Particles/fx_spark_a.png", "start": 6320827, "end": 6415897}, {"filename": "/Assets/Particles/fx_spark_b.png", "start": 6415897, "end": 6517510}, {"filename": "/Assets/Particles/fx_spike.png", "start": 6517510, "end": 6554522}, {"filename": "/Assets/Particles/fx_splat.png", "start": 6554522, "end": 6568345}, {"filename": "/Assets/Particles/fx_streak.png", "start": 6568345, "end": 6569855}, {"filename": "/Assets/Particles/fx_sweep.png", "start": 6569855, "end": 6592605}, {"filename": "/Assets/Particles/fx_tentacle.png", "start": 6592605, "end": 6593829}, {"filename": "/Assets/Particles/fx_tentacle_tip.png", "start": 6593829, "end": 6598211}, {"filename": "/Assets/Particles/fx_test.png", "start": 6598211, "end": 6618010}, {"filename": "/Assets/Particles/fx_tongue.png", "start": 6618010, "end": 6618310}, {"filename": "/Assets/Particles/fx_tongue_tip.png", "start": 6618310, "end": 6620361}, {"filename": "/Assets/Particles/fx_trail.png", "start": 6620361, "end": 6620564}, {"filename": "/Assets/Particles/fx_twirl_a.png", "start": 6620564, "end": 6671624}, {"filename": "/Assets/Particles/fx_twirl_b.png", "start": 6671624, "end": 6753087}, {"filename": "/Assets/Particles/fx_vignette.png", "start": 6753087, "end": 6755157}, {"filename": "/Assets/Particles/fx_wall.png", "start": 6755157, "end": 6767391}, {"filename": "/Assets/Particles/fx_web.png", "start": 6767391, "end": 6785452}, {"filename": "/Assets/Particles/knife.png", "start": 6785452, "end": 6792192}, {"filename": "/Assets/Particles/magic.png", "start": 6792192, "end": 6866986}, {"filename": "/Assets/Particles/meteor.png", "start": 6866986, "end": 7690899}, {"filename": "/Assets/Particles/meteor2.png", "start": 7690899, "end": 7721502}, {"filename": "/Assets/Particles/skull.png", "start": 7721502, "end": 7768721}, {"filename": "/Assets/Particles/smash.png", "start": 7768721, "end": 7806667}, {"filename": "/Assets/Particles/smoke.png", "start": 7806667, "end": 7904119}, {"filename": "/Assets/Particles/star.png", "start": 7904119, "end": 7946237}, {"filename": "/Assets/Player/kakashi.png", "start": 7946237, "end": 8023687}, {"filename": "/Assets/Player/player.png", "start": 8023687, "end": 8657110}, {"filename": "/Assets/Player/player_back.png", "start": 8657110, "end": 8981910}, {"filename": "/Assets/Player/player_back_attack.png", "start": 8981910, "end": 9329438}, {"filename": "/Assets/Player/player_back_hurt.png", "start": 9329438, "end": 9650687}, {"filename": "/Assets/Player/player_back_idle.png", "start": 9650687, "end": 9956492}, {"filename": "/Assets/Player/player_back_skill.png", "start": 9956492, "end": 10513191}, {"filename": "/Assets/Player/player_front.png", "start": 10513191, "end": 10946797}, {"filename": "/Assets/Player/player_front_attack.png", "start": 10946797, "end": 11326430}, {"filename": "/Assets/Player/player_front_hurt.png", "start": 11326430, "end": 11722683}, {"filename": "/Assets/Player/player_front_idle.png", "start": 11722683, "end": 12098564}, {"filename": "/Assets/Player/player_front_skill.png", "start": 12098564, "end": 12729137}, {"filename": "/Assets/Player/player_side.png", "start": 12729137, "end": 13160583}, {"filename": "/Assets/Player/player_side_attack.png", "start": 13160583, "end": 13596890}, {"filename": "/Assets/Player/player_side_hurt.png", "start": 13596890, "end": 14008103}, {"filename": "/Assets/Player/player_side_idle.png", "start": 14008103, "end": 14411136}, {"filename": "/Assets/Player/player_side_skill.png", "start": 14411136, "end": 15052253}, {"filename": "/Assets/Sound/bgm/Title.mp3", "start": 15052253, "end": 17582203}, {"filename": "/Assets/Sound/se/bite.mp3", "start": 17582203, "end": 17602983}, {"filename": "/Assets/Sound/se/buff.mp3", "start": 17602983, "end": 17639891}, {"filename": "/Assets/Sound/se/card.mp3", "start": 17639891, "end": 17657599}, {"filename": "/Assets/Sound/se/card_burn.mp3", "start": 17657599, "end": 17680683}, {"filename": "/Assets/Sound/se/claw.mp3", "start": 17680683, "end": 17696855}, {"filename": "/Assets/Sound/se/click.mp3", "start": 17696855, "end": 17732995}, {"filename": "/Assets/Sound/se/coin.wav", "start": 17732995, "end": 17905927}, {"filename": "/Assets/Sound/se/coin_get.wav", "start": 17905927, "end": 18147941}, {"filename": "/Assets/Sound/se/crystal.mp3", "start": 18147941, "end": 18175633}, {"filename": "/Assets/Sound/se/crystal_spike.mp3", "start": 18175633, "end": 18188733}, {"filename": "/Assets/Sound/se/debuff.wav", "start": 18188733, "end": 18361611}, {"filename": "/Assets/Sound/se/dragon_roar.mp3", "start": 18361611, "end": 18423095}, {"filename": "/Assets/Sound/se/draw.mp3", "start": 18423095, "end": 18438499}, {"filename": "/Assets/Sound/se/egg_hatch.mp3", "start": 18438499, "end": 18459279}, {"filename": "/Assets/Sound/se/egg_wobble.mp3", "start": 18459279, "end": 18485435}, {"filename": "/Assets/Sound/se/enemy_die.mp3", "start": 18485435, "end": 18526951}, {"filename": "/Assets/Sound/se/explosion.wav", "start": 18526951, "end": 18949481}, {"filename": "/Assets/Sound/se/faith_engrave.wav", "start": 18949481, "end": 19431105}, {"filename": "/Assets/Sound/se/faith_smite.wav", "start": 19431105, "end": 19744859}, {"filename": "/Assets/Sound/se/fire_breath.mp3", "start": 19744859, "end": 19784839}, {"filename": "/Assets/Sound/se/fuse_beep.wav", "start": 19784839, "end": 19793557}, {"filename": "/Assets/Sound/se/gas.mp3", "start": 19793557, "end": 19830465}, {"filename": "/Assets/Sound/se/heartbeat.wav", "start": 19830465, "end": 19888157}, {"filename": "/Assets/Sound/se/hit.mp3", "start": 19888157, "end": 19902025}, {"filename": "/Assets/Sound/se/hover.mp3", "start": 19902025, "end": 19908981}, {"filename": "/Assets/Sound/se/player_hurt.wav", "start": 19908981, "end": 19970551}, {"filename": "/Assets/Sound/se/poison.wav", "start": 19970551, "end": 20158789}, {"filename": "/Assets/Sound/se/quake.mp3", "start": 20158789, "end": 20226417}, {"filename": "/Assets/Sound/se/roar.mp3", "start": 20226417, "end": 20304797}, {"filename": "/Assets/Sound/se/rock_hit.mp3", "start": 20304797, "end": 20335561}, {"filename": "/Assets/Sound/se/shield.mp3", "start": 20335561, "end": 20367093}, {"filename": "/Assets/Sound/se/shock.mp3", "start": 20367093, "end": 20386337}, {"filename": "/Assets/Sound/se/slime.mp3", "start": 20386337, "end": 20400973}, {"filename": "/Assets/Sound/se/step3_1.wav", "start": 20400973, "end": 20556959}, {"filename": "/Assets/Sound/se/step3_2.wav", "start": 20556959, "end": 20839661}, {"filename": "/Assets/Sound/se/step3_3.wav", "start": 20839661, "end": 21076287}, {"filename": "/Assets/Sound/se/step_1.wav", "start": 21076287, "end": 21122445}, {"filename": "/Assets/Sound/se/step_2.wav", "start": 21122445, "end": 21172443}, {"filename": "/Assets/Sound/se/step_3.wav", "start": 21172443, "end": 21218601}, {"filename": "/Assets/Sound/se/sword_1.mp3", "start": 21218601, "end": 21235541}, {"filename": "/Assets/Sound/se/sword_2.mp3", "start": 21235541, "end": 21252481}, {"filename": "/Assets/Sound/se/sword_3.mp3", "start": 21252481, "end": 21269421}, {"filename": "/Assets/Sound/se/sword_4.mp3", "start": 21269421, "end": 21286361}, {"filename": "/Assets/Sound/se/title_sword.wav", "start": 21286361, "end": 21497639}, {"filename": "/Assets/Sound/se/transform.mp3", "start": 21497639, "end": 21536851}, {"filename": "/Assets/Sound/se/trap_set.wav", "start": 21536851, "end": 21586945}, {"filename": "/Assets/Sound/se/turn_enemy.mp3", "start": 21586945, "end": 21614637}, {"filename": "/Assets/Sound/se/turn_player.mp3", "start": 21614637, "end": 21642329}, {"filename": "/Assets/Sound/se/upgrade.wav", "start": 21642329, "end": 21945837}, {"filename": "/Assets/Sound/se/warp.mp3", "start": 21945837, "end": 21973529}, {"filename": "/Assets/Sound/se/web.mp3", "start": 21973529, "end": 21985093}, {"filename": "/Assets/Test/White.png", "start": 21985093, "end": 21985815}, {"filename": "/Assets/UI/CREDITS.txt", "start": 21985815, "end": 22001168}, {"filename": "/Assets/UI/Cursor/camera.cur", "start": 22001168, "end": 22032062}, {"filename": "/Assets/UI/Cursor/hover.cur", "start": 22032062, "end": 22062956}, {"filename": "/Assets/UI/Cursor/hover_press.cur", "start": 22062956, "end": 22093850}, {"filename": "/Assets/UI/Cursor/mouse_mclick.png", "start": 22093850, "end": 22100505}, {"filename": "/Assets/UI/Cursor/mouse_rdrag.png", "start": 22100505, "end": 22108159}, {"filename": "/Assets/UI/Cursor/mouse_wheel.png", "start": 22108159, "end": 22115286}, {"filename": "/Assets/UI/Cursor/normal.cur", "start": 22115286, "end": 22146180}, {"filename": "/Assets/UI/ago_face.png", "start": 22146180, "end": 22756612}, {"filename": "/Assets/UI/aim_chevron.png", "start": 22756612, "end": 22758199}, {"filename": "/Assets/UI/aim_head.png", "start": 22758199, "end": 22759622}, {"filename": "/Assets/UI/battle_sword.png", "start": 22759622, "end": 22797268}, {"filename": "/Assets/UI/buff_attackdown.png", "start": 22797268, "end": 22819134}, {"filename": "/Assets/UI/buff_attackgrowth.png", "start": 22819134, "end": 22841659}, {"filename": "/Assets/UI/buff_attackup.png", "start": 22841659, "end": 22862790}, {"filename": "/Assets/UI/buff_attackupturn.png", "start": 22862790, "end": 22884870}, {"filename": "/Assets/UI/buff_barricade.png", "start": 22884870, "end": 22906499}, {"filename": "/Assets/UI/buff_berserker.png", "start": 22906499, "end": 22930907}, {"filename": "/Assets/UI/buff_bloodflash.png", "start": 22930907, "end": 22953747}, {"filename": "/Assets/UI/buff_bloodthirst.png", "start": 22953747, "end": 22976438}, {"filename": "/Assets/UI/buff_burn.png", "start": 22976438, "end": 22996826}, {"filename": "/Assets/UI/buff_burnguard.png", "start": 22996826, "end": 23019333}, {"filename": "/Assets/UI/buff_burnstrike.png", "start": 23019333, "end": 23043254}, {"filename": "/Assets/UI/buff_cardblock.png", "start": 23043254, "end": 23066588}, {"filename": "/Assets/UI/buff_cathedral.png", "start": 23066588, "end": 23085870}, {"filename": "/Assets/UI/buff_charge.png", "start": 23085870, "end": 23107303}, {"filename": "/Assets/UI/buff_deepstand.png", "start": 23107303, "end": 23129590}, {"filename": "/Assets/UI/buff_defensedown.png", "start": 23129590, "end": 23151877}, {"filename": "/Assets/UI/buff_defenseup.png", "start": 23151877, "end": 23170923}, {"filename": "/Assets/UI/buff_drawperturn.png", "start": 23170923, "end": 23193667}, {"filename": "/Assets/UI/buff_embertrail.png", "start": 23193667, "end": 23216778}, {"filename": "/Assets/UI/buff_frail.png", "start": 23216778, "end": 23238598}, {"filename": "/Assets/UI/buff_frenzy.png", "start": 23238598, "end": 23263221}, {"filename": "/Assets/UI/buff_guardianvow.png", "start": 23263221, "end": 23282506}, {"filename": "/Assets/UI/buff_halfcarry.png", "start": 23282506, "end": 23305527}, {"filename": "/Assets/UI/buff_headweak.png", "start": 23305527, "end": 23327429}, {"filename": "/Assets/UI/buff_hitandrun.png", "start": 23327429, "end": 23350155}, {"filename": "/Assets/UI/buff_holyground.png", "start": 23350155, "end": 23372498}, {"filename": "/Assets/UI/buff_immovable.png", "start": 23372498, "end": 23394702}, {"filename": "/Assets/UI/buff_invincible.png", "start": 23394702, "end": 23416066}, {"filename": "/Assets/UI/buff_knifegen.png", "start": 23416066, "end": 23439279}, {"filename": "/Assets/UI/buff_knifepower.png", "start": 23439279, "end": 23460166}, {"filename": "/Assets/UI/buff_knifethrow.png", "start": 23460166, "end": 23481677}, {"filename": "/Assets/UI/buff_laststand.png", "start": 23481677, "end": 23504825}, {"filename": "/Assets/UI/buff_mire.png", "start": 23504825, "end": 23528130}, {"filename": "/Assets/UI/buff_molt.png", "start": 23528130, "end": 23550640}, {"filename": "/Assets/UI/buff_momentum.png", "start": 23550640, "end": 23571551}, {"filename": "/Assets/UI/buff_movelock.png", "start": 23571551, "end": 23591206}, {"filename": "/Assets/UI/buff_moveup.png", "start": 23591206, "end": 23612954}, {"filename": "/Assets/UI/buff_noxiousfumes.png", "start": 23612954, "end": 23636824}, {"filename": "/Assets/UI/buff_poison.png", "start": 23636824, "end": 23658267}, {"filename": "/Assets/UI/buff_rangeup.png", "start": 23658267, "end": 23682285}, {"filename": "/Assets/UI/buff_reposition.png", "start": 23682285, "end": 23703644}, {"filename": "/Assets/UI/buff_riposte.png", "start": 23703644, "end": 23727775}, {"filename": "/Assets/UI/buff_root.png", "start": 23727775, "end": 23750722}, {"filename": "/Assets/UI/buff_sanctuary.png", "start": 23750722, "end": 23773474}, {"filename": "/Assets/UI/buff_slow.png", "start": 23773474, "end": 23794473}, {"filename": "/Assets/UI/buff_standfirm.png", "start": 23794473, "end": 23817581}, {"filename": "/Assets/UI/buff_thorns.png", "start": 23817581, "end": 23838194}, {"filename": "/Assets/UI/buff_toxicrhythm.png", "start": 23838194, "end": 23857627}, {"filename": "/Assets/UI/buff_trappower.png", "start": 23857627, "end": 23880683}, {"filename": "/Assets/UI/buff_vulnerable.png", "start": 23880683, "end": 23900859}, {"filename": "/Assets/UI/buff_weak.png", "start": 23900859, "end": 23920769}, {"filename": "/Assets/UI/faith_1.png", "start": 23920769, "end": 23927944}, {"filename": "/Assets/UI/faith_10.png", "start": 23927944, "end": 23946972}, {"filename": "/Assets/UI/faith_2.png", "start": 23946972, "end": 23955806}, {"filename": "/Assets/UI/faith_3.png", "start": 23955806, "end": 23965726}, {"filename": "/Assets/UI/faith_4.png", "start": 23965726, "end": 23977168}, {"filename": "/Assets/UI/faith_5.png", "start": 23977168, "end": 23989851}, {"filename": "/packs/boot_0.ok", "start": 23989851, "end": 23989851}], "remote_package_size": 23989851});

  })();
