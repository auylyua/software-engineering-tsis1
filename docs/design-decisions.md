3.6 Software Architecture**

The proposed website follows a lightweight client-side architecture. Static files are hosted on InfinityFree and delivered to the visitor's browser through HTTPS.

HTML defines the semantic structure of the website. CSS controls its visual appearance and responsive layouts. JavaScript manages language switching, mobile navigation, and project screenshot interactions.

Multilingual content is maintained separately from the presentation layer. The selected language may be stored using the browser's localStorage mechanism.

No application database, server-side authentication, or custom backend is required for the planned functionality.

### **Repository structure**

```
adina-portfolio/
│
├── index.html
├── README.md
├── AGENTS.md
├── LICENSE
├── .gitignore
│
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── translations.js
│   │   └── app.js
│   └── images/
│       ├── portrait-main.webp
│       ├── portrait-about.webp
│       └── projects/
│
├── docs/
│   ├── requirements.md
│   ├── backlog.md
│   ├── privacy-review.md
│   ├── design-decisions.md
│   ├── asset-inventory.md
│   ├── ai-workflow.md
│   └── diagrams/
│       ├── use-case.puml
│       └── components.puml
│
└── tests/
    ├── test-plan.md
    └── test-results.md
```

Это также соответствует принципам **Agent-Ready Codebases** из Lecture 10: понятная структура, документация и возможность проверять изменения.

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
