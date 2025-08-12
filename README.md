# Life Admin Bot

An AI-powered personal task manager designed to simplify your daily life by helping you add, organize, and track everyday tasks effortlessly. The bot supports manual task input, bill/photo uploads (via OCR), and generates friendly daily digests using Google's Gemini AI model.

---

## Table of Contents
- [Project Overview](#project-overview)  
- [Features](#features)  
- [Tech Stack](#tech-stack)  
- [Getting Started](#getting-started)  
- [API Endpoints](#api-endpoints)  
- [Usage](#usage)  
- [Contributing](#contributing)  
- [License](#license)  

---

## Project Overview

Life Admin Bot is a modern web application that combines AI with task management to help users stay organized. The frontend allows users to add tasks manually or upload images of bills for automatic task extraction. The backend manages tasks using a MongoDB database and leverages Google Gemini AI to generate personalized daily summaries that motivate and guide users.

---

## Features

- Add tasks manually with ease  
- Upload bill or receipt images to extract tasks via OCR  
- Daily digest generation powered by Google Gemini AI  
- Mark tasks as done using checkboxes  
- Reset all tasks with a single click  
- Responsive, user-friendly UI with smooth animations  
- Real-time synchronization between frontend and backend  

---

## Tech Stack

- **Frontend:**  
  - React 18 with Next.js ("use client")  
  - Tailwind CSS for styling  
  - Framer Motion for animations  

- **Backend:**  
  - Node.js with Express.js  
  - MongoDB with Mongoose  
  - dotenv for environment variables  

- **AI Integration:**  
  - Google Gemini API for natural language processing and daily digest generation  
  - OCR technology for image-to-text conversion (via backend)  

---

## Getting Started

### Prerequisites

- Node.js (v16 or higher)  
- MongoDB Atlas or local MongoDB instance  
- Google Cloud account with access to Google Gemini API  
- (Optional) Postman or other REST client for API testing  

### Installation

1. Clone the repository:  
   ```bash
   git clone https://github.com/yourusername/life-admin-bot.git
   cd life-admin-bot
````

2. Install backend dependencies:

   ```bash
   cd backend
   npm install
   ```

3. Create a `.env` file in the `backend` folder with:

   ```env
   MONGO_URI=your_mongodb_connection_string
   GEMINI_API_KEY=your_google_gemini_api_key
   PORT=5000
   ```

4. Install frontend dependencies:

   ```bash
   cd ../frontend
   npm install
   ```

5. Create a `.env.local` in the `frontend` folder with:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

### Running the Project

* Start the backend server:

  ```bash
  cd backend
  npm run dev
  ```

* Start the frontend development server:

  ```bash
  cd ../frontend
  npm run dev
  ```

Open `http://localhost:3000` in your browser to access the app.

---

## API Endpoints

| Method | Endpoint            | Description                          |
| ------ | ------------------- | ------------------------------------ |
| GET    | `/api/tasks`        | Fetch all tasks                      |
| POST   | `/api/tasks`        | Add a new task                       |
| PATCH  | `/api/tasks/:id`    | Update task status or details        |
| DELETE | `/api/tasks`        | Delete all tasks (reset)             |
| POST   | `/api/ocr/upload`   | Upload image for OCR task extraction |
| GET    | `/api/digest/today` | Get AI-generated daily digest        |

---

## Usage

* Add tasks manually using the input box.
* Upload images of bills or receipts to auto-extract tasks.
* View and mark tasks as done using checkboxes.
* Generate a daily digest summarizing your tasks with a motivational message.
* Reset all tasks if you want a fresh start.

---

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request. For major changes, open an issue first to discuss what you'd like to change.

---

## License

This project is licensed under the MIT License.
