let numero1 = 56
let numero2 = 98
let numero3 = 92
if(numero1 > numero2){
    numero1masgrande=true
}
else{
    numero1masgrande=false
}
if(numero2 > numero3){
    numero2masgrande=true
}
else{
    numero2masgrande=false
}
if(numero3 > numero1){
    numero3masgrande=true
}
if(numero1masgrande==true){
    console.log("El numero 1 es el mas grande");
}
else if(numero2masgrande==true){
    console.log("El numero 2 es el mas grande");
}
else if(numero3masgrande==true){
    console.log("El numero 3 es el mas grande");
}
