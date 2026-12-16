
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
    loadPackage({"files": [{"filename": "/Assets/UI/faith_6.png", "start": 0, "end": 13698}, {"filename": "/Assets/UI/faith_7.png", "start": 13698, "end": 28378}, {"filename": "/Assets/UI/faith_8.png", "start": 28378, "end": 43759}, {"filename": "/Assets/UI/faith_9.png", "start": 43759, "end": 59828}, {"filename": "/Assets/UI/faith_aura.png", "start": 59828, "end": 68968}, {"filename": "/Assets/UI/faith_pillar.png", "start": 68968, "end": 76552}, {"filename": "/Assets/UI/icon_attack.png", "start": 76552, "end": 80080}, {"filename": "/Assets/UI/icon_block.png", "start": 80080, "end": 83477}, {"filename": "/Assets/UI/icon_buff.png", "start": 83477, "end": 87635}, {"filename": "/Assets/UI/icon_coil.png", "start": 87635, "end": 88906}, {"filename": "/Assets/UI/icon_curse.png", "start": 88906, "end": 89411}, {"filename": "/Assets/UI/icon_debuff.png", "start": 89411, "end": 93680}, {"filename": "/Assets/UI/icon_gold.png", "start": 93680, "end": 98552}, {"filename": "/Assets/UI/icon_hazard.png", "start": 98552, "end": 99172}, {"filename": "/Assets/UI/icon_hp.png", "start": 99172, "end": 102271}, {"filename": "/Assets/UI/icon_layer.png", "start": 102271, "end": 102933}, {"filename": "/Assets/UI/icon_map.png", "start": 102933, "end": 110027}, {"filename": "/Assets/UI/icon_move.png", "start": 110027, "end": 113436}, {"filename": "/Assets/UI/icon_multihit.png", "start": 113436, "end": 115058}, {"filename": "/Assets/UI/icon_steps.png", "start": 115058, "end": 119321}, {"filename": "/Assets/UI/icon_summon.png", "start": 119321, "end": 123559}, {"filename": "/Assets/UI/intent_attack.png", "start": 123559, "end": 146403}, {"filename": "/Assets/UI/intent_block.png", "start": 146403, "end": 164520}, {"filename": "/Assets/UI/intent_blockdamage.png", "start": 164520, "end": 178702}, {"filename": "/Assets/UI/intent_buff.png", "start": 178702, "end": 199000}, {"filename": "/Assets/UI/intent_coil.png", "start": 199000, "end": 221367}, {"filename": "/Assets/UI/intent_create.png", "start": 221367, "end": 233077}, {"filename": "/Assets/UI/intent_curse.png", "start": 233077, "end": 256695}, {"filename": "/Assets/UI/intent_debuff.png", "start": 256695, "end": 277258}, {"filename": "/Assets/UI/intent_decoy.png", "start": 277258, "end": 290466}, {"filename": "/Assets/UI/intent_discard.png", "start": 290466, "end": 303094}, {"filename": "/Assets/UI/intent_draw.png", "start": 303094, "end": 316518}, {"filename": "/Assets/UI/intent_energy.png", "start": 316518, "end": 328047}, {"filename": "/Assets/UI/intent_hazard.png", "start": 328047, "end": 348531}, {"filename": "/Assets/UI/intent_heal.png", "start": 348531, "end": 369770}, {"filename": "/Assets/UI/intent_knockback.png", "start": 369770, "end": 390349}, {"filename": "/Assets/UI/intent_move.png", "start": 390349, "end": 409661}, {"filename": "/Assets/UI/intent_multihit.png", "start": 409661, "end": 431306}, {"filename": "/Assets/UI/intent_ondiscard.png", "start": 431306, "end": 443340}, {"filename": "/Assets/UI/intent_poison.png", "start": 443340, "end": 457409}, {"filename": "/Assets/UI/intent_pull.png", "start": 457409, "end": 478911}, {"filename": "/Assets/UI/intent_search.png", "start": 478911, "end": 492738}, {"filename": "/Assets/UI/intent_selfdamage.png", "start": 492738, "end": 505140}, {"filename": "/Assets/UI/intent_summon.png", "start": 505140, "end": 527223}, {"filename": "/Assets/UI/intent_upgrade.png", "start": 527223, "end": 537509}, {"filename": "/Assets/UI/logo_or.png", "start": 537509, "end": 546557}, {"filename": "/Assets/UI/logo_sink.png", "start": 546557, "end": 593739}, {"filename": "/Assets/UI/logo_sword.png", "start": 593739, "end": 612903}, {"filename": "/Assets/UI/logo_think.png", "start": 612903, "end": 653569}, {"filename": "/Assets/UI/mat_core.png", "start": 653569, "end": 659466}, {"filename": "/Assets/UI/mat_material.png", "start": 659466, "end": 664367}, {"filename": "/Assets/UI/node_battle.png", "start": 664367, "end": 667331}, {"filename": "/Assets/UI/node_boss.png", "start": 667331, "end": 669876}, {"filename": "/Assets/UI/node_elite.png", "start": 669876, "end": 672547}, {"filename": "/Assets/UI/node_event.png", "start": 672547, "end": 674670}, {"filename": "/Assets/UI/node_player.png", "start": 674670, "end": 676472}, {"filename": "/Assets/UI/node_rest.png", "start": 676472, "end": 678780}, {"filename": "/Assets/UI/node_shop.png", "start": 678780, "end": 680940}, {"filename": "/Assets/UI/node_start.png", "start": 680940, "end": 682509}, {"filename": "/Assets/UI/node_treasure.png", "start": 682509, "end": 683742}, {"filename": "/Assets/UI/relic_alchemy_shard.png", "start": 683742, "end": 688531}, {"filename": "/Assets/UI/relic_appraiser_monocle.png", "start": 688531, "end": 694124}, {"filename": "/Assets/UI/relic_ash_hourglass.png", "start": 694124, "end": 699017}, {"filename": "/Assets/UI/relic_boss_ash_crown.png", "start": 699017, "end": 704033}, {"filename": "/Assets/UI/relic_boss_furnace.png", "start": 704033, "end": 707121}, {"filename": "/Assets/UI/relic_boss_oni_horn.png", "start": 707121, "end": 711629}, {"filename": "/Assets/UI/relic_boss_rampart.png", "start": 711629, "end": 718321}, {"filename": "/Assets/UI/relic_boss_sage_core.png", "start": 718321, "end": 724344}, {"filename": "/Assets/UI/relic_boss_titan.png", "start": 724344, "end": 729465}, {"filename": "/Assets/UI/relic_burn_flint.png", "start": 729465, "end": 736286}, {"filename": "/Assets/UI/relic_clover_bookmark.png", "start": 736286, "end": 739857}, {"filename": "/Assets/UI/relic_combo_blade.png", "start": 739857, "end": 748319}, {"filename": "/Assets/UI/relic_curse_scales.png", "start": 748319, "end": 753287}, {"filename": "/Assets/UI/relic_cycle_wheel.png", "start": 753287, "end": 759849}, {"filename": "/Assets/UI/relic_ember_ring.png", "start": 759849, "end": 766069}, {"filename": "/Assets/UI/relic_event_compass.png", "start": 766069, "end": 772499}, {"filename": "/Assets/UI/relic_event_fortune.png", "start": 772499, "end": 775893}, {"filename": "/Assets/UI/relic_event_grimoire.png", "start": 775893, "end": 783279}, {"filename": "/Assets/UI/relic_event_serpent_fang.png", "start": 783279, "end": 790160}, {"filename": "/Assets/UI/relic_event_spirit_drop.png", "start": 790160, "end": 793337}, {"filename": "/Assets/UI/relic_event_whetstone.png", "start": 793337, "end": 798440}, {"filename": "/Assets/UI/relic_expansion_core.png", "start": 798440, "end": 803662}, {"filename": "/Assets/UI/relic_farewell_bell.png", "start": 803662, "end": 808234}, {"filename": "/Assets/UI/relic_field_blanket.png", "start": 808234, "end": 813922}, {"filename": "/Assets/UI/relic_first_strike.png", "start": 813922, "end": 821577}, {"filename": "/Assets/UI/relic_floating_sandals.png", "start": 821577, "end": 827939}, {"filename": "/Assets/UI/relic_gale_flurry.png", "start": 827939, "end": 835578}, {"filename": "/Assets/UI/relic_giant_gauntlet.png", "start": 835578, "end": 841045}, {"filename": "/Assets/UI/relic_gold_hourglass.png", "start": 841045, "end": 845129}, {"filename": "/Assets/UI/relic_guard_rhythm.png", "start": 845129, "end": 850575}, {"filename": "/Assets/UI/relic_healing_spring.png", "start": 850575, "end": 856975}, {"filename": "/Assets/UI/relic_holy_seal.png", "start": 856975, "end": 861808}, {"filename": "/Assets/UI/relic_iron_heart.png", "start": 861808, "end": 867596}, {"filename": "/Assets/UI/relic_knife_whetstone.png", "start": 867596, "end": 871720}, {"filename": "/Assets/UI/relic_life_charm.png", "start": 871720, "end": 875808}, {"filename": "/Assets/UI/relic_light_tabi.png", "start": 875808, "end": 878619}, {"filename": "/Assets/UI/relic_loot_bag.png", "start": 878619, "end": 882877}, {"filename": "/Assets/UI/relic_lucky_coin.png", "start": 882877, "end": 887983}, {"filename": "/Assets/UI/relic_merchant_seal.png", "start": 887983, "end": 893113}, {"filename": "/Assets/UI/relic_mixing_pot.png", "start": 893113, "end": 897546}, {"filename": "/Assets/UI/relic_nomad_step.png", "start": 897546, "end": 901768}, {"filename": "/Assets/UI/relic_onslaught_ring.png", "start": 901768, "end": 908312}, {"filename": "/Assets/UI/relic_phoenix_feather.png", "start": 908312, "end": 912968}, {"filename": "/Assets/UI/relic_pilgrim_hat.png", "start": 912968, "end": 917769}, {"filename": "/Assets/UI/relic_plague_heart.png", "start": 917769, "end": 920498}, {"filename": "/Assets/UI/relic_polishing_stone.png", "start": 920498, "end": 925058}, {"filename": "/Assets/UI/relic_quick_hands.png", "start": 925058, "end": 931395}, {"filename": "/Assets/UI/relic_quick_read.png", "start": 931395, "end": 934807}, {"filename": "/Assets/UI/relic_regular_tally.png", "start": 934807, "end": 940821}, {"filename": "/Assets/UI/relic_reroll_dice.png", "start": 940821, "end": 946502}, {"filename": "/Assets/UI/relic_seer_card.png", "start": 946502, "end": 950350}, {"filename": "/Assets/UI/relic_severing_shears.png", "start": 950350, "end": 955067}, {"filename": "/Assets/UI/relic_shop_bandage.png", "start": 955067, "end": 960432}, {"filename": "/Assets/UI/relic_shop_gold_glove.png", "start": 960432, "end": 967340}, {"filename": "/Assets/UI/relic_shop_hammer.png", "start": 967340, "end": 969499}, {"filename": "/Assets/UI/relic_shop_ledger.png", "start": 969499, "end": 975142}, {"filename": "/Assets/UI/relic_shop_spirit_bell.png", "start": 975142, "end": 981511}, {"filename": "/Assets/UI/relic_shop_ward.png", "start": 981511, "end": 986730}, {"filename": "/Assets/UI/relic_silent_cloak.png", "start": 986730, "end": 990622}, {"filename": "/Assets/UI/relic_smith_bedroll.png", "start": 990622, "end": 995502}, {"filename": "/Assets/UI/relic_sooty_glove.png", "start": 995502, "end": 1004039}, {"filename": "/Assets/UI/relic_spell_edge.png", "start": 1004039, "end": 1007215}, {"filename": "/Assets/UI/relic_start_headband.png", "start": 1007215, "end": 1013703}, {"filename": "/Assets/UI/relic_start_herb_vial.png", "start": 1013703, "end": 1019023}, {"filename": "/Assets/UI/relic_start_notebook.png", "start": 1019023, "end": 1025978}, {"filename": "/Assets/UI/relic_start_old_shield.png", "start": 1025978, "end": 1035198}, {"filename": "/Assets/UI/relic_start_pocket_stone.png", "start": 1035198, "end": 1042293}, {"filename": "/Assets/UI/relic_start_prayer_beads.png", "start": 1042293, "end": 1048469}, {"filename": "/Assets/UI/relic_start_tinder.png", "start": 1048469, "end": 1051879}, {"filename": "/Assets/UI/relic_start_tourniquet.png", "start": 1051879, "end": 1056996}, {"filename": "/Assets/UI/relic_start_trap_pouch.png", "start": 1056996, "end": 1061427}, {"filename": "/Assets/UI/relic_steel_will.png", "start": 1061427, "end": 1066371}, {"filename": "/Assets/UI/relic_sturdy_amulet.png", "start": 1066371, "end": 1071920}, {"filename": "/Assets/UI/relic_toxic_lore.png", "start": 1071920, "end": 1078955}, {"filename": "/Assets/UI/relic_transmute_catalyst.png", "start": 1078955, "end": 1084426}, {"filename": "/Assets/UI/relic_trap_adept.png", "start": 1084426, "end": 1089522}, {"filename": "/Assets/UI/relic_trap_master.png", "start": 1089522, "end": 1093701}, {"filename": "/Assets/UI/relic_trapper.png", "start": 1093701, "end": 1100036}, {"filename": "/Assets/UI/relic_travelers_charm.png", "start": 1100036, "end": 1104460}, {"filename": "/Assets/UI/relic_travelers_map.png", "start": 1104460, "end": 1108529}, {"filename": "/Assets/UI/relic_trekker_boots.png", "start": 1108529, "end": 1114512}, {"filename": "/Assets/UI/relic_vampire_charm.png", "start": 1114512, "end": 1119831}, {"filename": "/Assets/UI/relic_venom_vial.png", "start": 1119831, "end": 1125310}, {"filename": "/Assets/UI/relic_war_god_seal.png", "start": 1125310, "end": 1132978}, {"filename": "/Assets/UI/relic_warriors_medal.png", "start": 1132978, "end": 1136173}, {"filename": "/Assets/UI/relic_wind_boots.png", "start": 1136173, "end": 1140880}, {"filename": "/Assets/UI/trap_explosion.png", "start": 1140880, "end": 1142036}, {"filename": "/Assets/UI/trap_expose.png", "start": 1142036, "end": 1143562}, {"filename": "/Assets/UI/trap_fire.png", "start": 1143562, "end": 1144601}, {"filename": "/Assets/UI/trap_ice.png", "start": 1144601, "end": 1145764}, {"filename": "/Assets/UI/trap_landmine.png", "start": 1145764, "end": 1146896}, {"filename": "/Assets/UI/trap_poison.png", "start": 1146896, "end": 1147913}, {"filename": "/Assets/UI/trap_root.png", "start": 1147913, "end": 1148797}, {"filename": "/Assets/UI/trap_swamp.png", "start": 1148797, "end": 1149943}, {"filename": "/Assets/UI/trap_thorn.png", "start": 1149943, "end": 1150738}, {"filename": "/Assets/UI/trap_weaken.png", "start": 1150738, "end": 1151716}, {"filename": "/Assets/UI/ui_arrowhead.png", "start": 1151716, "end": 1152222}, {"filename": "/Assets/UI/ui_banner.png", "start": 1152222, "end": 1153697}, {"filename": "/Assets/UI/ui_camhome.png", "start": 1153697, "end": 1156471}, {"filename": "/Assets/UI/ui_card.png", "start": 1156471, "end": 1157393}, {"filename": "/Assets/UI/ui_cost.png", "start": 1157393, "end": 1158084}, {"filename": "/Assets/UI/ui_deck.png", "start": 1158084, "end": 1163712}, {"filename": "/Assets/UI/ui_discard.png", "start": 1163712, "end": 1169487}, {"filename": "/Assets/UI/ui_draw.png", "start": 1169487, "end": 1175097}, {"filename": "/Assets/UI/ui_exhaust.png", "start": 1175097, "end": 1180736}, {"filename": "/Assets/UI/ui_hazard.png", "start": 1180736, "end": 1181125}, {"filename": "/Assets/UI/ui_hazard_line.png", "start": 1181125, "end": 1181318}, {"filename": "/Assets/UI/ui_hitmark.png", "start": 1181318, "end": 1184418}, {"filename": "/Assets/UI/ui_hitring.png", "start": 1184418, "end": 1187616}, {"filename": "/Assets/UI/ui_items.png", "start": 1187616, "end": 1196272}, {"filename": "/Assets/UI/ui_map.png", "start": 1196272, "end": 1204066}, {"filename": "/Assets/UI/ui_node.png", "start": 1204066, "end": 1207691}, {"filename": "/Assets/UI/ui_reach.png", "start": 1207691, "end": 1212014}, {"filename": "/Assets/UI/ui_threat.png", "start": 1212014, "end": 1212449}, {"filename": "/Assets/UI/ui_turnend.png", "start": 1212449, "end": 1219821}, {"filename": "/Assets/UI/ui_window.png", "start": 1219821, "end": 1230897}, {"filename": "/Shaders/GL/3D_PS.glsl", "start": 1230897, "end": 1232975}, {"filename": "/Shaders/GL/3D_VS.glsl", "start": 1232975, "end": 1234103}, {"filename": "/Shaders/GL/Blur_PS.glsl", "start": 1234103, "end": 1236706}, {"filename": "/Shaders/GL/Blur_VS.glsl", "start": 1236706, "end": 1237160}, {"filename": "/Shaders/GL/Dissolve_PS.glsl", "start": 1237160, "end": 1240183}, {"filename": "/Shaders/GL/Fx_PS.glsl", "start": 1240183, "end": 1242346}, {"filename": "/Shaders/GL/MotionBlur_PS.glsl", "start": 1242346, "end": 1253423}, {"filename": "/Shaders/GL/PostBlur_PS.glsl", "start": 1253423, "end": 1254691}, {"filename": "/Shaders/GL/PostBright_PS.glsl", "start": 1254691, "end": 1255905}, {"filename": "/Shaders/GL/PostFinal_PS.glsl", "start": 1255905, "end": 1258450}, {"filename": "/Shaders/GL/SdfText_PS.glsl", "start": 1258450, "end": 1259753}, {"filename": "/Shaders/GL/SdfText_VS.glsl", "start": 1259753, "end": 1260775}, {"filename": "/Shaders/GL/Shadow_Receive_PS.glsl", "start": 1260775, "end": 1263745}, {"filename": "/Shaders/GL/Shadow_Receive_VS.glsl", "start": 1263745, "end": 1265182}, {"filename": "/Shaders/GL/Shadow_WriteDepth_PS.glsl", "start": 1265182, "end": 1265583}, {"filename": "/Shaders/GL/Sprite2D_PS.glsl", "start": 1265583, "end": 1266647}, {"filename": "/Shaders/GL/Sprite2D_VS.glsl", "start": 1266647, "end": 1267698}, {"filename": "/packs/boot.ok", "start": 1267698, "end": 1267698}, {"filename": "/packs/boot_1.ok", "start": 1267698, "end": 1267698}], "remote_package_size": 1267698});

  })();
