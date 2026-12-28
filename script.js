window.addEventListener('load', function () {
    var status = document.getElementById('status-msg');

    if (window.applicationCache) {
        var cache = window.applicationCache;

        cache.addEventListener('downloading', function () {
            status.textContent = 'Caching Offline Files... Please Wait';
        }, false);

        cache.addEventListener('progress', function (e) {
            if (e.lengthComputable) {
                var percent = Math.round((e.loaded / e.total) * 100);
                status.textContent = 'Caching Offline: ' + percent + '%';
            }
        }, false);

        cache.addEventListener('cached', function () {
            status.textContent = 'Cache Complete! Turn off Internet & reopen browser.';
        }, false);

        cache.addEventListener('updateready', function () {
            cache.swapCache();
            status.textContent = 'Cache Updated! Ready for Offline Use.';
        }, false);

        cache.addEventListener('noupdate', function () {
            status.textContent = 'Ready (Offline Mode Active)';
        }, false);

        cache.addEventListener('error', function () {
            status.textContent = 'Ready (Running from local cache)';
        }, false);
    } else {
        status.textContent = 'Ready!';
    }
});