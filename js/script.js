//2. Mensaje en consola
console.log("Hola desde un Script en el cuerpo del HTML");

//3. Variables
let nombre ="carros";
const PI = 3.1416
var edad = 25

console.log("Nombre: " + nombre + ", Edad: " + edad);
console.log("Valore de PI: ", PI);


//4. Funciones con eventos ONCLICK
function saludar(){
    alert("Hola estudiante");
}

//6 Ejercicio practico
function leer_fondo(){
    var color = document.getElementById("color").value;
    document.body.style.backgroundColor = color;
}

function color_aleatorio(){
    let r = rand(1, 255);
    let g = rand(0, 255);
    let b = rand(0, 255);
    console.log(`rgb(${r}, ${g}, ${b})`);

    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
}

function rand(min, max){
    return Math.floor(Math.random()*max);
}

//Hacer una calculadora basica +,-,/,*
var resultado = 0;
function sumar(){

    var num = valor();
    resultado += num;
    mostrar();
}

function restar(){

    var num = valor();
    resultado -= num;
    mostrar();
}

function mult(){
    var num = valor();
    resultado *= num;
    mostrar();
}

function div(){
    var num = valor();
    if(num==0){
        alert("No se puede dividir un valor dentro de 0");
        return
    }
    resultado /= num;
    mostrar();
}

//Funcion para recuperar el valor del input
function valor(){
    var valor = parseFloat(document.getElementById("num1").value);
    if (typeof valor == "number" &&  !isNaN(valor)){
        return valor;
    }
    alert("Ingrese solo valores numericos")
    return 0;
    
}

function mostrar(){
    let temp=valor();

    if (resultado=="" ){
        if(temp==""){
            console.log("Ingrese algo");
            return
        }else{
            resultado=temp;
        }
        
    }

    document.getElementById("num1").value="";
    document.getElementById("resultado").innerText = String(resultado);
}

//Funcion para reiniciar la calculadora
function limpiar(){
    document.getElementById("num1").value="";
    document.getElementById("resultado").innerText = 0;
    resultado=0;
    alert("Calculadora Limpia.")
}
