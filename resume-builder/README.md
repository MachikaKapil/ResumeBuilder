<!-- # Resume Builder (React + Vite)

    npm install
    npm run dev

## Structure

    src/
      App.jsx                      layout: Editor (left) + ResumePreview (right)
      constants.js                 months, years, blank-item factories, sample data
      utils.js                     link helpers, date range, list-editing helpers
      hooks/useResume.js           resume state + localStorage persistence
      components/
        common/                    Field, Select, Card, Item
        editor/                    Editor, Toolbar, PersonalForm, SummaryForm,
                                   ExperienceForm, EducationForm, SkillsForm,
                                   LanguagesForm, CertificatesForm
        preview/                   ResumePreview, ResumeHeader, ResumeSection,
                                   ExperienceSection, EducationSection, SkillsSection,
                                   LanguagesSection, CertificatesSection

Click **Download PDF** and choose "Save as PDF" in the print dialog (turn off headers/footers). -->



# Resume Builder (React + Vite)

A FlowCV-style resume builder. The user fills in details in a form on the **left**, and a professional A4 resume is generated live on the **right**. The resume can be saved as a PDF.

---

## 1. Quick start

```bash
npm install
npm run dev        # open the URL shown in the terminal
npm run build      # production build
```

---

## 2. Features

| Area | What the user can do |
|---|---|
| Personal | Name, title, email, phone, location, LinkedIn link, GitHub ID + link, accent colour |
| Summary | Short professional summary |
| Experience | Multiple companies, company website link, start/end month + year, "till now" checkbox, bullet points |
| Education | Multiple entries: college, degree, field, years, grade, details |
| Skills | Comma-separated list, shown as tags |
| Languages | Multiple languages with proficiency level |
| Certificates | Multiple entries with issuer, year, credential link |
| Extras | Load sample data, clear all, autosave, Download PDF |

---

## 3. Application flow (step by step)

1. **Open the app.** `index.html` loads `src/main.jsx`.
2. **React mounts.** `main.jsx` renders `<App />` into `<div id="root">` and loads `index.css`.
3. **State is created.** `App.jsx` calls the `useResume()` hook.
4. **Saved data is loaded.** `useResume` reads `localStorage["resume-data"]`. If nothing is saved (or it is invalid), it uses `makeInitial()` from `constants.js`.
5. **Screen is drawn.** `App` renders two halves, passing the same `data` to both:
   - `<Editor />` (left, the forms)
   - `<ResumePreview />` (right, the resume)
6. **User types in a field.** The input's `onChange` fires and calls `setField(key, value)` (or a list helper that ends in `setField`).
7. **State updates.** `useResume` updates `data` with a functional `setData`.
8. **React re-renders.** Both the editor and the preview receive the new `data`, so the resume updates instantly.
9. **Autosave.** A `useEffect` in `useResume` writes `data` to `localStorage` after every change.
10. **User adds or removes an item** (company, education, language, certificate). The `listActions` helper builds a new array and sends it up via `setField("jobs", newArray)` etc., then steps 7 to 9 repeat.
11. **User ticks "currently work here".** `update(id, { current: true })` runs, the end month/year dropdowns are disabled, and the preview shows "Present".
12. **User clicks Download PDF.** `window.print()` opens the browser print dialog. Print CSS hides the editor and prints only the A4 resume. The user chooses "Save as PDF".

### Flow chart

```mermaid
flowchart TD
    A[index.html] --> B[main.jsx renders App]
    B --> C[App calls useResume]
    C --> D{localStorage has saved data?}
    D -- Yes --> E[Load saved data]
    D -- No --> F[makeInitial blank data]
    E --> G[Render Editor + ResumePreview]
    F --> G
    G --> H[User types / clicks in Editor]
    H --> I[setField updates data state]
    I --> J[React re-renders both sides]
    J --> K[Resume preview updates live]
    I --> L[useEffect saves data to localStorage]
    K --> H
    K --> M[User clicks Download PDF]
    M --> N[window.print - Save as PDF]
```

---

## 4. Data flow

The app uses **one single source of truth**: the `data` object inside `useResume`.

- **Data goes DOWN** through props: `App → Editor → forms` and `App → ResumePreview → sections`.
- **Changes go UP** through callback functions: form input → `setField` → `useResume`.

### Diagram

```mermaid
flowchart LR
    subgraph Hook[useResume hook]
        S[(data state)]
        LS[(localStorage)]
        S <--> LS
    end
    S -- data --> ED[Editor]
    S -- data --> PV[ResumePreview]
    ED -- setField key,value --> S
    ED --> FORMS[Section forms]
    FORMS -- onChange --> ED
    PV --> SEC[Section components]
```

### ASCII version

```
            ┌──────────────── useResume (state + localStorage) ────────────────┐
            │                           data                                    │
            └───────┬───────────────────────────────────────────▲──────────────┘
         data ↓     │                                           │ ↑ setField(key, value)
        ┌───────────▼───────────┐                   ┌───────────┴───────────┐
        │   ResumePreview       │                   │        Editor         │
        │   (read only)         │                   │  forms (read/write)   │
        └───────────────────────┘                   └───────────────────────┘
```

### Data shape (`makeInitial()` in `constants.js`)

```js
{
  name, title, email, phone, location,
  linkedinUrl, githubId, githubUrl,
  summary, skills, accent,
  jobs:  [{ id, role, company, companyUrl, location, startM, startY, endM, endY, current, description }],
  edu:   [{ id, school, degree, field, startY, endY, grade, details }],
  langs: [{ id, name, level }],
  certs: [{ id, name, issuer, year, url }]
}
```

Single values (strings) are updated with `setField("name", value)`.
Lists (arrays) are replaced as a whole with `setField("jobs", newArray)`.

### Sequence: what happens when the user types a company name

```mermaid
sequenceDiagram
    participant U as User
    participant F as ExperienceForm
    participant L as listActions (utils.js)
    participant E as Editor
    participant H as useResume
    participant P as ExperienceSection
    U->>F: types "Acme" in Company
    F->>L: bind(job, "company").onChange
    L->>E: onChange(newJobsArray)
    E->>H: setField("jobs", newJobsArray)
    H->>H: setData + save to localStorage
    H-->>F: new data (props)
    H-->>P: new data (props)
    P-->>U: resume shows "Acme"
```

### Chart: form field → where it appears on the resume

| Editor form | Data key | Resume component | Shown as |
|---|---|---|---|
| PersonalForm | name, title | ResumeHeader | Large name + subtitle |
| PersonalForm | email, phone, location | ResumeHeader | Contact line (email and phone are clickable) |
| PersonalForm | linkedinUrl | ResumeHeader | Clickable "LinkedIn: ..." link |
| PersonalForm | githubId, githubUrl | ResumeHeader | Clickable "GitHub: id" link |
| PersonalForm | accent | App (`--accent` CSS variable) | Heading and line colours |
| SummaryForm | summary | ResumePreview | Summary section |
| ExperienceForm | jobs | ExperienceSection | Role, dates, clickable company, bullets |
| EducationForm | edu | EducationSection | Degree, years, college, grade |
| SkillsForm | skills | SkillsSection | Tag chips |
| LanguagesForm | langs | LanguagesSection | "English (Fluent) • Telugu (Native)" |
| CertificatesForm | certs | CertificatesSection | Name (clickable), issuer, year |

---

## 5. Component tree

```mermaid
flowchart TD
    App --> Editor
    App --> ResumePreview
    Editor --> Toolbar
    Editor --> PersonalForm
    Editor --> SummaryForm
    Editor --> ExperienceForm
    Editor --> EducationForm
    Editor --> SkillsForm
    Editor --> LanguagesForm
    Editor --> CertificatesForm
    PersonalForm --> Card
    ExperienceForm --> Card
    ExperienceForm --> Item
    Item --> Field
    Item --> Select
    ResumePreview --> ResumeHeader
    ResumePreview --> ResumeSection
    ResumePreview --> ExperienceSection
    ResumePreview --> EducationSection
    ResumePreview --> SkillsSection
    ResumePreview --> LanguagesSection
    ResumePreview --> CertificatesSection
    ExperienceSection --> ResumeSection
```

```
App
├── Editor (left)
│   ├── Toolbar            Load sample / Clear / Download PDF
│   ├── PersonalForm
│   ├── SummaryForm
│   ├── ExperienceForm     (uses Card, Item, Field, Select)
│   ├── EducationForm
│   ├── SkillsForm
│   ├── LanguagesForm
│   └── CertificatesForm
└── ResumePreview (right)
    ├── ResumeHeader
    ├── Summary (ResumeSection)
    ├── ExperienceSection
    ├── EducationSection
    ├── SkillsSection
    ├── LanguagesSection
    └── CertificatesSection
```

---

## 6. Flow of files

### Load order (who imports whom)

```mermaid
flowchart TD
    HTML[index.html] --> MAIN[src/main.jsx]
    MAIN --> CSS[src/index.css]
    MAIN --> APP[src/App.jsx]
    APP --> HOOK[hooks/useResume.js]
    HOOK --> CONST[constants.js]
    APP --> EDITOR[components/editor/Editor.jsx]
    APP --> PREVIEW[components/preview/ResumePreview.jsx]
    EDITOR --> FORMS[editor/*Form.jsx + Toolbar.jsx]
    FORMS --> COMMON[components/common/Field, Select, Card, Item]
    FORMS --> UTILS[utils.js]
    FORMS --> CONST
    PREVIEW --> SECTIONS[preview/*Section.jsx + ResumeHeader.jsx]
    SECTIONS --> UTILS
```

### Folder structure

```
resume-builder/
├── index.html                  entry page, loads fonts and main.jsx
├── package.json                dependencies and scripts
├── vite.config.js              Vite + React plugin
└── src/
    ├── main.jsx                mounts <App /> and imports CSS
    ├── App.jsx                 layout: Editor + ResumePreview, sets accent colour
    ├── index.css               all styles, including print rules
    ├── constants.js            months, years, levels, accents, blank-item factories, sample data
    ├── utils.js                href(), bare(), dateRange(), listActions()
    ├── hooks/
    │   └── useResume.js        state + localStorage saving
    └── components/
        ├── common/             reusable UI pieces
        │   ├── Field.jsx       label + input/textarea
        │   ├── Select.jsx      label + dropdown
        │   ├── Card.jsx        section box with title and optional "Add" button
        │   └── Item.jsx        one repeatable entry with a Remove button
        ├── editor/             LEFT side (forms)
        │   ├── Editor.jsx      assembles all forms
        │   ├── Toolbar.jsx     Load sample, Clear, Download PDF
        │   ├── PersonalForm.jsx
        │   ├── SummaryForm.jsx
        │   ├── ExperienceForm.jsx
        │   ├── EducationForm.jsx
        │   ├── SkillsForm.jsx
        │   ├── LanguagesForm.jsx
        │   └── CertificatesForm.jsx
        └── preview/            RIGHT side (resume)
            ├── ResumePreview.jsx   A4 page, assembles all sections
            ├── ResumeHeader.jsx    name, title, contact links
            ├── ResumeSection.jsx   heading + content wrapper
            ├── ExperienceSection.jsx
            ├── EducationSection.jsx
            ├── SkillsSection.jsx
            ├── LanguagesSection.jsx
            └── CertificatesSection.jsx
```

### What each shared file provides

| File | Provides | Used by |
|---|---|---|
| `constants.js` | `MONTHS`, `YEARS`, `LEVELS`, `ACCENTS`, `blankJob/Edu/Lang/Cert`, `makeInitial`, `makeSample` | useResume, forms |
| `utils.js` | `href` (adds https://), `bare` (strips https://), `dateRange` (e.g. "Jun 2022 – Present"), `listActions` | forms, preview sections |
| `useResume.js` | `data`, `setField`, `loadSample`, `clear` | App |

---

## 7. How the list sections work (add / edit / remove)

```mermaid
flowchart LR
    A[Click + Add company] --> B[listActions.add]
    B --> C[items + blankJob]
    C --> D[onChange newArray]
    D --> E[setField jobs newArray]
    E --> F[State updates, new empty card appears]

    G[Click Remove] --> H[listActions.remove id]
    H --> D
    I[Type in a field] --> J[listActions.bind onChange]
    J --> D
```

`listActions(items, onChange, makeBlank)` returns four helpers, and every list form uses them:
- `add()` appends a blank item
- `remove(id)` deletes one item
- `update(id, patch)` changes several fields (used by the "till now" checkbox)
- `bind(item, key)` gives `{ value, onChange }` for an input

## 8. "Till now" logic for experience

```mermaid
flowchart TD
    A[Checkbox: currently work here] -->|checked| B[current = true]
    A -->|unchecked| C[current = false]
    B --> D[End month and year dropdowns disabled]
    B --> E[dateRange returns 'Start – Present']
    C --> F[End dropdowns enabled]
    C --> G[dateRange returns 'Start – End']
```

## 9. Links on the resume

```mermaid
flowchart LR
    I[User enters URL] --> H[href adds https:// if missing]
    H --> A[anchor tag opens in new tab]
```

- Email uses `mailto:` and phone uses `tel:`.
- LinkedIn, GitHub, company website and certificate links go through `href()`.
- If the GitHub link is empty but the ID is filled, the link becomes `github.com/<id>`.
- If a company or certificate has no URL, it is shown as plain text.

## 10. Empty sections are hidden

Each preview section filters out blank entries and returns `null` when nothing is left, so the resume never shows empty headings.

## 11. PDF download flow

```mermaid
flowchart LR
    A[Download PDF button] --> B[window.print]
    B --> C[Print CSS: hide .editor, show only .paper]
    C --> D[Browser print dialog]
    D --> E[Save as PDF]
```

Tip: turn off "Headers and footers" in the print dialog for a clean file. Links stay clickable in the PDF.

## 12. How to add a new section (example: Projects)

1. `constants.js`: add `blankProject` and a `projects: [blankProject()]` entry in `makeInitial`.
2. `components/editor/ProjectsForm.jsx`: copy `CertificatesForm.jsx` and change the fields.
3. `components/editor/Editor.jsx`: add `<ProjectsForm items={data.projects} onChange={(v) => setField("projects", v)} />`.
4. `components/preview/ProjectsSection.jsx`: copy `CertificatesSection.jsx`.
5. `components/preview/ResumePreview.jsx`: add `<ProjectsSection items={data.projects} />`.