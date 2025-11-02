const select1 = document.querySelector('#password1');
const select2 = document.querySelector('#password2');
const select3 = document.querySelector('#password3');
const boton = document.querySelector('#btnValidar');

const password1 = '911';
const password2 = '714';

boton.addEventListener('click',() => {
 const valor = select1.value + select2.value + select3.value;
 if (valor === password1 ) {
    console.log( 'contraseña 1 correcta');
 }else if ( valor === password2) {
    console.log('contraseña 2 correcta');
 }else {
    console.log('contraseña incorrecta');
 }
});

const resultado =document.createElement('p');
document.body.appendChild (resultado);

boton.addEventListener('click',()=> {
    const valor = select1.value + select2.value + select3.value;
    if (valor === password1) {
        resultado.textContent = 'contraseña 1 correcta';
        resultado.style.color = 'green';
    }else if (valor ===password2) {
        resultado.textContent ='contraseña 2 correcta';
        resulatdo.style.color = 'blue';
    }else {
        resultado.textContent = 'contraseña incorrecta';
        resultado.style.color ='red';
    }
    });