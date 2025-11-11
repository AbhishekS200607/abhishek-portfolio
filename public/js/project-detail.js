async function loadProjectDetail() {
    try {
        const response = await fetch(`projects.json?t=${Date.now()}`, { cache: 'no-store' });
        const projectsData = await response.json();
        const urlParams = new URLSearchParams(window.location.search);
        const projectId = parseInt(urlParams.get('id'));
        
        const project = projectsData.find(p => p.id === projectId);
        
        if (!project) {
            document.getElementById('projectTitle').textContent = 'PROJECT NOT FOUND';
            document.getElementById('projectContent').innerHTML = '<p>Project not found.</p>';
            return;
        }
        
        document.getElementById('projectTitle').textContent = project.title.toUpperCase();
        
        const content = `
            ${project.image ? `
            <div class="detail-section">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}" />
                </div>
            </div>
            ` : ''}
            
            <div class="detail-section">
                <h3>Overview</h3>
                <p>${project.overview}</p>
            </div>
            
            <div class="detail-section">
                <h3>Technologies Used</h3>
                <ul>
                    ${project.technologies.map(tech => `<li>${tech}</li>`).join('')}
                </ul>
            </div>
            
            <div class="detail-section">
                <h3>Key Features</h3>
                <ul>
                    ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            
            ${(project.demoUrl || project.githubUrl) ? `
            <div class="detail-section">
                <h3>Project Links</h3>
                <div class="project-links-detail">
                    ${project.demoUrl ? `<a href="${project.demoUrl}" target="_blank" class="demo-btn-detail">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"/>
                        </svg>
                        Live Demo
                    </a>` : ''}
                    ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="github-btn-detail">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z"/>
                        </svg>
                        GitHub
                    </a>` : ''}
                </div>
            </div>
            ` : ''}
        `;
        
        document.getElementById('projectContent').innerHTML = content;
    } catch (error) {
        console.error('Error loading project:', error);
        document.getElementById('projectTitle').textContent = 'ERROR';
        document.getElementById('projectContent').innerHTML = '<p>Error loading project details.</p>';
    }
}

document.addEventListener('DOMContentLoaded', loadProjectDetail);