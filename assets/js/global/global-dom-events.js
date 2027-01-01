/***************************************************
####################################################
EVENTOS DE ELEMENTOS DOM HTML GLOBALES - VERSIÓN 1.0
####################################################
****************************************************/

$(document).ready(function () {
  /**** EJECUTAR LLAMADO DE FUNCIONES REQUERIDAS DURANTE LA CARGA DE LA WEB ****/

  load_startup_functions();

  /**** FUNCIÓN QUE LLAMA TODAS LAS FUNCIONES REQUERIDAS DURANTE LA CARGA DE LA WEB ****/

  function load_startup_functions() {
    // INICIAR PRELOAD [SPINNER DE CARGA] DE LA WEB
    init_preload_spinner(preload_spinner_container_element, false);
    // OBSERVADOR PARA COPIAR HTML A ELEMENTOS MÓBILES DINÁMICOS
    copyHTML_to_mobileelem(".block-information");
  }

  // FUNCIÓN: OCULTAR DINAMICAMENTE EL SUBMENU LIST MEDIANTE EVENTOS MOUSEENTER, MOUSELEAVE Y CLICK

  hide_topbar_submenu_list();

  // EVENTO: CLICK A BOTON - TOOGLE ICON PARA ABRIR SUBMENU DE MENU RESPONSIVO

  $(CLASS_responsive_togicn_submenu).on("click", function () {
    var tooglesm_elem = $(this);
    var submenu_list = tooglesm_elem.next();

    toggle_responsive_submenu(submenu_list);
  });

  // EVENTO: CLICK A BOTON - TOOGLE ICON PARA ABRIR MENÚ PRINCIPAL RESPONSIVO (TOPBAR)

  $(CLASS_togicn_menu).on("click", function () {
    toggle_responsive_menu();
  });

  // EVENTO: CLICK A BOTON - TOOGLE ICON DEL FILTRO PARA GALERIA DE IMAGENES / SELECT MODERNO

  $(CLASS_seldetzone_gallery_filter + "," + CLASS_seldetzone_modern_select).on(
    "click",
    function () {
      var tooglezone_elem = $(this);
      var icon_change_pos = tooglezone_elem.attr("js-icon-change-pos");
      var select_active_class = tooglezone_elem.attr("js-active-change");
      var select_icon_list_elem = tooglezone_elem.children().last();
      var select_list_items_elem = tooglezone_elem.next();
      if (select_icon_list_elem.is(":visible")) {
        toggle_select_list(select_list_items_elem, icon_change_pos, select_active_class);
      }
    },
  );

  // EVENTO: CLICK A BOTON - ELEMENTO DE LISTA DE FILTRO PARA GALERIA DE IMAGENES

  $(CLASS_btnitem_gallery_filter).on("click", function () {
    var tooglefgi_elem = $(this);
    aplly_gallery_filter(tooglefgi_elem);
  });
});
