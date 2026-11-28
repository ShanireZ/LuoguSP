export const RESTRICTED_ARTICLE_ROUTE = /^\/article\/([A-Za-z0-9]+)\/?$/;

export const isRestrictedArticleTarget = (type, id) =>
  type === "article" && typeof id === "string" && /^[A-Za-z0-9]+$/.test(id);

export function createRestrictedUrlPolicy() {
  return Object.freeze({
    originalUrl: (type, id) => {
      if (!isRestrictedArticleTarget(type, id))
        throw new TypeError("Restricted original URL target is invalid");
      return `https://www.luogu.com/article/${id}`;
    },
  });
}
