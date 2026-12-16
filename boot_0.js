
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
    loadPackage({"files": [{"filename": "/Assets/Data/cards.json", "start": 0, "end": 86508}, {"filename": "/Assets/Data/effects.json", "start": 86508, "end": 173204}, {"filename": "/Assets/Data/encounters.json", "start": 173204, "end": 191780}, {"filename": "/Assets/Data/enemies.json", "start": 191780, "end": 302000}, {"filename": "/Assets/Data/events.json", "start": 302000, "end": 335055}, {"filename": "/Assets/Data/glossary.json", "start": 335055, "end": 344816}, {"filename": "/Assets/Data/materials.json", "start": 344816, "end": 358114}, {"filename": "/Assets/Data/post_look.json", "start": 358114, "end": 361690}, {"filename": "/Assets/Data/quickplay.json", "start": 361690, "end": 363445}, {"filename": "/Assets/Data/relics.json", "start": 363445, "end": 386852}, {"filename": "/Assets/Data/terrains.json", "start": 386852, "end": 390147}, {"filename": "/Assets/Data/textures.json", "start": 390147, "end": 415224}, {"filename": "/Assets/Enemy/fireEnemy.png", "start": 415224, "end": 707911}, {"filename": "/Assets/Enemy/goblin.png", "start": 707911, "end": 1096011}, {"filename": "/Assets/Enemy/slime.png", "start": 1096011, "end": 1461614}, {"filename": "/Assets/Event/shade.png", "start": 1461614, "end": 1461775}, {"filename": "/Assets/Field/CardSelect.jpeg", "start": 1461775, "end": 1472130}, {"filename": "/Assets/Field/CardSelect.png", "start": 1472130, "end": 3220733}, {"filename": "/Assets/Field/cell_panel.png", "start": 3220733, "end": 3225663}, {"filename": "/Assets/Field/cell_stone_0.png", "start": 3225663, "end": 3240276}, {"filename": "/Assets/Field/cell_stone_1.png", "start": 3240276, "end": 3254710}, {"filename": "/Assets/Field/cell_stone_2.png", "start": 3254710, "end": 3269131}, {"filename": "/Assets/Field/cell_stone_3.png", "start": 3269131, "end": 3283471}, {"filename": "/Assets/Field/deco_bush.png", "start": 3283471, "end": 3503738}, {"filename": "/Assets/Field/deco_rock.png", "start": 3503738, "end": 3694861}, {"filename": "/Assets/Field/deco_shadow.png", "start": 3694861, "end": 3698660}, {"filename": "/Assets/Field/deco_tree.png", "start": 3698660, "end": 3974300}, {"filename": "/Assets/Field/ground_grass.png", "start": 3974300, "end": 4451758}, {"filename": "/Assets/Font/MPLUS1p-Bold.ttf", "start": 4451758, "end": 4760966}, {"filename": "/Assets/Font/NotoSerifJP-Bold.ttf", "start": 4760966, "end": 5330626}, {"filename": "/Assets/Font/OFL.txt", "start": 5330626, "end": 5335062}, {"filename": "/Assets/Particles/Slash.png", "start": 5335062, "end": 5358902}, {"filename": "/Assets/Particles/arrow_up.png", "start": 5358902, "end": 5360704}, {"filename": "/Assets/Particles/blood.png", "start": 5360704, "end": 5374274}, {"filename": "/Assets/Particles/circle.png", "start": 5374274, "end": 5440269}, {"filename": "/Assets/Particles/circle_01.png", "start": 5440269, "end": 5487167}, {"filename": "/Assets/Particles/cross.png", "start": 5487167, "end": 5514556}, {"filename": "/Assets/Particles/crosshair.png", "start": 5514556, "end": 5515794}, {"filename": "/Assets/Particles/defend.png", "start": 5515794, "end": 5559693}, {"filename": "/Assets/Particles/fire.png", "start": 5559693, "end": 5659584}, {"filename": "/Assets/Particles/fx_arrow.png", "start": 5659584, "end": 5663006}, {"filename": "/Assets/Particles/fx_bite.png", "start": 5663006, "end": 5728555}, {"filename": "/Assets/Particles/fx_burst.png", "start": 5728555, "end": 5733076}, {"filename": "/Assets/Particles/fx_cloud.png", "start": 5733076, "end": 5807885}, {"filename": "/Assets/Particles/fx_crystal.png", "start": 5807885, "end": 5812242}, {"filename": "/Assets/Particles/fx_curtain.png", "start": 5812242, "end": 5813046}, {"filename": "/Assets/Particles/fx_devour_bottom.png", "start": 5813046, "end": 5928120}, {"filename": "/Assets/Particles/fx_devour_top.png", "start": 5928120, "end": 6043523}, {"filename": "/Assets/Particles/fx_drop_poison.png", "start": 6043523, "end": 6045519}, {"filename": "/Assets/Particles/fx_glitch.png", "start": 6045519, "end": 6046393}, {"filename": "/Assets/Particles/fx_gloss.png", "start": 6046393, "end": 6049971}, {"filename": "/Assets/Particles/fx_muzzle.png", "start": 6049971, "end": 6108336}, {"filename": "/Assets/Particles/fx_noise.png", "start": 6108336, "end": 6144034}, {"filename": "/Assets/Particles/fx_pillar.png", "start": 6144034, "end": 6147723}, {"filename": "/Assets/Particles/fx_ramp_aura.png", "start": 6147723, "end": 6147844}, {"filename": "/Assets/Particles/fx_ramp_fire.png", "start": 6147844, "end": 6148100}, {"filename": "/Assets/Particles/fx_ramp_miasma.png", "start": 6148100, "end": 6148296}, {"filename": "/Assets/Particles/fx_ramp_poison.png", "start": 6148296, "end": 6148471}, {"filename": "/Assets/Particles/fx_ramp_smoke.png", "start": 6148471, "end": 6148703}, {"filename": "/Assets/Particles/fx_ring.png", "start": 6148703, "end": 6161904}, {"filename": "/Assets/Particles/fx_rock_throw.png", "start": 6161904, "end": 6168918}, {"filename": "/Assets/Particles/fx_scale.png", "start": 6168918, "end": 6183429}, {"filename": "/Assets/Particles/fx_shafts_a.png", "start": 6183429, "end": 6229665}, {"filename": "/Assets/Particles/fx_shafts_b.png", "start": 6229665, "end": 6254089}, {"filename": "/Assets/Particles/fx_shape_blob.png", "start": 6254089, "end": 6258486}, {"filename": "/Assets/Particles/fx_shape_burn.png", "start": 6258486, "end": 6259991}, {"filename": "/Assets/Particles/fx_shape_edge.png", "start": 6259991, "end": 6260879}, {"filename": "/Assets/Particles/fx_shape_flame.png", "start": 6260879, "end": 6264745}, {"filename": "/Assets/Particles/fx_shape_miasma.png", "start": 6264745, "end": 6269978}, {"filename": "/Assets/Particles/fx_shape_side_rise.png", "start": 6269978, "end": 6275966}, {"filename": "/Assets/Particles/fx_shape_top_arch.png", "start": 6275966, "end": 6286348}, {"filename": "/Assets/Particles/fx_shard.png", "start": 6286348, "end": 6287268}, {"filename": "/Assets/Particles/fx_shield.png", "start": 6287268, "end": 6301127}, {"filename": "/Assets/Particles/fx_shield_cracked.png", "start": 6301127, "end": 6319630}, {"filename": "/Assets/Particles/fx_softdot.png", "start": 6319630, "end": 6321115}, {"filename": "/Assets/Particles/fx_spark_a.png", "start": 6321115, "end": 6416185}, {"filename": "/Assets/Particles/fx_spark_b.png", "start": 6416185, "end": 6517798}, {"filename": "/Assets/Particles/fx_spike.png", "start": 6517798, "end": 6554810}, {"filename": "/Assets/Particles/fx_splat.png", "start": 6554810, "end": 6568633}, {"filename": "/Assets/Particles/fx_streak.png", "start": 6568633, "end": 6570143}, {"filename": "/Assets/Particles/fx_sweep.png", "start": 6570143, "end": 6592893}, {"filename": "/Assets/Particles/fx_tentacle.png", "start": 6592893, "end": 6594117}, {"filename": "/Assets/Particles/fx_tentacle_tip.png", "start": 6594117, "end": 6598499}, {"filename": "/Assets/Particles/fx_test.png", "start": 6598499, "end": 6618298}, {"filename": "/Assets/Particles/fx_tongue.png", "start": 6618298, "end": 6618598}, {"filename": "/Assets/Particles/fx_tongue_tip.png", "start": 6618598, "end": 6620649}, {"filename": "/Assets/Particles/fx_trail.png", "start": 6620649, "end": 6620852}, {"filename": "/Assets/Particles/fx_twirl_a.png", "start": 6620852, "end": 6671912}, {"filename": "/Assets/Particles/fx_twirl_b.png", "start": 6671912, "end": 6753375}, {"filename": "/Assets/Particles/fx_vignette.png", "start": 6753375, "end": 6755445}, {"filename": "/Assets/Particles/fx_wall.png", "start": 6755445, "end": 6767679}, {"filename": "/Assets/Particles/fx_web.png", "start": 6767679, "end": 6785740}, {"filename": "/Assets/Particles/knife.png", "start": 6785740, "end": 6792480}, {"filename": "/Assets/Particles/magic.png", "start": 6792480, "end": 6867274}, {"filename": "/Assets/Particles/meteor.png", "start": 6867274, "end": 7691187}, {"filename": "/Assets/Particles/meteor2.png", "start": 7691187, "end": 7721790}, {"filename": "/Assets/Particles/skull.png", "start": 7721790, "end": 7769009}, {"filename": "/Assets/Particles/smash.png", "start": 7769009, "end": 7806955}, {"filename": "/Assets/Particles/smoke.png", "start": 7806955, "end": 7904407}, {"filename": "/Assets/Particles/star.png", "start": 7904407, "end": 7946525}, {"filename": "/Assets/Player/kakashi.png", "start": 7946525, "end": 8023975}, {"filename": "/Assets/Player/player.png", "start": 8023975, "end": 8657398}, {"filename": "/Assets/Player/player_back.png", "start": 8657398, "end": 8982198}, {"filename": "/Assets/Player/player_back_attack.png", "start": 8982198, "end": 9329726}, {"filename": "/Assets/Player/player_back_hurt.png", "start": 9329726, "end": 9650975}, {"filename": "/Assets/Player/player_back_idle.png", "start": 9650975, "end": 9956780}, {"filename": "/Assets/Player/player_back_skill.png", "start": 9956780, "end": 10513479}, {"filename": "/Assets/Player/player_front.png", "start": 10513479, "end": 10947085}, {"filename": "/Assets/Player/player_front_attack.png", "start": 10947085, "end": 11326718}, {"filename": "/Assets/Player/player_front_hurt.png", "start": 11326718, "end": 11722971}, {"filename": "/Assets/Player/player_front_idle.png", "start": 11722971, "end": 12098852}, {"filename": "/Assets/Player/player_front_skill.png", "start": 12098852, "end": 12729425}, {"filename": "/Assets/Player/player_side.png", "start": 12729425, "end": 13160871}, {"filename": "/Assets/Player/player_side_attack.png", "start": 13160871, "end": 13597178}, {"filename": "/Assets/Player/player_side_hurt.png", "start": 13597178, "end": 14008391}, {"filename": "/Assets/Player/player_side_idle.png", "start": 14008391, "end": 14411424}, {"filename": "/Assets/Player/player_side_skill.png", "start": 14411424, "end": 15052541}, {"filename": "/Assets/Sound/bgm/Title.mp3", "start": 15052541, "end": 17582491}, {"filename": "/Assets/Sound/se/bite.mp3", "start": 17582491, "end": 17603271}, {"filename": "/Assets/Sound/se/buff.mp3", "start": 17603271, "end": 17640179}, {"filename": "/Assets/Sound/se/card.mp3", "start": 17640179, "end": 17657887}, {"filename": "/Assets/Sound/se/card_burn.mp3", "start": 17657887, "end": 17680971}, {"filename": "/Assets/Sound/se/claw.mp3", "start": 17680971, "end": 17697143}, {"filename": "/Assets/Sound/se/click.mp3", "start": 17697143, "end": 17733283}, {"filename": "/Assets/Sound/se/coin.wav", "start": 17733283, "end": 17906215}, {"filename": "/Assets/Sound/se/coin_get.wav", "start": 17906215, "end": 18148229}, {"filename": "/Assets/Sound/se/crystal.mp3", "start": 18148229, "end": 18175921}, {"filename": "/Assets/Sound/se/crystal_spike.mp3", "start": 18175921, "end": 18189021}, {"filename": "/Assets/Sound/se/debuff.wav", "start": 18189021, "end": 18361899}, {"filename": "/Assets/Sound/se/dragon_roar.mp3", "start": 18361899, "end": 18423383}, {"filename": "/Assets/Sound/se/draw.mp3", "start": 18423383, "end": 18438787}, {"filename": "/Assets/Sound/se/egg_hatch.mp3", "start": 18438787, "end": 18459567}, {"filename": "/Assets/Sound/se/egg_wobble.mp3", "start": 18459567, "end": 18485723}, {"filename": "/Assets/Sound/se/enemy_die.mp3", "start": 18485723, "end": 18527239}, {"filename": "/Assets/Sound/se/explosion.wav", "start": 18527239, "end": 18949769}, {"filename": "/Assets/Sound/se/faith_engrave.wav", "start": 18949769, "end": 19431393}, {"filename": "/Assets/Sound/se/faith_smite.wav", "start": 19431393, "end": 19745147}, {"filename": "/Assets/Sound/se/fire_breath.mp3", "start": 19745147, "end": 19785127}, {"filename": "/Assets/Sound/se/fuse_beep.wav", "start": 19785127, "end": 19793845}, {"filename": "/Assets/Sound/se/gas.mp3", "start": 19793845, "end": 19830753}, {"filename": "/Assets/Sound/se/heartbeat.wav", "start": 19830753, "end": 19888445}, {"filename": "/Assets/Sound/se/hit.mp3", "start": 19888445, "end": 19902313}, {"filename": "/Assets/Sound/se/hover.mp3", "start": 19902313, "end": 19909269}, {"filename": "/Assets/Sound/se/player_hurt.wav", "start": 19909269, "end": 19970839}, {"filename": "/Assets/Sound/se/poison.wav", "start": 19970839, "end": 20159077}, {"filename": "/Assets/Sound/se/quake.mp3", "start": 20159077, "end": 20226705}, {"filename": "/Assets/Sound/se/roar.mp3", "start": 20226705, "end": 20305085}, {"filename": "/Assets/Sound/se/rock_hit.mp3", "start": 20305085, "end": 20335849}, {"filename": "/Assets/Sound/se/shield.mp3", "start": 20335849, "end": 20367381}, {"filename": "/Assets/Sound/se/shock.mp3", "start": 20367381, "end": 20386625}, {"filename": "/Assets/Sound/se/slime.mp3", "start": 20386625, "end": 20401261}, {"filename": "/Assets/Sound/se/step3_1.wav", "start": 20401261, "end": 20557247}, {"filename": "/Assets/Sound/se/step3_2.wav", "start": 20557247, "end": 20839949}, {"filename": "/Assets/Sound/se/step3_3.wav", "start": 20839949, "end": 21076575}, {"filename": "/Assets/Sound/se/step_1.wav", "start": 21076575, "end": 21122733}, {"filename": "/Assets/Sound/se/step_2.wav", "start": 21122733, "end": 21172731}, {"filename": "/Assets/Sound/se/step_3.wav", "start": 21172731, "end": 21218889}, {"filename": "/Assets/Sound/se/sword_1.mp3", "start": 21218889, "end": 21235829}, {"filename": "/Assets/Sound/se/sword_2.mp3", "start": 21235829, "end": 21252769}, {"filename": "/Assets/Sound/se/sword_3.mp3", "start": 21252769, "end": 21269709}, {"filename": "/Assets/Sound/se/sword_4.mp3", "start": 21269709, "end": 21286649}, {"filename": "/Assets/Sound/se/title_sword.wav", "start": 21286649, "end": 21497927}, {"filename": "/Assets/Sound/se/transform.mp3", "start": 21497927, "end": 21537139}, {"filename": "/Assets/Sound/se/trap_set.wav", "start": 21537139, "end": 21587233}, {"filename": "/Assets/Sound/se/turn_enemy.mp3", "start": 21587233, "end": 21614925}, {"filename": "/Assets/Sound/se/turn_player.mp3", "start": 21614925, "end": 21642617}, {"filename": "/Assets/Sound/se/upgrade.wav", "start": 21642617, "end": 21946125}, {"filename": "/Assets/Sound/se/warp.mp3", "start": 21946125, "end": 21973817}, {"filename": "/Assets/Sound/se/web.mp3", "start": 21973817, "end": 21985381}, {"filename": "/Assets/Test/White.png", "start": 21985381, "end": 21986103}, {"filename": "/Assets/UI/CREDITS.txt", "start": 21986103, "end": 22001456}, {"filename": "/Assets/UI/Cursor/camera.cur", "start": 22001456, "end": 22032350}, {"filename": "/Assets/UI/Cursor/hover.cur", "start": 22032350, "end": 22063244}, {"filename": "/Assets/UI/Cursor/hover_press.cur", "start": 22063244, "end": 22094138}, {"filename": "/Assets/UI/Cursor/mouse_mclick.png", "start": 22094138, "end": 22100793}, {"filename": "/Assets/UI/Cursor/mouse_rdrag.png", "start": 22100793, "end": 22108447}, {"filename": "/Assets/UI/Cursor/mouse_wheel.png", "start": 22108447, "end": 22115574}, {"filename": "/Assets/UI/Cursor/normal.cur", "start": 22115574, "end": 22146468}, {"filename": "/Assets/UI/ago_face.png", "start": 22146468, "end": 22756900}, {"filename": "/Assets/UI/aim_chevron.png", "start": 22756900, "end": 22758487}, {"filename": "/Assets/UI/aim_head.png", "start": 22758487, "end": 22759910}, {"filename": "/Assets/UI/battle_sword.png", "start": 22759910, "end": 22797556}, {"filename": "/Assets/UI/buff_attackdown.png", "start": 22797556, "end": 22819422}, {"filename": "/Assets/UI/buff_attackgrowth.png", "start": 22819422, "end": 22841947}, {"filename": "/Assets/UI/buff_attackup.png", "start": 22841947, "end": 22863078}, {"filename": "/Assets/UI/buff_attackupturn.png", "start": 22863078, "end": 22885158}, {"filename": "/Assets/UI/buff_barricade.png", "start": 22885158, "end": 22906787}, {"filename": "/Assets/UI/buff_berserker.png", "start": 22906787, "end": 22931195}, {"filename": "/Assets/UI/buff_bloodflash.png", "start": 22931195, "end": 22954035}, {"filename": "/Assets/UI/buff_bloodthirst.png", "start": 22954035, "end": 22976726}, {"filename": "/Assets/UI/buff_burn.png", "start": 22976726, "end": 22997114}, {"filename": "/Assets/UI/buff_burnguard.png", "start": 22997114, "end": 23019621}, {"filename": "/Assets/UI/buff_burnstrike.png", "start": 23019621, "end": 23043542}, {"filename": "/Assets/UI/buff_cardblock.png", "start": 23043542, "end": 23066876}, {"filename": "/Assets/UI/buff_cathedral.png", "start": 23066876, "end": 23086158}, {"filename": "/Assets/UI/buff_charge.png", "start": 23086158, "end": 23107591}, {"filename": "/Assets/UI/buff_deepstand.png", "start": 23107591, "end": 23129878}, {"filename": "/Assets/UI/buff_defensedown.png", "start": 23129878, "end": 23152165}, {"filename": "/Assets/UI/buff_defenseup.png", "start": 23152165, "end": 23171211}, {"filename": "/Assets/UI/buff_drawperturn.png", "start": 23171211, "end": 23193955}, {"filename": "/Assets/UI/buff_embertrail.png", "start": 23193955, "end": 23217066}, {"filename": "/Assets/UI/buff_frail.png", "start": 23217066, "end": 23238886}, {"filename": "/Assets/UI/buff_frenzy.png", "start": 23238886, "end": 23263509}, {"filename": "/Assets/UI/buff_guardianvow.png", "start": 23263509, "end": 23282794}, {"filename": "/Assets/UI/buff_halfcarry.png", "start": 23282794, "end": 23305815}, {"filename": "/Assets/UI/buff_headweak.png", "start": 23305815, "end": 23327717}, {"filename": "/Assets/UI/buff_hitandrun.png", "start": 23327717, "end": 23350443}, {"filename": "/Assets/UI/buff_holyground.png", "start": 23350443, "end": 23372786}, {"filename": "/Assets/UI/buff_immovable.png", "start": 23372786, "end": 23394990}, {"filename": "/Assets/UI/buff_invincible.png", "start": 23394990, "end": 23416354}, {"filename": "/Assets/UI/buff_knifegen.png", "start": 23416354, "end": 23439567}, {"filename": "/Assets/UI/buff_knifepower.png", "start": 23439567, "end": 23460454}, {"filename": "/Assets/UI/buff_knifethrow.png", "start": 23460454, "end": 23481965}, {"filename": "/Assets/UI/buff_laststand.png", "start": 23481965, "end": 23505113}, {"filename": "/Assets/UI/buff_mire.png", "start": 23505113, "end": 23528418}, {"filename": "/Assets/UI/buff_molt.png", "start": 23528418, "end": 23550928}, {"filename": "/Assets/UI/buff_momentum.png", "start": 23550928, "end": 23571839}, {"filename": "/Assets/UI/buff_movelock.png", "start": 23571839, "end": 23591494}, {"filename": "/Assets/UI/buff_moveup.png", "start": 23591494, "end": 23613242}, {"filename": "/Assets/UI/buff_noxiousfumes.png", "start": 23613242, "end": 23637112}, {"filename": "/Assets/UI/buff_poison.png", "start": 23637112, "end": 23658555}, {"filename": "/Assets/UI/buff_rangeup.png", "start": 23658555, "end": 23682573}, {"filename": "/Assets/UI/buff_reposition.png", "start": 23682573, "end": 23703932}, {"filename": "/Assets/UI/buff_riposte.png", "start": 23703932, "end": 23728063}, {"filename": "/Assets/UI/buff_root.png", "start": 23728063, "end": 23751010}, {"filename": "/Assets/UI/buff_sanctuary.png", "start": 23751010, "end": 23773762}, {"filename": "/Assets/UI/buff_slow.png", "start": 23773762, "end": 23794761}, {"filename": "/Assets/UI/buff_standfirm.png", "start": 23794761, "end": 23817869}, {"filename": "/Assets/UI/buff_thorns.png", "start": 23817869, "end": 23838482}, {"filename": "/Assets/UI/buff_toxicrhythm.png", "start": 23838482, "end": 23857915}, {"filename": "/Assets/UI/buff_trappower.png", "start": 23857915, "end": 23880971}, {"filename": "/Assets/UI/buff_vulnerable.png", "start": 23880971, "end": 23901147}, {"filename": "/Assets/UI/buff_weak.png", "start": 23901147, "end": 23921057}, {"filename": "/Assets/UI/faith_1.png", "start": 23921057, "end": 23928232}, {"filename": "/Assets/UI/faith_10.png", "start": 23928232, "end": 23947260}, {"filename": "/Assets/UI/faith_2.png", "start": 23947260, "end": 23956094}, {"filename": "/Assets/UI/faith_3.png", "start": 23956094, "end": 23966014}, {"filename": "/Assets/UI/faith_4.png", "start": 23966014, "end": 23977456}, {"filename": "/Assets/UI/faith_5.png", "start": 23977456, "end": 23990139}, {"filename": "/packs/boot_0.ok", "start": 23990139, "end": 23990139}], "remote_package_size": 23990139});

  })();
