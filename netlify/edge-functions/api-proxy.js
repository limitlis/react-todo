// Proxies /api/* to the backend, like `server.proxy` in vite.config.js does
// in development. Route is set in netlify.toml.
//
// A plain Netlify proxy redirect can't edit response headers, but the
// backend's session cookie may carry a `Domain` for the backend's own host,
// which the browser would reject on the Netlify domain. So we drop it here.
// `Secure` / `SameSite` are kept: the site is served over HTTPS.

export default async function apiProxy(request) {
    // oxlint-disable-next-line no-undef -- `Netlify` is a global in edge functions
    const target = Netlify.env.get('VITE_TARGET');
    if (!target) {
        return new Response('VITE_TARGET is not configured', { status: 500 });
    }

    const { pathname, search } = new URL(request.url);
    const upstreamUrl = new URL(pathname + search, target);

    const headers = new Headers(request.headers);
    headers.delete('host'); // let fetch set it from upstreamUrl (changeOrigin)

    const hasBody = !['GET', 'HEAD'].includes(request.method);
    const upstream = await fetch(upstreamUrl, {
        method: request.method,
        headers,
        body: hasBody ? request.body : undefined,
        duplex: 'half', // required to stream a request body with fetch
        redirect: 'manual',
    });

    const responseHeaders = new Headers(upstream.headers);
    const cookies = upstream.headers.getSetCookie();
    responseHeaders.delete('set-cookie');
    for (const cookie of cookies) {
        responseHeaders.append('set-cookie', cookie.replace(/;\s*Domain=[^;]+/gi, ''));
    }

    return new Response(upstream.body, {
        status: upstream.status,
        statusText: upstream.statusText,
        headers: responseHeaders,
    });
}
