/*****************************************
##########################################
FUNCIONES PARA LA HOME-PAGE - VERSIÓN 1.0
##########################################
*****************************************/

/* FUNCION - CLICK - REDIRECCIONAR A LA PAGINA DE SERVICIO ESPECIFICADA EN EL ATRIBUTO JS-REDIRECT */

$(CLASS_container_service_img).on("click", function () {
  var c_servimg_elem = $(this);
  var url_servimg_elem = c_servimg_elem.attr("js-redirect");
  window.location.href = root_path + url_servimg_elem;
  // VERSIÓN PARA TEMA DE WORDPRESS
  //window.location.href = url_servimg_elem;
});
