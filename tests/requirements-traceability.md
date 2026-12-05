# Requirements traceability matrix

The baseline is [requirements.md](../docs/requirements.md) and the planned procedures are in [test-plan.md](test-plan.md). Observations below refer to the [final release-readiness checks](test-results.md#final-release-readiness-verification). The hosting and Lighthouse follow-up is recorded in [test-results.md](test-results.md#hosted-lighthouse-baseline-and-pre-deployment-regression). A fixture pass covers only the named behavior. Pending checks still require evidence.

| Requirement | Acceptance criteria | Planned cases | Observed result and remaining verification |
| --- | --- | --- | --- |
| FR-01 Introduction and main photo | AC-01 | TC01 | Approved hero and About portraits decoded in Chrome and Edge. Captions remain hidden. |
| FR-02 University and previous school | AC-02 | TC02 | Pending content review. The Education link and focus target worked. |
| FR-03 Grouped academic subjects | AC-02 | TC02 | Pending content review. |
| FR-04 Skills and current learning | AC-02 | TC02 | Pending content review. |
| FR-05 Two projects and screenshots | AC-03 | TC03 | Both public project galleries opened and all six approved screenshots decoded. |
| FR-06 Achievements and milestones | AC-04 | TC04 | Pending content review. |
| FR-07 Hobbies and activities | AC-04 | TC04 | Pending content review. |
| FR-08 Future plans | AC-04 | TC04 | Pending content review. |
| FR-09 Three-language switching | AC-05 | TC05–TC07 | Chrome and Edge passed switching, metadata and section-fragment checks. Language fluency review pending. |
| FR-10 Navigation | AC-06, AC-08 | TC08, TC10 | Section navigation, mobile collapse, Escape and focus transfer passed in local browser checks. Owner reported visible focus in manual testing. |
| FR-11 Professional links | AC-07 | TC09 | Link values matched the supplied URLs. Live visits pending. |
| FR-12 Privacy statement | AC-07 | TC09 | Localized privacy text matched the locale data in both browser checks. Manual review pending. |
| FR-13 Additional screenshots | AC-03 | TC03 | Both public galleries passed and all six approved screenshots decoded. |
| FR-14 Language persistence | AC-05 | TC11 | Chrome and Edge restored Kazakh after reload and allowed switching with storage blocked. |
| FR-15 Back to Top (PB-19, PB-20) | AC-06, AC-08 | TC19, TC20 | [Mobile layout and toolbar-height emulation](test-results.md#back-to-top-mobile-layout-refinement) passed in Chrome and Edge. The [owner-confirmed desktop and physical-mobile retest](test-results.md#owner-confirmed-back-to-top-retest) passed. Flicker, vertical movement and the narrowed mobile layout are closed. |
| NFR-01 Responsiveness | AC-06 | TC08 | No horizontal overflow at 320, 375, 390, 412, 768, 1440 or 1920 px in every locale in both final browser runs. Owner confirmed original mobile width. |
| NFR-02 Navigation usability | AC-06 | TC08 | Localized navigation labels and mobile open and close behavior verified. Manual usability review pending. |
| NFR-03 Accessibility | AC-08 | TC10, TC18 | Owner reported 12/12 manual accessibility checks passed. Historical and final hosted Lighthouse Accessibility scored 100 in both profiles. The final label-in-name audit passed. Independent assistive-technology review remains pending. |
| NFR-04 Privacy | AC-07 | TC09, TC14 | Final ZIP includes only the eight approved WebPs and static website files. Private paths returned HTTP 404 in local checks. |
| NFR-05 HTTPS and secrets | ? | TC14, TC16 | Hosted HTTPS verified. A read-only v1.0 check matched five static files; the eight live images decoded at the expected dimensions but differed in bytes and pixels. See the [WebP investigation](../docs/hosting-verification.md#hosted-webp-byte-investigation). |
| NFR-06 Lighthouse performance | ? | TC13 | Achieved. Final hosted desktop Performance 95 exceeds the target of 90. Mobile improved from 84 to 88, with 3.766 s LCP and host redirect overhead remaining limitations. [Four verified reports](test-results.md#v10-lighthouse-evidence). |
| NFR-07 Maintainability | ? | TC15 | Reviewed separation of HTML, CSS, JavaScript and translations. Syntax and whitespace checks passed. |
| NFR-08 Browser compatibility | ? | TC12 | Final packaged checks passed in Chrome and Edge. Firefox was unavailable. |
| NFR-09 Localization and UTF-8 | AC-05 | TC05–TC06, TC16 | Browser checks verified locale strings, title, metadata, accessible labels and document language. Review of language fluency and hosted behavior pending. |
| NFR-10 Missing storage and images | ? | TC11, TC17 | Blocked storage and missing local/public fixture images passed with a localized fallback. |

[Independent Real User Testing](user-testing.md) was completed with two mobile participants. Their feedback supports perceived design and usability, with no feature-level pass claims. Owner Acceptance Testing and Manual Accessibility Testing are recorded separately in [test-results.md](test-results.md#v10-owner-and-independent-testing).
