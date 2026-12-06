import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

export function renderMarkdown(content) {
    const rawHtml = marked.parse(content);
    return sanitizeHtml(rawHtml, {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
        allowedAttributes: {
            ...sanitizeHtml.defaults.allowedAttributes,
            img: ['src', 'alt',],
        },
    });
}

const images = import.meta.glob(
    '/src/assets/images/*.{jpeg,jpg,png,webp,avif}',
    { eager: true }
);

export function getImage(path) {
    if (!path) return null;
    const image = images[`/${path}`]?.default;
    if (!image) {
        console.warn(`getImage: no image found for "${path}"`);
        return null;
    }
    return image;
}