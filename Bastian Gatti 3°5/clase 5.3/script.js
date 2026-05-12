let peso =120, altura =1.90
let imc=peso/(altura*altura)

if(imc<=18,5){
    console.log("bajo peso")
}
else if(imc>=18.5 && imc<25){
    console.log("peso normal");
}
else if(imc>=25 && imc<30){
    console.log("obesidad I");
}
else if(imc>=30 && imc<35){
    console.log("obesidad II");
}
else{
    console.log("obesidad III");
}