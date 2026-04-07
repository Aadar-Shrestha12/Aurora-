# Aurora Ice Cream API

## Overview
REST API for the Aurora Ice Cream prototype built with Node.js, Express and SQLite.

## Setup

```bash
npm install
npm start       # Start the API server on http://localhost:3000
npm run docs    # Generate APIDOC documentation into ../APIDOC
```

## Endpoints

### Ice Creams
| Method | Endpoint              | Description             |
|--------|-----------------------|-------------------------|
| GET    | /api/icecreams        | Get all ice creams      |
| GET    | /api/icecreams/:id    | Get ice cream by ID     |
| POST   | /api/icecreams        | Create new ice cream    |
| PUT    | /api/icecreams/:id    | Update an ice cream     |
| DELETE | /api/icecreams/:id    | Delete an ice cream     |

### Contacts
| Method | Endpoint           | Description                |
|--------|--------------------|----------------------------|
| GET    | /api/contact       | Get all contact messages   |
| GET    | /api/contact/:id   | Get contact by ID          |
| POST   | /api/contact       | Submit a contact message   |
| PUT    | /api/contact/:id   | Update a contact message   |
| DELETE | /api/contact/:id   | Delete a contact message   |

## Database
SQLite database (database.sqlite) is pre-seeded with 20 ice cream records.
