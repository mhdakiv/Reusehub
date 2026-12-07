# Reusehub
ReuseHub is a peer-to-peer campus marketplace built to help university students buy, sell, exchange, or donate textbooks, electronics, and hostel essentials—promoting sustainable consumption (UN SDG 12).

# ♻️ ReuseHub — Campus Marketplace

**Reuse. Resell. Rehome.**  
ReuseHub is a peer-to-peer campus marketplace built by **Team ReGenX** to connect university students for buying, selling, exchanging, and donating pre-loved campus items—aligned with **UN Sustainable Development Goal 12 (Responsible Consumption and Production)**.

---

## 🌟 Key Features

- **Campus-Verified Authentication:** Student sign-up and login with email OTP verification via **EmailJS** and salted PBKDF2 password hashing.
- **Multi-Mode Listings:** Supports **For Sale (₹)**, **Free / Donation**, and **Item Exchange** across 9 campus categories (*Books & Notes, Stationery, Electronics, Hostel Essentials, Cycles & Transport*, etc.).
- **Smart Search & Filters:** Real-time search bar paired with filters for listing type, price range (₹), item condition (*Like New, Good, Fair*), and hostel/tower location.
- **Seamless Handover & Checkout:** Integrated cart, UPI checkout support, and instant **Call / WhatsApp** handover coordination between buyer and seller.
- **Responsive Dark & Light UI:** Clean, accessible interface designed for both desktop and mobile browsers.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3 (Custom Properties & Responsive Grid), Vanilla JavaScript (ES6+)
- **Authentication & Email OTP:** EmailJS SDK + Web Crypto API (`PBKDF2` SHA-256)
- **Data Storage:** Client-side reactive database (`LocalDB` with real-time snapshot listeners)

---

## 📂 Project Structure

```text
ReuseHub/
├── index.html      # Main application structure & modals
├── style.css       # Theme variables, dark/light styling & responsive layout
├── app.js          # Core marketplace logic, auth, cart, search & checkout
├── db.js           # Client-side reactive document/collection database
├── config.js       # EmailJS service & template configuration
└── images/         # Campus hero banners and category assets
```

---

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd reusehub
   ```
2. **Configure EmailJS (Optional for OTP):**
   Open `config.js` and add your `SERVICE_ID`, `TEMPLATE_ID`, and `PUBLIC_KEY`.
3. **Run locally:**
   Open `index.html` using VS Code **Live Server** (or any static HTTP server) at `http://127.0.0.1:5500`.

---

## 🌍 Impact (UN SDG 12)

Every semester, usable textbooks, lab gear, cycles, and hostel appliances go unused or get discarded. ReuseHub keeps valuable resources circulating within the campus community—saving students money while reducing waste.

---

**Built by Team ReGenX**
