# anranli.github.io

My personal website: experience, portfolio, talks, and volunteering.

It is plain HTML, CSS, and JavaScript. There is no build step.

## Preview

From this folder, run `python -m http.server 8000` and open <http://localhost:8000>.
Opening `index.html` directly also works.

## What's where

| File                                                         | What it holds                                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `index.html`                                                 | Home page, including work history and talks                                    |
| `speaking.html`                                              | All Talks                                                                      |
| `volunteering.html`                                          | All Volunteering                                                               |
| `resume.html`, `anran-li-resume.pdf`                         | Resume, as a page and as a PDF                                                 |
| `js/home.js`                                                 | Home page behavior                                                             |
| `js/speaking.js`                                             | Copy bio buttons and topic cards on All Talks                                  |
| `js/filters.js`                                              | Table filters on All Talks and All Volunteering                                |
| `js/glide.js`                                                | Smooth jumps between sections                                                  |
| `js/unfold.js`                                               | Smooth opening and closing of sections                                         |
| `css/home.css`                                               | Home page styles                                                               |
| `css/page.css`                                               | Styles shared by the other three pages                                         |
| `css/table.css`                                              | Tables and filters                                                             |
| `css/speaking.css`, `css/volunteering.css`, `css/resume.css` | Styles for one page each                                                       |
| `images/web`                                                 | Cropped photos shown on the pages                                              |
| `images/full`                                                | Full-size photos that open when you click one. Same file names as `images/web` |
| `images/logos`                                               | Company, organization, and site icons                                          |

## When there are updates

- **New talk:** add it to the Speaking section of `index.html` and to the table in `speaking.html`. Update the two counts in `speaking.html`: the line under the title and the number of results.
- **New volunteering:** add it to the Volunteering section of `index.html`, the table in `volunteering.html`, the Volunteering section of `resume.html`, and the PDF. Update the two counts in `volunteering.html`: the line under the title and the number of results.
- **New job or title:** update the Experience section of `index.html`, `resume.html`, the PDF, and the bios in `speaking.html`.
- **Speaking topics:** update them in both `index.html` and `speaking.html`.

- **Anything in the `css` or `js` folder:** raise the number after `?v=` in all four HTML files, such as `?v=1` to `?v=2`. This makes browsers load the new files right away. Otherwise returning visitors can see the new page with its old styling for up to 10 minutes.

## Testing

See the [test plan](TEST-PLAN.md). It covers PC and mobile, screen sizes, and JavaScript on and off.

## Formatting

Run `npx prettier --write .` before committing.
