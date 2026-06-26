// Gestionarea ecranului de Login cu tranziție smooth
function handleLogin() {
    const emailInput = document.getElementById('login-email').value;
    
    if (!emailInput.trim() || !emailInput.includes('@')) {
        alert("Te rog introdu o adresă de email validă!");
        return;
    }

    const loginScreen = document.getElementById('login-screen');
    const studioScreen = document.getElementById('studio-screen');

    // Fading out ecran login
    loginScreen.style.opacity = '0';
    loginScreen.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        loginScreen.classList.add('hidden');
        
        // Fading in ecran studio în mod fluid
        studioScreen.classList.remove('hidden');
        // Mic delay pentru a declanșa tranziția CSS de opacitate
        setTimeout(() => {
            studioScreen.style.opacity = '1';
            studioScreen.classList.add('pointer-events-auto');
        }, 50);
    }, 500);
}

// Generarea AI în iframe
function generateMagic() {
    const promptValue = document.getElementById('ai-prompt').value;
    const iframe = document.getElementById('live-preview');
    const status = document.getElementById('preview-status');
    
    if (!promptValue.trim()) {
        alert("Introdu o idee pentru ca AI-ul să poată crea codul!");
        return;
    }

    status.innerText = "Se generează...";
    status.classList.add('text-cyan-400');

    iframe.srcdoc = `
        <style>
            body { background: #060910; color: #22d3ee; font-family: sans-serif; display: flex; justify-content: center; align-items: center; height: 80vh; margin: 0; }
            .spinner { border: 2px solid rgba(34, 211, 238, 0.1); border-top: 2px solid #22d3ee; border-radius: 50%; width: 24px; height: 24px; animation: spin 0.8s linear infinite; }
            @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        </style>
        <div class="spinner"></div>
    `;

    setTimeout(() => {
        status.innerText = "Live Preview";
        status.classList.remove('text-cyan-400');

        iframe.srcdoc = `
            <!DOCTYPE html>
            <html>
            <head>
                <script src="https://cdn.tailwindcss.com"></script>
            </head>
            <body class="bg-[#0b0f19] text-gray-200 p-6 flex flex-col items-center justify-center min-h-screen text-center">
                <div class="bg-white/5 border border-white/10 p-6 rounded-[24px] max-w-xs shadow-xl backdrop-blur-md">
                    <div class="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto mb-3"></div>
                    <h1 class="text-lg font-bold mb-1">UI Mobil Activat</h1>
                    <p class="text-xs text-gray-400">Am adaptat ideea ta: "${promptValue}" într-un format complet fluid pentru ecranul telefonului.</p>
                </div>
            </body>
            </html>
        `;
    }, 1500);
}

function deployToGithub() {
    alert("Proiectul tău este compilat și trimis direct către GitHub Pages! Link-ul va fi activ în câteva secunde.");
}
