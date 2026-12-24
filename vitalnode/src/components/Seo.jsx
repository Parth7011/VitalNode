import { useEffect } from 'react';

const SITE_URL = 'https://vital-node.vercel.app';

const upsertMeta = (selector, attributes, content) => {
    let tag = document.head.querySelector(selector);
    if (!tag) {
        tag = document.createElement('meta');
        Object.entries(attributes).forEach(([key, value]) => tag.setAttribute(key, value));
        document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
};

const upsertCanonical = (href) => {
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
    }
    link.setAttribute('href', href);
};

/**
 * Synchronizes document title, meta description, Open Graph tags, robots directive,
 * and canonical URL for the active route without duplicating static index.html tags.
 */
const Seo = ({ title, description, path = '/', noIndex = false }) => {
    useEffect(() => {
        const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;

        if (title) {
            document.title = title;
            upsertMeta('meta[property="og:title"]', { property: 'og:title' }, title);
            upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, title);
        }

        if (description) {
            upsertMeta('meta[name="description"]', { name: 'description' }, description);
            upsertMeta('meta[property="og:description"]', { property: 'og:description' }, description);
            upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description);
        }

        upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
        upsertMeta('meta[name="robots"]', { name: 'robots' }, noIndex ? 'noindex, nofollow' : 'index, follow');
        upsertCanonical(canonicalUrl);
    }, [title, description, path, noIndex]);

    return null;
};

export default Seo;
