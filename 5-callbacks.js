

//callback
//El setTimeout es una funcion que ejecuta un callback (funcion) en cierto momento del tiempo.

//setTimeout( () => {
//    console.log('Hola mundo');
//}, 1000);

//objeto y sus propiedades:

const getUsuarioByID = ( id, callback ) => {

    const usuario = {
        id,
        nombre: 'Fernando'
    }

    //despues de 1.5 segundos mandar de retorno el resultado

    setTimeout( () =>  {
        callback (usuario)
    }, 1500 );
}

getUsuarioByID ( 10, ( usuario ) => {
    console.log(usuario.id);
    console.log(usuario.nombre.toUpperCase () );

});