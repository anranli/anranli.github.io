# anranli.github.io

My personal website: experience, portfolio, talks, and volunteering.

It is plain HTML, CSS, and JavaScript. There is no build step.

## Preview

From this folder, run `python -m http.server 8000` and open <http://localhost:8000>.
Opening `index.html` directly also works.

## What's where

| File                                                         | What it holds                                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `index.html`                                                 | Home page                                                                      |
| `speaking.html`                                              | All Talks                                                                      |
| `volunteering.html`                                          | All Volunteering                                                               |
| `resume.html`, `anran-li-resume.pdf`                         | Resume, as a page and as a PDF                                                 |
| `js/data/jobs.js`                                            | Work history shown on the home page                                            |
| `js/data/talks.js`                                           | Talks shown on the home page                                                   |
| `js/home.js`                                                 | Home page behavior                                                             |
| `js/speaking.js`                                             | Copy bio buttons and topic cards on All Talks                                  |
| `js/filters.js`                                              | Table filters on All Talks and All Volunteering                                |
| `js/glide.js`                                                | Smooth jumps between sections                                                  |
| `css/home.css`                                               | Home page styles                                                               |
| `css/page.css`                                               | Styles shared by the other three pages                                         |
| `css/table.css`                                              | Tables and filters                                                             |
| `css/speaking.css`, `css/volunteering.css`, `css/resume.css` | Styles for one page each                                                       |
| `images/web`                                                 | Cropped photos shown on the pages                                              |
| `images/full`                                                | Full-size photos that open when you click one. Same file names as `images/web` |
| `images/logos`                                               | Company, organization, and site icons                                          |

## When something changes

- **New talk:** add it to `js/data/talks.js` and to the table in `speaking.html`. Update the count at the top of that page.
- **New job or title:** update `js/data/jobs.js`, `resume.html`, the PDF, and the bios in `speaking.html`.
- **Speaking topics:** they appear in both `index.html` and `speaking.html`.

## Formatting

Run `npx prettier --write .` before committing.
