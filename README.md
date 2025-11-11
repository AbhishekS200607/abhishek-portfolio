# Abhishek S. - Personal Portfolio

A modern, responsive personal portfolio website with dynamic project management capabilities.

## Features

- **Multi-page static site** - Clean, professional design with multiple sections
- **Dynamic project loading** - Projects are loaded dynamically from JSON data
- **Local admin panel** - Manage projects locally with a Node.js server
- **Responsive design** - Works perfectly on all devices
- **Firebase deployment ready** - Easy deployment to Firebase Hosting

## Public Site Workflow

The public portfolio (`projects.html` and `project-detail.html`) fetches data directly from `projects.json`:

1. `projects.js` fetches from `projects.json` and builds the project grid
2. `project-detail.js` fetches from `projects.json` and displays individual project details
3. All changes made through the admin panel are immediately reflected on the public site

## Local Admin Workflow

To add or modify projects:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the local server:**
   ```bash
   node server.js
   ```

3. **Open admin panel:**
   - Open `admin/admin.html` in your browser
   - The page will load existing projects from the server

4. **Make changes:**
   - Add new projects using the form
   - Delete existing projects with the delete button
   - All changes are made locally in memory

5. **Save changes:**
   - Click "Save All Changes" button
   - The server updates `public/projects.json` with your changes
   - Changes are now permanent and ready for deployment

## Deployment

To deploy your updated portfolio:

1. Make sure all changes are saved through the admin panel
2. Deploy only the `public` folder to your hosting service
3. Your live site will now reflect all the changes you made locally

## Project Structure

```
portfolio-project/
├── public/                    <-- Deploy this folder
│   ├── index.html             <-- Home page
│   ├── about.html
│   ├── skills.html
│   ├── contact.html
│   ├── projects.html          <-- Main project gallery
│   ├── project-detail.html    <-- Dynamic project details
│   ├── style.css              <-- Main stylesheet
│   ├── projects.json          <-- Project data
│   ├── images/
│   │   └── abhishek.png
│   └── js/
│       ├── projects.js        <-- Projects loading logic
│       └── project-detail.js  <-- Project detail logic
│
├── admin/                     <-- NOT deployed
│   ├── admin.html             <-- Local admin panel
│   └── admin.js               <-- Admin functionality
│
├── server.js                  <-- Local Node.js server
├── package.json               <-- Node.js dependencies
└── README.md
```

## Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Backend:** Node.js, Express.js
- **Deployment:** Firebase Hosting
- **Design:** Custom CSS with modern responsive design