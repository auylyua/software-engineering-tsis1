3.6 Software Architecture**

The portfolio follows a lightweight client-side architecture. Static files are hosted on InfinityFree and delivered to the visitor's browser through HTTPS.

HTML defines the semantic structure of the website. CSS controls its visual appearance and responsive layouts. JavaScript manages language switching, mobile navigation, public image loading and Back to Top. The screenshot galleries use native HTML details and summary elements.

Multilingual content is maintained separately from the presentation layer. The selected language may be stored using the browser's localStorage mechanism.

No application database, server-side authentication, or custom backend is required for the planned functionality.

### Repository structure

```text
index.html
assets/
  css/styles.css
  js/app.js
  js/translations.js
  decor/stickers.svg
  images/               Approved WebP portraits and screenshots
preview.py              Loopback staging and optional private-preview tooling
docs/                   Requirements, release notes, permissions and diagrams
tests/                  Test plan, evidence, Lighthouse JSON and traceability
deployment.zip          Local production archive
```

The public archive carries only the production HTML, CSS, JavaScript, sticker SVG and eight approved WebPs. The source includes Back to Top behavior, and the optional local preview supports private audio. Private media and its playback code are excluded from the release archive. See [license and attribution](license-and-attribution.md).

## **3.7 Architecture Design Decisions**

| ID     | Decision                                            | Advantages                                                   | Trade-offs                                  |
| ------ | --------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------- |
| ADR-01 | Static website instead of a backend application     | Simpler deployment, fewer security risks, easier maintenance | No dynamic server-side functionality        |
| ADR-02 | Vanilla HTML, CSS and JavaScript instead of Angular | Fewer dependencies and simpler source code                   | Some features require manual implementation |
| ADR-03 | Single-page architecture                            | Easy navigation and consistent layout                        | Longer scrolling on mobile                  |
| ADR-04 | Separate translation file                           | Consistent multilingual content and easier updates           | Missing translation keys must be checked    |
| ADR-05 | Browser localStorage                                | Remembers language without a database                        | Storage may be disabled                     |
| ADR-06 | Optimized WebP images                               | Smaller files and faster loading                             | Compression may reduce image quality        |

Обрати внимание: несмотря на то, что ты изучала Angular и Django, для нового портфолио они необязательны. Использовать их исключительно ради сложности не стоит. Это можно обосновать на защите через Maintainability, Performance и Security.

# **
