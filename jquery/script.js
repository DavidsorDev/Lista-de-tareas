$(function() {

    cargarTareas();
    //darle funcion al boton de agregar tareas
    $("#agregar-tarea").click(function() {
        //almacena el texto de la nueva tarea
        var nombre = $("#nueva-tarea").val().trim();
        //verifica que no se active si esta vacio
        if (nombre === "") {
            return;
        }
        //se crea un id unico con date para almacenarlo
        const id = Date.now(); // id único
        //se crea el div dinamico como se quiera
        const div = $(`
            <div class="area" data-id="${id}">
                <span class="texto-tarea">${nombre}</span>
                <br>
                <button type="button" class="editar">Editar</button>
                <button type="button" class="eliminar">Eliminar</button>
            </div>
        `);
        //introduce el div dentro del body
        $("body").append(div);

        //hace que se pueda mover la tarea
        div.draggable({
            containment: "window",
            scroll: false,
            stop: function() { guardarTareas(); } // guardar posición al soltar
        });

        //limpia el valor y se guarda
        $("#nueva-tarea").val('');
        guardarTareas();
    });

    //darle funcion al boton de eliminar tareas y que se guarde
    $("body").on("click", ".eliminar", function() {
        $(this).closest(".area").remove();
        guardarTareas();
    });

    //darle funcion al boton de editar tareas
    $("body").on("click", ".editar", function() {
        console.log("Boton de editar clickado");
        //busca el tag con la clase area mas cercana
        var contenedor = $(this).closest(".area");
        //busca la clase texto-area
        var span = contenedor.find(".texto-tarea");
        if (contenedor.find("input").length > 0) return;

        var texto = span.text();
        //pone el input donde esta texto
        var input = $('<input type="text" class="cambiar">').val(texto);
        
        span.replaceWith(input);
        input.focus();
        
        //funcion para guardar el valor con el qeu se cambia el input
        function guardar() {
            //comprobar si funciona
            console.log("guardar ejecutado");
            //se guarda el texto que haya dentro del input para editar y si esta vacio se deja el antiguo
        var nueva = input.val().trim();
        if (nueva === ""){
            nueva = texto;};
        //se reemplaza el input de editar por el span para dejar el post-it
        input.replaceWith($('<span class="texto-tarea">').text(nueva));
            guardarTareas();

        //esto guarda de forma segura el cambio del input
        input.replaceWith(
            $('<span class="texto-tarea">').text(nueva)
        );
        }
        //esto obliga a que se guarde la tarea que se edita con un enter
        input.on("keydown" ,function(e) {
            if (e.which === 13) {
                guardar();
            }
        });
        //quita el foco del input nuevo de editar al terminar
        input.on("blur", function() {
        guardar();
        });
    });

    //esto es para ordenar la lista de arriba hacia abajo como quieras
    // $("#lista-tareas").sortable({
    // placeholder: "ui-state-highlight", // opcional, marca donde se queda la tarea
    // cursor: "move"
    // });

    // $("#lista-tareas").disableSelection(); // evita selección de texto mientras arrastras
});