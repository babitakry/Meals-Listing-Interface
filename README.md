# Meals-Listing-Interface

A modern, responsive React application built with Vite and Tailwind CSS that displays a list of meals fetched from a public API. It features a clean user interface, error handling, loading states, and search filtering capabilities.

## Live Demo
Check out the live application here: [Meals Listing Interface](https://meals-listing-interface-gold.vercel.app/)

## Features
- **Fetch and Display Meals**: Integrates with a public API (`https://api.freeapi.app/api/v1/public/meals`) to retrieve meal data.
- **Search Functionality**: Allows users to filter meals by name in real-time.
- **Responsive Design**: Built with Tailwind CSS, ensuring the layout adapts seamlessly to mobile, tablet, and desktop screens.
- **State Management**: Handles loading spinners and error messages gracefully during data fetching.
- **Empty States**: Displays a custom message when no meals match the search criteria.

## Tech Stack
- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS 4

## Getting Started

### Prerequisites
Make sure you have Node.js installed on your local machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/babitakry/Meals-Listing-Interface.git
   ```

2. Navigate to the project directory:
   ```bash
   cd Meals-Listing-Interface
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Folder Structure
- `src/components/`: Contains modular React components (`MealCard`, `SearchBar`, `LoadingSpinner`, `ErrorMessage`, `EmptyState`).
- `src/App.jsx`: Main application component that manages state and API integration.
