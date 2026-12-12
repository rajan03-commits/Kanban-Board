# 📋 Kanban Board

A simple and interactive **Kanban Task Management Board** built using HTML, CSS, and Vanilla JavaScript. It helps users organize tasks, track progress, and manage their workflow using a drag-and-drop interface.

## ✨ Features

- **Three Task Columns:** Organize tasks into To Do, In Progress, and Done.
- **Add New Tasks:** Create tasks with a title and description using a modal interface.
- **Drag & Drop:** Move tasks between different columns to update their status.
- **Delete Tasks:** Remove individual tasks when they are no longer needed.
- **Live Task Counter:** Automatically displays the number of tasks in each column.
- **Local Storage:** Automatically saves tasks in the browser using localStorage.
- **Persistent Data:** Tasks remain available even after refreshing the browser.
- **Interactive UI:** Simple and intuitive interface for managing daily tasks.

## 🛠️ Technologies Used

- **HTML5** – Application structure and layout.
- **CSS3** – Styling, visual design, and layout.
- **JavaScript (Vanilla JS)** – DOM manipulation, event handling, and application logic.
- **HTML5 Drag and Drop API** – Moving tasks between columns.
- **Browser LocalStorage API** – Persisting task data locally.

## 📂 Project Structure

```text
Kanban-Board/
│
├── index.html      # Application structure
├── style.css       # Styling and layout
├── script.js       # Application functionality
└── README.md       # Project documentation
```

## 🚀 Getting Started

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/rajan03-commits/Kanban-Board.git
```

**2. Navigate to the project directory**

```bash
cd Kanban-Board
```

**3. Run the application**

Open `index.html` directly in your browser.

Alternatively, use the Live Server extension in VS Code.

## 📖 How to Use

1. Open the Kanban Board in your browser.
2. Click **Add New Task** to open the task creation modal.
3. Enter a task title and description.
4. Click **Add Task** to create your task in the To Do column.
5. Drag and drop tasks between To Do, In Progress, and Done as work progresses.
6. Use the Delete button to remove tasks.
7. Task counts update automatically, and changes are saved in browser localStorage.

## 💾 Data Storage

This project uses the browser's **LocalStorage API** to maintain task data.

- Tasks are saved automatically whenever tasks are added, deleted, or moved.
- Existing tasks are restored when the application is reopened or refreshed.
- Data is stored locally in the browser and is not synchronized across devices or browsers.

## 🎯 Project Objective

The objective of this project was to gain practical experience with JavaScript DOM manipulation, event listeners, drag-and-drop functionality, and browser-based data persistence.

It demonstrates how core frontend technologies can be combined to build an interactive task management application without relying on external frameworks or libraries.

## 👨‍💻 Author

**Rajan**

GitHub: [@rajan03-commits](https://github.com/rajan03-commits)

**Repository:** [Kanban Board](https://github.com/rajan03-commits/Kanban-Board)

---

⭐ If you find this project useful, consider giving it a star!
