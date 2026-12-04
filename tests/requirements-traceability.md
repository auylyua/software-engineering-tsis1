# Requirements traceability matrix

The baseline is [requirements.md](../docs/requirements.md) and the planned procedures are in [test-plan.md](test-plan.md). Observations below refer to the [final release-readiness checks](test-results.md#final-release-readiness-verification). A fixture pass covers only the named behavior. Pending checks still require evidence.

| Requirement | Acceptance criteria | Planned cases | Observed result and remaining verification |
| --- | --- | --- | --- |
| FR-01 Introduction and main photo | AC-01 | TC01 | Public page served and synthetic approved hero loaded. Visual introduction review and photo approval pending. |
| FR-02 University and previous school | AC-02 | TC02 | Pending content review. The Education link and focus target worked. |
| FR-03 Grouped academic subjects | AC-02 | TC02 | Pending content review. |
| FR-04 Skills and current learning | AC-02 | TC02 | Pending content review. |
| FR-05 Two projects and screenshots | AC-03 | TC03 | Synthetic gallery fixtures passed. Screenshot approval and final media review pending. |
| FR-06 Achievements and milestones | AC-04 | TC04 | Pending content review. |
| FR-07 Hobbies and activities | AC-04 | TC04 | Pending content review. |
| FR-08 Future plans | AC-04 | TC04 | Pending content review. |
| FR-09 Three-language switching | AC-05 | TC05?TC07 | Chrome and Edge passed switching, metadata and section-fragment checks. Language fluency review pending. |
| FR-10 Navigation | AC-06, AC-08 | TC08, TC10 | Ten section links resolve. Mobile open, follow, close and focus behavior passed in both browsers. Full keyboard traversal pending. |
| FR-11 Professional links | AC-07 | TC09 | Link values matched the supplied URLs. Live visits pending. |
| FR-12 Privacy statement | AC-07 | TC09 | Localized privacy text matched the locale data in both browser checks. Manual review pending. |
| FR-13 Additional screenshots | AC-03 | TC03 | Both private-mode fixture galleries expanded and collapsed. Public fixture exposed only the opted-in gallery. Final media approval pending. |
| FR-14 Language persistence | AC-05 | TC11 | Chrome and Edge restored Kazakh after reload and allowed switching with storage blocked. |
| NFR-01 Responsiveness | AC-06 | TC08 | No horizontal overflow at 320, 375, 768, 1440 and 1920 px in each locale in Chrome and Edge fixtures. |
| NFR-02 Navigation usability | AC-06 | TC08 | Localized navigation labels and mobile open and close behavior verified. Manual usability review pending. |
| NFR-03 Accessibility | AC-08 | TC10, TC18 | Focus transfer and restoration, localized hero alt text and palette text contrast checked. Manual keyboard, assistive technology and visual accessibility review pending. |
| NFR-04 Privacy | AC-07 | TC09, TC14 | No public WebP files or opt-ins. Loopback checks excluded unstaged files and private directories. Final publication package review pending. |
| NFR-05 HTTPS and secrets | ? | TC14, TC16 | Local resource and staging checks completed. Hosted HTTPS and final publication package review pending. |
| NFR-06 Lighthouse performance | ? | TC13 | Pending. |
| NFR-07 Maintainability | ? | TC15 | Reviewed separation of HTML, CSS, JavaScript and translations. Syntax and whitespace checks passed. |
| NFR-08 Browser compatibility | ? | TC12 | Covered scenarios passed in headless Chrome and Edge. Firefox pending. |
| NFR-09 Localization and UTF-8 | AC-05 | TC05?TC06, TC16 | Browser checks verified locale strings, title, metadata, accessible labels and document language. Review of language fluency and hosted behavior pending. |
| NFR-10 Missing storage and images | ? | TC11, TC17 | Blocked storage and missing local/public fixture images passed with a localized fallback. |

Real-user testing and hosted release verification remain pending.
