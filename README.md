# DoS Slayer: Banking Application Denial-of-Service Simulation

## 🚀 How to Run the Project

This project consists of three separate components. You will need **three separate terminals** to run the full simulation.

### 1. Start the Backend API (Terminal 1)
The backend is a Node.js/Express server that serves our mock banking data and contains the vulnerable traffic-delay middleware.
```bash
cd backend
npm install
node server.js
```
*(Runs on `http://localhost:5000`)*

### 2. Start the Frontend Dashboard (Terminal 2)
The frontend is a modern React web application built with Vite and Tailwind CSS v4, containing an authentic "SecureBank" user interface.
```bash
cd frontend
npm install
npm run dev
```
*(Runs on `http://localhost:5173`. You can log in with username `user123` and password `password`.)*

### 3. Launch the DoS Attack (Terminal 3)
The attack module is a multi-threaded Python script that floods the backend with thousands of HTTP GET requests, simulating a severe Layer 7 Application DoS attack.
```bash
cd attack
pip install requests
python dos_attack.py --target http://localhost:5000/api/account --threads 200 --duration 60
```
*(This commands launches 200 concurrent threads bombarding the server for 60 seconds.)*

---

## 👀 Observing the Attack

1. Open the UI at `http://localhost:5173/dashboard` and log in.
2. Ensure you can navigate between "Transactions" and "Send Money" instantly.
3. Run the python attack command in Terminal 3.
4. **Switch back to the browser** and try to click the navigation links.
5. The UI will completely freeze, hanging on loading spinners, because the Node.js backend's event loop and connection handlers have been totally exhausted by the python script.

## 🛡️ Security Context
This demonstrates an **Application Layer DoS** which forces the server to allocate CPU cycles and memory to handle thousands of valid HTTP connections. In a real-world enterprise environment, these attacks are mitigated using **Web Application Firewalls (WAFs)** and **IP Rate-Limiting** to drop excessive traffic before it hits the internal Node.js/Database architecture.

*Disclaimer: This repository is exclusively for educational use and demonstration purposes on local, owned infrastructure.*
