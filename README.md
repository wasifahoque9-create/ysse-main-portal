# YSSE Main Portal – Course & Enrollment System

A responsive web-based course management and enrollment platform developed for YSSE. Users can explore available courses, view course details, filter courses, and submit enrollment applications with email confirmation.

## Features

### Course Listing
- Displays available courses in a responsive grid.
- Reusable CourseCard component.
- Course title, description, category, duration, and difficulty level.
- Enrollment status indicators.
- Course details navigation.

### Course Details
- Dynamic course details pages.
- Course overview and learning objectives.
- Curriculum and prerequisites.
- Enrollment information.
- Enroll Now button.
- Invalid course ID handling.

### Search and Filtering
- Search courses by title and description.
- Filter by category.
- Filter by difficulty level.
- Combine multiple filters.
- Reset filters.
- No-results message.

### Enrollment System
- Full name, email, phone number, institution, and education level fields.
- Course selection and enrollment reason.
- Form validation with error messages.
- Success confirmation after submission.
- Enrollment confirmation email through Gmail SMTP.

## Technologies Used

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Node.js
- Express.js
- Nodemailer
- dotenv
- CORS

## Project Structure

```text
ysse-main-portal/
├── public/
├── src/
│   ├── components/
│   │   └── courses/
│   │       ├── CourseCard.jsx
│   │       ├── CourseFilters.jsx
│   │       └── EnrollmentForm.jsx
│   ├── data/
│   │   └── courses.js
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Courses.jsx
│   │   ├── CourseDetails.jsx
│   │   └── Enrollment.jsx
│   ├── App.jsx
│   └── index.css
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/wasifahoque9-create/ysse-main-portal.git
```

### 2. Navigate to the Project

```bash
cd ysse-main-portal
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Add the following variables:

```env
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
```

Use a Gmail App Password, not your regular Gmail password. Never share or commit your actual `.env` file.

### 5. Start the Frontend

Open a terminal and run:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

### 6. Start the Email Backend

Open a second terminal in the project directory and run:

```bash
npm run server
```

The backend will run at:

```text
http://localhost:5000
```

Health check endpoint:

```text
http://localhost:5000/api/health
```

## Email Confirmation System

The project uses an Express.js backend and Nodemailer to send enrollment confirmation emails through Gmail SMTP.

**API Endpoint:**

```text
POST /api/enroll
```

The backend receives enrollment information and sends a confirmation email to the applicant.

The current implementation sends email confirmations but does not store enrollment records in a database.

## Available Routes

| Route | Description |
|---|---|
| `/` | Home page |
| `/courses` | Course listing |
| `/courses/:id` | Dynamic course details |
| `/courses/:id/enroll` | Course enrollment |

## Security Notes

- Environment variables are stored in `.env`.
- The `.env` file is excluded through `.gitignore`.
- Never upload Gmail App Passwords or other private credentials to GitHub.
- Use `.env.example` only with placeholder values when sharing configuration instructions.

## Academic Project

This project was developed as part of the Week 10 Course & Program System assignment, focusing on React fundamentals, reusable components, routing, state management, form validation, and responsive UI development.

## Author

**Wasifa Hoque**

GitHub: [@wasifahoque9-create](https://github.com/wasifahoque9-create)
