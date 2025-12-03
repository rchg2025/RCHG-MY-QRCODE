// Admin QR Preview for Manage Dynamic page
(function(){
    function whenQRCodeReady(cb){
        if (typeof window.QRCode !== 'undefined') { cb(); return; }
        var tries = 0; var iv = setInterval(function(){
            if (typeof window.QRCode !== 'undefined') { clearInterval(iv); cb(); }
            else if (++tries > 200) { clearInterval(iv); console.error('QRCode library not loaded'); }
        }, 50);
    }
    function onReady(cb){
        if (document.readyState !== 'loading') cb();
        else document.addEventListener('DOMContentLoaded', cb);
    }

    // Admin QR preview (Short URL)
    onReady(function(){ 
        whenQRCodeReady(function(){
            var box = document.getElementById('mqrg-admin-preview');
            if (!box) {
                console.error('QR preview box not found');
                return;
            }
            var url = mqrgAdminData.shortUrl;
            var currentColor = '#000000';
            
            function renderQR(color) {
                box.innerHTML = '';
                new QRCode(box, { 
                    text: url, 
                    width: 256, 
                    height: 256, 
                    colorDark: color, 
                    colorLight: '#ffffff', 
                    correctLevel: QRCode.CorrectLevel.H 
                });
                currentColor = color;
            }
            
            // Render initial QR
            renderQR(currentColor);
            
            // Color picker
            document.querySelectorAll('.mqrg-color-dot').forEach(function(dot){
                dot.addEventListener('click', function(){
                    var col = this.getAttribute('data-color');
                    renderQR(col);
                });
            });
            
            // Copy button
            var copyBtn = document.getElementById('mqrg-admin-copy');
            if (copyBtn) {
                copyBtn.addEventListener('click', function(e){
                    e.preventDefault();
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(url).then(function() {
                            copyBtn.textContent = 'Copied!';
                            setTimeout(function(){ copyBtn.textContent = 'Copy Short URL'; }, 1500);
                        }).catch(function(err) {
                            console.error('Copy failed:', err);
                        });
                    } else {
                        var tmp = document.createElement('input'); 
                        tmp.value = url; 
                        document.body.appendChild(tmp); 
                        tmp.select(); 
                        document.execCommand('copy'); 
                        document.body.removeChild(tmp);
                        copyBtn.textContent = 'Copied!';
                        setTimeout(function(){ copyBtn.textContent = 'Copy Short URL'; }, 1500);
                    }
                });
            }
            
            // Download button
            var dlBtn = document.getElementById('mqrg-admin-download');
            if (dlBtn) {
                dlBtn.addEventListener('click', function(e){
                    e.preventDefault();
                    var qrCanvas = box.querySelector('canvas');
                    if (qrCanvas) {
                        var w = qrCanvas.width, h = qrCanvas.height;
                        var pad = 40;
                        var newCanvas = document.createElement('canvas');
                        newCanvas.width = w + pad*2;
                        newCanvas.height = h + pad*2;
                        var ctx = newCanvas.getContext('2d');
                        ctx.fillStyle = '#ffffff';
                        ctx.fillRect(0,0,newCanvas.width,newCanvas.height);
                        ctx.drawImage(qrCanvas, pad, pad);
                        var a = document.createElement('a');
                        a.download = 'qr-code-' + Date.now() + '.png';
                        a.href = newCanvas.toDataURL('image/png');
                        a.click();
                    } else {
                        var qrImg = box.querySelector('img');
                        if (!qrImg) return;
                        var img = new Image();
                        img.crossOrigin = 'anonymous';
                        img.onload = function(){
                            var w = img.width, h = img.height;
                            var pad = 40;
                            var newCanvas = document.createElement('canvas');
                            newCanvas.width = w + pad*2;
                            newCanvas.height = h + pad*2;
                            var ctx = newCanvas.getContext('2d');
                            ctx.fillStyle = '#ffffff';
                            ctx.fillRect(0,0,newCanvas.width,newCanvas.height);
                            ctx.drawImage(img, pad, pad);
                            var a = document.createElement('a');
                            a.download = 'qr-code-' + Date.now() + '.png';
                            a.href = newCanvas.toDataURL('image/png'); 
                            a.click();
                        };
                        img.src = qrImg.src;
                    }
                });
            }
        });
    });
})();
