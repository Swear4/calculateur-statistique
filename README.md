# Calculateur Statistique — MTH2304

Application web interactive permettant d'effectuer des analyses statistiques et des tests d'hypothèses.  
Ce projet a été développé dans le cadre du cours **MTH2304 (Probabilités et statistiques)** à Polytechnique Montréal.

L'objectif était de créer un outil visuel permettant d'explorer rapidement des données, d'effectuer des calculs statistiques et de visualiser les résultats sans passer par des calculs manuels ou des tableurs.

---

## Fonctionnalités

### Statistiques descriptives
- Calcul automatique des indicateurs statistiques : moyenne, médiane, variance, écart-type, quartiles, étendue, mode
- Histogramme avec plusieurs méthodes de découpage :
  - Sturges
  - Scott
  - Freedman–Diaconis
  - Paramétrage manuel
- Diagramme **Q-Q** pour vérifier visuellement la normalité des données
- Intervalles de confiance pour la moyenne (90 %, 95 %, 99 %)
- Analyse bivariée :
  - corrélation
  - covariance
  - droite de régression

### Tests d'hypothèses
- Test sur une moyenne :
  - test **Z** (variance connue)
  - test **t** (variance inconnue)
  - unilatéral ou bilatéral
- Test sur deux moyennes :
  - variances égales
  - variances inégales (Welch)
  - variances connues
- Test d'ajustement **χ²**
- Test d'indépendance **χ²** avec tableau de contingence
- Calcul de la **puissance statistique** (1−β) et de la taille d'échantillon
- Visualisation graphique avec zone de rejet et statistique de test

### Régression linéaire simple
- Estimation des coefficients β₀ et β₁ (méthode des moindres carrés)
- Calcul de :
  - R²
  - R² ajusté
  - erreurs standards
  - statistiques t
  - tableau ANOVA
- Prédiction en un point x₀ avec :
  - intervalle de confiance
  - intervalle de prédiction
- Graphique de la droite de régression
- Graphique des résidus standardisés pour diagnostiquer le modèle

---

## Technologies utilisées

| Outil | Rôle |
|------|------|
| React | Interface utilisateur |
| React Router | Navigation |
| Chart.js | Visualisation des données |
| jStat | Fonctions statistiques |
| CSS | Mise en page |

---

## Installation

### Prérequis
- Node.js (v16 ou supérieur)

### Lancer le projet

```bash
git clone https://github.com/Swear4/calculateur-statistique.git
cd calculateur-statistique
npm install
npm start

---

## Installation et lancement

**Prérequis** : [Node.js](https://nodejs.org/) (v16 ou plus récent)

```bash
git clone https://github.com/Swear4/calculateur-statistique.git
cd calculateur-statistique
npm install
npm start
```

L'application s'ouvre automatiquement dans le navigateur à l'adresse `http://localhost:3000`.

---

## Structure du projet

```
src/
├── App.js                          # Routing principal
├── pages/                          # Pages de l'application
│   ├── DescriptiveStats.js         # Statistiques descriptives
│   ├── HypothesisTests.js          # Tests d'hypothèses
│   └── RegressionAnalysis.js       # Régression linéaire
├── components/
│   ├── common/
│   │   └── Navigation.js           # Barre de navigation
│   ├── descriptiveStats/           # Composants stats descriptives
│   │   ├── DataInput.js            # Saisie des données
│   │   ├── DescriptiveStats.js     # Tableau des résultats
│   │   ├── Histogram.js            # Histogramme
│   │   ├── QQPlot.js               # Diagramme Q-Q
│   │   ├── ConfidenceIntervals.js  # Intervalles de confiance
│   │   └── BivariateStats.js       # Analyse bivariée
│   ├── hypothesisTests/            # Composants tests d'hypothèses
│   │   ├── TestTypeSelector.js     # Sélection du type de test
│   │   ├── MeanTestForm.js         # Formulaire test sur une moyenne
│   │   ├── TwoMeansTestForm.js     # Formulaire test sur deux moyennes
│   │   ├── GoodnessOfFitForm.js    # Formulaire test d'ajustement
│   │   ├── IndependenceTestForm.js # Formulaire test d'indépendance
│   │   ├── TestResults.js          # Résultats des tests
│   │   ├── TestSummary.js          # Résumé du test
│   │   ├── TestDetails.js          # Détails du test
│   │   ├── TestVisualization.js    # Graphique de la distribution
│   │   └── PowerAnalysis.js        # Analyse de puissance
│   └── regression/                 # Composants régression
│       ├── RegressionInput.js      # Saisie des données
│       ├── RegressionSummary.js    # Résumé de la régression
│       ├── RegressionDetails.js    # Détails (ANOVA, coefficients)
│       ├── RegressionChart.js      # Graphique de régression
│       └── ResidualsChart.js       # Graphique des résidus
├── utils/
│   ├── statsUtils.js               # Fonctions de calcul statistique
│   ├── testUtils.js                # Fonctions pour les tests d'hypothèses
│   └── regressionUtils.js          # Fonctions pour la régression
└── styles/                         # Fichiers CSS par module
```

---

## Contexte

Ce projet a été développé comme outil personnel pour m'aider à comprendre et appliquer les concepts vus en cours de statistiques. C'était aussi l'occasion de pratiquer React et de travailler sur un projet qui mélange logique mathématique et interface utilisateur.

---

## Auteur

**Maxence Drouhin** — Étudiant en génie informatique, Polytechnique Montréal
