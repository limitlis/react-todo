// GIPHY requests need to come straight from the browser (not through the
// /api proxy) and for responses not to be cached.
const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;
const BASE_URL = 'https://api.giphy.com/v1/gifs';

const SEARCH_TERMS = ['just do it', 'do it now', 'you can do it'];

// IDs of Hand-picked GIFs for when there is nothing left to do.
const EMPTY_STATE_GIF_IDS = [
    '26ufnwz3wDUli7GU0',
    'Ql7nwJxM9Yrpm',
    '13d2jHlSlxklVe',
];

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

async function requestGif(path, params, signal) {
    const query = new URLSearchParams({ api_key: API_KEY, ...params });
    const response = await fetch(`${BASE_URL}/${path}?${query}`, { signal });
    if (!response.ok) throw new Error(`GIPHY request failed (${response.status})`);

    const { data } = await response.json();
    return data;
}

const requestRandomGif = (signal) =>
    requestGif('random', { tag: pickRandom(SEARCH_TERMS), rating: 'g' }, signal);

export async function fetchGif(mode, signal) {
    if (!API_KEY) throw new Error('VITE_GIPHY_API_KEY is not set');

    let data;
    if (mode === 'empty') {
        data = await requestGif(pickRandom(EMPTY_STATE_GIF_IDS), {}, signal);
    } else {
        data = await requestRandomGif(signal);
        // A quick check to ensure result doesn't includee items from the curated EMPTY list
        if (EMPTY_STATE_GIF_IDS.includes(data?.id)) {
            data = await requestRandomGif(signal);
        }
    }

    const src = data?.images?.original?.mp4;
    if (!src) throw new Error('GIPHY returned no video');

    return { src, title: data.title || 'Motivational GIF' };
}
