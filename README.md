# FloraDesk-Project

# 🌿 FloraDesk — Nursery Management & Agricultural Weather

FloraDesk is a responsive web application designed to simplify nursery inventory management and provide weather information to support daily plant care.

The project is developed as a Front-End application using Vanilla JavaScript, allowing nursery managers to monitor plant references, manage stock, calculate inventory value and consult weather conditions by city.

## 🎯 Project Objectives

- Digitize nursery inventory management.
- Reduce stock-counting errors and unexpected stock shortages.
- Monitor inventory quantities and financial value.
- Provide weather information to help adapt plant care and watering.
- Offer a responsive and accessible user interface.

## ✨ Main Features

### 📊 Dashboard
- Total number of plant references.
- Total quantity of plants in stock.
- Total financial value of the inventory (DH).
- Dynamic indicators calculated from inventory data.

### 🌱 Plant Inventory
- Load initial plant data from a local JSON file.
- Display plants in a responsive card layout.
- Add new plants.
- Edit existing plant information.
- Delete plants with confirmation.
- Highlight critical stock when quantity is less than or equal to 5.

### 🔎 Search, Filtering & Sorting
- Search by common or scientific plant name.
- Filter plants by category.
- Sort by name, price and stock quantity.
- Display an empty state when no results are found.

### 🌤️ Agricultural Weather
- Search for weather information by city.
- Retrieve weather data using Open-Meteo.
- Display current temperature, wind speed and precipitation.
- Provide simple plant-care recommendations.
- Handle loading and error states.

## 🛠️ Technologies

- HTML5
- CSS3 / Tailwind CSS
- Vanilla JavaScript (ES6+)
- Fetch API
- JSON
- Open-Meteo Weather API
- Open-Meteo Geocoding API
- LocalStorage (if implemented)

## 🚀 Getting Started

### Prerequisites

- A modern web browser.
- Visual Studio Code or another code editor.
- A local development server, such as VS Code Live Server.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/mohammedlekbiri/FloraDesk-Project.git
   ```

2. Open the project folder:

   ```bash
   cd FloraDesk-Project
   ```

3. Launch the application using a local development server.

   For example, open `index.html` with the VS Code Live Server extension.

> A local server is recommended because the application loads JSON data using Fetch API.

## 🌦️ APIs

FloraDesk uses Open-Meteo public APIs:

- Weather Forecast: https://open-meteo.com/
- Geocoding: https://open-meteo.com/en/docs/geocoding-api

No API key is required for the public API endpoints used in the project.

## 📱 Responsive Design

The interface is intended to support:

- Mobile: 375px
- Tablet: 768px
- Desktop: 1440px

## 🧪 Testing Scenarios

- Validate empty names, negative prices and invalid quantities.
- Add, edit and delete plant records.
- Verify the critical-stock badge at quantity 5 or less.
- Search for a nonexistent plant and verify the empty state.
- Change the selected weather city.
- Test API error handling when offline.
- Check responsive layouts and keyboard navigation.

## 👨‍💻 Author

**Mohammed Lekbiri**

GitHub: https://github.com/mohammedlekbiri

## 📄 Project Context

This project was developed as part of the YouCode Front-End training program.

