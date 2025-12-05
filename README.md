# BookLending Backend API

Backend API for interacting with the BookLending smart contract on Arbitrum.

## Features

- Get leaderboard of top lenders
- Get leaderboard of top borrowers
- Get total books count
- Get total loans count
- Get combined statistics

## Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

Edit `.env` and set:
- `CONTRACT_ADDRESS`: Your deployed BookLending contract address
- `RPC_URL`: Your blockchain RPC endpoint
- `PORT`: API server port (default: 3000)

### 3. Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:3000` (or your configured PORT).

## API Endpoints

### Health Check
```
GET /health
```
Check if the API server is running.

**Response:**
```json
{
  "status": "ok",
  "message": "BookLending API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Service Status
```
GET /api/booklending/status
```
Check if the contract service is initialized.

**Response:**
```json
{
  "success": true,
  "status": "ready",
  "contractInitialized": true,
  "contractAddress": "0x..."
}
```

### Get Leaderboard (Top Lenders)
```
GET /api/booklending/leaderboard?limit=10
```

**Query Parameters:**
- `limit` (optional): Number of results to return (1-100, default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "rank": 1,
      "address": "0x...",
      "username": "Alice",
      "booksLent": "25"
    },
    {
      "rank": 2,
      "address": "0x...",
      "username": "Bob",
      "booksLent": "18"
    }
  ],
  "total": 10
}
```

### Get Top Borrowers
```
GET /api/booklending/leaderboard/borrowers?limit=10
```

**Query Parameters:**
- `limit` (optional): Number of results to return (1-100, default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "rank": 1,
      "address": "0x...",
      "username": "Charlie",
      "booksBorrowed": "30"
    },
    {
      "rank": 2,
      "address": "0x...",
      "username": "Diana",
      "booksBorrowed": "22"
    }
  ],
  "total": 10
}
```

### Get Total Books
```
GET /api/booklending/total-books
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalBooks": "150"
  }
}
```

### Get Total Loans
```
GET /api/booklending/total-loans
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalLoans": "423"
  }
}
```

### Get Statistics (Combined)
```
GET /api/booklending/statistics
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalBooks": "150",
    "totalLoans": "423"
  }
}
```

## Error Responses

All endpoints return errors in the following format:

```json
{
  "success": false,
  "error": "Error description",
  "message": "Detailed error message"
}
```

## Example Usage

### Using cURL

```bash
# Get leaderboard
curl http://localhost:3000/api/booklending/leaderboard?limit=5

# Get total books
curl http://localhost:3000/api/booklending/total-books

# Get statistics
curl http://localhost:3000/api/booklending/statistics
```

### Using JavaScript (fetch)

```javascript
// Get leaderboard
const response = await fetch('http://localhost:3000/api/booklending/leaderboard?limit=10');
const data = await response.json();
console.log(data);

// Get total books
const booksResponse = await fetch('http://localhost:3000/api/booklending/total-books');
const booksData = await booksResponse.json();
console.log(booksData.data.totalBooks);
```

### Using Axios

```javascript
const axios = require('axios');

// Get leaderboard
const leaderboard = await axios.get('http://localhost:3000/api/booklending/leaderboard', {
  params: { limit: 10 }
});
console.log(leaderboard.data);

// Get statistics
const stats = await axios.get('http://localhost:3000/api/booklending/statistics');
console.log(stats.data);
```

## Project Structure

```
backend/
├── server.js                    # Express server setup
├── routes/
│   └── bookLending.js          # API routes
├── services/
│   └── contractService.js      # Web3 contract interaction
├── package.json                # Dependencies
├── .env.example                # Environment variables template
├── .env                        # Your environment variables (create this)
└── README.md                   # This file
```

## Requirements

- Node.js >= 14.0.0
- npm or yarn
- Deployed BookLending smart contract
- RPC endpoint (local or remote)

## Deployment

For production deployment, consider:

1. Use a process manager like PM2
2. Set up environment variables securely
3. Use HTTPS
4. Implement rate limiting
5. Add authentication if needed
6. Monitor logs and errors

## Support

For issues or questions, please refer to the main project documentation.
