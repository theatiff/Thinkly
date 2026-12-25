# Thinkly

Thinkly is a web app where students share ideas, discuss them and keep their tasks on track.

##
![Thinkly home page](screenshots/screenshot.png)
##

## Features

- **Accounts:** sign up, log in and change password
- **Posts:** write, edit, delete, tag, search, react and comment
- **Privacy:** make each post public or private
- **Tasks:** drag-and-drop board with deadlines and priorities
- **Products:** list items with images
- **Profile:** totals and activity grid
- **Admin:** user statistics and user management

## Built with

- **Frontend:** React, Vite, Material UI
- **Backend:** Node.js, Express
- **Database:** MongoDB
- **Login:** JSON Web Tokens, bcrypt

## Project structure

```
Thinkly/
├── backend/    server, API and database models
└── frontend/   website pages and components
```

## Getting started

**1. Install** [Node.js](https://nodejs.org) (LTS) and [MongoDB Community Server](https://www.mongodb.com/try/download/community).

**2. Check settings.** Create `backend/.env`:

```
PORT=3000
DATABASE_URL=mongodb://127.0.0.1:27017/
DATABASE_NAME=thinkly
BCRYPT_GEN_SALT_NUMBER=10
JWT_SECRET_KEY=your-long-random-secret
COOKIE_EXPIRES=5d
UPLOAD_DIRECTORY=uploads
```

Create `frontend/.env`:

```
VITE_SERVER_ENDPOINT=http://localhost:3000/api
VITE_TOKEN_KEY=thinkly
VITE_USER_ROLE=role
VITE_COOKIE_EXPIRES=1
```

Do not share or upload these files.

**3. Start the backend:**

```
cd backend
npm install
node index.js
```

**4. Start the frontend** in a second terminal:

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Make an admin

Create an account, then in MongoDB Compass open `thinkly` > `users`, change its `role` to `admin` and log in again.

## Troubleshooting

| Problem | Fix |
|---|---|
| "Something Went Wrong" at login | Check that the backend is running |
| "Database Connection Failed" | Start the MongoDB service |
| "address already in use :::3000" | Close the other backend window |

## License
 
This project is licensed under the Apache License 2.0. You are free to use, modify, and distribute this project according to the license terms.
 
See the [LICENSE](LICENSE) and [NOTICE](NOTICE) files for details.
 
## Author
 
**Atif Khan**
Specialization in Artificial Intelligence and Machine Learning
 
## Find Me Online
For questions, suggestions, or feedback, feel free to connect with me.
 
* **Portfolio:** [Webspace](https://theatif.pages.dev/)
* **GitHub:** [Atif Khan](https://github.com/theatiff/)
## Disclaimer
 
This project is made with the intention of learning, exploring, and sharing ideas. It is provided for general use and may be updated or improved over time. All third-party names, trademarks, and resources belong to their respective owners.
 
&copy; 2026 Atif Khan.
