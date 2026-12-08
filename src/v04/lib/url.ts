export const url = (path = '/'): string => {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const clean = path.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!clean) return `${base}/`;
  return `${base}/${clean}/`;
};

export const assetUrl = (path: string): string => {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const clean = path.replace(/^\/+/, '');
  return `${base}/${clean}`;
};

export const canonicalFromPath = (pathname: string, site = 'https://kalventech.com'): string => {
  const cleanSite = site.replace(/\/$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withSlash = cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`;
  return `${cleanSite}${withSlash}`;
};
