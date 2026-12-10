# Dependency assessment for the final testing baseline

Assessed December 9, 2026 (America/New_York). Baseline main d6487e8; package.json and package-lock.json unchanged. Codex ran npm 11.19.1 audit through pnpm dlx, using the lockfile without installing project packages. This assesses Bashir's reported audit output; it does not close the findings.

## Recorded results

- Full locked dependency tree: **12 affected-package entries: 4 moderate, 7 high, 1 critical**; exit 1. [Raw audit](reviews/evidence/2026-12-09/dependency-audit.json).
- Production-only locked tree, with --omit=dev: **0 reported findings**; exit 0. [Raw audit](reviews/evidence/2026-12-09/dependency-audit-production.json).
- All 12 flagged entries have dev=true in the lockfile. Their uses are development/build/test tooling. This is not a claim that development tooling is harmless or that the application is secure. npm audit describes known dependency advisories; it is not an application security test. See [npm audit documentation](https://docs.npmjs.com/cli/v11/commands/npm-audit/).

| Locked package | Version | Reported severity |
| --- | --- | --- |
| @eslint/config-array | 0.23.5 | moderate |
| baseline-browser-mapping | 2.10.33 | moderate |
| brace-expansion | 5.0.6 | high |
| browserslist | 4.28.2 | high |
| cross-spawn | 7.0.6 | critical |
| eslint | 10.4.1 | moderate |
| minimatch | 10.2.5 | moderate |
| nanoid | 3.3.12 | high |
| postcss | 8.5.15 | high |
| source-map-js | 1.2.1 | high |
| vite | 8.0.16 | high |
| zod | 4.4.3 | high |

The critical entry is cross-spawn 7.0.6. Its Windows batch-command advisory concerns untrusted command arguments; the advisory recommends direct executable invocation and constrained inputs. The separate Vite/launch-editor finding also affects Windows development tooling. These conditions are relevant to this Windows workspace and should not be dismissed just because the packages are development dependencies. Sources: [cross-spawn advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), [Vite/launch-editor advisory](https://github.com/advisories/GHSA-587h-7wmj-h5pm).

## Disposition

Open maintenance follow-up: update affected development dependencies on a separate branch, then rerun audit, lint, component/SQL tests, build and browser-fixture checks. npm reports fixes available; this review does not establish that a proposed dependency update is compatible. No npm audit fix, forced upgrade, or lockfile change was made to the demonstrated testing baseline.

For the controlled demonstration, use the existing loopback-only fixture server and trusted repository data/commands; do not expose the development server publicly or feed it untrusted paths. This reduces relevant exposure and is not a vulnerability fix. The independent verification invoked Node executable entry points with fixed arguments. Retain the findings in the final quality assessment, including that the production-only audit has limited scope.
