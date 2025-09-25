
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

const getEmpleado = ( id , callback ) => {

    const empleado = empleados.find( e => e.id === id )?.nombre

    if ( empleado ) {
        callback( null, empleado);
    }else {
        callback(`Empleado con id ${ id } no existe`);
    }

}

//Crear funcion que se llame getSalario que regrese el salario de
//numero tal o si no existe mandar un no existe salario para
//empleado tal

const getSalario = ( id , callback ) => {

    const salarios1 = salarios.find( s => s.id === id )?.salario

    if ( salarios1 ) {
        callback( null, salarios1);
    }else {
        callback(`El salario de el empleado id ${ id } no existe`);
    }

}

//Ejemplo de como en los callback hell se hacen funciones
//dentro de otras funciones ademas se aprecian llaves dentro
//de llaves y parentecis dentro de parentecis en una forma 
//poco limpia y lejible.

const id = 3;

getEmpleado( id, ( err, empleado ) => {

    if (err ) {
        console.log('ERROR');
        return console.log (err);
    }
    getSalario (id, (err, salario) => {
        
        if( err ) {
            return console.log (err);
        }

        console.log ( 'El empleado:' , empleado , 'tiene un salario de:', salario)
    })
})
