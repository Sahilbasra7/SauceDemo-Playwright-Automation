# Sauce Demo Automation Framework (Playwright + JavaScript)

## 📌 Project Overview
This project is an end-to-end UI automation framework built using **Playwright with JavaScript** for the **Sauce Demo Shopify website**.

The framework follows **Page Object Model (POM)** design principles and focuses on **stable, maintainable, and interview-ready automation**.

Website under test:
https://sauce-demo.myshopify.com/

---

Automation Scope:
- End-to-end UI automation on a demo Shopify store
- No real payments are submitted
- Fake data used for checkout validation only
- Focus on UI flows, not backend validation

---

## 🛠 Tech Stack
- Playwright
- JavaScript
- Node.js
- Page Object Model (POM)
- HTML Reports

---

## 📂 Project Structure
SauceDemo-Playwright-Automation/
│
├── pages/                 # Page Object classes
│   ├── HomePage.js
│   ├── ProductPage.js
│   ├── PaymentPage.js
│   ├── AboutUsPage.js
│   ├── CollectionsPage.js
│   ├── CartPage.js
│   ├── CheckoutPage.js
│
├── tests/                 # Test cases
│   ├── home/
│   │   └── home.spec.js
│   ├── checkout/
│   │   └── checkoutFlow.spec.js
│   ├── footer/
│   │   └── checkoutFlow.spec.js
│   ├── product-page/
│   │   └── productDetails.spec.js
│   ├── collections/
│   │   └── collections.spec.js
│   ├── Payment/
│   │   └── paymentsPage.spec.js
│   ├── cart/
│   │   └── addToCart.spec.js
│   │   └── removeItemFromCart.spec.js
│   │   └── validateUpdateCart.spec.js
│
├── playwright.config.js   # Playwright configuration
├── package.json
├── README.md

## ▶️ How to Run Tests

### Install dependencies
```bash
npm install

--------

## ▶️ How to Run Tests
Run all tests -- "npx playwright test"

Run a specific test -- "npx playwright test tests/cart/addToCart.spec.js"

View HTML Report -- View HTML Report

----

⚠️ Notes
	•	This project automates a demo Shopify store
	•	No real payments are performed
	•	Checkout automation (if added) uses fake data only


👤 Author

Sahil Basra
Automation Engineer – Playwright + JavaScript