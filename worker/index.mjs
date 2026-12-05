const legacyHost = 'kuchie.kuchie-website.workers.dev';

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === legacyHost) {
      url.protocol = 'https:';
      url.host = 'kuchie.app';
      return Response.redirect(url.href, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
