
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
      var PACKAGE_NAME = 'boot_1.data';
      var REMOTE_PACKAGE_BASE = 'boot_1.data';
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
Module['FS_createPath']("/Assets", "UI", true, true);
Module['FS_createPath']("/", "Shaders", true, true);
Module['FS_createPath']("/Shaders", "GL", true, true);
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
          Module['removeRunDependency']('datafile_boot_1.data');
      }
      Module['addRunDependency']('datafile_boot_1.data');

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
    loadPackage({"files": [{"filename": "/Assets/UI/faith_4.png", "start": 0, "end": 11442}, {"filename": "/Assets/UI/faith_5.png", "start": 11442, "end": 24125}, {"filename": "/Assets/UI/faith_6.png", "start": 24125, "end": 37823}, {"filename": "/Assets/UI/faith_7.png", "start": 37823, "end": 52503}, {"filename": "/Assets/UI/faith_8.png", "start": 52503, "end": 67884}, {"filename": "/Assets/UI/faith_9.png", "start": 67884, "end": 83953}, {"filename": "/Assets/UI/faith_aura.png", "start": 83953, "end": 93093}, {"filename": "/Assets/UI/faith_pillar.png", "start": 93093, "end": 100677}, {"filename": "/Assets/UI/icon_attack.png", "start": 100677, "end": 104205}, {"filename": "/Assets/UI/icon_block.png", "start": 104205, "end": 107602}, {"filename": "/Assets/UI/icon_buff.png", "start": 107602, "end": 111760}, {"filename": "/Assets/UI/icon_coil.png", "start": 111760, "end": 113031}, {"filename": "/Assets/UI/icon_curse.png", "start": 113031, "end": 113536}, {"filename": "/Assets/UI/icon_debuff.png", "start": 113536, "end": 117805}, {"filename": "/Assets/UI/icon_gold.png", "start": 117805, "end": 122677}, {"filename": "/Assets/UI/icon_hazard.png", "start": 122677, "end": 123297}, {"filename": "/Assets/UI/icon_hp.png", "start": 123297, "end": 126396}, {"filename": "/Assets/UI/icon_layer.png", "start": 126396, "end": 127058}, {"filename": "/Assets/UI/icon_map.png", "start": 127058, "end": 134152}, {"filename": "/Assets/UI/icon_move.png", "start": 134152, "end": 137561}, {"filename": "/Assets/UI/icon_multihit.png", "start": 137561, "end": 139183}, {"filename": "/Assets/UI/icon_steps.png", "start": 139183, "end": 143446}, {"filename": "/Assets/UI/icon_summon.png", "start": 143446, "end": 147684}, {"filename": "/Assets/UI/intent_attack.png", "start": 147684, "end": 170528}, {"filename": "/Assets/UI/intent_block.png", "start": 170528, "end": 188645}, {"filename": "/Assets/UI/intent_blockdamage.png", "start": 188645, "end": 202827}, {"filename": "/Assets/UI/intent_buff.png", "start": 202827, "end": 223125}, {"filename": "/Assets/UI/intent_coil.png", "start": 223125, "end": 245492}, {"filename": "/Assets/UI/intent_create.png", "start": 245492, "end": 257202}, {"filename": "/Assets/UI/intent_curse.png", "start": 257202, "end": 280820}, {"filename": "/Assets/UI/intent_debuff.png", "start": 280820, "end": 301383}, {"filename": "/Assets/UI/intent_decoy.png", "start": 301383, "end": 314591}, {"filename": "/Assets/UI/intent_discard.png", "start": 314591, "end": 327219}, {"filename": "/Assets/UI/intent_draw.png", "start": 327219, "end": 340643}, {"filename": "/Assets/UI/intent_energy.png", "start": 340643, "end": 352172}, {"filename": "/Assets/UI/intent_hazard.png", "start": 352172, "end": 372656}, {"filename": "/Assets/UI/intent_heal.png", "start": 372656, "end": 393895}, {"filename": "/Assets/UI/intent_knockback.png", "start": 393895, "end": 414474}, {"filename": "/Assets/UI/intent_move.png", "start": 414474, "end": 433786}, {"filename": "/Assets/UI/intent_multihit.png", "start": 433786, "end": 455431}, {"filename": "/Assets/UI/intent_ondiscard.png", "start": 455431, "end": 467465}, {"filename": "/Assets/UI/intent_poison.png", "start": 467465, "end": 481534}, {"filename": "/Assets/UI/intent_pull.png", "start": 481534, "end": 503036}, {"filename": "/Assets/UI/intent_search.png", "start": 503036, "end": 516863}, {"filename": "/Assets/UI/intent_selfdamage.png", "start": 516863, "end": 529265}, {"filename": "/Assets/UI/intent_summon.png", "start": 529265, "end": 551348}, {"filename": "/Assets/UI/intent_upgrade.png", "start": 551348, "end": 561634}, {"filename": "/Assets/UI/logo_or.png", "start": 561634, "end": 570682}, {"filename": "/Assets/UI/logo_sink.png", "start": 570682, "end": 617864}, {"filename": "/Assets/UI/logo_sword.png", "start": 617864, "end": 637028}, {"filename": "/Assets/UI/logo_think.png", "start": 637028, "end": 677694}, {"filename": "/Assets/UI/mat_core.png", "start": 677694, "end": 683591}, {"filename": "/Assets/UI/mat_material.png", "start": 683591, "end": 688492}, {"filename": "/Assets/UI/node_battle.png", "start": 688492, "end": 691456}, {"filename": "/Assets/UI/node_boss.png", "start": 691456, "end": 694001}, {"filename": "/Assets/UI/node_elite.png", "start": 694001, "end": 696672}, {"filename": "/Assets/UI/node_event.png", "start": 696672, "end": 698795}, {"filename": "/Assets/UI/node_player.png", "start": 698795, "end": 700597}, {"filename": "/Assets/UI/node_rest.png", "start": 700597, "end": 702905}, {"filename": "/Assets/UI/node_shop.png", "start": 702905, "end": 705065}, {"filename": "/Assets/UI/node_start.png", "start": 705065, "end": 706634}, {"filename": "/Assets/UI/node_treasure.png", "start": 706634, "end": 707867}, {"filename": "/Assets/UI/relic_alchemy_shard.png", "start": 707867, "end": 712656}, {"filename": "/Assets/UI/relic_appraiser_monocle.png", "start": 712656, "end": 718249}, {"filename": "/Assets/UI/relic_ash_hourglass.png", "start": 718249, "end": 723142}, {"filename": "/Assets/UI/relic_boss_ash_crown.png", "start": 723142, "end": 728158}, {"filename": "/Assets/UI/relic_boss_furnace.png", "start": 728158, "end": 731246}, {"filename": "/Assets/UI/relic_boss_oni_horn.png", "start": 731246, "end": 735754}, {"filename": "/Assets/UI/relic_boss_rampart.png", "start": 735754, "end": 742446}, {"filename": "/Assets/UI/relic_boss_sage_core.png", "start": 742446, "end": 748469}, {"filename": "/Assets/UI/relic_boss_titan.png", "start": 748469, "end": 753590}, {"filename": "/Assets/UI/relic_burn_flint.png", "start": 753590, "end": 760411}, {"filename": "/Assets/UI/relic_clover_bookmark.png", "start": 760411, "end": 763982}, {"filename": "/Assets/UI/relic_combo_blade.png", "start": 763982, "end": 772444}, {"filename": "/Assets/UI/relic_curse_scales.png", "start": 772444, "end": 777412}, {"filename": "/Assets/UI/relic_cycle_wheel.png", "start": 777412, "end": 783974}, {"filename": "/Assets/UI/relic_ember_ring.png", "start": 783974, "end": 790194}, {"filename": "/Assets/UI/relic_event_compass.png", "start": 790194, "end": 796624}, {"filename": "/Assets/UI/relic_event_fortune.png", "start": 796624, "end": 800018}, {"filename": "/Assets/UI/relic_event_grimoire.png", "start": 800018, "end": 807404}, {"filename": "/Assets/UI/relic_event_serpent_fang.png", "start": 807404, "end": 814285}, {"filename": "/Assets/UI/relic_event_spirit_drop.png", "start": 814285, "end": 817462}, {"filename": "/Assets/UI/relic_event_whetstone.png", "start": 817462, "end": 822565}, {"filename": "/Assets/UI/relic_expansion_core.png", "start": 822565, "end": 827787}, {"filename": "/Assets/UI/relic_farewell_bell.png", "start": 827787, "end": 832359}, {"filename": "/Assets/UI/relic_field_blanket.png", "start": 832359, "end": 838047}, {"filename": "/Assets/UI/relic_first_strike.png", "start": 838047, "end": 845702}, {"filename": "/Assets/UI/relic_floating_sandals.png", "start": 845702, "end": 852064}, {"filename": "/Assets/UI/relic_gale_flurry.png", "start": 852064, "end": 859703}, {"filename": "/Assets/UI/relic_giant_gauntlet.png", "start": 859703, "end": 865170}, {"filename": "/Assets/UI/relic_gold_hourglass.png", "start": 865170, "end": 869254}, {"filename": "/Assets/UI/relic_guard_rhythm.png", "start": 869254, "end": 874700}, {"filename": "/Assets/UI/relic_healing_spring.png", "start": 874700, "end": 881100}, {"filename": "/Assets/UI/relic_holy_seal.png", "start": 881100, "end": 885933}, {"filename": "/Assets/UI/relic_iron_heart.png", "start": 885933, "end": 891721}, {"filename": "/Assets/UI/relic_knife_whetstone.png", "start": 891721, "end": 895845}, {"filename": "/Assets/UI/relic_life_charm.png", "start": 895845, "end": 899933}, {"filename": "/Assets/UI/relic_light_tabi.png", "start": 899933, "end": 902744}, {"filename": "/Assets/UI/relic_loot_bag.png", "start": 902744, "end": 907002}, {"filename": "/Assets/UI/relic_lucky_coin.png", "start": 907002, "end": 912108}, {"filename": "/Assets/UI/relic_merchant_seal.png", "start": 912108, "end": 917238}, {"filename": "/Assets/UI/relic_mixing_pot.png", "start": 917238, "end": 921671}, {"filename": "/Assets/UI/relic_nomad_step.png", "start": 921671, "end": 925893}, {"filename": "/Assets/UI/relic_onslaught_ring.png", "start": 925893, "end": 932437}, {"filename": "/Assets/UI/relic_phoenix_feather.png", "start": 932437, "end": 937093}, {"filename": "/Assets/UI/relic_pilgrim_hat.png", "start": 937093, "end": 941894}, {"filename": "/Assets/UI/relic_plague_heart.png", "start": 941894, "end": 944623}, {"filename": "/Assets/UI/relic_polishing_stone.png", "start": 944623, "end": 949183}, {"filename": "/Assets/UI/relic_quick_hands.png", "start": 949183, "end": 955520}, {"filename": "/Assets/UI/relic_quick_read.png", "start": 955520, "end": 958932}, {"filename": "/Assets/UI/relic_regular_tally.png", "start": 958932, "end": 964946}, {"filename": "/Assets/UI/relic_reroll_dice.png", "start": 964946, "end": 970627}, {"filename": "/Assets/UI/relic_seer_card.png", "start": 970627, "end": 974475}, {"filename": "/Assets/UI/relic_severing_shears.png", "start": 974475, "end": 979192}, {"filename": "/Assets/UI/relic_shop_bandage.png", "start": 979192, "end": 984557}, {"filename": "/Assets/UI/relic_shop_gold_glove.png", "start": 984557, "end": 991465}, {"filename": "/Assets/UI/relic_shop_hammer.png", "start": 991465, "end": 993624}, {"filename": "/Assets/UI/relic_shop_ledger.png", "start": 993624, "end": 999267}, {"filename": "/Assets/UI/relic_shop_spirit_bell.png", "start": 999267, "end": 1005636}, {"filename": "/Assets/UI/relic_shop_ward.png", "start": 1005636, "end": 1010855}, {"filename": "/Assets/UI/relic_silent_cloak.png", "start": 1010855, "end": 1014747}, {"filename": "/Assets/UI/relic_smith_bedroll.png", "start": 1014747, "end": 1019627}, {"filename": "/Assets/UI/relic_sooty_glove.png", "start": 1019627, "end": 1028164}, {"filename": "/Assets/UI/relic_spell_edge.png", "start": 1028164, "end": 1031340}, {"filename": "/Assets/UI/relic_start_headband.png", "start": 1031340, "end": 1037828}, {"filename": "/Assets/UI/relic_start_herb_vial.png", "start": 1037828, "end": 1043148}, {"filename": "/Assets/UI/relic_start_notebook.png", "start": 1043148, "end": 1050103}, {"filename": "/Assets/UI/relic_start_old_shield.png", "start": 1050103, "end": 1059323}, {"filename": "/Assets/UI/relic_start_pocket_stone.png", "start": 1059323, "end": 1066418}, {"filename": "/Assets/UI/relic_start_prayer_beads.png", "start": 1066418, "end": 1072594}, {"filename": "/Assets/UI/relic_start_tinder.png", "start": 1072594, "end": 1076004}, {"filename": "/Assets/UI/relic_start_tourniquet.png", "start": 1076004, "end": 1081121}, {"filename": "/Assets/UI/relic_start_trap_pouch.png", "start": 1081121, "end": 1085552}, {"filename": "/Assets/UI/relic_steel_will.png", "start": 1085552, "end": 1090496}, {"filename": "/Assets/UI/relic_sturdy_amulet.png", "start": 1090496, "end": 1096045}, {"filename": "/Assets/UI/relic_toxic_lore.png", "start": 1096045, "end": 1103080}, {"filename": "/Assets/UI/relic_transmute_catalyst.png", "start": 1103080, "end": 1108551}, {"filename": "/Assets/UI/relic_trap_adept.png", "start": 1108551, "end": 1113647}, {"filename": "/Assets/UI/relic_trap_master.png", "start": 1113647, "end": 1117826}, {"filename": "/Assets/UI/relic_trapper.png", "start": 1117826, "end": 1124161}, {"filename": "/Assets/UI/relic_travelers_charm.png", "start": 1124161, "end": 1128585}, {"filename": "/Assets/UI/relic_travelers_map.png", "start": 1128585, "end": 1132654}, {"filename": "/Assets/UI/relic_trekker_boots.png", "start": 1132654, "end": 1138637}, {"filename": "/Assets/UI/relic_vampire_charm.png", "start": 1138637, "end": 1143956}, {"filename": "/Assets/UI/relic_venom_vial.png", "start": 1143956, "end": 1149435}, {"filename": "/Assets/UI/relic_war_god_seal.png", "start": 1149435, "end": 1157103}, {"filename": "/Assets/UI/relic_warriors_medal.png", "start": 1157103, "end": 1160298}, {"filename": "/Assets/UI/relic_wind_boots.png", "start": 1160298, "end": 1165005}, {"filename": "/Assets/UI/trap_explosion.png", "start": 1165005, "end": 1166161}, {"filename": "/Assets/UI/trap_expose.png", "start": 1166161, "end": 1167687}, {"filename": "/Assets/UI/trap_fire.png", "start": 1167687, "end": 1168726}, {"filename": "/Assets/UI/trap_ice.png", "start": 1168726, "end": 1169889}, {"filename": "/Assets/UI/trap_landmine.png", "start": 1169889, "end": 1171021}, {"filename": "/Assets/UI/trap_poison.png", "start": 1171021, "end": 1172038}, {"filename": "/Assets/UI/trap_root.png", "start": 1172038, "end": 1172922}, {"filename": "/Assets/UI/trap_swamp.png", "start": 1172922, "end": 1174068}, {"filename": "/Assets/UI/trap_thorn.png", "start": 1174068, "end": 1174863}, {"filename": "/Assets/UI/trap_weaken.png", "start": 1174863, "end": 1175841}, {"filename": "/Assets/UI/ui_arrowhead.png", "start": 1175841, "end": 1176347}, {"filename": "/Assets/UI/ui_banner.png", "start": 1176347, "end": 1177822}, {"filename": "/Assets/UI/ui_camhome.png", "start": 1177822, "end": 1180596}, {"filename": "/Assets/UI/ui_card.png", "start": 1180596, "end": 1181518}, {"filename": "/Assets/UI/ui_cost.png", "start": 1181518, "end": 1182209}, {"filename": "/Assets/UI/ui_deck.png", "start": 1182209, "end": 1187837}, {"filename": "/Assets/UI/ui_discard.png", "start": 1187837, "end": 1193612}, {"filename": "/Assets/UI/ui_draw.png", "start": 1193612, "end": 1199222}, {"filename": "/Assets/UI/ui_exhaust.png", "start": 1199222, "end": 1204861}, {"filename": "/Assets/UI/ui_hazard.png", "start": 1204861, "end": 1205250}, {"filename": "/Assets/UI/ui_hazard_line.png", "start": 1205250, "end": 1205443}, {"filename": "/Assets/UI/ui_hitmark.png", "start": 1205443, "end": 1208543}, {"filename": "/Assets/UI/ui_hitring.png", "start": 1208543, "end": 1211741}, {"filename": "/Assets/UI/ui_items.png", "start": 1211741, "end": 1220397}, {"filename": "/Assets/UI/ui_map.png", "start": 1220397, "end": 1228191}, {"filename": "/Assets/UI/ui_node.png", "start": 1228191, "end": 1231816}, {"filename": "/Assets/UI/ui_reach.png", "start": 1231816, "end": 1236139}, {"filename": "/Assets/UI/ui_threat.png", "start": 1236139, "end": 1236574}, {"filename": "/Assets/UI/ui_turnend.png", "start": 1236574, "end": 1243946}, {"filename": "/Assets/UI/ui_window.png", "start": 1243946, "end": 1255022}, {"filename": "/Shaders/GL/3D_PS.glsl", "start": 1255022, "end": 1257100}, {"filename": "/Shaders/GL/3D_VS.glsl", "start": 1257100, "end": 1258228}, {"filename": "/Shaders/GL/Blur_PS.glsl", "start": 1258228, "end": 1260831}, {"filename": "/Shaders/GL/Blur_VS.glsl", "start": 1260831, "end": 1261285}, {"filename": "/Shaders/GL/Dissolve_PS.glsl", "start": 1261285, "end": 1264308}, {"filename": "/Shaders/GL/Fx_PS.glsl", "start": 1264308, "end": 1266471}, {"filename": "/Shaders/GL/MotionBlur_PS.glsl", "start": 1266471, "end": 1277548}, {"filename": "/Shaders/GL/PostBlur_PS.glsl", "start": 1277548, "end": 1278816}, {"filename": "/Shaders/GL/PostBright_PS.glsl", "start": 1278816, "end": 1280030}, {"filename": "/Shaders/GL/PostFinal_PS.glsl", "start": 1280030, "end": 1282575}, {"filename": "/Shaders/GL/SdfText_PS.glsl", "start": 1282575, "end": 1283878}, {"filename": "/Shaders/GL/SdfText_VS.glsl", "start": 1283878, "end": 1284900}, {"filename": "/Shaders/GL/Shadow_Receive_PS.glsl", "start": 1284900, "end": 1287870}, {"filename": "/Shaders/GL/Shadow_Receive_VS.glsl", "start": 1287870, "end": 1289307}, {"filename": "/Shaders/GL/Shadow_WriteDepth_PS.glsl", "start": 1289307, "end": 1289708}, {"filename": "/Shaders/GL/Sprite2D_PS.glsl", "start": 1289708, "end": 1290772}, {"filename": "/Shaders/GL/Sprite2D_VS.glsl", "start": 1290772, "end": 1291823}, {"filename": "/packs/boot.ok", "start": 1291823, "end": 1291823}, {"filename": "/packs/boot_1.ok", "start": 1291823, "end": 1291823}], "remote_package_size": 1291823});

  })();
