# Wireshark Analysis: Observing the DoS Attack

This guide explains how to use Wireshark to capture and analyze the network traffic generated during the DoS simulation. Since the attack happens entirely on your local machine (localhost), you need to capture loopback traffic.

## Step 1: Preparing Wireshark

1. Open **Wireshark** on your machine.
2. Under the "Capture" section on the welcome screen, double-click on the **Adapter for loopback traffic capture** (or "Npcap Loopback Adapter", depending on your Windows installation).
   - *Note: If you don't see a loopback adapter, you might need to reinstall Npcap (which comes with Wireshark) and ensure the "Support loopback traffic" option is checked during installation.*
3. Wireshark is now capturing all internal traffic on your machine.

## Step 2: Filtering the Traffic

Since your computer generates a lot of background loopback traffic, we need to filter it down to just our banking server (Port `5000`).

1. Locate the **Apply a display filter...** bar at the top of the Wireshark window.
2. Type the following filter and press Enter:
   ```text
   tcp.port == 5000
   ```
3. Now, you will only see traffic going to or coming from the Express.js backend.

## Step 3: Launching the Attack

1. Start the backend Node.js server (`node server.js`).
2. Start the frontend React server (`npm run dev`).
3. Open the banking dashboard in your browser. You will see a few normal HTTP `GET` requests pop up in Wireshark as the dashboard loads data.
4. Now, run the attack script:
   ```bash
   python dos_attack.py --target http://localhost:5000/api/account --threads 200 --duration 30
   ```

## Step 4: Analyzing the Results

Once the attack begins, switch back to Wireshark. You will see a massive flood of packets. Here is what to look for to confirm the DoS attack:

### 1. The HTTP Flood (Application Layer DoS)
You will see thousands of rows labeled `HTTP` with the Info section reading `GET /api/account HTTP/1.1`. This is the Python script overwhelming the server with legitimate-looking application requests (Layer 7 DoS).

### 2. Connection Spikes (TCP Handshakes)
Look at the `TCP` rows. You will see a massive number of `[SYN]` packets. This is the attacker constantly asking the Node.js server to open new connections.

### 3. Server Struggles (`[RST, ACK]` or `[FIN, ACK]`)
As the attack sustains and the `reqPerSec` exceeds the server's handling capacity (triggering our 15-30 second artificial delay), the Node.js engine's queue fills up. 
- You may start seeing TCP `[RST]` (Reset) packets. This indicates that the server's TCP stack is forcefully closing incoming connections because it simply has no more resources to accept them.
- If you cancel the attack script early, you will see a wave of `[FIN]` packets as the client tears down all the stalled connections.

### 4. Zero Legitimate Traffic
Try clicking "Send Money" or refreshing the React frontend while the attack rages. Try finding that specific request in Wireshark amidst the flood. Notice how long it takes for a response (if it gets one at all). The attacker has successfully drowned out legitimate users, fulfilling the definition of a Denial of Service.
