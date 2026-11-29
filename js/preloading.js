
const preloader = document.getElementById("preloader");

function hidePreloader() {

    if (preloader) {
        preloader.classList.add("hidden");
    }

}


// QUANDO A PÁGINA TERMINAR DE CARREGAR

async function finishLoading() {

    if (document.fonts) {
        await document.fonts.ready;
    }

    hidePreloader();

}


if (document.readyState === "complete") {

    finishLoading();

} else {

    window.addEventListener(
        "load",
        finishLoading,
        { once: true }
    );

}


// LIMITE DE SEGURANÇA

setTimeout(hidePreloader, 8000);
