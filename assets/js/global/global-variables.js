/*************************************************
##################################################
VARIABLES Y ELEMENTOS DOM DECLARADOS - VERSIÓN 1.0
##################################################
*************************************************/

/*****************************************
    VARIABLES GLOBALES PARA FUNCIONES
*****************************************/
var BOOL_web_loaded = false;

/*****************************************
    NOMBRES DE ELEMENTOS HTML CREADOS
*****************************************/

/* CLASES DE ELEMENTOS DEL MENÚ DE NAVEGACIÓN Y SU SUBMENU */
var CLASS_togicn_menu = ".toggle-menu-button";
var CLASS_topnav_submenu = ".navigation-top-submenu";
var CLASS_topnav_submenu_list = ".navigation-top-submenu-list";
var CLASS_togicn_submenu = ".toggle-submenu";
var CLASS_togicn_parentsm = ".toggle-submenu-parent";

/* CLASES DE ELEMENTOS DEL MENÚ RESPONSIVO DE LA WEB */
var CLASS_responsive_submenu = ".responsive-navigation-submenu";
var CLASS_responsive_submenu_list = ".navigation-responsive-submenu-list";
var CLASS_responsive_togicn_parentsm = ".toggle-responsive-parent-submenu";
var CLASS_responsive_togicn_submenu = ".toggle-responsive-submenu";

/* CLASES DE ELEMENTOS DEL SPINNER O PRELOAD DE LA WEB */
var CLASS_preload_spinner_container = ".spinner-container";
var CLASS_preload_spinner = ".spinner";

/* CARRUSELES DE IMAGENES DE LAS DIFERENTES PAGINAS */
var CLASS_testimonials_carousel = ".testimonials-slider";
var CLASS_proyects_carousel = ".proyects-slider";
var CLASS_clients_carousel = ".clients-slider";
var CLASS_custom_carousel = ".custom-slider";
var CLASS_serviceproyects_slider = ".service-projects-slider";

/* CARRUSELES DE FOTOS DE CADA PROYECTO */
var CLASS_projectphotos_carousel = ".project-photos-slider";

/* GALERIA DE IMAGENES MODERNA Y FILTROS */
var CLASS_seldetzone_gallery_filter =
  ".gallery-filter .filter-selection-details";
var CLASS_togicn_gallery_filter = ".gallery-filter .filter-toggle-icon";
var CLASS_btnitem_gallery_filter = ".gallery-filter .filter-button";
var CLASS_txtselected_gallery_filter = ".gallery-filter .filter-text-value";


/* SELECT LIST MODERNO */
var CLASS_seldetzone_modern_select =
  ".modern-select-list-control .modern-select-list-details";

/* CONTENEDOR DE IMAGENES DE SERVICIOS DE LA HOMEPAGE */
var CLASS_container_service_img = ".services-section .container-service-image";

/*****************************************
    ELEMENTOS DOM CREADOS
*****************************************/

// PRELOAD CONTAINER ELEMENT
var preload_spinner_container_element = $(CLASS_preload_spinner_container);

// CARRUSELES DEL SITIO WEB
var testimonials_carousel = $(CLASS_testimonials_carousel);
var proyects_carousel = $(CLASS_proyects_carousel);
var clients_carousel = $(CLASS_clients_carousel);
var serviceproyects_carousel = $(CLASS_serviceproyects_slider);
var projectsphotos_carousel = $(CLASS_projectphotos_carousel);
