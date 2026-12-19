# Capital Ride — Fleet Management Project Case Study

Capital Ride is a desktop fleet-management project by TechValorPK. The project is organised around the operational needs of a vehicle rental business, connecting fleet records, customers, rentals, finance, maintenance, and management reporting.

**Project showcase:** https://github.com/xai-bjr/Fleet-Manger

## Important repository distinction

This repository publishes the **portfolio and project case-study website**. It does not currently contain the desktop application's Python source code, its database implementation, automated test suite, setup requirements, or a verified installer.

The website records the project's business domains, workflow design, and intended architecture. Those descriptions explain the project direction; the presentation page alone does not allow an independent code review or prove the state of a runnable release.

## Project scope documented on the page

The project case study describes six connected business areas:

1. **Fleet and inventory** — vehicle records, status, pricing, mileage, fuel, location, insurance, and registration.
2. **Customers and drivers** — customer profiles, driver eligibility, licence checks, notes, and rental history.
3. **Bookings and rentals** — booking schedules, availability checks, pricing, rental checkout, and returns.
4. **Finance and deposits** — charges, deposits, refunds, expenses, and revenue summaries.
5. **Maintenance and incidents** — service reminders, work orders, parts, labour, downtime, and condition checks.
6. **Executive reporting** — management summaries, exports, audit-oriented views, and PDF report design.

These are the scope areas documented by the project presentation. Verify each feature against application source and tests before relying on it operationally.

## Preview the showcase locally

```powershell
git clone https://github.com/xai-bjr/Fleet-Manger.git
cd Fleet-Manger
python -m http.server 8000
```

Open http://localhost:8000 in a browser.

The page uses HTML, CSS, JavaScript modules, and Three.js from a CDN. An internet connection is needed for CDN-hosted assets.

## Publishing the application

Before presenting Capital Ride as a downloadable or independently verifiable software release, publish the actual application source and include:

- Installation and dependency instructions
- Database schema and migration/setup steps
- Automated tests and test results
- Screenshots or a recorded demonstration
- Sample data only (never real customer or financial data)
- Release notes and verified build artifacts

## Contact

- Email: bjr.xai@gmail.com
- GitHub: https://github.com/xai-bjr
