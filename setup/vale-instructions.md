# Add Vale to your pipeline

Vale is a prose linter. It checks your writing against style rules, such as the Google developer documentation style guide.

## Fill in the workflow

1. Move `setup/vale.yml` into `.github/workflows`.
2. Open it and fill in the three blanks marked `___`. Use `spell-check.yml` as your model.
   - **Blank 1:** A name for the workflow, such as `Check style`.
   - **Blank 2:** The trigger that runs it on every pull request: `pull_request:`
   - **Blank 3:** The Vale action: `vale-cli/vale-action@v3`
3. Keep the indentation exactly as it is. YAML uses two spaces per level, never tabs.

## Tune the rules

Your rules live in `.vale.ini` in the root of the repository. To turn off a rule, add a line under `[*.md]` with the rule name and `NO`, and a comment that says why:

```ini
# codespell already checks spelling
Vale.Spelling = NO
```
