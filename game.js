/*
 * Water Sort — WeChat mini-game port
 * Based on the GPL-3.0 Flutter project "water-sort" by sidhant947.
 * This file is generated from src/ by "npm run build". Do not edit by hand.
 * License: GPL-3.0-or-later. See LICENSE.
 */
"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __knownSymbol = (name, symbol) => (symbol = Symbol[name]) ? symbol : Symbol.for("Symbol." + name);
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __await = function(promise, isYieldStar) {
    this[0] = promise;
    this[1] = isYieldStar;
  };
  var __yieldStar = (value) => {
    var obj = value[__knownSymbol("asyncIterator")], isAwait = false, method, it = {};
    if (obj == null) {
      obj = value[__knownSymbol("iterator")]();
      method = (k) => it[k] = (x) => obj[k](x);
    } else {
      obj = obj.call(value);
      method = (k) => it[k] = (v) => {
        if (isAwait) {
          isAwait = false;
          if (k === "throw") throw v;
          return v;
        }
        isAwait = true;
        return {
          done: false,
          value: new __await(new Promise((resolve) => {
            var x = obj[k](v);
            if (!(x instanceof Object)) __typeError("Object expected");
            resolve(x);
          }), 1)
        };
      };
    }
    return it[__knownSymbol("iterator")] = () => it, method("next"), "throw" in obj ? method("throw") : it.throw = (x) => {
      throw x;
    }, "return" in obj && method("return"), it;
  };

  // src/i18n/index.ts
  var zh = {
    appTitle: "\u6C34\u6392\u5E8F",
    homeSubtitle: "\u4E00\u6B3E\u8F7B\u677E\u7684\u8272\u5F69\u5206\u7C7B\u89E3\u8C1C",
    levelPill: "\u7B2C {level} \u5173",
    startGame: "\u5F00\u59CB\u6E38\u620F",
    continueGame: "\u7EE7\u7EED\u6E38\u620F",
    gameModes: "\u6E38\u620F\u6A21\u5F0F",
    customization: "\u4E2A\u6027\u5316",
    howToPlay: "\u73A9\u6CD5\u8BF4\u660E",
    settings: "\u8BBE\u7F6E",
    gameModesTitle: "\u6E38\u620F\u6A21\u5F0F",
    selectLevel: "\u9009\u62E9\u5173\u5361",
    randomPuzzle: "\u968F\u673A\u8C1C\u9898",
    challengeMode: "\u540C\u9898\u6311\u6218",
    challengeDesc: "\u7528\u623F\u95F4\u7801\u548C\u670B\u53CB\u73A9\u540C\u4E00\u76D8\u68CB\uFF0C\u65E0\u9700\u8054\u7F51\u3002",
    levelsTitle: "\u5173\u5361",
    levelTitle: "\u7B2C {level} \u5173",
    randomTitle: "\u968F\u673A\u8C1C\u9898",
    randomDifficultyTitle: "\u9009\u62E9\u968F\u673A\u96BE\u5EA6",
    randomSubtitle: "\u9009\u62E9\u96BE\u5EA6\u540E\u7ACB\u5373\u5F00\u59CB\uFF0C\u6BCF\u4E00\u5C40\u90FD\u662F\u65B0\u7684\u76D8\u9762\u3002",
    diffEasy: "\u7B80\u5355",
    diffMedium: "\u4E2D\u7B49",
    diffHard: "\u56F0\u96BE",
    diffExpert: "\u4E13\u5BB6",
    diffExtreme: "\u6781\u9650",
    colorCapacity: "{colors} \u8272 \xB7 \u5BB9\u91CF {capacity}",
    challengeTitle: "\u540C\u9898\u6311\u6218",
    challengeIntro: "\u521B\u5EFA\u4E00\u4E2A\u623F\u95F4\u7801\uFF0C\u6216\u8F93\u5165\u670B\u53CB\u7684\u623F\u95F4\u7801\u3002\u540C\u4E00\u4E2A\u623F\u95F4\u7801\u4F1A\u751F\u6210\u5B8C\u5168\u76F8\u540C\u7684\u68CB\u76D8\u3002",
    createRoom: "\u521B\u5EFA\u623F\u95F4",
    joinRoom: "\u52A0\u5165\u623F\u95F4",
    roomCode: "\u623F\u95F4\u7801",
    roomCodeCopied: "\u623F\u95F4\u7801\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F\u3002",
    invalidRoomCode: "\u623F\u95F4\u7801\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u540E\u91CD\u8BD5\u3002",
    playThisPuzzle: "\u5F00\u59CB\u8FD9\u76D8\u68CB",
    joinPuzzle: "\u52A0\u5165\u6311\u6218",
    enterCodeHint: "\u8F93\u5165\u623F\u95F4\u7801\uFF0C\u4F8B\u5982 {code}",
    refresh: "\u6362\u4E00\u4E2A",
    copy: "\u590D\u5236",
    paste: "\u7C98\u8D34",
    samePuzzleNote: "\u540C\u9898\u6311\u6218\u4E0D\u662F\u5B9E\u65F6\u8054\u673A\uFF0C\u53EA\u5171\u4EAB\u968F\u673A\u79CD\u5B50\u3002",
    roomCodeHint: "\u623F\u95F4\u7801\u683C\u5F0F\uFF1A\u96BE\u5EA6\u5E8F\u53F7-\u79CD\u5B50",
    undo: "\u64A4\u9500",
    moves: "\u6B65\u6570",
    hint: "\u63D0\u793A",
    check: "\u68C0\u67E5",
    solving: "\u6C42\u89E3\u4E2D",
    noSolutionPossible: "\u5F53\u524D\u5C40\u9762\u65E0\u89E3\uFF0C\u8BD5\u8BD5\u64A4\u9500\u51E0\u6B65\u3002",
    levelSolvable: "\u5F53\u524D\u5C40\u9762\u53EF\u89E3",
    levelNotSolvable: "\u5F53\u524D\u5C40\u9762\u4E0D\u53EF\u89E3",
    levelComplete: "\u5173\u5361\u5B8C\u6210\uFF01",
    levelCompleteDesc: "\u4F60\u5728\u7B2C {level} \u5173\u7528\u4E86 {moves} \u6B65\u3002",
    randomCompleteDesc: "\u4F60\u7528 {moves} \u6B65\u5B8C\u6210\u4E86{difficulty}\u8C1C\u9898\u3002",
    playAgain: "\u518D\u73A9\u4E00\u6B21",
    nextLevel: "\u4E0B\u4E00\u5173",
    home: "\u4E3B\u9875",
    timesUp: "\u65F6\u95F4\u5230\uFF01",
    timesUpDesc: "\u6392\u5E8F\u65F6\u95F4\u5DF2\u7ECF\u7528\u5B8C\u3002",
    tryAgain: "\u91CD\u8BD5",
    restartLevel: "\u91CD\u5F00\u5173\u5361\uFF1F",
    restartLevelDesc: "\u5F53\u524D\u8FDB\u5EA6\u5C06\u4E22\u5931\uFF0C\u786E\u5B9A\u8981\u91CD\u5F00\u5417\uFF1F",
    restart: "\u91CD\u5F00",
    cancel: "\u53D6\u6D88",
    confirm: "\u786E\u8BA4",
    proceed: "\u7EE7\u7EED",
    done: "\u5B8C\u6210",
    close: "\u5173\u95ED",
    back: "\u8FD4\u56DE",
    save: "\u4FDD\u5B58",
    create: "\u521B\u5EFA",
    edit: "\u7F16\u8F91",
    delete: "\u5220\u9664",
    apply: "\u5E94\u7528",
    default: "\u9ED8\u8BA4",
    reset: "\u91CD\u7F6E",
    ok: "\u597D",
    loading: "\u52A0\u8F7D\u4E2D\u2026",
    unsupported: "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u6B64\u529F\u80FD\u3002",
    copied: "\u5DF2\u590D\u5236\u3002",
    notAvailable: "\u6682\u4E0D\u53EF\u7528",
    settingsTitle: "\u8BBE\u7F6E",
    sectionGameplay: "\u73A9\u6CD5\u4E0E\u89C4\u5219",
    timerTitle: "\u8BA1\u65F6\u6A21\u5F0F",
    timerDesc: "\u4E3A\u5173\u5361\u589E\u52A0\u5012\u8BA1\u65F6\uFF1B\u5173\u95ED\u540E\u53EF\u653E\u677E\u6E38\u73A9\u3002",
    hintHelperTitle: "\u63D0\u793A\u52A9\u624B",
    hintHelperDesc: "\u5728\u6E38\u620F\u4E2D\u663E\u793A\u63D0\u793A\u6309\u94AE\uFF0C\u9AD8\u4EAE\u4E0B\u4E00\u6B65\u3002",
    checkButtonTitle: "\u68C0\u67E5\u6309\u94AE",
    checkButtonDesc: "\u7528\u201C\u68C0\u67E5\u201D\u66FF\u6362\u201C\u63D0\u793A\u201D\uFF0C\u53EA\u5224\u65AD\u5F53\u524D\u5C40\u9762\u662F\u5426\u53EF\u89E3\u3002",
    superHardTitle: "\u8D85\u96BE\u6A21\u5F0F",
    superHardDesc: "\u53EA\u663E\u793A\u9876\u90E8\u6DB2\u4F53\u771F\u5B9E\u989C\u8272\uFF0C\u5176\u4F59\u683C\u663E\u793A\u767D\u8272\u3002",
    undoDecrementTitle: "\u64A4\u9500\u51CF\u5C11\u6B65\u6570",
    undoDecrementDesc: "\u64A4\u9500\u4E00\u6B65\u65F6\u540C\u65F6\u628A\u6B65\u6570\u51CF\u4E00\u3002",
    sectionAudio: "\u58F0\u97F3\u4E0E\u52A8\u753B",
    soundTitle: "\u97F3\u6548",
    soundDesc: "\u5012\u6C34\u3001\u8BD5\u7BA1\u5B8C\u6210\u4E0E\u901A\u5173\u97F3\u6548\u3002",
    instantTitle: "\u5373\u65F6\u5012\u6C34 / \u5173\u95ED\u52A8\u753B",
    instantDesc: "\u8DF3\u8FC7\u503E\u659C\u3001\u6CE2\u7EB9\u3001\u7C92\u5B50\u548C\u6240\u6709\u97F3\u6548\u3002",
    sectionLanguage: "\u8BED\u8A00",
    languageTitle: "\u8BED\u8A00",
    languageDesc: "\u9009\u62E9\u754C\u9762\u8BED\u8A00\u3002",
    chooseLanguage: "\u9009\u62E9\u8BED\u8A00",
    languageChanged: "\u8BED\u8A00\u5DF2\u5207\u6362\u3002",
    sectionBackup: "\u5907\u4EFD\u4E0E\u6062\u590D",
    exportBackup: "\u5BFC\u51FA\u5907\u4EFD\uFF08\u526A\u8D34\u677F\uFF09",
    exportBackupDesc: "\u5C06\u5168\u90E8\u6863\u6848\u7684\u8FDB\u5EA6\u590D\u5236\u4E3A JSON \u6587\u672C\u3002",
    importBackup: "\u5BFC\u5165\u5907\u4EFD\uFF08\u526A\u8D34\u677F\uFF09",
    importBackupDesc: "\u4ECE\u526A\u8D34\u677F\u8BFB\u53D6 JSON \u5E76\u8986\u76D6\u672C\u5730\u6570\u636E\u3002",
    backupExported: "\u5907\u4EFD\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F\u3002",
    backupImported: "\u5907\u4EFD\u5DF2\u5BFC\u5165\u3002",
    backupInvalid: "\u5907\u4EFD\u683C\u5F0F\u65E0\u6548\uFF0C\u672A\u505A\u4EFB\u4F55\u66F4\u6539\u3002",
    backupConfirmTitle: "\u8986\u76D6\u672C\u5730\u6570\u636E\uFF1F",
    backupConfirmDesc: "\u5BFC\u5165\u4F1A\u66FF\u6362\u6240\u6709\u6863\u6848\u3001\u8FDB\u5EA6\u548C\u8BBE\u7F6E\uFF0C\u662F\u5426\u7EE7\u7EED\uFF1F",
    clipboardUnavailable: "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u526A\u8D34\u677F\u3002",
    sectionAbout: "\u5173\u4E8E",
    aboutTitle: "\u5173\u4E8E Water Sort",
    aboutBody: "Water Sort \u662F\u4E00\u6B3E\u79BB\u7EBF\u6C34\u6392\u5E8F\u89E3\u8C1C\u6E38\u620F\uFF0C\u65E0\u5E7F\u544A\u3001\u65E0\u57CB\u70B9\u3001\u65E0\u9700\u8054\u7F51\u3002\u672C\u5FAE\u4FE1\u5C0F\u6E38\u620F\u79FB\u690D\u81EA GPL-3.0 \u6388\u6743\u7684 Flutter \u9879\u76EE\uFF0C\u539F\u4F5C\uFF1Asidhant947\u3002",
    originalProject: "\u539F\u4F5C\uFF1Asidhant947 / water-sort",
    licenseLabel: "\u8BB8\u53EF\u8BC1\uFF1AGPL-3.0",
    offlineNotice: "\u79BB\u7EBF \xB7 \u65E0\u5E7F\u544A \xB7 \u65E0\u8FFD\u8E2A",
    versionLabel: "\u7248\u672C {version}",
    resetAllProgressTitle: "\u91CD\u7F6E\u672C\u6863\u6848\u8FDB\u5EA6",
    resetAllProgressDesc: "\u6E05\u9664\u672C\u6863\u6848\u7684\u5173\u5361\u8FDB\u5EA6\u3001\u661F\u7EA7\u4E0E\u5F53\u524D\u5B58\u6863\u3002",
    resetProgressConfirmTitle: "\u518D\u6B21\u786E\u8BA4",
    resetProgressConfirmDesc: "\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF0C\u786E\u5B9A\u8981\u6E05\u7A7A\u672C\u6863\u6848\u8FDB\u5EA6\u5417\uFF1F",
    progressReset: "\u8FDB\u5EA6\u5DF2\u91CD\u7F6E\u3002",
    customizationTitle: "\u4E2A\u6027\u5316",
    themePalettes: "\u4E3B\u9898\u914D\u8272",
    liquidColors: "\u6DB2\u4F53\u989C\u8272",
    resetAll: "\u5168\u90E8\u91CD\u7F6E",
    visuals: "\u89C6\u89C9",
    frostTitle: "\u5B8C\u6210\u8BD5\u7BA1\u78E8\u7802",
    frostDesc: "\u4E3A\u5DF2\u5B8C\u6210\u7684\u8BD5\u7BA1\u52A0\u4E0A\u51B0\u971C\u6548\u679C\uFF0C\u7A81\u51FA\u4ECD\u5728\u8FDB\u884C\u7684\u8BD5\u7BA1\u3002",
    tubeThicknessTitle: "\u8BD5\u7BA1\u7C97\u7EC6",
    tubeThicknessDesc: "\u8C03\u6574\u8BD5\u7BA1\u5728\u5C4F\u5E55\u4E0A\u7684\u5BBD\u7A84\u3002",
    tubeSlim: "\u7EC6",
    tubeMedium: "\u4E2D",
    tubeWide: "\u5BBD",
    tubeAdaptive: "\u81EA\u9002\u5E94",
    customBackgroundTitle: "\u81EA\u5B9A\u4E49\u80CC\u666F",
    customBackgroundDesc: "\u4ECE\u76F8\u518C\u9009\u62E9\u6E38\u620F\u80CC\u666F\u56FE\u7247\u3002",
    chooseImage: "\u9009\u62E9\u56FE\u7247",
    removeImage: "\u79FB\u9664\u80CC\u666F",
    imageSet: "\u80CC\u666F\u5DF2\u66F4\u65B0\u3002",
    imageRemoved: "\u80CC\u666F\u5DF2\u79FB\u9664\u3002",
    imageUnavailable: "\u5F53\u524D\u5FAE\u4FE1\u7248\u672C\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u80CC\u666F\u3002",
    jsonUpper: "JSON",
    jsonTitle: "\u8272\u677F JSON",
    jsonDesc: "\u7C98\u8D34 16 \u4E2A\u5341\u516D\u8FDB\u5236\u989C\u8272\u7EC4\u6210\u7684 JSON \u6570\u7EC4\uFF0C\u6216\u5148\u590D\u5236\u5F53\u524D\u8272\u677F\u3002",
    jsonMustBe16: "JSON \u5FC5\u987B\u662F 16 \u4E2A\u5341\u516D\u8FDB\u5236\u989C\u8272\u7EC4\u6210\u7684\u6570\u7EC4\u3002",
    jsonInvalidItem: "\u6BCF\u4E2A\u989C\u8272\u90FD\u5FC5\u987B\u662F\u5341\u516D\u8FDB\u5236\u5B57\u7B26\u4E32\u3002",
    jsonInvalidSyntax: "JSON \u8BED\u6CD5\u65E0\u6548\u3002",
    jsonApplied: "\u8272\u677F\u5DF2\u5E94\u7528\u3002",
    colorsReset: "\u5DF2\u6062\u590D\u9ED8\u8BA4\u8272\u677F\u3002",
    copyJson: "\u590D\u5236 JSON",
    pasteClipboard: "\u4ECE\u526A\u8D34\u677F\u7C98\u8D34",
    customizeColor: "\u8C03\u6574\u989C\u8272",
    hexLabel: "HEX",
    iconColor: "\u56FE\u6807\u989C\u8272",
    white: "\u767D\u8272",
    black: "\u9ED1\u8272",
    hue: "\u8272\u76F8",
    saturation: "\u9971\u548C\u5EA6",
    lightness: "\u4EAE\u5EA6",
    presets: "\u9884\u8BBE\u989C\u8272",
    invalidHex: "\u8BF7\u8F93\u5165 6 \u4F4D\u5341\u516D\u8FDB\u5236\u989C\u8272\u3002",
    colorApplied: "\u989C\u8272\u5DF2\u66F4\u65B0\u3002",
    themeMidnight: "\u5348\u591C",
    themeCyberpunk: "\u8D5B\u535A\u670B\u514B",
    themeForest: "\u68EE\u6797",
    themeSpace: "\u592A\u7A7A",
    themeRetro: "\u590D\u53E4",
    themeSunset: "\u65E5\u843D",
    themeNeon: "\u9713\u8679",
    themeOcean: "\u6D77\u6D0B",
    themeVolcano: "\u706B\u5C71",
    themeAurora: "\u6781\u5149",
    themeLavender: "\u85B0\u8863\u8349",
    themeDesert: "\u6C99\u6F20",
    themeGlitch: "\u6545\u969C",
    themeSakura: "\u6A31\u82B1",
    themeMonochrome: "\u5355\u8272",
    themeAquamarine: "\u6D77\u84DD",
    themeSolar: "\u65E5\u5149",
    howToPlayTitle: "\u73A9\u6CD5\u8BF4\u660E",
    stepLabel: "\u7B2C {step} \u6B65",
    step1Title: "\u9009\u62E9\u8BD5\u7BA1",
    step1Desc: "\u70B9\u51FB\u4EFB\u610F\u8BD5\u7BA1\u9009\u4E2D\uFF0C\u5B83\u4F1A\u6D6E\u8D77\u5E76\u53D1\u5149\u3002",
    step2Title: "\u5012\u5165\u540C\u8272\u6DB2\u4F53",
    step2Desc: "\u70B9\u51FB\u76EE\u6807\u8BD5\u7BA1\u5012\u6C34\u3002\u53EA\u80FD\u5012\u5165\u76F8\u540C\u989C\u8272\u6216\u7A7A\u8BD5\u7BA1\u3002",
    step3Title: "\u6574\u7406\u6240\u6709\u989C\u8272",
    step3Desc: "\u8BA9\u6BCF\u652F\u8BD5\u7BA1\u53EA\u542B\u4E00\u79CD\u989C\u8272\uFF0C\u5373\u53EF\u901A\u5173\u3002",
    step4Title: "\u8272\u89C9\u53CB\u597D",
    step4Desc: "\u6BCF\u4E2A\u8272\u5757\u90FD\u6709\u72EC\u7279\u7B26\u53F7\uFF0C\u5E2E\u52A9\u533A\u5206\u989C\u8272\u3002",
    gotIt: "\u77E5\u9053\u4E86",
    selectProfileTitle: "\u9009\u62E9\u6863\u6848",
    createProfile: "\u521B\u5EFA\u6863\u6848",
    editProfile: "\u7F16\u8F91\u6863\u6848",
    profileName: "\u6635\u79F0",
    profileNameHint: "\u8F93\u5165\u6635\u79F0",
    avatarEmoji: "\u9009\u62E9\u5934\u50CF\u8868\u60C5",
    createNewProfile: "+ \u65B0\u5EFA\u6863\u6848",
    saveChanges: "\u4FDD\u5B58\u4FEE\u6539",
    deleteProfileTitle: "\u5220\u9664\u6863\u6848\uFF1F",
    deleteProfileDesc: "\u8BE5\u6863\u6848\u7684\u8FDB\u5EA6\u3001\u661F\u7EA7\u3001\u8BBE\u7F6E\u548C\u5B58\u6863\u90FD\u4F1A\u88AB\u5220\u9664\uFF0C\u65E0\u6CD5\u6062\u590D\u3002",
    cannotDeleteLast: "\u81F3\u5C11\u9700\u8981\u4FDD\u7559\u4E00\u4E2A\u6863\u6848\u3002",
    profileCreated: "\u6863\u6848\u5DF2\u521B\u5EFA\u3002",
    profileDeleted: "\u6863\u6848\u5DF2\u5220\u9664\u3002",
    profileUpdated: "\u6863\u6848\u5DF2\u66F4\u65B0\u3002",
    profileActive: "\u5F53\u524D\u6863\u6848",
    localeZh: "\u4E2D\u6587",
    localeEn: "English",
    localeDe: "Deutsch",
    levelLocked: "\u5C1A\u672A\u89E3\u9501",
    completed: "\u5DF2\u5B8C\u6210",
    current: "\u5F53\u524D",
    starsLabel: "{stars} \u661F",
    confirmRestart: "\u786E\u8BA4\u91CD\u5F00"
  };
  var en = {
    appTitle: "Water Sort",
    homeSubtitle: "A COZY COLOR SORTING GAME",
    levelPill: "Level {level}",
    startGame: "Start Game",
    continueGame: "Continue",
    gameModes: "Game Modes",
    customization: "Customization",
    howToPlay: "How to Play",
    settings: "Settings",
    gameModesTitle: "GAME MODES",
    selectLevel: "Select Level",
    randomPuzzle: "Random Puzzle",
    challengeMode: "Same Puzzle",
    challengeDesc: "Share a room code and play the exact same board. No online matchmaking.",
    levelsTitle: "Levels",
    levelTitle: "LEVEL {level}",
    randomTitle: "RANDOM",
    randomDifficultyTitle: "CHOOSE DIFFICULTY",
    randomSubtitle: "Pick a difficulty to start a fresh random puzzle.",
    diffEasy: "EASY",
    diffMedium: "MEDIUM",
    diffHard: "HARD",
    diffExpert: "EXPERT",
    diffExtreme: "EXTREME",
    colorCapacity: "{colors} colors \xB7 capacity {capacity}",
    challengeTitle: "SAME PUZZLE",
    challengeIntro: "Create a room code or enter a friend\u2019s code. The same code always generates the same board.",
    createRoom: "CREATE ROOM",
    joinRoom: "JOIN ROOM",
    roomCode: "ROOM CODE",
    roomCodeCopied: "Room code copied to clipboard.",
    invalidRoomCode: "Invalid room code. Please check and try again.",
    playThisPuzzle: "PLAY THIS PUZZLE",
    joinPuzzle: "JOIN PUZZLE",
    enterCodeHint: "ENTER CODE (E.G. {code})",
    refresh: "Refresh",
    copy: "Copy",
    paste: "Paste",
    samePuzzleNote: "This is not real-time multiplayer; only the random seed is shared.",
    roomCodeHint: "Room code format: difficultyIndex-seed",
    undo: "UNDO",
    moves: "MOVES",
    hint: "HINT",
    check: "CHECK",
    solving: "SOLVING",
    noSolutionPossible: "No solution possible from the current state. Try undoing some moves!",
    levelSolvable: "The current state is solvable",
    levelNotSolvable: "The current state is not solvable",
    levelComplete: "LEVEL COMPLETE!",
    levelCompleteDesc: "You sorted Level {level} in {moves} moves.",
    randomCompleteDesc: "You sorted this {difficulty} puzzle in {moves} moves.",
    playAgain: "Play Again",
    nextLevel: "Next Level",
    home: "Home",
    timesUp: "TIME'S UP!",
    timesUpDesc: "You ran out of time to sort the water colors.",
    tryAgain: "Try Again",
    restartLevel: "RESTART LEVEL?",
    restartLevelDesc: "Are you sure you want to restart? Your current progress will be lost.",
    restart: "Restart",
    cancel: "Cancel",
    confirm: "Confirm",
    proceed: "Continue",
    done: "Done",
    close: "Close",
    back: "Back",
    save: "Save",
    create: "Create",
    edit: "Edit",
    delete: "Delete",
    apply: "Apply",
    default: "Default",
    reset: "Reset",
    ok: "OK",
    loading: "Loading\u2026",
    unsupported: "This feature is not supported in the current environment.",
    copied: "Copied.",
    notAvailable: "Not available",
    settingsTitle: "SETTINGS",
    sectionGameplay: "GAMEPLAY & RULES",
    timerTitle: "GAMEPLAY TIMER",
    timerDesc: "Add a countdown to levels, or keep it off to play relaxed.",
    hintHelperTitle: "HINT HELPER",
    hintHelperDesc: "Show a hint button that highlights the next optimal move.",
    checkButtonTitle: "CHECK BUTTON",
    checkButtonDesc: "Replace the hint button with a check button that only reports solvability.",
    superHardTitle: "SUPER HARD DIFFICULTY",
    superHardDesc: "Only reveal the top liquid colour; hidden segments below are pure white.",
    undoDecrementTitle: "DECREMENT MOVES ON UNDO",
    undoDecrementDesc: "Decrease the move counter when undoing a move.",
    sectionAudio: "AUDIO & ANIMATIONS",
    soundTitle: "SOUND EFFECTS",
    soundDesc: "Pouring, tube completion and victory sounds.",
    instantTitle: "INSTANT POUR / NO ANIMATIONS",
    instantDesc: "Skip pouring physics, ripples, particles and all sound effects.",
    sectionLanguage: "LANGUAGE",
    languageTitle: "LANGUAGE",
    languageDesc: "Choose the interface language.",
    chooseLanguage: "CHOOSE LANGUAGE",
    languageChanged: "Language changed.",
    sectionBackup: "BACKUP & RESTORE",
    exportBackup: "EXPORT BACKUP (CLIPBOARD)",
    exportBackupDesc: "Copy all profiles and progress as JSON text.",
    importBackup: "IMPORT BACKUP (CLIPBOARD)",
    importBackupDesc: "Read JSON from the clipboard and overwrite local data.",
    backupExported: "Backup copied to the clipboard.",
    backupImported: "Backup imported.",
    backupInvalid: "Invalid backup. Nothing was changed.",
    backupConfirmTitle: "OVERWRITE LOCAL DATA?",
    backupConfirmDesc: "Importing replaces every profile, progress entry and setting. Continue?",
    clipboardUnavailable: "Clipboard is not available in this environment.",
    sectionAbout: "ABOUT",
    aboutTitle: "ABOUT WATER SORT",
    aboutBody: "Water Sort is an offline colour-sorting puzzle game with no ads, tracking or network requirement. This WeChat mini-game is ported from the GPL-3.0 Flutter project by sidhant947.",
    originalProject: "Original: sidhant947 / water-sort",
    licenseLabel: "License: GPL-3.0",
    offlineNotice: "OFFLINE \xB7 NO ADS \xB7 NO TRACKING",
    versionLabel: "Version {version}",
    resetAllProgressTitle: "RESET THIS PROFILE",
    resetAllProgressDesc: "Clear this profile\u2019s level progress, stars and saved game.",
    resetProgressConfirmTitle: "ARE YOU SURE?",
    resetProgressConfirmDesc: "This cannot be undone. Reset all progress for this profile?",
    progressReset: "Progress reset.",
    customizationTitle: "CUSTOMIZATION",
    themePalettes: "THEME PALETTES",
    liquidColors: "LIQUID COLOURS",
    resetAll: "RESET ALL",
    visuals: "VISUALS",
    frostTitle: "FROST SOLVED TUBES",
    frostDesc: "Apply an icy frosting effect to completed tubes.",
    tubeThicknessTitle: "TUBE THICKNESS",
    tubeThicknessDesc: "Choose how wide or thin tubes appear.",
    tubeSlim: "SLIM",
    tubeMedium: "MEDIUM",
    tubeWide: "WIDE",
    tubeAdaptive: "ADAPTIVE",
    customBackgroundTitle: "CUSTOM BACKGROUND",
    customBackgroundDesc: "Pick a background image from your album.",
    chooseImage: "CHOOSE IMAGE",
    removeImage: "REMOVE",
    imageSet: "Background updated.",
    imageRemoved: "Background removed.",
    imageUnavailable: "Custom backgrounds are not supported by this WeChat version.",
    jsonUpper: "JSON",
    jsonTitle: "THEME JSON",
    jsonDesc: "Paste a JSON array of 16 hex colours, or copy the current palette first.",
    jsonMustBe16: "JSON must be an array of 16 hex colours.",
    jsonInvalidItem: "Every colour item must be a hex string.",
    jsonInvalidSyntax: "Invalid JSON syntax.",
    jsonApplied: "Palette applied.",
    colorsReset: "Default palette restored.",
    copyJson: "COPY JSON",
    pasteClipboard: "PASTE FROM CLIPBOARD",
    customizeColor: "CUSTOMIZE COLOUR",
    hexLabel: "HEX",
    iconColor: "ICON COLOUR",
    white: "WHITE",
    black: "BLACK",
    hue: "Hue",
    saturation: "Saturation",
    lightness: "Lightness",
    presets: "COLOUR PRESETS",
    invalidHex: "Enter a 6-digit hex colour.",
    colorApplied: "Colour updated.",
    themeMidnight: "MIDNIGHT",
    themeCyberpunk: "CYBERPUNK",
    themeForest: "FOREST",
    themeSpace: "SPACE",
    themeRetro: "RETRO",
    themeSunset: "SUNSET",
    themeNeon: "NEON",
    themeOcean: "OCEAN",
    themeVolcano: "VOLCANO",
    themeAurora: "AURORA",
    themeLavender: "LAVENDER",
    themeDesert: "DESERT",
    themeGlitch: "GLITCH",
    themeSakura: "SAKURA",
    themeMonochrome: "MONOCHROME",
    themeAquamarine: "AQUAMARINE",
    themeSolar: "SOLAR",
    howToPlayTitle: "HOW TO PLAY",
    stepLabel: "STEP {step}",
    step1Title: "Select a Tube",
    step1Desc: "Tap any tube to select it. It floats up and glows.",
    step2Title: "Pour into Matching Colour",
    step2Desc: "Tap a target tube. Water can only be poured onto the same colour or into an empty tube.",
    step3Title: "Sort All Colours",
    step3Desc: "Make every tube contain only one colour to complete the level.",
    step4Title: "Colour-Blind Friendly",
    step4Desc: "Each liquid cell has a distinct symbol so colours are easy to tell apart.",
    gotIt: "Got It!",
    selectProfileTitle: "SELECT PROFILE",
    createProfile: "CREATE PROFILE",
    editProfile: "EDIT PROFILE",
    profileName: "Name",
    profileNameHint: "Enter profile name",
    avatarEmoji: "SELECT AVATAR EMOJI",
    createNewProfile: "+ CREATE NEW PROFILE",
    saveChanges: "SAVE CHANGES",
    deleteProfileTitle: "DELETE PROFILE?",
    deleteProfileDesc: "This profile\u2019s progress, stars, settings and saved game will be deleted.",
    cannotDeleteLast: "At least one profile must remain.",
    profileCreated: "Profile created.",
    profileDeleted: "Profile deleted.",
    profileUpdated: "Profile updated.",
    profileActive: "Active profile",
    localeZh: "\u4E2D\u6587",
    localeEn: "English",
    localeDe: "Deutsch",
    levelLocked: "Locked",
    completed: "Completed",
    current: "Current",
    starsLabel: "{stars} stars",
    confirmRestart: "Confirm restart"
  };
  var de = {
    appTitle: "Water Sort",
    homeSubtitle: "EIN GEM\xDCTLICHES FARBSORTIER-SPIEL",
    levelPill: "Level {level}",
    startGame: "Spiel starten",
    continueGame: "Fortsetzen",
    gameModes: "Spielmodi",
    customization: "Anpassung",
    howToPlay: "Spielanleitung",
    settings: "Einstellungen",
    gameModesTitle: "SPIELMODI",
    selectLevel: "Level ausw\xE4hlen",
    randomPuzzle: "Zuf\xE4lliges R\xE4tsel",
    challengeMode: "Gleiches R\xE4tsel",
    challengeDesc: "Teile einen Raum-Code und spielt dasselbe Brett. Ohne Online-Matchmaking.",
    levelsTitle: "Level",
    levelTitle: "LEVEL {level}",
    randomTitle: "ZUFALL",
    randomDifficultyTitle: "SCHWIERIGKEITSGRAD W\xC4HLEN",
    randomSubtitle: "W\xE4hle einen Schwierigkeitsgrad f\xFCr ein neues Zufallsr\xE4tsel.",
    diffEasy: "EINFACH",
    diffMedium: "MITTEL",
    diffHard: "SCHWER",
    diffExpert: "EXPERTE",
    diffExtreme: "EXTREM",
    colorCapacity: "{colors} Farben \xB7 Kapazit\xE4t {capacity}",
    challengeTitle: "GLEICHES R\xC4TSEL",
    challengeIntro: "Erstelle einen Raum-Code oder gib den Code eines Freundes ein. Gleicher Code, gleiches Brett.",
    createRoom: "RAUM ERSTELLEN",
    joinRoom: "RAUM BEITRETEN",
    roomCode: "RAUM-CODE",
    roomCodeCopied: "Raum-Code in die Zwischenablage kopiert.",
    invalidRoomCode: "Ung\xFCltiger Raum-Code. Bitte pr\xFCfen und erneut versuchen.",
    playThisPuzzle: "DIESES R\xC4TSEL SPIELEN",
    joinPuzzle: "R\xC4TSEL BEITRETEN",
    enterCodeHint: "CODE EINGEBEN (Z. B. {code})",
    refresh: "Neu",
    copy: "Kopieren",
    paste: "Einf\xFCgen",
    samePuzzleNote: "Kein Echtzeit-Multiplayer; nur der Zufalls-Seed wird geteilt.",
    roomCodeHint: "Format: Schwierigkeitsindex-Seed",
    undo: "R\xDCCKG\xC4NGIG",
    moves: "Z\xDCGE",
    hint: "HINWEIS",
    check: "PR\xDCFEN",
    solving: "SUCHE",
    noSolutionPossible: "Aus diesem Zustand ist keine L\xF6sung m\xF6glich. Versuche, Z\xFCge r\xFCckg\xE4ngig zu machen!",
    levelSolvable: "Der aktuelle Zustand ist l\xF6sbar",
    levelNotSolvable: "Der aktuelle Zustand ist nicht l\xF6sbar",
    levelComplete: "LEVEL ABGESCHLOSSEN!",
    levelCompleteDesc: "Du hast Level {level} in {moves} Z\xFCgen gel\xF6st.",
    randomCompleteDesc: "Du hast dieses {difficulty}-R\xE4tsel in {moves} Z\xFCgen gel\xF6st.",
    playAgain: "Nochmals spielen",
    nextLevel: "N\xE4chstes Level",
    home: "Hauptmen\xFC",
    timesUp: "DIE ZEIT IST UM!",
    timesUpDesc: "Dir ist die Zeit zum Sortieren der Wasserfarben ausgegangen.",
    tryAgain: "Erneut versuchen",
    restartLevel: "LEVEL NEU STARTEN?",
    restartLevelDesc: "Bist du sicher? Dein aktueller Fortschritt geht verloren.",
    restart: "Neustart",
    cancel: "Abbrechen",
    confirm: "Best\xE4tigen",
    proceed: "Weiter",
    done: "Fertig",
    close: "Schlie\xDFen",
    back: "Zur\xFCck",
    save: "Speichern",
    create: "Erstellen",
    edit: "Bearbeiten",
    delete: "L\xF6schen",
    apply: "Anwenden",
    default: "Standard",
    reset: "Zur\xFCcksetzen",
    ok: "OK",
    loading: "L\xE4dt\u2026",
    unsupported: "Diese Funktion wird hier nicht unterst\xFCtzt.",
    copied: "Kopiert.",
    notAvailable: "Nicht verf\xFCgbar",
    settingsTitle: "EINSTELLUNGEN",
    sectionGameplay: "SPIELEINSTELLUNGEN",
    timerTitle: "GAMEPLAY-TIMER",
    timerDesc: "F\xFCge Levels einen Countdown hinzu oder spiele entspannt ohne Zeit.",
    hintHelperTitle: "HINWEIS-HELFER",
    hintHelperDesc: "Zeigt eine Hinweis-Schaltfl\xE4che f\xFCr den n\xE4chsten optimalen Zug.",
    checkButtonTitle: "PR\xDCFEN-SCHALTFL\xC4CHE",
    checkButtonDesc: "Ersetzt den Hinweis durch eine Pr\xFCfung, ob der Zustand l\xF6sbar ist.",
    superHardTitle: "SUPER-SCHWERER MODUS",
    superHardDesc: "Nur die oberste Farbe ist sichtbar; darunterliegende Segmente sind wei\xDF.",
    undoDecrementTitle: "Z\xDCGE BEI R\xDCCKG\xC4NGIG VERRINGERN",
    undoDecrementDesc: "Verringert den Zugz\xE4hler beim R\xFCckg\xE4ngigmachen.",
    sectionAudio: "AUDIO & ANIMATIONEN",
    soundTitle: "SOUNDEFFEKTE",
    soundDesc: "Gie\xDFen, fertige R\xF6hrchen und Siegesfanfare.",
    instantTitle: "SOFORT GIE\u1E9EEN / KEINE ANIMATION",
    instantDesc: "\xDCberspringt Gie\xDFanimation, Wellen, Partikel und alle Soundeffekte.",
    sectionLanguage: "SPRACHE",
    languageTitle: "SPRACHE",
    languageDesc: "W\xE4hle die Sprache der Oberfl\xE4che.",
    chooseLanguage: "SPRACHE W\xC4HLEN",
    languageChanged: "Sprache ge\xE4ndert.",
    sectionBackup: "SICHERUNG & WIEDERHERSTELLUNG",
    exportBackup: "BACKUP EXPORTIEREN (ZWISCHENABLAGE)",
    exportBackupDesc: "Kopiert alle Profile und Fortschritte als JSON-Text.",
    importBackup: "BACKUP IMPORTIEREN (ZWISCHENABLAGE)",
    importBackupDesc: "Liest JSON aus der Zwischenablage und \xFCberschreibt lokale Daten.",
    backupExported: "Backup in die Zwischenablage kopiert.",
    backupImported: "Backup importiert.",
    backupInvalid: "Ung\xFCltiges Backup. Es wurde nichts ge\xE4ndert.",
    backupConfirmTitle: "LOKALE DATEN \xDCBERSCHREIBEN?",
    backupConfirmDesc: "Der Import ersetzt alle Profile, Fortschritte und Einstellungen. Fortfahren?",
    clipboardUnavailable: "Die Zwischenablage ist hier nicht verf\xFCgbar.",
    sectionAbout: "INFO",
    aboutTitle: "\xDCBER WATER SORT",
    aboutBody: "Water Sort ist ein Offline-Farbsortier-Puzzle ohne Werbung, Tracking oder Netzwerkpflicht. Diese WeChat-Mini-Game-Portierung basiert auf dem GPL-3.0-Flutter-Projekt von sidhant947.",
    originalProject: "Original: sidhant947 / water-sort",
    licenseLabel: "Lizenz: GPL-3.0",
    offlineNotice: "OFFLINE \xB7 KEINE WERBUNG \xB7 KEIN TRACKING",
    versionLabel: "Version {version}",
    resetAllProgressTitle: "DIESES PROFIL ZUR\xDCCKSETZEN",
    resetAllProgressDesc: "L\xF6scht Level-Fortschritt, Sterne und gespeichertes Spiel dieses Profils.",
    resetProgressConfirmTitle: "WIRKLICH?",
    resetProgressConfirmDesc: "Dies kann nicht r\xFCckg\xE4ngig gemacht werden. Fortschritt zur\xFCcksetzen?",
    progressReset: "Fortschritt zur\xFCckgesetzt.",
    customizationTitle: "ANPASSUNG",
    themePalettes: "THEMEN-PALETTEN",
    liquidColors: "FL\xDCSSIGKEITSFARBEN",
    resetAll: "ALLES ZUR\xDCCKSETZEN",
    visuals: "OPTIK",
    frostTitle: "GEL\xD6STE R\xD6HRCHEN GEFRIEREN",
    frostDesc: "Mattglas-Effekt f\xFCr fertige R\xF6hrchen.",
    tubeThicknessTitle: "R\xD6HRCHEN-DICKE",
    tubeThicknessDesc: "W\xE4hle, wie breit die R\xF6hrchen erscheinen.",
    tubeSlim: "SCHMAL",
    tubeMedium: "MITTEL",
    tubeWide: "BREIT",
    tubeAdaptive: "ADAPTIV",
    customBackgroundTitle: "EIGENER HINTERGRUND",
    customBackgroundDesc: "W\xE4hle ein Hintergrundbild aus der Galerie.",
    chooseImage: "BILD W\xC4HLEN",
    removeImage: "ENTFERNEN",
    imageSet: "Hintergrund aktualisiert.",
    imageRemoved: "Hintergrund entfernt.",
    imageUnavailable: "Eigene Hintergr\xFCnde werden von dieser WeChat-Version nicht unterst\xFCtzt.",
    jsonUpper: "JSON",
    jsonTitle: "THEMEN-JSON",
    jsonDesc: "F\xFCge ein JSON-Array aus 16 Hex-Farben ein oder kopiere die aktuelle Palette.",
    jsonMustBe16: "JSON muss ein Array aus 16 Hex-Farben sein.",
    jsonInvalidItem: "Jede Farbe muss ein Hex-String sein.",
    jsonInvalidSyntax: "Ung\xFCltige JSON-Syntax.",
    jsonApplied: "Palette angewendet.",
    colorsReset: "Standardpalette wiederhergestellt.",
    copyJson: "JSON KOPIEREN",
    pasteClipboard: "AUS ZWISCHENABLAGE EINF\xDCGEN",
    customizeColor: "FARBE ANPASSEN",
    hexLabel: "HEX",
    iconColor: "SYMBOLFARBE",
    white: "WEISS",
    black: "SCHWARZ",
    hue: "Farbton",
    saturation: "S\xE4ttigung",
    lightness: "Helligkeit",
    presets: "FARBVOREINSTELLUNGEN",
    invalidHex: "Bitte eine 6-stellige Hex-Farbe eingeben.",
    colorApplied: "Farbe aktualisiert.",
    themeMidnight: "MITTERNACHT",
    themeCyberpunk: "CYBERPUNK",
    themeForest: "WALD",
    themeSpace: "WELTRAUM",
    themeRetro: "RETRO",
    themeSunset: "SONNENUNTERGANG",
    themeNeon: "NEON",
    themeOcean: "OZEAN",
    themeVolcano: "VULKAN",
    themeAurora: "AURORA",
    themeLavender: "LAVENDEL",
    themeDesert: "W\xDCSTE",
    themeGlitch: "GLITCH",
    themeSakura: "SAKURA",
    themeMonochrome: "MONOCHROM",
    themeAquamarine: "AQUAMARIN",
    themeSolar: "SOLAR",
    howToPlayTitle: "SPIELANLEITUNG",
    stepLabel: "SCHRITT {step}",
    step1Title: "R\xF6hrchen w\xE4hlen",
    step1Desc: "Tippe ein R\xF6hrchen an. Es schwebt hoch und leuchtet.",
    step2Title: "In gleiche Farbe gie\xDFen",
    step2Desc: "Tippe auf ein Ziel. Wasser passt nur auf gleiche Farbe oder in ein leeres R\xF6hrchen.",
    step3Title: "Alle Farben sortieren",
    step3Desc: "Jedes R\xF6hrchen darf am Ende nur eine Farbe enthalten.",
    step4Title: "Farbenblind-freundlich",
    step4Desc: "Jede Fl\xFCssigkeitszelle hat ein eigenes Symbol zur besseren Unterscheidung.",
    gotIt: "Verstanden!",
    selectProfileTitle: "PROFIL AUSW\xC4HLEN",
    createProfile: "PROFIL ERSTELLEN",
    editProfile: "PROFIL BEARBEITEN",
    profileName: "Name",
    profileNameHint: "Profilnamen eingeben",
    avatarEmoji: "AVATAR-EMOJI W\xC4HLEN",
    createNewProfile: "+ NEUES PROFIL",
    saveChanges: "\xC4NDERUNGEN SPEICHERN",
    deleteProfileTitle: "PROFIL L\xD6SCHEN?",
    deleteProfileDesc: "Fortschritt, Sterne, Einstellungen und Spielstand dieses Profils werden gel\xF6scht.",
    cannotDeleteLast: "Mindestens ein Profil muss bleiben.",
    profileCreated: "Profil erstellt.",
    profileDeleted: "Profil gel\xF6scht.",
    profileUpdated: "Profil aktualisiert.",
    profileActive: "Aktives Profil",
    localeZh: "\u4E2D\u6587",
    localeEn: "English",
    localeDe: "Deutsch",
    levelLocked: "Gesperrt",
    completed: "Abgeschlossen",
    current: "Aktuell",
    starsLabel: "{stars} Sterne",
    confirmRestart: "Neustart best\xE4tigen"
  };
  var DICTS = { zh, en, de };
  function translate(locale, key, params) {
    var _a2, _b2;
    const template = (_b2 = (_a2 = DICTS[locale][key]) != null ? _a2 : DICTS.zh[key]) != null ? _b2 : key;
    if (!params) return template;
    return template.replace(
      /\{(\w+)\}/g,
      (match, name) => Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match
    );
  }

  // src/platform/platform.ts
  var AudioManager = class {
    constructor() {
      this.pools = /* @__PURE__ */ new Map();
      this.enabled = true;
      this.available = typeof wx !== "undefined" && typeof wx.createInnerAudioContext === "function";
    }
    setEnabled(enabled) {
      this.enabled = enabled;
      if (!enabled) this.stopAll();
    }
    play(name) {
      if (!this.enabled || !this.available) return;
      const pool = this.ensurePool(name);
      if (!pool || pool.contexts.length === 0) return;
      const context = pool.contexts[pool.next % pool.contexts.length];
      pool.next = (pool.next + 1) % pool.contexts.length;
      try {
        context.stop();
        context.play();
      } catch (e) {
      }
    }
    stopAll() {
      for (const pool of this.pools.values()) {
        for (const context of pool.contexts) {
          try {
            context.stop();
          } catch (e) {
          }
        }
      }
    }
    dispose() {
      this.stopAll();
      for (const pool of this.pools.values()) {
        for (const context of pool.contexts) {
          try {
            context.destroy();
          } catch (e) {
          }
        }
      }
      this.pools.clear();
    }
    ensurePool(name) {
      const existing = this.pools.get(name);
      if (existing) return existing;
      const file = name === "pour" ? "pouring.mp3" : name === "tubeComplete" ? "tube_complete.mp3" : "level_complete.mp3";
      const count = name === "levelComplete" ? 1 : 2;
      const contexts = [];
      for (let i = 0; i < count; i++) {
        try {
          const context = wx.createInnerAudioContext();
          context.autoplay = false;
          context.loop = false;
          context.obeyMuteSwitch = true;
          context.volume = name === "levelComplete" ? 0.9 : 0.7;
          context.src = `assets/audio/${file}`;
          contexts.push(context);
        } catch (e) {
        }
      }
      const pool = { contexts, next: 0 };
      this.pools.set(name, pool);
      return pool;
    }
  };
  var WechatPlatform = class {
    constructor() {
      this.isWechat = typeof wx !== "undefined";
      this.fontFamily = null;
      this.keyboardHeight = 0;
      this.keyboardHandlers = null;
      this.keyboardListenersBound = false;
      this.resizeCallback = null;
      if (!this.isWechat) {
        throw new Error("WechatPlatform requires the WeChat mini-game runtime");
      }
      const canvas = wx.createCanvas();
      const ctx = canvas.getContext("2d");
      this.canvas = canvas;
      this.ctx = ctx;
      this.audio = new AudioManager();
      this.metrics = this.readMetrics();
      this.applyCanvasSize();
    }
    readMetrics() {
      let info = {};
      try {
        info = typeof wx.getWindowInfo === "function" ? wx.getWindowInfo() : wx.getSystemInfoSync();
      } catch (e) {
        info = {};
      }
      const width = Math.max(1, Number(info.windowWidth) || 375);
      const height = Math.max(1, Number(info.windowHeight) || 667);
      const dpr = Math.max(1, Number(info.pixelRatio) || 2);
      const safe = info.safeArea;
      let safeTop = safe && Number.isFinite(safe.top) ? Math.max(0, Number(safe.top)) : 0;
      try {
        if (typeof wx.getMenuButtonBoundingClientRect === "function") {
          const menu = wx.getMenuButtonBoundingClientRect();
          if (menu && Number.isFinite(menu.bottom) && menu.bottom > 0 && menu.bottom < height * 0.3) {
            safeTop = Math.max(safeTop, Math.ceil(Number(menu.bottom)));
          }
        }
      } catch (e) {
      }
      const safeBottom = safe && Number.isFinite(safe.bottom) ? Math.max(0, height - Number(safe.bottom)) : 0;
      return { width, height, dpr, safeTop, safeBottom };
    }
    applyCanvasSize() {
      const { width, height, dpr } = this.metrics;
      this.canvas.width = Math.floor(width * dpr);
      this.canvas.height = Math.floor(height * dpr);
      const ctx = this.ctx;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
    }
    bindTouch(handlers) {
      const read = (event) => {
        var _a2, _b2, _c2;
        const touch = (_c2 = (_a2 = event == null ? void 0 : event.touches) == null ? void 0 : _a2[0]) != null ? _c2 : (_b2 = event == null ? void 0 : event.changedTouches) == null ? void 0 : _b2[0];
        if (!touch) return null;
        return { x: Number(touch.clientX) || 0, y: Number(touch.clientY) || 0 };
      };
      wx.onTouchStart((event) => {
        const point = read(event);
        if (point) handlers.start(point.x, point.y);
      });
      wx.onTouchMove((event) => {
        const point = read(event);
        if (point) handlers.move(point.x, point.y);
      });
      wx.onTouchEnd((event) => {
        const point = read(event);
        if (point) handlers.end(point.x, point.y);
      });
      wx.onTouchCancel((event) => {
        const point = read(event);
        if (point) handlers.end(point.x, point.y);
      });
    }
    onShow(callback) {
      wx.onShow(() => callback());
    }
    onHide(callback) {
      wx.onHide(() => callback());
    }
    onResize(callback) {
      this.resizeCallback = callback;
      wx.onWindowResize(() => {
        var _a2;
        this.metrics = this.readMetrics();
        this.applyCanvasSize();
        (_a2 = this.resizeCallback) == null ? void 0 : _a2.call(this);
      });
    }
    getStorage() {
      return {
        get: (key) => {
          try {
            const value = wx.getStorageSync(key);
            if (value === void 0 || value === null || value === "") return null;
            return typeof value === "string" ? value : JSON.stringify(value);
          } catch (e) {
            return null;
          }
        },
        set: (key, value) => {
          try {
            wx.setStorageSync(key, value);
          } catch (e) {
          }
        },
        remove: (key) => {
          try {
            wx.removeStorageSync(key);
          } catch (e) {
          }
        }
      };
    }
    loadDisplayFont() {
      try {
        if (typeof wx.loadFont !== "function") return null;
        const path = "assets/fonts/BebasNeue-Regular.wxtf2";
        if (typeof wx.getFileSystemManager !== "function") return null;
        const fs = wx.getFileSystemManager();
        if (typeof fs.accessSync !== "function") return null;
        try {
          fs.accessSync(path);
        } catch (e) {
          return null;
        }
        const family = wx.loadFont(path);
        if (typeof family === "string" && family.length > 0) {
          this.fontFamily = family;
          return family;
        }
      } catch (e) {
      }
      return null;
    }
    showKeyboard(options, handlers) {
      var _a2, _b2, _c2;
      this.bindKeyboardListeners();
      this.keyboardHandlers = handlers;
      try {
        wx.showKeyboard({
          defaultValue: (_a2 = options.defaultValue) != null ? _a2 : "",
          maxLength: (_b2 = options.maxLength) != null ? _b2 : 160,
          multiple: (_c2 = options.multiple) != null ? _c2 : false,
          confirmHold: false,
          confirmType: "done",
          fail: () => {
            this.keyboardHandlers = null;
          }
        });
      } catch (e) {
        this.keyboardHandlers = null;
      }
    }
    hideKeyboard() {
      try {
        if (typeof wx.hideKeyboard === "function") wx.hideKeyboard({});
      } catch (e) {
      }
      this.keyboardHandlers = null;
      this.keyboardHeight = 0;
    }
    bindKeyboardListeners() {
      if (this.keyboardListenersBound) return;
      this.keyboardListenersBound = true;
      wx.onKeyboardInput((event) => {
        var _a2, _b2;
        (_b2 = this.keyboardHandlers) == null ? void 0 : _b2.input(String((_a2 = event == null ? void 0 : event.value) != null ? _a2 : ""));
      });
      wx.onKeyboardConfirm((event) => {
        var _a2, _b2, _c2;
        (_c2 = (_a2 = this.keyboardHandlers) == null ? void 0 : _a2.confirm) == null ? void 0 : _c2.call(_a2, String((_b2 = event == null ? void 0 : event.value) != null ? _b2 : ""));
      });
      wx.onKeyboardComplete(() => {
        var _a2, _b2;
        (_b2 = (_a2 = this.keyboardHandlers) == null ? void 0 : _a2.complete) == null ? void 0 : _b2.call(_a2);
        this.keyboardHandlers = null;
        this.keyboardHeight = 0;
      });
      if (typeof wx.onKeyboardHeightChange === "function") {
        wx.onKeyboardHeightChange((event) => {
          this.keyboardHeight = Math.max(0, Number(event == null ? void 0 : event.height) || 0);
        });
      }
    }
    async getClipboardText() {
      return new Promise((resolve) => {
        try {
          wx.getClipboardData({
            success: (res) => resolve(typeof (res == null ? void 0 : res.data) === "string" ? res.data : null),
            fail: () => resolve(null)
          });
        } catch (e) {
          resolve(null);
        }
      });
    }
    async setClipboardText(text) {
      return new Promise((resolve) => {
        try {
          wx.setClipboardData({
            data: text,
            success: () => resolve(true),
            fail: () => resolve(false)
          });
        } catch (e) {
          resolve(false);
        }
      });
    }
    vibrate(kind = "light") {
      try {
        if (typeof wx.vibrateShort === "function") {
          wx.vibrateShort({ type: kind, fail: () => {
          } });
        }
      } catch (e) {
      }
    }
    supportsCustomBackground() {
      var _a2;
      try {
        const hasPicker = typeof wx.chooseImage === "function" || typeof wx.chooseMedia === "function";
        return typeof wx !== "undefined" && hasPicker && typeof wx.createImage === "function" && typeof wx.getFileSystemManager === "function" && !!((_a2 = wx.env) == null ? void 0 : _a2.USER_DATA_PATH);
      } catch (e) {
        return false;
      }
    }
    async chooseBackgroundImage() {
      if (!this.supportsCustomBackground()) return null;
      const tempPath = await new Promise((resolve) => {
        try {
          if (typeof wx.chooseMedia === "function") {
            wx.chooseMedia({
              count: 1,
              mediaType: ["image"],
              sourceType: ["album"],
              success: (res) => {
                var _a2, _b2, _c2;
                return resolve((_c2 = (_b2 = (_a2 = res == null ? void 0 : res.tempFiles) == null ? void 0 : _a2[0]) == null ? void 0 : _b2.tempFilePath) != null ? _c2 : null);
              },
              fail: () => resolve(null)
            });
            return;
          }
          wx.chooseImage({
            count: 1,
            sizeType: ["compressed"],
            sourceType: ["album"],
            success: (res) => {
              var _a2, _b2;
              return resolve((_b2 = (_a2 = res == null ? void 0 : res.tempFilePaths) == null ? void 0 : _a2[0]) != null ? _b2 : null);
            },
            fail: () => resolve(null)
          });
        } catch (e) {
          resolve(null);
        }
      });
      if (!tempPath) return null;
      const extMatch = /\.([a-zA-Z0-9]{2,5})$/.exec(tempPath);
      const ext = extMatch ? extMatch[1].toLowerCase() : "png";
      const destination = `${wx.env.USER_DATA_PATH}/watersort_bg_${Date.now()}.${ext}`;
      const fs = wx.getFileSystemManager();
      const saved = await new Promise((resolve) => {
        const success = () => resolve(true);
        const fail = () => resolve(false);
        try {
          if (typeof fs.saveFile === "function") {
            fs.saveFile({ tempFilePath: tempPath, filePath: destination, success, fail });
          } else if (typeof fs.copyFile === "function") {
            fs.copyFile({ srcPath: tempPath, destPath: destination, success, fail });
          } else {
            resolve(false);
          }
        } catch (e) {
          resolve(false);
        }
      });
      return saved ? destination : null;
    }
    removeBackgroundFile(path) {
      if (!path || !this.supportsCustomBackground()) return;
      try {
        wx.getFileSystemManager().unlink({ filePath: path, fail: () => {
        } });
      } catch (e) {
      }
    }
    async loadImage(path) {
      if (!this.isWechat || typeof wx.createImage !== "function") return null;
      const image = wx.createImage();
      return new Promise((resolve) => {
        let settled = false;
        const done = (value) => {
          if (settled) return;
          settled = true;
          resolve(value);
        };
        image.onload = () => done(image);
        image.onerror = () => done(null);
        try {
          image.src = path;
        } catch (e) {
          done(null);
        }
        setTimeout(() => done(null), 4e3);
      });
    }
    now() {
      return Date.now();
    }
  };
  function createWechatPlatform() {
    return new WechatPlatform();
  }

  // src/core/colors.ts
  var DEFAULT_WATER_COLORS = [
    "#E53935",
    "#1E88E5",
    "#43A047",
    "#FDD835",
    "#FF8F00",
    "#8E24AA",
    "#EC407A",
    "#00ACC1",
    "#B39DDB",
    "#FF7043",
    "#5C6BC0",
    "#009688",
    "#8D6E63",
    "#B71C1C",
    "#AD1457",
    "#9E9D24"
  ];
  var WATER_COLOR_COUNT = DEFAULT_WATER_COLORS.length;
  function clampByte(value) {
    return Math.max(0, Math.min(255, Math.round(value)));
  }
  function parseHexColor(value) {
    if (typeof value !== "string") return null;
    const clean = value.trim().replace(/^#/, "");
    if (!/^[0-9a-fA-F]+$/.test(clean)) return null;
    if (clean.length === 3) {
      const r = parseInt(clean[0] + clean[0], 16);
      const g = parseInt(clean[1] + clean[1], 16);
      const b = parseInt(clean[2] + clean[2], 16);
      return r << 16 | g << 8 | b;
    }
    if (clean.length === 6 || clean.length === 8) {
      const offset = clean.length === 8 ? 2 : 0;
      return parseInt(clean.slice(offset), 16);
    }
    return null;
  }
  function toHex(rgb) {
    const value = Math.max(0, Math.min(16777215, Math.round(rgb)));
    return `#${value.toString(16).padStart(6, "0").toUpperCase()}`;
  }
  function normalizeHex(value) {
    const rgb = parseHexColor(value);
    return rgb === null ? null : toHex(rgb);
  }
  function cssColor(rgb, alpha = 1) {
    const value = Math.max(0, Math.min(16777215, Math.round(rgb)));
    const r = value >> 16 & 255;
    const g = value >> 8 & 255;
    const b = value & 255;
    const a = Math.max(0, Math.min(1, alpha));
    return `rgba(${r},${g},${b},${a})`;
  }
  function mixRgb(a, b, t) {
    const f = Math.max(0, Math.min(1, t));
    const ar = a >> 16 & 255;
    const ag = a >> 8 & 255;
    const ab = a & 255;
    const br = b >> 16 & 255;
    const bg = b >> 8 & 255;
    const bb = b & 255;
    return clampByte(ar + (br - ar) * f) << 16 | clampByte(ag + (bg - ag) * f) << 8 | clampByte(ab + (bb - ab) * f);
  }
  function luminance(rgb) {
    const r = (rgb >> 16 & 255) / 255;
    const g = (rgb >> 8 & 255) / 255;
    const b = (rgb & 255) / 255;
    const lin = (c) => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  }
  function isLight(rgb) {
    return luminance(rgb) > 0.45;
  }
  function contrastIconColor(rgb) {
    return isLight(rgb) ? "#000000" : "#FFFFFF";
  }
  function rgbToHsl(rgb) {
    const r = (rgb >> 16 & 255) / 255;
    const g = (rgb >> 8 & 255) / 255;
    const b = (rgb & 255) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    if (max === min) return { h: 0, s: 0, l };
    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h;
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    return { h: h * 60, s, l };
  }
  function hslToRgb(hsl) {
    const h = (hsl.h % 360 + 360) % 360 / 360;
    const s = Math.max(0, Math.min(1, hsl.s));
    const l = Math.max(0, Math.min(1, hsl.l));
    if (s === 0) {
      const gray = clampByte(l * 255);
      return gray << 16 | gray << 8 | gray;
    }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const hue = (t) => {
      let tt = t;
      if (tt < 0) tt += 1;
      if (tt > 1) tt -= 1;
      if (tt < 1 / 6) return p + (q - p) * 6 * tt;
      if (tt < 1 / 2) return q;
      if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
      return p;
    };
    return clampByte(hue(h + 1 / 3) * 255) << 16 | clampByte(hue(h) * 255) << 8 | clampByte(hue(h - 1 / 3) * 255);
  }
  function rgbaOf(hex, alpha = 1) {
    var _a2;
    const rgb = (_a2 = parseHexColor(hex)) != null ? _a2 : 16777215;
    return cssColor(rgb, alpha);
  }

  // src/core/themes.ts
  var THEMES = [
    { id: "midnight", nameKey: "themeMidnight", bg: "#121212", accent: "#86EF4D" },
    { id: "cyberpunk", nameKey: "themeCyberpunk", bg: "#0F0B1E", accent: "#FF007F" },
    { id: "forest", nameKey: "themeForest", bg: "#0D140F", accent: "#50C878" },
    { id: "space", nameKey: "themeSpace", bg: "#090A15", accent: "#BD93F9" },
    { id: "retro", nameKey: "themeRetro", bg: "#17130E", accent: "#FFB86C" },
    { id: "sunset", nameKey: "themeSunset", bg: "#1E0E25", accent: "#F9844A" },
    { id: "neon", nameKey: "themeNeon", bg: "#050505", accent: "#39FF14" },
    { id: "ocean", nameKey: "themeOcean", bg: "#0A192F", accent: "#00D2FF" },
    { id: "volcano", nameKey: "themeVolcano", bg: "#1A0A0A", accent: "#FF4500" },
    { id: "aurora", nameKey: "themeAurora", bg: "#0B1B1E", accent: "#00FFCC" },
    { id: "lavender", nameKey: "themeLavender", bg: "#15101F", accent: "#E0B0FF" },
    { id: "desert", nameKey: "themeDesert", bg: "#221A0F", accent: "#E6C229" },
    { id: "glitch", nameKey: "themeGlitch", bg: "#0D0208", accent: "#00FF00" },
    { id: "sakura", nameKey: "themeSakura", bg: "#261820", accent: "#FFB7C5" },
    { id: "monochrome", nameKey: "themeMonochrome", bg: "#1A1A1A", accent: "#E0E0E0" },
    { id: "aquamarine", nameKey: "themeAquamarine", bg: "#081C15", accent: "#7FFFD4" },
    { id: "solar", nameKey: "themeSolar", bg: "#200F00", accent: "#FFCC00" }
  ];
  function getTheme(id) {
    var _a2;
    return (_a2 = THEMES.find((theme) => theme.id === id)) != null ? _a2 : THEMES[0];
  }
  var TUBE_SIZES = ["slim", "medium", "wide", "adaptive"];
  function isTubeSize(value) {
    return typeof value === "string" && TUBE_SIZES.includes(value);
  }

  // src/ui/theme.ts
  function buildUiTheme(themeId) {
    var _a2, _b2;
    const spec = getTheme(themeId);
    const bg = (_a2 = parseHexColor(spec.bg)) != null ? _a2 : 1184274;
    const accent = (_b2 = parseHexColor(spec.accent)) != null ? _b2 : 8843085;
    const surface = mixRgb(bg, 2434350, 0.62);
    const surfaceRaised = mixRgb(bg, 3289661, 0.64);
    const border = mixRgb(bg, 4868696, 0.55);
    const lightAccent = isLight(accent);
    return {
      id: spec.id,
      bg: spec.bg,
      accent: spec.accent,
      accentText: lightAccent ? "#08080A" : "#FFFFFF",
      accentSoft: rgbaOf(spec.accent, 0.14),
      accentGlow: rgbaOf(spec.accent, 0.32),
      surface: rgbaOf(`#${surface.toString(16).padStart(6, "0")}`, 0.82),
      surfaceSolid: `#${surface.toString(16).padStart(6, "0")}`,
      surfaceRaised: `#${surfaceRaised.toString(16).padStart(6, "0")}`,
      card: rgbaOf(`#${surface.toString(16).padStart(6, "0")}`, 0.9),
      border: `#${border.toString(16).padStart(6, "0")}`,
      borderStrong: rgbaOf(spec.accent, 0.42),
      text: "#FFFFFF",
      subtext: "#8E8E9D",
      faint: "#5E5E6C",
      danger: "#FF5A6E",
      dangerSoft: "rgba(255,90,110,0.14)",
      success: "#35D07F",
      successSoft: "rgba(53,208,127,0.14)",
      warning: "#FFB300",
      overlay: "rgba(4,4,8,0.66)",
      isLightAccent: lightAccent
    };
  }

  // src/domain/difficulties.ts
  var DIFFICULTIES = [
    { id: "Easy", colorCount: 3, capacity: 4, labelKey: "diffEasy" },
    { id: "Medium", colorCount: 6, capacity: 4, labelKey: "diffMedium" },
    { id: "Hard", colorCount: 9, capacity: 5, labelKey: "diffHard" },
    { id: "Super Hard", colorCount: 12, capacity: 5, labelKey: "diffExpert" },
    { id: "Super Duper Hard", colorCount: 16, capacity: 6, labelKey: "diffExtreme" }
  ];
  function getDifficulty(id) {
    var _a2;
    return (_a2 = DIFFICULTIES.find((entry) => entry.id === id)) != null ? _a2 : DIFFICULTIES[0];
  }
  function difficultyIndex(id) {
    const index = DIFFICULTIES.findIndex((entry) => entry.id === id);
    return index < 0 ? 0 : index;
  }
  function isValidDifficulty(id) {
    return DIFFICULTIES.some((entry) => entry.id === id);
  }

  // src/storage/storage_repository.ts
  var STORAGE_KEY = "watersort_minigame_v1";
  var SCHEMA_VERSION = 1;
  function defaultSettings() {
    return {
      timerEnabled: true,
      hintHelperEnabled: false,
      checkButtonEnabled: false,
      superHardModeEnabled: false,
      undoDecrementsMoves: false,
      soundEffectsEnabled: true,
      instantPouringEnabled: false,
      blurSolvedTubesEnabled: false,
      tubeSize: "medium",
      themePack: "midnight",
      locale: "zh",
      waterColors: DEFAULT_WATER_COLORS.slice(),
      waterIconColors: DEFAULT_WATER_COLORS.map((hex) => {
        var _a2;
        return contrastIconColor((_a2 = parseHexColor(hex)) != null ? _a2 : 16777215);
      }),
      customBackgroundPath: null
    };
  }
  function defaultProgress() {
    return { currentLevel: 1, highestLevelCompleted: 0, totalMoves: 0 };
  }
  function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function intOr(value, fallback, min, max = Number.MAX_SAFE_INTEGER) {
    const n = typeof value === "number" ? value : Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, Math.floor(n)));
  }
  function boolOr(value, fallback) {
    return typeof value === "boolean" ? value : fallback;
  }
  function sanitizeSettings(raw) {
    const defaults = defaultSettings();
    if (!isRecord(raw)) return defaults;
    const locale = raw.locale === "en" || raw.locale === "de" || raw.locale === "zh" ? raw.locale : defaults.locale;
    const tubeSize = isTubeSize(raw.tubeSize) ? raw.tubeSize : defaults.tubeSize;
    const themePack = typeof raw.themePack === "string" && getTheme(raw.themePack).id === raw.themePack ? raw.themePack : defaults.themePack;
    const waterColors = defaults.waterColors.slice();
    if (Array.isArray(raw.waterColors) && raw.waterColors.length === 16) {
      let valid = true;
      const parsed = [];
      for (const entry of raw.waterColors) {
        const normalized = typeof entry === "string" ? normalizeHex(entry) : null;
        if (!normalized) {
          valid = false;
          break;
        }
        parsed.push(normalized);
      }
      if (valid) {
        for (let i = 0; i < 16; i++) waterColors[i] = parsed[i];
      }
    }
    const waterIconColors = DEFAULT_WATER_COLORS.map(
      (hex, index) => {
        var _a2, _b2;
        return contrastIconColor((_b2 = parseHexColor((_a2 = waterColors[index]) != null ? _a2 : hex)) != null ? _b2 : 16777215);
      }
    );
    if (Array.isArray(raw.waterIconColors) && raw.waterIconColors.length === 16) {
      for (let i = 0; i < 16; i++) {
        const normalized = typeof raw.waterIconColors[i] === "string" ? normalizeHex(raw.waterIconColors[i]) : null;
        if (normalized) waterIconColors[i] = normalized;
      }
    }
    const customBackgroundPath = typeof raw.customBackgroundPath === "string" && raw.customBackgroundPath.length > 0 ? raw.customBackgroundPath : null;
    return {
      timerEnabled: boolOr(raw.timerEnabled, defaults.timerEnabled),
      hintHelperEnabled: boolOr(raw.hintHelperEnabled, defaults.hintHelperEnabled),
      checkButtonEnabled: boolOr(raw.checkButtonEnabled, defaults.checkButtonEnabled),
      superHardModeEnabled: boolOr(raw.superHardModeEnabled, defaults.superHardModeEnabled),
      undoDecrementsMoves: boolOr(raw.undoDecrementsMoves, defaults.undoDecrementsMoves),
      soundEffectsEnabled: boolOr(raw.soundEffectsEnabled, defaults.soundEffectsEnabled),
      instantPouringEnabled: boolOr(raw.instantPouringEnabled, defaults.instantPouringEnabled),
      blurSolvedTubesEnabled: boolOr(raw.blurSolvedTubesEnabled, defaults.blurSolvedTubesEnabled),
      tubeSize,
      themePack,
      locale,
      waterColors,
      waterIconColors,
      customBackgroundPath
    };
  }
  function sanitizeProgress(raw) {
    if (!isRecord(raw)) return defaultProgress();
    return {
      currentLevel: intOr(raw.currentLevel, 1, 1, 1e6),
      highestLevelCompleted: intOr(raw.highestLevelCompleted, 0, 0, 1e6),
      totalMoves: intOr(raw.totalMoves, 0, 0, 1e9)
    };
  }
  function sanitizeProfile(raw) {
    if (!isRecord(raw)) return null;
    const id = typeof raw.id === "string" && raw.id.length > 0 ? raw.id : null;
    if (!id) return null;
    const name = typeof raw.name === "string" && raw.name.trim().length > 0 ? raw.name.trim().slice(0, 24) : "Player";
    const avatarEmoji = typeof raw.avatarEmoji === "string" && raw.avatarEmoji.length > 0 ? raw.avatarEmoji.slice(0, 8) : "\u{1F9EA}";
    const createdAt = typeof raw.createdAt === "string" && raw.createdAt.length > 0 ? raw.createdAt : (/* @__PURE__ */ new Date()).toISOString();
    return { id, name, createdAt, avatarEmoji };
  }
  function sanitizeTube(raw) {
    if (!isRecord(raw)) return null;
    const capacity = intOr(raw.capacity, 0, 4, 6);
    if (capacity === 0) return null;
    if (!Array.isArray(raw.colors) || raw.colors.length > capacity) return null;
    const colors = [];
    for (const value of raw.colors) {
      const color = typeof value === "number" ? value : Number(value);
      if (!Number.isInteger(color) || color < 0 || color > 15) return null;
      colors.push(color);
    }
    return { colors, capacity };
  }
  function sanitizeTubes(raw) {
    if (!Array.isArray(raw) || raw.length === 0 || raw.length > 40) return null;
    const tubes = [];
    for (const entry of raw) {
      const tube = sanitizeTube(entry);
      if (!tube) return null;
      tubes.push(tube);
    }
    return tubes;
  }
  function sanitizeSnapshot(raw) {
    if (!isRecord(raw)) return null;
    const tubes = sanitizeTubes(raw.tubes);
    if (!tubes) return null;
    return { tubes, moves: intOr(raw.moves, 0, 0, 1e6) };
  }
  function sanitizeSavedGame(raw) {
    if (!isRecord(raw)) return null;
    if (raw.mode !== "level" && raw.mode !== "random") return null;
    const tubes = sanitizeTubes(raw.tubes);
    if (!tubes) return null;
    const history = [];
    if (Array.isArray(raw.history)) {
      for (const entry of raw.history.slice(-5e3)) {
        const snapshot = sanitizeSnapshot(entry);
        if (snapshot) history.push(snapshot);
      }
    }
    const mode = raw.mode;
    const levelNumber = mode === "level" ? intOr(raw.levelNumber, 1, 1, 1e6) : -1;
    const difficulty = typeof raw.difficulty === "string" && isValidDifficulty(raw.difficulty) ? raw.difficulty : null;
    if (mode === "random" && !difficulty) return null;
    const seed = intOr(raw.seed, levelNumber, 0, 4294967295);
    const colorCount = intOr(raw.colorCount, 3, 1, 16);
    const capacity = intOr(raw.capacity, 4, 4, 6);
    const optimalMoves = intOr(raw.optimalMoves, 10, 1, 1e5);
    const timeLeft = typeof raw.timeLeft === "number" && Number.isFinite(raw.timeLeft) && raw.timeLeft > 0 ? Math.floor(raw.timeLeft) : null;
    return {
      mode,
      levelNumber,
      difficulty,
      seed,
      colorCount,
      capacity,
      optimalMoves,
      tubes,
      moves: intOr(raw.moves, 0, 0, 1e6),
      history,
      timeLeft
    };
  }
  function sanitizeStars(raw) {
    const stars = {};
    if (!isRecord(raw)) return stars;
    for (const [key, value] of Object.entries(raw)) {
      if (!/^\d+$/.test(key)) continue;
      const level = Number(key);
      if (!Number.isSafeInteger(level) || level < 1) continue;
      const count = typeof value === "number" ? value : Number(value);
      if (!Number.isFinite(count)) continue;
      stars[String(level)] = Math.max(1, Math.min(3, Math.floor(count)));
    }
    return stars;
  }
  var StorageRepository = class {
    constructor(storage, defaultProfileName = "\u73A9\u5BB6 1") {
      this.storage = storage;
      this.defaultProfileName = defaultProfileName;
      this.root = this.createDefaultRoot();
      this.load();
    }
    createDefaultProfile() {
      return {
        id: "default_profile",
        name: this.defaultProfileName,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        avatarEmoji: "\u{1F9EA}"
      };
    }
    createDefaultRoot() {
      const profile = this.createDefaultProfile();
      const settings = defaultSettings();
      return {
        schemaVersion: SCHEMA_VERSION,
        activeProfileId: profile.id,
        profiles: [profile],
        progressByProfile: { [profile.id]: defaultProgress() },
        settingsByProfile: { [profile.id]: settings },
        levelStarsByProfile: { [profile.id]: {} },
        activeGameByProfile: { [profile.id]: null }
      };
    }
    load() {
      const raw = this.storage.get(STORAGE_KEY);
      if (!raw) {
        this.persist();
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        const normalized = this.normalizeRoot(parsed);
        this.root = normalized != null ? normalized : this.createDefaultRoot();
      } catch (e) {
        this.root = this.createDefaultRoot();
      }
      this.persist();
    }
    normalizeRoot(parsed) {
      if (!isRecord(parsed)) return null;
      if (parsed.schemaVersion !== SCHEMA_VERSION) return null;
      if (!Array.isArray(parsed.profiles)) return null;
      const profiles = [];
      const seen = /* @__PURE__ */ new Set();
      for (const entry of parsed.profiles) {
        const profile = sanitizeProfile(entry);
        if (profile && !seen.has(profile.id)) {
          profiles.push(profile);
          seen.add(profile.id);
        }
      }
      if (profiles.length === 0) return null;
      const rawProgress = isRecord(parsed.progressByProfile) ? parsed.progressByProfile : {};
      const rawSettings = isRecord(parsed.settingsByProfile) ? parsed.settingsByProfile : {};
      const rawStars = isRecord(parsed.levelStarsByProfile) ? parsed.levelStarsByProfile : {};
      const rawGames = isRecord(parsed.activeGameByProfile) ? parsed.activeGameByProfile : {};
      const progressByProfile = {};
      const settingsByProfile = {};
      const levelStarsByProfile = {};
      const activeGameByProfile = {};
      for (const profile of profiles) {
        progressByProfile[profile.id] = sanitizeProgress(rawProgress[profile.id]);
        settingsByProfile[profile.id] = sanitizeSettings(rawSettings[profile.id]);
        levelStarsByProfile[profile.id] = sanitizeStars(rawStars[profile.id]);
        activeGameByProfile[profile.id] = sanitizeSavedGame(rawGames[profile.id]);
      }
      let activeProfileId = typeof parsed.activeProfileId === "string" ? parsed.activeProfileId : "";
      if (!seen.has(activeProfileId)) activeProfileId = profiles[0].id;
      return {
        schemaVersion: SCHEMA_VERSION,
        activeProfileId,
        profiles,
        progressByProfile,
        settingsByProfile,
        levelStarsByProfile,
        activeGameByProfile
      };
    }
    persist() {
      try {
        this.storage.set(STORAGE_KEY, JSON.stringify(this.root));
      } catch (e) {
      }
    }
    getActiveProfile() {
      var _a2;
      return (_a2 = this.root.profiles.find((profile) => profile.id === this.root.activeProfileId)) != null ? _a2 : this.root.profiles[0];
    }
    getProfiles() {
      return this.root.profiles.map((profile) => __spreadValues({}, profile));
    }
    getProgress() {
      var _a2;
      const id = this.root.activeProfileId;
      return __spreadValues({}, (_a2 = this.root.progressByProfile[id]) != null ? _a2 : defaultProgress());
    }
    getSettings() {
      var _a2;
      const id = this.root.activeProfileId;
      const settings = (_a2 = this.root.settingsByProfile[id]) != null ? _a2 : defaultSettings();
      return __spreadProps(__spreadValues({}, settings), {
        waterColors: settings.waterColors.slice(),
        waterIconColors: settings.waterIconColors.slice()
      });
    }
    updateSettings(patch) {
      var _a2;
      const id = this.root.activeProfileId;
      const current = (_a2 = this.root.settingsByProfile[id]) != null ? _a2 : defaultSettings();
      const next = sanitizeSettings(__spreadValues(__spreadValues({}, current), patch));
      this.root.settingsByProfile[id] = next;
      this.persist();
      return this.getSettings();
    }
    getAllStars() {
      var _a2;
      const id = this.root.activeProfileId;
      return __spreadValues({}, (_a2 = this.root.levelStarsByProfile[id]) != null ? _a2 : {});
    }
    saveLevelStars(levelNumber, stars) {
      var _a2, _b2;
      if (levelNumber < 1) return;
      const id = this.root.activeProfileId;
      const map = __spreadValues({}, (_a2 = this.root.levelStarsByProfile[id]) != null ? _a2 : {});
      const key = String(levelNumber);
      map[key] = Math.max((_b2 = map[key]) != null ? _b2 : 0, Math.max(1, Math.min(3, Math.floor(stars))));
      this.root.levelStarsByProfile[id] = map;
      this.persist();
    }
    getActiveGame() {
      const id = this.root.activeProfileId;
      const game = this.root.activeGameByProfile[id];
      return game ? this.cloneSavedGame(game) : null;
    }
    saveActiveGame(game) {
      const sanitized = sanitizeSavedGame(game);
      if (!sanitized) return;
      this.root.activeGameByProfile[this.root.activeProfileId] = sanitized;
      this.persist();
    }
    clearActiveGame() {
      this.root.activeGameByProfile[this.root.activeProfileId] = null;
      this.persist();
    }
    recordLevelCompletion(levelNumber, moves, stars) {
      const progress = this.getProgress();
      const currentLevel = levelNumber >= progress.currentLevel ? levelNumber + 1 : progress.currentLevel;
      this.root.progressByProfile[this.root.activeProfileId] = {
        currentLevel,
        highestLevelCompleted: Math.max(progress.highestLevelCompleted, levelNumber),
        totalMoves: progress.totalMoves + Math.max(0, moves)
      };
      this.saveLevelStars(levelNumber, stars);
      this.clearActiveGame();
      this.persist();
    }
    recordRandomCompletion(moves) {
      const progress = this.getProgress();
      this.root.progressByProfile[this.root.activeProfileId] = __spreadProps(__spreadValues({}, progress), {
        totalMoves: progress.totalMoves + Math.max(0, moves)
      });
      this.clearActiveGame();
      this.persist();
    }
    resetProgress() {
      const id = this.root.activeProfileId;
      this.root.progressByProfile[id] = defaultProgress();
      this.root.levelStarsByProfile[id] = {};
      this.root.activeGameByProfile[id] = null;
      this.persist();
    }
    createProfile(name, emoji) {
      const cleanName = name.trim().slice(0, 24) || this.defaultProfileName;
      const cleanEmoji = emoji.slice(0, 8) || "\u{1F9EA}";
      let id = `p_${Date.now().toString(36)}`;
      while (this.root.profiles.some((profile2) => profile2.id === id)) {
        id += Math.floor(Math.random() * 36).toString(36);
      }
      const profile = {
        id,
        name: cleanName,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        avatarEmoji: cleanEmoji
      };
      this.root.profiles.push(profile);
      this.root.progressByProfile[id] = defaultProgress();
      this.root.settingsByProfile[id] = defaultSettings();
      this.root.levelStarsByProfile[id] = {};
      this.root.activeGameByProfile[id] = null;
      this.root.activeProfileId = id;
      this.persist();
      return __spreadValues({}, profile);
    }
    updateProfile(id, name, emoji) {
      const profile = this.root.profiles.find((entry) => entry.id === id);
      if (!profile) return false;
      profile.name = name.trim().slice(0, 24) || profile.name;
      profile.avatarEmoji = emoji.slice(0, 8) || profile.avatarEmoji;
      this.persist();
      return true;
    }
    deleteProfile(id) {
      if (this.root.profiles.length <= 1) return false;
      const index = this.root.profiles.findIndex((profile) => profile.id === id);
      if (index < 0) return false;
      this.root.profiles.splice(index, 1);
      delete this.root.progressByProfile[id];
      delete this.root.settingsByProfile[id];
      delete this.root.levelStarsByProfile[id];
      delete this.root.activeGameByProfile[id];
      if (this.root.activeProfileId === id) {
        this.root.activeProfileId = this.root.profiles[0].id;
      }
      this.persist();
      return true;
    }
    switchProfile(id) {
      if (!this.root.profiles.some((profile) => profile.id === id)) return false;
      this.root.activeProfileId = id;
      this.persist();
      return true;
    }
    exportBackupJson() {
      return JSON.stringify(this.root);
    }
    importBackupJson(json) {
      try {
        const parsed = JSON.parse(json);
        const normalized = this.normalizeRoot(parsed);
        if (!normalized) return false;
        this.root = normalized;
        this.persist();
        return true;
      } catch (e) {
        return false;
      }
    }
    cloneSavedGame(game) {
      return __spreadProps(__spreadValues({}, game), {
        tubes: game.tubes.map((tube) => ({ colors: tube.colors.slice(), capacity: tube.capacity })),
        history: game.history.map((snapshot) => ({
          moves: snapshot.moves,
          tubes: snapshot.tubes.map((tube) => ({ colors: tube.colors.slice(), capacity: tube.capacity }))
        }))
      });
    }
  };

  // src/render/icons.ts
  function drawIcon(ctx, name, x, y, size, color, lineWidth) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    const pixelWidth = lineWidth != null ? lineWidth : Math.max(1.4, size * 0.085);
    ctx.lineWidth = Math.max(0.045, pixelWidth / size);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    switch (name) {
      case "back":
        polyline(ctx, [
          [0.63, 0.16],
          [0.3, 0.5],
          [0.63, 0.84]
        ]);
        break;
      case "chevronRight":
        polyline(ctx, [
          [0.38, 0.16],
          [0.7, 0.5],
          [0.38, 0.84]
        ]);
        break;
      case "close":
        line(ctx, 0.22, 0.22, 0.78, 0.78);
        line(ctx, 0.78, 0.22, 0.22, 0.78);
        break;
      case "check":
        polyline(ctx, [
          [0.18, 0.53],
          [0.41, 0.76],
          [0.82, 0.25]
        ]);
        break;
      case "plus":
        line(ctx, 0.5, 0.18, 0.5, 0.82);
        line(ctx, 0.18, 0.5, 0.82, 0.5);
        break;
      case "refresh":
        ctx.beginPath();
        ctx.arc(0.5, 0.52, 0.28, -2.4, 0.8);
        ctx.stroke();
        filledTriangle(ctx, [
          [0.72, 0.16],
          [0.84, 0.42],
          [0.6, 0.36]
        ]);
        break;
      case "undo":
        ctx.beginPath();
        ctx.arc(0.52, 0.55, 0.28, 0.1, Math.PI * 1.25);
        ctx.stroke();
        filledTriangle(ctx, [
          [0.16, 0.38],
          [0.42, 0.28],
          [0.36, 0.56]
        ]);
        break;
      case "star":
        star(ctx, 0.5, 0.52, 0.44, 0.19);
        break;
      case "lock":
        ctx.beginPath();
        ctx.arc(0.5, 0.4, 0.18, Math.PI, 0);
        ctx.stroke();
        roundedRect(ctx, 0.24, 0.42, 0.52, 0.4, 0.08);
        ctx.stroke();
        break;
      case "bulb":
        ctx.beginPath();
        ctx.arc(0.5, 0.42, 0.22, 0, Math.PI * 2);
        ctx.stroke();
        line(ctx, 0.38, 0.7, 0.62, 0.7);
        line(ctx, 0.41, 0.8, 0.59, 0.8);
        line(ctx, 0.5, 0.12, 0.5, 0.04);
        break;
      case "clock":
        ctx.beginPath();
        ctx.arc(0.5, 0.5, 0.36, 0, Math.PI * 2);
        ctx.stroke();
        polyline(ctx, [
          [0.5, 0.28],
          [0.5, 0.52],
          [0.66, 0.62]
        ]);
        break;
      case "trash":
        line(ctx, 0.22, 0.28, 0.78, 0.28);
        line(ctx, 0.4, 0.18, 0.6, 0.18);
        polyline(ctx, [
          [0.3, 0.32],
          [0.35, 0.86],
          [0.65, 0.86],
          [0.7, 0.32]
        ]);
        line(ctx, 0.44, 0.44, 0.46, 0.74);
        line(ctx, 0.56, 0.44, 0.54, 0.74);
        break;
      case "edit":
        polyline(ctx, [
          [0.22, 0.76],
          [0.3, 0.52],
          [0.68, 0.14],
          [0.86, 0.32],
          [0.48, 0.7],
          [0.22, 0.76]
        ]);
        break;
      case "copy":
        roundedRect(ctx, 0.16, 0.16, 0.44, 0.56, 0.06);
        ctx.stroke();
        roundedRect(ctx, 0.4, 0.3, 0.44, 0.54, 0.06);
        ctx.stroke();
        break;
      case "paste":
        roundedRect(ctx, 0.22, 0.2, 0.56, 0.66, 0.07);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0.5, 0.2, 0.11, 0, Math.PI * 2);
        ctx.stroke();
        break;
      case "home":
        polyline(ctx, [
          [0.16, 0.5],
          [0.5, 0.16],
          [0.84, 0.5]
        ]);
        polyline(ctx, [
          [0.26, 0.46],
          [0.26, 0.84],
          [0.74, 0.84],
          [0.74, 0.46]
        ]);
        break;
      case "gear":
        ctx.beginPath();
        ctx.arc(0.5, 0.5, 0.16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0.5, 0.5, 0.31, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
          const angle = i * Math.PI / 4;
          line(
            ctx,
            0.5 + Math.cos(angle) * 0.32,
            0.5 + Math.sin(angle) * 0.32,
            0.5 + Math.cos(angle) * 0.44,
            0.5 + Math.sin(angle) * 0.44
          );
        }
        break;
      case "palette":
        ctx.beginPath();
        ctx.arc(0.5, 0.5, 0.36, -0.2, 1.95);
        ctx.stroke();
        for (const [px, py] of [
          [0.34, 0.36],
          [0.52, 0.29],
          [0.32, 0.59]
        ]) {
          ctx.beginPath();
          ctx.arc(px, py, 0.06, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(0.72, 0.66, 0.08, 0, Math.PI * 2);
        ctx.stroke();
        break;
      case "image":
        roundedRect(ctx, 0.16, 0.2, 0.68, 0.6, 0.07);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0.36, 0.4, 0.07, 0, Math.PI * 2);
        ctx.fill();
        polyline(ctx, [
          [0.2, 0.72],
          [0.4, 0.5],
          [0.55, 0.64],
          [0.66, 0.54],
          [0.82, 0.72]
        ]);
        break;
      case "info":
        ctx.beginPath();
        ctx.arc(0.5, 0.5, 0.37, 0, Math.PI * 2);
        ctx.stroke();
        line(ctx, 0.5, 0.44, 0.5, 0.7);
        ctx.beginPath();
        ctx.arc(0.5, 0.3, 0.045, 0, Math.PI * 2);
        ctx.fill();
        break;
      case "download":
        line(ctx, 0.5, 0.14, 0.5, 0.64);
        polyline(ctx, [
          [0.3, 0.46],
          [0.5, 0.66],
          [0.7, 0.46]
        ]);
        polyline(ctx, [
          [0.18, 0.74],
          [0.18, 0.86],
          [0.82, 0.86],
          [0.82, 0.74]
        ]);
        break;
      case "upload":
        line(ctx, 0.5, 0.66, 0.5, 0.14);
        polyline(ctx, [
          [0.3, 0.32],
          [0.5, 0.12],
          [0.7, 0.32]
        ]);
        polyline(ctx, [
          [0.18, 0.74],
          [0.18, 0.86],
          [0.82, 0.86],
          [0.82, 0.74]
        ]);
        break;
      case "heart":
        ctx.beginPath();
        ctx.moveTo(0.5, 0.84);
        ctx.bezierCurveTo(0.16, 0.62, 0.08, 0.4, 0.2, 0.27);
        ctx.bezierCurveTo(0.31, 0.15, 0.46, 0.2, 0.5, 0.32);
        ctx.bezierCurveTo(0.54, 0.2, 0.69, 0.15, 0.8, 0.27);
        ctx.bezierCurveTo(0.92, 0.4, 0.84, 0.62, 0.5, 0.84);
        ctx.closePath();
        ctx.fill();
        break;
      case "play":
        filledTriangle(ctx, [
          [0.32, 0.18],
          [0.82, 0.5],
          [0.32, 0.82]
        ]);
        break;
      case "drop":
        ctx.beginPath();
        ctx.moveTo(0.5, 0.08);
        ctx.bezierCurveTo(0.36, 0.3, 0.2, 0.48, 0.2, 0.63);
        ctx.bezierCurveTo(0.2, 0.8, 0.33, 0.91, 0.5, 0.91);
        ctx.bezierCurveTo(0.67, 0.91, 0.8, 0.8, 0.8, 0.63);
        ctx.bezierCurveTo(0.8, 0.48, 0.64, 0.3, 0.5, 0.08);
        ctx.closePath();
        ctx.fill();
        break;
      case "sound":
        filledPolygon(ctx, [
          [0.12, 0.4],
          [0.28, 0.4],
          [0.46, 0.22],
          [0.46, 0.78],
          [0.28, 0.6],
          [0.12, 0.6]
        ]);
        ctx.beginPath();
        ctx.arc(0.5, 0.5, 0.2, -0.9, 0.9);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0.5, 0.5, 0.33, -0.9, 0.9);
        ctx.stroke();
        break;
      case "soundOff":
        filledPolygon(ctx, [
          [0.1, 0.4],
          [0.26, 0.4],
          [0.44, 0.22],
          [0.44, 0.78],
          [0.26, 0.6],
          [0.1, 0.6]
        ]);
        line(ctx, 0.58, 0.36, 0.86, 0.64);
        line(ctx, 0.86, 0.36, 0.58, 0.64);
        break;
      case "user":
        ctx.beginPath();
        ctx.arc(0.5, 0.34, 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0.5, 0.88, 0.32, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
        break;
      case "timerOff":
        ctx.beginPath();
        ctx.arc(0.5, 0.54, 0.32, 0, Math.PI * 2);
        ctx.stroke();
        line(ctx, 0.5, 0.38, 0.5, 0.56);
        line(ctx, 0.5, 0.56, 0.62, 0.64);
        line(ctx, 0.2, 0.14, 0.8, 0.9);
        break;
      case "language":
        ctx.beginPath();
        ctx.arc(0.5, 0.5, 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.save();
        ctx.translate(0.5, 0.5);
        ctx.scale(0.16, 0.36);
        ctx.beginPath();
        ctx.arc(0, 0, 1, 0, Math.PI * 2);
        ctx.restore();
        ctx.stroke();
        line(ctx, 0.16, 0.5, 0.84, 0.5);
        break;
    }
    ctx.restore();
  }
  function line(ctx, x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  function polyline(ctx, points) {
    ctx.beginPath();
    points.forEach(([x, y], index) => {
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }
  function roundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
  function polygon(ctx, points) {
    ctx.beginPath();
    points.forEach(([x, y], index) => {
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
  }
  function filledPolygon(ctx, points) {
    polygon(ctx, points);
    ctx.fill();
  }
  function filledTriangle(ctx, points) {
    polygon(ctx, points);
    ctx.fill();
  }
  function star(ctx, cx, cy, outer, inner) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const radius = i % 2 === 0 ? outer : inner;
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }

  // src/render/shapes.ts
  function roundRectPath(ctx, x, y, w, h, radius) {
    const r = typeof radius === "number" ? { tl: radius, tr: radius, br: radius, bl: radius } : radius;
    const max = Math.min(w, h) / 2;
    const tl = Math.min(max, Math.max(0, r.tl));
    const tr = Math.min(max, Math.max(0, r.tr));
    const br = Math.min(max, Math.max(0, r.br));
    const bl = Math.min(max, Math.max(0, r.bl));
    ctx.beginPath();
    ctx.moveTo(x + tl, y);
    ctx.lineTo(x + w - tr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
    ctx.lineTo(x + w, y + h - br);
    ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    ctx.lineTo(x + bl, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
    ctx.lineTo(x, y + tl);
    ctx.quadraticCurveTo(x, y, x + tl, y);
    ctx.closePath();
  }
  function fillRoundRect(ctx, x, y, w, h, radius, color) {
    ctx.fillStyle = color;
    roundRectPath(ctx, x, y, w, h, radius);
    ctx.fill();
  }
  function strokeRoundRect(ctx, x, y, w, h, radius, color, lineWidth = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    roundRectPath(ctx, x, y, w, h, radius);
    ctx.stroke();
  }
  function drawStar(ctx, cx, cy, outer, inner, color, points = 5, rotation = -Math.PI / 2) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const radius = i % 2 === 0 ? outer : inner;
      const angle = rotation + i * Math.PI / points;
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  // src/render/text.ts
  var displayFamily = "BebasNeue";
  function setDisplayFontFamily(family) {
    if (family && family.trim().length > 0) displayFamily = family.trim();
  }
  function fontStack() {
    return `"${displayFamily}", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif`;
  }
  function setFont(ctx, size, weight = 600, display = true) {
    ctx.font = `${weight} ${Math.max(1, size)}px ${display ? fontStack() : '"PingFang SC", "Helvetica Neue", Arial, sans-serif'}`;
  }
  function measure(ctx, text, size, weight = 600, display = true) {
    setFont(ctx, size, weight, display);
    return ctx.measureText(text).width;
  }
  function ellipsize(ctx, text, maxWidth, size, weight = 600, display = true) {
    if (maxWidth <= 0) return "";
    setFont(ctx, size, weight, display);
    if (ctx.measureText(text).width <= maxWidth) return text;
    let low = 0;
    let high = text.length;
    while (low < high) {
      const mid = Math.ceil((low + high) / 2);
      const candidate = `${text.slice(0, mid)}\u2026`;
      if (ctx.measureText(candidate).width <= maxWidth) low = mid;
      else high = mid - 1;
    }
    return `${text.slice(0, low)}\u2026`;
  }
  function drawText(ctx, text, x, y, options = {}) {
    var _a2, _b2, _c2, _d, _e, _f, _g;
    const size = (_a2 = options.size) != null ? _a2 : 14;
    const weight = (_b2 = options.weight) != null ? _b2 : 600;
    const display = (_c2 = options.display) != null ? _c2 : true;
    const value = options.uppercase ? text.toUpperCase() : text;
    setFont(ctx, size, weight, display);
    ctx.fillStyle = (_d = options.color) != null ? _d : "#FFFFFF";
    ctx.textAlign = (_e = options.align) != null ? _e : "left";
    ctx.textBaseline = (_f = options.baseline) != null ? _f : "middle";
    const prevAlpha = ctx.globalAlpha;
    ctx.globalAlpha = prevAlpha * ((_g = options.alpha) != null ? _g : 1);
    const drawValue = options.maxWidth ? ellipsize(ctx, value, options.maxWidth, size, weight, display) : value;
    ctx.fillText(drawValue, x, y);
    const width = ctx.measureText(drawValue).width;
    ctx.globalAlpha = prevAlpha;
    return width;
  }
  function tokenize(paragraph) {
    var _a2;
    return (_a2 = paragraph.match(/[A-Za-z0-9_@#%+.,'’:\-]+|\s+|./g)) != null ? _a2 : [];
  }
  function wrapText(ctx, text, maxWidth, size, weight = 500, display = true) {
    setFont(ctx, size, weight, display);
    const lines = [];
    const paragraphs = text.split("\n");
    for (const paragraph of paragraphs) {
      if (paragraph.length === 0) {
        lines.push("");
        continue;
      }
      const tokens = tokenize(paragraph);
      let line2 = "";
      for (const token of tokens) {
        const candidate = line2 + token;
        if (line2.length > 0 && ctx.measureText(candidate.trimEnd()).width > maxWidth) {
          lines.push(line2.trimEnd());
          line2 = token.trimStart();
        } else {
          line2 = candidate;
        }
      }
      if (line2.trimEnd().length > 0) lines.push(line2.trimEnd());
    }
    return lines;
  }
  function drawWrappedText(ctx, text, x, y, maxWidth, options = {}) {
    var _a2, _b2, _c2, _d, _e, _f, _g, _h;
    const size = (_a2 = options.size) != null ? _a2 : 13;
    const weight = (_b2 = options.weight) != null ? _b2 : 500;
    const lines = wrapText(ctx, text, maxWidth, size, weight, (_c2 = options.display) != null ? _c2 : true);
    const lineHeight = (_d = options.lineHeight) != null ? _d : Math.round(size * 1.38);
    setFont(ctx, size, weight, (_e = options.display) != null ? _e : true);
    ctx.fillStyle = (_f = options.color) != null ? _f : "#8A8A99";
    const align = (_g = options.align) != null ? _g : "left";
    const drawX = align === "center" ? x + maxWidth / 2 : align === "right" ? x + maxWidth : x;
    ctx.textAlign = align;
    ctx.textBaseline = "top";
    const prevAlpha = ctx.globalAlpha;
    ctx.globalAlpha = prevAlpha * ((_h = options.alpha) != null ? _h : 1);
    let cursor = y;
    for (const line2 of lines) {
      ctx.fillText(line2, drawX, cursor);
      cursor += lineHeight;
    }
    ctx.globalAlpha = prevAlpha;
    return cursor - y;
  }

  // src/ui/components.ts
  var HitList = class {
    constructor() {
      this.areas = [];
    }
    reset() {
      this.areas = [];
    }
    add(id, x, y, w, h, action, disabled = false) {
      const area = { id, x, y, w, h, action, disabled };
      this.areas.push(area);
      return area;
    }
    hit(x, y) {
      for (let i = this.areas.length - 1; i >= 0; i--) {
        const area = this.areas[i];
        if (x >= area.x && x <= area.x + area.w && y >= area.y && y <= area.y + area.h) {
          return area;
        }
      }
      return null;
    }
    tap(x, y) {
      const area = this.hit(x, y);
      if (area && !area.disabled) area.action();
    }
  };
  var ScrollArea = class {
    constructor() {
      this.offset = 0;
      this.maxOffset = 0;
      this.active = false;
      this.moved = false;
      this.startY = 0;
      this.startOffset = 0;
      this.top = 0;
      this.bottom = 0;
    }
    configure(top, bottom) {
      this.top = top;
      this.bottom = bottom;
    }
    setContent(contentHeight) {
      const viewport = Math.max(0, this.bottom - this.top);
      this.maxOffset = Math.max(0, contentHeight - viewport);
      this.offset = Math.max(0, Math.min(this.offset, this.maxOffset));
    }
    start(y) {
      if (y < this.top || y > this.bottom) {
        this.active = false;
        return false;
      }
      this.active = true;
      this.moved = false;
      this.startY = y;
      this.startOffset = this.offset;
      return true;
    }
    move(y) {
      if (!this.active) return;
      const next = Math.max(0, Math.min(this.maxOffset, this.startOffset - (y - this.startY)));
      if (Math.abs(next - this.offset) > 0.5) this.moved = true;
      this.offset = next;
    }
    end() {
      this.active = false;
    }
  };
  function drawBackdrop(ctx, width, height) {
    ctx.fillStyle = "rgba(4,4,8,0.66)";
    ctx.fillRect(0, 0, width, height);
  }
  function drawPanel(ctx, theme, rect, options = {}) {
    var _a2, _b2, _c2, _d;
    const radius = (_a2 = options.radius) != null ? _a2 : 18;
    if (options.elevated) {
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = (_b2 = options.fill) != null ? _b2 : theme.card;
      roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, radius);
      ctx.fill();
      ctx.restore();
    } else {
      fillRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, (_c2 = options.fill) != null ? _c2 : theme.surface);
    }
    strokeRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, (_d = options.border) != null ? _d : theme.border, 1);
  }
  function drawButton(ctx, theme, rect, label, options = {}) {
    var _a2, _b2, _c2, _d, _e;
    const kind = (_a2 = options.kind) != null ? _a2 : "primary";
    const radius = (_b2 = options.radius) != null ? _b2 : 14;
    const disabled = (_c2 = options.disabled) != null ? _c2 : false;
    ctx.save();
    ctx.globalAlpha = disabled ? 0.38 : 1;
    if (kind === "primary") {
      ctx.save();
      if (!disabled) {
        ctx.shadowColor = theme.accentGlow;
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 4;
      }
      fillRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, theme.accent);
      ctx.restore();
      strokeRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, "rgba(255,255,255,0.18)", 1);
    } else if (kind === "danger") {
      fillRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, theme.dangerSoft);
      strokeRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, "rgba(255,90,110,0.45)", 1);
    } else if (kind === "secondary") {
      fillRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, theme.surfaceRaised);
      strokeRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, theme.border, 1);
    }
    const color = kind === "primary" ? theme.accentText : kind === "danger" ? theme.danger : kind === "ghost" ? theme.subtext : theme.text;
    const fontSize = (_d = options.fontSize) != null ? _d : 15;
    const weight = kind === "primary" ? 800 : 700;
    const iconSize = Math.min(18, rect.h * 0.42);
    let textX = rect.x + rect.w / 2;
    if (options.icon) {
      const textWidth = Math.min(
        rect.w - 32,
        measure(ctx, options.uppercase ? label.toUpperCase() : label, fontSize, weight, true)
      );
      const total = iconSize + 8 + textWidth;
      const start = rect.x + (rect.w - total) / 2;
      drawIcon(ctx, options.icon, start, rect.y + (rect.h - iconSize) / 2, iconSize, color);
      textX = start + iconSize + 8 + textWidth / 2;
    }
    drawText(ctx, label, textX, rect.y + rect.h / 2 + 1, {
      size: fontSize,
      weight,
      color,
      align: "center",
      maxWidth: rect.w - 24,
      uppercase: (_e = options.uppercase) != null ? _e : false
    });
    ctx.restore();
  }
  function drawIconButton(ctx, theme, x, y, size, icon, options = {}) {
    var _a2, _b2, _c2, _d, _e, _f;
    const round = (_a2 = options.round) != null ? _a2 : true;
    if (round) {
      ctx.fillStyle = (_b2 = options.bg) != null ? _b2 : theme.surfaceRaised;
      ctx.beginPath();
      ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = (_c2 = options.border) != null ? _c2 : theme.border;
      ctx.lineWidth = 1;
      ctx.stroke();
    } else {
      fillRoundRect(ctx, x, y, size, size, 12, (_d = options.bg) != null ? _d : theme.surfaceRaised);
      strokeRoundRect(ctx, x, y, size, size, 12, (_e = options.border) != null ? _e : theme.border, 1);
    }
    const iconSize = size * 0.44;
    drawIcon(ctx, icon, x + (size - iconSize) / 2, y + (size - iconSize) / 2, iconSize, (_f = options.color) != null ? _f : theme.text);
  }
  function drawToggle(ctx, theme, x, y, value, enabled = true) {
    const w = 46;
    const h = 26;
    ctx.save();
    ctx.globalAlpha = enabled ? 1 : 0.35;
    fillRoundRect(ctx, x, y, w, h, h / 2, value ? theme.accentSoft : "#1E1E24");
    strokeRoundRect(ctx, x, y, w, h, h / 2, value ? theme.accent : "#3A3A46", 1.4);
    const knob = h - 8;
    const knobX = value ? x + w - knob - 4 : x + 4;
    ctx.save();
    if (value) {
      ctx.shadowColor = theme.accentGlow;
      ctx.shadowBlur = 6;
    }
    ctx.fillStyle = value ? theme.accent : "#8B8B98";
    ctx.beginPath();
    ctx.arc(knobX + knob / 2, y + h / 2, knob / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }
  function drawChip(ctx, theme, rect, label, selected, fontSize = 13) {
    fillRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, rect.h / 2, selected ? theme.accent : theme.surfaceRaised);
    strokeRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, rect.h / 2, selected ? theme.accent : theme.border, 1);
    drawText(ctx, label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1, {
      size: fontSize,
      weight: 700,
      color: selected ? theme.accentText : theme.text,
      align: "center",
      maxWidth: rect.w - 14
    });
  }
  function drawSectionHeader(ctx, theme, x, y, width, label, trailing) {
    drawText(ctx, label, x + 2, y, {
      size: 12,
      weight: 800,
      color: theme.subtext,
      maxWidth: width * 0.68,
      uppercase: true
    });
    if (trailing) {
      drawText(ctx, trailing, x + width - 2, y, {
        size: 12,
        weight: 700,
        color: theme.accent,
        align: "right",
        maxWidth: width * 0.3
      });
    }
    return y + 20;
  }
  function drawDivider(ctx, x, y, width, color = "rgba(255,255,255,0.06)") {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y + 0.5);
    ctx.lineTo(x + width, y + 0.5);
    ctx.stroke();
  }
  function drawStars(ctx, cx, cy, count, size, gap, activeColor, inactiveColor) {
    const total = size * 3 + gap * 2;
    let x = cx - total / 2 + size / 2;
    for (let i = 0; i < 3; i++) {
      drawIcon(ctx, "star", x - size / 2, cy - size / 2, size, i < count ? activeColor : inactiveColor);
      x += size + gap;
    }
  }

  // src/core/random.ts
  var Mulberry32 = class {
    constructor(seed) {
      this.state = Number.isFinite(seed) ? seed >>> 0 : 0;
    }
    /** Uniform float in [0, 1). */
    nextFloat() {
      this.state = this.state + 1831565813 >>> 0;
      let t = this.state;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    /** Uniform integer in [0, maxExclusive). */
    nextInt(maxExclusive) {
      if (maxExclusive <= 0) return 0;
      return Math.floor(this.nextFloat() * maxExclusive);
    }
    nextBool() {
      return this.nextFloat() < 0.5;
    }
    /** In-place Fisher–Yates shuffle. */
    shuffle(items) {
      for (let i = items.length - 1; i > 0; i--) {
        const j = this.nextInt(i + 1);
        const tmp = items[i];
        items[i] = items[j];
        items[j] = tmp;
      }
      return items;
    }
  };
  function createRandomSeed() {
    return 1e5 + Math.floor(Math.random() * 9e5);
  }

  // src/render/symbols.ts
  var WATER_SYMBOL_COUNT = 16;
  function drawWaterSymbol(ctx, index, cx, cy, size, color, alpha = 1) {
    if (size <= 1) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx - size / 2, cy - size / 2);
    ctx.scale(size, size);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = 0.07;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    switch ((index % WATER_SYMBOL_COUNT + WATER_SYMBOL_COUNT) % WATER_SYMBOL_COUNT) {
      case 0:
        heart(ctx);
        break;
      case 1:
        drop(ctx);
        break;
      case 2:
        leaf(ctx);
        break;
      case 3:
        sun(ctx);
        break;
      case 4:
        star2(ctx);
        break;
      case 5:
        moon(ctx);
        break;
      case 6:
        sparkle(ctx);
        break;
      case 7:
        snowflake(ctx);
        break;
      case 8:
        palette(ctx);
        break;
      case 9:
        flame(ctx);
        break;
      case 10:
        cloud(ctx);
        break;
      case 11:
        diamond(ctx);
        break;
      case 12:
        cookie(ctx);
        break;
      case 13:
        bolt(ctx);
        break;
      case 14:
        night(ctx);
        break;
      default:
        grass(ctx);
        break;
    }
    ctx.restore();
  }
  function heart(ctx) {
    ctx.beginPath();
    ctx.moveTo(0.5, 0.84);
    ctx.bezierCurveTo(0.16, 0.62, 0.08, 0.4, 0.2, 0.27);
    ctx.bezierCurveTo(0.31, 0.15, 0.46, 0.2, 0.5, 0.32);
    ctx.bezierCurveTo(0.54, 0.2, 0.69, 0.15, 0.8, 0.27);
    ctx.bezierCurveTo(0.92, 0.4, 0.84, 0.62, 0.5, 0.84);
    ctx.closePath();
    ctx.fill();
  }
  function drop(ctx) {
    ctx.beginPath();
    ctx.moveTo(0.5, 0.08);
    ctx.bezierCurveTo(0.36, 0.3, 0.2, 0.48, 0.2, 0.63);
    ctx.bezierCurveTo(0.2, 0.8, 0.33, 0.91, 0.5, 0.91);
    ctx.bezierCurveTo(0.67, 0.91, 0.8, 0.8, 0.8, 0.63);
    ctx.bezierCurveTo(0.8, 0.48, 0.64, 0.3, 0.5, 0.08);
    ctx.closePath();
    ctx.fill();
  }
  function leaf(ctx) {
    ctx.beginPath();
    ctx.moveTo(0.18, 0.82);
    ctx.bezierCurveTo(0.14, 0.42, 0.38, 0.16, 0.84, 0.16);
    ctx.bezierCurveTo(0.86, 0.62, 0.58, 0.86, 0.18, 0.82);
    ctx.closePath();
    ctx.fill();
  }
  function sun(ctx) {
    ctx.beginPath();
    ctx.arc(0.5, 0.5, 0.19, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 0.07;
    for (let i = 0; i < 8; i++) {
      const angle = i * Math.PI / 4;
      const inner = 0.29;
      const outer = 0.44;
      ctx.beginPath();
      ctx.moveTo(0.5 + Math.cos(angle) * inner, 0.5 + Math.sin(angle) * inner);
      ctx.lineTo(0.5 + Math.cos(angle) * outer, 0.5 + Math.sin(angle) * outer);
      ctx.stroke();
    }
  }
  function star2(ctx) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const radius = i % 2 === 0 ? 0.43 : 0.19;
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      const x = 0.5 + Math.cos(angle) * radius;
      const y = 0.52 + Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }
  function moon(ctx) {
    ctx.beginPath();
    ctx.arc(0.5, 0.5, 0.36, 0.35, Math.PI * 1.78);
    ctx.quadraticCurveTo(0.42, 0.45, 0.5 + Math.cos(0.35) * 0.36, 0.5 + Math.sin(0.35) * 0.36);
    ctx.closePath();
    ctx.fill();
  }
  function sparkle(ctx) {
    ctx.beginPath();
    ctx.moveTo(0.5, 0.05);
    ctx.quadraticCurveTo(0.56, 0.4, 0.92, 0.5);
    ctx.quadraticCurveTo(0.56, 0.6, 0.5, 0.95);
    ctx.quadraticCurveTo(0.44, 0.6, 0.08, 0.5);
    ctx.quadraticCurveTo(0.44, 0.4, 0.5, 0.05);
    ctx.closePath();
    ctx.fill();
  }
  function snowflake(ctx) {
    ctx.lineWidth = 0.06;
    for (let i = 0; i < 3; i++) {
      const angle = i * Math.PI / 3;
      const dx = Math.cos(angle);
      const dy = Math.sin(angle);
      ctx.beginPath();
      ctx.moveTo(0.5 - dx * 0.4, 0.5 - dy * 0.4);
      ctx.lineTo(0.5 + dx * 0.4, 0.5 + dy * 0.4);
      ctx.stroke();
      for (const sign of [-1, 1]) {
        for (const along of [0.22, 0.31]) {
          const bx = 0.5 + dx * along * sign;
          const by = 0.5 + dy * along * sign;
          const branch = 0.12;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx - dy * branch, by + dx * branch);
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + dy * branch, by - dx * branch);
          ctx.stroke();
        }
      }
    }
  }
  function palette(ctx) {
    ctx.lineWidth = 0.07;
    ctx.beginPath();
    ctx.arc(0.5, 0.5, 0.4, -0.2, 1.9);
    ctx.stroke();
    for (const [x, y] of [
      [0.33, 0.36],
      [0.52, 0.28],
      [0.31, 0.6]
    ]) {
      ctx.beginPath();
      ctx.arc(x, y, 0.07, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(0.73, 0.66, 0.09, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0.5, 0.5, 0.16, 0.3, 1.35);
    ctx.stroke();
  }
  function flame(ctx) {
    ctx.beginPath();
    ctx.moveTo(0.5, 0.06);
    ctx.bezierCurveTo(0.6, 0.3, 0.8, 0.42, 0.78, 0.64);
    ctx.bezierCurveTo(0.76, 0.84, 0.64, 0.94, 0.5, 0.94);
    ctx.bezierCurveTo(0.33, 0.94, 0.22, 0.81, 0.23, 0.62);
    ctx.bezierCurveTo(0.24, 0.47, 0.37, 0.39, 0.41, 0.24);
    ctx.bezierCurveTo(0.44, 0.35, 0.48, 0.38, 0.5, 0.41);
    ctx.bezierCurveTo(0.53, 0.3, 0.51, 0.17, 0.5, 0.06);
    ctx.closePath();
    ctx.fill();
  }
  function cloud(ctx) {
    ctx.beginPath();
    ctx.arc(0.34, 0.56, 0.2, Math.PI * 0.85, Math.PI * 1.95);
    ctx.arc(0.53, 0.46, 0.25, Math.PI * 1.05, Math.PI * 1.85);
    ctx.arc(0.72, 0.58, 0.18, Math.PI * 1.3, Math.PI * 0.4);
    ctx.quadraticCurveTo(0.7, 0.78, 0.5, 0.78);
    ctx.quadraticCurveTo(0.25, 0.78, 0.16, 0.68);
    ctx.closePath();
    ctx.fill();
  }
  function diamond(ctx) {
    ctx.beginPath();
    ctx.moveTo(0.5, 0.08);
    ctx.lineTo(0.86, 0.38);
    ctx.lineTo(0.5, 0.92);
    ctx.lineTo(0.14, 0.38);
    ctx.closePath();
    ctx.fill();
  }
  function cookie(ctx) {
    ctx.beginPath();
    ctx.arc(0.5, 0.5, 0.4, -0.55, Math.PI + 0.75);
    ctx.quadraticCurveTo(0.86, 0.36, 0.68, 0.42);
    ctx.quadraticCurveTo(0.82, 0.58, 0.72, 0.72);
    ctx.closePath();
    ctx.fill();
  }
  function bolt(ctx) {
    ctx.beginPath();
    ctx.moveTo(0.58, 0.04);
    ctx.lineTo(0.2, 0.56);
    ctx.lineTo(0.44, 0.56);
    ctx.lineTo(0.36, 0.96);
    ctx.lineTo(0.8, 0.4);
    ctx.lineTo(0.54, 0.4);
    ctx.closePath();
    ctx.fill();
  }
  function night(ctx) {
    ctx.beginPath();
    ctx.arc(0.44, 0.55, 0.3, 0.35, Math.PI * 1.85);
    ctx.arc(0.56, 0.48, 0.26, Math.PI * 1.55, Math.PI * 0.35, false);
    ctx.closePath();
    ctx.fill();
    drawFourPointStar(ctx, 0.75, 0.22, 0.12);
  }
  function drawFourPointStar(ctx, cx, cy, r) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.quadraticCurveTo(cx + r * 0.18, cy - r * 0.18, cx + r, cy);
    ctx.quadraticCurveTo(cx + r * 0.18, cy + r * 0.18, cx, cy + r);
    ctx.quadraticCurveTo(cx - r * 0.18, cy + r * 0.18, cx - r, cy);
    ctx.quadraticCurveTo(cx - r * 0.18, cy - r * 0.18, cx, cy - r);
    ctx.closePath();
    ctx.fill();
  }
  function grass(ctx) {
    ctx.lineWidth = 0.075;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0.5, 0.92);
    ctx.quadraticCurveTo(0.52, 0.55, 0.48, 0.18);
    ctx.moveTo(0.5, 0.92);
    ctx.quadraticCurveTo(0.28, 0.6, 0.2, 0.32);
    ctx.moveTo(0.5, 0.92);
    ctx.quadraticCurveTo(0.74, 0.62, 0.82, 0.4);
    ctx.moveTo(0.5, 0.92);
    ctx.quadraticCurveTo(0.4, 0.68, 0.34, 0.56);
    ctx.stroke();
  }

  // src/screens/level_select.ts
  var LevelSelectScreen = class {
    constructor() {
      this.name = "level-select";
      this.hits = new HitList();
      this.scroll = new ScrollArea();
      this.pendingScroll = true;
    }
    onShow() {
      this.pendingScroll = true;
    }
    render(ctx, app) {
      var _a2;
      const m = app.platform.metrics;
      const theme = app.theme;
      const progress = app.storage.getProgress();
      const stars = app.storage.getAllStars();
      const currentLevel = progress.currentLevel;
      const highest = progress.highestLevelCompleted;
      const totalLevels = currentLevel + 10;
      const headerTop = m.safeTop + 10;
      drawIconButton(ctx, theme, 18, headerTop, 40, "back", { color: theme.text });
      drawText(ctx, app.t("levelsTitle"), m.width / 2, headerTop + 20, {
        size: 24,
        weight: 900,
        color: theme.text,
        align: "center",
        maxWidth: m.width - 140,
        uppercase: true
      });
      drawText(
        ctx,
        app.t("levelPill", { level: currentLevel }),
        m.width - 18,
        headerTop + 20,
        {
          size: 11,
          weight: 700,
          color: theme.accent,
          align: "right",
          maxWidth: 90
        }
      );
      const padding = 18;
      const gap = 11;
      const cardSize = Math.max(48, (m.width - padding * 2 - gap * 3) / 4);
      const step = cardSize + gap;
      const gridTop = headerTop + 56;
      const bottom = m.height - m.safeBottom - 12;
      const rows = Math.ceil(totalLevels / 4);
      const contentHeight = rows * step - gap + 10;
      this.scroll.configure(gridTop, bottom);
      this.scroll.setContent(contentHeight);
      if (this.pendingScroll) {
        const currentRow = Math.floor((currentLevel - 1) / 4);
        this.scroll.offset = Math.max(0, Math.min(this.scroll.maxOffset, currentRow * step - 6));
        this.pendingScroll = false;
      }
      const firstRow = Math.max(0, Math.floor(this.scroll.offset / step) - 1);
      const lastRow = Math.min(rows - 1, Math.ceil((this.scroll.offset + (bottom - gridTop)) / step) + 1);
      this.hits.reset();
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, gridTop, m.width, bottom - gridTop);
      ctx.clip();
      for (let row = firstRow; row <= lastRow; row++) {
        for (let col = 0; col < 4; col++) {
          const level = row * 4 + col + 1;
          if (level > totalLevels) break;
          const x = padding + col * step;
          const y = gridTop + row * step - this.scroll.offset;
          if (y + cardSize < gridTop - 2 || y > bottom + 2) continue;
          const isCompleted = level <= highest;
          const isCurrent = level === currentLevel;
          const isLocked = level > currentLevel;
          const cardX = x;
          const cardY = y;
          const cardW = cardSize;
          const cardH = cardSize;
          if (isCurrent) {
            ctx.save();
            ctx.shadowColor = theme.accentGlow;
            ctx.shadowBlur = 12;
            fillRoundRect(ctx, cardX, cardY, cardW, cardH, 12, theme.surfaceSolid);
            ctx.restore();
          } else {
            fillRoundRect(
              ctx,
              cardX,
              cardY,
              cardW,
              cardH,
              12,
              isLocked ? "rgba(20,20,26,0.7)" : theme.surface
            );
          }
          strokeRoundRect(
            ctx,
            cardX,
            cardY,
            cardW,
            cardH,
            12,
            isCurrent ? theme.accent : isCompleted ? "rgba(134,239,77,0.28)" : theme.border,
            isCurrent ? 1.8 : 1
          );
          if (isLocked) {
            drawIcon(ctx, "lock", cardX + cardW / 2 - 9, cardY + cardH / 2 - 9, 18, theme.faint);
          } else {
            const numberSize = isCurrent ? 25 : 20;
            drawText(ctx, String(level), cardX + cardW / 2, cardY + cardH / 2 - (isCompleted ? 8 : 0), {
              size: numberSize,
              weight: 800,
              color: isCurrent ? theme.accent : isCompleted ? theme.text : theme.subtext,
              align: "center",
              maxWidth: cardW - 8
            });
            if (isCompleted) {
              const starCount = (_a2 = stars[String(level)]) != null ? _a2 : 3;
              drawStars(
                ctx,
                cardX + cardW / 2,
                cardY + cardH - 18,
                starCount,
                9,
                1,
                theme.accent,
                "rgba(255,255,255,0.18)"
              );
            }
          }
          if (!isLocked) {
            this.hits.add(`level-${level}`, cardX, cardY, cardW, cardH, () => app.startLevel(level));
          }
        }
      }
      ctx.restore();
      this.hits.add("level-back", 18, headerTop, 40, 40, () => app.back());
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
    onDragStart(x, y) {
      this.scroll.start(y);
    }
    onDragMove(_x, y) {
      this.scroll.move(y);
    }
    onDragEnd() {
      this.scroll.end();
    }
  };

  // src/domain/room_code.ts
  function encodeRoomCode(difficulty, seed) {
    const index = difficultyIndex(difficulty);
    const safeSeed = Math.max(0, Math.min(4294967295, Math.floor(seed)));
    return `${index}-${safeSeed}`;
  }
  function decodeRoomCode(raw) {
    if (typeof raw !== "string") return null;
    const clean = raw.trim();
    const match = /^(\d{1,2})\s*-\s*(\d{1,10})$/.exec(clean);
    if (!match) return null;
    const index = Number(match[1]);
    const seed = Number(match[2]);
    if (!Number.isInteger(index) || index < 0 || index >= DIFFICULTIES.length) return null;
    if (!Number.isSafeInteger(seed) || seed < 0 || seed > 4294967295) return null;
    return { difficulty: DIFFICULTIES[index].id, seed };
  }

  // src/screens/multiplayer.ts
  var MultiplayerScreen = class {
    constructor() {
      this.name = "multiplayer";
      this.hits = new HitList();
      this.scroll = new ScrollArea();
      this.difficulty = "Easy";
      this.seed = createRandomSeed();
      this.codeInput = "";
      this.focused = false;
    }
    render(ctx, app) {
      const m = app.platform.metrics;
      const theme = app.theme;
      const headerTop = m.safeTop + 10;
      drawIconButton(ctx, theme, 18, headerTop, 40, "back", { color: theme.text });
      drawText(ctx, app.t("challengeTitle"), m.width / 2, headerTop + 20, {
        size: 23,
        weight: 900,
        color: theme.text,
        align: "center",
        maxWidth: m.width - 140,
        uppercase: true
      });
      const top = headerTop + 56;
      const bottom = m.height - m.safeBottom - 12;
      const contentX = 20;
      const contentW = m.width - 40;
      this.scroll.configure(top, bottom);
      this.scroll.setContent(596);
      this.hits.reset();
      const visible = (y2, h) => y2 + h >= top && y2 <= bottom;
      const addHit = (id, x, y2, w, h, action) => {
        if (visible(y2, h)) this.hits.add(id, x, y2, w, h, action);
      };
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, top, m.width, bottom - top);
      ctx.clip();
      let y = top - this.scroll.offset + 4;
      const intro = wrapText(ctx, app.t("challengeIntro"), contentW, 12, 500, false);
      drawWrappedText(ctx, app.t("challengeIntro"), contentX, y, contentW, {
        size: 12,
        weight: 500,
        color: theme.subtext,
        lineHeight: 18,
        display: false
      });
      y += intro.length * 18 + 14;
      drawSectionHeader(ctx, theme, contentX, y, contentW, app.t("createRoom"));
      y += 24;
      const chipGap = 8;
      const chipW = (contentW - chipGap * 2) / 3;
      const chipH = 36;
      DIFFICULTIES.forEach((difficulty, index) => {
        const col = index % 3;
        const row = Math.floor(index / 3);
        const cx = contentX + col * (chipW + chipGap);
        const cy = y + row * (chipH + chipGap);
        drawChip(
          ctx,
          theme,
          { x: cx, y: cy, w: chipW, h: chipH },
          app.t(difficulty.labelKey),
          this.difficulty === difficulty.id,
          11
        );
        addHit(`mp-diff-${index}`, cx, cy, chipW, chipH, () => {
          this.difficulty = difficulty.id;
        });
      });
      y += 2 * (chipH + chipGap) + 6;
      const cardH = 82;
      fillRoundRect(ctx, contentX, y, contentW, cardH, 14, theme.surface);
      strokeRoundRect(ctx, contentX, y, contentW, cardH, 14, theme.border, 1);
      drawText(ctx, app.t("roomCode"), contentX + 16, y + 20, {
        size: 10,
        weight: 800,
        color: theme.subtext,
        maxWidth: 120,
        uppercase: true
      });
      const code = encodeRoomCode(this.difficulty, this.seed);
      drawText(ctx, code, contentX + 16, y + 48, {
        size: 24,
        weight: 800,
        color: theme.text,
        maxWidth: contentW - 120
      });
      drawIcon(ctx, "refresh", contentX + contentW - 70, y + 25, 16, theme.text);
      drawIcon(ctx, "copy", contentX + contentW - 34, y + 25, 16, theme.accent);
      addHit("mp-refresh", contentX + contentW - 84, y + 12, 40, 40, () => {
        this.seed = createRandomSeed();
      });
      addHit("mp-copy", contentX + contentW - 46, y + 12, 40, 40, async () => {
        const ok = await app.platform.setClipboardText(code);
        app.showToast(app.t(ok ? "roomCodeCopied" : "clipboardUnavailable"));
      });
      y += cardH + 12;
      drawButton(ctx, theme, { x: contentX, y, w: contentW, h: 46 }, app.t("playThisPuzzle"), {
        kind: "primary",
        fontSize: 14,
        icon: "play"
      });
      addHit("mp-play", contentX, y, contentW, 46, () => {
        app.platform.hideKeyboard();
        app.startRandom(this.difficulty, this.seed);
      });
      y += 62;
      drawDivider(ctx, contentX, y, contentW);
      y += 22;
      drawSectionHeader(ctx, theme, contentX, y, contentW, app.t("joinRoom"));
      y += 26;
      const inputH = 50;
      ctx.fillStyle = this.focused ? theme.surfaceRaised : theme.surface;
      roundRectPath(ctx, contentX, y, contentW, inputH, 13);
      ctx.fill();
      ctx.strokeStyle = this.focused ? theme.accent : theme.border;
      ctx.lineWidth = this.focused ? 1.4 : 1;
      ctx.stroke();
      const hint = app.t("enterCodeHint", { code });
      const value = this.codeInput.length > 0 ? this.codeInput : hint;
      drawText(ctx, ellipsize(ctx, value, contentW - 80, 14, 600, false), contentX + 14, y + 25, {
        size: 14,
        weight: 600,
        color: this.codeInput.length > 0 ? theme.text : theme.faint,
        maxWidth: contentW - 80,
        display: false
      });
      drawIcon(ctx, "paste", contentX + contentW - 32, y + 17, 16, theme.subtext);
      if (this.focused && Math.floor(app.platform.now() / 450) % 2 === 0) {
        const textW = this.codeInput.length > 0 ? measure(ctx, this.codeInput, 14, 600, false) : 0;
        ctx.fillStyle = theme.accent;
        ctx.fillRect(contentX + 14 + textW + 1, y + 17, 1.4, 18);
      }
      addHit("mp-input", contentX, y, contentW - 44, inputH, () => this.openKeyboard(app));
      addHit("mp-paste", contentX + contentW - 44, y, 40, inputH, async () => {
        const clipboard = await app.platform.getClipboardText();
        if (clipboard === null) {
          app.showToast(app.t("clipboardUnavailable"));
          return;
        }
        this.codeInput = clipboard.trim();
        this.focused = false;
      });
      y += inputH + 10;
      drawButton(ctx, theme, { x: contentX, y, w: contentW, h: 46 }, app.t("joinPuzzle"), {
        kind: "secondary",
        fontSize: 14,
        icon: "user"
      });
      addHit("mp-join", contentX, y, contentW, 46, () => {
        const decoded = decodeRoomCode(this.codeInput);
        if (!decoded) {
          app.showToast(app.t("invalidRoomCode"));
          return;
        }
        app.platform.hideKeyboard();
        this.focused = false;
        app.startRandom(decoded.difficulty, decoded.seed);
      });
      y += 62;
      drawText(ctx, app.t("samePuzzleNote"), contentX, y, {
        size: 11,
        weight: 500,
        color: theme.faint,
        maxWidth: contentW,
        display: false
      });
      drawText(ctx, app.t("roomCodeHint"), contentX, y + 20, {
        size: 10,
        weight: 500,
        color: theme.faint,
        maxWidth: contentW,
        display: false
      });
      ctx.restore();
      this.hits.add("mp-back", 18, headerTop, 40, 40, () => {
        app.platform.hideKeyboard();
        app.back();
      });
    }
    openKeyboard(app) {
      this.focused = true;
      app.platform.showKeyboard(
        { defaultValue: this.codeInput, maxLength: 24 },
        {
          input: (value) => {
            this.codeInput = value;
          },
          confirm: () => {
            app.platform.hideKeyboard();
            this.focused = false;
          },
          complete: () => {
            this.focused = false;
          }
        }
      );
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
    onDragStart(_x, y) {
      this.scroll.start(y);
    }
    onDragMove(_x, y) {
      this.scroll.move(y);
    }
    onDragEnd() {
      this.scroll.end();
    }
    onHide(app) {
      app.platform.hideKeyboard();
    }
  };

  // src/screens/modals.ts
  var DialogModal = class {
    constructor(options) {
      this.name = "dialog";
      this.hits = new HitList();
      var _a2, _b2, _c2;
      this.title = options.title;
      this.message = (_a2 = options.message) != null ? _a2 : "";
      this.icon = options.icon;
      this.iconColor = options.iconColor;
      this.buttons = (_b2 = options.buttons) != null ? _b2 : [{ label: "OK", kind: "primary" }];
      this.extraHeight = (_c2 = options.extraHeight) != null ? _c2 : 0;
      this.renderExtra = options.renderExtra;
    }
    render(ctx, app) {
      var _a2, _b2, _c2, _d, _e;
      const metrics = app.platform.metrics;
      const panelW = Math.min(342, metrics.width - 36);
      const padding = 22;
      const messageWidth = panelW - padding * 2;
      const lines = this.message ? wrapText(ctx, this.message, messageWidth, 13, 500, false) : [];
      const iconH = this.icon ? 58 : 0;
      const panelH = padding + iconH + (this.icon ? 12 : 0) + 30 + (lines.length > 0 ? lines.length * 19 + 8 : 0) + this.extraHeight + (this.extraHeight > 0 ? 10 : 0) + this.buttons.length * 46 + Math.max(0, this.buttons.length - 1) * 10 + padding;
      const x = (metrics.width - panelW) / 2;
      const y = Math.max(metrics.safeTop + 12, (metrics.height - panelH) / 2);
      drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });
      let cursor = y + padding;
      if (this.icon) {
        ctx.fillStyle = cssColor((_b2 = parseHexColor((_a2 = this.iconColor) != null ? _a2 : app.theme.accent)) != null ? _b2 : 8843085, 0.12);
        ctx.beginPath();
        ctx.arc(x + panelW / 2, cursor + 23, 23, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = cssColor((_d = parseHexColor((_c2 = this.iconColor) != null ? _c2 : app.theme.accent)) != null ? _d : 8843085, 0.35);
        ctx.lineWidth = 1.2;
        ctx.stroke();
        drawIcon(
          ctx,
          this.icon,
          x + panelW / 2 - 11,
          cursor + 12,
          22,
          (_e = this.iconColor) != null ? _e : app.theme.accent
        );
        cursor += iconH + 12;
      }
      drawText(ctx, this.title, x + panelW / 2, cursor + 14, {
        size: 21,
        weight: 900,
        color: app.theme.text,
        align: "center",
        maxWidth: panelW - 30,
        uppercase: true
      });
      cursor += 30;
      if (lines.length > 0) {
        drawWrappedText(ctx, this.message, x + padding, cursor, messageWidth, {
          size: 13,
          weight: 500,
          color: app.theme.subtext,
          align: "center",
          lineHeight: 19,
          display: false
        });
        cursor += lines.length * 19 + 8;
      }
      if (this.renderExtra) {
        this.renderExtra(ctx, app, x + padding, cursor, panelW - padding * 2);
        cursor += this.extraHeight + 10;
      }
      this.hits.reset();
      const buttonW = panelW - padding * 2;
      this.buttons.forEach((button, index) => {
        var _a3;
        const by = cursor + index * 56;
        drawButton(
          ctx,
          app.theme,
          { x: x + padding, y: by, w: buttonW, h: 46 },
          button.label,
          { kind: (_a3 = button.kind) != null ? _a3 : index === 0 ? "primary" : "secondary" }
        );
        this.hits.add(`dialog-${index}`, x + padding, by, buttonW, 46, () => {
          var _a4;
          if (!button.keepOpen) app.closeModal();
          (_a4 = button.onClick) == null ? void 0 : _a4.call(button);
        });
      });
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
  };
  var GameModesModal = class {
    constructor() {
      this.name = "game-modes";
      this.hits = new HitList();
    }
    render(ctx, app) {
      const m = app.platform.metrics;
      const panelW = Math.min(336, m.width - 36);
      const buttons = [
        {
          label: app.t("selectLevel"),
          icon: "play",
          action: () => app.navigate(new LevelSelectScreen())
        },
        {
          label: app.t("randomPuzzle"),
          icon: "refresh",
          action: () => app.openRandomDifficulty()
        },
        {
          label: app.t("challengeMode"),
          icon: "user",
          action: () => app.navigate(new MultiplayerScreen())
        }
      ];
      const panelH = 72 + buttons.length * 56 + 52;
      const x = (m.width - panelW) / 2;
      const y = Math.max(m.safeTop + 24, (m.height - panelH) / 2);
      drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });
      drawText(ctx, app.t("gameModesTitle"), x + panelW / 2, y + 36, {
        size: 22,
        weight: 900,
        color: app.theme.text,
        align: "center",
        uppercase: true
      });
      this.hits.reset();
      buttons.forEach((button, index) => {
        const by = y + 64 + index * 56;
        drawButton(ctx, app.theme, { x: x + 20, y: by, w: panelW - 40, h: 46 }, button.label, {
          kind: "secondary",
          icon: button.icon
        });
        this.hits.add(`mode-${index}`, x + 20, by, panelW - 40, 46, () => {
          app.closeModal();
          button.action();
        });
      });
      drawButton(ctx, app.theme, { x: x + 20, y: y + panelH - 52, w: panelW - 40, h: 36 }, app.t("cancel"), {
        kind: "ghost",
        fontSize: 13
      });
      this.hits.add("mode-cancel", x + 20, y + panelH - 52, panelW - 40, 36, () => app.closeModal());
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
  };
  var RandomDifficultyModal = class {
    constructor() {
      this.name = "random-difficulty";
      this.hits = new HitList();
    }
    render(ctx, app) {
      const m = app.platform.metrics;
      const panelW = Math.min(340, m.width - 36);
      const rowH = 60;
      const panelH = 92 + DIFFICULTIES.length * (rowH + 8) + 38;
      const x = (m.width - panelW) / 2;
      const y = Math.max(m.safeTop + 16, (m.height - panelH) / 2);
      drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });
      drawText(ctx, app.t("randomDifficultyTitle"), x + 20, y + 34, {
        size: 21,
        weight: 900,
        color: app.theme.text,
        maxWidth: panelW - 40,
        uppercase: true
      });
      drawText(ctx, app.t("randomSubtitle"), x + 20, y + 60, {
        size: 12,
        weight: 500,
        color: app.theme.subtext,
        maxWidth: panelW - 40,
        display: false
      });
      this.hits.reset();
      DIFFICULTIES.forEach((difficulty, index) => {
        const ry = y + 82 + index * (rowH + 8);
        fillRoundRect(ctx, x + 16, ry, panelW - 32, rowH, 14, app.theme.surfaceRaised);
        strokeRoundRect(ctx, x + 16, ry, panelW - 32, rowH, 14, app.theme.border, 1);
        drawText(ctx, app.t(difficulty.labelKey), x + 32, ry + 22, {
          size: 16,
          weight: 800,
          color: app.theme.text,
          uppercase: true
        });
        drawText(
          ctx,
          app.t("colorCapacity", { colors: difficulty.colorCount, capacity: difficulty.capacity }),
          x + 32,
          ry + 42,
          { size: 11, weight: 500, color: app.theme.subtext, display: false }
        );
        drawIcon(ctx, "chevronRight", x + panelW - 42, ry + rowH / 2 - 7, 14, app.theme.accent);
        this.hits.add(`diff-${index}`, x + 16, ry, panelW - 32, rowH, () => {
          app.closeModal();
          app.startRandom(difficulty.id, createRandomSeed());
        });
      });
      drawButton(ctx, app.theme, { x: x + 16, y: y + panelH - 44, w: panelW - 32, h: 32 }, app.t("cancel"), {
        kind: "ghost",
        fontSize: 13
      });
      this.hits.add("diff-cancel", x + 16, y + panelH - 44, panelW - 32, 32, () => app.closeModal());
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
  };
  var LanguageModal = class {
    constructor() {
      this.name = "language";
      this.hits = new HitList();
    }
    render(ctx, app) {
      const m = app.platform.metrics;
      const panelW = Math.min(320, m.width - 40);
      const panelH = 96 + 3 * 52;
      const x = (m.width - panelW) / 2;
      const y = (m.height - panelH) / 2;
      drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 18 });
      drawText(ctx, app.t("chooseLanguage"), x + panelW / 2, y + 34, {
        size: 20,
        weight: 900,
        align: "center",
        color: app.theme.text,
        uppercase: true
      });
      this.hits.reset();
      const options = [
        { code: "zh", label: app.t("localeZh") },
        { code: "en", label: app.t("localeEn") },
        { code: "de", label: app.t("localeDe") }
      ];
      const current = app.locale;
      options.forEach((option, index) => {
        const ry = y + 70 + index * 52;
        fillRoundRect(ctx, x + 16, ry, panelW - 32, 44, 12, current === option.code ? app.theme.accentSoft : app.theme.surfaceRaised);
        strokeRoundRect(
          ctx,
          x + 16,
          ry,
          panelW - 32,
          44,
          12,
          current === option.code ? app.theme.accent : app.theme.border,
          current === option.code ? 1.4 : 1
        );
        drawText(ctx, option.label, x + 32, ry + 22, {
          size: 15,
          weight: 700,
          color: current === option.code ? app.theme.accent : app.theme.text,
          maxWidth: panelW - 80
        });
        if (current === option.code) {
          drawIcon(ctx, "check", x + panelW - 44, ry + 14, 16, app.theme.accent);
        }
        this.hits.add(`lang-${option.code}`, x + 16, ry, panelW - 32, 44, () => {
          app.storage.updateSettings({ locale: option.code });
          app.refreshTheme();
          app.closeModal();
          app.showToast(app.t("languageChanged"));
        });
      });
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
  };
  var AVATAR_EMOJIS = ["\u{1F9EA}", "\u{1F9EC}", "\u{1F4A7}", "\u{1F3A8}", "\u{1F52E}", "\u{1F31F}", "\u{1F525}", "\u{1F3C6}", "\u{1F47E}", "\u{1F680}"];
  var ProfileModal = class {
    constructor() {
      this.name = "profiles";
      this.hits = new HitList();
      this.scroll = new ScrollArea();
    }
    render(ctx, app) {
      const m = app.platform.metrics;
      const profiles = app.storage.getProfiles();
      const activeId = app.storage.getActiveProfile().id;
      const panelW = Math.min(342, m.width - 36);
      const visibleRows = Math.min(4, Math.max(1, profiles.length));
      const listH = visibleRows * 58;
      const panelH = 84 + listH + 116;
      const x = (m.width - panelW) / 2;
      const y = Math.max(m.safeTop + 18, (m.height - panelH) / 2);
      drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });
      drawText(ctx, app.t("selectProfileTitle"), x + panelW / 2, y + 34, {
        size: 21,
        weight: 900,
        color: app.theme.text,
        align: "center",
        uppercase: true
      });
      const viewportTop = y + 56;
      const viewportBottom = viewportTop + listH;
      this.scroll.configure(viewportTop, viewportBottom);
      this.scroll.setContent(profiles.length * 58);
      this.hits.reset();
      ctx.save();
      ctx.beginPath();
      ctx.rect(x + 12, viewportTop, panelW - 24, listH);
      ctx.clip();
      profiles.forEach((profile, index) => {
        const rowY = viewportTop + index * 58 - this.scroll.offset;
        if (rowY + 52 < viewportTop || rowY > viewportBottom) return;
        const isActive = profile.id === activeId;
        fillRoundRect(
          ctx,
          x + 14,
          rowY,
          panelW - 28,
          52,
          12,
          isActive ? app.theme.accentSoft : app.theme.surfaceRaised
        );
        strokeRoundRect(
          ctx,
          x + 14,
          rowY,
          panelW - 28,
          52,
          12,
          isActive ? app.theme.accent : app.theme.border,
          isActive ? 1.4 : 1
        );
        ctx.fillStyle = "rgba(0,0,0,0.2)";
        ctx.beginPath();
        ctx.arc(x + 40, rowY + 26, 17, 0, Math.PI * 2);
        ctx.fill();
        drawText(ctx, profile.avatarEmoji, x + 40, rowY + 26, { size: 18, align: "center", display: false });
        drawText(ctx, profile.name, x + 64, rowY + 22, {
          size: 14,
          weight: 700,
          color: app.theme.text,
          maxWidth: panelW - 170
        });
        drawText(ctx, isActive ? app.t("profileActive") : "", x + 64, rowY + 38, {
          size: 10,
          weight: 500,
          color: isActive ? app.theme.accent : app.theme.subtext,
          maxWidth: panelW - 170,
          display: false
        });
        const editX = x + panelW - 82;
        const deleteX = x + panelW - 48;
        drawIcon(ctx, "edit", editX, rowY + 17, 16, app.theme.subtext);
        drawIcon(ctx, "trash", deleteX, rowY + 17, 16, profiles.length > 1 ? app.theme.danger : app.theme.faint);
        if (isActive) {
          drawIcon(ctx, "check", x + panelW - 108, rowY + 18, 14, app.theme.accent);
        }
        this.hits.add(`profile-switch-${index}`, x + 14, rowY, panelW - 120, 52, () => {
          if (!isActive) {
            app.storage.switchProfile(profile.id);
            app.refreshTheme();
            app.closeModal();
          }
        });
        this.hits.add(`profile-edit-${index}`, editX - 8, rowY + 10, 32, 32, () => {
          app.closeModal();
          app.showModal(new ProfileEditorModal(profile));
        });
        this.hits.add(`profile-delete-${index}`, deleteX - 8, rowY + 10, 32, 32, () => {
          const deleted = app.storage.deleteProfile(profile.id);
          if (deleted) {
            app.refreshTheme();
            app.showToast(app.t("profileDeleted"));
          } else {
            app.showToast(app.t("cannotDeleteLast"));
          }
        });
      });
      ctx.restore();
      drawDivider(ctx, x + 20, viewportBottom + 6, panelW - 40);
      const createY = viewportBottom + 18;
      drawButton(
        ctx,
        app.theme,
        { x: x + 20, y: createY, w: panelW - 40, h: 44 },
        app.t("createNewProfile"),
        { kind: "primary", fontSize: 14 }
      );
      this.hits.add("profile-create", x + 20, createY, panelW - 40, 44, () => {
        app.closeModal();
        app.showModal(new ProfileEditorModal(null));
      });
      drawButton(
        ctx,
        app.theme,
        { x: x + 20, y: createY + 54, w: panelW - 40, h: 34 },
        app.t("cancel"),
        { kind: "ghost", fontSize: 13 }
      );
      this.hits.add("profile-cancel", x + 20, createY + 54, panelW - 40, 34, () => app.closeModal());
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
    onDragStart(x, y) {
      this.scroll.start(y);
    }
    onDragMove(_x, y) {
      this.scroll.move(y);
    }
    onDragEnd() {
      this.scroll.end();
    }
    onHide(app) {
      app.platform.hideKeyboard();
    }
  };
  var ProfileEditorModal = class {
    constructor(existing) {
      this.name = "profile-editor";
      this.hits = new HitList();
      this.focused = false;
      var _a2, _b2;
      this.existing = existing;
      this.profileName = (_a2 = existing == null ? void 0 : existing.name) != null ? _a2 : "";
      this.emoji = (_b2 = existing == null ? void 0 : existing.avatarEmoji) != null ? _b2 : AVATAR_EMOJIS[0];
    }
    render(ctx, app) {
      const m = app.platform.metrics;
      const panelW = Math.min(336, m.width - 36);
      const panelH = 392;
      const x = (m.width - panelW) / 2;
      const y = Math.max(m.safeTop + 12, m.height - m.safeBottom - panelH - 16);
      drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });
      drawText(ctx, app.t("cancel"), x + 20, y + 30, {
        size: 13,
        weight: 700,
        color: app.theme.subtext,
        maxWidth: 80
      });
      drawText(ctx, this.existing ? app.t("editProfile") : app.t("createProfile"), x + panelW / 2, y + 30, {
        size: 19,
        weight: 900,
        align: "center",
        color: app.theme.text,
        maxWidth: panelW - 150,
        uppercase: true
      });
      drawText(ctx, app.t("save"), x + panelW - 20, y + 30, {
        size: 13,
        weight: 800,
        color: app.theme.accent,
        align: "right",
        maxWidth: 80
      });
      const inputY = y + 60;
      const inputX = x + 20;
      const inputW = panelW - 40;
      ctx.fillStyle = this.focused ? app.theme.surfaceRaised : app.theme.surface;
      roundRectPath(ctx, inputX, inputY, inputW, 50, 12);
      ctx.fill();
      ctx.strokeStyle = this.focused ? app.theme.accent : app.theme.border;
      ctx.lineWidth = this.focused ? 1.5 : 1;
      ctx.stroke();
      if (this.profileName.length > 0) {
        drawText(ctx, ellipsize(ctx, this.profileName, inputW - 28, 16, 600, false), inputX + 14, inputY + 25, {
          size: 16,
          weight: 600,
          color: app.theme.text,
          display: false,
          maxWidth: inputW - 28
        });
      } else {
        drawText(ctx, app.t("profileNameHint"), inputX + 14, inputY + 25, {
          size: 14,
          weight: 500,
          color: app.theme.faint,
          maxWidth: inputW - 28,
          display: false
        });
      }
      if (this.focused && Math.floor(app.platform.now() / 450) % 2 === 0) {
        const textW = this.profileName.length > 0 ? measure(ctx, ellipsize(ctx, this.profileName, inputW - 28, 16, 600, false), 16, 600, false) : 0;
        ctx.fillStyle = app.theme.accent;
        ctx.fillRect(inputX + 14 + textW + 1, inputY + 15, 1.5, 20);
      }
      drawText(ctx, app.t("avatarEmoji"), inputX + 2, inputY + 76, {
        size: 11,
        weight: 800,
        color: app.theme.subtext,
        uppercase: true
      });
      this.hits.reset();
      const gridTop = inputY + 94;
      const cellW = (inputW - 8 * 4) / 5;
      AVATAR_EMOJIS.forEach((emoji, index) => {
        const col = index % 5;
        const row = Math.floor(index / 5);
        const ex = inputX + col * (cellW + 8);
        const ey = gridTop + row * 58;
        const selected = this.emoji === emoji;
        ctx.fillStyle = selected ? app.theme.accentSoft : app.theme.surfaceRaised;
        ctx.beginPath();
        ctx.arc(ex + cellW / 2, ey + 24, 23, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = selected ? app.theme.accent : app.theme.border;
        ctx.lineWidth = selected ? 1.6 : 1;
        ctx.stroke();
        drawText(ctx, emoji, ex + cellW / 2, ey + 24, { size: 21, align: "center", display: false });
        this.hits.add(`emoji-${index}`, ex, ey, cellW, 48, () => {
          this.emoji = emoji;
        });
      });
      const footerY = y + panelH - 50;
      drawButton(ctx, app.theme, { x: inputX, y: footerY, w: inputW, h: 40 }, this.existing ? app.t("saveChanges") : app.t("create"), {
        kind: "primary",
        fontSize: 14
      });
      this.hits.add("profile-save", inputX, footerY, inputW, 40, () => this.save(app));
      this.hits.add("profile-input", inputX, inputY, inputW, 50, () => this.focusInput(app));
      this.hits.add("profile-close", x + 12, y + 12, 68, 36, () => {
        app.platform.hideKeyboard();
        app.closeModal();
      });
      this.hits.add("profile-save-top", x + panelW - 80, y + 12, 68, 36, () => this.save(app));
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
    focusInput(app) {
      this.focused = true;
      app.platform.showKeyboard(
        { defaultValue: this.profileName, maxLength: 20 },
        {
          input: (value) => {
            this.profileName = value;
          },
          confirm: () => {
            app.platform.hideKeyboard();
            this.focused = false;
          },
          complete: () => {
            this.focused = false;
          }
        }
      );
    }
    save(app) {
      const name = this.profileName.trim();
      if (!name) {
        app.showToast(app.t("profileNameHint"));
        return;
      }
      app.platform.hideKeyboard();
      if (this.existing) {
        app.storage.updateProfile(this.existing.id, name, this.emoji);
        app.showToast(app.t("profileUpdated"));
      } else {
        app.storage.createProfile(name, this.emoji);
        app.refreshTheme();
        app.showToast(app.t("profileCreated"));
      }
      app.closeModal();
    }
    onHide(app) {
      app.platform.hideKeyboard();
    }
  };
  var AboutModal = class extends DialogModal {
    constructor(app) {
      super({
        title: app.t("aboutTitle"),
        message: `${app.t("aboutBody")}

${app.t("originalProject")}
${app.t("licenseLabel")}
${app.t("offlineNotice")}
${app.t(
          "versionLabel",
          { version: app.version }
        )}`,
        icon: "info",
        iconColor: app.theme.accent,
        buttons: [{ label: app.t("ok"), kind: "primary" }]
      });
    }
  };
  var PRESET_COLORS = [
    "#E53935",
    "#E91E63",
    "#9C27B0",
    "#673AB7",
    "#3F51B5",
    "#2196F3",
    "#03A9F4",
    "#00BCD4",
    "#009688",
    "#4CAF50",
    "#8BC34A",
    "#CDDC39",
    "#FFEB3B",
    "#FFC107",
    "#FF9800",
    "#FF5722",
    "#00E676",
    "#00B0FF",
    "#FF1744",
    "#FFEA00",
    "#D500F9",
    "#8D6E63",
    "#78909C",
    "#FFFFFF"
  ];
  var ColorEditorModal = class {
    constructor(slot, colorHex, iconColor) {
      this.name = "color-editor";
      this.hits = new HitList();
      this.sliderRects = [];
      this.activeSlider = null;
      var _a2, _b2;
      this.slot = slot;
      this.color = (_a2 = parseHexColor(colorHex)) != null ? _a2 : 16777215;
      this.iconColor = (_b2 = normalizeHex(iconColor)) != null ? _b2 : contrastIconColor(this.color);
      this.hsl = rgbToHsl(this.color);
      this.hexText = toHex(this.color).slice(1);
    }
    render(ctx, app) {
      const m = app.platform.metrics;
      const panelW = Math.min(330, m.width - 32);
      const panelH = 474;
      const x = (m.width - panelW) / 2;
      const y = Math.max(m.safeTop + 8, (m.height - panelH) / 2);
      drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });
      this.hits.reset();
      this.sliderRects = [];
      const previewColor = cssColor(this.color, 1);
      ctx.fillStyle = previewColor;
      ctx.beginPath();
      ctx.arc(x + 42, y + 36, 20, 0, Math.PI * 2);
      ctx.fill();
      drawWaterSymbol(ctx, this.slot, x + 42, y + 36, 20, this.iconColor, 0.9);
      drawText(ctx, app.t("customizeColor"), x + 72, y + 28, {
        size: 19,
        weight: 900,
        color: app.theme.text,
        maxWidth: panelW - 104,
        uppercase: true
      });
      drawText(ctx, `#${toHex(this.color).slice(1)}`, x + 72, y + 47, {
        size: 11,
        weight: 600,
        color: app.theme.subtext,
        maxWidth: panelW - 104,
        display: false
      });
      drawIcon(ctx, "close", x + panelW - 34, y + 24, 16, app.theme.subtext);
      this.hits.add("color-close", x + panelW - 48, y + 10, 36, 36, () => {
        app.platform.hideKeyboard();
        app.closeModal();
      });
      const boxY = y + 68;
      const boxX = x + 20;
      const boxW = panelW - 40;
      ctx.fillStyle = "rgba(10,10,14,0.75)";
      roundRectPath(ctx, boxX, boxY, boxW, 42, 10);
      ctx.fill();
      ctx.strokeStyle = app.theme.border;
      ctx.lineWidth = 1;
      ctx.stroke();
      drawText(ctx, app.t("hexLabel"), boxX + 12, boxY + 21, {
        size: 12,
        weight: 800,
        color: app.theme.subtext,
        maxWidth: 50,
        display: false
      });
      drawText(ctx, this.hexText.toUpperCase(), boxX + 54, boxY + 21, {
        size: 15,
        weight: 700,
        color: app.theme.text,
        display: false,
        maxWidth: boxW - 90
      });
      ctx.fillStyle = previewColor;
      roundRectPath(ctx, boxX + boxW - 32, boxY + 9, 22, 24, 6);
      ctx.fill();
      this.hits.add("color-hex", boxX, boxY, boxW, 42, () => this.openHexKeyboard(app));
      const iconY = boxY + 52;
      drawText(ctx, app.t("iconColor"), boxX + 2, iconY + 14, {
        size: 11,
        weight: 800,
        color: app.theme.subtext,
        maxWidth: 100,
        uppercase: true
      });
      const segW = 78;
      const whiteX = boxX + boxW - segW * 2 - 6;
      this.drawIconChoice(ctx, app, whiteX, iconY, segW, "#FFFFFF", app.t("white"));
      this.hits.add("icon-white", whiteX, iconY, segW, 30, () => {
        this.iconColor = "#FFFFFF";
      });
      this.drawIconChoice(ctx, app, whiteX + segW + 6, iconY, segW, "#000000", app.t("black"));
      this.hits.add("icon-black", whiteX + segW + 6, iconY, segW, 30, () => {
        this.iconColor = "#000000";
      });
      const slidersY = iconY + 42;
      this.drawSlider(ctx, app, "h", boxX, slidersY, boxW, 30, this.hsl.h / 360, `${Math.round(this.hsl.h)}\xB0`, app.t("hue"));
      this.drawSlider(
        ctx,
        app,
        "s",
        boxX,
        slidersY + 34,
        boxW,
        30,
        this.hsl.s,
        `${Math.round(this.hsl.s * 100)}%`,
        app.t("saturation")
      );
      this.drawSlider(
        ctx,
        app,
        "l",
        boxX,
        slidersY + 68,
        boxW,
        30,
        this.hsl.l,
        `${Math.round(this.hsl.l * 100)}%`,
        app.t("lightness")
      );
      drawText(ctx, app.t("presets"), boxX + 2, slidersY + 116, {
        size: 11,
        weight: 800,
        color: app.theme.subtext,
        uppercase: true
      });
      const swatch = 26;
      const gap = 6;
      const cols = 8;
      const gridTop = slidersY + 128;
      PRESET_COLORS.forEach((hex, index) => {
        var _a2;
        const col = index % cols;
        const row = Math.floor(index / cols);
        const sx = boxX + col * (swatch + gap);
        const sy = gridTop + row * (swatch + gap);
        const rgb = (_a2 = parseHexColor(hex)) != null ? _a2 : 0;
        ctx.fillStyle = hex;
        ctx.beginPath();
        ctx.arc(sx + swatch / 2, sy + swatch / 2, swatch / 2, 0, Math.PI * 2);
        ctx.fill();
        if ((rgb & 16777215) === (this.color & 16777215)) {
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(sx + swatch / 2, sy + swatch / 2, swatch / 2 + 1.5, 0, Math.PI * 2);
          ctx.stroke();
        }
        this.hits.add(`preset-${index}`, sx - 2, sy - 2, swatch + 4, swatch + 4, () => {
          this.setColor(rgb);
        });
      });
      const actionsY = y + panelH - 50;
      drawButton(ctx, app.theme, { x: boxX, y: actionsY, w: 80, h: 38 }, app.t("default"), {
        kind: "ghost",
        fontSize: 12
      });
      this.hits.add("color-default", boxX, actionsY, 80, 38, () => {
        var _a2, _b2;
        const defaultHex = (_a2 = DEFAULT_WATER_COLORS[this.slot]) != null ? _a2 : "#FFFFFF";
        const rgb = (_b2 = parseHexColor(defaultHex)) != null ? _b2 : 16777215;
        this.setColor(rgb);
        this.iconColor = contrastIconColor(rgb);
      });
      drawButton(ctx, app.theme, { x: boxX + 88, y: actionsY, w: (boxW - 176) / 2, h: 38 }, app.t("cancel"), {
        kind: "secondary",
        fontSize: 12
      });
      this.hits.add("color-cancel", boxX + 88, actionsY, (boxW - 176) / 2, 38, () => app.closeModal());
      drawButton(
        ctx,
        app.theme,
        { x: boxX + 96 + (boxW - 176) / 2, y: actionsY, w: (boxW - 176) / 2, h: 38 },
        app.t("apply"),
        { kind: "primary", fontSize: 12 }
      );
      this.hits.add(
        "color-apply",
        boxX + 96 + (boxW - 176) / 2,
        actionsY,
        (boxW - 176) / 2,
        38,
        () => this.apply(app)
      );
    }
    drawIconChoice(ctx, app, x, y, w, color, label) {
      var _a2, _b2;
      const selected = ((_a2 = parseHexColor(this.iconColor)) != null ? _a2 : 16777215) === ((_b2 = parseHexColor(color)) != null ? _b2 : 0);
      fillRoundRect(ctx, x, y, w, 30, 9, selected ? app.theme.accentSoft : app.theme.surfaceRaised);
      strokeRoundRect(ctx, x, y, w, 30, 9, selected ? app.theme.accent : app.theme.border, selected ? 1.3 : 1);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x + 16, y + 15, 6, 0, Math.PI * 2);
      ctx.fill();
      if (color === "#000000") {
        ctx.strokeStyle = "#555566";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      drawText(ctx, label, x + 28, y + 16, {
        size: 10,
        weight: 700,
        color: app.theme.text,
        maxWidth: w - 34,
        uppercase: true
      });
    }
    drawSlider(ctx, app, key, x, y, w, h, ratio, valueText, label) {
      drawText(ctx, label, x, y + 10, {
        size: 10,
        weight: 700,
        color: app.theme.subtext,
        maxWidth: 66,
        display: false
      });
      const barX = x + 64;
      const valueW = 42;
      const barW = Math.max(40, w - 64 - valueW);
      const barY = y + 6;
      const barH = 10;
      if (key === "h") {
        const gradient = ctx.createLinearGradient(barX, 0, barX + barW, 0);
        for (let i = 0; i <= 6; i++) {
          gradient.addColorStop(i / 6, cssColor(hslToRgb({ h: i / 6 * 360, s: 0.8, l: 0.5 }), 1));
        }
        ctx.fillStyle = gradient;
      } else if (key === "s") {
        const mid = cssColor(hslToRgb({ h: this.hsl.h, s: 1, l: 0.5 }), 1);
        const gradient = ctx.createLinearGradient(barX, 0, barX + barW, 0);
        gradient.addColorStop(0, "#8A8A99");
        gradient.addColorStop(1, mid);
        ctx.fillStyle = gradient;
      } else {
        const mid = cssColor(hslToRgb({ h: this.hsl.h, s: this.hsl.s, l: 0.5 }), 1);
        const gradient = ctx.createLinearGradient(barX, 0, barX + barW, 0);
        gradient.addColorStop(0, "#000000");
        gradient.addColorStop(0.5, mid);
        gradient.addColorStop(1, "#FFFFFF");
        ctx.fillStyle = gradient;
      }
      roundRectPath(ctx, barX, barY, barW, barH, barH / 2);
      ctx.fill();
      const knobX = barX + Math.max(0, Math.min(1, ratio)) * barW;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(knobX, barY + barH / 2, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.35)";
      ctx.lineWidth = 1;
      ctx.stroke();
      drawText(ctx, valueText, x + w, y + 10, {
        size: 10,
        weight: 700,
        color: app.theme.text,
        align: "right",
        maxWidth: 56,
        display: false
      });
      this.sliderRects.push({ key, x: barX - 6, y: barY - 8, w: barW + 12, h: barH + 16, trackX: barX, trackW: barW });
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
    onDragStart(x, y) {
      const hit = this.sliderRects.find(
        (rect) => x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h
      );
      if (hit) {
        this.activeSlider = hit.key;
        this.updateSlider(x, y);
      }
    }
    onDragMove(x, y) {
      if (this.activeSlider) this.updateSlider(x, y);
    }
    onDragEnd() {
      this.activeSlider = null;
    }
    updateSlider(x, _y) {
      const rect = this.sliderRects.find((entry) => entry.key === this.activeSlider);
      if (!rect) return;
      const ratio = Math.max(0, Math.min(1, (x - rect.trackX) / rect.trackW));
      if (this.activeSlider === "h") this.hsl = __spreadProps(__spreadValues({}, this.hsl), { h: ratio * 360 });
      else if (this.activeSlider === "s") this.hsl = __spreadProps(__spreadValues({}, this.hsl), { s: ratio });
      else if (this.activeSlider === "l") this.hsl = __spreadProps(__spreadValues({}, this.hsl), { l: ratio });
      this.color = hslToRgb(this.hsl);
      this.hexText = toHex(this.color).slice(1);
    }
    setColor(rgb) {
      this.color = rgb & 16777215;
      this.hsl = rgbToHsl(this.color);
      this.hexText = toHex(this.color).slice(1);
    }
    openHexKeyboard(app) {
      app.platform.showKeyboard(
        { defaultValue: this.hexText, maxLength: 6 },
        {
          input: (value) => {
            const clean = value.replace(/[^0-9a-fA-F]/g, "").slice(0, 6);
            this.hexText = clean;
            if (clean.length === 6) {
              const rgb = parseHexColor(clean);
              if (rgb !== null) {
                this.color = rgb;
                this.hsl = rgbToHsl(rgb);
              }
            }
          },
          confirm: () => app.platform.hideKeyboard(),
          complete: () => {
            if (this.hexText.length !== 6) {
              this.hexText = toHex(this.color).slice(1);
            }
          }
        }
      );
    }
    apply(app) {
      var _a2;
      if (this.hexText.length !== 6) {
        app.showToast(app.t("invalidHex"));
        return;
      }
      app.platform.hideKeyboard();
      const settings = app.getSettings();
      const colors = settings.waterColors.slice();
      const icons = settings.waterIconColors.slice();
      colors[this.slot] = toHex(this.color);
      icons[this.slot] = (_a2 = normalizeHex(this.iconColor)) != null ? _a2 : contrastIconColor(this.color);
      app.storage.updateSettings({ waterColors: colors, waterIconColors: icons });
      app.closeModal();
      app.showToast(app.t("colorApplied"));
    }
    onHide(app) {
      app.platform.hideKeyboard();
    }
  };
  var JsonPaletteModal = class {
    constructor(colors) {
      this.name = "json-palette";
      this.error = "";
      this.hits = new HitList();
      this.focused = false;
      this.text = JSON.stringify(colors);
    }
    render(ctx, app) {
      const m = app.platform.metrics;
      const panelW = Math.min(336, m.width - 32);
      const panelH = 420;
      const x = (m.width - panelW) / 2;
      const y = Math.max(m.safeTop + 10, (m.height - panelH) / 2 - 20);
      drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });
      drawText(ctx, app.t("jsonTitle"), x + 20, y + 30, {
        size: 19,
        weight: 900,
        color: app.theme.text,
        maxWidth: panelW - 120,
        uppercase: true
      });
      drawIcon(ctx, "copy", x + panelW - 72, y + 20, 15, app.theme.accent);
      drawIcon(ctx, "paste", x + panelW - 38, y + 20, 15, app.theme.subtext);
      drawText(ctx, app.t("jsonDesc"), x + 20, y + 56, {
        size: 11,
        weight: 500,
        color: app.theme.subtext,
        maxWidth: panelW - 40,
        display: false
      });
      const boxX = x + 20;
      const boxY = y + 84;
      const boxW = panelW - 40;
      const boxH = 156;
      ctx.fillStyle = "rgba(10,10,14,0.75)";
      roundRectPath(ctx, boxX, boxY, boxW, boxH, 12);
      ctx.fill();
      ctx.strokeStyle = this.error ? app.theme.danger : this.focused ? app.theme.accent : app.theme.border;
      ctx.lineWidth = this.error || this.focused ? 1.4 : 1;
      ctx.stroke();
      ctx.save();
      ctx.beginPath();
      ctx.rect(boxX + 10, boxY + 8, boxW - 20, boxH - 16);
      ctx.clip();
      ctx.font = '10px "SFMono-Regular", Menlo, Consolas, monospace';
      ctx.fillStyle = "#D7D7E2";
      ctx.textBaseline = "top";
      const charsPerLine = Math.max(12, Math.floor((boxW - 24) / 6));
      const lines = [];
      for (let i = 0; i < this.text.length; i += charsPerLine) {
        lines.push(this.text.slice(i, i + charsPerLine));
      }
      const visible = lines.slice(0, 12);
      visible.forEach((line2, index) => {
        ctx.fillText(line2, boxX + 12, boxY + 10 + index * 12);
      });
      ctx.restore();
      if (this.text.length === 0) {
        drawText(ctx, "[...]", boxX + 14, boxY + 18, {
          size: 11,
          color: app.theme.faint,
          display: false
        });
      }
      if (this.error) {
        drawText(ctx, this.error, x + 20, boxY + boxH + 18, {
          size: 11,
          weight: 600,
          color: app.theme.danger,
          maxWidth: panelW - 40,
          display: false
        });
      }
      const btnY = y + panelH - 50;
      drawButton(ctx, app.theme, { x: boxX, y: btnY, w: (boxW - 10) / 2, h: 38 }, app.t("cancel"), {
        kind: "secondary",
        fontSize: 12
      });
      drawButton(
        ctx,
        app.theme,
        { x: boxX + (boxW + 10) / 2, y: btnY, w: (boxW - 10) / 2, h: 38 },
        app.t("apply"),
        { kind: "primary", fontSize: 12 }
      );
      this.hits.reset();
      this.hits.add("json-box", boxX, boxY, boxW, boxH, () => this.openKeyboard(app));
      this.hits.add("json-copy", x + panelW - 80, y + 12, 40, 32, async () => {
        const ok = await app.platform.setClipboardText(this.text);
        app.showToast(app.t(ok ? "copied" : "clipboardUnavailable"));
      });
      this.hits.add("json-paste", x + panelW - 44, y + 12, 40, 32, async () => {
        const value = await app.platform.getClipboardText();
        if (value === null) {
          app.showToast(app.t("clipboardUnavailable"));
          return;
        }
        this.text = value;
        this.error = "";
      });
      this.hits.add("json-cancel", boxX, btnY, (boxW - 10) / 2, 38, () => {
        app.platform.hideKeyboard();
        app.closeModal();
      });
      this.hits.add("json-apply", boxX + (boxW + 10) / 2, btnY, (boxW - 10) / 2, 38, () => this.apply(app));
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
    openKeyboard(app) {
      this.focused = true;
      app.platform.showKeyboard(
        { defaultValue: this.text, maxLength: 2e3, multiple: true },
        {
          input: (value) => {
            this.text = value;
            this.error = "";
          },
          confirm: () => {
            app.platform.hideKeyboard();
            this.focused = false;
          },
          complete: () => {
            this.focused = false;
          }
        }
      );
    }
    apply(app) {
      let parsed;
      try {
        parsed = JSON.parse(this.text);
      } catch (e) {
        this.error = app.t("jsonInvalidSyntax");
        return;
      }
      if (!Array.isArray(parsed)) {
        this.error = app.t("jsonMustBe16");
        return;
      }
      if (parsed.length !== 16) {
        this.error = app.t("jsonMustBe16");
        return;
      }
      const colors = [];
      for (const item of parsed) {
        if (typeof item !== "string") {
          this.error = app.t("jsonInvalidItem");
          return;
        }
        const normalized = normalizeHex(item);
        if (!normalized) {
          this.error = app.t("jsonInvalidItem");
          return;
        }
        colors.push(normalized);
      }
      app.platform.hideKeyboard();
      app.storage.updateSettings({
        waterColors: colors,
        waterIconColors: colors.map((hex) => {
          var _a2;
          return contrastIconColor((_a2 = parseHexColor(hex)) != null ? _a2 : 16777215);
        })
      });
      app.closeModal();
      app.showToast(app.t("jsonApplied"));
    }
    onHide(app) {
      app.platform.hideKeyboard();
    }
  };
  function difficultyLabel(app, id) {
    return app.t(getDifficulty(id).labelKey);
  }
  function drawResultStars(ctx, app, x, y, width, stars) {
    const size = 34;
    const gap = 10;
    const total = size * 3 + gap * 2;
    let cx = x + (width - total) / 2 + size / 2;
    for (let i = 0; i < 3; i++) {
      const starSize = i === 1 ? size + 6 : size;
      drawIcon(ctx, "star", cx - starSize / 2, y + (i === 1 ? -2 : 2), starSize, i < stars ? app.theme.accent : "#33333A");
      cx += size + gap;
    }
  }

  // src/screens/customization.ts
  var CustomizationScreen = class {
    constructor() {
      this.name = "customization";
      this.hits = new HitList();
      this.scroll = new ScrollArea();
      this.backgroundImage = null;
      this.backgroundPath = null;
      this.loadingBackground = false;
    }
    onShow(app) {
      void this.loadBackground(app);
    }
    async loadBackground(app) {
      if (this.loadingBackground) return;
      if (!app.platform.supportsCustomBackground()) return;
      const path = app.getSettings().customBackgroundPath;
      if (!path) {
        this.backgroundImage = null;
        this.backgroundPath = null;
        return;
      }
      if (path === this.backgroundPath && this.backgroundImage) return;
      this.loadingBackground = true;
      const image = await app.platform.loadImage(path);
      this.loadingBackground = false;
      this.backgroundImage = image;
      this.backgroundPath = image ? path : null;
    }
    render(ctx, app) {
      const m = app.platform.metrics;
      const theme = app.theme;
      const settings = app.getSettings();
      const headerTop = m.safeTop + 10;
      drawIconButton(ctx, theme, 18, headerTop, 40, "back", { color: theme.text });
      drawText(ctx, app.t("customizationTitle"), m.width / 2, headerTop + 20, {
        size: 23,
        weight: 900,
        color: theme.text,
        align: "center",
        maxWidth: m.width - 140,
        uppercase: true
      });
      const top = headerTop + 56;
      const bottom = m.height - m.safeBottom - 12;
      const contentX = 18;
      const contentW = m.width - 36;
      const supportsBackground = app.platform.supportsCustomBackground();
      const contentHeight = 980;
      this.scroll.configure(top, bottom);
      this.scroll.setContent(contentHeight);
      this.hits.reset();
      const visible = (y2, h) => y2 + h >= top && y2 <= bottom;
      const addHit = (id, x, y2, w, h, action) => {
        if (visible(y2, h)) this.hits.add(id, x, y2, w, h, action);
      };
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, top, m.width, bottom - top);
      ctx.clip();
      let y = top - this.scroll.offset + 6;
      drawSectionHeader(
        ctx,
        theme,
        contentX,
        y,
        contentW,
        app.t("themePalettes"),
        app.t(getTheme(settings.themePack).nameKey)
      );
      y += 24;
      const themeCols = 6;
      const themeGap = 8;
      const swatchCell = (contentW - themeGap * (themeCols - 1)) / themeCols;
      const swatchSize = Math.min(40, swatchCell - 6);
      THEMES.forEach((pack, index) => {
        var _a2;
        const col = index % themeCols;
        const row = Math.floor(index / themeCols);
        const cx = contentX + col * (swatchCell + themeGap) + swatchCell / 2;
        const cy = y + row * 54 + swatchSize / 2 + 4;
        const active = settings.themePack === pack.id;
        const packAccent = (_a2 = parseHexColor(pack.accent)) != null ? _a2 : 8843085;
        ctx.fillStyle = pack.bg;
        ctx.beginPath();
        ctx.arc(cx, cy, swatchSize / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = active ? pack.accent : "rgba(255,255,255,0.14)";
        ctx.lineWidth = active ? 2.4 : 1;
        ctx.stroke();
        ctx.fillStyle = pack.accent;
        ctx.beginPath();
        ctx.arc(cx, cy, swatchSize * 0.25, 0, Math.PI * 2);
        ctx.fill();
        if (active) {
          drawIcon(
            ctx,
            "check",
            cx - 5,
            cy - 5,
            10,
            isLight(packAccent) ? "#000000" : "#FFFFFF"
          );
        }
        addHit(`theme-${index}`, cx - swatchCell / 2, cy - 24, swatchCell, 48, () => {
          app.storage.updateSettings({ themePack: pack.id });
          app.refreshTheme();
        });
      });
      const themeRows = Math.ceil(THEMES.length / themeCols);
      y += themeRows * 54 + 18;
      drawSectionHeader(ctx, theme, contentX, y, contentW, app.t("liquidColors"));
      const jsonW = 52;
      const resetW = 70;
      fillRoundRect(ctx, contentX + contentW - jsonW - resetW - 8, y - 10, jsonW, 22, 11, theme.surfaceRaised);
      drawText(ctx, app.t("jsonUpper"), contentX + contentW - jsonW - resetW - 8 + jsonW / 2, y + 1, {
        size: 9,
        weight: 800,
        color: theme.accent,
        align: "center",
        maxWidth: jsonW - 6
      });
      drawText(ctx, app.t("resetAll"), contentX + contentW, y + 1, {
        size: 9,
        weight: 700,
        color: theme.subtext,
        align: "right",
        maxWidth: resetW,
        display: false
      });
      addHit(
        "custom-json",
        contentX + contentW - jsonW - resetW - 8,
        y - 10,
        jsonW,
        22,
        () => app.showModal(new JsonPaletteModal(settings.waterColors))
      );
      addHit("custom-reset", contentX + contentW - resetW - 4, y - 10, resetW, 22, () => {
        app.storage.updateSettings({
          waterColors: DEFAULT_WATER_COLORS.slice(),
          waterIconColors: DEFAULT_WATER_COLORS.map(
            (hex) => {
              var _a2;
              return contrastIconColor((_a2 = parseHexColor(hex)) != null ? _a2 : 16777215);
            }
          )
        });
        app.showToast(app.t("colorsReset"));
      });
      y += 26;
      const colorCols = 4;
      const colorGap = 8;
      const colorCellW = (contentW - colorGap * (colorCols - 1)) / colorCols;
      const colorCellH = 76;
      settings.waterColors.forEach((hex, index) => {
        var _a2, _b2;
        const col = index % colorCols;
        const row = Math.floor(index / colorCols);
        const cx = contentX + col * (colorCellW + colorGap);
        const cy = y + row * (colorCellH + colorGap);
        fillRoundRect(ctx, cx, cy, colorCellW, colorCellH, 12, theme.surface);
        strokeRoundRect(ctx, cx, cy, colorCellW, colorCellH, 12, theme.border, 1);
        const rgb = (_a2 = parseHexColor(hex)) != null ? _a2 : 16777215;
        ctx.fillStyle = hex;
        ctx.beginPath();
        ctx.arc(cx + colorCellW / 2, cy + 27, 17, 0, Math.PI * 2);
        ctx.fill();
        drawWaterSymbol(
          ctx,
          index,
          cx + colorCellW / 2,
          cy + 27,
          15,
          (_b2 = settings.waterIconColors[index]) != null ? _b2 : contrastIconColor(rgb),
          0.92
        );
        drawText(ctx, hex, cx + colorCellW / 2, cy + 56, {
          size: 9,
          weight: 600,
          color: theme.subtext,
          align: "center",
          maxWidth: colorCellW - 6,
          display: false
        });
        addHit(`liquid-${index}`, cx, cy, colorCellW, colorCellH, () => {
          var _a3;
          app.showModal(
            new ColorEditorModal(
              index,
              settings.waterColors[index],
              (_a3 = settings.waterIconColors[index]) != null ? _a3 : contrastIconColor(rgb)
            )
          );
        });
      });
      y += 4 * (colorCellH + colorGap) + 10;
      drawSectionHeader(ctx, theme, contentX, y, contentW, app.t("visuals"));
      y += 24;
      const frostH = 76;
      fillRoundRect(ctx, contentX, y, contentW, frostH, 14, theme.surface);
      strokeRoundRect(ctx, contentX, y, contentW, frostH, 14, theme.border, 1);
      drawIcon(ctx, "drop", contentX + 18, y + 24, 20, "#7FE7EE");
      drawText(ctx, app.t("frostTitle"), contentX + 48, y + 25, {
        size: 14,
        weight: 800,
        color: theme.text,
        maxWidth: contentW - 120
      });
      drawWrappedText(ctx, app.t("frostDesc"), contentX + 48, y + 43, contentW - 128, {
        size: 11,
        weight: 500,
        color: theme.subtext,
        lineHeight: 14,
        display: false
      });
      drawToggle(ctx, theme, contentX + contentW - 62, y + 24, settings.blurSolvedTubesEnabled, true);
      addHit("custom-frost", contentX, y, contentW, frostH, () => {
        app.storage.updateSettings({ blurSolvedTubesEnabled: !settings.blurSolvedTubesEnabled });
      });
      y += frostH + 10;
      const tubeH = 92;
      fillRoundRect(ctx, contentX, y, contentW, tubeH, 14, theme.surface);
      strokeRoundRect(ctx, contentX, y, contentW, tubeH, 14, theme.border, 1);
      drawIcon(ctx, "gear", contentX + 18, y + 20, 20, theme.accent);
      drawText(ctx, app.t("tubeThicknessTitle"), contentX + 48, y + 21, {
        size: 14,
        weight: 800,
        color: theme.text,
        maxWidth: contentW - 70
      });
      drawText(ctx, app.t("tubeThicknessDesc"), contentX + 48, y + 39, {
        size: 11,
        weight: 500,
        color: theme.subtext,
        maxWidth: contentW - 70,
        display: false
      });
      const sizes = [
        { key: "slim", label: app.t("tubeSlim") },
        { key: "medium", label: app.t("tubeMedium") },
        { key: "wide", label: app.t("tubeWide") },
        { key: "adaptive", label: app.t("tubeAdaptive") }
      ];
      const segGap = 6;
      const segW = (contentW - 24 - segGap * 3) / 4;
      sizes.forEach((size, index) => {
        const sx = contentX + 12 + index * (segW + segGap);
        const sy = y + 56;
        drawChip(ctx, theme, { x: sx, y: sy, w: segW, h: 26 }, size.label, settings.tubeSize === size.key, 9);
        addHit(`tube-size-${size.key}`, sx, sy, segW, 26, () => {
          app.storage.updateSettings({ tubeSize: size.key });
        });
      });
      y += tubeH + 10;
      if (supportsBackground) {
        const bgH = this.backgroundImage ? 152 : 124;
        fillRoundRect(ctx, contentX, y, contentW, bgH, 14, theme.surface);
        strokeRoundRect(ctx, contentX, y, contentW, bgH, 14, theme.border, 1);
        drawIcon(ctx, "image", contentX + 18, y + 20, 20, "#EE86B8");
        drawText(ctx, app.t("customBackgroundTitle"), contentX + 48, y + 21, {
          size: 14,
          weight: 800,
          color: theme.text,
          maxWidth: contentW - 70
        });
        drawText(ctx, app.t("customBackgroundDesc"), contentX + 48, y + 39, {
          size: 11,
          weight: 500,
          color: theme.subtext,
          maxWidth: contentW - 70,
          display: false
        });
        if (this.backgroundImage) {
          this.drawCover(ctx, this.backgroundImage, contentX + 12, y + 54, contentW - 24, 52);
        }
        const btnY = y + bgH - 48;
        const hasImage = !!settings.customBackgroundPath;
        const removeW = hasImage ? 92 : 0;
        drawButton(
          ctx,
          theme,
          { x: contentX + 12, y: btnY, w: contentW - 24 - removeW - (hasImage ? 8 : 0), h: 36 },
          app.t("chooseImage"),
          { kind: "secondary", fontSize: 12, icon: "image" }
        );
        addHit(
          "custom-bg-choose",
          contentX + 12,
          btnY,
          contentW - 24 - removeW - (hasImage ? 8 : 0),
          36,
          () => {
            void this.chooseBackground(app);
          }
        );
        if (hasImage) {
          drawButton(
            ctx,
            theme,
            { x: contentX + contentW - 12 - removeW, y: btnY, w: removeW, h: 36 },
            app.t("removeImage"),
            { kind: "danger", fontSize: 11 }
          );
          addHit("custom-bg-remove", contentX + contentW - 12 - removeW, btnY, removeW, 36, () => {
            app.platform.removeBackgroundFile(settings.customBackgroundPath);
            app.storage.updateSettings({ customBackgroundPath: null });
            this.backgroundImage = null;
            this.backgroundPath = null;
            app.showToast(app.t("imageRemoved"));
          });
        }
        y += bgH + 10;
      }
      ctx.restore();
      this.hits.add("custom-back", 18, headerTop, 40, 40, () => app.back());
    }
    async chooseBackground(app) {
      const path = await app.platform.chooseBackgroundImage();
      if (!path) return;
      const settings = app.getSettings();
      if (settings.customBackgroundPath) app.platform.removeBackgroundFile(settings.customBackgroundPath);
      app.storage.updateSettings({ customBackgroundPath: path });
      const image = await app.platform.loadImage(path);
      this.backgroundImage = image;
      this.backgroundPath = image ? path : null;
      app.showToast(app.t(image ? "imageSet" : "imageUnavailable"));
    }
    drawCover(ctx, image, x, y, w, h) {
      const iw = image.width || w;
      const ih = image.height || h;
      const scale = Math.max(w / iw, h / ih);
      const sw = w / scale;
      const sh = h / scale;
      const sx = (iw - sw) / 2;
      const sy = (ih - sh) / 2;
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, w, h);
      ctx.clip();
      try {
        ctx.drawImage(image, sx, sy, sw, sh, x, y, w, h);
      } catch (e) {
        ctx.fillStyle = "rgba(255,255,255,0.05)";
        ctx.fillRect(x, y, w, h);
      }
      ctx.restore();
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, w, h);
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
    onDragStart(_x, y) {
      this.scroll.start(y);
    }
    onDragMove(_x, y) {
      this.scroll.move(y);
    }
    onDragEnd() {
      this.scroll.end();
    }
    onHide(app) {
      app.platform.hideKeyboard();
    }
  };

  // src/screens/how_to_play.ts
  var HowToPlayScreen = class {
    constructor() {
      this.name = "how-to-play";
      this.hits = new HitList();
      this.scroll = new ScrollArea();
    }
    render(ctx, app) {
      const m = app.platform.metrics;
      const theme = app.theme;
      const headerTop = m.safeTop + 10;
      drawIconButton(ctx, theme, 18, headerTop, 40, "back", { color: theme.text });
      drawText(ctx, app.t("howToPlayTitle"), m.width / 2, headerTop + 20, {
        size: 23,
        weight: 900,
        color: theme.text,
        align: "center",
        maxWidth: m.width - 140,
        uppercase: true
      });
      const top = headerTop + 56;
      const bottom = m.height - m.safeBottom - 78;
      const contentX = 20;
      const contentW = m.width - 40;
      const iconKinds = ["drop", "check", "star", "user"];
      const cards = [
        { title: app.t("step1Title"), desc: app.t("step1Desc") },
        { title: app.t("step2Title"), desc: app.t("step2Desc") },
        { title: app.t("step3Title"), desc: app.t("step3Desc") },
        { title: app.t("step4Title"), desc: app.t("step4Desc") }
      ];
      const heights = cards.map((card) => {
        const lines = wrapText(ctx, card.desc, contentW - 100, 12, 500, false);
        return Math.max(104, 72 + lines.length * 18);
      });
      const contentHeight = heights.reduce((sum, height) => sum + height + 12, 0) + 8;
      this.scroll.configure(top, bottom);
      this.scroll.setContent(contentHeight);
      let y = top - this.scroll.offset + 4;
      this.hits.reset();
      this.hits.add("howto-back", 18, headerTop, 40, 40, () => app.back());
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, top, m.width, bottom - top);
      ctx.clip();
      cards.forEach((card, index) => {
        const cardH = heights[index];
        if (y + cardH > top - 2 && y < bottom + 2) {
          fillRoundRect(ctx, contentX, y, contentW, cardH, 16, theme.surface);
          strokeRoundRect(ctx, contentX, y, contentW, cardH, 16, theme.border, 1);
          ctx.save();
          ctx.shadowColor = theme.accentGlow;
          ctx.shadowBlur = 10;
          fillRoundRect(ctx, contentX + 16, y + 18, 42, 42, 11, theme.surfaceRaised);
          ctx.restore();
          strokeRoundRect(ctx, contentX + 16, y + 18, 42, 42, 11, theme.accentSoft, 1.2);
          drawIcon(ctx, iconKinds[index], contentX + 27, y + 29, 20, theme.accent);
          drawText(ctx, app.t("stepLabel", { step: index + 1 }), contentX + 72, y + 24, {
            size: 10,
            weight: 800,
            color: theme.accent,
            maxWidth: contentW - 90,
            uppercase: true
          });
          drawText(ctx, card.title, contentX + 72, y + 44, {
            size: 17,
            weight: 800,
            color: theme.text,
            maxWidth: contentW - 90,
            uppercase: true
          });
          drawWrappedText(ctx, card.desc, contentX + 72, y + 64, contentW - 90, {
            size: 12,
            weight: 500,
            color: theme.subtext,
            lineHeight: 18,
            display: false
          });
        }
        y += cardH + 12;
      });
      ctx.restore();
      const buttonY = m.height - m.safeBottom - 64;
      drawButton(
        ctx,
        theme,
        { x: contentX, y: buttonY, w: contentW, h: 48 },
        app.t("gotIt"),
        { kind: "primary", fontSize: 15 }
      );
      this.hits.add("howto-gotit", contentX, buttonY, contentW, 48, () => app.back());
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
    onDragStart(_x, y) {
      this.scroll.start(y);
    }
    onDragMove(_x, y) {
      this.scroll.move(y);
    }
    onDragEnd() {
      this.scroll.end();
    }
  };

  // src/screens/settings.ts
  var SettingsScreen = class {
    constructor() {
      this.name = "settings";
      this.hits = new HitList();
      this.scroll = new ScrollArea();
    }
    render(ctx, app) {
      var _a2;
      const m = app.platform.metrics;
      const theme = app.theme;
      const settings = app.getSettings();
      const headerTop = m.safeTop + 10;
      drawIconButton(ctx, theme, 18, headerTop, 40, "back", { color: theme.text });
      drawText(ctx, app.t("settingsTitle"), m.width / 2, headerTop + 20, {
        size: 23,
        weight: 900,
        color: theme.text,
        align: "center",
        maxWidth: m.width - 140,
        uppercase: true
      });
      const top = headerTop + 56;
      const bottom = m.height - m.safeBottom - 12;
      const rowH = 82;
      const gap = 8;
      const rows = [];
      rows.push({
        key: "timer",
        icon: "clock",
        iconColor: theme.accent,
        title: app.t("timerTitle"),
        description: app.t("timerDesc"),
        toggle: true,
        value: settings.timerEnabled,
        action: () => {
          app.storage.updateSettings({ timerEnabled: !settings.timerEnabled });
        }
      });
      rows.push({
        key: "hint",
        icon: "bulb",
        iconColor: theme.warning,
        title: app.t("hintHelperTitle"),
        description: app.t("hintHelperDesc"),
        toggle: true,
        value: settings.hintHelperEnabled,
        action: () => {
          const next = !settings.hintHelperEnabled;
          app.storage.updateSettings({ hintHelperEnabled: next, checkButtonEnabled: next ? settings.checkButtonEnabled : false });
        }
      });
      if (settings.hintHelperEnabled) {
        rows.push({
          key: "check",
          icon: "check",
          iconColor: theme.success,
          title: app.t("checkButtonTitle"),
          description: app.t("checkButtonDesc"),
          toggle: true,
          value: settings.checkButtonEnabled,
          action: () => {
            app.storage.updateSettings({ checkButtonEnabled: !settings.checkButtonEnabled });
          }
        });
      }
      rows.push({
        key: "super-hard",
        icon: "lock",
        iconColor: "#B88CFF",
        title: app.t("superHardTitle"),
        description: app.t("superHardDesc"),
        toggle: true,
        value: settings.superHardModeEnabled,
        action: () => {
          app.storage.updateSettings({ superHardModeEnabled: !settings.superHardModeEnabled });
        }
      });
      rows.push({
        key: "undo-decrement",
        icon: "undo",
        iconColor: "#FF7A8A",
        title: app.t("undoDecrementTitle"),
        description: app.t("undoDecrementDesc"),
        toggle: true,
        value: settings.undoDecrementsMoves,
        action: () => {
          app.storage.updateSettings({ undoDecrementsMoves: !settings.undoDecrementsMoves });
        }
      });
      rows.push({
        key: "sound",
        icon: settings.soundEffectsEnabled ? "sound" : "soundOff",
        iconColor: "#52D6A3",
        title: app.t("soundTitle"),
        description: app.t("soundDesc"),
        toggle: true,
        value: settings.soundEffectsEnabled,
        disabled: settings.instantPouringEnabled,
        action: () => {
          const next = !settings.soundEffectsEnabled;
          app.storage.updateSettings({ soundEffectsEnabled: next });
          app.platform.audio.setEnabled(next && !settings.instantPouringEnabled);
        }
      });
      rows.push({
        key: "instant",
        icon: "timerOff",
        iconColor: "#FF8C7A",
        title: app.t("instantTitle"),
        description: app.t("instantDesc"),
        toggle: true,
        value: settings.instantPouringEnabled,
        action: () => {
          const next = !settings.instantPouringEnabled;
          app.storage.updateSettings({ instantPouringEnabled: next });
          app.platform.audio.setEnabled(!next && settings.soundEffectsEnabled);
        }
      });
      rows.push({
        key: "language",
        icon: "language",
        iconColor: "#5AB8FF",
        title: app.t("languageTitle"),
        description: app.t("languageDesc"),
        trailingText: app.locale.toUpperCase(),
        action: () => app.showModal(new LanguageModal())
      });
      rows.push({
        key: "export",
        icon: "download",
        iconColor: "#5AB8FF",
        title: app.t("exportBackup"),
        description: app.t("exportBackupDesc"),
        action: async () => {
          const json = app.storage.exportBackupJson();
          const ok = await app.platform.setClipboardText(json);
          app.showToast(app.t(ok ? "backupExported" : "clipboardUnavailable"));
        }
      });
      rows.push({
        key: "import",
        icon: "upload",
        iconColor: theme.success,
        title: app.t("importBackup"),
        description: app.t("importBackupDesc"),
        action: async () => {
          const clipboard = await app.platform.getClipboardText();
          if (clipboard === null) {
            app.showToast(app.t("clipboardUnavailable"));
            return;
          }
          app.showModal(
            new DialogModal({
              title: app.t("backupConfirmTitle"),
              message: app.t("backupConfirmDesc"),
              icon: "upload",
              iconColor: theme.warning,
              buttons: [
                {
                  label: app.t("importBackup"),
                  kind: "primary",
                  onClick: () => {
                    const ok = app.storage.importBackupJson(clipboard);
                    app.refreshTheme();
                    app.showToast(app.t(ok ? "backupImported" : "backupInvalid"));
                  }
                },
                { label: app.t("cancel"), kind: "secondary" }
              ]
            })
          );
        }
      });
      rows.push({
        key: "about",
        icon: "info",
        iconColor: theme.accent,
        title: app.t("aboutTitle"),
        description: app.t("offlineNotice"),
        action: () => app.showModal(new AboutModal(app))
      });
      rows.push({
        key: "reset",
        icon: "trash",
        iconColor: theme.danger,
        title: app.t("resetAllProgressTitle"),
        description: app.t("resetAllProgressDesc"),
        danger: true,
        action: () => this.confirmReset(app)
      });
      const contentHeight = rows.length * (rowH + gap) + 30;
      this.scroll.configure(top, bottom);
      this.scroll.setContent(contentHeight);
      this.hits.reset();
      const visible = (y2, h) => y2 + h >= top && y2 <= bottom;
      const addHit = (id, x, y2, w, h, action) => {
        if (visible(y2, h)) this.hits.add(id, x, y2, w, h, action);
      };
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, top, m.width, bottom - top);
      ctx.clip();
      let y = top - this.scroll.offset + 6;
      const rowX = 18;
      const rowW = m.width - 36;
      for (const row of rows) {
        if (visible(y, rowH)) {
          fillRoundRect(ctx, rowX, y, rowW, rowH, 16, row.danger ? "rgba(255,90,110,0.06)" : theme.surface);
          strokeRoundRect(ctx, rowX, y, rowW, rowH, 16, row.danger ? "rgba(255,90,110,0.22)" : theme.border, 1);
          ctx.save();
          ctx.globalAlpha = row.disabled ? 0.4 : 1;
          fillRoundRect(ctx, rowX + 14, y + 18, 38, 38, 11, "rgba(255,255,255,0.05)");
          strokeRoundRect(ctx, rowX + 14, y + 18, 38, 38, 11, "rgba(255,255,255,0.08)", 1);
          drawIcon(
            ctx,
            row.icon,
            rowX + 23,
            y + 27,
            20,
            row.toggle && row.value && !row.disabled ? row.iconColor : row.danger ? theme.danger : theme.subtext
          );
          const textX = rowX + 64;
          const trailingSpace = row.toggle ? 74 : row.trailingText ? 76 : 40;
          const textW = rowW - 64 - trailingSpace;
          drawText(ctx, row.title, textX, y + 24, {
            size: 14,
            weight: 800,
            color: row.danger ? theme.danger : theme.text,
            maxWidth: textW
          });
          const descLines = wrapText(ctx, row.description, textW, 11, 500, false).slice(0, 2);
          descLines.forEach((line2, index) => {
            drawText(ctx, ellipsize(ctx, line2, textW, 11, 500, false), textX, y + 44 + index * 15, {
              size: 11,
              weight: 500,
              color: theme.subtext,
              maxWidth: textW,
              display: false
            });
          });
          ctx.restore();
          if (row.toggle) {
            drawToggle(ctx, theme, rowX + rowW - 62, y + 28, (_a2 = row.value) != null ? _a2 : false, !row.disabled);
          } else if (row.trailingText) {
            const pillW = 54;
            fillRoundRect(ctx, rowX + rowW - pillW - 14, y + 28, pillW, 26, 13, theme.surfaceRaised);
            strokeRoundRect(ctx, rowX + rowW - pillW - 14, y + 28, pillW, 26, 13, theme.border, 1);
            drawText(ctx, row.trailingText, rowX + rowW - pillW / 2 - 14, y + 41, {
              size: 11,
              weight: 800,
              color: theme.accent,
              align: "center",
              maxWidth: pillW - 8
            });
          } else {
            drawIcon(ctx, "chevronRight", rowX + rowW - 28, y + 35, 13, theme.faint);
          }
          if (!row.disabled) {
            addHit(`setting-${row.key}`, rowX, y, rowW, rowH, row.action);
          }
        }
        y += rowH + gap;
      }
      drawText(ctx, app.t("versionLabel", { version: app.version }), m.width / 2, y + 10, {
        size: 10,
        weight: 600,
        color: theme.faint,
        align: "center",
        maxWidth: m.width - 40,
        display: false
      });
      ctx.restore();
      this.hits.add("settings-back", 18, headerTop, 40, 40, () => app.back());
    }
    confirmReset(app) {
      app.showModal(
        new DialogModal({
          title: app.t("resetAllProgressTitle"),
          message: app.t("resetAllProgressDesc"),
          icon: "trash",
          iconColor: app.theme.danger,
          buttons: [
            {
              label: app.t("proceed"),
              kind: "danger",
              onClick: () => {
                app.showModal(
                  new DialogModal({
                    title: app.t("resetProgressConfirmTitle"),
                    message: app.t("resetProgressConfirmDesc"),
                    icon: "trash",
                    iconColor: app.theme.danger,
                    buttons: [
                      {
                        label: app.t("reset"),
                        kind: "danger",
                        onClick: () => {
                          app.storage.resetProgress();
                          app.showToast(app.t("progressReset"));
                        }
                      },
                      { label: app.t("cancel"), kind: "secondary" }
                    ]
                  })
                );
              }
            },
            { label: app.t("cancel"), kind: "secondary" }
          ]
        })
      );
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
    onDragStart(_x, y) {
      this.scroll.start(y);
    }
    onDragMove(_x, y) {
      this.scroll.move(y);
    }
    onDragEnd() {
      this.scroll.end();
    }
    onHide(app) {
      app.platform.hideKeyboard();
    }
  };

  // src/screens/home.ts
  var HomeScreen = class {
    constructor() {
      this.name = "home";
      this.hits = new HitList();
      this.scroll = new ScrollArea();
    }
    render(ctx, app) {
      const m = app.platform.metrics;
      const theme = app.theme;
      const profile = app.storage.getActiveProfile();
      const progress = app.storage.getProgress();
      const saved = app.storage.getActiveGame();
      const buttonW = Math.min(338, m.width - 44);
      const buttonX = (m.width - buttonW) / 2;
      const top = m.safeTop + 12;
      const bottom = m.height - m.safeBottom - 10;
      const contentTop = top + 54;
      const contentHeight = 548;
      this.scroll.configure(contentTop, bottom);
      this.scroll.setContent(contentHeight);
      const baseY = contentTop - this.scroll.offset;
      ctx.fillStyle = theme.surfaceRaised;
      const chipW = Math.min(190, 90 + profile.name.length * 12);
      fillRoundRect(ctx, 20, top, chipW, 40, 20, theme.surfaceRaised);
      strokeRoundRect(ctx, 20, top, chipW, 40, 20, "rgba(255,255,255,0.08)", 1);
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.beginPath();
      ctx.arc(40, top + 20, 14, 0, Math.PI * 2);
      ctx.fill();
      drawText(ctx, profile.avatarEmoji, 40, top + 20, { size: 15, align: "center", display: false });
      drawText(ctx, profile.name, 58, top + 20, {
        size: 13,
        weight: 700,
        color: theme.text,
        maxWidth: chipW - 78,
        display: false
      });
      drawIcon(ctx, "chevronRight", 20 + chipW - 18, top + 14, 11, theme.subtext);
      ctx.fillStyle = theme.accentSoft;
      ctx.beginPath();
      ctx.arc(m.width - 40, top + 20, 20, 0, Math.PI * 2);
      ctx.fill();
      drawIcon(ctx, "drop", m.width - 50, top + 10, 20, theme.accent);
      const titleSize = Math.min(56, m.width * 0.145);
      drawText(ctx, app.t("appTitle"), m.width / 2, baseY + 52, {
        size: titleSize,
        weight: 900,
        color: theme.text,
        align: "center",
        maxWidth: m.width - 32,
        uppercase: true
      });
      const subtitleW = Math.min(buttonW, 300);
      drawWrappedText(
        ctx,
        app.t("homeSubtitle"),
        m.width / 2 - subtitleW / 2,
        baseY + 94,
        subtitleW,
        {
          size: 11,
          weight: 700,
          color: theme.subtext,
          align: "center",
          lineHeight: 16,
          display: false
        }
      );
      const pillLabel = app.t("levelPill", { level: progress.currentLevel });
      const pillW = Math.min(180, 56 + pillLabel.length * 8);
      const pillY = baseY + 140;
      fillRoundRect(ctx, m.width / 2 - pillW / 2, pillY, pillW, 38, 19, theme.accentSoft);
      strokeRoundRect(ctx, m.width / 2 - pillW / 2, pillY, pillW, 38, 19, "rgba(255,255,255,0.12)", 1);
      drawText(ctx, pillLabel, m.width / 2, pillY + 20, {
        size: 13,
        weight: 800,
        color: theme.accent,
        align: "center",
        maxWidth: pillW - 20
      });
      const primaryY = baseY + 202;
      drawButton(
        ctx,
        theme,
        { x: buttonX, y: primaryY, w: buttonW, h: 52 },
        saved ? app.t("continueGame") : progress.currentLevel <= 1 ? app.t("startGame") : app.t("continueGame"),
        { kind: "primary", fontSize: 17, icon: "play", radius: 16 }
      );
      const secondary = [
        { label: app.t("gameModes"), icon: "star", action: () => app.showModal(new GameModesModal()) },
        {
          label: app.t("customization"),
          icon: "palette",
          action: () => app.navigate(new CustomizationScreen())
        },
        { label: app.t("howToPlay"), icon: "bulb", action: () => app.navigate(new HowToPlayScreen()) },
        { label: app.t("settings"), icon: "gear", action: () => app.navigate(new SettingsScreen()) }
      ];
      secondary.forEach((item, index) => {
        const by = primaryY + 64 + index * 58;
        drawButton(ctx, theme, { x: buttonX, y: by, w: buttonW, h: 48 }, item.label, {
          kind: "secondary",
          icon: item.icon,
          fontSize: 15
        });
      });
      drawText(ctx, app.t("offlineNotice"), m.width / 2, baseY + 500, {
        size: 10,
        weight: 700,
        color: theme.faint,
        align: "center",
        maxWidth: m.width - 40,
        display: false
      });
      this.hits.reset();
      this.hits.add("home-profile", 20, top, chipW, 40, () => app.showModal(new ProfileModal()));
      this.hits.add("home-primary", buttonX, primaryY, buttonW, 52, () => {
        if (saved) app.startSavedGame();
        else app.startLevel(progress.currentLevel);
      });
      secondary.forEach((item, index) => {
        const by = primaryY + 64 + index * 58;
        this.hits.add(`home-secondary-${index}`, buttonX, by, buttonW, 48, item.action);
      });
      this.hits.add(
        "home-levels",
        m.width / 2 - pillW / 2,
        pillY,
        pillW,
        38,
        () => app.navigate(new LevelSelectScreen())
      );
    }
    onTap(x, y) {
      this.hits.tap(x, y);
    }
    onDragStart(x, y) {
      this.scroll.start(y);
    }
    onDragMove(_x, y) {
      this.scroll.move(y);
    }
    onDragEnd() {
      this.scroll.end();
    }
    onHide(app) {
      app.platform.hideKeyboard();
    }
  };

  // src/domain/tube.ts
  function cloneTube(tube) {
    return { colors: tube.colors.slice(), capacity: tube.capacity };
  }
  function cloneTubes(tubes) {
    return tubes.map(cloneTube);
  }
  function tubeIsFull(tube) {
    return tube.colors.length >= tube.capacity;
  }
  function tubeIsEmpty(tube) {
    return tube.colors.length === 0;
  }
  function tubeTopColor(tube) {
    return tube.colors.length === 0 ? null : tube.colors[tube.colors.length - 1];
  }
  function tubeIsSolved(tube) {
    if (tube.colors.length !== tube.capacity || tube.colors.length === 0) return false;
    const first = tube.colors[0];
    return tube.colors.every((color) => color === first);
  }
  function tubeCanReceive(tube, color) {
    if (tubeIsFull(tube)) return false;
    if (tubeIsEmpty(tube)) return true;
    return tubeTopColor(tube) === color;
  }
  function topRunLength(tube) {
    if (tube.colors.length === 0) return 0;
    const color = tube.colors[tube.colors.length - 1];
    let count = 0;
    for (let i = tube.colors.length - 1; i >= 0; i--) {
      if (tube.colors[i] !== color) break;
      count++;
    }
    return count;
  }
  function availableSpace(tube) {
    return Math.max(0, tube.capacity - tube.colors.length);
  }
  function pourAmount(tubes, fromIndex, toIndex) {
    if (fromIndex === toIndex) return 0;
    if (fromIndex < 0 || toIndex < 0 || fromIndex >= tubes.length || toIndex >= tubes.length) return 0;
    const from = tubes[fromIndex];
    const to = tubes[toIndex];
    if (tubeIsEmpty(from) || tubeIsFull(to)) return 0;
    const color = tubeTopColor(from);
    if (!tubeCanReceive(to, color)) return 0;
    return Math.min(topRunLength(from), availableSpace(to));
  }
  function applyPour(tubes, fromIndex, toIndex) {
    const count = pourAmount(tubes, fromIndex, toIndex);
    if (count <= 0) return null;
    const from = tubes[fromIndex];
    const to = tubes[toIndex];
    const color = tubeTopColor(from);
    const next = tubes.slice();
    next[fromIndex] = {
      colors: from.colors.slice(0, from.colors.length - count),
      capacity: from.capacity
    };
    next[toIndex] = {
      colors: to.colors.concat(new Array(count).fill(color)),
      capacity: to.capacity
    };
    return { tubes: next, fromIndex, toIndex, color, count };
  }
  function tubesAreComplete(tubes) {
    return tubes.every((tube) => tubeIsEmpty(tube) || tubeIsSolved(tube));
  }

  // src/domain/level_solver.ts
  function serializeState(tubes) {
    return tubes.map(
      (tube) => tubeIsEmpty(tube) ? `E:${tube.capacity}` : `${tube.colors.join(",")}:${tube.capacity}`
    ).sort().join("|");
  }
  function getValidMoves(tubes) {
    const scored = [];
    let firstEmptyIndex = -1;
    for (let i = 0; i < tubes.length; i++) {
      if (tubeIsEmpty(tubes[i])) {
        firstEmptyIndex = i;
        break;
      }
    }
    for (let i = 0; i < tubes.length; i++) {
      const from = tubes[i];
      if (tubeIsEmpty(from) || tubeIsSolved(from)) continue;
      const color = tubeTopColor(from);
      const countToMove = topRunLength(from);
      const fromIsMono = from.colors.every((c) => c === color);
      for (let j = 0; j < tubes.length; j++) {
        if (i === j) continue;
        const to = tubes[j];
        if (tubeIsFull(to)) continue;
        if (tubeIsEmpty(to)) {
          if (fromIsMono) continue;
          if (j !== firstEmptyIndex) continue;
        } else if (tubeTopColor(to) !== color) {
          continue;
        }
        const space = to.capacity - to.colors.length;
        const pourCount = Math.min(countToMove, space);
        if (pourCount === 0) continue;
        let score = 0;
        const willSolveTarget = to.colors.length + pourCount === to.capacity && (tubeIsEmpty(to) || to.colors.every((c) => c === color));
        const willEmptySource = from.colors.length === pourCount;
        const willRevealNewColor = !willEmptySource && countToMove === pourCount;
        if (willSolveTarget) {
          score += 150;
        } else if (willEmptySource) {
          score += 80;
        } else if (willRevealNewColor) {
          score += 50;
        } else if (!tubeIsEmpty(to)) {
          score += pourCount === countToMove ? 35 : 10;
        } else {
          score += from.colors.length - pourCount > 0 ? 25 : 5;
        }
        scored.push({ move: { fromIndex: i, toIndex: j }, score });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.map((entry) => entry.move);
  }
  function createSolverTask(initialTubes, options = {}) {
    var _a2, _b2, _c2;
    const maxVisited = Math.max(1, Math.floor((_a2 = options.maxVisited) != null ? _a2 : 15e4));
    const maxDepth = Math.max(1, Math.floor((_b2 = options.maxDepth) != null ? _b2 : 150));
    const deadlineMs = Math.max(1, (_c2 = options.deadlineMs) != null ? _c2 : 4e3);
    const startTime = Date.now();
    const visited = /* @__PURE__ */ new Set();
    let nodes = 0;
    let cancelled = false;
    let finished = false;
    let outcome = null;
    let stopReason = null;
    const finalize = (moves, reason) => {
      if (outcome) return outcome;
      finished = true;
      outcome = { moves, nodes, reason };
      return outcome;
    };
    function* dfs(current, path) {
      if (stopReason) return null;
      nodes++;
      if (cancelled) {
        stopReason = "cancelled";
        return null;
      }
      if (nodes >= maxVisited) {
        stopReason = "limit";
        return null;
      }
      if (nodes % 32 === 0 && Date.now() - startTime >= deadlineMs) {
        stopReason = "timeout";
        return null;
      }
      if (nodes % 32 === 0) yield;
      if (tubesAreComplete(current)) return path.slice();
      if (path.length >= maxDepth) return null;
      const key = serializeState(current);
      if (visited.has(key)) return null;
      visited.add(key);
      const moves = getValidMoves(current);
      for (const move of moves) {
        if (stopReason) return null;
        if (path.length > 0) {
          const last = path[path.length - 1];
          if (last.fromIndex === move.toIndex && last.toIndex === move.fromIndex) continue;
        }
        const result = applyPour(current, move.fromIndex, move.toIndex);
        if (!result) continue;
        path.push(move);
        const found = yield* __yieldStar(dfs(result.tubes, path));
        path.pop();
        if (found) return found;
        if (stopReason) return null;
      }
      return null;
    }
    const iterator = dfs(cloneTubes(initialTubes), []);
    return {
      get nodes() {
        return nodes;
      },
      get cancelled() {
        return cancelled;
      },
      cancel() {
        cancelled = true;
      },
      step(maxMs) {
        if (finished) return outcome;
        if (cancelled) return finalize(null, "cancelled");
        if (Date.now() - startTime >= deadlineMs) return finalize(null, "timeout");
        const sliceStart = Date.now();
        while (true) {
          if (cancelled) return finalize(null, "cancelled");
          if (Date.now() - startTime >= deadlineMs) return finalize(null, "timeout");
          const next = iterator.next();
          if (next.done) {
            if (next.value && next.value.length >= 0) {
              return finalize(next.value, "solved");
            }
            return finalize(null, stopReason != null ? stopReason : "exhausted");
          }
          if (Date.now() - sliceStart >= maxMs) return null;
        }
      }
    };
  }
  function solveSync(tubes, options = {}) {
    const task = createSolverTask(tubes, options);
    for (; ; ) {
      const outcome = task.step(1e3);
      if (outcome) return outcome.moves;
    }
  }

  // src/domain/level_generator.ts
  var BASE_COLORS = 3;
  var MAX_COLORS = 16;
  var MAX_ATTEMPTS = 40;
  var VERIFY_NODE_BUDGET = 6e4;
  var LevelGenerator = class {
    generate(levelNumber) {
      const level = Math.max(1, Math.floor(levelNumber));
      const seed = level;
      const random = new Mulberry32(seed);
      const colorCount = getLevelColorCount(level);
      const tubeCount = colorCount + getVacantCount(colorCount);
      const capacity = getLevelCapacity(level);
      const colors = this.pickColors(colorCount, random);
      const tubes = this.generatePuzzle({
        colorCount,
        tubeCount,
        capacity,
        colors,
        random,
        levelNumber: level
      });
      return { levelNumber: level, tubes, optimalMoves: predefinedOptimalMoves(colorCount, capacity, seed) };
    }
    generateRandom(options) {
      var _a2;
      const colorCount = Math.max(1, Math.min(MAX_COLORS, Math.floor(options.colorCount)));
      const capacity = Math.max(4, Math.min(6, Math.floor((_a2 = options.capacity) != null ? _a2 : 4)));
      const seed = options.seed >>> 0;
      const random = new Mulberry32(seed);
      const tubeCount = colorCount + getVacantCount(colorCount);
      const colors = this.pickColors(colorCount, random);
      const tubes = this.generatePuzzle({
        colorCount,
        tubeCount,
        capacity,
        colors,
        random,
        levelNumber: -1
      });
      return { levelNumber: -1, tubes, optimalMoves: predefinedOptimalMoves(colorCount, capacity, seed) };
    }
    pickColors(count, random) {
      const indices = Array.from({ length: MAX_COLORS }, (_, i) => i);
      random.shuffle(indices);
      return indices.slice(0, count);
    }
    generatePuzzle(options) {
      const { colorCount, tubeCount, capacity, colors, random, levelNumber } = options;
      for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        const chunks = [];
        for (const color of colors) {
          if (levelNumber > 0 && levelNumber <= 3 && capacity === 4) {
            chunks.push([color, color], [color, color]);
          } else if (levelNumber > 0 && levelNumber <= 6 && capacity === 4) {
            if (random.nextBool()) {
              chunks.push([color, color], [color, color]);
            } else {
              chunks.push([color], [color], [color], [color]);
            }
          } else {
            for (let c = 0; c < capacity; c++) chunks.push([color]);
          }
        }
        random.shuffle(chunks);
        const segments = chunks.flat();
        const tubes2 = [];
        let segmentIndex = 0;
        for (let i = 0; i < colorCount; i++) {
          const tubeColors = [];
          for (let j = 0; j < capacity; j++) {
            tubeColors.push(segments[segmentIndex++]);
          }
          tubes2.push({ colors: tubeColors, capacity });
        }
        for (let i = colorCount; i < tubeCount; i++) {
          tubes2.push({ colors: [], capacity });
        }
        if (tubesAreComplete(tubes2)) continue;
        const solution = solveSync(tubes2, {
          maxVisited: VERIFY_NODE_BUDGET,
          maxDepth: 150,
          // Deterministic: effectively no wall-clock cutoff during generation.
          deadlineMs: 1e9
        });
        if (solution !== null && solution.length > 0) return tubes2;
      }
      const tubes = [];
      for (const color of colors) {
        tubes.push({ colors: new Array(capacity).fill(color), capacity });
      }
      for (let i = colorCount; i < tubeCount; i++) tubes.push({ colors: [], capacity });
      const first = tubes[0];
      const empty = tubes[colorCount];
      if (first && empty && first.colors.length > 0) {
        const moved = first.colors.pop();
        empty.colors.push(moved);
      }
      return tubes;
    }
  };
  function getLevelColorCount(level) {
    const safeLevel = Math.max(1, Math.floor(level));
    return Math.max(BASE_COLORS, Math.min(MAX_COLORS, BASE_COLORS + Math.floor((safeLevel - 1) / 3)));
  }
  function getVacantCount(colorCount) {
    if (colorCount <= 4) return 1;
    if (colorCount <= 12) return 2;
    return 3;
  }
  function getLevelCapacity(level) {
    if (level > 0) {
      if (level % 10 === 0) return 6;
      if (level % 5 === 0) return 5;
    }
    return 4;
  }
  function predefinedOptimalMoves(colorCount, capacity, seed) {
    const random = new Mulberry32(seed);
    const baseMoves = Math.round(colorCount * capacity * 1.2);
    const variance = random.nextInt(5) - 2;
    return Math.max(1, baseMoves + variance);
  }

  // src/domain/level.ts
  function calculateStars(optimalMoves, moves) {
    if (moves <= optimalMoves) return 3;
    if (moves <= Math.round(optimalMoves * 1.3)) return 2;
    return 1;
  }

  // src/domain/timer.ts
  function shouldGameHaveTimer(options) {
    if (!options.timerEnabled) return false;
    if (options.isRandom) return options.difficulty !== "Easy";
    return options.levelNumber >= 4;
  }
  function timerDurationForColorCount(colorCount) {
    return Math.round((30 + colorCount * 15) * 1.5);
  }
  function formatTime(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const minutes = Math.floor(safe / 60);
    const seconds = safe % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  }
  var Countdown = class {
    constructor(seconds) {
      this.accumulator = 0;
      this.fired = false;
      this.remaining = seconds === null ? null : Math.max(0, Math.floor(seconds));
    }
    reset(seconds) {
      this.remaining = seconds === null ? null : Math.max(0, Math.floor(seconds));
      this.accumulator = 0;
      this.fired = false;
    }
    /** Returns true exactly once, when the countdown reaches zero. */
    tick(deltaSeconds) {
      if (this.remaining === null || this.fired) return false;
      if (this.remaining <= 0) {
        this.fired = true;
        return true;
      }
      this.accumulator += Math.max(0, deltaSeconds);
      if (this.accumulator < 1) return false;
      const whole = Math.floor(this.accumulator);
      this.accumulator -= whole;
      this.remaining = Math.max(0, this.remaining - whole);
      if (this.remaining === 0) {
        this.fired = true;
        return true;
      }
      return false;
    }
  };

  // src/game/game_model.ts
  var GameModel = class {
    constructor(level, restore) {
      this.selected = null;
      this.pendingPour = null;
      this.complete = false;
      this.timedOut = false;
      this.level = level;
      this.initialTubes = cloneTubes(level.tubes);
      this.optimalMoves = level.optimalMoves;
      this.tubes = restore ? cloneTubes(restore.tubes) : cloneTubes(level.tubes);
      this.moves = restore ? Math.max(0, Math.floor(restore.moves)) : 0;
      this.history = restore ? restore.history.map((snapshot) => ({
        tubes: cloneTubes(snapshot.tubes),
        moves: Math.max(0, Math.floor(snapshot.moves))
      })) : [];
      this.complete = tubesAreComplete(this.tubes);
      this.selected = null;
      this.pendingPour = null;
      this.timedOut = false;
    }
    get colorCount() {
      const colors = /* @__PURE__ */ new Set();
      for (const tube of this.tubes) for (const color of tube.colors) colors.add(color);
      return colors.size;
    }
    get canUndo() {
      return this.history.length > 0 && !this.complete && !this.timedOut && this.pendingPour === null;
    }
    get isPouring() {
      return this.pendingPour !== null;
    }
    getPourIntent(fromIndex, toIndex) {
      if (fromIndex === toIndex) return null;
      if (fromIndex < 0 || toIndex < 0 || fromIndex >= this.tubes.length || toIndex >= this.tubes.length) {
        return null;
      }
      const from = this.tubes[fromIndex];
      const to = this.tubes[toIndex];
      if (tubeIsEmpty(from)) return null;
      const color = from.colors[from.colors.length - 1];
      let count = 0;
      for (let i = from.colors.length - 1; i >= 0; i--) {
        if (from.colors[i] !== color) break;
        count++;
      }
      const space = Math.max(0, to.capacity - to.colors.length);
      const moved = Math.min(count, space);
      if (moved <= 0) return null;
      if (!tubeIsEmpty(to) && to.colors[to.colors.length - 1] !== color) return null;
      return { fromIndex, toIndex, color, count: moved };
    }
    selectTube(index) {
      if (this.complete || this.timedOut || this.pendingPour !== null) return { type: "none" };
      if (index < 0 || index >= this.tubes.length) return { type: "none" };
      if (this.selected === null) {
        if (tubeIsEmpty(this.tubes[index])) return { type: "none" };
        this.selected = index;
        return { type: "selected", index };
      }
      if (this.selected === index) {
        this.selected = null;
        return { type: "deselected" };
      }
      const intent = this.getPourIntent(this.selected, index);
      if (intent) {
        this.selected = null;
        this.pendingPour = intent;
        return { type: "pour", pour: intent };
      }
      if (!tubeIsEmpty(this.tubes[index])) {
        this.selected = index;
        return { type: "selected", index };
      }
      this.selected = null;
      return { type: "deselected" };
    }
    /** Apply the pending pour. Call after the pour animation (or immediately). */
    completePour() {
      if (!this.pendingPour) return null;
      const intent = this.pendingPour;
      const beforeSolved = this.tubes.map((tube) => tubeIsSolved(tube));
      const result = applyPour(this.tubes, intent.fromIndex, intent.toIndex);
      if (!result) {
        this.pendingPour = null;
        return null;
      }
      this.history.push({ tubes: cloneTubes(this.tubes), moves: this.moves });
      this.tubes = result.tubes;
      this.moves += 1;
      this.pendingPour = null;
      this.selected = null;
      this.complete = tubesAreComplete(this.tubes);
      const newlySolved = [];
      for (let i = 0; i < this.tubes.length; i++) {
        if (!beforeSolved[i] && tubeIsSolved(this.tubes[i])) newlySolved.push(i);
      }
      return { intent, newlySolved, complete: this.complete };
    }
    /** Undo the last move. Moves only decrease when the setting is enabled. */
    undo(decrementMoves) {
      if (!this.canUndo) return false;
      const snapshot = this.history.pop();
      if (!snapshot) return false;
      this.tubes = cloneTubes(snapshot.tubes);
      this.moves = decrementMoves ? Math.max(0, this.moves - 1) : this.moves;
      this.complete = false;
      this.selected = null;
      this.pendingPour = null;
      return true;
    }
    reset() {
      this.tubes = cloneTubes(this.initialTubes);
      this.moves = 0;
      this.history = [];
      this.selected = null;
      this.pendingPour = null;
      this.complete = false;
      this.timedOut = false;
    }
    markTimedOut() {
      this.timedOut = true;
      this.selected = null;
      this.pendingPour = null;
    }
    serialize() {
      return {
        tubes: cloneTubes(this.tubes),
        moves: this.moves,
        history: this.history.map((snapshot) => ({
          tubes: cloneTubes(snapshot.tubes),
          moves: snapshot.moves
        }))
      };
    }
  };

  // src/game/hint_solver.ts
  var HintSolver = class {
    constructor() {
      this.task = null;
      this.generation = 0;
    }
    get currentGeneration() {
      return this.generation;
    }
    get running() {
      return this.task !== null;
    }
    begin(tubes, options = {}) {
      this.cancel();
      this.generation += 1;
      this.task = createSolverTask(cloneTubes(tubes), options);
      return this.generation;
    }
    update(budgetMs = 6) {
      if (!this.task) return null;
      const generation = this.generation;
      const outcome = this.task.step(budgetMs);
      if (!outcome) return null;
      this.task = null;
      return { generation, outcome };
    }
    cancel() {
      if (this.task) {
        this.task.cancel();
        this.task = null;
      }
      this.generation += 1;
    }
  };

  // src/game/layout.ts
  function sizePreset(tubeSize, capacity, colorCount) {
    switch (tubeSize) {
      case "slim":
        return { aspect: 4.4, minAspect: 3.6, maxWidth: 44 };
      case "medium":
        return { aspect: 3.4, minAspect: 2.9, maxWidth: 54 };
      case "wide":
        return { aspect: 2.6, minAspect: 2.2, maxWidth: 68 };
      case "adaptive":
      default:
        if (capacity >= 6 || colorCount >= 10) return { aspect: 4.4, minAspect: 3.6, maxWidth: 44 };
        if (capacity === 5 || colorCount >= 6) return { aspect: 3.6, minAspect: 3, maxWidth: 52 };
        return { aspect: 2.8, minAspect: 2.3, maxWidth: 64 };
    }
  }
  function candidateRows(tubeCount, capacity) {
    if (tubeCount <= 4) return [1];
    if (tubeCount <= 8) return capacity >= 6 ? [2, 3] : [2];
    if (tubeCount <= 12) return [2, 3];
    if (tubeCount <= 16) return [3, 4];
    return [4, 5];
  }
  function computeTubeLayout(options) {
    var _a2;
    const width = Math.max(1, options.width);
    const height = Math.max(1, options.height);
    const tubeCount = Math.max(1, options.tubeCount);
    const capacity = Math.max(1, options.capacity);
    const preset = sizePreset(options.tubeSize, capacity, options.colorCount);
    const marginX = 8;
    const marginY = 12;
    const availW = Math.max(1, width - marginX * 2);
    const availH = Math.max(1, height - marginY * 2);
    let best = null;
    let bestScore = -1;
    for (const rows2 of candidateRows(tubeCount, capacity)) {
      const base2 = Math.floor(tubeCount / rows2);
      const rem2 = tubeCount % rows2;
      if (base2 === 0) continue;
      const rowCounts2 = Array.from({ length: rows2 }, (_, i) => base2 + (i < rem2 ? 1 : 0));
      const maxCols2 = rowCounts2[0];
      const minSpacingX = maxCols2 >= 5 || width < 360 ? 5 : 7;
      const maxSpacingX = maxCols2 <= 3 ? 22 : 16;
      const spacingY2 = rows2 >= 4 || height < 520 ? 6 : 10;
      for (let aspect2 = preset.aspect; aspect2 >= preset.minAspect - 1e-3; aspect2 -= 0.05) {
        const maxWFromWidth = (availW - (maxCols2 - 1) * minSpacingX) / maxCols2;
        const maxHFromHeight = (availH - (rows2 - 1) * spacingY2) / rows2;
        let w2 = Math.min(maxWFromWidth, maxHFromHeight / aspect2);
        w2 = Math.max(8, Math.min(preset.maxWidth, w2));
        let h2 = w2 * aspect2;
        if (h2 > maxHFromHeight) {
          h2 = maxHFromHeight;
          w2 = h2 / aspect2;
        }
        if (w2 < 8 || h2 < 8) continue;
        const gridW = maxCols2 * w2 + (maxCols2 - 1) * minSpacingX;
        const gridH2 = rows2 * h2 + (rows2 - 1) * spacingY2;
        if (gridW > availW + 0.5 || gridH2 > availH + 0.5) continue;
        let spacingX2 = minSpacingX;
        if (maxCols2 > 1) {
          const remaining = availW - maxCols2 * w2;
          spacingX2 = Math.max(minSpacingX, Math.min(maxSpacingX, remaining / (maxCols2 - 1)));
        }
        const rowWidth = maxCols2 * w2 + (maxCols2 - 1) * spacingX2;
        const widthUtil = Math.min(1, rowWidth / width);
        const closeness = 1 - (preset.aspect - aspect2) / (preset.aspect - preset.minAspect + 1e-3) * 0.3;
        const score = w2 * h2 * (0.35 + widthUtil * 0.65) * closeness;
        if (score > bestScore) {
          bestScore = score;
          const startY2 = (height - gridH2) / 2;
          const positions2 = [];
          let index2 = 0;
          for (let r = 0; r < rows2; r++) {
            const count = rowCounts2[r];
            const thisRowWidth = count * w2 + (count - 1) * spacingX2;
            const startX = (width - thisRowWidth) / 2;
            const y = startY2 + r * (h2 + spacingY2);
            for (let c = 0; c < count; c++) {
              positions2.push({ x: startX + c * (w2 + spacingX2), y, w: w2, h: h2 });
              index2++;
            }
          }
          if (index2 === tubeCount) {
            best = {
              tubeW: w2,
              tubeH: h2,
              spacingX: spacingX2,
              spacingY: spacingY2,
              rowCounts: rowCounts2,
              positions: positions2,
              totalHeight: gridH2,
              startY: startY2
            };
          }
        }
      }
    }
    if (best) return best;
    const rows = (_a2 = candidateRows(tubeCount, capacity).slice(-1)[0]) != null ? _a2 : 1;
    const base = Math.max(1, Math.floor(tubeCount / rows));
    const rem = tubeCount % rows;
    const rowCounts = Array.from({ length: rows }, (_, i) => base + (i < rem ? 1 : 0));
    const maxCols = rowCounts[0];
    const spacingX = 2;
    const spacingY = 2;
    let w = Math.max(4, (availW - (maxCols - 1) * spacingX) / maxCols);
    let h = Math.max(4, (availH - (rows - 1) * spacingY) / rows);
    const aspect = h / w;
    if (aspect < preset.minAspect) {
      h = w * preset.minAspect;
      if (h * rows + (rows - 1) * spacingY > availH) {
        h = (availH - (rows - 1) * spacingY) / rows;
        w = h / preset.minAspect;
      }
    }
    const gridH = rows * h + (rows - 1) * spacingY;
    const startY = Math.max(0, (height - gridH) / 2);
    const positions = [];
    let index = 0;
    for (let r = 0; r < rows; r++) {
      const count = rowCounts[r];
      const rowWidth = count * w + (count - 1) * spacingX;
      const startX = (width - rowWidth) / 2;
      for (let c = 0; c < count; c++) {
        if (index >= tubeCount) break;
        positions.push({ x: startX + c * (w + spacingX), y: startY + r * (h + spacingY), w, h });
        index++;
      }
    }
    return { tubeW: w, tubeH: h, spacingX, spacingY, rowCounts, positions, totalHeight: gridH, startY };
  }

  // src/render/tube_renderer.ts
  var HINT_SOURCE = "#FFB300";
  var HINT_TARGET = "#4CAF50";
  function tubePath(ctx, x, y, w, h, inset = 0) {
    const ix = x + inset;
    const iy = y + inset;
    const iw = Math.max(1, w - inset * 2);
    const ih = Math.max(1, h - inset * 2);
    const bottomR = iw / 2;
    const topR = Math.min(6, iw / 2);
    ctx.beginPath();
    ctx.moveTo(ix + topR, iy);
    ctx.lineTo(ix + iw - topR, iy);
    ctx.quadraticCurveTo(ix + iw, iy, ix + iw, iy + topR);
    ctx.lineTo(ix + iw, iy + ih - bottomR);
    ctx.arc(ix + iw / 2, iy + ih - bottomR, bottomR, 0, Math.PI);
    ctx.lineTo(ix, iy + topR);
    ctx.quadraticCurveTo(ix, iy, ix + topR, iy);
    ctx.closePath();
  }
  function colorForCell(tube, index, deltaColor) {
    var _a2;
    if (index < tube.colors.length) return tube.colors[index];
    return (_a2 = deltaColor != null ? deltaColor : tube.colors[tube.colors.length - 1]) != null ? _a2 : 0;
  }
  function isMaskedCell(tube, index, superHard) {
    if (!superHard) return false;
    const run = topRunLength(tube);
    const topRunStart = tube.colors.length - run;
    return index < topRunStart;
  }
  function pseudoRandom(seed) {
    let state = seed >>> 0;
    return () => {
      state = Math.imul(state, 1664525) + 1013904223 >>> 0;
      return state / 4294967296;
    };
  }
  function renderTube(ctx, options) {
    var _a2, _b2, _c2, _d;
    const {
      tube,
      x,
      y,
      w,
      h,
      waterColors,
      iconColors,
      accent,
      selected = false,
      hintSource = false,
      hintTarget = false,
      superHard = false,
      frostSolved = false,
      instant = false,
      time,
      heightDelta = 0,
      deltaColor,
      seed = 1,
      opacity = 1
    } = options;
    const bottomInset = 1.8;
    const bottom = h - 4;
    const segmentHeight = Math.max(1, (h - 12) / tube.capacity);
    const units = Math.max(0, Math.min(tube.capacity, tube.colors.length + heightDelta));
    const innerWidth = w - bottomInset * 2;
    ctx.save();
    ctx.globalAlpha *= opacity;
    ctx.fillStyle = "rgba(12,12,17,0.86)";
    tubePath(ctx, x, y, w, h);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.025)";
    tubePath(ctx, x, y, w, h, bottomInset);
    ctx.fill();
    ctx.save();
    tubePath(ctx, x, y, w, h, bottomInset);
    ctx.clip();
    if (units > 1e-3) {
      const lastCell = Math.ceil(units) - 1;
      for (let i = 0; i <= lastCell; i++) {
        const fraction = Math.min(1, units - i);
        if (fraction <= 1e-3) continue;
        const cellBottom = y + bottom - i * segmentHeight;
        const cellTop = cellBottom - segmentHeight * fraction;
        const slot = colorForCell(tube, i, deltaColor);
        const masked = isMaskedCell(tube, i, superHard);
        const baseHex = masked ? "#F2F5F8" : (_a2 = waterColors[slot]) != null ? _a2 : "#FFFFFF";
        const base = (_b2 = parseHexColor(baseHex)) != null ? _b2 : 16777215;
        const highlight = cssColor(base, 1);
        const light = cssColor(base, 1);
        ctx.beginPath();
        ctx.moveTo(x + bottomInset, cellBottom);
        ctx.lineTo(x + w - bottomInset, cellBottom);
        ctx.lineTo(x + w - bottomInset, cellTop);
        const isTopCell = i === lastCell;
        if (isTopCell && !instant) {
          const amplitude = selected ? 2.6 : 1.8;
          const steps = Math.max(6, Math.floor(innerWidth / 5));
          for (let s = steps; s >= 0; s--) {
            const t = s / steps;
            const px = x + bottomInset + innerWidth * t;
            const wave = Math.sin(t * Math.PI * 2 + time * 4.6) * amplitude + Math.cos(t * Math.PI * 4 - time * 2.1) * (amplitude * 0.35);
            ctx.lineTo(px, cellTop + wave);
          }
        } else {
          ctx.quadraticCurveTo(x + w / 2, cellTop + 2.4, x + bottomInset, cellTop);
        }
        ctx.closePath();
        const gradient = ctx.createLinearGradient(x, 0, x + w, 0);
        gradient.addColorStop(0, cssColor(base, 0.72));
        gradient.addColorStop(0.18, highlight);
        gradient.addColorStop(0.62, light);
        gradient.addColorStop(1, cssColor(base, 0.62));
        ctx.fillStyle = gradient;
        ctx.fill();
        if (!isTopCell) {
          ctx.strokeStyle = "rgba(0,0,0,0.10)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x + bottomInset, cellTop);
          ctx.quadraticCurveTo(x + w / 2, cellTop + 2.4, x + w - bottomInset, cellTop);
          ctx.stroke();
        }
        if (isTopCell) {
          ctx.strokeStyle = "rgba(255,255,255,0.28)";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(x + bottomInset + 2, cellTop + 1);
          ctx.lineTo(x + w - bottomInset - 2, cellTop + 1);
          ctx.stroke();
        }
      }
      if (!(frostSolved && tubeIsSolved(tube))) {
        const fullCells = Math.floor(units + 1e-4);
        for (let i = 0; i < fullCells; i++) {
          if (isMaskedCell(tube, i, superHard)) continue;
          const slot = colorForCell(tube, i, deltaColor);
          const iconSize = Math.min(w * 0.52, segmentHeight * 0.5);
          if (iconSize < 5) continue;
          const cx = x + w / 2;
          const cy = y + bottom - (i + 0.5) * segmentHeight;
          const iconColor = (_c2 = iconColors[slot]) != null ? _c2 : "#FFFFFF";
          const iconIsLight = isLight((_d = parseHexColor(iconColor)) != null ? _d : 16777215);
          ctx.fillStyle = iconIsLight ? "rgba(0,0,0,0.16)" : "rgba(255,255,255,0.16)";
          ctx.beginPath();
          ctx.arc(cx, cy, iconSize * 0.64, 0, Math.PI * 2);
          ctx.fill();
          drawWaterSymbol(ctx, slot, cx, cy, iconSize, iconColor, 0.92);
        }
      }
      if (!instant) {
        const random = pseudoRandom(seed + tube.capacity * 7919 + tube.colors.length * 131);
        const liquidHeight = Math.min(tube.colors.length, units) * segmentHeight;
        const bubbleArea = Math.min(liquidHeight, units * segmentHeight);
        if (bubbleArea > 8) {
          ctx.fillStyle = "rgba(255,255,255,0.28)";
          for (let i = 0; i < 5; i++) {
            const xr = random();
            const yr = random();
            const radius = 0.9 + random() * 1.7;
            const speed = 0.5 + random() * 0.9;
            const bx = x + bottomInset + xr * innerWidth + Math.sin(time * 1.8 + i * 1.7) * 1.2;
            const by = y + bottom - (yr + time * 0.09 * speed) % 1 * bubbleArea;
            ctx.beginPath();
            ctx.arc(bx, by, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
    const sheen = ctx.createLinearGradient(x + bottomInset, 0, x + bottomInset + w * 0.42, 0);
    sheen.addColorStop(0, "rgba(255,255,255,0.20)");
    sheen.addColorStop(0.5, "rgba(255,255,255,0.045)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(x + bottomInset, y + 4, w * 0.4, h - 10);
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(x + w - bottomInset - 2.5, y + 5, 2.2, h - 12);
    if (frostSolved && tubeIsSolved(tube)) {
      renderFrost(ctx, x, y, w, h, seed);
    }
    ctx.restore();
    const borderColor = selected ? accent : hintSource ? HINT_SOURCE : hintTarget ? HINT_TARGET : "#30303B";
    const pulsing = 0.5 + 0.5 * Math.sin(time * 5);
    ctx.save();
    if (selected || hintSource || hintTarget) {
      ctx.shadowColor = borderColor;
      ctx.shadowBlur = 10 + pulsing * 8;
    }
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = selected || hintSource || hintTarget ? 2.4 : 1.6;
    tubePath(ctx, x, y, w, h);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = "rgba(255,255,255,0.055)";
    ctx.lineWidth = 1;
    tubePath(ctx, x, y, w, h, 2.4);
    ctx.stroke();
    const rimColor = selected ? accent : hintSource ? HINT_SOURCE : hintTarget ? HINT_TARGET : "#3C3C49";
    ctx.fillStyle = "#1B1B23";
    roundRect(ctx, x - 2, y - 3, w + 4, 6, 3);
    ctx.fill();
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = selected || hintSource || hintTarget ? 1.5 : 1;
    roundRect(ctx, x - 2, y - 3, w + 4, 6, 3);
    ctx.stroke();
    if (hintSource || hintTarget) {
      const color = hintSource ? HINT_SOURCE : HINT_TARGET;
      const pulse = Math.sin(time * 6) * 2;
      ctx.fillStyle = color;
      ctx.beginPath();
      if (hintSource) {
        ctx.moveTo(x + w / 2, y - 6 + pulse);
        ctx.lineTo(x + w / 2 - 5, y - 14 + pulse);
        ctx.lineTo(x + w / 2 + 5, y - 14 + pulse);
      } else {
        ctx.moveTo(x + w / 2, y - 16 - pulse);
        ctx.lineTo(x + w / 2 - 5, y - 8 - pulse);
        ctx.lineTo(x + w / 2 + 5, y - 8 - pulse);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
  function renderFrost(ctx, x, y, w, h, seed) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    const gradient = ctx.createLinearGradient(x, y, x + w, y + h);
    gradient.addColorStop(0, "rgba(224,247,250,0.30)");
    gradient.addColorStop(0.4, "rgba(128,222,234,0.10)");
    gradient.addColorStop(1, "rgba(178,235,242,0.24)");
    ctx.fillStyle = gradient;
    ctx.fillRect(x, y, w, h);
    const random = pseudoRandom(seed + 101);
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = 1;
    ctx.lineCap = "round";
    for (let i = 0; i < 4; i++) {
      let cx = x + 4 + random() * (w - 8);
      let cy = y + 8 + random() * (h - 16);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      const branches = 3 + Math.floor(random() * 3);
      for (let b = 0; b < branches; b++) {
        const angle = random() * Math.PI * 2;
        const len = 6 + random() * 10;
        cx = Math.max(x + 3, Math.min(x + w - 3, cx + Math.cos(angle) * len));
        cy = Math.max(y + 3, Math.min(y + h - 3, cy + Math.sin(angle) * len));
        ctx.lineTo(cx, cy);
      }
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    for (let i = 0; i < 5; i++) {
      const sx = x + 4 + random() * (w - 8);
      const sy = y + 4 + random() * (h - 8);
      const radius = 0.8 + random() * 1.4;
      ctx.beginPath();
      ctx.arc(sx, sy, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    const vignette = ctx.createRadialGradient(x + w / 2, y + h / 2, Math.min(w, h) * 0.18, x + w / 2, y + h / 2, Math.max(w, h) * 0.75);
    vignette.addColorStop(0, "rgba(224,247,250,0)");
    vignette.addColorStop(1, "rgba(128,222,234,0.42)");
    ctx.fillStyle = vignette;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }
  function tubeMouthPoint(x, y, w, h, angle, liftX, liftY) {
    const cx = x + w / 2 + liftX;
    const cy = y + h / 2 + liftY;
    const localX = 0;
    const localY = -h / 2;
    return {
      x: cx + localX * Math.cos(angle) - localY * Math.sin(angle),
      y: cy + localX * Math.sin(angle) + localY * Math.cos(angle)
    };
  }

  // src/screens/game.ts
  var GameScreen = class _GameScreen {
    constructor(options) {
      this.name = "game";
      this.generator = new LevelGenerator();
      this.hintSolver = new HintSolver();
      this.hits = new HitList();
      this.initialized = false;
      this.visible = false;
      this.mode = "level";
      this.levelNumber = 1;
      this.difficulty = "Easy";
      this.seed = 0;
      this.colorCount = 3;
      this.capacity = 4;
      this.countdown = new Countdown(null);
      this.timerAllowed = false;
      this.timerDuration = 0;
      this.superHard = false;
      this.frostSolved = false;
      this.instant = false;
      this.sound = true;
      this.undoDecrement = false;
      this.hintHelper = false;
      this.checkButton = false;
      this.layout = null;
      this.originX = 0;
      this.originY = 0;
      this.screenTime = 0;
      this.saveAccumulator = 0;
      this.pourAnim = null;
      this.particles = [];
      this.hint = null;
      this.solving = false;
      this.solvePurpose = "hint";
      this.hintRequest = null;
      this.completionRecorded = false;
      this.completionDialogShown = false;
      this.completionDelay = 0;
      this.completionStars = 0;
      this.timeoutShown = false;
      this.backgroundImage = null;
      this.options = options;
    }
    onShow(app) {
      this.visible = true;
      if (!this.initialized) {
        this.initialize(app);
        return;
      }
      this.platformAudio(app);
      if (this.model.complete && !this.completionDialogShown && !app.isModalOpen) {
        this.showCompletionDialog(app);
      }
    }
    onHide(app) {
      this.visible = false;
      if (!this.initialized) return;
      this.cancelHint();
      if (this.pourAnim || this.model.isPouring) {
        this.pourAnim = null;
        this.completePour(app, false);
      }
      this.saveGame(app);
      app.platform.audio.stopAll();
      app.platform.hideKeyboard();
    }
    initialize(app) {
      var _a2, _b2, _c2, _d, _e;
      const settings = app.getSettings();
      this.instant = settings.instantPouringEnabled;
      this.sound = settings.soundEffectsEnabled && !this.instant;
      this.superHard = settings.superHardModeEnabled;
      this.frostSolved = settings.blurSolvedTubesEnabled;
      this.undoDecrement = settings.undoDecrementsMoves;
      this.hintHelper = settings.hintHelperEnabled;
      this.checkButton = settings.hintHelperEnabled && settings.checkButtonEnabled;
      this.platformAudio(app);
      if (this.options.mode === "random") {
        this.mode = "random";
        const config = getDifficulty((_a2 = this.options.difficulty) != null ? _a2 : "Easy");
        this.difficulty = config.id;
        this.colorCount = config.colorCount;
        this.capacity = config.capacity;
        this.seed = (_b2 = this.options.seed) != null ? _b2 : createRandomSeed();
        this.levelNumber = -1;
        this.level = this.generator.generateRandom({
          colorCount: this.colorCount,
          seed: this.seed,
          capacity: this.capacity
        });
      } else {
        this.mode = "level";
        this.levelNumber = Math.max(1, Math.floor((_c2 = this.options.levelNumber) != null ? _c2 : 1));
        this.seed = this.levelNumber;
        this.colorCount = getLevelColorCount(this.levelNumber);
        this.capacity = getLevelCapacity(this.levelNumber);
        this.level = this.generator.generate(this.levelNumber);
      }
      this.colorCount = this.level.tubes.length > 0 ? new Set(this.level.tubes.flatMap((t) => t.colors)).size : this.colorCount;
      this.capacity = (_e = (_d = this.level.tubes[0]) == null ? void 0 : _d.capacity) != null ? _e : this.capacity;
      this.timerAllowed = shouldGameHaveTimer({
        timerEnabled: app.getSettings().timerEnabled,
        isRandom: this.mode === "random",
        levelNumber: this.levelNumber,
        difficulty: this.difficulty
      });
      this.timerDuration = timerDurationForColorCount(this.colorCount);
      let restored = null;
      if (!this.options.forceNew) {
        const saved = app.storage.getActiveGame();
        if (saved && this.matchesSaved(saved)) restored = saved;
      }
      let modelLevel = this.level;
      if (restored) {
        modelLevel = __spreadProps(__spreadValues({}, this.level), { optimalMoves: restored.optimalMoves });
        this.model = new GameModel(modelLevel, {
          tubes: restored.tubes,
          moves: restored.moves,
          history: restored.history
        });
      } else {
        this.model = new GameModel(modelLevel);
      }
      this.level = modelLevel;
      const restoredSeconds = restored && this.timerAllowed && restored.timeLeft !== null ? Math.min(this.timerDuration, Math.max(1, restored.timeLeft)) : null;
      this.countdown = new Countdown(
        this.timerAllowed ? restoredSeconds != null ? restoredSeconds : this.timerDuration : null
      );
      if (this.model.complete) {
        this.completionStars = calculateStars(this.model.optimalMoves, this.model.moves);
        this.completionRecorded = true;
        app.storage.clearActiveGame();
      }
      this.initialized = true;
      this.loadBackground(app, app.getSettings().customBackgroundPath);
      this.saveGame(app);
      this.platformAudio(app);
      if (this.model.complete) this.showCompletionDialog(app);
    }
    matchesSaved(saved) {
      if (saved.mode !== this.mode) return false;
      if (saved.colorCount !== this.colorCount || saved.capacity !== this.capacity) return false;
      if (this.mode === "level") {
        return saved.levelNumber === this.levelNumber;
      }
      return saved.difficulty === this.difficulty && saved.seed === this.seed;
    }
    async loadBackground(app, path) {
      if (!path) {
        this.backgroundImage = null;
        return;
      }
      const image = await app.platform.loadImage(path);
      this.backgroundImage = image;
    }
    platformAudio(app) {
      app.platform.audio.setEnabled(this.sound && this.visible);
    }
    update(dt, app) {
      this.screenTime += dt;
      this.updateParticles(dt);
      if (!this.initialized) return;
      if (this.pourAnim) {
        this.pourAnim.elapsed += dt;
        if (this.pourAnim.elapsed >= this.pourAnim.duration) {
          this.pourAnim = null;
          this.completePour(app, true);
        }
      }
      if (this.solving) {
        const update = this.hintSolver.update(6);
        if (update && update.generation === this.hintRequest) this.applySolveResult(app, update.outcome.moves);
      }
      if (this.completionDelay > 0 && !app.isModalOpen && !this.completionDialogShown) {
        this.completionDelay -= dt;
        if (this.completionDelay <= 0) this.showCompletionDialog(app);
      }
      if (this.visible && !app.isModalOpen && !this.model.complete && !this.model.timedOut && this.countdown.remaining !== null) {
        if (this.countdown.tick(dt)) {
          this.handleTimeout(app);
        }
        this.saveAccumulator += dt;
        if (this.saveAccumulator >= 5) {
          this.saveAccumulator = 0;
          this.saveGame(app);
        }
      }
    }
    applySolveResult(app, moves) {
      const purpose = this.solvePurpose;
      this.solving = false;
      this.hintRequest = null;
      if (purpose === "check") {
        const solvable = this.model.complete || moves !== null;
        app.showToast(app.t(solvable ? "levelSolvable" : "levelNotSolvable"));
        return;
      }
      if (moves && moves.length > 0) {
        const first = moves[0];
        if (this.model.getPourIntent(first.fromIndex, first.toIndex)) {
          this.hint = { from: first.fromIndex, to: first.toIndex };
          app.platform.vibrate("light");
          return;
        }
      }
      app.showToast(app.t("noSolutionPossible"));
    }
    cancelHint() {
      this.hintSolver.cancel();
      this.solving = false;
      this.hintRequest = null;
      this.hint = null;
    }
    startSolver(app, purpose) {
      if (!this.hintHelper || this.solving || this.model.complete || this.model.timedOut || this.pourAnim) {
        return;
      }
      this.cancelHint();
      this.solvePurpose = purpose;
      this.solving = true;
      this.hint = null;
      this.hintRequest = this.hintSolver.begin(this.model.tubes, {
        maxVisited: 15e4,
        maxDepth: 150,
        deadlineMs: 4e3
      });
    }
    findTube(x, y) {
      if (!this.layout) return null;
      const pad = Math.max(4, Math.min(12, this.layout.spacingX / 2));
      let best = null;
      let bestDistance = Number.POSITIVE_INFINITY;
      for (let i = 0; i < this.layout.positions.length; i++) {
        const pos = this.layout.positions[i];
        const left = this.originX + pos.x - pad;
        const right = this.originX + pos.x + pos.w + pad;
        const top = this.originY + pos.y - pad;
        const bottom = this.originY + pos.y + pos.h + pad;
        if (x < left || x > right || y < top || y > bottom) continue;
        const cx = this.originX + pos.x + pos.w / 2;
        const cy = this.originY + pos.y + pos.h / 2;
        const distance = (x - cx) ** 2 + (y - cy) ** 2;
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      }
      return best;
    }
    onTap(x, y, app) {
      if (!this.initialized) return;
      const barHit = this.hits.hit(x, y);
      if (barHit) {
        this.hits.tap(x, y);
        return;
      }
      if (this.model.complete || this.model.timedOut || this.pourAnim) return;
      const index = this.findTube(x, y);
      if (index === null) return;
      this.cancelHint();
      const result = this.model.selectTube(index);
      if (result.type === "selected" || result.type === "deselected") {
        app.platform.vibrate("light");
      } else if (result.type === "pour") {
        app.platform.vibrate("medium");
        this.startPour(app, result.pour);
      }
    }
    startPour(app, intent) {
      this.hint = null;
      if (this.instant) {
        this.completePour(app, true);
        return;
      }
      this.pourAnim = {
        intent,
        elapsed: 0,
        duration: this.sound ? 0.65 : 0.2
      };
      if (this.sound) app.platform.audio.play("pour");
    }
    completePour(app, allowDialog) {
      const result = this.model.completePour();
      if (!result) return;
      this.pourAnim = null;
      this.hint = null;
      if (result.newlySolved.length > 0 && !this.instant) {
        for (const index of result.newlySolved) {
          this.spawnVictoryBurst(index, app);
        }
        if (this.sound && this.visible) app.platform.audio.play("tubeComplete");
      }
      if (result.complete) {
        this.completionStars = calculateStars(this.model.optimalMoves, this.model.moves);
        if (!this.completionRecorded) {
          this.completionRecorded = true;
          if (this.mode === "random") {
            app.storage.recordRandomCompletion(this.model.moves);
          } else {
            app.storage.recordLevelCompletion(this.levelNumber, this.model.moves, this.completionStars);
          }
        }
        app.storage.clearActiveGame();
        app.platform.vibrate("heavy");
        if (this.sound && this.visible) app.platform.audio.play("levelComplete");
        if (allowDialog) {
          if (this.instant) this.showCompletionDialog(app);
          else this.completionDelay = 0.55;
        } else {
          this.completionDelay = 0;
        }
        return;
      }
      this.saveGame(app);
    }
    restart(app) {
      this.cancelHint();
      this.pourAnim = null;
      this.particles = [];
      this.completionDelay = 0;
      this.completionDialogShown = false;
      this.completionRecorded = false;
      this.completionStars = 0;
      this.timeoutShown = false;
      this.hint = null;
      this.model.reset();
      this.countdown.reset(this.timerAllowed ? this.timerDuration : null);
      this.saveAccumulator = 0;
      this.saveGame(app);
    }
    undo(app) {
      if (!this.initialized || this.pourAnim) return;
      this.cancelHint();
      if (this.model.undo(this.undoDecrement)) {
        app.platform.vibrate("light");
        this.saveGame(app);
      }
    }
    saveGame(app) {
      if (!this.initialized) return;
      if (this.model.complete || this.model.timedOut) {
        app.storage.clearActiveGame();
        return;
      }
      const snapshot = this.model.serialize();
      app.storage.saveActiveGame({
        mode: this.mode,
        levelNumber: this.mode === "level" ? this.levelNumber : -1,
        difficulty: this.mode === "random" ? this.difficulty : null,
        seed: this.seed,
        colorCount: this.colorCount,
        capacity: this.capacity,
        optimalMoves: this.model.optimalMoves,
        tubes: snapshot.tubes,
        moves: snapshot.moves,
        history: snapshot.history,
        timeLeft: this.countdown.remaining
      });
    }
    handleTimeout(app) {
      if (!this.initialized || this.timeoutShown || this.model.complete) return;
      this.timeoutShown = true;
      this.cancelHint();
      this.pourAnim = null;
      this.model.markTimedOut();
      this.countdown.remaining = 0;
      app.storage.clearActiveGame();
      app.platform.vibrate("heavy");
      app.platform.audio.stopAll();
      app.showModal(
        new DialogModal({
          title: app.t("timesUp"),
          message: app.t("timesUpDesc"),
          icon: "timerOff",
          iconColor: app.theme.danger,
          buttons: [
            {
              label: app.t("tryAgain"),
              kind: "primary",
              onClick: () => this.restart(app)
            },
            {
              label: app.t("home"),
              kind: "secondary",
              onClick: () => app.goHome()
            }
          ]
        })
      );
    }
    showCompletionDialog(app) {
      if (this.completionDialogShown || !this.model.complete) return;
      this.completionDialogShown = true;
      this.completionDelay = 0;
      const message = this.mode === "random" ? app.t("randomCompleteDesc", {
        difficulty: difficultyLabel(app, this.difficulty),
        moves: this.model.moves
      }) : app.t("levelCompleteDesc", { level: this.levelNumber, moves: this.model.moves });
      app.showModal(
        new DialogModal({
          title: app.t("levelComplete"),
          message,
          extraHeight: 64,
          renderExtra: (ctx, host, x, y, width) => {
            drawResultStars(ctx, host, x, y, width, this.completionStars);
            drawText(
              ctx,
              app.t("starsLabel", { stars: this.completionStars }),
              x + width / 2,
              y + 54,
              {
                size: 10,
                weight: 700,
                color: host.theme.subtext,
                align: "center",
                maxWidth: width,
                display: false
              }
            );
          },
          buttons: [
            {
              label: this.mode === "random" ? app.t("playAgain") : app.t("nextLevel"),
              kind: "primary",
              onClick: () => {
                if (this.mode === "random") {
                  app.replace(
                    new _GameScreen({
                      mode: "random",
                      difficulty: this.difficulty,
                      seed: createRandomSeed()
                    })
                  );
                } else {
                  app.replace(new _GameScreen({ mode: "level", levelNumber: this.levelNumber + 1 }));
                }
              }
            },
            {
              label: app.t("home"),
              kind: "secondary",
              onClick: () => app.goHome()
            }
          ]
        })
      );
    }
    spawnVictoryBurst(index, app) {
      var _a2, _b2, _c2;
      if (!this.layout || index < 0 || index >= this.layout.positions.length) return;
      const pos = this.layout.positions[index];
      const cx = this.originX + pos.x + pos.w / 2;
      const cy = this.originY + pos.y + pos.h / 2;
      const settings = app.getSettings();
      const color = (_c2 = settings.waterColors[(_b2 = (_a2 = this.model.tubes[index]) == null ? void 0 : _a2.colors[0]) != null ? _b2 : 0]) != null ? _c2 : "#FFFFFF";
      for (let i = 0; i < 28; i++) {
        const speed = 70 + Math.random() * 180;
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.5;
        this.particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.55,
          size: 2.5 + Math.random() * 3.2,
          color,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 8,
          star: Math.random() < 0.5
        });
      }
    }
    updateParticles(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const particle = this.particles[i];
        particle.life += dt;
        if (particle.life >= particle.maxLife) {
          this.particles.splice(i, 1);
          continue;
        }
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        particle.vy += 280 * dt;
        particle.angle += particle.spin * dt;
      }
    }
    render(ctx, app) {
      const m = app.platform.metrics;
      const theme = app.theme;
      if (!this.initialized) {
        drawText(ctx, app.t("loading"), m.width / 2, m.height / 2, {
          size: 14,
          weight: 600,
          color: theme.subtext,
          align: "center",
          display: false
        });
        return;
      }
      this.drawBackground(ctx, m.width, m.height);
      const settings = app.getSettings();
      const topBarY = m.safeTop + 8;
      const topBarH = 48;
      const bottomBarH = 48;
      const bottomBarY = m.height - m.safeBottom - bottomBarH - 8;
      const areaTop = topBarY + topBarH + 10;
      const areaBottom = bottomBarY - 10;
      const areaHeight = Math.max(80, areaBottom - areaTop);
      this.layout = computeTubeLayout({
        width: m.width - 4,
        height: areaHeight - 22,
        tubeCount: this.model.tubes.length,
        capacity: this.capacity,
        colorCount: this.model.colorCount,
        tubeSize: settings.tubeSize
      });
      this.originX = 2;
      this.originY = areaTop + 22;
      this.hits.reset();
      this.drawTubes(ctx, app, settings);
      this.drawParticles(ctx);
      this.drawTopBar(ctx, app, topBarY, topBarH);
      this.drawBottomBar(ctx, app, bottomBarY, bottomBarH);
    }
    drawBackground(ctx, width, height) {
      if (!this.backgroundImage) return;
      const iw = this.backgroundImage.width || width;
      const ih = this.backgroundImage.height || height;
      const scale = Math.max(width / iw, height / ih);
      const sw = width / scale;
      const sh = height / scale;
      const sx = (iw - sw) / 2;
      const sy = (ih - sh) / 2;
      try {
        ctx.drawImage(this.backgroundImage, sx, sy, sw, sh, 0, 0, width, height);
      } catch (e) {
        return;
      }
      ctx.fillStyle = "rgba(6,6,10,0.58)";
      ctx.fillRect(0, 0, width, height);
    }
    drawTubes(ctx, app, settings) {
      var _a2, _b2, _c2, _d, _e;
      if (!this.layout) return;
      const positions = this.layout.positions;
      const tubes = this.model.tubes;
      const anim = this.pourAnim;
      const progress = anim ? Math.min(1, anim.elapsed / anim.duration) : 1;
      const eased = progress * progress * (3 - 2 * progress);
      const fromIndex = (_a2 = anim == null ? void 0 : anim.intent.fromIndex) != null ? _a2 : -1;
      const toIndex = (_b2 = anim == null ? void 0 : anim.intent.toIndex) != null ? _b2 : -1;
      const renderSingle = (index, delta = 0, deltaColor) => {
        var _a3, _b3;
        const pos = positions[index];
        if (!pos) return;
        const selected = this.model.selected === index && !anim;
        const hintSource = ((_a3 = this.hint) == null ? void 0 : _a3.from) === index;
        const hintTarget = ((_b3 = this.hint) == null ? void 0 : _b3.to) === index;
        let offsetY = 0;
        if (selected) offsetY = this.instant ? -12 : -12 + Math.sin(this.screenTime * 6) * 2;
        else if (hintSource) offsetY = -8;
        renderTube(ctx, {
          tube: tubes[index],
          x: this.originX + pos.x,
          y: this.originY + pos.y + offsetY,
          w: pos.w,
          h: pos.h,
          waterColors: settings.waterColors,
          iconColors: settings.waterIconColors,
          accent: app.theme.accent,
          selected,
          hintSource,
          hintTarget,
          superHard: this.superHard,
          frostSolved: this.frostSolved,
          instant: this.instant,
          time: this.screenTime,
          heightDelta: delta,
          deltaColor,
          seed: index + 1
        });
      };
      if (!anim) {
        for (let i = 0; i < tubes.length; i++) {
          if (i !== this.model.selected) renderSingle(i);
        }
        if (this.model.selected !== null) renderSingle(this.model.selected);
        return;
      }
      const fromPos = positions[fromIndex];
      const toPos = positions[toIndex];
      if (!fromPos || !toPos) {
        for (let i = 0; i < tubes.length; i++) renderSingle(i);
        return;
      }
      for (let i = 0; i < tubes.length; i++) {
        if (i === fromIndex) continue;
        renderSingle(i, i === toIndex ? anim.intent.count * eased : 0, i === toIndex ? anim.intent.color : void 0);
      }
      const sign = toPos.x + toPos.w / 2 >= fromPos.x + fromPos.w / 2 ? 1 : -1;
      const bend = Math.sin(Math.min(1, progress) * Math.PI);
      const angle = sign * 0.55 * bend;
      const liftX = sign * Math.min(28, Math.abs(toPos.x - fromPos.x) * 0.12) * bend;
      const liftY = -14 * bend;
      const sourceX = this.originX + fromPos.x;
      const sourceY = this.originY + fromPos.y;
      ctx.save();
      const scx = sourceX + fromPos.w / 2 + liftX;
      const scy = sourceY + fromPos.h / 2 + liftY;
      ctx.translate(scx, scy);
      ctx.rotate(angle);
      ctx.translate(-(sourceX + fromPos.w / 2), -(sourceY + fromPos.h / 2));
      renderTube(ctx, {
        tube: tubes[fromIndex],
        x: sourceX,
        y: sourceY,
        w: fromPos.w,
        h: fromPos.h,
        waterColors: settings.waterColors,
        iconColors: settings.waterIconColors,
        accent: app.theme.accent,
        superHard: this.superHard,
        frostSolved: this.frostSolved,
        instant: this.instant,
        time: this.screenTime,
        heightDelta: -anim.intent.count * eased,
        deltaColor: anim.intent.color,
        seed: fromIndex + 1
      });
      ctx.restore();
      if (progress > 0.04 && progress < 0.98) {
        const mouth = tubeMouthPoint(sourceX, sourceY, fromPos.w, fromPos.h, angle, liftX, liftY);
        const targetX = this.originX + toPos.x + toPos.w / 2;
        const targetY = this.originY + toPos.y + 3;
        const controlX = (mouth.x + targetX) / 2;
        const controlY = Math.min(mouth.y, targetY) - Math.max(16, Math.abs(targetY - mouth.y) * 0.25);
        const color = (_c2 = settings.waterColors[anim.intent.color]) != null ? _c2 : "#FFFFFF";
        const alpha = Math.sin(Math.min(1, progress) * Math.PI);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "rgba(0,0,0,0.22)";
        ctx.lineWidth = Math.max(4, fromPos.w * 0.18);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(mouth.x, mouth.y);
        ctx.quadraticCurveTo(controlX, controlY, targetX, targetY);
        ctx.stroke();
        ctx.strokeStyle = cssColor((_d = parseHexColor(color)) != null ? _d : 16777215, 0.95);
        ctx.lineWidth = Math.max(2.5, fromPos.w * 0.12);
        ctx.stroke();
        for (const t of [0.35, 0.6, 0.82]) {
          const px = (1 - t) * (1 - t) * mouth.x + 2 * (1 - t) * t * controlX + t * t * targetX;
          const py = (1 - t) * (1 - t) * mouth.y + 2 * (1 - t) * t * controlY + t * t * targetY;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(px, py, Math.max(1.4, fromPos.w * 0.055), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = cssColor((_e = parseHexColor(color)) != null ? _e : 16777215, alpha * 0.45);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(targetX, targetY + 2, 8 + eased * 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
    drawParticles(ctx) {
      var _a2;
      for (const particle of this.particles) {
        const progress = Math.min(1, particle.life / particle.maxLife);
        const alpha = 1 - progress;
        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.angle);
        const color = cssColor((_a2 = parseHexColor(particle.color)) != null ? _a2 : 16777215, alpha);
        if (particle.star) {
          drawStar(ctx, 0, 0, particle.size, particle.size * 0.42, color);
        } else {
          ctx.fillStyle = color;
          ctx.fillRect(-particle.size, -particle.size * 0.35, particle.size * 2, particle.size * 0.7);
        }
        ctx.restore();
      }
    }
    drawTopBar(ctx, app, y, height) {
      const m = app.platform.metrics;
      const theme = app.theme;
      const x = 12;
      const w = m.width - 24;
      fillRoundRect(ctx, x, y, w, height, height / 2, theme.card);
      strokeRoundRect(ctx, x, y, w, height, height / 2, theme.border, 1);
      drawIcon(ctx, "back", x + 18, y + 14, 18, theme.text);
      this.hits.add("game-back", x + 6, y + 4, 38, 40, () => app.back());
      const hasTimer = this.countdown.remaining !== null;
      const titleCenter = x + w / 2 - (hasTimer ? 34 : 0);
      const title = this.mode === "random" ? app.t("randomTitle") : app.t("levelTitle", { level: this.levelNumber });
      drawText(ctx, title, titleCenter, y + height / 2 + 1, {
        size: 16,
        weight: 900,
        color: theme.text,
        align: "center",
        maxWidth: w - (hasTimer ? 168 : 90),
        uppercase: true
      });
      if (hasTimer && this.countdown.remaining !== null) {
        const low = this.countdown.remaining <= 15;
        const pillW = 66;
        const pillX = x + w - 114;
        fillRoundRect(ctx, pillX, y + 11, pillW, 26, 13, low ? theme.dangerSoft : theme.accentSoft);
        drawIcon(ctx, "clock", pillX + 8, y + 18, 12, low ? theme.danger : theme.accent);
        drawText(ctx, formatTime(this.countdown.remaining), pillX + 25, y + 25, {
          size: 12,
          weight: 800,
          color: low ? theme.danger : theme.text,
          maxWidth: pillW - 30
        });
      }
      drawIcon(ctx, "refresh", x + w - 34, y + 15, 17, theme.text);
      this.hits.add("game-restart", x + w - 46, y + 5, 38, 38, () => this.showRestartDialog(app));
    }
    drawBottomBar(ctx, app, y, height) {
      const m = app.platform.metrics;
      const theme = app.theme;
      const x = 12;
      const w = m.width - 24;
      fillRoundRect(ctx, x, y, w, height, height / 2, theme.card);
      strokeRoundRect(ctx, x, y, w, height, height / 2, theme.border, 1);
      const canUndo = this.model.canUndo && !this.pourAnim;
      const undoColor = canUndo ? theme.accent : theme.faint;
      drawIcon(ctx, "undo", x + 16, y + 15, 16, undoColor);
      drawText(ctx, app.t("undo"), x + 36, y + height / 2 + 1, {
        size: 12,
        weight: 800,
        color: undoColor,
        maxWidth: 46,
        uppercase: true
      });
      if (canUndo) {
        this.hits.add("game-undo", x + 6, y + 4, 78, height - 8, () => this.undo(app));
      }
      drawText(ctx, app.t("moves"), m.width / 2 - 12, y + height / 2 + 1, {
        size: 10,
        weight: 700,
        color: theme.subtext,
        align: "right",
        maxWidth: 48,
        uppercase: true
      });
      drawText(ctx, String(this.model.moves), m.width / 2 + 2, y + height / 2, {
        size: 17,
        weight: 800,
        color: theme.text,
        maxWidth: 44
      });
      if (this.hintHelper) {
        const isCheck = this.checkButton;
        const color = isCheck ? theme.success : theme.warning;
        const label = app.t(isCheck ? "check" : "hint");
        const groupRight = x + w - 12;
        if (this.solving) {
          this.drawSpinner(ctx, groupRight - 48, y + height / 2, 7, color);
          drawText(ctx, app.t("solving"), groupRight, y + height / 2 + 1, {
            size: 10,
            weight: 700,
            color,
            align: "right",
            maxWidth: 40
          });
        } else {
          drawIcon(ctx, isCheck ? "check" : "bulb", groupRight - 62, y + 15, 16, color);
          drawText(ctx, label, groupRight, y + height / 2 + 1, {
            size: 12,
            weight: 800,
            color,
            align: "right",
            maxWidth: 46,
            uppercase: true
          });
          this.hits.add("game-solve", groupRight - 66, y + 4, 70, height - 8, () => {
            this.startSolver(app, isCheck ? "check" : "hint");
          });
        }
      }
    }
    drawSpinner(ctx, cx, cy, radius, color) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(cx, cy, radius, this.screenTime * 5, this.screenTime * 5 + Math.PI * 1.4);
      ctx.stroke();
      ctx.restore();
    }
    showRestartDialog(app) {
      app.showModal(
        new DialogModal({
          title: app.t("restartLevel"),
          message: app.t("restartLevelDesc"),
          icon: "refresh",
          iconColor: app.theme.danger,
          buttons: [
            {
              label: app.t("restart"),
              kind: "danger",
              onClick: () => this.restart(app)
            },
            { label: app.t("cancel"), kind: "secondary" }
          ]
        })
      );
    }
  };

  // src/ui/app.ts
  var WaterSortApp = class {
    constructor(platform2) {
      this.version = "1.0.0";
      this.stack = [];
      this.modal = null;
      this.modalStartedAt = 0;
      this.ripples = [];
      this.toastText = "";
      this.toastUntil = 0;
      this.lastTime = 0;
      this.started = false;
      this.touchStartX = 0;
      this.touchStartY = 0;
      this.touchStartTime = 0;
      this.dragging = false;
      this.touchActive = false;
      this.loop = () => {
        const now = this.platform.now();
        const dt = Math.min(0.05, Math.max(0, (now - this.lastTime) / 1e3));
        this.lastTime = now;
        this.update(dt);
        this.render();
        const raf = typeof requestAnimationFrame === "function" ? requestAnimationFrame : (callback) => setTimeout(() => callback(Date.now()), 16);
        raf(() => this.loop());
      };
      this.platform = platform2;
      this.storage = new StorageRepository(platform2.getStorage());
      const loadedFont = platform2.loadDisplayFont();
      setDisplayFontFamily(loadedFont);
      this._theme = buildUiTheme(this.storage.getSettings().themePack);
    }
    get theme() {
      return this._theme;
    }
    get locale() {
      return this.storage.getSettings().locale;
    }
    get fontFamily() {
      return this.platform.fontFamily;
    }
    get isModalOpen() {
      return this.modal !== null;
    }
    t(key, params) {
      return translate(this.locale, key, params);
    }
    getSettings() {
      return this.storage.getSettings();
    }
    refreshTheme() {
      this._theme = buildUiTheme(this.storage.getSettings().themePack);
    }
    start() {
      var _a2, _b2;
      if (this.started) return;
      this.started = true;
      this.current = new HomeScreen();
      (_b2 = (_a2 = this.current).onShow) == null ? void 0 : _b2.call(_a2, this);
      this.platform.bindTouch({
        start: (x, y) => this.onTouchStart(x, y),
        move: (x, y) => this.onTouchMove(x, y),
        end: (x, y) => this.onTouchEnd(x, y)
      });
      this.platform.onHide(() => this.handleHide());
      this.platform.onShow(() => this.handleShow());
      this.platform.onResize(() => this.refreshTheme());
      this.lastTime = this.platform.now();
      this.loop();
    }
    update(dt) {
      var _a2, _b2, _c2, _d;
      if (this.storage.getSettings().themePack !== this._theme.id) {
        this._theme = buildUiTheme(this.storage.getSettings().themePack);
      }
      (_b2 = (_a2 = this.current).update) == null ? void 0 : _b2.call(_a2, dt, this);
      (_d = (_c2 = this.modal) == null ? void 0 : _c2.update) == null ? void 0 : _d.call(_c2, dt, this);
      const now = this.platform.now();
      this.ripples = this.ripples.filter((ripple) => now - ripple.start < 360);
    }
    render() {
      const { width, height } = this.platform.metrics;
      const ctx = this.platform.ctx;
      ctx.save();
      this.drawBaseBackground(ctx, width, height);
      this.current.render(ctx, this);
      for (const ripple of this.ripples) {
        const progress = Math.min(1, (this.platform.now() - ripple.start) / 360);
        ctx.strokeStyle = cssColor(16777215, 0.22 * (1 - progress));
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, 6 + progress * 22, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (this.modal) {
        if (!this.modal.fullscreen) {
          drawBackdrop(ctx, width, height);
        }
        const fade = Math.min(1, (this.platform.now() - this.modalStartedAt) / 160);
        ctx.save();
        ctx.globalAlpha = fade;
        this.modal.render(ctx, this);
        ctx.restore();
      }
      this.drawToast(ctx, width);
      ctx.restore();
    }
    drawBaseBackground(ctx, width, height) {
      const theme = this._theme;
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, width, height);
      const glow = ctx.createRadialGradient(width * 0.5, height * 0.05, 0, width * 0.5, height * 0.05, height * 0.6);
      glow.addColorStop(0, cssColor(this.hexToRgb(theme.accent), 0.09));
      glow.addColorStop(0.55, cssColor(this.hexToRgb(theme.accent), 0.025));
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
    }
    hexToRgb(hex) {
      return parseInt(hex.replace("#", ""), 16) || 16777215;
    }
    drawToast(ctx, width) {
      if (!this.toastText) return;
      const now = this.platform.now();
      if (now >= this.toastUntil) {
        this.toastText = "";
        return;
      }
      const remaining = this.toastUntil - now;
      const alpha = Math.min(1, remaining / 320);
      const { safeTop } = this.platform.metrics;
      const maxWidth = width - 40;
      const fontSize = 13;
      const textWidth = Math.min(maxWidth - 28, this.measureToast(ctx, this.toastText, fontSize));
      const panelW = textWidth + 28;
      const panelH = 38;
      const x = (width - panelW) / 2;
      const y = safeTop + 14;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.shadowColor = "rgba(0,0,0,0.4)";
      ctx.shadowBlur = 12;
      ctx.fillStyle = "rgba(24,24,31,0.96)";
      this.roundRect(ctx, x, y, panelW, panelH, 19);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.lineWidth = 1;
      this.roundRect(ctx, x, y, panelW, panelH, 19);
      ctx.stroke();
      drawText(ctx, this.toastText, width / 2, y + panelH / 2 + 1, {
        size: fontSize,
        weight: 600,
        color: "#FFFFFF",
        align: "center",
        maxWidth: panelW - 24,
        display: false
      });
      ctx.restore();
    }
    measureToast(ctx, text, size) {
      ctx.save();
      ctx.font = `600 ${size}px "PingFang SC", "Helvetica Neue", Arial, sans-serif`;
      const width = ctx.measureText(text).width;
      ctx.restore();
      return width;
    }
    roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }
    onTouchStart(x, y) {
      var _a2, _b2, _c2, _d;
      this.touchActive = true;
      this.touchStartX = x;
      this.touchStartY = y;
      this.touchStartTime = this.platform.now();
      this.dragging = false;
      if (this.modal) (_b2 = (_a2 = this.modal).onDragStart) == null ? void 0 : _b2.call(_a2, x, y, this);
      else (_d = (_c2 = this.current).onDragStart) == null ? void 0 : _d.call(_c2, x, y, this);
    }
    onTouchMove(x, y) {
      var _a2, _b2, _c2, _d;
      if (!this.touchActive) return;
      if (!this.dragging) {
        const dx = x - this.touchStartX;
        const dy = y - this.touchStartY;
        if (dx * dx + dy * dy > 64) this.dragging = true;
      }
      if (this.dragging) {
        if (this.modal) (_b2 = (_a2 = this.modal).onDragMove) == null ? void 0 : _b2.call(_a2, x, y, this);
        else (_d = (_c2 = this.current).onDragMove) == null ? void 0 : _d.call(_c2, x, y, this);
      }
    }
    onTouchEnd(x, y) {
      var _a2, _b2, _c2, _d;
      if (!this.touchActive) return;
      this.touchActive = false;
      if (this.modal) (_b2 = (_a2 = this.modal).onDragEnd) == null ? void 0 : _b2.call(_a2, x, y, this);
      else (_d = (_c2 = this.current).onDragEnd) == null ? void 0 : _d.call(_c2, x, y, this);
      const elapsed = this.platform.now() - this.touchStartTime;
      if (!this.dragging && elapsed < 700) {
        this.ripples.push({ x, y, start: this.platform.now() });
        if (this.modal) this.modal.onTap(x, y, this);
        else this.current.onTap(x, y, this);
      }
      this.dragging = false;
    }
    handleHide() {
      var _a2, _b2, _c2, _d;
      (_b2 = (_a2 = this.modal) == null ? void 0 : _a2.onHide) == null ? void 0 : _b2.call(_a2, this);
      (_d = (_c2 = this.current).onHide) == null ? void 0 : _d.call(_c2, this);
      this.platform.audio.stopAll();
      this.platform.hideKeyboard();
    }
    handleShow() {
      var _a2, _b2, _c2, _d;
      (_b2 = (_a2 = this.current).onShow) == null ? void 0 : _b2.call(_a2, this);
      (_d = (_c2 = this.modal) == null ? void 0 : _c2.onShow) == null ? void 0 : _d.call(_c2, this);
      this.lastTime = this.platform.now();
    }
    navigate(screen) {
      var _a2, _b2, _c2, _d;
      if (this.current) {
        (_b2 = (_a2 = this.current).onHide) == null ? void 0 : _b2.call(_a2, this);
        this.stack.push(this.current);
      }
      this.current = screen;
      this.modal = null;
      (_d = (_c2 = this.current).onShow) == null ? void 0 : _d.call(_c2, this);
    }
    replace(screen) {
      var _a2, _b2, _c2, _d;
      (_b2 = (_a2 = this.current).onHide) == null ? void 0 : _b2.call(_a2, this);
      this.current = screen;
      this.modal = null;
      (_d = (_c2 = this.current).onShow) == null ? void 0 : _d.call(_c2, this);
    }
    back() {
      var _a2, _b2, _c2, _d;
      (_b2 = (_a2 = this.current).onHide) == null ? void 0 : _b2.call(_a2, this);
      const previous = this.stack.pop();
      this.current = previous != null ? previous : new HomeScreen();
      this.modal = null;
      (_d = (_c2 = this.current).onShow) == null ? void 0 : _d.call(_c2, this);
    }
    goHome() {
      var _a2, _b2, _c2, _d;
      (_b2 = (_a2 = this.current).onHide) == null ? void 0 : _b2.call(_a2, this);
      this.stack = [];
      this.current = new HomeScreen();
      this.modal = null;
      (_d = (_c2 = this.current).onShow) == null ? void 0 : _d.call(_c2, this);
    }
    showModal(modal) {
      var _a2, _b2, _c2, _d;
      (_b2 = (_a2 = this.modal) == null ? void 0 : _a2.onHide) == null ? void 0 : _b2.call(_a2, this);
      this.platform.hideKeyboard();
      this.modal = modal;
      this.modalStartedAt = this.platform.now();
      (_d = (_c2 = this.modal).onShow) == null ? void 0 : _d.call(_c2, this);
    }
    closeModal() {
      var _a2, _b2;
      (_b2 = (_a2 = this.modal) == null ? void 0 : _a2.onHide) == null ? void 0 : _b2.call(_a2, this);
      this.modal = null;
      this.platform.hideKeyboard();
    }
    showToast(text, durationSeconds = 2) {
      this.toastText = text;
      this.toastUntil = this.platform.now() + Math.max(0.8, durationSeconds) * 1e3;
    }
    startLevel(levelNumber, forceNew = false) {
      this.navigate(
        new GameScreen({
          mode: "level",
          levelNumber: Math.max(1, Math.floor(levelNumber)),
          forceNew
        })
      );
    }
    startRandom(difficulty, seed) {
      this.navigate(new GameScreen({ mode: "random", difficulty, seed }));
    }
    startSavedGame() {
      var _a2;
      const saved = this.storage.getActiveGame();
      if (!saved) {
        this.startLevel(this.storage.getProgress().currentLevel);
        return;
      }
      const options = saved.mode === "level" ? { mode: "level", levelNumber: saved.levelNumber } : { mode: "random", difficulty: (_a2 = saved.difficulty) != null ? _a2 : "Easy", seed: saved.seed };
      this.navigate(new GameScreen(options));
    }
    openRandomDifficulty() {
      this.showModal(new RandomDifficultyModal());
    }
  };

  // src/bootstrap/main.ts
  var platform = null;
  var _a, _b, _c;
  try {
    platform = createWechatPlatform();
    const app = new WaterSortApp(platform);
    app.start();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const canvas = (_a = platform == null ? void 0 : platform.canvas) != null ? _a : typeof wx !== "undefined" && typeof wx.createCanvas === "function" ? wx.createCanvas() : null;
    const ctx = (_c = (_b = platform == null ? void 0 : platform.ctx) != null ? _b : canvas == null ? void 0 : canvas.getContext("2d")) != null ? _c : null;
    if (canvas && ctx) {
      const w = platform ? platform.metrics.width : canvas.width;
      const h = platform ? platform.metrics.height : canvas.height;
      ctx.fillStyle = "#121212";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "16px sans-serif";
      ctx.fillText(translate("zh", "appTitle"), 24, 60);
      ctx.fillStyle = "#FF5A6E";
      ctx.font = "12px sans-serif";
      ctx.fillText(translate("zh", "unsupported"), 24, 84);
      ctx.fillStyle = "#8E8E9D";
      ctx.fillText(message.slice(0, 180), 24, 104);
    }
  }
})();
