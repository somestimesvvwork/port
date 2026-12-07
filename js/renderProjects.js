import { getMediaHeight, createMediaElement } from './media.js';

export async function renderProjects(data, container) {
    container.innerHTML = '';

    for (const project of data) {
        if (!project.images || project.images.length === 0) continue;
        await renderCase(project, container);
    }
}

async function renderCase(project, container) {
    const caseDiv = document.createElement('div');
    caseDiv.classList.add('case');

    // Adiciona o case ao DOM primeiro para obter a largura real
    container.appendChild(caseDiv);

    // Aguarda um frame para garantir que o DOM foi atualizado (fix Safari)
    await new Promise(resolve => requestAnimationFrame(resolve));

    const containerWidth = caseDiv.offsetWidth;
    const heights = await Promise.all(
        project.images.map(src => getMediaHeight(src, containerWidth))
    );

    // Filtra valores inválidos (0 ou NaN)
    const validHeights = heights.filter(h => h > 0);
    const maxHeight = validHeights.length > 0
        ? Math.min(Math.max(...validHeights), window.innerHeight * 0.7)
        : window.innerHeight * 0.5;

    caseDiv.style.height = `${maxHeight}px`;

    let currentIndex = 0;

    const renderMedia = (index) => {
        caseDiv.innerHTML = '';
        const mediaElement = createMediaElement(project.images[index], project.project);
        mediaElement.classList.add('fade');
        caseDiv.appendChild(mediaElement);
        requestAnimationFrame(() => mediaElement.classList.add('show'));
    };

    renderMedia(currentIndex);

    // Navegação por clique
    caseDiv.addEventListener('click', (e) => {
        const rect = caseDiv.getBoundingClientRect();
        const total = project.images.length;
        currentIndex = e.clientX - rect.left > rect.width / 2
            ? (currentIndex + 1) % total
            : (currentIndex - 1 + total) % total;
        renderMedia(currentIndex);
    });

    // Cursor visual
    caseDiv.addEventListener('mousemove', (e) => {
        const rect = caseDiv.getBoundingClientRect();
        caseDiv.style.cursor = e.clientX - rect.left > rect.width / 2 ? 'e-resize' : 'w-resize';
    });
}
