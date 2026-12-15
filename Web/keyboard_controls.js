async function activarModoInmersivo() {
    try {
        await document.documentElement.requestFullscreen();

        if (navigator.keyboard?.lock) {
            await navigator.keyboard.lock(["KeyW"]);
        }

        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}