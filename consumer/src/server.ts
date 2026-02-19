import express, { Request, Response } from "express";
import { WebSocketServer, WebSocket } from "ws";
import * as http from "http";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static("public"));
app.use(express.json());

// Create HTTP server
const server = http.createServer(app);

// Create WebSocket server
const wss = new WebSocketServer({ server });

// Store connected clients
const clients = new Set<WebSocket>();

wss.on("connection", (ws: WebSocket) => {
  console.log("✓ New WebSocket client connected");
  clients.add(ws);

  ws.on("close", () => {
    console.log("✗ WebSocket client disconnected");
    clients.delete(ws);
  });

  ws.on("error", (error) => {
    console.error("WebSocket error:", error);
    clients.delete(ws);
  });

  // Send welcome message
  ws.send(
    JSON.stringify({
      type: "connection",
      message: "Connected to Event Grid WebSocket server",
      timestamp: new Date().toISOString(),
    }),
  );
});

// Broadcast to all connected clients
function broadcastToClients(data: any) {
  const message = JSON.stringify(data);
  let successCount = 0;

  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
      successCount++;
    }
  });

  console.log(`Broadcasted to ${successCount} client(s)`);
}

// Event Grid webhook endpoint
app.post("/api/eventgrid", (req: Request, res: Response) => {
  console.log("Received Event Grid webhook");

  const events = req.body;
  //console.log(req);
  // Handle Event Grid subscription validation
  if (
    events &&
    events[0]?.eventType === "Microsoft.EventGrid.SubscriptionValidationEvent"
  ) {
    const validationCode = events[0].data.validationCode;
    console.log("Event Grid subscription validation request received");

    return res.json({
      validationResponse: validationCode,
    });
  }

  // Process incoming events
  if (Array.isArray(events)) {
    events.forEach((event, index) => {
      console.log(`  Event ${index + 1}:`);
      console.log(`  Type: ${event.eventType}`);
      console.log(`  Subject: ${event.subject}`);
      console.log(`  ID: ${event.id}`);
      console.log(`  Data:`, JSON.stringify(event.data, null, 2));

      // Broadcast to WebSocket clients
      broadcastToClients({
        type: "eventgrid",
        event: event,
        receivedAt: new Date().toISOString(),
      });
    });

    res.status(200).send("OK");
  } else {
    console.error("Invalid event format received");
    res.status(400).send("Invalid event format");
  }
});

// Health check endpoint
app.get("/api/health", (req: Request, res: Response) => {
  res.json({
    status: "healthy",
    connectedClients: clients.size,
    timestamp: new Date().toISOString(),
  });
});

// Start server
server.listen(PORT, () => {
  console.log("   Event Grid WebSocket Server Started");
  console.log(`   WebSocket: ws://localhost:${PORT}`);
  console.log(`   Webhook endpoint: http://localhost:${PORT}/api/eventgrid`);
  console.log(`   Health check: http://localhost:${PORT}/api/health`);
  console.log(
    "\n   Open http://localhost:${PORT} in your browser to see events\n",
  );
});
