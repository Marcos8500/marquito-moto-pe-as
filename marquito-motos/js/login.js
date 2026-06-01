function login() {
  let usuario = document.getElementById('usuario').value;
  let senha = document.getElementById('senha').value;

  if(usuario === 'marquito' && senha === '123456') {
    window.location.href = 'dashboard.html';
  } else {
    document.getElementById('mensagem').innerHTML = 'Usuário ou senha incorretos';
  }
}