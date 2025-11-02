const sticker1 = document.getElementById('sticker1');
const sticker2 = document.getElementById('sticker2');
const sticker3 = document.getElementById('sticker3');
const boton = document.getElementById('btnValidar');
const resultado = document.getElementById('resultado');

boton.addEventListener('click' ,() => {
    const cantidad1 = Number (sticker1.value);
    const cantidad2 = Number (sticker2.value);
    const cantidad3 = Number (sticker3.value);

    const total = cantidad1 + cantidad2 + cantidad3;
    if (total <=10) {
        resultado.textContent = `Llevas ${total} stickers`;
        resultado.style.color = 'green';
    }else {
        resultado.textContent = 'superaste la cantidad de stickers permitidos';
        resultado.style.color = 'red';
    }
});
