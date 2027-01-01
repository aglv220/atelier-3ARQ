/************************************************
#################################################
CARRUSELES DE IMAGENES / ELEMENTOS - VERSIÓN 1.0
#################################################
************************************************/

var project_photos_slider;

/* CARRUSEL DE FOTOS DEL PROYECTO */

if (projectsphotos_carousel.length != 0) {
  project_photos_slider = tns({
    container: CLASS_projectphotos_carousel,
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