import './App.css'

// Taux de change fixes, exprimes par rapport a l'euro (1 EUR = X devise)
const taux = {
  EUR: 1,
  USD: 1.08,
  GBP: 0.85,
  JPY: 161,
  MAD: 10.7,
};

function App() {

  const convertir = () => {
    const montant = parseFloat(document.getElementById('montant').value);
    const depart = document.getElementById('depart').value;
    const arrivee = document.getElementById('arrivee').value;
    const resultatDiv = document.getElementById('resultat');

    // Validation : on verifie que le montant est bien un nombre positif
    if (isNaN(montant) || montant < 0) {
      resultatDiv.textContent = "Veuillez entrer un montant valide.";
      return;
    }

    // On passe d'abord en euro, puis on convertit vers la devise d'arrivee
    const montantEnEuro = montant / taux[depart];
    const resultat = montantEnEuro * taux[arrivee];

    resultatDiv.textContent = `${montant} ${depart} = ${resultat.toFixed(2)} ${arrivee}`;
  };

  return (
    <div className="convertisseur">
      <h1>Convertisseur de Devises</h1>

      <input type="number" id="montant" placeholder="Montant a convertir" />

      <div className="devises">
        <select id="depart">
          <option value="EUR">EUR - Euro</option>
          <option value="USD">USD - Dollar americain</option>
          <option value="GBP">GBP - Livre sterling</option>
          <option value="JPY">JPY - Yen japonais</option>
          <option value="MAD">MAD - Dirham marocain</option>
        </select>

        <span>vers</span>

        <select id="arrivee">
          <option value="USD">USD - Dollar americain</option>
          <option value="EUR">EUR - Euro</option>
          <option value="GBP">GBP - Livre sterling</option>
          <option value="JPY">JPY - Yen japonais</option>
          <option value="MAD">MAD - Dirham marocain</option>
        </select>
      </div>

      <button onClick={convertir}>Convertir</button>

      <div id="resultat"></div>
    </div>
  );
}

export default App
