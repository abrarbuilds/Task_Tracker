# Task Tracker

## About
Task Tracker is a modern, responsive, single-page React application designed to help users manage their daily tasks efficiently. It features a unique "Field Log" UI design with an emphasis on clarity and ease of use. This project implements full CRUD capabilities and utilizes dynamic routing for individual task views.

## Features
- **Dashboard Overview:** View your task statistics (Total, Pending, Completed) at a glance.
- **Full CRUD Operations:** Create new tasks, view details, edit existing tasks, and delete them.
- **Dynamic Routing:** Navigate to `/tasks/:id` to see the details of a specific task.
- **Data Persistence:** Tasks are saved in the browser's `localStorage` so data isn't lost on refresh.
- **Filtering:** Quickly filter the task list by "All", "Pending", or "Completed".
- **Confirmation Dialogs:** Prevents accidental deletion of tasks.
- **Global State Management:** Uses React Context API for scalable state distribution.

## Tech Stack
- React 19
- React Router DOM (v7)
- Vite
- Custom CSS Variables (No external UI libraries)

## Getting Started
To run the project locally:

1. Ensure you have Node.js installed.
2. Clone this repository and navigate to the `Task_Tracker` directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and go to `http://localhost:5173`.

## What I Learned
During this assignment, I practiced:
- Component-based architecture and prop drilling versus Context API.
- Setting up client-side routing with `react-router-dom`.
- Managing complex state (CRUD operations) and syncing it with `localStorage`.
- Creating dynamic routes and fetching state based on route parameters (`useParams`).
- Building reusable UI components like modals and confirmation dialogs.

## Future Improvements
- **Drag-and-Drop:** Allow users to manually reorder tasks.
- **Dark Mode:** Implement a theme toggle for a darker UI experience.
- **Due Dates:** Add date pickers and highlight overdue tasks in red.
