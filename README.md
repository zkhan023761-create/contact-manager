# Contact Manager 📇

A modern, mobile-friendly contact management web application built with Next.js and Express.js.

![Contact Manager](https://img.shields.io/badge/Next.js-14.0-black?style=flat-square&logo=next.js)
![Express](https://img.shields.io/badge/Express-4.18-green?style=flat-square&logo=express)
![React](https://img.shields.io/badge/React-18.2-blue?style=flat-square&logo=react)

## ✨ Features

- 📝 Add new contacts with name, phone, email, and profile photo
- 🔍 Real-time search by name or phone number
- 🗑️ Delete contacts with one click
- 🔤 Alphabetical grouping (A-Z sections)
- 🎨 Colored avatars with initials when no photo uploaded
- 📱 Fully responsive design for mobile and desktop
- 💾 In-memory storage (no database required)

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/contact-manager.git
cd contact-manager
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

You need to run both the backend and frontend servers:

**Terminal 1 - Start Backend Server:**
```bash
npm run server
```
Backend will run on http://localhost:5000

**Terminal 2 - Start Frontend:**
```bash
npm run dev
```
Frontend will run on http://localhost:3000

Open your browser and navigate to **http://localhost:3000**

## 🛠️ Technology Stack

- **Frontend:** Next.js (React framework)
- **Backend:** Express.js (Node.js server)
- **Storage:** In-Memory (JavaScript arrays)
- **File Upload:** Multer library
- **Styling:** CSS Modules

## 📁 Project Structure

```
contact-manager/
├── pages/              # Next.js pages
│   ├── _app.js        # App wrapper
│   └── index.js       # Main contact page
├── server/            # Backend API
│   └── index.js       # Express server
├── styles/            # CSS files
│   ├── globals.css    # Global styles
│   └── Home.module.css # Component styles
├── uploads/           # Uploaded contact photos
├── package.json       # Dependencies
└── README.md          # Documentation
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/contacts` | Get all contacts |
| POST | `/api/contacts` | Add new contact |
| DELETE | `/api/contacts/:id` | Delete contact by ID |
| GET | `/uploads/:filename` | Get contact photo |

## 📝 Usage

1. **Add Contact:** Fill in the form with name, phone, email (optional), and photo (optional), then click "Add Contact"
2. **Search:** Type in the search box to filter contacts by name or phone number
3. **Delete:** Click the × button on any contact to remove it
4. **View:** Contacts are automatically grouped alphabetically

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as part of Web Development coursework - March 2026

---

⭐ Star this repo if you find it helpful!
