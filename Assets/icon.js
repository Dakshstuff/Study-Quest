// icon.js — dynamic favicon generator, theme-aware
function generateIconDataUri(bg, fg) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480">
        <rect width="480" height="480" rx="105" fill="${bg}"/>
        <text x="50%" y="57%" text-anchor="middle" dominant-baseline="middle"
              font-family="Helvetica, Arial, sans-serif" font-weight="900"
              font-size="320" letter-spacing="-14"
              fill="${fg}" stroke="${fg}" stroke-width="6" paint-order="stroke fill">SQ</text>
    </svg>`;
    return `data:image/svg+xml;base64,${btoa(svg)}`;
}

function updateFavicon(bg, fg) {
    let link = document.querySelector('link[rel="icon"]');
    if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
    }
    link.type = 'image/svg+xml';
    link.href = generateIconDataUri(bg, fg);
}