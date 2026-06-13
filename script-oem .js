let miSwiper;

function guardarNota(){
    const titulo = document.getElementById("titulo").value.trim;
    const contenido = CKEDITOR.instances.editor.getData();

    if(titulo){
        localStorage.setItem(titulo, contenido);
        alert("Se guardó la hoja correctamente");
    } else {
        alert("Agregar el título de la hoja");
    }
}

function cargarNota(){
    const titulo = document.getElementById("titulo").value;
    const contenido = localStorage.getItem(titulo);

    if(contenido){
        CKEDITOR.instances.editor.setData(contenido);
    } else {
        alert("Esta hoja no existe");
    }
}

function generarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'pt', 'a4');

    const titulo = document.getElementById("titulo").value;
    const contenido = CKEDITOR.instances.editor.getData();

    // CORREGIDO: Ahora verifica si está vacío correctamente
    if (!contenido) {
        alert("No hay contenido existente");
        return;
    }

    const elemento = document.createElement('div');
    elemento.innerHTML = `<h1>${titulo}</h1>` + contenido;
    elemento.style.width = '500px';
    elemento.style.padding = '20px';
    elemento.style.color = 'black';
    elemento.style.backgroundColor = 'white';

    doc.html(elemento, {
        callback: function (doc) {
            doc.save(`${titulo}.pdf`);
        },
        margin: [40, 40, 40, 40],
        autoPaging: 'text',
        x: 0,
        y: 0,
        width: 520,
        windowWidth: 650
    });
}

function cargarLibro(){
    const contenedor = document.getElementById("contenedor-slides");
    const seccionLibro = document.getElementById("seccion-libro");
    
    contenedor.innerHTML = "";

    // CORREGIDO: Añadidas llaves para que el return no rompa la función siempre
    if(localStorage.length === 0) {
        alert("No hay notas guardadas para mostrar.");
        return; 
    }

    for (let i = 0; i < localStorage.length; i++) {
        let titulo = localStorage.key(i);
        let contenido = localStorage.getItem(titulo);

        const slide = document.createElement("div");
        slide.className = "swiper-slide";
        slide.innerHTML = `
            <div class="hoja-libro">
                <h1>${titulo}</h1>
                <hr>
                <div class="contenido-hoja">${contenido}</div>
            </div>`;
        contenedor.appendChild(slide);
    } 
    
    // Ahora sí se mostrará la sección
    seccionLibro.style.display = "block";

    if (miSwiper) miSwiper.destroy();
    
    miSwiper = new Swiper('.swiper', {
        loop: false,
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        effect: 'coverflow', 
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
        },
    });

    seccionLibro.scrollIntoView({ behavior: 'smooth' });
}

function cerrarLibro(){
    document.getElementById("seccion-libro").style.display = "none";
}