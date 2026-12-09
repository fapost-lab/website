/**
 * The site is static; this Worker exists for redirects (www to the bare domain,
 * /signup, /solutions) and to hand /blog to the blog's own Worker.
 *
 * Everything else falls through to the assets binding. The script runs first for
 * every request (run_worker_first in wrangler.jsonc), because the www redirect
 * depends on the host and an assets path pattern cannot match a host.
 */

const SIGNUP_URL = 'https://app.fapost.in/signup';

// Core links here from its admin Solutions page, so the address stays stable in every
// installed copy while the directory itself can move: change only this target.
const SOLUTIONS_URL = 'https://docs.fapost.in/self-hosting/solutions-directory';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // One host for search engines and links: www answers with a permanent redirect.
    if (url.hostname === 'www.fapost.in') {
      url.hostname = 'fapost.in';
      return Response.redirect(url.toString(), 301);
    }

    // The managed cloud lives on its own host; /signup here is only a shortcut to it.
    if (url.pathname === '/signup') {
      return Response.redirect(SIGNUP_URL, 302);
    }

    if (url.pathname === '/solutions') {
      return Response.redirect(SOLUTIONS_URL, 302);
    }

    // The blog is a separate site (fapost-lab/blog) built under /blog, so the request
    // goes over unchanged. /blogger and the like are not the blog.
    if (url.pathname === '/blog' || url.pathname.startsWith('/blog/')) {
      return env.BLOG.fetch(request);
    }

    // The 404 page asked for by its own name is still "not found", not a page.
    if (url.pathname === '/404' || url.pathname === '/404.html') {
      const page = await env.ASSETS.fetch(new URL('/404.html', url));
      return new Response(page.body, { status: 404, headers: page.headers });
    }

    return env.ASSETS.fetch(request);
  },
};
