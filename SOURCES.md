# Source and evidence inventory

Verification date: **2026-11-29**, America/New_York. This is a content review date, not the date of the published recovery run.

## Local Kube-Holmes inspection

Checkout: the local `kube-holmes` workspace.
Inspected HEAD: `203ce9257cbed50b08fc1f802aecbe5d62840d2b`.
No applicable AGENTS.md was found in the checkout or its ancestor paths. Initial tracked working tree was clean. The separate portfolio directory and ZIP are the only deliverables added; application source was not edited.

| Inspected file(s), relative to checkout | Supported claim |
| --- | --- |
| `README.md`, `pyproject.toml`, `src/kube_holmes/__init__.py` | Dependencies, test prerequisites, package author Mritunjay Kumar, current greeting-only console entry point. Public-facing name normalized to the user's required **Kube-Holmes**. |
| `src/kube_holmes/graph.py` | LangGraph model/tool loop, `llama3.2:latest`, temperature 0, both tools bound, no enforced tool call before an answer. |
| `src/kube_holmes/tools.py`, `diagnostics.py`, `models.py` | Fixture/live inspection; first `PodScheduled=False`; reason/message structure; null when no condition found. |
| `src/kube_holmes/kubernetes_api.py`, `loader.py` | Explicit context/namespace/name; managed API client; Pod serialization; JSON object validation. |
| All six test modules and `tests/conftest.py` | Regular vs opt-in test separation; deterministic evidence tests; graph tool routing and recursion; 403/404 behavior; all four opt-in service cases passed in the subsequent full-suite run. |
| `fixtures/pod_pending.json` | Authored unschedulable Pod fixture with insufficient CPU message; not an incident log. |
| `scenarios/insufficient-cpu.yaml`, `scenarios/scheduled-pod.yaml` | 15-CPU and small scheduling scenarios. |
| `scripts/test-live-kubernetes.sh` | Docker Desktop scenario setup, waits, live test invocation, and cleanup; script was executed; both scenario Pods were created and cleaned up successfully. |

No separate `docs/` or `examples/` directories or architecture documents were present. Architecture was derived from implementation and tests rather than invented documentation.

Executed `./scripts/test-live-kubernetes.sh -p no:cacheprovider --junitxml=<local-report-path>` on November 29, 2026 at 22:46:18 America/New_York: **17 passed, zero skipped, zero failures/errors in 7.69s**. Includes 13 regular cases, 2 live Ollama fixture cases, and 2 live Kubernetes + Ollama cases. Python 3.12.12, pytest 9.2.0, llama3.2:latest; Docker Desktop node has 14 allocatable CPU cores. Both scenario Pods were deleted; wrapper exit status was 0. The earlier regular-only run is superseded. See `dist/kube-holmes-test-results.json` for the sanitized per-case record. Application code and tests were unchanged.

Source links in the website pin the above commit at https://github.com/mritunjaykumar/kube-holmes. Authenticated GitHub metadata confirmed the repository is private. Anonymous visitors may see 404; that is an access limitation, not a functional result. No private source files are included in this artifact.

## Public sources retrieved and read

- [o11ycare showcase](https://mritunjaybhardwaj.github.io/o11ycare-showcase/): pipeline, current capabilities, operational limits, builder attribution, article and contact destinations. Updated September 28, 2026 New York. Application source is private. Claims are attributed to the showcase, not independently code-audited here.
- [Recovery report](https://mritunjaybhardwaj.github.io/o11ycare-showcase/backpressure-report.html): controlled Docker Desktop dispatcher-outage run, September 29, 2026 UTC (September 28 New York), run `ts-20260929-002929-4443404d`. Two tenants with 50,000 records each, all expected unique sequence IDs recovered; no missing records or observed duplicates; both markers; 90-second negative-query checks. Configured two-minute hold. Configured generation rate is not a measured throughput benchmark.
- [Downloadable recovery evidence](https://mritunjaybhardwaj.github.io/o11ycare-showcase/recovery-evidence.txt): independently opened from the report and consistent with its counts, timeline, buffer observations, and limits. Public summary, not the underlying private run artifacts. No replay performed.
- [KubeCompass showcase](https://mritunjaykumar.github.io/kubecompass-showcase/): Go, LangChainGo, Ollama, nomic-embed-text, Llama 3.2, PostgreSQL/pgvector; Markdown ingestion, overlapping chunks, transactional updates, cosine retrieval, source-context generation, file/chunk references. Hit@1, Hit@K, MRR@K and a six-question seed are described; no numeric scores stated. Publication date not shown. No application repository link was exposed by the showcase and no application code or run was audited.
- [LinkedIn contact](https://www.linkedin.com/in/mritunjay-kumar-8252572/): exact public contact destination found in both showcases. Identity attribution comes from the showcases; profile contents were not independently reviewed.
- [JFrog article](https://jfrog.com/blog/jfrog-saas-log-streamer/): exact article destination preserved from o11ycare. Direct retrieval returned HTTP 403. Article contents and employment performance claims were therefore not independently verified or reproduced. The original showcase attributes it to Jay and dates it February 5, 2024; the portfolio only describes it as a linked prior-work article.
- [GitHub profile](https://github.com/mritunjaykumar): authenticated CLI confirmed the `mritunjaykumar` account and Kube-Holmes repository ownership metadata. No credentials were printed or copied.

## Access and assumptions

The web browsing tool returned internal fetch errors for both showcases and the report. Initial sandbox curl attempts could not resolve the domains. Approved network-enabled curl successfully retrieved all three pages and the linked text evidence. Authenticated `gh` access was available and used for relevant repository metadata. It confirmed private Kube-Holmes and o11ycare repositories; no privacy setting was changed. Private o11ycare source was not needed for the published-evidence scope and was not copied.

No three-project integration or real end-to-end execution was found in the inspected materials. Cross-project envelopes, adapter behavior, authorization rules, timeouts, acceptance gates, and broader diagnostic work are **proposals**, not existing capabilities. The incident is prominently illustrative. Public project descriptions are separate from local code findings and test execution.

The site uses no invented customer endorsements, employment titles, model output, logs, benchmark scores, or integration measurements. It does not infer healthy state from absence of a scheduling condition. Professional identity uses only names from the source showcases and package metadata.

## Additional linked references

Read the KubeCompass `app.js` authored demo and preserved its original documentation destinations in the visitor-facing evidence register. Opened these primary documentation pages during review:

- [Rolling back a Deployment](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#rolling-back-a-deployment)
- [Assign memory resources](https://kubernetes.io/docs/tasks/configure-pod-container/assign-memory-resource/)
- [Liveness, readiness, and startup probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/)

Deployment instructions were checked against [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). Deployment authorization was subsequently provided by the user.
