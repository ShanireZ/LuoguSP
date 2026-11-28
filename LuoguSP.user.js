// ==UserScript==
// @name         LuoguSP
// @namespace    https://github.com/ShanireZ/LuoguSP
// @version      2.14.12
// @description  LuoguSP：題號顯示難度顏色 / 題目懸停顯示預覽卡 / 使用者名稱/頭像懸停顯示預覽卡 / 個人頁顯示個人介紹 / 受限文章解限 / IDE 模式一鍵測試所有樣例
// @author       ShanireZ, realskc (Until 1.8.2)
// @license      GPL-3.0
// @match        https://www.luogu.com.cn/*
// @homepageURL   https://github.com/ShanireZ/LuoguSP
// @supportURL    https://github.com/ShanireZ/LuoguSP/issues
// @updateURL     https://cnb.cool/Round1/LuoguSP/-/git/raw/main/LuoguSP.user.js
// @downloadURL   https://cnb.cool/Round1/LuoguSP/-/git/raw/main/LuoguSP.user.js
// @sandbox      raw
// @connect      luogusp.round1.cc
// @grant        GM_xmlhttpRequest
// @require      https://luogusp.round1.cc/releases/2.14.12/compat/early-gate.62777254a1b49d51.js#sha256=62777254a1b49d518e457a1028625049f7274ad037c214acf63a393749341fc4
// @require      https://luogusp.round1.cc/releases/2.14.12/compat/runtime.277e2d1debf3cabd.js#sha256=277e2d1debf3cabde9ab75e9b357d7eccdbd9a44ecf4c91766d898f8b3a9699e
// @run-at       document-start
// ==/UserScript==
(()=>{var i=globalThis.__LUOGUSP_CDN_RUNTIME__;(!i||i.apiVersion!==1)&&console.error("LuoguSP CDN runtime was not initialized. Please update or reinstall LuoguSP.");})();
