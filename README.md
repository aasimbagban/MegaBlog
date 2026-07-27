# 🚀 MegaBlog — Full-Stack React + Appwrite Blog Platform

> 🌐 **Live Demo**: [https://mega-nu.vercel.app/](https://mega-nu.vercel.app/)

A modern, full-stack blogging web application built with **React 19**, **Vite**, **Redux Toolkit**, **TailwindCSS v4**, and **Appwrite** (BaaS).

---

## ✨ Features

- 🔐 **Authentication**: Complete user signup, login, and logout powered by Appwrite Auth.
- 📝 **Rich Text Editor**: Integrated TinyMCE WYSIWYG editor for drafting and styling blog posts.
- 🖼️ **Image Storage**: Upload, preview, and delete post cover images with Appwrite Storage.
- ⚡ **State Management**: Redux Toolkit for global authentication and application state.
- 🎯 **Filtered Feeds**:
  - **Home Feed**: Explore public blog posts published across the platform.
  - **My Posts**: Dedicated personal dashboard displaying only the logged-in author's articles.
- 🛡️ **Protected Routes**: Custom `AuthLayout` wrapper securing private routes.
- 📱 **Responsive Design**: Clean UI styled with TailwindCSS.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, React Router v7, React Hook Form
- **State Management**: Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
- **Backend-as-a-Service (BaaS)**: Appwrite (`appwrite`)
- **Styling**: TailwindCSS v4 (`@tailwindcss/vite`)
- **Editor**: TinyMCE React (`@tinymce/tinymce-react`)

---

## 🚀 Getting Started

### 1. Prerequisites

Ensure you have **Node.js** (v18+) installed.

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/aasimbagban/BAAS-project.git
cd mega
npm install
```

### 3. Environment Variables

Create a `.env` file in the project root (see `.env.sample` for reference):

```env
VITE_APPWRITE_URL="https://cloud.appwrite.io/v1"
VITE_APPWRITE_PROJECT_ID="your_project_id"
VITE_APPWRITE_DATABASE_ID="your_database_id"
VITE_APPWRITE_COLLECTION_ID="your_collection_id"
VITE_APPWRITE_BUCKET_ID="your_bucket_id"
```

### 4. Development Server

Start the local dev server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Production Build

To build the project for production:

```bash
npm run build
```

The output bundle will be generated in the `dist/` directory.

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).
