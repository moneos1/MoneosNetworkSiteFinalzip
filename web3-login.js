
async function connectMetamask() {
    if (typeof window.ethereum !== 'undefined') {
        try {
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            alert('Connecté: ' + accounts[0]);
            window.location.href = 'dashboard.html';
        } catch (err) {
            alert('Erreur: ' + err.message);
        }
    } else {
        alert('Veuillez installer Metamask.');
    }
}
