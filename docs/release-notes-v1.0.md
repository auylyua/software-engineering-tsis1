# Portfolio v1.0 release notes

**Status** — final local production package verified. Hosting was checked read-only. No commit, push, tag, or deployment was performed during release preparation.

**Website** — [adina-portfolio.xo.je](https://adina-portfolio.xo.je/)

## Release contents

The scrapbook-style portfolio includes EN/RU/KZ navigation and content, language persistence, eight approved WebP images, two project galleries, Spotify track links, and accessible Back to Top navigation. The owner confirmed the Back to Top flicker, vertical movement, and mobile-width defects are closed. The archive excludes private MP3s, preview playback code, private evidence and development files.

- Package: `deployment.zip` with `index.html` at the root and 13 production files.
- SHA-256: `a66be9e8de5c2f809ac139268631e4dcb8ec0166abf0befb500e14b275af98aa`
- Documentation: [README and deployment steps](../README.md), [test results](../tests/test-results.md), [requirements traceability](../tests/requirements-traceability.md), [hosting notes](hosting-verification.md).

## Verification

Owner Acceptance Testing was completed as reported by the owner. Owner-run Manual Accessibility Testing was reported as 12/12 PASS. [Independent Real User Testing](../tests/user-testing.md) was completed on December 5, 2026. Both mobile participants rated the design 10/10 (average 10/10) and reported positive qualitative usability feedback. The small, mobile-only sample provides no feature-level pass results.

The final extracted ZIP passed Chrome and Edge regression and integrity checks. Live HTTPS loaded the portfolio. All eight live WebPs decoded at expected dimensions. A [read-only WebP comparison](hosting-verification.md#hosted-webp-byte-investigation) found different bytes and small decoded RGB differences consistent with lossy re-encoding or separately exported versions. The origin of the hosted variants is unconfirmed. The [four verified Lighthouse reports](../tests/test-results.md#v10-lighthouse-evidence) show desktop Performance 90 to 95 and mobile 84 to 88. Accessibility, Best Practices, and SEO remained 100. Final desktop exceeded the target of 90. Final mobile LCP of 3.766 s and provider redirect overhead remain limitations.

## Remaining assignment work and verification limits

- **Teacher checkpoints CP-01–CP-05:** approvals remain pending. Owner testing does not establish teacher sign-off.
- **AI evidence:** the repository does not contain a complete submission-ready log of original exchanges and review decisions. The assignment's evidence log calls for at least three accepted, one corrected and one rejected suggestion with reasons and evidence.
- **Submission evidence:** owner accessibility screenshots were reported but were unavailable for independent review in the public workspace. Both [UML SVGs](diagrams/README.md) are ready. The final assignment report and submission were not verified here.
- **Hosted limitations and compatibility:** Final Lighthouse evidence is complete. Confirm hosted WebP provenance if exact media parity is required. Firefox, independent assistive technology and language-fluency review remain unverified. See the [assignment checklist](assignment-compliance-v1.0.md).
- **Release administration:** a commit, push, Git tag and any hosting upload remain owner-controlled. The local release ZIP is available for deployment.

Private audio publication is outside the release scope. Approved WebPs are limited to the eight recorded assets.
