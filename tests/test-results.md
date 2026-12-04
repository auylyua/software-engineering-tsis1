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
