# k3s-lab-blog

The [k3s-lab](https://blog.p4radi53.com/) blog: a [Hugo](https://gohugo.io/) site with the
[Blowfish](https://blowfish.page/) theme (a Hugo Module), hosted on Cloudflare Pages.

## Run locally

With Hugo (extended) and Go installed:

```sh
hugo server
```

Or with Docker only (same image as CI):

```sh
docker run --rm -p 1313:1313 -v "$PWD:/project" -w /project --user "$(id -u):$(id -g)" \
  -e HOME=/tmp -e GOPATH=/tmp/go -e HUGO_CACHEDIR=/tmp/hugo_cache \
  ghcr.io/gohugoio/hugo:v0.173.2 server --bind 0.0.0.0
```

Open http://localhost:1313.

## Deploys

Every push to `main` runs `.github/workflows/blog.yml`: Hugo builds `public/` and wrangler uploads
it to the `k3s-lab-blog` Pages project. Response headers live in `static/_headers`.
