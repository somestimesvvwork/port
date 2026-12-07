import { renderProjects } from './renderProjects.js';
import { initMenuToggle } from './menuToggle.js';
import { initIdleCursor } from './idleCursor.js';

document.addEventListener('DOMContentLoaded', async () => {
    initMenuToggle();
    initIdleCursor();

    const projectsContainer = document.getElementById('projects');

    try {
        const projectsData = await fetch('./content/projectData.json').then(r => r.json());
        await renderProjects(projectsData, projectsContainer);
    } catch (err) {
        console.error('Erro ao carregar projetos:', err);
    }
});
