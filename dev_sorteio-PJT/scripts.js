/*function generateNumber() {
  const min = Math.ceil(document.querySelector(".input-min").value);
  const max = Math.floor(document.querySelector(".input-max").value);


  const result = Math.floor(Math.random() * (max - min + 1) + min);

  alert(result)
}*/



// O valor minimo não pode ser maior que o valor maximo usando os operadores de comparação >= , >.


// 1 FORMA DE FAZER  USANDO >=

/*function generateNumber() {
  const min = Math.ceil(document.querySelector(".input-min").value);
  const max = Math.floor(document.querySelector(".input-max").value);

if(min >= max){
  alert("O valor minimo não pode ser igual ou maior que o valor maximo")
}else{
  const result = Math.floor(Math.random() * (max - min + 1) + min);

  alert(result)
}

}*/


// 2 FORMA DE FAZER USANDO > e de maneira diferente


//DUAS FORMAS DIFERENTES DE FAZER A MESMA COISA.



function generateNumber() {
  const min = Math.ceil(document.querySelector(".input-min").value);
  const max = Math.floor(document.querySelector(".input-max").value);

if(max > min){

  const result = Math.floor(Math.random() * (max - min + 1) + min);

  alert(result)

}else{
  

  alert("O valor minimo não pode ser igual ou maior que o valor maximo")

}

}

