---
name: new-page
description: Create a new page in the docs folder of this Docusaurus site. Use when asked to add, write, or create a docs page.
---

# Create a new docs page

Follow these steps for every new page.

1. Create the file in `docs/`. Name it with lowercase words separated by hyphens, ending in `.md`. For example, `peel-a-banana.md`.
2. Start the file with front matter:

    ```yaml
    ---
    title: Peel a banana
    description: One sentence that says what the reader can do after reading this page.
    ---
    ```

    Write the title in sentence case. Start it with a verb when the page explains a task.
3. Do not add a level 1 heading. Docusaurus uses the `title` as the page heading.
4. Start the body with one or two sentences that say what the reader can do after reading the page.
5. Write each procedure as a numbered list, with one action per step.
6. Write all headings in sentence case. Do not skip heading levels.
7. Write in second person and present tense. Do not use "please," exclamation points, or Latin abbreviations such as "e.g."
8. Link only to pages that exist.
9. Do not edit any other file.

When the page is done, remind the user that the link, spelling, and style checks run when they open a pull request.
