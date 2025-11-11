function getProjectInitials(title) {
    const words = title.trim().split(' ');
    if (words.length === 1) {
        return words[0].charAt(0).toUpperCase() + words[0].charAt(words[0].length - 1).toUpperCase();
    }
    return words[0].charAt(0).toUpperCase() + words[words.length - 1].charAt(0).toUpperCase();
}

async function loadAllProjects() {
    try {
        const response = await fetch(`projects.json?t=${Date.now()}`, { cache: 'no-store' });
        const projectsData = await response.json();
        const grid = document.getElementById('allProjectGrid');
        grid.innerHTML = '';
        
        projectsData.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            projectCard.innerHTML = `
                <div class="project-preview-initials">${getProjectInitials(project.title)}</div>
                <div class="project-card-content">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="project-links">
                        <a href="project-detail.html?id=${project.id}" class="detail-btn">View Details</a>
                        ${project.image ? `<button onclick="showImagePreview('${project.image}', '${project.title}')" class="preview-btn">Preview</button>` : ''}
                        ${project.demoUrl ? `<a href="${project.demoUrl}" target="_blank" class="demo-btn">Demo</a>` : ''}
                        ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="github-btn">GitHub</a>` : ''}
                    </div>
                </div>
            `;
            grid.appendChild(projectCard);
        });
    } catch (error) {
        console.error('Error loading projects:', error);
    }
}

function showImagePreview(imageUrl, title) {
    const modal = document.getElementById('imageModal') || createImageModal();
    document.getElementById('modalImage').src = imageUrl;
    document.getElementById('modalTitle').textContent = title;
    modal.style.display = 'flex';
}

function hideImagePreview() {
    document.getElementById('imageModal').style.display = 'none';
}

function createImageModal() {
    const modal = document.createElement('div');
    modal.id = 'imageModal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="hideImagePreview()">&times;</span>
            <h3 id="modalTitle"></h3>
            <img id="modalImage" src="" alt="Project Preview">
            <button onclick="hideImagePreview()" style="margin-top:10px;padding:8px 16px;background:#007bff;color:white;border:none;border-radius:4px;cursor:pointer;">Close</button>
        </div>
    `;
    modal.style.cssText = 'display:none;position:fixed;z-index:1000;left:0;top:0;width:100%;height:100%;background:rgba(0,0,0,0.8);justify-content:center;align-items:center';
    modal.querySelector('.modal-content').style.cssText = 'background:#fff;padding:20px;border-radius:10px;text-align:center;max-width:80%;max-height:80%;position:relative';
    modal.querySelector('.close').style.cssText = 'position:absolute;top:10px;right:15px;font-size:28px;cursor:pointer;color:#999';
    modal.querySelector('#modalImage').style.cssText = 'max-width:100%;max-height:70vh;border-radius:8px';
    modal.onclick = (e) => { if (e.target === modal) hideImagePreview(); };
    document.body.appendChild(modal);
    return modal;
}

document.addEventListener('DOMContentLoaded', loadAllProjects);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideImagePreview();
});