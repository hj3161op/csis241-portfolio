# MSUM Realty website

## Audience and task
Our site helps people browsing for a home compare example listings and estimate a monthly mortgage payment. The listings are examples for a class project, not homes offered for sale.

## Target mastery
Advanced (complete the testing and team information below before submitting).

## Pages
- **Home:** Introduces the site and explains how to browse, choose a house, and estimate a payment.
- **Available Homes:** Shows six listings and lets visitors filter by price and bedrooms.
- **Mortgage Calculator:** Fills in the selected home's name and price, then estimates monthly principal and interest based on the visitor's inputs. Taxes and insurance are not included.

## JavaScript interactions
1. **Mortgage calculator — URL query parameters and form submission.** Each house link includes its name and price in the URL. `URLSearchParams` reads them on the calculator page and fills in the two fields. The `calculatePayment` function runs when the form is submitted. It uses `if` statements to check the down payment and handle a zero interest rate, then updates the payment text. This lets visitors estimate the cost of the home they picked.
2. **House filter — live filtering with data attributes.** Each listing has `data-price` and `data-beds` in its HTML. When either dropdown changes, `filterHomes` checks each card's values against the selected limits and uses the `hidden` property to show or hide it. The page also displays the number of matching homes. This helps visitors narrow the list without opening each listing.

## Team members and work
- **Jacob:** [Add the specific code, testing, and explanation work Jacob completed.]
- **Second member — name:** [Add their name and the specific code, testing, and explanation work they completed.]
- **Private GitHub repository:** [Add the repository URL and grant the instructor access. Both members must pull, edit, test, commit, push, and explain their own work.]

## Testing
The JavaScript was checked for syntax. The calculator's name and price autofill and zero-interest calculation were checked with two sample listings in a script. Complete and record the following real tests before turning in:
- **375px:** [Record what you tested on each page and the result.]
- **1200px:** [Record what you tested on each page and the result.]
- **Keyboard:** [Use Tab on every page; record navigation, controls, focus visibility, and any fixes.]
- **Outsider 1:** [Record the task, what the person did without hints, whether they finished, and what you learned.]
- **Outsider 2:** [Record the task, what the person did without hints, whether they finished, and what you learned.]

## Nielsen's usability heuristics
These are design observations, not substitutes for the required outsider tests.
1. **Visibility of system status:** The filter reports the number of matching homes, and the calculator displays the payment or a down-payment error. Improvement: check with visitors that both messages are easy to notice.
2. **Match between system and the real world:** The site uses familiar labels such as home price, bedrooms, and down payment. Improvement: visitors may benefit from an explanation of interest rates and loan terms.
3. **User control and freedom:** Visitors can change either filter, choose another listing, or edit the home price. Improvement: a single reset button could make returning to the full list faster.
4. **Consistency and standards:** Pages share navigation and listing cards use a consistent format. Improvement: continue checking that new pages follow the same navigation and naming.
5. **Error prevention:** Required fields and minimum values restrict invalid calculator inputs, and the calculator checks that the down payment does not exceed the price. Improvement: test unusual values with real users.
6. **Recognition rather than recall:** Selecting a listing carries its name and price to the calculator, so visitors do not need to remember them. Improvement: show more of the selected home's details on the calculator page.
7. **Help and documentation:** The home page explains the steps and the calculator notes which costs are excluded. Improvement: add a short example explaining the fields.

## AI use
OpenAI ChatGPT helped write the mortgage JavaScript, the filter, the new headed sections, home page content and style, and this README. Both team members should review and be able to explain the code they submit. [Add any other AI use and identify what each member actually did.]

## Earlier project changelog
### [11/22/26]
- Git repository created
- home.html created
- houses.html created
- mortg.html created
- javascript.js created
- README.md created
- style.css created
- Navigation links between HTML pages created

### [11/29/26]
- Added a changelog to README.md
- Filled in the missing changelog entry for 11/22/26
- added a images subfolder and 6 images
- Created 6 property listing cards for houses.html
- Made clicking a card open mortg.html with URL query parameters for the selected house
- Updated style.css with a responsive grid layout that dynamically adjusts columns based on screen resolution
- Made each card keyboard-navigable via Tab with visible focus states
- Added header instructions so it is clear the cards are clickable
- Added a checklist for Nielsen's Heuristics
- Fixed a typo in the nav links where it was trying to go to morg.html instead of mortg.html


### [12/07/26]
- Added mortgage autofill and a payment estimate.
- Added a live home filter and additional headed sections.
- Updated the home page and project README.
