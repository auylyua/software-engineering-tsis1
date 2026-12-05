# Test plan and traceability
| ID | Requirement / AC | Steps | Expected | Result |
|---|---|---|---|---|
| TC01 | FR01 AC01 | Open home | Name, introduction, approved photo or documented pending slot | See test-results.md |
| TC02 | FR02–04 AC02 | Open education and skills | Accurate sections | See test-results.md |
| TC03 | FR05,13 AC03 | Open both projects, additional screenshots | Accurate descriptions, approved images | See test-results.md |
| TC04 | FR06–08 AC04 | Navigate journey, interests, future | Correct content | See test-results.md |
| TC05 | FR09 NFR09 AC05 | Select RU | All essential text and metadata Russian | See test-results.md |
| TC06 | FR09 NFR09 AC05 | Select KZ | All essential text and metadata Kazakh; lang kk | See test-results.md |
| TC07 | FR09 AC05 | Select EN | English restored, section retained | See test-results.md |
| TC08 | FR10 NFR01–02 AC06 | Test 320,375,768,1440,1920 widths | No unintended overflow; usable menu | See test-results.md |
| TC09 | FR11–12 NFR04 AC07 | Open external links and privacy | Correct destinations, privacy visible | See test-results.md |
| TC10 | NFR03 AC08 | Tab, Shift+Tab, Enter | Visible focus, keyboard operation | See test-results.md |
| TC11 | FR14 NFR10 | Reload with selected language; block storage | Preference retained when available; graceful fallback | See test-results.md |
| TC12 | NFR08 | Chrome, Edge, Firefox | Essential features work | See test-results.md |
| TC13 | NFR06 | Desktop Lighthouse, record conditions | Target >=90 | See test-results.md |
| TC14 | NFR04–05 | Inspect public files and assets | No credentials/private IDs; authorized assets only | See test-results.md |
| TC15 | NFR07 | Inspect repository | Separated files, readable code, documentation | See test-results.md |
| TC16 | NFR05,09 | Test hosted HTTPS, all languages, links and images | Public URL works with no mixed content | See test-results.md |
| TC17 | NFR10 | Simulate missing image | Meaningful alternative; layout usable | See test-results.md |
| TC18 | NFR03 | Check contrast and image alt text | Readable and meaningful | See test-results.md |
| TC19 | FR-15, NFR-01, NFR-03, NFR-09; AC-06 and AC-08 | Scroll across 400 px, focus and activate Back to Top, switch EN/RU/KZ, enable reduced motion, and check narrow viewports | Hidden and out of tab order near the top; visible focus and localized name after scrolling; returns scroll and focus to the top; no motion when reduced; mobile headings and controls remain accessible | See test-results.md |
| TC20 | FR-15, NFR-01, NFR-03; AC-06 and AC-08 | Exercise slow and rapid scrolling at 320, 375, 390 and 412 px, simulated toolbar-height changes, threshold jitter, desktop hover and reduced motion | Stable coordinates and visibility while scrolling, balanced mobile margins, reachable footer links, and preserved hover and accessible activation | See test-results.md. Owner-confirmed physical-device retest recorded in test-results.md. |
Forms are out of scope. [Independent Real User Testing](user-testing.md) was conducted with two mobile participants on December 5, 2026. Owner-run acceptance and accessibility results are recorded separately in test-results.md. Record dates, browser/device, commit and screenshot evidence for each executed test.
