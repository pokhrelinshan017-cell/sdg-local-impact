# KHOJ – Education Consultancy Finder

## About the Project

KHOJ is a single-page website developed for the Web Technology Assignment 1 under **SDG 4 – Quality Education**.

The website helps students find and compare educational consultancies in Kathmandu.

## Problem and Purpose

Students often need to visit multiple consultancies to compare available services, study destinations, application charges and opening hours.

KHOJ brings this information together in one place to help students make informed decisions.

## Study Area and Data

The project covers 15 educational consultancies across four areas of Kathmandu:

- Putalisadak
- New Baneshwor
- Dillibazar
- Baghbazar

The records were collected through office visits and enquiries. Data is stored in `data.json`, with collection details documented in `sources.md`.

## Website Features

- Search consultancies by name, address and study destination
- Filter consultancies by area
- Sort by application charge in ascending or descending order
- View matching consultancy count and average application charge
- Save favourite consultancies using localStorage
- Add new consultancy records through a validated form
- Responsive layout for mobile and desktop
- Keyboard-accessible navigation and consultancy cards

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid and Media Queries)
- JavaScript (ES6+)
- JSON
- Git and GitHub
- GitHub Pages

No external CSS or JavaScript frameworks were used.

## How to Run

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension.
4. Use the website to search, compare and save consultancies.

A local server is required to load `data.json` using `fetch()`.

## Project Files

| File | Purpose |
|---|---|
| `index.html` | Website structure |
| `style.css` | Design and responsive layout |
| `script.js` | Website functionality |
| `data.json` | Consultancy records |
| `sources.md` | Data collection sources |
| `NETWORK.md` | HTTP and network analysis |
| `AI_LOG.md` | AI assistance documentation |
| `lighthouse.png` | Accessibility audit screenshot |

## Data Limitations

Consultancy charges, services and opening hours may change. Students should confirm current information directly with the respective consultancy.

New records submitted through the form are stored in the user's browser using localStorage and do not automatically update the original JSON dataset.

## Live Website

## Live Website

KHOJ is published using GitHub Pages.

**Live Website:** https://pokhrelinshan017-cell.github.io/sdg-local-impact/

**GitHub Repository:** https://github.com/pokhrelinshan017-cell/sdg-local-impact

## Author

Developed as an individual academic project for Web Technology, Phoenix College of Management.
