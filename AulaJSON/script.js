//Duas apis (do browser e de terceiros)
//Ouvir o evennto de quando o usuario do campo de cep

document.getElementById("cep").addEventListener("blur", (evento) => {
  const elemento = evento.target;
  const cepInformado = elemento.value;

  //Validar o cep
  if (cepInformado.length !== 8) {
  return;
}

  //Fazer a busca no viaCEP
  //Uma promessa que o fetch vai buscar este recurso
  fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
    .then((response) => response.json())
    .then((dados) => {
      //Processamento da página
      if (!dados.error) {
        document.getElementById("logradouro").value = dados.logradouro;
        document.getElementById("bairro").value = dados.bairro;
        document.getElementById("cidade").value = dados.localidade;
        document.getElementById("estado").value = dados.uf;
      } else {
        alert(`CEP não encontrado`);
      }
    })
    .catch((error) => console.error(`Erro aoo buscar o cep: `, error));
});
