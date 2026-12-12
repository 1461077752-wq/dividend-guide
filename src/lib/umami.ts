const websiteId = import.meta.env.PUBLIC_UMAMI_WEBSITE_ID?.trim();

export const umami = websiteId ? { scriptUrl: '/analytics/script.js', websiteId } : undefined;
