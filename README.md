# Cold Chain Guardian

Cold Chain Guardian is a full-stack dashboard application designed to monitor assets, manage tickets, and log energy readings. This simple app includes APIs and a UI for operations management.

## Features

- **REST API** with endpoints for managing assets, tickets, energy logs, and dashboard summaries.
- **HTML/CSS/JS Frontend** served statically from the `public/` directory.
- **Data Persistence** using a `db.json` file.

## API Endpoints

### Assets
- `GET /api/assets` - Fetch asset list.
- `POST /api/assets` - Add a new asset.

### Tickets
- `GET /api/tickets` - Fetch ticket list.
- `POST /api/tickets` - Create a new ticket.
- `POST /api/tickets/:id/close` - Close ticket by ID.

### Energy Logs
- `GET /api/energy-logs` - Fetch energy logs.
- `POST /api/energy-logs` - Add a new energy log.

### Dashboard
- `GET /api/dashboard-summary` - View aggregated summary details.

## Installation

1. Clone the repository from GitHub:
   ```sh
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```sh
   cd cold-chain-guardian
   ```
3. Install dependencies:
   ```sh
   npm install
   ```
4. Start the app:
   ```sh
   node index.js
   ```
5. Access the dashboard in your browser at `http://localhost:3000`.

## License

This project is licensed under the MIT License.