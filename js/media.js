const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.ogg', '.mov'];

export function isVideo(src) {
    return VIDEO_EXTENSIONS.some(ext => src.toLowerCase().includes(ext));
}

// Altura escalada para a largura do container (imagem ou vídeo)
export function getMediaHeight(src, containerWidth) {
    return isVideo(src)
        ? getVideoHeight(src, containerWidth)
        : getImageHeight(src, containerWidth);
}

function getImageHeight(src, containerWidth) {
    return new Promise(resolve => {
        const img = new Image();
        img.src = src;
        img.onload = () => resolve(img.naturalHeight * (containerWidth / img.naturalWidth));
        img.onerror = () => {
            console.warn('Erro ao carregar imagem:', src);
            resolve(0);
        };
    });
}

function getVideoHeight(src, containerWidth) {
    return new Promise(resolve => {
        const video = document.createElement('video');
        video.src = src;
        video.preload = 'metadata';
        video.muted = true; // Safari precisa disso
        video.playsInline = true; // Safari precisa disso

        const fallback = containerWidth * (9 / 16);
        let resolved = false;
        const done = (height) => {
            if (resolved) return;
            resolved = true;
            clearTimeout(timeout);
            resolve(height);
        };

        // Timeout de segurança
        const timeout = setTimeout(() => {
            console.warn('Timeout ao carregar vídeo:', src);
            done(fallback);
        }, 5000);

        video.onloadedmetadata = () => done(video.videoHeight * (containerWidth / video.videoWidth));
        video.onerror = () => {
            console.error('Erro ao carregar vídeo:', src);
            done(fallback);
        };

        // Safari às vezes precisa de um load() explícito
        video.load();
    });
}

export function createMediaElement(src, alt) {
    if (isVideo(src)) {
        const video = document.createElement('video');
        video.src = src;
        video.autoplay = true;
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        video.controls = false;
        video.setAttribute('playsinline', ''); // Fix Safari iOS
        video.setAttribute('webkit-playsinline', ''); // Fix Safari iOS antigo
        video.style.width = '100%';
        video.style.height = '100%';
        video.style.objectFit = 'contain';
        video.style.pointerEvents = 'none';
        video.style.display = 'block'; // Fix Safari

        // Força play no Safari
        video.addEventListener('loadedmetadata', () => {
            video.play().catch(e => console.warn('Autoplay bloqueado:', e));
        });
        return video;
    }

    const img = document.createElement('img');
    img.src = src;
    img.alt = alt || 'Project image';
    img.setAttribute('loading', 'lazy');
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'contain';
    img.style.display = 'block'; // Fix Safari
    return img;
}
