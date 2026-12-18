# TaskFlow – Task Management Application

TaskFlow is a full-stack task management application built using the MERN stack. It helps users create, view, update, and delete tasks while organizing them based on priority, status, and due date.

## Features

- Create new tasks with a title, description, due date, and priority.
- View all tasks on the dashboard.
- Edit existing tasks.
- Update task status.
- Delete tasks.
- Validate task details before saving.
- Limit task descriptions to 1000 characters.
- Store task data in MongoDB.

## Technologies Used

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

**Development Tools**
- Visual Studio Code
- CodeZero AI IDE by Frigga Labs
- Git and GitHub

## Project Architecture

TaskFlow follows a client-server architecture.

1. The React frontend provides the user interface.
2. The frontend sends HTTP requests to the Express backend.
3. Express routes direct requests to the appropriate controller.
4. Controllers validate and process task data.
5. Mongoose interacts with the MongoDB database.
6. The backend returns JSON responses to the frontend.

## Project Structure

```text
TaskFlow/
├── client/
│   └── src/
├── server/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── screenshots/
├── .gitignore
└── README.md
```

## Setup and Installation

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Visual Studio Code

### 1. Clone the repository

```bash
git clone https://github.com/navamilights-del/TaskFlow.git
cd TaskFlow
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Copy the `.env.example` file inside the `server` folder and rename the copy to `.env`.

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder with your MongoDB connection string. Do not upload your actual `.env` file to GitHub.

### 4. Start the backend

```bash
npm run dev
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## CodeZero AI IDE Usage

CodeZero AI IDE by Frigga Labs was used during development to assist with project analysis, code review, and backend validation.

### Development Activities

**1. Project Architecture Analysis**
- Used CodeZero to understand the project structure and the flow between the React frontend, Express backend, and MongoDB database.
- Independently reviewed the identified files and architecture.

**2. Security Review**
- Used CodeZero to review the application for potential security and validation issues.
- Reviewed its findings and identified areas requiring improvement.

**3. Task Description Validation**
- Used CodeZero to add a maximum description length of 1000 characters in the Mongoose task model.
- Verified that descriptions of 1000 characters are accepted and descriptions exceeding the limit are rejected by the model validation test.

**4. Backend CRUD Controller Validation**
- Used CodeZero to improve validation in the task controller.
- Added checks for invalid MongoDB IDs, invalid dates, and allowed update fields.
- Reviewed the changes and ran syntax and mocked controller tests.

### Outcome

CodeZero helped identify potential issues, improve backend validation, and understand the application architecture. Its suggestions and code changes were reviewed and tested during development.

## Testing

The following application features were manually tested:

- Creating tasks
- Editing tasks
- Updating task status
- Deleting tasks
- Saving a task with a 1000-character description
- Required-field validation
- Frontend description length restriction

Backend validation was also checked using model and mocked controller tests.

## Future Improvements

- User authentication and individual user accounts.
- Search and filtering options.
- Task reminders and notifications.
- Improved dashboard analytics.

## Author

Developed as a full-stack MERN stack project

## Screenshots

### Dashboard
![Dashboard Overview](screenshots/dashboard-overview.png)

![All Tasks](screenshots/dashboard-all-tasks.png)

### Add and Edit Tasks
![Add Task](screenshots/add-task.png)

![Edit Task](screenshots/edit-task.png)

### Form Validation
![Missing Title Validation](screenshots/validation-missing-title.png)

![Missing Due Date Validation](screenshots/validation-missing-date.png)

### Task Status
![Pending Tasks](screenshots/status-pending.png)

![In Progress Tasks](screenshots/status-in-progress.png)

![Completed Tasks](screenshots/status-completed.png)

### Description Length Validation
![1000 Character Description](screenshots/description-1000-characters.png)