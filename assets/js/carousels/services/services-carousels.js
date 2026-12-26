/************************************************
#################################################
CARRUSELES DE IMAGENES / ELEMENTOS - VERSIÓN 1.0
#################################################
************************************************/

var architecture_slider;

/* CARRUSEL DE PROYECTOS RELACIONADOS - PÁGINA ARQUITECTURA */

if (architecture_carousel.length != 0) {
  architecture_slider = tns({
    container: CLASS_architecture_carousel,
    items: 1,
    mouseDrag: true,
    center: true,
    controls: false,
    controlsPosition: "bottom",
    controlsText: ["<", ">"],
    nav: true,
    navPosition: "bottom",
    speed: 1000,
    autoplay: false,
    autoplayTimeout: 2000,
    autoplayButton: false,
    autoplayButtonOutput: false,
    freezable: false,
    loop: true,
    gutter: 10,
  });
}