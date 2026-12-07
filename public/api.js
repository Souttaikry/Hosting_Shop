// Shows the real server/database error instead of failing silently
(function () {
    const origFetch = window.fetch.bind(window);
    window.fetch = async function (url, opts) {
        try {
            const res = await origFetch(url, opts);
            if (!res.ok && String(url).startsWith('/api')) {
                let msg = res.status + ' ' + res.statusText;
                try { const j = await res.clone().json(); if (j.error) msg = j.error; } catch (e) {}
                alert('Save/load failed: ' + msg);
            }
            return res;
        } catch (e) {
            alert('Cannot reach server: ' + e.message);
            throw e;
        }
    };
})();
