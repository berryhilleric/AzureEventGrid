# Event Grid WebSocket Consumer

A TypeScript Node.js server that receives Azure Event Grid events via webhook and broadcasts them to connected web clients via WebSocket in real-time.

## Features

- ✅ TypeScript Node.js server with Express
- ✅ WebSocket server for real-time event broadcasting
- ✅ Event Grid webhook endpoint with subscription validation
- ✅ Beautiful HTML client with live event display
- ✅ Automatic reconnection handling
- ✅ Health check endpoint

## Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment (optional):**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` to change the port if needed (default: 3000)

3. **Start the server:**

   ```bash
   npm start
   ```

4. **Open the web client:**
   Navigate to `http://localhost:3000` in your browser

## Connecting to Azure Event Grid

To receive events from Azure Event Grid, you need to:

1. **Expose your local server** (for testing, use ngrok or similar):

   ```bash
   ngrok http 3000
   ```

2. **Create an Event Grid subscription** pointing to your webhook:
   - Endpoint: `https://your-ngrok-url.ngrok.io/api/eventgrid`
   - Endpoint Type: Web Hook

3. **Send events** from the producer script

The webhook will automatically handle Azure Event Grid subscription validation.

## Endpoints

- `GET /` - HTML client interface
- `GET /api/health` - Health check endpoint
- `POST /api/eventgrid` - Event Grid webhook endpoint
- `WS ws://localhost:3000` - WebSocket connection

## How It Works

1. Producer sends events to Azure Event Grid
2. Event Grid forwards events to the webhook endpoint (`/api/eventgrid`)
3. Server receives events and broadcasts them to all connected WebSocket clients
4. HTML client displays events in real-time

## Development

Build TypeScript:

```bash
npm run build
```

Run compiled JavaScript:

```bash
npm run dev
```
