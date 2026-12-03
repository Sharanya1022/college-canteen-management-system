/*
 * Compatibility adapter for the original project.
 * The original pages use localStorage. This adapter keeps those pages and their
 * JavaScript behaviour intact while persisting application data in MySQL via PHP.
 */
(function () {
    'use strict';
    const endpoint = new URL('storage.php', document.currentScript.src).href;
    const sharedKeys = new Set(['users', 'menuItems', 'orders', 'initialized']);
    const cache = new Map();

    function request(action, key, value) {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', endpoint, false); // Synchronous to preserve the original localStorage API.
        xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        xhr.send(JSON.stringify({ action, key, value }));
        if (xhr.status < 200 || xhr.status >= 300) {
            throw new Error('Could not contact the PHP backend. Check Apache, MySQL and the database setup.');
        }
        let result;
        try { result = JSON.parse(xhr.responseText); }
        catch (_) { throw new Error('Invalid response from PHP backend.'); }
        if (result.error) throw new Error(result.error);
        return result;
    }

    const phpStorage = {
        getItem(key) {
            key = String(key);
            const result = request('get', key);
            if (result.value === null || typeof result.value === 'undefined') return null;
            cache.set(key, String(result.value));
            return String(result.value);
        },
        setItem(key, value) {
            key = String(key); value = String(value);
            request('set', key, value);
            cache.set(key, value);
        },
        removeItem(key) {
            key = String(key);
            request('remove', key);
            cache.delete(key);
        },
        clear() {
            request('clear', '*');
            cache.clear();
        },
        key(index) {
            const result = request('keys', '');
            return result.keys[index] ?? null;
        },
        get length() {
            return request('keys', '').keys.length;
        }
    };

    try {
        Object.defineProperty(window, 'localStorage', {
            configurable: true,
            get: function () { return phpStorage; }
        });
    } catch (e) {
        console.error('Unable to connect the original frontend to PHP storage:', e);
    }
})();
