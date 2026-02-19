# Azure Event Grid TypeScript Sender

A simple TypeScript script to send messages to your Azure Event Grid topic.

## Setup

### 1. Get Your Event Grid Topic Credentials

In the Azure Portal:

1. Go to your Event Grid topic `topic-orders` in resource group `RG2`
2. Click on **Access keys** in the left sidebar
3. Copy the **Topic endpoint** and **Key1** (or Key2)

### 2. Set Environment Variables

Replace `YOUR_ENDPOINT` and `YOUR_KEY` with your actual values:

```powershell
$env:EVENT_GRID_ENDPOINT = "https://topic-orders.YOUR_REGION.eventgrid.azure.net/api/events"
$env:EVENT_GRID_KEY = "YOUR_KEY_HERE"
```

Or create a `.env` file (optional):

```
EVENT_GRID_ENDPOINT=https://topic-orders.YOUR_REGION.eventgrid.azure.net/api/events
EVENT_GRID_KEY=YOUR_KEY_HERE
```

## Usage

### Build the TypeScript

```powershell
npm run build
```

### Send an Event

```powershell
npm run send
```

Or run directly:

```powershell
node dist/index.js
```

## What the Script Does

The script sends a sample event with the following structure:

- **eventType**: "OrderCreated"
- **subject**: "orders/12345"
- **data**: Contains orderId, customer, amount, and a message

You can modify `src/index.ts` to customize the event data.

## Troubleshooting

- **"EVENT_GRID_KEY environment variable is required"**: Make sure you set the `EVENT_GRID_KEY` env var
- **Authentication error**: Verify your key is correct and hasn't expired
- **Connection error**: Check that the endpoint URL is correct and matches your topic region
