// Efecto de rotación y brillo para el símbolo Om basado en el scroll de la página
window.addEventListener('scroll', () => {
    const omSymbol = document.getElementById('omSymbol');
    
    // Guardamos la posición del scroll
    const scrollPos = window.scrollY;
    
    // Hace que gire un grado por cada 4px de deslizamiento
    const rotation = scrollPos / 4; 
    
    // Aumenta sutilmente la opacidad/brillo a medida que baja (máximo 0.12)
    const currentOpacity = Math.min(0.04 + (scrollPos / 5000), 0.12);
    
    // Aplicamos los cambios visuales sobre el elemento
    omSymbol.style.transform = `translateY(-50%) rotate(${rotation}deg)`;
    omSymbol.style.color = `rgba(186, 150, 219, ${currentOpacity})`;
});

// Función interactiva base para cuando se toca un servicio en el menú
function seleccionarServicio(nombreServicio) {
    console.log("Servicio seleccionado: " + nombreServicio);
}