# Above the Loop

Personal notebook and essay hub for Hans Verbeeck. This is a pure static site, built with Vite and published on GitHub Pages.

Live URLs:

- Before DNS cutover: [https://verbeeckorama.github.io/above-the-loop/](https://verbeeckorama.github.io/above-the-loop/)
- After DNS cutover: [https://abovetheloop.eu/](https://abovetheloop.eu/)

## Local development

```bash
npm install
npm run dev
```

Then open the local URL Vite prints. To check the production build:

```bash
npm run build
npm run preview
```

## Add a new essay

Essays live in [`src/content/essays.ts`](src/content/essays.ts). Adding a piece is one new object in the `essays` array:

1. Copy an existing entry.
2. Set `slug`, `number`, `title`, `subtitle`, `date`, `dateIso`, and `tag`.
3. Paste the essay into `body` as Markdown. Use `###` for section headings, `-` or `1.` for lists, `**bold**`, and `*italic*`.
4. Run `npm run build` and confirm the new page is generated at `dist/essays/<slug>/index.html`.

The home page lists essays from that file, newest `number` first. Publishing is planned twice a week.

## Enable GitHub Pages

1. Push this repository to `main`.
2. On GitHub, open **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the site and deploys `dist` on every push to `main`. You can also run it from the Actions tab with **workflow_dispatch**.

The first deploy is available at `https://verbeeckorama.github.io/above-the-loop/`. Asset paths are relative, so the same build works there and on the custom domain.

## Custom domain: `abovetheloop.eu`

`public/CNAME` contains `abovetheloop.eu`, so the production artifact keeps the custom domain attached.

In the GitHub repository, open **Settings → Pages → Custom domain**, enter `abovetheloop.eu`, and save. After DNS resolves, enable **Enforce HTTPS**.

### OVHcloud DNS records

In the OVHcloud control panel, open the DNS zone for `abovetheloop.eu`. Remove any default parking A or AAAA records on `@`, then add:

| Type | Name | Target |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `verbeeckorama.github.io.` |

On OVHcloud, the CNAME target should end with a trailing dot. Do not point `www` at the repository path.

DNS can take up to 24 hours to propagate. Check with:

```bash
dig abovetheloop.eu +noall +answer -t A
dig www.abovetheloop.eu +noall +answer -t CNAME
```

## Contact

`hans@abovetheloop.eu`
