# docs-pipeline

A documentation site built with docs-as-code: pages written in Markdown, reviewed in pull requests, checked automatically, and published with GitHub Pages.

This repository starts as a template for the Docs-as-Code Basics cohort. Over four sessions, you turn it into a published site with a pipeline that checks every change.

## What is in this repository

| File or folder | What it does |
| --- | --- |
| `docs/` | The pages of the site. Each Markdown file is one page. |
| `sidebars.js` | Builds the sidebar from the `docs` folder, so new pages appear automatically. |
| `docusaurus.config.js` | The site's settings, such as its title and web address. |
| `src/` and `static/` | The site's colors and images. |
| `package.json` and `package-lock.json` | The tools the site needs. GitHub installs them during every build. |
| `.vale.ini` | The style rules that Vale checks your writing against. |
| `.gitignore` | Files and folders that Git does not track. |
| `setup/` | Files that wait in this folder until the session that uses them. |

## What waits in the setup folder

A workflow runs only when it is in `.github/workflows`, so each file in `setup/` does nothing until you move it.

| Session | Files | Where they go |
| --- | --- | --- |
| 2 | `deploy.yml` | `.github/workflows/` |
| 3 | `link-check.yml`, `spell-check.yml`, `vale.yml` | `.github/workflows/` |
| 3 | `practice-page.md` | `docs/` |
| 3 | `vale-instructions.md` | Stays in `setup/` for reference |
| 4 | `AGENTS.md`, `CLAUDE.md` | The root of the repository |
| 4 | `skills/new-page/` | `.claude/skills/` |

## Preview the site on your computer

This step is optional. The cohort publishes the site with GitHub Pages, so you do not need it.

1. Install [Node.js](https://nodejs.org) version 20 or later.
2. In a terminal, open the repository folder and install the site's tools:

    ```bash
    npm ci
    ```

3. Start the preview:

    ```bash
    npm start
    ```

4. Open the address that the terminal shows. The preview updates each time you save a file.

## License

See [LICENSE](LICENSE).
