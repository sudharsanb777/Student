# Student Academic Readiness Analyzer (SARA) - Frontend

This is the React.js frontend for the Student Academic Readiness Analyzer, a system designed to analyze student performance and identify at-risk students.

## Features

- **Role-Based Access**: Specialized dashboards for Students, Faculty, and Admins.
- **Student Dashboard**: View GPA, Attendance, Readiness Score, and personal analytics.
- **Faculty Dashboard**: Monitor student list, filter by risk level, and view detailed reports.
- **Readiness Reports**: Detailed breakdown of academic health with visual charts.
- **Mock API**: Simulates backend data for demonstration purposes.

## Tech Stack

- **React.js**: Functional components and Hooks.
- **Vite**: Fast build tool and dev server.
- **React Router DOM**: Navigation and protected routes.
- **Recharts**: Data visualization.
- **Lucide React**: Icons.
- **CSS Modules/Variables**: Clean, maintainable styling.

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Open in Browser**:
    Navigate to `http://localhost:5173` (or the port shown in your terminal).

## Test Credentials

Use the following credentials to login:

| Role    | Email                | Password |
| ------- | -------------------- | -------- |
| Student | student@example.com  | password |
| Faculty | faculty@example.com  | password |
| Admin   | admin@example.com    | password |

## Folder Structure

- `src/components`: Reusable UI components (Navbar, Cards, Tables).
- `src/pages`: Main application pages (Dashboards, Login).
- `src/services`: Mock API configuration.
- `src/context`: Authentication state management.
- `src/styles`: Global styles and theme variables.
