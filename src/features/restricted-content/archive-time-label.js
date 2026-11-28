// 拿不到洛谷真實發表時間時，那一行顯示的其實是**保存站入檔時間** ——
// 實測能差三個月（2l4x53kj：入檔 2026-01-02，真實發表 2025-10-01）。
// 文章範本顯示「建立時間」，因此要改成實際對應的「存檔時間」。
//
// 適用範圍：由 publish-time.js 的 pickPublishTime 決定 —— 取不到真值才改文案。
//
// ★ 冪等：改完文案後原標籤就不再出現，重複呼叫不會二次替換。呼叫方的定位正則
//   必須同時容忍改後的「存檔時間」，否則觀察器下一輪會找不到那一行。
const ARCHIVE_LABEL = "存档时间";

export function relabelArchiveTime(elements, label) {
  if (typeof label !== "string" || !label || label === ARCHIVE_LABEL) return 0;
  let changed = 0;
  for (const element of elements || []) {
    if (!element || typeof element.querySelectorAll !== "function") continue;
    const targets = [element, ...element.querySelectorAll("*")];
    for (const node of targets)
      for (const child of node.childNodes || []) {
        // 只改文字節點：整段 textContent 賦值會抹掉兄弟元素。
        if (child.nodeType !== 3) continue;
        const text = child.nodeValue || "";
        if (!text.includes(label)) continue;
        child.nodeValue = text.split(label).join(ARCHIVE_LABEL);
        changed += 1;
      }
  }
  return changed;
}
