# k3s-lab-blog

[blog.p4radi53.com](https://blog.p4radi53.com/): a [Hugo](https://gohugo.io/) site with its own
templates (no theme), hosted on Cloudflare Pages.

## Run locally

With Hugo installed:

```sh
hugo server
```

Or with Docker only (same image as CI):

```sh
docker run --rm -p 1313:1313 -v "$PWD:/project" -w /project --user "$(id -u):$(id -g)" \
  -e HOME=/tmp -e HUGO_CACHEDIR=/tmp/hugo_cache \
  ghcr.io/gohugoio/hugo:v0.173.2 server --bind 0.0.0.0
```

Open http://localhost:1313.

## Where things are

- `content/`: posts, About and the home page intro
- `layouts/`: templates
- `assets/`: styles, script, night scene and monkey
- `config/_default/hugo.toml`: site title, tagline, social links and menu

A picture in a post becomes a numbered figure: `![what it shows](picture.png "Caption")`, with the
file next to the post's `index.md`.

## Deploys

Every push to `main` runs `.github/workflows/blog.yml`: Hugo builds `public/` and wrangler uploads
it to the `k3s-lab-blog` Pages project. Response headers live in `static/_headers`.
