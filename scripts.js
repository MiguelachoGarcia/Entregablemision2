let navidadActivo = false; // estado inicial

function cambiarColorTexto() {
    const boton = document.querySelector(".boton-navideno");
    const banner = document.querySelector(".imagen"); 
    const topbar = document.querySelector(".topbar"); // tu top bar

    if (!navidadActivo) {
        // Activar modo navideño
        document.body.style.backgroundColor = "#c62828"; 
        document.body.style.color = "white"; 
        document.body.style.fontFamily = "'Poppins', cursive"; 
        banner.src = "BannerNavidad.png"; 

        // Cambiar topbar
        topbar.style.backgroundColor = "#2e7d32"; // verde navideño
        topbar.innerText = "🎄 ¡Feliz Navidad! 🎁"; 
        topbar.style.fontFamily = "'Cursive', sans-serif"; // tipografía más festiva
        topbar.style.color = "white"; // texto blanco

        boton.innerText = "Desactivar modo Navideño 🎄";
        navidadActivo = true;
    } else {
        // Volver al modo normal
        document.body.style.backgroundColor = "rgb(139, 224, 144)"; 
        document.body.style.color = "black"; 
        document.body.style.fontFamily = "'Poppins', sans-serif"; 
        banner.src = "Banner.png"; 

        // Restaurar topbar
        topbar.style.backgroundColor = "#007bff"; // color original
        topbar.innerText = "🎉 Envío gratis por compras mayores a $100.000 🎁";
        topbar.style.fontFamily = "'Poppins', sans-serif";
        topbar.style.color = "white";

        boton.innerText = "Activar modo Navideño 🎅";
        navidadActivo = false;
    }
}