
//PROMESAS:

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

//crear funcion getEmpleado y crear promesa que regrese el nombre del empleado.

const getEmpleado = ( id ) => {

    return new Promise (( resolve , reject ) => {

        const empleado = empleados.find ( e=> e.id === id )?.nombre;
        
        ( empleado ) 
            ? resolve ( empleado )
            : reject ( `No existe empleado con id ${ id }`);
        
        
    });

}

//crear funcion getSalario y crear promesa que regrese el salario del empleado.

const getSalario = ( id ) => {

    return new Promise (( resolve , reject ) => {

        const salario = salarios.find ( s=> s.id === id )?.salario;
        
        ( salario ) 
            ? resolve ( salario )
            : reject ( `No existe salario para el empleado id: ${ id }`);
        
        
    });

}

//Imprimir en pantalla el valor de la funcion o el error:

const id = 1;

getEmpleado(id)
    .then ( empleado => console.log ( empleado ) )
    .catch ( err => console.log (err));

getSalario(id)
    .then ( salario => console.log ( salario ) )
    .catch ( err => console.log (err));

    //Lo mismo de arriba pero escrito diferente.

    let nombre;

getEmpleado(id)
.then( empleado => {
    nombre = empleado;
    return getSalario (id) 
})
.then( salario => console.log ( 'El empleado:', nombre, 'tiene un salario:', salario))
.catch( err => console.log( err ));

