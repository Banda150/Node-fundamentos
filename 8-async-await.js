
//1.-Se configuran las variables de entorno, "Ciclo de vida node inicialisacion":

const empleados = [
    {
        id: 1,
        nombre: 'Fernando'
    },
    {
        id: 2,
        nombre: 'Linda'
    },
    {
        id: 3,
        nombre: 'Karen'
    }
];

const salarios = [
    {
        id: 1,
        salario: 1000
    },
    {
        id: 2,
        salario: 1500
    }
];

//2.-Se crea la definicion de las promesas, "Ciclo de vida node ejecucion".

const getEmpleado = ( id ) => {                                        //------------>Se crea la funcion de flecha, 'getEmpleado'.
    return new Promise (( resolve , reject ) => {                     //-------------->Se crea la promesa.
        const empleado = empleados.find ( e=> e.id === id )?.nombre; //--------------->Si existe el id se extrae el parametro "nombre"  del objeto "empleados" y se asigna a empleado.
                                                                    //
        ( empleado )                                               //----------------->El resultado "empleado" es (resolve o reject)?.
            ? resolve ( empleado )                                //------------------>Si el id existe la promesa resulta en "resolve" asigna el valor del parametro "salario1" y lo asigna a getSalario y lo envia a "getInfoUsuario".
            : reject ( `No existe empleado con id ${ id }`);     //------------------->Si el id no existe la promesa resulta en error lo envia como "reject" junto con su valor a "getInfoUsuario".     
                                                                //
    });                                                        //
                                                              //
}                                                            //

const getSalario = ( id ) => {                                                    //-->Se crea la funcion de flecha, 'getSalario'.
    return new Promise (( resolve , reject ) => {                                //--->Se crea la promesa.
        const salario1 = salarios.find ( s=> s.id === id )?.salario;            //---->Si existe el id se extrae el parametro "salario"  del objeto "salarios" y se asigna a "salario1".
                                                                               //
        ( salario1 )                                                          //------>El resultado "salario1" es (resolve o reject)?.
            ? resolve ( salario1 )                                           //------->Si el id existe la promesa resulta en "resolve" asigna el valor del parametro "salario1" y lo asigna a "getSalario" y lo envia a "getInfoUsuario".
            : reject ( `No existe salario para el empleado id: ${ id }`);   //-------->Si el id no existe la promesa resulta en error lo envia como "reject" junto con su valor a "getInfoUsuario".
                                                                           //
    });                                                                   //
}                                                                        //

//3.-Finaliza la definicion de las promesas(esperara la respuesta de la promesa (resolve o reject)) - inicia async y await, "Ciclo de vida node finalizacion":

const getInfoUsuario = async () => {                                              //--->3.-Se crea la funcion getInfoUsuario que es del tipo async la cual devolvera el valor en un "return" si la ejecucion es correcta o un "throw" si hay error.
    try{                                                                         //---->4.-Trata de:
        const empleado2 = await getEmpleado( id );                              //----->5.-Espera el resultado ("await") de la funcion "getEmpleado"  ya resuelto lo asigna a "emplead".
        const salario2 = await getSalario( id );                               //------>6.-Espera el resultado ("await") de la funcion "getSalario" ya resuelto lo asigna a "salario2".
                                                                              //
        return `El salario del empleado: ${ empleado2 } es de ${ salario2 }` //-------->7.-Si se obtienen correctamente los resultados de "getEmpleado" y "getSalario" los asigna a "empleado2" y "salario2" respectivamente y con "${}"" las incerta en la frace y "return" lo envia a "".then".
    }catch (error) {                                                        //--------->8.-Si no se obtiene correctamente uno de los valores "catch" intercepta el reject y
        throw error;                                                       //---------->"throw" lo envia a ".catch".
    }
}

//Se crea el parametro inicial y el "main".

const id = 2;                                //------------->1.-Inicias el programa asignando el parametro inicial.

getInfoUsuario( id )                        //--------------->2.-Inicia la funcion con el id asignado.
    .then( valor => console.log( valor ))  //----------------->.then (resive el valor de return) y lo imprime en consola.
    .catch( err => console.log( err ) );  //------------------>.catch (reive el valor de throw) y lo imprime en consola.

