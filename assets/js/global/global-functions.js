/**********************************************
###############################################
VARIABLES DE RUTA DEL SISTEMA - VERSIÓN 1.0        
###############################################
**********************************************/

var pathname = window.location.pathname;
var data_path = pathname.split("/");
var root_path = "/" + data_path[1] + "/";
var url_value = window.location.href;
var page_name = get_pagename(url_value);

/*****************************************
##########################################
FUNCIONES GLOBALES DE LA WEB - VERSIÓN 1.0
##########################################
*****************************************/

/**** FUNCIÓN PARA OBTENER EL NOMBRE DE LA PÁGINA ****/

function get_pagename(url_value) {
  var index = url_value.lastIndexOf("/") + 1;
  var filenameWithExtension = url_value.substr(index);
  var filename = filenameWithExtension.split(".")[0];
  return filename;
}

/**** FUNCIÓN PARA INICIAR SPINNER DE CARGA DE LA WEB ****/

function init_preload_spinner(
  preload_spinner_container_element,
  load_spinner = true,
) {
  if (load_spinner) {
    preload_spinner_container_element.removeClass("display-none");

    setTimeout(() => {
      preload_spinner_container_element.addClass("hide-spinner");

      preload_spinner_container_element.removeClass("show-spinner");

      setTimeout(() => {
        BOOL_web_loaded = true;

        preload_spinner_container_element.addClass("display-none");
      }, 300);
    }, 300);
  }
}

/**** FUNCION PARA ABRIR / CERRAR SUBMENU TOPBAR ****/

function toggle_submenu_topbar(submenu_list_element) {
  let submenu_list_visible = submenu_list_element.is(":visible");
  let toggle_submenu_button = submenu_list_element.prev();
  let toggle_submenu_icon = toggle_submenu_button.children();

  if (submenu_list_visible === false) {
    // si el submenú esta oculto - se muestra
    submenu_list_element.removeClass("display-none");
    submenu_list_element.addClass("display-grid");
    submenu_list_element.addClass("grid-row-1");

    toggle_submenu_icon.removeClass("fa-chevron-down");
    toggle_submenu_icon.addClass("fa-chevron-up");

    toggle_submenu_icon.addClass("animation-rotation");
  } else if (submenu_list_visible === true) {
    // si el submenú esta visible - se oculta

    submenu_list_element.addClass("display-none");

    setTimeout(() => {
      submenu_list_element.removeClass("display-grid");
      submenu_list_element.removeClass("grid-row-1");
    }, 500);

    toggle_submenu_icon.addClass("fa-chevron-down");
    toggle_submenu_icon.removeClass("fa-chevron-up");

    toggle_submenu_icon.addClass("animation-rotation");
  }

  setTimeout(() => {
    toggle_submenu_icon.remove("animation-rotation");
  }, 500);
}

/**** FUNCION PARA MOSTRAR SUBMENU TOPBAR ****/

function show_submenu_list(submenu_list_element) {
  submenu_list_element.removeClass("display-none");
  submenu_list_element.addClass("display-grid");
  submenu_list_element.addClass("grid-row-1");
}

/**** FUNCION PARA OCULTAR SUBMENU TOPBAR ****/

function hide_submenu_list(submenu_list_element) {
  let toggle_submenu_button = submenu_list_element.prev();
  let toggle_submenu_icon = toggle_submenu_button.children();

  submenu_list_element.addClass("display-none");

  setTimeout(() => {
    submenu_list_element.removeClass("display-grid");
    submenu_list_element.removeClass("grid-row-1");
  }, 500);

  toggle_submenu_icon.addClass("fa-chevron-down");
  toggle_submenu_icon.removeClass("fa-chevron-up");

  toggle_submenu_icon.addClass("animation-rotation");

  setTimeout(() => {
    toggle_submenu_icon.remove("animation-rotation");
  }, 500);
}

/**** FUNCION DINAMICA - OCULTAR DINAMICAMENTE EL SUBMENU LIST MEDIANTE EVENTOS MOUSEENTER, MOUSELEAVE Y CLICK ****/

var hide_topbar_submenu_list = function () {
  var timeout = null;

  var clear_time_out = function () {
    clearTimeout(timeout);
    timeout = null;
  };

  $(CLASS_topnav_submenu)
    // EVENTO: CUANDO SALE EL MOUSE - TOP NAVIGATION SUBMENU
    .on("mouseleave", function () {
      let navtop_submenu = $(this);
      let submenu_list = navtop_submenu.children().last();
      let submenu_list_visible = submenu_list.is(":visible");

      clear_time_out();

      if (submenu_list_visible === true) {
        timeout = setTimeout(function () {
          hide_submenu_list(submenu_list);
          timeout = null;
        }, 500);
      }
    })
    // EVENTO: CUANDO SALE EL MOUSE - TOP NAVIGATION SUBMENU LIST
    .on("mouseleave", CLASS_topnav_submenu_list, function () {
      let submenu_list = $(this);
      let submenu_list_visible = submenu_list.is(":visible");

      clear_time_out();

      if (submenu_list_visible === true) {
        timeout = setTimeout(function () {
          hide_submenu_list(submenu_list);
          timeout = null;
        }, 500);
      }
    })
    // EVENTO: CUANDO ENTRA EL MOUSE - TOP NAVIGATION SUBMENU LIST
    .on("mouseenter", CLASS_topnav_submenu_list, function () {
      clear_time_out();
    })
    // EVENTO: CLICK A BOTON - TOOGLE ICON PARA ABRIR SUBMENU LIST TOP BAR NAV
    .on("click", CLASS_togicn_submenu, function () {
      let tooglesm_elem = $(this);
      let submenu_list = tooglesm_elem.next();

      clear_time_out();

      toggle_submenu_topbar(submenu_list);
    });
};

/**** FUNCION PARA MOSTRAR / OCULTAR MENU RESPONSIVO ****/

function toggle_responsive_menu() {
  let lista_menu_qs = document.querySelector(".top-menu-responsive");
  let toggle_icon = document.querySelector(".toggle-menu-button");

  let status_lstmenu = document.querySelector(".top-menu-responsive.show-menu");

  if (status_lstmenu != null) {
    // SI ESTA VISIBLE - SE OCULTA

    lista_menu_qs.classList.add("hide-menu");

    setTimeout(() => {
      lista_menu_qs.classList.remove("show-menu");
    }, 500);
    toggle_icon.classList.add("menu-anim-rotation");
  } else {
    // SI ESTA OCULTO - SE MUESTRA

    lista_menu_qs.classList.remove("hide-menu");

    lista_menu_qs.classList.add("show-menu");

    toggle_icon.classList.add("menu-anim-rotation");
  }

  setTimeout(() => {
    toggle_icon.classList.remove("menu-anim-rotation");
  }, 500);
}

/**** FUNCION PARA ABRIR / CERRAR SUBMENU DE MENU RESPONSIVO ****/

function toggle_responsive_submenu(submenu_list_element) {
  let submenu_list_visible = submenu_list_element.is(":visible");
  let toggle_submenu_button = submenu_list_element.prev();
  let toggle_submenu_icon = toggle_submenu_button.children();

  if (submenu_list_visible === false) {
    // si el submenú esta oculto - se muestra

    submenu_list_element.removeClass("display-none");
    submenu_list_element.addClass("display-grid");
    submenu_list_element.addClass("grid-row-1");

    toggle_submenu_icon.removeClass("fa-chevron-down");
    toggle_submenu_icon.addClass("fa-chevron-up");

    toggle_submenu_icon.addClass("animation-rotation");
  } else if (submenu_list_visible === true) {
    // si el submenú esta visible - se oculta

    submenu_list_element.addClass("display-none");

    setTimeout(() => {
      submenu_list_element.removeClass("display-grid");
      submenu_list_element.removeClass("grid-row-1");
    }, 250);

    toggle_submenu_icon.addClass("fa-chevron-down");
    toggle_submenu_icon.removeClass("fa-chevron-up");

    toggle_submenu_icon.addClass("animation-rotation");
  }

  setTimeout(() => {
    toggle_submenu_icon.remove("animation-rotation");
  }, 250);
}

/**** FUNCION PARA ABRIR / CERRAR LISTA DE FILTRO DE GALERIA DE IMAGENES  
      FUNCION PARA ABRIR / CERRAR LISTA DE SELECT MODERNO           ****/

function toggle_select_list(
  select_list_element,
  icon_change_animation_pos = "up",
  css_apllyto_activeselect = false,
) {
  let select_list_visible = select_list_element.is(":visible");
  let select_list_details_elem = select_list_element.prev();
  let toggle_select_icon = select_list_details_elem.children().last().children();
  let DEF_icon_change_animation = "fa-chevron-down";

  if (icon_change_animation_pos == "up") {
    DEF_icon_change_animation = "fa-chevron-up";
  } else if (icon_change_animation_pos == "left") {
    DEF_icon_change_animation = "fa-chevron-left";
  }

  isFALSE_apllyCSS_selectlist =
    css_apllyto_activeselect == false || css_apllyto_activeselect == "false"
      ? true
      : false;

  if (select_list_visible === false) {
    // MOSTRAR

    if (!isFALSE_apllyCSS_selectlist) {
      select_list_details_elem.addClass(css_apllyto_activeselect);
      select_list_element.addClass(css_apllyto_activeselect);
    }

    select_list_element.removeClass("hide-list");
    select_list_element.removeClass("display-none");
    select_list_element.addClass("display-grid");

    toggle_select_icon.removeClass("fa-chevron-down");
    toggle_select_icon.addClass(DEF_icon_change_animation);

    toggle_select_icon.addClass("animation-rotation");
  } else if (select_list_visible === true) {
    // OCULTAR

    if (!isFALSE_apllyCSS_selectlist) {
      select_list_details_elem.removeClass(css_apllyto_activeselect);
      select_list_element.removeClass(css_apllyto_activeselect);
    }

    setTimeout(() => {
      select_list_element.removeClass("display-grid");
      select_list_element.addClass("display-none");
    }, 250);

    select_list_element.addClass("hide-list");

    toggle_select_icon.addClass("fa-chevron-down");
    toggle_select_icon.removeClass(DEF_icon_change_animation);

    toggle_select_icon.addClass("animation-rotation");
  }

  setTimeout(() => {
    toggle_select_icon.remove("animation-rotation");
  }, 250);
}

/**** FUNCION APLICAR FILTRO DE LISTA - GALERIA DE IMAGENES ****/

function aplly_gallery_filter(gallery_filter_button) {
  let class_selected = "filter-selected";
  let class_txtselected = ".filter-text-value";
  let value_selected = gallery_filter_button.html();
  let list_element = gallery_filter_button.parent();
  // ENCONTRAR EL ELEMENTO QUE ALMACENA Y MUESTRA EL TEXTO EL ITEM SELECCIONADO
  let txt_selected_elem = gallery_filter_button
    .parent()
    .prev()
    .find(class_txtselected);
  // REMOVER A TODOS LOS ITEMS DE LA LISTA LA CLASE SELECTED
  $(CLASS_btnitem_gallery_filter).removeClass(class_selected);
  gallery_filter_button.addClass(class_selected);
  // ACTUALIZAR EL TEXTO DEL FILTRO SELECCIONADO
  txt_selected_elem.html(value_selected);
  // CERRAR LA LISTA DE FILTRO
  toggle_gallery_filter(list_element);
}

/**** FUNCION PARA COPIAR CONTENIDO HTML A OTRA SECCIÓN VISIBLE EN MOBILES ****/

function copyHTML_to_mobileelem(objective_class_element) {
  let element_from_copy = $(objective_class_element + ".desktop-only");
  let element_to_paste = $(objective_class_element + ".mobile-only");
  let html_element_from_copy = element_from_copy.html();
  let comparator_status = false;

  const objective_observer = new IntersectionObserver(
    (elements, objective_observer) => {
      elements.forEach((elem) => {
        if (
          elem.isIntersecting &&
          element_to_paste.is(":visible") &&
          !element_from_copy.is(":visible")
        ) {
          element_to_paste.html(html_element_from_copy);
          comparator_status = true;
        } else if (
          !element_to_paste.is(":visible") &&
          element_from_copy.is(":visible")
        ) {
          element_to_paste.html("");
          comparator_status = false;
        }
      });
    },
    {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    },
  );

  const elements_to_observe = document.querySelectorAll(
    objective_class_element + ".mobile-only",
  );

  elements_to_observe.forEach((elem) => {
    objective_observer.observe(elem);
  });
}
