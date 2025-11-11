let projectsData = [];
let editingProjectId = null;

function showAddForm() {
    editingProjectId = null;
    document.getElementById('addForm').style.display = 'block';
    document.querySelector('#addForm button[onclick="addProject()"]').textContent = 'Add Project';
}

function hideAddForm() {
    document.getElementById('addForm').style.display = 'none';
    editingProjectId = null;
    clearForm();
}

function clearForm() {
    document.getElementById('projectTitle').value = '';
    document.getElementById('projectDesc').value = '';
    document.getElementById('projectIcon').value = '';
    document.getElementById('projectImage').value = '';
    document.getElementById('projectOverview').value = '';
    document.getElementById('projectTech').value = '';
    document.getElementById('projectFeatures').value = '';
    document.getElementById('projectDemo').value = '';
    document.getElementById('projectGithub').value = '';
    document.getElementById('imagePreview').style.display = 'none';
}

function previewImage() {
    const fileInput = document.getElementById('projectImage');
    const preview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    
    if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImg.src = e.target.result;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        preview.style.display = 'none';
    }
}

function editProject(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project) return;
    
    editingProjectId = id;
    document.getElementById('projectTitle').value = project.title;
    document.getElementById('projectDesc').value = project.description;
    document.getElementById('projectIcon').value = project.icon;
    document.getElementById('projectOverview').value = project.overview;
    document.getElementById('projectTech').value = project.technologies.join(', ');
    document.getElementById('projectFeatures').value = project.features.join(', ');
    document.getElementById('projectDemo').value = project.demoUrl || '';
    document.getElementById('projectGithub').value = project.githubUrl || '';
    
    if (project.image) {
        document.getElementById('previewImg').src = project.image;
        document.getElementById('imagePreview').style.display = 'block';
    }
    
    document.getElementById('addForm').style.display = 'block';
    document.querySelector('#addForm button[onclick="addProject()"]').textContent = 'Update Project';
}

async function addProject() {
    const title = document.getElementById('projectTitle').value;
    const description = document.getElementById('projectDesc').value;
    const icon = document.getElementById('projectIcon').value;
    const overview = document.getElementById('projectOverview').value;
    const technologies = document.getElementById('projectTech').value.split(',').map(t => t.trim());
    const features = document.getElementById('projectFeatures').value.split(',').map(f => f.trim());
    const demoUrl = document.getElementById('projectDemo').value;
    const githubUrl = document.getElementById('projectGithub').value;
    const fileInput = document.getElementById('projectImage');
    
    if (!title || !description || !icon || !overview) {
        alert('Please fill in all required fields');
        return;
    }
    
    let imagePath = null;
    if (fileInput.files && fileInput.files[0]) {
        const formData = new FormData();
        formData.append('image', fileInput.files[0]);
        
        try {
            const uploadResponse = await fetch('http://localhost:4000/api/upload', {
                method: 'POST',
                body: formData
            });
            const uploadResult = await uploadResponse.json();
            imagePath = uploadResult.imagePath;
        } catch (error) {
            alert('Failed to upload image');
            return;
        }
    } else if (editingProjectId) {
        const existingProject = projectsData.find(p => p.id === editingProjectId);
        imagePath = existingProject?.image;
    }
    
    const projectData = {
        title,
        description,
        icon,
        image: imagePath,
        overview,
        technologies,
        features,
        demoUrl,
        githubUrl
    };
    
    if (editingProjectId) {
        const index = projectsData.findIndex(p => p.id === editingProjectId);
        projectsData[index] = { ...projectsData[index], ...projectData };
    } else {
        const newProject = {
            id: Date.now(),
            ...projectData
        };
        projectsData.push(newProject);
    }
    
    hideAddForm();
    loadProjectsList();
}

function deleteProject(id) {
    if (confirm('Are you sure you want to delete this project?')) {
        projectsData = projectsData.filter(p => p.id !== id);
        loadProjectsList();
    }
}

async function saveChanges() {
    try {
        const response = await fetch('http://localhost:4000/api/projects', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(projectsData)
        });
        
        if (response.ok) {
            alert('Changes saved successfully!');
        } else {
            alert('Failed to save changes');
        }
    } catch (error) {
        alert('Error: Make sure the server is running (node server.js)');
    }
}

function loadProjectsList() {
    const container = document.getElementById('projectsList');
    container.innerHTML = '';
    
    projectsData.forEach(project => {
        const projectDiv = document.createElement('div');
        projectDiv.className = 'admin-project-item';
        projectDiv.innerHTML = `
            <div class="admin-project-info">
                <span class="admin-project-icon">${project.icon}</span>
                <div>
                    <h4>${project.title}</h4>
                    <p>${project.description}</p>
                </div>
            </div>
            <div class="admin-project-actions">
                <button class="edit-btn" onclick="editProject(${project.id})">Edit</button>
                <button class="delete-btn" onclick="deleteProject(${project.id})">Delete</button>
            </div>
        `;
        container.appendChild(projectDiv);
    });
}

async function loadProjects() {
    try {
        const response = await fetch('http://localhost:4000/api/projects');
        projectsData = await response.json();
        loadProjectsList();
    } catch (error) {
        alert('Error loading projects. Make sure the server is running (node server.js)');
    }
}

document.addEventListener('DOMContentLoaded', loadProjects);