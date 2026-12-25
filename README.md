# SkyRoster - Flight Crew Planning System

[![CI](https://github.com/eliftrnl/SkyRoster_System/actions/workflows/ci.yml/badge.svg)](https://github.com/eliftrnl/SkyRoster_System/actions/workflows/ci.yml)

[Türkçe](README.tr.md)

A web app that builds the pilot, cabin crew and passenger list of a flight, checks the planning rules and prepares the final manifest.

> Team project for the CMPE 331 course at Istanbul Bilgi University. The team repository: [basakbgunes/CMPE-331](https://github.com/basakbgunes/CMPE-331)

![Roster and rule checks](docs/images/roster.png)

![Seat assignment](docs/images/seats.png)

## Team

- Elif Nur Turanlı ([@eliftrnl](https://github.com/eliftrnl)): first version of the S1-S6 screens and the shared frontend logic
- [@basakbgunes](https://github.com/basakbgunes)
- Burak Kaya
- [@azracakir](https://github.com/azracakir)
- [@1nisaustun](https://github.com/1nisaustun)

## Features

- JWT sign-in and a protected API
- Flight search and roster generation for a flight
- Planning rules: number of pilots, number of cabin crew, distance and duration limits, seat capacity
- Seat assignment (infants do not count towards capacity)
- Saving approved rosters to MySQL or as a JSON document
- Printable manifest

## Built with

| Layer | Technology |
|---|---|
| Frontend | HTML, JavaScript, SCSS (no framework) |
| Backend | Node.js, Express 5, JWT |
| Database | MySQL 8 |
| Tests | Jest, Supertest |
| Running | Docker Compose, GitHub Actions |

## Getting started

```bash
git clone https://github.com/eliftrnl/SkyRoster_System.git
cd SkyRoster_System
docker compose up --build
```

- App: http://localhost:5501
- API: http://localhost:3000/health
- Demo sign-in: `admin` / `admin123`

To run it without Docker, see [SETUP_GUIDE.md](SETUP_GUIDE.md) (Turkish).

## Tests

```bash
cd backend
npm install
npm test
```

The tests run the real Express app with a fake database connection. They cover sign-in, token checks, flight operations and roster rules. GitHub Actions also starts the whole system with Docker and generates a roster.

## Limitations

- Users are in `mockUsers.json` with plain-text passwords, for demo purposes only.
- Roles are carried in the token, but the API does not check permissions by role yet.

## License

[MIT](LICENSE)
