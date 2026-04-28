// Inicializar DataTables cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
  // Inicializar DataTables en la tabla con id "tablaElementos"
  $('#tablaElementos').DataTable({
    language: {
      url: '//cdn.datatables.net/plug-ins/1.13.7/i18n/es-ES.json'
    },
    paging: true,
    pageLength: 10,
    searching: true,
    ordering: true,
    info: true,
    lengthChange: true
  });
});
