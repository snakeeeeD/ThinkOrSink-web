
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
    loadPackage({"files": [{"filename": "/Assets/UI/buff_noxiousfumes.png", "start": 0, "end": 23870}, {"filename": "/Assets/UI/buff_poison.png", "start": 23870, "end": 45313}, {"filename": "/Assets/UI/buff_rangeup.png", "start": 45313, "end": 69331}, {"filename": "/Assets/UI/buff_reposition.png", "start": 69331, "end": 90690}, {"filename": "/Assets/UI/buff_riposte.png", "start": 90690, "end": 114821}, {"filename": "/Assets/UI/buff_root.png", "start": 114821, "end": 137768}, {"filename": "/Assets/UI/buff_sanctuary.png", "start": 137768, "end": 160520}, {"filename": "/Assets/UI/buff_slow.png", "start": 160520, "end": 181519}, {"filename": "/Assets/UI/buff_standfirm.png", "start": 181519, "end": 204627}, {"filename": "/Assets/UI/buff_thorns.png", "start": 204627, "end": 225240}, {"filename": "/Assets/UI/buff_toxicrhythm.png", "start": 225240, "end": 244673}, {"filename": "/Assets/UI/buff_trappower.png", "start": 244673, "end": 267729}, {"filename": "/Assets/UI/buff_vulnerable.png", "start": 267729, "end": 287905}, {"filename": "/Assets/UI/buff_weak.png", "start": 287905, "end": 307815}, {"filename": "/Assets/UI/faith_1.png", "start": 307815, "end": 314990}, {"filename": "/Assets/UI/faith_10.png", "start": 314990, "end": 334018}, {"filename": "/Assets/UI/faith_2.png", "start": 334018, "end": 342852}, {"filename": "/Assets/UI/faith_3.png", "start": 342852, "end": 352772}, {"filename": "/Assets/UI/faith_4.png", "start": 352772, "end": 364214}, {"filename": "/Assets/UI/faith_5.png", "start": 364214, "end": 376897}, {"filename": "/Assets/UI/faith_6.png", "start": 376897, "end": 390595}, {"filename": "/Assets/UI/faith_7.png", "start": 390595, "end": 405275}, {"filename": "/Assets/UI/faith_8.png", "start": 405275, "end": 420656}, {"filename": "/Assets/UI/faith_9.png", "start": 420656, "end": 436725}, {"filename": "/Assets/UI/faith_aura.png", "start": 436725, "end": 445865}, {"filename": "/Assets/UI/faith_pillar.png", "start": 445865, "end": 453449}, {"filename": "/Assets/UI/icon_attack.png", "start": 453449, "end": 456977}, {"filename": "/Assets/UI/icon_block.png", "start": 456977, "end": 460374}, {"filename": "/Assets/UI/icon_buff.png", "start": 460374, "end": 464532}, {"filename": "/Assets/UI/icon_coil.png", "start": 464532, "end": 465803}, {"filename": "/Assets/UI/icon_curse.png", "start": 465803, "end": 466308}, {"filename": "/Assets/UI/icon_debuff.png", "start": 466308, "end": 470577}, {"filename": "/Assets/UI/icon_gold.png", "start": 470577, "end": 475449}, {"filename": "/Assets/UI/icon_hazard.png", "start": 475449, "end": 476069}, {"filename": "/Assets/UI/icon_hp.png", "start": 476069, "end": 479168}, {"filename": "/Assets/UI/icon_layer.png", "start": 479168, "end": 479830}, {"filename": "/Assets/UI/icon_map.png", "start": 479830, "end": 486924}, {"filename": "/Assets/UI/icon_move.png", "start": 486924, "end": 490333}, {"filename": "/Assets/UI/icon_multihit.png", "start": 490333, "end": 491955}, {"filename": "/Assets/UI/icon_steps.png", "start": 491955, "end": 496218}, {"filename": "/Assets/UI/icon_summon.png", "start": 496218, "end": 500456}, {"filename": "/Assets/UI/intent_attack.png", "start": 500456, "end": 523300}, {"filename": "/Assets/UI/intent_block.png", "start": 523300, "end": 541417}, {"filename": "/Assets/UI/intent_blockdamage.png", "start": 541417, "end": 555599}, {"filename": "/Assets/UI/intent_buff.png", "start": 555599, "end": 575897}, {"filename": "/Assets/UI/intent_coil.png", "start": 575897, "end": 598264}, {"filename": "/Assets/UI/intent_create.png", "start": 598264, "end": 609974}, {"filename": "/Assets/UI/intent_curse.png", "start": 609974, "end": 633592}, {"filename": "/Assets/UI/intent_debuff.png", "start": 633592, "end": 654155}, {"filename": "/Assets/UI/intent_decoy.png", "start": 654155, "end": 667363}, {"filename": "/Assets/UI/intent_discard.png", "start": 667363, "end": 679991}, {"filename": "/Assets/UI/intent_draw.png", "start": 679991, "end": 693415}, {"filename": "/Assets/UI/intent_energy.png", "start": 693415, "end": 704944}, {"filename": "/Assets/UI/intent_hazard.png", "start": 704944, "end": 725428}, {"filename": "/Assets/UI/intent_heal.png", "start": 725428, "end": 746667}, {"filename": "/Assets/UI/intent_knockback.png", "start": 746667, "end": 767246}, {"filename": "/Assets/UI/intent_move.png", "start": 767246, "end": 786558}, {"filename": "/Assets/UI/intent_multihit.png", "start": 786558, "end": 808203}, {"filename": "/Assets/UI/intent_ondiscard.png", "start": 808203, "end": 820237}, {"filename": "/Assets/UI/intent_poison.png", "start": 820237, "end": 834306}, {"filename": "/Assets/UI/intent_pull.png", "start": 834306, "end": 855808}, {"filename": "/Assets/UI/intent_search.png", "start": 855808, "end": 869635}, {"filename": "/Assets/UI/intent_selfdamage.png", "start": 869635, "end": 882037}, {"filename": "/Assets/UI/intent_summon.png", "start": 882037, "end": 904120}, {"filename": "/Assets/UI/intent_upgrade.png", "start": 904120, "end": 914406}, {"filename": "/Assets/UI/logo_or.png", "start": 914406, "end": 923454}, {"filename": "/Assets/UI/logo_sink.png", "start": 923454, "end": 970636}, {"filename": "/Assets/UI/logo_sword.png", "start": 970636, "end": 989800}, {"filename": "/Assets/UI/logo_think.png", "start": 989800, "end": 1030466}, {"filename": "/Assets/UI/mat_core.png", "start": 1030466, "end": 1036363}, {"filename": "/Assets/UI/mat_material.png", "start": 1036363, "end": 1041264}, {"filename": "/Assets/UI/node_battle.png", "start": 1041264, "end": 1044228}, {"filename": "/Assets/UI/node_boss.png", "start": 1044228, "end": 1046773}, {"filename": "/Assets/UI/node_elite.png", "start": 1046773, "end": 1049444}, {"filename": "/Assets/UI/node_event.png", "start": 1049444, "end": 1051567}, {"filename": "/Assets/UI/node_player.png", "start": 1051567, "end": 1053369}, {"filename": "/Assets/UI/node_rest.png", "start": 1053369, "end": 1055677}, {"filename": "/Assets/UI/node_shop.png", "start": 1055677, "end": 1057837}, {"filename": "/Assets/UI/node_start.png", "start": 1057837, "end": 1059406}, {"filename": "/Assets/UI/node_treasure.png", "start": 1059406, "end": 1060639}, {"filename": "/Assets/UI/relic_alchemy_shard.png", "start": 1060639, "end": 1065428}, {"filename": "/Assets/UI/relic_appraiser_monocle.png", "start": 1065428, "end": 1071021}, {"filename": "/Assets/UI/relic_ash_hourglass.png", "start": 1071021, "end": 1075914}, {"filename": "/Assets/UI/relic_boss_ash_crown.png", "start": 1075914, "end": 1080930}, {"filename": "/Assets/UI/relic_boss_furnace.png", "start": 1080930, "end": 1084018}, {"filename": "/Assets/UI/relic_boss_oni_horn.png", "start": 1084018, "end": 1088526}, {"filename": "/Assets/UI/relic_boss_rampart.png", "start": 1088526, "end": 1095218}, {"filename": "/Assets/UI/relic_boss_sage_core.png", "start": 1095218, "end": 1101241}, {"filename": "/Assets/UI/relic_boss_titan.png", "start": 1101241, "end": 1106362}, {"filename": "/Assets/UI/relic_burn_flint.png", "start": 1106362, "end": 1113183}, {"filename": "/Assets/UI/relic_clover_bookmark.png", "start": 1113183, "end": 1116754}, {"filename": "/Assets/UI/relic_combo_blade.png", "start": 1116754, "end": 1125216}, {"filename": "/Assets/UI/relic_curse_scales.png", "start": 1125216, "end": 1130184}, {"filename": "/Assets/UI/relic_cycle_wheel.png", "start": 1130184, "end": 1136746}, {"filename": "/Assets/UI/relic_ember_ring.png", "start": 1136746, "end": 1142966}, {"filename": "/Assets/UI/relic_event_compass.png", "start": 1142966, "end": 1149396}, {"filename": "/Assets/UI/relic_event_fortune.png", "start": 1149396, "end": 1152790}, {"filename": "/Assets/UI/relic_event_grimoire.png", "start": 1152790, "end": 1160176}, {"filename": "/Assets/UI/relic_event_serpent_fang.png", "start": 1160176, "end": 1167057}, {"filename": "/Assets/UI/relic_event_spirit_drop.png", "start": 1167057, "end": 1170234}, {"filename": "/Assets/UI/relic_event_whetstone.png", "start": 1170234, "end": 1175337}, {"filename": "/Assets/UI/relic_expansion_core.png", "start": 1175337, "end": 1180559}, {"filename": "/Assets/UI/relic_farewell_bell.png", "start": 1180559, "end": 1185131}, {"filename": "/Assets/UI/relic_field_blanket.png", "start": 1185131, "end": 1190819}, {"filename": "/Assets/UI/relic_first_strike.png", "start": 1190819, "end": 1198474}, {"filename": "/Assets/UI/relic_floating_sandals.png", "start": 1198474, "end": 1204836}, {"filename": "/Assets/UI/relic_gale_flurry.png", "start": 1204836, "end": 1212475}, {"filename": "/Assets/UI/relic_giant_gauntlet.png", "start": 1212475, "end": 1217942}, {"filename": "/Assets/UI/relic_gold_hourglass.png", "start": 1217942, "end": 1222026}, {"filename": "/Assets/UI/relic_guard_rhythm.png", "start": 1222026, "end": 1227472}, {"filename": "/Assets/UI/relic_healing_spring.png", "start": 1227472, "end": 1233872}, {"filename": "/Assets/UI/relic_holy_seal.png", "start": 1233872, "end": 1238705}, {"filename": "/Assets/UI/relic_iron_heart.png", "start": 1238705, "end": 1244493}, {"filename": "/Assets/UI/relic_knife_whetstone.png", "start": 1244493, "end": 1248617}, {"filename": "/Assets/UI/relic_life_charm.png", "start": 1248617, "end": 1252705}, {"filename": "/Assets/UI/relic_light_tabi.png", "start": 1252705, "end": 1255516}, {"filename": "/Assets/UI/relic_loot_bag.png", "start": 1255516, "end": 1259774}, {"filename": "/Assets/UI/relic_lucky_coin.png", "start": 1259774, "end": 1264880}, {"filename": "/Assets/UI/relic_merchant_seal.png", "start": 1264880, "end": 1270010}, {"filename": "/Assets/UI/relic_mixing_pot.png", "start": 1270010, "end": 1274443}, {"filename": "/Assets/UI/relic_nomad_step.png", "start": 1274443, "end": 1278665}, {"filename": "/Assets/UI/relic_onslaught_ring.png", "start": 1278665, "end": 1285209}, {"filename": "/Assets/UI/relic_phoenix_feather.png", "start": 1285209, "end": 1289865}, {"filename": "/Assets/UI/relic_pilgrim_hat.png", "start": 1289865, "end": 1294666}, {"filename": "/Assets/UI/relic_plague_heart.png", "start": 1294666, "end": 1297395}, {"filename": "/Assets/UI/relic_polishing_stone.png", "start": 1297395, "end": 1301955}, {"filename": "/Assets/UI/relic_quick_hands.png", "start": 1301955, "end": 1308292}, {"filename": "/Assets/UI/relic_quick_read.png", "start": 1308292, "end": 1311704}, {"filename": "/Assets/UI/relic_regular_tally.png", "start": 1311704, "end": 1317718}, {"filename": "/Assets/UI/relic_reroll_dice.png", "start": 1317718, "end": 1323399}, {"filename": "/Assets/UI/relic_seer_card.png", "start": 1323399, "end": 1327247}, {"filename": "/Assets/UI/relic_severing_shears.png", "start": 1327247, "end": 1331964}, {"filename": "/Assets/UI/relic_shop_bandage.png", "start": 1331964, "end": 1337329}, {"filename": "/Assets/UI/relic_shop_gold_glove.png", "start": 1337329, "end": 1344237}, {"filename": "/Assets/UI/relic_shop_hammer.png", "start": 1344237, "end": 1346396}, {"filename": "/Assets/UI/relic_shop_ledger.png", "start": 1346396, "end": 1352039}, {"filename": "/Assets/UI/relic_shop_spirit_bell.png", "start": 1352039, "end": 1358408}, {"filename": "/Assets/UI/relic_shop_ward.png", "start": 1358408, "end": 1363627}, {"filename": "/Assets/UI/relic_silent_cloak.png", "start": 1363627, "end": 1367519}, {"filename": "/Assets/UI/relic_smith_bedroll.png", "start": 1367519, "end": 1372399}, {"filename": "/Assets/UI/relic_sooty_glove.png", "start": 1372399, "end": 1380936}, {"filename": "/Assets/UI/relic_spell_edge.png", "start": 1380936, "end": 1384112}, {"filename": "/Assets/UI/relic_start_headband.png", "start": 1384112, "end": 1390600}, {"filename": "/Assets/UI/relic_start_herb_vial.png", "start": 1390600, "end": 1395920}, {"filename": "/Assets/UI/relic_start_notebook.png", "start": 1395920, "end": 1402875}, {"filename": "/Assets/UI/relic_start_old_shield.png", "start": 1402875, "end": 1412095}, {"filename": "/Assets/UI/relic_start_pocket_stone.png", "start": 1412095, "end": 1419190}, {"filename": "/Assets/UI/relic_start_prayer_beads.png", "start": 1419190, "end": 1425366}, {"filename": "/Assets/UI/relic_start_tinder.png", "start": 1425366, "end": 1428776}, {"filename": "/Assets/UI/relic_start_tourniquet.png", "start": 1428776, "end": 1433893}, {"filename": "/Assets/UI/relic_start_trap_pouch.png", "start": 1433893, "end": 1438324}, {"filename": "/Assets/UI/relic_steel_will.png", "start": 1438324, "end": 1443268}, {"filename": "/Assets/UI/relic_sturdy_amulet.png", "start": 1443268, "end": 1448817}, {"filename": "/Assets/UI/relic_toxic_lore.png", "start": 1448817, "end": 1455852}, {"filename": "/Assets/UI/relic_transmute_catalyst.png", "start": 1455852, "end": 1461323}, {"filename": "/Assets/UI/relic_trap_adept.png", "start": 1461323, "end": 1466419}, {"filename": "/Assets/UI/relic_trap_master.png", "start": 1466419, "end": 1470598}, {"filename": "/Assets/UI/relic_trapper.png", "start": 1470598, "end": 1476933}, {"filename": "/Assets/UI/relic_travelers_charm.png", "start": 1476933, "end": 1481357}, {"filename": "/Assets/UI/relic_travelers_map.png", "start": 1481357, "end": 1485426}, {"filename": "/Assets/UI/relic_trekker_boots.png", "start": 1485426, "end": 1491409}, {"filename": "/Assets/UI/relic_vampire_charm.png", "start": 1491409, "end": 1496728}, {"filename": "/Assets/UI/relic_venom_vial.png", "start": 1496728, "end": 1502207}, {"filename": "/Assets/UI/relic_war_god_seal.png", "start": 1502207, "end": 1509875}, {"filename": "/Assets/UI/relic_warriors_medal.png", "start": 1509875, "end": 1513070}, {"filename": "/Assets/UI/relic_wind_boots.png", "start": 1513070, "end": 1517777}, {"filename": "/Assets/UI/trap_explosion.png", "start": 1517777, "end": 1518933}, {"filename": "/Assets/UI/trap_expose.png", "start": 1518933, "end": 1520459}, {"filename": "/Assets/UI/trap_fire.png", "start": 1520459, "end": 1521498}, {"filename": "/Assets/UI/trap_ice.png", "start": 1521498, "end": 1522661}, {"filename": "/Assets/UI/trap_landmine.png", "start": 1522661, "end": 1523793}, {"filename": "/Assets/UI/trap_poison.png", "start": 1523793, "end": 1524810}, {"filename": "/Assets/UI/trap_root.png", "start": 1524810, "end": 1525694}, {"filename": "/Assets/UI/trap_swamp.png", "start": 1525694, "end": 1526840}, {"filename": "/Assets/UI/trap_thorn.png", "start": 1526840, "end": 1527635}, {"filename": "/Assets/UI/trap_weaken.png", "start": 1527635, "end": 1528613}, {"filename": "/Assets/UI/ui_arrowhead.png", "start": 1528613, "end": 1529119}, {"filename": "/Assets/UI/ui_banner.png", "start": 1529119, "end": 1530594}, {"filename": "/Assets/UI/ui_card.png", "start": 1530594, "end": 1531516}, {"filename": "/Assets/UI/ui_cost.png", "start": 1531516, "end": 1532207}, {"filename": "/Assets/UI/ui_deck.png", "start": 1532207, "end": 1537835}, {"filename": "/Assets/UI/ui_discard.png", "start": 1537835, "end": 1543610}, {"filename": "/Assets/UI/ui_draw.png", "start": 1543610, "end": 1549220}, {"filename": "/Assets/UI/ui_exhaust.png", "start": 1549220, "end": 1554859}, {"filename": "/Assets/UI/ui_hazard.png", "start": 1554859, "end": 1555248}, {"filename": "/Assets/UI/ui_hazard_line.png", "start": 1555248, "end": 1555441}, {"filename": "/Assets/UI/ui_hitmark.png", "start": 1555441, "end": 1558541}, {"filename": "/Assets/UI/ui_hitring.png", "start": 1558541, "end": 1561739}, {"filename": "/Assets/UI/ui_items.png", "start": 1561739, "end": 1570395}, {"filename": "/Assets/UI/ui_map.png", "start": 1570395, "end": 1578189}, {"filename": "/Assets/UI/ui_node.png", "start": 1578189, "end": 1581814}, {"filename": "/Assets/UI/ui_reach.png", "start": 1581814, "end": 1586137}, {"filename": "/Assets/UI/ui_threat.png", "start": 1586137, "end": 1586572}, {"filename": "/Assets/UI/ui_turnend.png", "start": 1586572, "end": 1593944}, {"filename": "/Assets/UI/ui_window.png", "start": 1593944, "end": 1605020}, {"filename": "/Shaders/GL/3D_PS.glsl", "start": 1605020, "end": 1607098}, {"filename": "/Shaders/GL/3D_VS.glsl", "start": 1607098, "end": 1608226}, {"filename": "/Shaders/GL/Blur_PS.glsl", "start": 1608226, "end": 1610829}, {"filename": "/Shaders/GL/Blur_VS.glsl", "start": 1610829, "end": 1611283}, {"filename": "/Shaders/GL/Dissolve_PS.glsl", "start": 1611283, "end": 1614306}, {"filename": "/Shaders/GL/Fx_PS.glsl", "start": 1614306, "end": 1616469}, {"filename": "/Shaders/GL/MotionBlur_PS.glsl", "start": 1616469, "end": 1627546}, {"filename": "/Shaders/GL/PostBlur_PS.glsl", "start": 1627546, "end": 1628814}, {"filename": "/Shaders/GL/PostBright_PS.glsl", "start": 1628814, "end": 1630028}, {"filename": "/Shaders/GL/PostFinal_PS.glsl", "start": 1630028, "end": 1632573}, {"filename": "/Shaders/GL/SdfText_PS.glsl", "start": 1632573, "end": 1633876}, {"filename": "/Shaders/GL/SdfText_VS.glsl", "start": 1633876, "end": 1634898}, {"filename": "/Shaders/GL/Shadow_Receive_PS.glsl", "start": 1634898, "end": 1637868}, {"filename": "/Shaders/GL/Shadow_Receive_VS.glsl", "start": 1637868, "end": 1639305}, {"filename": "/Shaders/GL/Shadow_WriteDepth_PS.glsl", "start": 1639305, "end": 1639706}, {"filename": "/Shaders/GL/Sprite2D_PS.glsl", "start": 1639706, "end": 1640770}, {"filename": "/Shaders/GL/Sprite2D_VS.glsl", "start": 1640770, "end": 1641821}, {"filename": "/packs/boot.ok", "start": 1641821, "end": 1641821}, {"filename": "/packs/boot_1.ok", "start": 1641821, "end": 1641821}], "remote_package_size": 1641821});

  })();
