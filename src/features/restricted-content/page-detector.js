import { RESTRICTED_ARTICLE_ROUTE } from "./url-policy.js";

export function createRestrictedPageDetector(config) {
  const { path, title, target, urlPolicy } = config || {};
  if (
    typeof path !== "function" ||
    typeof title !== "function" ||
    typeof target !== "function" ||
    !urlPolicy ||
    typeof urlPolicy.originalUrl !== "function"
  )
    throw new TypeError("Restricted Page Detector configuration is invalid");
  const detect = () => {
    const pathname = path();
    const match = RESTRICTED_ARTICLE_ROUTE.exec(pathname);
    if (!match || !title().includes("安全访问中心")) return null;
    const id = match[1];
    const originalAnchor = String(target() || "").trim();
    if (!new RegExp(`/article/${id}(?:[/?#]|$)`).test(originalAnchor)) return null;
    return Object.freeze({
      type: "article",
      id,
      path: pathname,
      origUrl: urlPolicy.originalUrl("article", id),
    });
  };
  return Object.freeze({ detect });
}
