function guardarPersonas() {
    let nombre = document.getElementById('id_nombre').value;
    let apellido = document.getElementById('id_apellido').value;

    let areaNombre = document.getElementById('id_areanombres');
    let areaApellido = document.getElementById('id_areaapellidos');

    areaNombre.value += nombre + "\n";
    areaApellido.value += apellido + "\n";

    document.getElementById('id_nombre').value = "";
    document.getElementById('id_apellido').value = "";
}
