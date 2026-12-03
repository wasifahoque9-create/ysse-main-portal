# YSSE Main Portal – Week 9 Assignment

A responsive YSSE Main Portal built with React, Vite, Tailwind CSS, React Router, and JSON Server. This project dynamically fetches Notices and Events from a mock REST API.

## Features

### 1. Dynamic Notices
- Fetches notices from JSON Server API.
- Displays notice title, description, category, publication date, and status.
- Shows the latest notices on the homepage.
- Displays all notices on the Notices page.
- Search notices by title and description.
- Filter notices by category.

### 2. Dynamic Events
- Fetches events from JSON Server API.
- Displays event title, description, date, time, location, and category.
- Shows upcoming events on the homepage.
- Displays all events on the Events page.
- Filters events by category.
- Separates upcoming and past events.
- Provides an empty state when no events are available.

### 3. API and State Management
- Uses React `useState` and `useEffect`.
- Fetches data asynchronously using the Fetch API.
- Includes loading, error, and empty states.
- Provides retry functionality when API requests fail.

### 4. User Interface
- Responsive design for desktop, tablet, and mobile.
- Reusable NoticeCard and EventCard components.
- React Router navigation.
- Tailwind CSS styling.

## Technologies Used

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Lucide React
- JSON Server
- Fetch API

## Project Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/wasifahoque9-create/ysse-main-portal.git
```

### 2. Navigate to the Project Folder

```bash
cd ysse-main-portal
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Mock API Server

Open a terminal and run:

```bash
npx json-server db.json --port 3000
```

The API will be available at:

- Notices: http://localhost:3000/notices
- Events: http://localhost:3000/events

Keep this terminal running.

### 5. Start the React Development Server

Open another terminal and run:

```bash
npm run dev
```

Open the local URL shown in the terminal. With the current Vite base configuration, it should be:

http://localhost:5173/ysse-main-portal/

## API Endpoints

| Endpoint | Description |
|---|---|
| `/notices` | Fetch all notices |
| `/events` | Fetch all events |

## Project Structure

```text
ysse-main-portal/
│
├── public/
├── src/
│   ├── components/
│   │   ├── ErrorState.jsx
│   │   ├── EventCard.jsx
│   │   ├── LoadingState.jsx
│   │   └── NoticeCard.jsx
│   │
│   ├── hooks/
│   │   ├── useEvents.js
│   │   └── useNotices.js
│   │
│   ├── layouts/
│   │   └── MainLayout.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Notices.jsx
│   │   └── Events.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── ImpactJournal.css
│   └── index.css
│
├── db.json
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

*Note: Other existing project files and components are also included.*

## Testing Different UI States

The following states were tested:

1. Loading State – Displayed while API data is loading.
2. Error State – Displayed when the API server is unavailable.
3. Empty State – Displayed when the API returns empty arrays.
4. Search State – Displays matching notices based on search input.
5. No Results State – Displayed when no matching notice is found.
6. Category Filter – Filters notices by category.
7. Upcoming Events Filter – Displays upcoming events.
8. Past Events Filter – Displays past events.
9. Event Category Filter – Filters events by category.

## Screenshots

Project screenshots are stored in the `screenshots/` folder.

Screenshots include:
- Homepage Notices and Events sections
- All Notices and Events
- Loading State
- Error State
- Empty State
- Search Results
- Category Filters
- Upcoming and Past Events

## GitHub Repository

https://github.com/wasifahoque9-create/ysse-main-portal

## Notes

- The project uses JSON Server as a mock REST API.
- Both the React development server and JSON Server must be running to fetch dynamic data.
- The `node_modules` folder is not included in the submission.
- The `db.json` file contains sample API data for testing.

---

**Assignment:** Week 9 – API Integration with React  
**Project:** YSSE Main Portal