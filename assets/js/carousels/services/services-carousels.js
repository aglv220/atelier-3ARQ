/************************************************
#################################################
CARRUSELES DE IMAGENES / ELEMENTOS - VERSIÓN 1.0
#################################################
************************************************/

var serviceproyects_slider;

/* CARRUSEL DE PROYECTOS RELACIONADOS - PÁGINAS DE SERVICIOS */

if (serviceproyects_carousel.length != 0) {
  serviceproyects_slider = tns({
    container: CLASS_serviceproyects_slider,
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