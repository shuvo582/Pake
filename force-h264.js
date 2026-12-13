(function() {
    const originalIsTypeSupported = MediaSource.isTypeSupported;
    MediaSource.isTypeSupported = function(type) {
        if (/vp8|vp9|av01/i.test(type)) {
            return false;
        }
        return originalIsTypeSupported.call(this, type);
    };
})();
