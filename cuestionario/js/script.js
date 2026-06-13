let arrastre


document.querySelectorAll('.pregunta').forEach(p =>{

    p.addEventListener('dragstart', e=>{
        arrastre = p
    })
})

document.querySelectorAll('.respuesta').forEach(s =>{
    s.addEventListener('dragover', e=>{
        e.preventDefault()
        s.classList.add('over')
    })

    s.addEventListener('dragleave', e=>{
        s.classList.remove('over')

    })

    s.addEventListener('drop', e=>{
        s.classList.remove('over')
        if(!s.querySelector('.pregunta')){
            s.appendChild(arrastre)
        }
    })
})


function calcularNota(){
    let nota=0

    document.querySelectorAll('.respuesta').forEach(s =>{
        const pieza = s.querySelector('.pregunta')

        if(pieza && pieza.dataset.respuesta === s.dataset.correcto){
            nota++
        }
    })

document.getElementById('resultado').innerHTML = `acertaste ${nota}/10 `


}
document.getElementById("resultado").style.color = "#39ff14";
document.getElementById("resultado").style.textShadow = "0 0 10px #39ff14";
