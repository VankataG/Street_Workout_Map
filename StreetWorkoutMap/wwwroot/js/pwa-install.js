(() => {
    const installButton = document.getElementById("pwa-install");
    const installHelp = document.getElementById("pwa-install-help");
    const standalone = window.matchMedia("(display-mode: standalone)");

    if (standalone.matches || navigator.standalone === true) {
        return;
    }

    let installPrompt;

    installHelp.hidden = "onbeforeinstallprompt" in window;

    window.addEventListener("beforeinstallprompt", event => {
        event.preventDefault();
        installPrompt = event;
        installHelp.hidden = true;
        installButton.hidden = false;
    });

    installButton.addEventListener("click", async () => {
        const prompt = installPrompt;
        installPrompt = undefined;
        installButton.hidden = true;

        if (prompt) {
            try {
                await prompt.prompt();
            } catch {
                installHelp.hidden = false;
            }
        }
    });

    window.addEventListener("appinstalled", () => {
        installPrompt = undefined;
        installButton.hidden = true;
        installHelp.hidden = true;
    });
})();
