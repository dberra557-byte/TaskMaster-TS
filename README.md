# TaskMaster-TS
# TypeScript Task Management App

A fully typed **Task Management Application** built with **React** and **TypeScript**, featuring task creation, editing, deletion, and a dashboard interface. This project demonstrates practical TypeScript usage with React, context-based global state management, routing, and form handling.

---

## **Features**

- **Dashboard Page**
  - View all tasks in a list
  - Navigate to task details or edit pages
  - Create new tasks

- **Task Details**
  - View task title and description
  - Navigate to edit task page

- **Task Creation & Editing**
  - Controlled forms with TypeScript type safety
  - Add new tasks or edit existing ones
  - Error handling via required fields

- **Global State**
  - React **Context API** manages tasks globally
  - Typed hooks ensure safe state updates

- **Routing**
  - `react-router-dom` for navigation between pages
  - Dynamic routes for task details and editing

- **TypeScript**
  - Interfaces define task data structure
  - Full type safety across components and forms

- **Demo Auth Flow**
  - Placeholder login/logout buttons for presentation purposes
  - No sensitive credentials required

---

## **Getting Started**### 
**1. Clone Repository**
```bash
git clone <your-repo-url>
cd task-manager
2. Install Dependencies
Bash
Copy code
npm install
3. Run Locally
Bash
Copy code
npm start
Open http://localhost:3000� in your browser.
Folder Structure
Copy code

task-manager/
│
├─ src/
│ ├─ App.tsx # All-in-one app (context, pages, components)
│ ├─ index.tsx # App entry point
│
├─ package.json
├─ tsconfig.json
└─ README.md
Usage
Dashboard
Shows list of tasks
Navigate to view or edit individual tasks
Create new tasks with the "Create New Task" button
Task Forms
Add or edit tasks
Title is required
Description is optional
Task Details
View full task information
Link to edit page
TypeScript Highlights
Task interface defines the shape of each task:
TypeScript
Copy code
interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}
TaskContextType ensures type-safe global state management
All components and forms are fully typed.
