let nota = 0;
let asistencia = 0;

if(nota >=6 && asistencia >=75)
    {
    console.log("Aprobado");
}
else if((nota ==5 || nota ==4) && (asistencia >=75))
    {
    console.log("Recuperatorio");
}
else{
    console.log("desaprobado");
}