// Configuração do BelezaJá. Este arquivo pode ser público: não tem senha.
window.BJ = {
  // Projeto Firebase "belezaja" (conta da Marcela)
  firebase: {
    apiKey: "AIzaSyCWAEH5xSbr6z7RpMaEcM5sw3P5nDrTXVw",
    authDomain: "belezaja-ae38f.firebaseapp.com",
    projectId: "belezaja-ae38f",
    storageBucket: "belezaja-ae38f.firebasestorage.app",
    messagingSenderId: "764863215011",
    appId: "1:764863215011:web:1433c60ba7e5bde7c31616"
  },
  // E-mails que podem abrir a agenda e editar a página (as regras do Firebase usam a mesma lista)
  donos: ["marcelaogra@gmail.com"],
  // InfiniteTag da Marcela (sem o $) para o sinal online, e minutos que o horário fica segurado esperando o pagamento
  infinitepay: "marcelakk",
  reservaMin: 30,
  // Valor do sinal (R$) igual para todos os serviços: sobrancelhas, maquiagem e cursos
  sinal: 20,
  // Endereço da página das clientes
  site: "https://marcelasantosmakeup.github.io/belezaja/"
};
