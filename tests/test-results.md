# Test results

## Iteration 2 local verification

Executed on 2026-12-03 on Windows against the uncommitted Iteration 2 working tree based on Git 6d34b44. Browser evidence came from a temporary headless harness in Chrome 158.0.8127.37 and Edge 158.0.4370.45. The harness and image staging were local.

| Test plan coverage | Observed result |
| --- | --- |
| TC01, TC03, TC17 | Both browsers decoded all eight preview images, opened both project galleries, and showed a localized fallback for an intentionally missing portrait. Publication approval remains pending. |
| TC05–TC07 | Both browsers switched EN, RU and KZ, including document language, title, description, interface labels and image alternatives. The project fragment stayed unchanged. Translation fluency has not had a separate owner review. |
| TC08 | No horizontal overflow at 320, 375, 768, 1440 and 1920 px in all three languages in both browsers. The 375 px menu opened, followed the Education anchor and focused its heading. Escape closed the menu and restored focus to its toggle. |
| TC11 | The Kazakh selection survived page reload. With localStorage access blocked, English loaded and Russian could still be selected. |
| TC12 | The automated scenarios above passed in Chrome and Edge. Firefox was not tested. |
| TC14–TC15 | Both scripts passed node --check, the preview script parsed as Python, and git diff --check passed. All eight staged WebPs matched their prepared files byte for byte. Loopback requests returned 200 for the public files and allowlisted media, and 404 for private directories, documentation, tests, Git metadata and the preview script. |

The first two headless runs ended before the harness finished. The completed run waited for a result from each browser and both reported PORTFOLIO_PASS. The no-media page was also checked for visible fallbacks and hidden galleries.

Full manual keyboard and visual accessibility review, individual external profile visits, Lighthouse, Firefox, hosted HTTPS, and real-user testing remain pending. Teacher and publication approvals are tracked separately.

## Final release-readiness verification

Executed on 2026-12-04 on Windows against the uncommitted release-readiness changes based on Git 6957650. A temporary regression harness used headless Chrome 158.0.8127.37 and Edge 158.0.4370.45 with synthetic WebP fixtures. The prepared private originals were not used in this run.

| Cases | Check | Observed result |
| --- | --- | --- |
| TC05?TC08, TC11 | Browser locale and responsive regressions | Both browsers switched EN/RU/KZ, updated all marked strings and accessible labels, document language, title and description, and retained the section fragment. No horizontal overflow at 320, 375, 768, 1440 and 1920 px in each locale. Kazakh survived reload. Blocked storage still allowed Russian selection. |
| TC08, partial TC10 | Navigation and focus | Ten section targets resolved. In both browsers the 375 px menu opened, closed on section selection, and focused Education. Escape closed the menu and returned focus to its toggle. Full Tab, Shift+Tab and Enter traversal is pending. |
| TC01, TC03, TC14, TC17, partial TC18 | Local and approved-media fixtures | Both browsers decoded the opted-in synthetic hero, verified localized alt text and the hidden loaded-portrait caption, expanded and collapsed both local galleries, and exposed only the opted-in gallery in the public fixture. Missing local and public files produced fallback labels. Unapproved or unlisted files were excluded from staging and returned HTTP 404. |
| TC09, TC14, TC15, partial TC18 | Static and loopback checks | Link values matched the supplied URLs. All resource declarations were local. The current public page and assets returned HTTP 200 using `python -m http.server 8000 --bind 127.0.0.1` against a staged directory. Both `node --check` commands passed, Python parsed `preview.py`, and `git diff --check` passed. Minimum text contrast for the measured palette pairs was 5.08:1. |
| TC12 | Browser coverage | All public, local and blocked-storage fixture runs passed in Chrome and Edge. Firefox is pending. |

The first harness stopped at an anchor-count assertion because it included the Projects call to action as a second link to the same section. Counting unique section targets resolved the harness assertion. No gallery defect was confirmed in the regression run.

See the [traceability matrix](requirements-traceability.md) for outstanding checks. The results above do not establish final media approval, hosted behavior, or a Lighthouse score.

## Iteration 3 visual-polish regression

Executed on 2026-12-04 on Windows in headless Chrome 158.0.8127.37 and Edge 158.0.4370.45. The temporary harness used synthetic WebPs for both approved-public and opt-in local-media cases.

- Both browsers passed EN/RU/KZ switching, section retention, language restore, blocked-storage fallback, mobile menu and focus checks, and no horizontal overflow at 320, 375, 768, 1440 and 1920 px in all locales.
- Both passed checks for five timeline entries in factual order, six translated hobby labels with hidden decorative icons, two unlinked music placeholders, and the translated footer note. Forced reduced motion disabled the navigation transition.
- Both passed gallery open/close behavior, missing-image fallback, public opt-in filtering, and the synthetic hero's localized alt text, cover crop, and 5:4 ratio. Private originals were not read.
- Both JavaScript files passed `node --check`. The public page returned HTTP 200 via `python -m http.server 0 --bind 127.0.0.1` against a staged copy. `git diff --check` passed.

The first fixture run received an unexpected HTTP 404 on port 8000. The completed run used a dedicated loopback port. Manual visual review with the original photos, confirmed song titles and links, Firefox, and Lighthouse remain pending.

## Pastel Scrapbook redesign regression

Executed on 2026-12-04 on Windows in headless Chrome and Edge. The three browser scenarios (public opt-in, private preview and blocked storage) used synthetic WebPs and passed in both browsers.

- All 34 sticker placements referenced valid local SVG symbols, and the sprite rendered in the browser. The browser measured the hero sticker strips outside the synthetic image. Extra decorations were hidden on mobile.
- The desktop timeline showed its winding path and alternated milestones one per row in their original order. The mobile layout used a simpler vertical path. Four music slots and six labeled hobby illustrations were present.
- Browser checks covered portrait crop rules, gallery opening and closing, missing media fallbacks, localized text and metadata, navigation focus, localStorage, and layout overflow at 320, 375, 768, 1440 and 1920 px in all three languages. Forced reduced motion disabled transitions, airplane flight, floating stickers and timeline reveals.
- Both JavaScript syntax checks and `git diff --check` passed. The public staging directory served all five files, including the SVG sprite, on loopback. Synthetic fixture checks excluded unstaged assets and private directories.

Manual appearance and hover feel with the original photographs, Firefox, and Lighthouse remain pending. No private photographs or screenshots were read in this run.

## Music Corner track update

On 2026-12-04, headless Chrome and Edge passed the public, local synthetic-media, and blocked-storage fixtures. The Music Corner had exactly three cards with the supplied titles, artist credits, Spotify URLs, and local record and star artwork. Checks verified the single-column layout at 375 px, the equal-width row at 1440 px, all three interface locales, and that reduced motion disables the record transition. The broader fixture also checked layout overflow at 320, 375, 768, 1440, and 1920 px. Both JavaScript syntax checks and `git diff --check` passed. Spotify returned matching track pages for the three URLs. Audio playback was not tested.

## Local Music Corner audio previews

Headless Chrome and Edge decoded each of the three supplied MP3s over loopback with test audio muted. Normal and forced reduced-motion runs covered hover start, pointer leave, one active song, click toggle, simulated touch events, Escape, localized labels, missing audio, and the click fallback after a simulated autoplay denial. A simulated clock exercised the 30-second wall timer; accelerated playback of the first MP3 exercised the real media-time cutoff. A concurrent harness run intermittently timed out while initializing a frame. The isolated Chrome reduced-motion rerun passed.

The three staged MP3s matched their originals byte for byte and were served as audio/mpeg in media preview mode. Requests for the same paths in public mode and for an unlisted MP3 returned 404. Git ignored the private audio directory and tracked no files under it. Both JavaScript syntax checks, Python parsing, and git diff --check passed. Physical touch devices and audible output were not tested.

## Owner-reported manual accessibility testing

**12/12 PASS**, reported by the portfolio owner on December 5, 2026. The owner reported screenshot evidence for visible keyboard focus, project galleries, and the website at 200% browser zoom. These are owner-run results, separate from automated checks. The screenshot files were not present in the public workspace paths inspected, so they were not independently reviewed here.

## Approved public media deployment package

Headless Chrome and Edge passed the extracted `deployment.zip` checks on 2026-12-04. A plain loopback static server was used with no media-preview flag. Both browsers decoded all eight approved WebPs from `assets/images/`, opened both screenshot galleries, verified the existing portrait crop rules and hidden captions, and checked localized alt text and language switching. Spotify URL values, mobile navigation, language persistence, SVG rendering, and overflow checks from 320 through 1920 px passed.

All 13 production files and the root route returned HTTP 200. Private audio, private assets and other excluded paths returned HTTP 404. ZIP integrity, the exact archive member list and both JavaScript syntax checks passed. Each packaged WebP matched its prepared original byte for byte. Live InfinityFree verification remains pending.

## Hosted Lighthouse baseline and pre-deployment regression

The baseline reports are from Lighthouse 13.5.0 on December 4, 2026. Both used simulated throttling. Mobile used 150 ms RTT, 1,638.4 Kbps and a 4× CPU slowdown. Desktop used 40 ms RTT, 10,240 Kbps and a 1× CPU multiplier. The device profile comes from each report's form factor.

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Mobile](lighthouse/adina-portfolio.xo.je-20261204T190530.json) | 84 | 100 | 100 | 100 | 4.428 s | 0.00324 |
| [Desktop](lighthouse/adina-portfolio.xo.je-20261204T191326.json) | 90 | 100 | 100 | 100 | 0.939 s | 0.13974 |

- **Desktop CLS.** The largest reported shift affected `main#main` and scored 0.13974. The reports also flagged eight images without intrinsic dimensions. In a separate local Chrome probe at 992 px with the app script deliberately delayed 650 ms, the previous package reproduced a 0.14045 shift involving the main, navigation, and wordmark. The updated package reserved the desktop language controls' space, and that event disappeared. The remaining recorded hero-related shift was 0.00635. These are local observer values, not new Lighthouse scores.
- **Mobile LCP.** The report's LCP breakdown and request-discovery insights errored, so the exact LCP element is unconfirmed. The waterfall shows the 336,916-byte hero transfer starting around 1,816 ms, after `app.js` finished at 1,811 ms, and ending around 3,006 ms. The host's browser check occurred before the portfolio document loaded. The updated HTML preloads the hero and gives it high fetch priority. The local delay probe showed the request starting at 220 ms, before the app finished at 890 ms. The hosted mobile LCP improvement is pending a fresh audit.
- **Accessibility.** The unweighted label-in-name audit flagged the visible RU and KZ labels even though the aggregate score was 100. All three accessible names now start with their visible labels. Manual keyboard, assistive technology and visual accessibility testing remain pending.

**HTTPS verified.** Both reports passed `is-on-https`. A separate Chrome check loaded the actual portfolio at `https://adina-portfolio.xo.je/?i=1`, with HTTP 200, TLS 1.3, and a secure browser state. [InfinityFree redirects and limitations](../docs/hosting-verification.md)

**Extracted candidate ZIP.** Chrome and Edge passed all eight intrinsic-dimension and decode checks, existing portrait crops and hidden captions, both galleries, localized alt text and labels, language switching and persistence, mobile navigation, Spotify link values, SVG rendering, and overflow checks at 320, 375, 768, 1440, and 1920 px. Browser resource timings confirmed one hero preload request before the app script completed. Both JavaScript syntax checks, ZIP integrity, and the 13-member allowlist passed. The staged root and all 13 files returned HTTP 200. Excluded paths returned 404. No new hosted Lighthouse run was performed.

The local staging check also passed with optional files absent. The first run exposed that the Windows output encoding could not print a missing Kazakh MP3 filename. The preview now escapes filenames in those console messages.

## Back to Top automated regression

On December 5, 2026, the extracted 13-file deployment package passed in headless Chrome and Edge with standard and forced reduced motion. TC19 covered the hidden and inert top state, visibility above 400 px, EN/RU/KZ names, focus indication, scroll and focus return, and an obstruction fixture at 320 px. Focus and activation were exercised programmatically. Reduced motion disabled transitions and made the return instantaneous. The first concurrent-asynchronous startup check in Chrome reduced-motion did not settle before the visibility assertion. Waiting for the initial images to decode before testing scroll position produced passes in all four runs.

All 13 package files returned HTTP 200 on loopback. The browser checks also covered all eight image decodes, both project galleries, the three Spotify links, the lack of audio preview controls, and horizontal overflow checks from 320 to 1920 px. Both JavaScript syntax checks and archive integrity passed. This regression did not re-run the owner's manual checklist.

## Back to Top mobile flicker

**Owner-reported deployed checks:** five PASS, one unverified desktop hover-animation check, and one newly observed mobile flicker defect. The owner saw the button disappear and reappear while scrolling, especially during fast scrolling. This record is separate from the earlier 12/12 owner-reported accessibility checklist and from the automated results below.

**Root cause:** The scroll animation-frame callback recomputed heading and control collisions and used those transient results to toggle visibility and inertness. As content crossed the corner, the link flipped between hidden and visible and restarted its fade. The fix separates visibility from placement. The link appears at 400 px and stays visible until scrolling back above 360 px. On narrow layouts it uses the nearest clear vertical position, holds a clear position during scrolling, and returns toward the corner once scrolling settles.

**Automated regression, TC20:** Playwright compared the previous and rebuilt ZIPs on loopback in headless Chrome and Edge. At all three mobile viewport widths (320, 375, and 412 px), the previous package reproduced three hidden samples and six class/inert changes during slow and rapid scrolling. The rebuilt package recorded zero hidden samples, zero visibility changes, zero overlap with the obstruction fixture, and no out-of-viewport samples. It returned to the corner when clear and hid again near the top. Scrolling was driven by the browser automation fixture. A physical mobile retest on the deployed fix remains pending.

Both browsers exercised desktop pointer hover and observed the 180 ms background transition from butter yellow to the hover color. They also passed Enter activation and header focus return, EN/RU/KZ accessible labels, forced reduced motion, gallery and eight-image checks, and preservation of the Spotify links and public audio exclusion. The 13-member ZIP integrity check and packaged JavaScript syntax check passed.

## Back to Top interaction animation

The extracted production ZIP passed interaction checks in headless Chrome and Edge on December 5, 2026. Observations came from actual browser mouse input and browser-emulated native touch input, with the rendered bounds and SVG transforms measured after the animation.

| Interaction | Observed in both browsers |
| --- | --- |
| Initial reveal | Opacity moved from 0 to 1 and the visible face grew from 35.2 to 44 px. Intermediate samples showed both in progress. |
| Desktop mouse hover | The face grew from 44 to 48.4 px and lifted 4 px. The arrow rose 2 px and the sparkle rotated 18 degrees. Moving the pointer away restored the original size. |
| Mobile touch | A held 375 px emulated touch shrank the face from 44 to 39.6 px. Releasing via touch cancellation restored 44 px, and a separate tap returned to the top. An initial CSS-only attempt did not register the held-touch effect in Chrome. The final version pairs the active selector with a brief touch-pointer state. |
| Mobile scroll regression | Slow and rapid scrolling at 320, 375, and 412 px caused zero visibility changes, and the link avoided the obstruction fixture. The placement offset remained independent of interaction transforms. |
| Accessibility and release | Enter activation, header focus return, EN/RU/KZ names, forced reduced motion, both galleries, eight WebPs, Spotify links and public audio exclusion passed. Packaged JS syntax and 13-member archive integrity passed. |

Physical touchscreen and post-deployment testing were not performed.

## Back to Top fixed mobile position

The owner confirmed that the interaction animations worked and reported a separate defect: the button moved up and down on mobile while normal page content passed its corner. The previous obstruction-avoidance code moved the fixed control to higher positions and later moved it back. The fix removes collision scanning, scroll-dependent offsets, and the settle timer. A permanent mobile gutter clears the 44 px target, which sits 16 px from the right and bottom plus any safe-area inset. The 400 px show and 360 px hide thresholds and the 220 ms animations are unchanged.

Playwright tested both extracted packages in headless Chrome and Edge with a 640 px viewport height. During slow steps and rapid jumps, the previous package changed its resting top coordinate among 584, 532, and 480 px in the obstruction fixture. After the fix, both browsers measured these single resting positions throughout scrolling:

| Mobile width | Left coordinate | Top coordinate | Right and bottom insets |
| --- | ---: | ---: | ---: |
| 320 px | 260 px | 580 px | 16 px |
| 375 px | 315 px | 580 px | 16 px |
| 412 px | 352 px | 580 px | 16 px |

The tests recorded zero position or visibility changes within the scrolling sequences, no horizontal overflow, and clearance between the button and the content wrappers. The control was hidden at 399 px before first reveal, visible at 401 px, and hidden again at 359 px. Rendered reveal, mouse hover, browser-emulated native touch press, keyboard focus return, localization, and forced reduced motion passed. Both galleries, all eight WebPs, and the three Spotify links remained available. The package excluded public audio controls, and JavaScript syntax and ZIP integrity passed. Physical-device safe-area and post-deployment checks were not performed.

## Back to Top mobile layout refinement

**Owner feedback.** The permanent mobile gutter narrowed the portfolio and left a blank right-hand strip. The owner also reported continued vertical movement during scrolling on a physical phone. Existing interaction animations were confirmed working. At the time of the emulated checks below, a physical-device retest was still pending. See the [owner-confirmed retest](#owner-confirmed-back-to-top-retest) for closure.

**Change.** The rebuilt package restores the original balanced 16 px side margins and removes the gutter. End padding leaves the footer links reachable. On mobile the fixed link now uses the small viewport height for its vertical position, with 16 px clearance above the bottom of that viewport plus any safe-area inset. Browsers without small viewport units retain the fixed bottom inset. As mobile toolbars retract and more space becomes visible, the button keeps its vertical coordinate and leaves extra clearance below. No collision scan or scroll-driven positioning was added. [CSS small viewport units](https://www.w3.org/TR/css-values-4/#viewport-relative-lengths)

**Extracted-package regression.** Chrome and Edge mobile emulation measured a single resting coordinate per width during slow and rapid scroll sequences at a 640 px viewport height: (260, 580) at 320 px, (315, 580) at 375 px, (330, 580) at 390 px, and (352, 580) at 412 px. Both found balanced margins, no horizontal overflow or visibility changes during the sequence, and reachable footer links. Native touch emulation, keyboard activation and focus return, EN/RU/KZ labels, and forced reduced motion passed.

**Toolbar-height model.** At 390 px, DevTools emulated visual heights of 640, 680, 720, 655, and 640 px while keeping the small viewport at 640 px. The previous ZIP moved through button top coordinates of 580, 620, 660, 595, and 580 px. The updated ZIP stayed at 580 px in both browsers. This isolates the layout effect of changing viewport height. It does not reproduce the physical phone's toolbar animation or compositor. No physical-device pass was recorded. ZIP integrity and both packaged JavaScript syntax checks passed.

## Owner-confirmed Back to Top retest

**PASS, reported by the portfolio owner on December 5, 2026.** The owner confirmed that the final Back to Top button works correctly on desktop and on a physical mobile device. The animations work, the button stays in place without flickering during scrolling, and the original mobile interface width has been restored.

Closed the flicker, vertical movement and narrowed mobile layout defects. This is an owner-run manual retest. No device model, browser version or measurements were supplied, and no new automated run was performed for this closeout.


## v1.0 Lighthouse evidence

All four Lighthouse 13.5.0 JSON reports were read directly. December 4 captures predate Back to Top. The December 5 captures are the final hosted v1.0 runs. Both sets used simulated throttling for their respective device profiles. Report filenames and bytes were preserved, including the doubled extension on the final exports.

| Evidence | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Pre-Back to Top desktop](lighthouse/adina-portfolio.xo.je-20261204T191326.json) | 90 | 100 | 100 | 100 | 0.404 s | 0.939 s | 0 ms | 0.13974 |
| [Pre-Back to Top mobile](lighthouse/adina-portfolio.xo.je-20261204T190530.json) | 84 | 100 | 100 | 100 | 1.288 s | 4.428 s | 0 ms | 0.00324 |
| [Final v1.0 desktop](lighthouse/desktop-final-v1.0.json.json) | 95 | 100 | 100 | 100 | 0.761 s | 1.401 s | 0 ms | 0.06738 |
| [Final v1.0 mobile](lighthouse/mobile-final-v1.0.json.json) | 88 | 100 | 100 | 100 | 1.571 s | 3.766 s | 33 ms | 0.00000 |

**NFR-06 achieved.** Final desktop Performance reached **95**, exceeding the target of 90. Mobile reached **88**. Desktop CLS fell from 0.13974 to 0.06738 and mobile CLS fell to zero. Desktop FCP and LCP increased compared with its baseline, while mobile LCP improved from 4.428 s to 3.766 s and remains an optimization limitation. Mobile TBT increased from 0 to 33 ms.

Both final HTTPS, intrinsic image sizing and label-in-name audits passed. The final redirect audits estimated about 360 ms on desktop and 905 ms on mobile. The final LCP breakdown and discovery insights returned errors, so the reports do not identify an exact LCP element or attribute the remaining delay to one cause. See [hosting verification](../docs/hosting-verification.md).

## v1.0 owner and independent testing

- **Owner Acceptance Testing — completed, owner-reported.** The owner confirmed that the final Back to Top works on desktop and physical mobile, with working animations, no flicker or vertical movement during scrolling, and the original mobile width restored. The related defects are closed. See the [owner-confirmed retest](#owner-confirmed-back-to-top-retest).
- **Manual Accessibility Testing — completed, owner-reported 12/12 PASS.** The owner reported screenshot evidence for visible keyboard focus, galleries, and 200% zoom. The screenshot files were unavailable for independent inspection in the reviewed public workspace. See the [owner's accessibility record](#owner-reported-manual-accessibility-testing).
- **Independent Real User Testing — completed on December 5, 2026.** Two mobile participants rated the design 10/10 each (mean 10/10) and gave positive qualitative usability feedback. One reported Safari, and the other browser was unspecified. No numerical usability scores or feature-level results were recorded. The owner retains the WhatsApp evidence privately. See the [anonymized report](user-testing.md).

## v1.0 production regression

The existing 13-file `deployment.zip` passed integrity and exact-member checks. The eight approved WebPs and sticker SVG matched the workspace bytes. Both packaged JavaScript files passed `node --check`. Local HTTP checks returned 200 for the root and all production files and 404 for private paths, audio, Git metadata, docs, tests and preview tooling.

Playwright passed the extracted package in Chrome 158.0.8127.108 and Edge 158.0.4370.61. Checks covered both galleries, all image decodes and dimensions, portrait crops and hidden captions, sticker rendering, Spotify link values, EN/RU/KZ strings and localized alt text, preference persistence and blocked-storage fallback, a missing image fallback, mobile navigation, reduced-motion Back to Top activation and focus return. The package showed no horizontal overflow at 320, 375, 390, 412, 768, 1440 or 1920 px in each locale. No uncaught page errors were observed in the normal runs. Firefox was unavailable.

A read-only Chrome visit reached the hosted HTTPS portfolio with HTTP 200 and found Back to Top. All eight live WebPs returned HTTP 200 and decoded at the same dimensions as the ZIP. The five public HTML, CSS, JavaScript and SVG files matched the ZIP byte for byte. The eight hosted WebPs differed in bytes and decoded RGB pixels despite matching dimensions. All sixteen files contained a single lossy VP8 chunk, and the hosted variants were about 9.9% smaller in total. The source of the variants could not be determined. See the [WebP investigation](../docs/hosting-verification.md#hosted-webp-byte-investigation). No upload was made.

Git staging was empty. Tracked and eligible untracked files contained only the eight approved public images among scanned media extensions. The path exclusions passed and a targeted text scan found no common credential patterns. The scan was limited to workspace files eligible for Git.
