
//Destructuracion de un objeto:

//Objeto:

const deadpool = {
    nombre: 'Wade',
    apellido: 'Winston',
    poder: 'Regeneracion',
    getNombre() {
        return `${ this.nombre } ${ this.apellido} ${ this.poder}`
    }
}

//1-
//instrucciones como normalmente:

//const nombre = deadpool.nombre;
//const apellido = deadpool.apellido;
//const poder = deadpool.poder;

console.log(deadpool.getNombre());

//2-
//Destructuracion:

//const {nombre1, apellido1, poder1 } = deadpool;

console.log(deadpool.getNombre());

//hacen la misma funcion solo que en el segundo caso ( destructuracion)
//el codigo es mas limpio y mas facil de leer.






//destructuracion dentro de una funcion:

function imprimeHeroe ( heroe ) {

    const { nombre, apellido, poder } = heroe;
    console.log ( nombre, apellido, poder );

}

imprimeHeroe ( deadpool );

//destructuracion dentro de los argumentos de la funcion:

function imprimeHeroe ( { nombre, apellido, poder } ) {
    console.log ( nombre, apellido, poder );

}

imprimeHeroe ( deadpool );









//Extraccion de variables en arreglos como normalmente:

const heroes = ['Deadpool' , 'Superman' , 'Batman'];

const h11 = heroes [0];
const h22 = heroes [1];
const h33 = heroes [2];

console.log (h11 , h22 , h33);

//Destructuracion de variables en arreglos.

const heroes2 = ['Deadpool' , 'Superman' , 'Batman'];

const [h1 , h2 , h3] = heroes;
console.log (h1 , h2 , h3);

