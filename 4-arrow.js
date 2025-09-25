
//Funciones de flecha:

//Funcion sumar como normalmente:

function sumar ( a , b ) {
    return a + b;
}

console.log (   sumar (5 , 10)   );

//Operacion sumar usando funcion de flecha:
//pero para esto no son necesarias las llaves.

const sumar1 = (a , b) => {
    return a + b;
}

console.log (  sumar1(5 , 10 )  );

//Operacion sumar usando funcion de flecha:
//Omitiendo las llaves.

const sumar2 = (a , b) => a + b;

console.log (  sumar2(5 , 10 )  );

//Ejemplo de una funcion de flecha que no necesita argumentos:

const saludar = () => 'Hola mundo';

console.log( saludar() );

