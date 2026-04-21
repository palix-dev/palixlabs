/**
 * WordPress + WooCommerce REST API client.
 *
 * Credentials:
 *   - WooCommerce: Consumer Key + Consumer Secret (Basic Auth over HTTPS)
 *   - WordPress:   Application Password (username + app password over HTTPS)
 *
 * Both are stored encrypted via window.palix.secure.*
 */

export interface SiteConfig {
  url: string;                 // e.g., https://espacegamers.ma
  wcConsumerKey?: string;
  wcConsumerSecret?: string;
  wpUsername?: string;
  wpAppPassword?: string;
}

class ApiError extends Error {
  constructor(public status: number, public body: unknown, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(
  site: SiteConfig,
  endpoint: string,
  options: {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    body?: unknown;
    auth?: 'wc' | 'wp';
    params?: Record<string, string | number | boolean>;
  } = {},
): Promise<T> {
  const { method = 'GET', body, auth = 'wc', params } = options;
  const base = site.url.replace(/\/$/, '');
  const url = new URL(endpoint, base);

  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      url.searchParams.set(k, String(v));
    });
  }

  // Reject non-HTTPS outright
  if (url.protocol !== 'https:') {
    throw new ApiError(0, null, 'Only HTTPS connections are allowed for security.');
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  if (auth === 'wc') {
    if (!site.wcConsumerKey || !site.wcConsumerSecret) {
      throw new ApiError(401, null, 'Missing WooCommerce credentials');
    }
    const token = btoa(`${site.wcConsumerKey}:${site.wcConsumerSecret}`);
    headers['Authorization'] = `Basic ${token}`;
  } else if (auth === 'wp') {
    if (!site.wpUsername || !site.wpAppPassword) {
      throw new ApiError(401, null, 'Missing WordPress credentials');
    }
    const token = btoa(`${site.wpUsername}:${site.wpAppPassword}`);
    headers['Authorization'] = `Basic ${token}`;
  }

  const res = await fetch(url.toString(), {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  const json = text ? safeJson(text) : null;

  if (!res.ok) {
    throw new ApiError(res.status, json, `${res.status} ${res.statusText}`);
  }

  return json as T;
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

// ============================================================
// Public API surface
// ============================================================

export const api = {
  async testConnection(site: SiteConfig): Promise<{ ok: boolean; message: string }> {
    try {
      await request(site, '/wp-json/wc/v3/system_status', { auth: 'wc' });
      return { ok: true, message: 'Connected successfully' };
    } catch (err) {
      if (err instanceof ApiError) {
        return { ok: false, message: err.message };
      }
      return { ok: false, message: 'Network error' };
    }
  },

  products: {
    list: (site: SiteConfig, page = 1, per_page = 20) =>
      request<unknown[]>(site, '/wp-json/wc/v3/products', {
        params: { page, per_page },
      }),
    get: (site: SiteConfig, id: number) =>
      request(site, `/wp-json/wc/v3/products/${id}`),
    update: (site: SiteConfig, id: number, data: unknown) =>
      request(site, `/wp-json/wc/v3/products/${id}`, { method: 'PUT', body: data }),
    create: (site: SiteConfig, data: unknown) =>
      request(site, `/wp-json/wc/v3/products`, { method: 'POST', body: data }),
    delete: (site: SiteConfig, id: number) =>
      request(site, `/wp-json/wc/v3/products/${id}?force=true`, { method: 'DELETE' }),
  },

  orders: {
    list: (site: SiteConfig, page = 1, per_page = 20) =>
      request<unknown[]>(site, '/wp-json/wc/v3/orders', {
        params: { page, per_page },
      }),
    get: (site: SiteConfig, id: number) =>
      request(site, `/wp-json/wc/v3/orders/${id}`),
    updateStatus: (site: SiteConfig, id: number, status: string) =>
      request(site, `/wp-json/wc/v3/orders/${id}`, {
        method: 'PUT',
        body: { status },
      }),
  },

  customers: {
    list: (site: SiteConfig, page = 1, per_page = 20) =>
      request<unknown[]>(site, '/wp-json/wc/v3/customers', {
        params: { page, per_page },
      }),
  },

  reports: {
    salesSummary: (site: SiteConfig) =>
      request(site, '/wp-json/wc/v3/reports/sales'),
  },
};

export { ApiError };
