/**
 * Taquin Puzzle Game
 */
(() => {
  // Wait for the DOM to be fully loaded before running the main function
  //  tout le code du jeu va entre les accolades du DOMContentLoaded, avant le });
  document.addEventListener('DOMContentLoaded', () => {
    const grille = document.querySelector('#grid-container');
    const boutonStart = document.querySelector('#btn-start');
    const plateau = document.querySelector('.board');
    const nCoups = document.querySelector('.stat-moves .stat-value');
    const nTemps = document.querySelector('.stat-time .stat-value');
    const cadreVictoire = document.querySelector('.win');
    const resumeVictoire = document.querySelector('.win-meta');
    const boutonRejouer = document.querySelector('.btn-win');
    const tailleGrille = Number(plateau.dataset.size);
    const nombreCase = tailleGrille * tailleGrille;

    const creerBlocRanger = () => {
      const bloc = [];
      for (let i = 1; i <= nombreCase - 1; i++) {
        bloc.push(i);
      }
      bloc.push(0);
      return bloc;
      //push()-> Je prends un tableau vide. Pour chaque nombre de 1 à 15, je l'ajoute à la fin du tableau. Ensuite j'ajoute 0, puis je renvoie le tableau.
    };

    // Affiche les tuiles dans la grille à partir d'un tableau
    const tuiles = creerBlocRanger();
    const afficherGrille = () => {
      grille.replaceChildren();

      for (const valeur of tuiles) {
        const tuile = document.createElement('div');
        tuile.classList.add('grid-tile');
        if (valeur !== 0) {
          tuile.textContent = valeur;
        }
        grille.append(tuile);
      }
    };
    afficherGrille();
    // repere la case vide
    const positionVide = tuiles.indexOf(0);
  });

  // Handle unmanaged errors
  window.onerror = (message, source, lineno, colno, error) => {
    console.error(message, source, lineno, colno, error);
    alert('An error occurred, please accept our apologies.');
  };
})();
