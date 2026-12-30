# Test plan

Test on both PC and mobile, with JavaScript on and off. The checks marked **Site** apply to this website only.

| When                                | What to run                                                               |
| ----------------------------------- | ------------------------------------------------------------------------- |
| Small text edit                     | Read the changed part on a PC and a phone, and click any link you touched |
| New section, page, or layout change | Parts A, B, C, F, and G at the quick sizes, then B1 at every size         |
| Before a launch or a big push       | Everything, on every device in the "Before a launch" column               |
| Every few months                    | A3 and Part E, since outside links break and facts go stale               |

## Devices and browsers

| Device                     | Browser | Every change | Before a launch |
| -------------------------- | ------- | ------------ | --------------- |
| Windows PC                 | Chrome  | Yes          | Yes             |
| Windows PC                 | Edge    |              | Yes             |
| Windows PC                 | Firefox |              | Yes             |
| Mac, if you can borrow one | Safari  |              | Yes             |
| Phone, simulated in Chrome | Chrome  | Yes          | Yes             |
| iPhone, real               | Safari  |              | Yes             |
| Android phone, real        | Chrome  |              | Yes             |

A simulated phone checks layout and taps, but it still runs Chrome's engine. It can't show problems that only happen in Safari, so check on a real iPhone before a launch.

## Screen sizes

Sizes are in CSS pixels, which is what the browser's device toolbar shows. Quick sizes are in bold.

| Width     | Stands for                               |
| --------- | ---------------------------------------- |
| 320       | Smallest phones, and a PC zoomed to 400% |
| 360       | Many Android phones                      |
| **390**   | Most iPhones                             |
| 430       | Large phones                             |
| 844 x 390 | A phone on its side                      |
| **768**   | Tablet upright                           |
| 1024      | Tablet on its side, or a small window    |
| 1366      | Small laptop                             |
| **1440**  | Typical laptop                           |
| 1920      | Desktop monitor                          |
| 2560      | Large monitor                            |

The layout changes at several widths between 640 and 1060, so drag the window slowly through that range too.

## A. Clicks and links

| #   | Check                         | How                                                                              | Passes when                                                                                 |
| --- | ----------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| A1  | Every button                  | Click each one twice                                                             | It does what its label says, and the second click undoes it if it opens something           |
| A2  | Links between your own pages  | Click each one                                                                   | The right page opens at the right section, with the heading not hidden behind the top bar   |
| A3  | Outside links                 | Open each one                                                                    | The page loads and is about what the link says, with no 404s                                |
| A4  | Photos that enlarge           | Open each, then close with the Close button, the Escape key, and a click outside | The right photo opens, and all three ways close it                                          |
| A5  | Copy buttons                  | Click, then paste somewhere                                                      | The full text pastes, and the button confirms the copy                                      |
| A6  | Filters                       | Try each filter, two together, a pair with no matches, then clear                | The count matches the rows, no matches shows a message, and clearing brings everything back |
| A7  | Contact links                 | Click each one                                                                   | It reaches the right profile or address                                                     |
| A8  | Back button                   | Click into a page, then go back                                                  | You return to where you were                                                                |
| A9  | Back button with a photo open | Open a photo on a phone, then go back                                            | The photo closes and you stay on the page                                                   |
| A10 | Random use                    | Click, scroll, type, and resize at random for a few minutes                      | Nothing gets stuck, half open, or blank, and the browser console shows no errors            |

## B. Screens and layout

| #   | Check             | How                                                     | Passes when                                      |
| --- | ----------------- | ------------------------------------------------------- | ------------------------------------------------ |
| B1  | Screen sizes      | Look at every page at each size above                   | No sideways scrolling, overlaps, or cut-off text |
| B2  | Between sizes     | Drag the browser window slowly from wide to narrow      | No width in between looks cramped or broken      |
| B3  | Phone on its side | Rotate the phone                                        | The top bar doesn't cover the content            |
| B4  | Zoom              | Zoom the browser to 200% and 400%                       | Everything can still be read and clicked         |
| B5  | Large text        | Turn up the phone's text size                           | Text wraps instead of spilling out               |
| B6  | PC and mobile     | Open every page on the devices and browsers above       | It looks and works the same                      |
| B7  | Expanded sections | Open everything on one page at once                     | The layout holds and the text stays readable     |
| B8  | Printing          | Print preview the resume and any page people might save | Pages break cleanly and nothing is hidden        |

## C. Accessibility

| #   | Check              | How                                                                     | Passes when                                                                        |
| --- | ------------------ | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| C1  | Automatic scan     | Run the axe DevTools browser extension on each page, with sections open | No violations                                                                      |
| C2  | Keyboard only      | Put the mouse away and use Tab, Enter, and Escape                       | You can reach and use everything in a sensible order, and always see where you are |
| C3  | Image descriptions | Check the alt text on each image                                        | It says what the image shows, and decorative images are left blank                 |
| C4  | Headings           | List the headings on each page                                          | One main heading, and no skipped levels                                            |
| C5  | Color contrast     | Read from the axe scan                                                  | Text stands out from its background, including text over photos                    |
| C6  | Tap targets        | Tap everything with your thumb                                          | Buttons are about 44 pixels tall, and you don't hit the wrong one                  |
| C7  | Reduced motion     | Turn on Reduce Motion in the device settings                            | Animations stop and all content still appears                                      |

## D. Speed

Test on a slow connection and a slow phone, because a fast laptop hides problems. Chrome's developer tools can imitate both, and Lighthouse in the same tools scores the page.

| #   | Check                                                     | Passes when                                                                                    |
| --- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| D1  | Main content appears (Largest Contentful Paint)           | 2.5 seconds or less on slow 4G                                                                 |
| D2  | Page doesn't jump while loading (Cumulative Layout Shift) | 0.1 or less                                                                                    |
| D3  | Taps respond (Interaction to Next Paint)                  | 200 milliseconds or less                                                                       |
| D4  | Scrolling                                                 | Feels smooth on a mid-range phone                                                              |
| D5  | Image sizes                                               | No image is much larger than the space it fills, and images further down load only when needed |
| D6  | Lighthouse scores                                         | 90 or higher for performance, accessibility, and SEO                                           |

## E. Content and sharing

| #   | Check              | Passes when                                                                              |
| --- | ------------------ | ---------------------------------------------------------------------------------------- |
| E1  | Facts              | Titles, dates, employers, and numbers match the resume and LinkedIn                      |
| E2  | Consistency        | The same fact reads the same on every page                                               |
| E3  | Spelling and style | No typos, one style for headings and dates, and the Oxford comma throughout              |
| E4  | Privacy            | No phone number, private email, other people's details, or confidential work information |
| E5  | Permissions        | Each photo is okay to use, and photographers are credited                                |
| E6  | Tab and search     | Each page has its own title, icon, and description                                       |
| E7  | Shared link        | Pasting the link into a chat or LinkedIn shows the right title and picture               |
| E8  | Downloads          | Each file opens, is the latest version, and has a sensible name                          |

## F. JavaScript off

In Chrome or Edge, press F12, then Ctrl+Shift+P, run "Disable JavaScript", and reload with the tools still open. Run these on a PC size and a phone size.

| #   | Check                  | Passes when                                                                                                  |
| --- | ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| F1  | Site: Home             | All jobs show their bullet points, all talks show their descriptions, and both speaking topic lists are open |
| F2  | Site: All Talks        | The full table and both bios show, both topic lists are open, and the filters and copy buttons are hidden    |
| F3  | Site: All Volunteering | The full table shows, and the filters are hidden                                                             |
| F4  | Site: Resume           | It looks the same as with JavaScript on                                                                      |
| F5  | Links on every page    | Page links, section links, outside links, and the resume PDF all work                                        |
| F6  | Layout on every page   | No blank gaps, faded text, or "Show more" buttons                                                            |

## G. Look and feel

Look at every page yourself, and record the screen for the checks that move so you can play them back slowly.

| #   | Check                     | How                                                     | Passes when                                                                           |
| --- | ------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| G1  | Spacing and alignment     | Scroll each page at the quick sizes                     | Matching sections have the same space above and below, and left edges line up         |
| G2  | Text details              | Read the small text, such as dates and places           | No stray spaces, and no line starts with a comma                                      |
| G3  | Movement                  | Record a tap on everything that opens, closes, or jumps | Nothing flashes, snaps, or moves under your finger                                    |
| G4  | Slow connection           | Set the network to Slow 4G, then scroll and open photos | Photos fade in whole, and buttons don't move                                          |
| G5  | After a tap               | Tap each button on a phone                              | Nothing looks stuck, already selected, or highlighted                                 |
| G6  | Back to top on a phone    | Scroll down, then up a little                           | The arrow button shows only when you scroll up, and never covers text on the way down |
| G7  | One main button           | Look at each screen as you scroll                       | At most one solid orange button is in view, and it's the most useful one              |
| G8  | Same thing, same behavior | Compare parts that appear on more than one page         | They look and move the same way                                                       |
| G9  | Opening a photo           | Open and close a few on a PC and a phone                | The dark background and photo fade in and out together, with no flash                 |

## Site: what to check on each page

| Page             | Check these                                                                                                                                                                            |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home             | "Show more" on each job and talk, resume buttons, photos that enlarge, the two speaking topic cards, "Show more talks", "See all talks", "For event organizers", and the contact links |
| All Talks        | Year, type, and location filters, the length column, both top buttons, both copy bio buttons, the full-size headshot, and the topic cards, which collapse on phones only               |
| All Volunteering | Year, role, and type filters, organization links, and "Get in touch"                                                                                                                   |
| Resume           | The PDF, links, and print preview. It shouldn't show a phone number or email                                                                                                           |

## After it goes live

**Returning visitors:** before you push, open the live site in a normal tab. After the push, click the address bar and press Enter instead of refreshing. The page should look right, with no missing styles or oversized icons. If it doesn't, check that the `?v=` number was raised in all four HTML files.

Repeat A2, A3, B6, and E7 on <https://anranli.github.io/>. Links, icons, and preview pictures can work in a draft and break once the site moves.
