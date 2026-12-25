// Switch
// Compara un valor con varios casos. Varios casos pueden compartir respuesta.

function elementoDe(signo) {
  switch (signo.toLowerCase()) {
    case 'aries':
    case 'leo':
    case 'sagitario':
      return 'fuego';
    case 'tauro':
    case 'virgo':
    case 'capricornio':
      return 'tierra';
    case 'géminis':
    case 'geminis':
    case 'libra':
    case 'acuario':
      return 'aire';
    case 'cáncer':
    case 'cancer':
    case 'escorpio':
    case 'piscis':
      return 'agua';
    default:
      return null;
  }
}

for (const signo of ['Leo', 'cáncer', 'dragón']) {
  const elemento = elementoDe(signo);
  console.log(elemento ? `${signo}: signo de ${elemento}` : `${signo}: no es un signo válido`);
}
