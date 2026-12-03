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
