// Rolagem suave entre seções
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute('href'));
    if (destino) {
      destino.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

 document.getElementById('CityForm').addEventListener('submit', function (e) {
    e.preventDefault(); // Impede envio padrão
    const select = document.getElementById('cidade');
    const cidadeSelecionada = select.value;

    if (cidadeSelecionada) {
      // Redireciona para a página da cidade
      window.location.href = cidadeSelecionada;
    } else {
      alert('Por favor, selecione uma cidade.');
    }
  });