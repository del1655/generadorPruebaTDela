

var o = prompt("Ingresa cantidad de la cadenas: ");
var n = prompt("Ingresa la longitud de la cadena: ");

const cadenaRandom = (num) => {
        const caracteres =
        //agregue más caracteres para que se solucione el error de 2000 cadenas de 2 caracteres
        'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
       
        let resultado = '';
        

        for (let i = 0; i < num; i++){
          const aleatorio = Math.floor(Math.random() * caracteres.length);
          resultado += caracteres.charAt(aleatorio);

        }
      return resultado;
    };
 
  
 const variasCadenas = (cantidad, longitud) => {
    let resultadoFinal = [];

    for (let i = 1; i <= cantidad; i++) {

        let cadenaExis = cadenaRandom(longitud);


        while (resultadoFinal.some(elemento => elemento.includes(cadenaExis))) {

            cadenaExis = cadenaRandom(longitud);

        }
    
        resultadoFinal.push(`${i}.${cadenaExis}`);
    }


    return resultadoFinal.join(' , ');
}


console.log(variasCadenas(o,n));

