# MealX 🥘🤝

> **Saving Food, Feeding Lives — Instantly.**

MealX is a hyper-local, pilot-ready food rescue platform designed to bridge the logistics gap between surplus food donors (restaurants, events) and receivers (NGOs, shelters). It prioritizes speed, safety, and verifiable impact.

![Status](https://img.shields.io/badge/Status-Pilot_MVP-green) ![Stack](https://img.shields.io/badge/Tech-React_Typescript-blue) ![AI](https://img.shields.io/badge/AI-Gemini_Flash_2.5-purple)

## 🚀 Core Features

### 1. 🛡️ AI-Powered Food Safety
We leverage **Google Gemini Flash 2.5** to perform real-time risk assessments on every donation.
*   **Context Aware:** Analyzes cooked time, current temperature, and storage method.
*   **Instant Feedback:** Provides a "Safe", "Warning", or "Unsafe" verdict before the listing goes live.
*   **Liability Protection:** Ensures donors self-certify compliance with safety standards.

### 2. 🗺️ Live Logistics Map (Mumbai Context)
A real-time logistics engine designed for urban density.
*   **Smart Routing:** Calculates precise distances and ETAs using Leaflet & OSRM logic.
*   **Cost Engine:** Automatically estimates delivery fees in **INR (₹)** based on distance and traffic factors.
*   **Live Simulation:** Visual tracking of the rescue vehicle for transparency.

### 3. 🔐 Secure Chain of Custody
Ensures trust and accountability in the food supply chain.
*   **OTP Verification:** Double-blind 4-digit code exchange required to complete a handover.
*   **Condition Logging:** Receivers must log the temperature/condition (Hot/Cold/Acceptable) upon receipt.
*   **Audit Trail:** Full history of custody transfers available in the Admin Dashboard.

### 4. 📊 Real-Time Impact
*   **Metrics:** Tracks Meals Saved, People Fed, and verified Partner Organizations.
*   **Role-Based Views:** distinct dashboards for Donors, Receivers, and System Admins.

---

## 🛠️ Technical Architecture

*   **Frontend:** React 19 (ES Modules)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS (Mobile-first, Glassmorphism UI)
*   **Maps:** Leaflet.js + OpenStreetMap / Satellite Imagery
*   **AI Engine:** Google GenAI SDK (`@google/genai`)
*   **Icons:** Lucide React
*   **State Management:** React Context API (In-memory mock data for Pilot speed)

---

## 🧪 Pilot Mode Information

The application is currently configured for **Pilot Phase v1.0**:

1.  **Mock Data:** Pre-seeded with verified entities in **Mumbai, India** (e.g., *Spice Box Bistro*, *Juhu Community Shelter*).
2.  **Simulation Toggles:**
    *   **Admin Dashboard:** Toggle "Pilot Mode" to bypass strict KYC delays for demo purposes.
    *   **Map Simulation:** Clicking a donation on the map triggers a simulated vehicle route with live ETA updates.
3.  **Data Persistence:** Data is held in application state. Reloading the page resets the session to the initial pilot state.

## 📦 Setup & Usage

1.  **Environment Setup:**
    Ensure you have a valid Google Gemini API Key in your environment variables:
    `process.env.API_KEY`

2.  **Run Application:**
    ```bash
    npm install
    npm start
    ```

3.  **Test Credentials (Pilot):**
    *   **Donor:** Select "Donor" -> Auto-logs in as *Spice Box Bistro*.
    *   **Receiver:** Select "Receiver" -> Auto-logs in as *Juhu Community Shelter*.
    *   **Admin:** Click "Admin Access" on the login screen.

## 📄 License

**MealX Pilot Software**. Proprietary & Confidential.
Designed for rapid deployment in urban food rescue scenarios.