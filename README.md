# ✨ Task Manager App

A modern and minimal **Task Manager mobile application** built with React Native and Expo.

Task Manager helps users organize daily activities, manage tasks, track completed work, and stay productive through a clean and simple interface.

## 📱 Screenshots

### Home Screen
![Home Screen](components/screenshots/home.png)

### Completed Tasks
![Completed Tasks](components/screenshots/completed.png)

## ✨ Features

- ➕ **Add Tasks** — Create new tasks easily.
- ✅ **Complete Tasks** — Mark tasks as completed.
- 🗂️ **Completed Tasks** — View completed tasks separately.
- 🕒 **Completion Date & Time** — See when each task was completed.
- 🗑️ **Delete Tasks** — Delete tasks from active and completed lists.
- 🎨 **Modern UI** — Clean design with a consistent color palette.
- 📱 **Mobile Friendly** — Designed for a smooth mobile experience.

## 🛠️ Technologies Used

- React Native
- Expo
- JavaScript
- React Hooks (`useState`)
- Expo Vector Icons
- Git & GitHub

## 🎨 Color Palette

The application uses a soft and modern color theme.

| Color | Hex Code | Purpose |
|---|---|---|
| Silver | `#E5E4E2` | Main background |
| Soft Lavender | `#E6E0F0` | Cards and surfaces |
| Midnight | `#292640` | Text and buttons |
| Sage Green | `#9CAF88` | Completed status |

## 📂 Project Structure

```text
task-manager-app/
│
├── assets/
│   ├── icon.png
│   ├── splash-icon.png
│   ├── favicon.png
│   └── android-icons...
│
├── components/
│   ├── screenshots/
│   │   ├── home.png
│   │   └── completed.png
│   │
│   ├── TaskItem.js
│   ├── Header.js
│   ├── Navigation.js
│   ├── TaskInput.js
│   ├── CompletedList.js
│   └── TaskList.js
│
├── App.js
├── index.js
├── app.json
├── package.json
├── package-lock.json
├── README.md
└── LICENSE
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd task-manager-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the Expo development server

```bash
npx expo start
```

### 5. Run the application

- Open Expo Go on your phone.
- Scan the QR code displayed in the terminal.
- Wait for the application to load.

## 🎯 Learning Objectives

This project helped me practice important mobile development concepts:

- Building reusable React Native components.
- Managing application state with `useState`.
- Passing data and functions through props.
- Rendering dynamic lists with `FlatList`.
- Handling user interactions.
- Organizing code into separate components.
- Creating a consistent mobile user interface.

## 🔮 Future Improvements

- [ ] Save tasks permanently using local storage.
- [ ] Add task editing functionality.
- [ ] Add task categories and priorities.
- [ ] Add due dates and reminders.
- [ ] Add search and filtering.
- [ ] Improve task management statistics.

## 👨‍💻 Developer

**Alan Abas**

Software Engineering Student

Interested in Mobile Development, AI, and Full-Stack Engineering.

## 📄 License

This project is created for educational and portfolio purposes. See the [LICENSE](LICENSE) file for license details.

---

⭐ If you find this project interesting, consider giving it a star!