script.js
// CEP
document.getElementById("cep").addEventListener("blur", function () {
  let cep = this.value.replace(/\D/g, "");

  fetch(https://viacep.com.br/ws/${cep}/json/)
    .then(r => r.json())
    .then(d => {
      document.getElementById("rua").value = d.logradouro;
      document.getElementById("cidade").value = d.localidade;
      document.getElementById("estado").value = d.uf;
    });
});

// VALIDAÇÃO
document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();

  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;

  if(nome === "" || email === "") {
    alert("Preencha os campos!");
    return;
  }

  alert("Mensagem enviada 🚀");
});

// ANIMAÇÃO NÚMEROS
function animar(id, final) {
  let i = 0;
  let intervalo = setInterval(() => {
    document.getElementById(id).innerText = i;
    if (i >= final) clearInterval(intervalo);
    i++;
  }, 20);
}

window.onload = () => {
  animar("n1", 40);
  animar("n2", 30);
  animar("n3", 120);
};