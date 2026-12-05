1.1 Project overview**

The project aims to develop a multilingual personal portfolio website for Adina Nurbergenova, a third-year Information Systems student at the Kazakh-British Technical University (KBTU).

The website presents her educational background, academic experience, technical skills, university projects, achievements, personal interests, and future career aspirations.

The project follows an Agile development approach supported by AI coding assistants. The development process includes requirements engineering, software modelling, implementation, testing, code review, and deployment.

## **1.2 Target audience**

| Stakeholder           | Goal                                                |
| --------------------- | --------------------------------------------------- |
| University professors | Evaluate academic experience and project work       |
| Potential employers   | Explore technical skills and academic projects      |
| Fellow students       | Learn about educational experience and interests    |
| General visitors      | Discover the website owner's background             |
| Website owner         | Maintain and update a professional online portfolio |

## **1.3 Project scope**

| In scope                         | Out of scope                                         |
| -------------------------------- | ---------------------------------------------------- |
| Personal introduction            | User registration                                    |
| Education and completed subjects | Authentication system                                |
| Technical skills                 | Database management                                  |
| Academic projects                | E-commerce                                           |
| Personal achievements            | Payment systems                                      |
| Hobbies and interests            | Administrative dashboard                             |
| Future career plans              | Collection of visitor information                    |
| Three-language support           | Paid hosting                                         |
| Responsive interface             | Publishing private documents                         |
| GitHub and LinkedIn links        | Running old university projects inside the portfolio |

Последний пункт важен: Reading Progress Tracker и University Information System будут представлены как выполненные проекты со скриншотами и описаниями. Запускать Django и Java внутри самого портфолио не требуется.

## **1.4 Functional Requirements**

Функциональные требования определяют, **что именно должен уметь сайт**.

| ID    | Requirement                                                                                                     | Priority |
| ----- | --------------------------------------------------------------------------------------------------------------- | -------- |
| FR-01 | The website shall display a personal introduction and the owner's main photograph.                              | Must     |
| FR-02 | The website shall present the owner's university and previous school.                                           | Must     |
| FR-03 | The website shall display selected completed academic subjects grouped by category.                             | Must     |
| FR-04 | The website shall present technical skills and current learning interests.                                      | Must     |
| FR-05 | The website shall showcase two academic projects with descriptions and screenshots.                             | Must     |
| FR-06 | The website shall present personal achievements and educational milestones.                                     | Must     |
| FR-07 | The website shall describe hobbies and extracurricular activities.                                              | Must     |
| FR-08 | The website shall present future study and career plans.                                                        | Must     |
| FR-09 | The website shall allow visitors to switch between English, Russian, and Kazakh.                                | Must     |
| FR-10 | The website shall provide navigation to all main sections.                                                      | Must     |
| FR-11 | The website shall provide GitHub and LinkedIn links.                                                            | Must     |
| FR-12 | The website shall display a short privacy statement.                                                            | Must     |
| FR-13 | The website shall allow visitors to view additional project screenshots.                                        | Should   |
| FR-14 | The website shall remember the selected language when the page is reloaded, where browser storage is available. | Should   |
| FR-15 | The website shall provide a localized Back to Top control after approximately 400 px of scroll. It shall support keyboard navigation, return focus to the page header, respect reduced-motion settings, and keep mobile headings and controls unobstructed. | Should |

**Итого: 15 Functional Requirements вместо минимальных 8.**

## **1.5 Non-functional Requirements**

Нефункциональные требования определяют, **насколько качественно должен работать сайт**.

| ID     | Category        | Requirement                                                                                                                         |
| ------ | --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| NFR-01 | Responsiveness  | The website shall support screen widths from 320 px to 1920 px without unintended horizontal scrolling.                             |
| NFR-02 | Usability       | All main sections shall be accessible through clearly labelled navigation.                                                          |
| NFR-03 | Accessibility   | The website shall support keyboard navigation, visible focus indicators, meaningful alternative text, and sufficient text contrast. |
| NFR-04 | Privacy         | Published content shall exclude student IDs, grades, passwords, private documents, and unauthorized personal information.           |
| NFR-05 | Security        | The deployed website shall use HTTPS and contain no exposed application secrets or credentials.                                     |
| NFR-06 | Performance     | The website should achieve a desktop Lighthouse Performance score of at least 90 under documented test conditions.                  |
| NFR-07 | Maintainability | HTML structure, CSS styling, JavaScript logic, and multilingual content shall be organized into separate maintainable files.        |
| NFR-08 | Compatibility   | Essential functionality shall work in Chrome, Edge, and Firefox.                                                                    |
| NFR-09 | Localization    | All essential content shall be available in three languages using UTF-8 encoding and correct HTML language declarations.            |
| NFR-10 | Dependability   | The website shall remain usable when optional browser storage is unavailable and provide alternative text for missing images.       |

**Итого: 10 Non-functional Requirements вместо минимальных 6.** Числовые параметры производительности и адаптивности являются нашими проектными целями, а не установленными преподавателем порогами.

## **1.6 User Stories and Acceptance Criteria**

Согласно Lecture 02, User Story описывает требование с точки зрения пользователя, а не программиста.

Используем стандартный формат:

`As a ... I want ... so that ...`

Для проверки каждой истории используем Given / When / Then.

**US-01 — Personal introduction**

Related requirements: FR-01As a visitor, I want to see a personal introduction so that I can understand whose portfolio I am visiting.

**AC-01 — Acceptance Criterion**

**Given:** The visitor opens the website.

**When:** The homepage loads.

**Then:** The owner's name, photograph, university and introduction are displayed.

**US-02 — Education and skills**

Related requirements: FR-02, FR-03, FR-04As a potential employer, I want to explore the owner's education and technical skills so that I can understand her academic background.

**AC-02 — Acceptance Criterion**

**Given:** The website is open.

**When:** The visitor navigates to Education and Skills.

**Then:** The university, school, completed subjects and technical skills are displayed.

**US-03 — Academic projects**

Related requirements: FR-05, FR-13As a professor, I want to explore academic projects so that I can evaluate the student's practical experience.

**AC-03 — Acceptance Criterion**

**Given:** The visitor opens the Projects section.

**When:** The visitor views a project and opens its additional screenshots.

**Then:** The description, technologies and relevant screenshots are available.

**US-04 — Personal journey**

Related requirements: FR-06, FR-07, FR-08As a visitor, I want to learn about the owner's achievements, interests and future plans so that I can understand her personality.

**AC-04 — Acceptance Criterion**

**Given:** The website is open.

**When:** The visitor navigates to the relevant personal sections.

**Then:** Educational milestones, hobbies, achievements and future plans are displayed.

**US-05 — Language switching**

Related requirements: FR-09, FR-14, NFR-09As a multilingual visitor, I want to change the website language so that I can read the content in my preferred language.

**AC-05 — Acceptance Criterion**

**Given:** The website is displayed in English.

**When:** The visitor selects Kazakh or Russian.

**Then:** All essential content and navigation change to the selected language without losing the current section.

**US-06 — Mobile experience**

Related requirements: FR-10, NFR-01, NFR-02As a mobile user, I want a responsive website so that I can comfortably explore the portfolio on my phone.

**AC-06 — Acceptance Criterion**

**Given:** The website is opened on a 375 px mobile viewport.

**When:** The visitor opens the navigation and browses the sections.

**Then:** Content remains readable and navigation works without horizontal overflow.

**US-07 — Professional contact**

Related requirements: FR-11, FR-12, NFR-04As a potential employer, I want to access professional profiles so that I can learn more without exposing unnecessary personal information.

**AC-07 — Acceptance Criterion**

**Given:** The visitor reaches the Contact section.

**When:** The visitor selects a professional link.

**Then:** The correct external profile opens and a privacy statement is available.

**US-08 — Accessible navigation**

Related requirements: FR-10, NFR-03As a keyboard user, I want to navigate the website without a mouse so that I can access its content independently.

**AC-08 — Acceptance Criterion**

**Given:** The website is open.

**When:** The visitor uses Tab, Shift+Tab and Enter.

**Then:** Interactive elements receive visible focus and can be activated using the keyboard.

Итого 8 User Stories. Дополнительные критерии для сохранения языка, безопасности, производительности и совместимости будут включены в тестовый план.

### v1.0 scope clarification

FR-01 through FR-15 and AC-01 through AC-08 retain their original identifiers. The final public implementation includes scrapbook SVG artwork and Spotify track links in addition to the core portfolio. The recordings used by the optional local preview are outside the public release. See the [traceability matrix](../tests/requirements-traceability.md) and [release notes](release-notes-v1.0.md) for verification and outstanding assignment work.

## **1.7 Project risks**

| ID   | Risk                              | Probability | Impact | Mitigation                                |
| ---- | --------------------------------- | ----------- | ------ | ----------------------------------------- |
| R-01 | Incorrect AI-generated code       | Medium      | High   | Code review and testing                   |
| R-02 | Incomplete translations           | Medium      | High   | Manual review of all three languages      |
| R-03 | Exposure of personal information  | Medium      | High   | Content review and image redaction        |
| R-04 | Hosting configuration problems    | Medium      | High   | Early deployment testing                  |
| R-05 | Slow loading of large images      | Medium      | Medium | Image compression and WebP format         |
| R-06 | Insufficient development evidence | Medium      | High   | Save prompts, commits and test results    |
| R-07 | Mobile layout problems            | Medium      | Medium | Responsive testing during both iterations |
| R-08 | Limited free AI platform usage    | Medium      | Medium | Focused prompts and incremental changes   |

## **
