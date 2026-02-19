import { EventGridPublisherClient, AzureKeyCredential } from "@azure/eventgrid";
import dotenv from "dotenv";
dotenv.config();

// Configuration
const topicEndpoint = process.env.EVENT_GRID_ENDPOINT;
const topicKey = process.env.EVENT_GRID_KEY;

async function sendEventToEventGrid() {
  
  if (!topicEndpoint) {
    throw new Error("EVENT_GRID_ENDPOINT environment variable is required");
  }
  if (!topicKey) {
    throw new Error("EVENT_GRID_KEY environment variable is required");
  }

  // Create a client - using CloudEventSchema (the default)
  const client = new EventGridPublisherClient(
    topicEndpoint,
    "EventGrid" as any,
    new AzureKeyCredential(topicKey)
  );

  // Create an event
  const event = {
    eventType: "OrderCreated",
    subject: "orders/12345",
    time: new Date(),
    id: `${Date.now()}-${Math.random()}`,
    datacontenttype: "application/json",
    dataVersion: "1.0",
    data: {
      orderId: "12345",
      customer: "John Doe",
      amount: 99.99,
      message: "Hello from TypeScript Event Grid sender!"
    }
  };

  try {
    // Send the event
    await client.send([event]);
    console.log("✓ Event sent successfully to Event Grid topic!");
    console.log(`  Event ID: ${event.id}`);
    console.log(`  Event Type: ${event.eventType}`);
  } catch (error) {
    console.error("✗ Failed to send event:", error);
    throw error;
  }
}

// Run
sendEventToEventGrid().catch(console.error);
