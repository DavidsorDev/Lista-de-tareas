function cargarTareas() {
    const tareas = JSON.parse(localStorage.getItem("tareas") || "[]");
    tareas.forEach(t => {
        const div = $(`
            <div class="area" data-id="${t.id}" style="top:${t.top}px; left:${t.left}px">
                <span class="texto-tarea">${t.texto}</span>
                <div>
                    <button class="editar">Editar</button>
                    <button class="eliminar">Eliminar</button>
                </div>
            </div>
        `);

        $("body").append(div);

        // Hacerla draggable para moverla libremente
        div.draggable({
            containment: "body",
            stop: guardarTareas() // actualizar posición al soltar
        });
    });
}