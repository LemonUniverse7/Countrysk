# Countrysk 🌍

**Partez à la découverte du monde, un pays à la fois !**

Countrysk est une application mobile développée dans le cadre du projet de développement mobile ISEN3. Elle permet d'explorer les pays du monde grâce à une carte interactive, de consulter des informations sur chaque pays et de garder une trace des pays visités.

## ✨ Fonctionnalités

### 🗺️ Carte du monde interactive
- Explorer le monde à travers une carte interactive.
- Zoomer et dézoomer pour naviguer sur la carte.
- Sélectionner directement un pays depuis la carte.
- Rechercher un pays par son nom grâce à la barre de recherche.

### 🌐 Informations sur les pays
- Consulter des informations détaillées sur chaque pays.
- Accéder aux pays à partir de leur code ISO.
- Mettre en cache les informations localement afin de limiter les requêtes API et d'améliorer les temps de chargement.

### 📍 Pays visités
- Garder une trace des pays visités.
- Ajouter ou retirer des pays de sa liste.
- Consulter ses pays visités dans son passeport personnel.
- Conserver sa progression même en utilisant l'application sans compte.

### 👤 Gestion des comptes
- Créer un compte et se connecter grâce à Firebase Authentication.
- Synchroniser les pays visités avec son compte via Cloud Firestore.
- Accéder à son profil et gérer ses informations personnelles.
- Choisir une photo de profil.

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| React Native | Développement de l'application mobile |
| Expo SDK 58 | Environnement de développement et de build |
| Expo Router | Navigation entre les écrans |
| JavaScript | Logique de l'application |
| Firebase Authentication | Authentification des utilisateurs |
| Cloud Firestore | Stockage et synchronisation des données utilisateur |
| AsyncStorage | Persistance des données et cache local |
| React Native Gesture Handler | Gestion des interactions avec la carte |
| React Native Reanimated | Animations et interactions |
| React Native Simple WorldMap | Carte interactive (patchée personnellement pour ajouter récupération des pays) |

## 🚀 Installation et lancement

### Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- [Node.js](https://nodejs.org/)
- npm
- [Expo Go](https://expo.dev/go) ou un environnement de développement Android/iOS.

### Installation

1. Cloner le dépôt Git :

   ```bash
   git clone https://github.com/LemonUniverse7/Countrysk.git
   ```

2. Accéder au dossier de l'application :

   ```bash
   cd Countrysk/countrysk
   ```

3. Installer les dépendances :

   ```bash
   npm install
   ```

4. Configurer les variables d'environnement et la connexion Firebase (voir la section Configuration).

5. Lancer le serveur de développement :

   ```bash
   npx expo start
   ```

L'application peut ensuite être lancée avec Expo Go, un émulateur ou un environnement de développement compatible.

## ⚙️ Configuration

### Variables d'environnement

L'application utilise des variables d'environnement pour accéder à son API de données sur les pays.

Créer un fichier `.env` dans le dossier `countrysk` :

```env
EXPO_PUBLIC_API_URL=votre_url_api
EXPO_PUBLIC_API_TOKEN=votre_token_api
```

Ces variables sont utilisées par les fonctions de récupération des données des pays.

**Attention :** ne publiez jamais de clés privées ou de jetons d'accès dans le dépôt Git.

### Firebase

L'application nécessite également un projet Firebase.

Il faut configurer :

- Firebase Authentication ;
- Cloud Firestore.

Renseignez ensuite les informations de configuration Firebase dans le fichier prévu à cet effet dans le projet.

Assurez-vous également que les règles de sécurité Firestore autorisent les opérations nécessaires aux utilisateurs authentifiés.

## 📁 Structure du projet

L'application utilise l'architecture de navigation Expo Router.

```text
Countrysk/
└── countrysk/
    ├── assets/             # Images, icônes et ressources graphiques
    ├── src/
    │   ├── app/            # Écrans et navigation de l'application
    │   ├── components/     # Composants réutilisables
    │   ├── hooks/          # Hooks personnalisés et récupération des données
    │   └── storage/        # Gestion du stockage local et du cache
    ├── firebaseConfig.js   # Configuration Firebase
    ├── app.json            # Configuration Expo
    ├── package.json        # Dépendances et scripts du projet
    └── README.md
```

## 💾 Gestion des données

Countrysk utilise plusieurs solutions de stockage :

- **AsyncStorage :** conserve localement les pays visités ainsi que les informations des pays mises en cache.
- **Cloud Firestore :** stocke les informations des utilisateurs et permet de synchroniser les pays visités avec leur compte.
- **Système de fichiers local :** permet de conserver les photos de profil directement sur l'appareil.

Les informations des pays sont récupérées depuis une API externe, puis mises en cache localement afin de faciliter les consultations ultérieures.

## 👨‍💻 Équipe de développement

Projet réalisé dans le cadre de la formation **ISEN3 – Développement Mobile**.

- AMBROSINO Raphaël
- BONNIER Théo

## 📄 Licence

Ce projet a été développé dans un cadre pédagogique dans le cadre de la formation d'ingénieur ISEN.