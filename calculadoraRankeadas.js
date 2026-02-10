function calcularNivel(vitorias, derrotas){
    let saldoVitorias = vitorias - derrotas
    let nivel = ""

    if (vitorias < 10) {
        nivel = "Ferro" 
    } else if (vitorias >= 11 && vitorias <= 20){
        nivel = "Bronze"
    } else if (vitorias >= 21 && vitorias <= 50){
        nivel = "Prata"
    }
     
    return nivel
} 

let vitorias = 30
let derrotas = 10 
console.log (calcularNivel(vitorias, derrotas))
