let votos = { JavaScript: 0, Python: 0, "C++": 0, Otro: 0 }

document.getElementById("botonVotar").addEventListener("click", () => {
    let seleccionado = document.querySelector('input[name="lenguaje"]:checked')
    if (!seleccionado) return
    let opcion = seleccionado.value
    votos[opcion]++
    document.getElementById("formulario").reset()
    document.getElementById("botonVotar").disabled = true
    mostrarResultados()
})

function mostrarResultados() {
    let total = Object.values(votos).reduce((a, b) => a + b, 0)
    let tabla = ""
    for (let lenguaje in votos) {
        let porcentaje = total === 0 ? 0 : ((votos[lenguaje] / total) * 100).toFixed(2)
        tabla += `<tr><td>${lenguaje}</td><td>${votos[lenguaje]}</td><td>${porcentaje}%</td></tr>`
    }
    document.getElementById("resultados").innerHTML = tabla
}
