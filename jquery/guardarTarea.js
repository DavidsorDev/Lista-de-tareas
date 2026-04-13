function guardarTareas() {
    const tareas = [];

    $(".area").each(function() {
        const tarea = $(this);
        tareas.push({
            id: tarea.data("id"),
            texto: tarea.find(".texto-tarea").text(),
            top: tarea.offset().top,
            left: tarea.offset().left
        });
    });

    localStorage.setItem("tareas", JSON.stringify(tareas));
}