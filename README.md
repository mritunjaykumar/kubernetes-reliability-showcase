# Reliable Microservices on Kubernetes portfolio

Buildless portfolio focused on helping developers run microservices reliably on Kubernetes and investigate production issues. It presents three independent projects, using the shared o11ycare / KubeCompass palette: navy, electric blue, white, and pale blue. Kube-Holmes remains ongoing; its application source is unchanged.

Repository: https://github.com/mritunjaykumar/kubernetes-reliability-showcase

GitHub Pages: https://mritunjaykumar.github.io/kubernetes-reliability-showcase/

## Preview

From this directory:

```sh
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000. Stop with Ctrl-C. No dependency installation or build is required. Native navigation and disclosures work without JavaScript. All assets are local; no analytics, remote fonts, models, or service credentials are used.

To check repository-subpath hosting, run `python3 -m http.server 8000` from this directory and open http://localhost:8000/dist/.

## Structure

- `dist/index.html`: three leading business cases, portfolio, project deep dives, architecture, illustrative incident, validation, status, roadmap, contact.
- `dist/evidence.html`: visitor-facing evidence register.
- `dist/kube-holmes-test-results.json`: sanitized full-suite results (17 passed, zero skipped), including live Ollama/Kubernetes cases.
- `dist/assets/`: CSS, optional enhancement JavaScript, SVG favicon.
- `dist/.nojekyll`: static-host marker.
- `.github/workflows/pages.yml`: GitHub Pages artifact deployment.
- `SOURCES.md`: inspection inventory and limitations.
- `VERIFICATION.md`: checks actually performed.

## Deploy to a separate GitHub Pages repository

These instructions describe how to reproduce the standalone GitHub Pages deployment.

1. Create a new GitHub repository, for example `kubernetes-reliability`. Choose the visibility you want; private-repository Pages availability depends on your GitHub plan. Do not change the Kube-Holmes repository's visibility.
2. Copy **the contents of this directory**, including `.github`, into the new repository root. The workflow expects `dist` at that root. Do not copy the parent application, its `.git`, environments, credentials, or private fixtures.
3. Use `main` as the default branch. If another branch is preferred, change the workflow's `on.push.branches` first.
4. In repository **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**.
5. Commit and push the portfolio to `main`. The `Deploy portfolio to GitHub Pages` workflow uploads only `dist`, then deploys to the `github-pages` environment. Alternatively, use **Actions → Deploy portfolio to GitHub Pages → Run workflow** after committing it.
6. Wait for the workflow to succeed. Open the URL reported by its deployment step, normally `https://<owner>.github.io/kubernetes-reliability/`.
7. Check both pages, local assets, fragment navigation, disclosures, mobile layout, and contact links at that repository subpath.

The deployment workflow is inert inside this separate artifact directory in the existing application checkout. It becomes active only when copied to the new repository root and pushed. No Sites registration or hosting manifest is required for GitHub Pages.

## Maintaining content

Keep the exact project name **Kube-Holmes** and its ongoing label. Update `index.html`, `evidence.html`, and `SOURCES.md` together. Attach a source and scope to every substantive result. Date new runs; distinguish published reports, inspected code, and executed tests. Do not convert proposed dashed connections to implemented paths until an integration is verified. The incident remains illustrative until a recorded end-to-end run supports it.

Kube-Holmes source links are pinned to the inspected commit and require repository access. Do not copy private application source into the public site. Update links deliberately after inspecting a newer revision. Public showcase descriptions are attributed rather than presented as independently audited application code. Keep original evidence, article, and contact destinations.

## Packaging

From the parent directory, create a source-only ZIP:

```sh
python3 - <<'PY'
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
root = Path('reliability-portfolio')
with ZipFile('reliability-portfolio.zip', 'w', ZIP_DEFLATED) as archive:
    for path in sorted(root.rglob('*')):
        if path.is_file() and not any(part in {'.git', '.venv', 'node_modules', '__pycache__', '.DS_Store'} for part in path.parts):
            archive.write(path, path.as_posix())
PY
```

Review `VERIFICATION.md` for executed checks and remaining limits.

Deployment reference: [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
