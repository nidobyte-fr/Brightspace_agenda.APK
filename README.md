# 📱 Brightspace Agenda pour Android

L'application Android de [Brightspace Agenda](https://github.com/nidobyte-fr/Brightspace_agenda) : le même tableau de bord, avec des rappels application fermée et des widgets d'écran d'accueil.

**[Devenir testeur](https://nidobyte.fr/projets/brightspace-agenda-android.html)** · [Notes de version](CHANGELOG.md) · [Fonctionnalités de l'app](https://github.com/nidobyte-fr/Brightspace_agenda#fonctionnalités)

Elle s'utilise en local, ou connectée à l'[add-on Home Assistant](https://github.com/nidobyte-fr/hassio-addons/tree/main/Brightspace-Agenda) ou à un serveur PHP. Android 8 ou plus récent.

## Widgets

Prochain événement, Agenda du jour, À rendre, Progression, Semaine fixe, Semaine glissante, Charge par semaine.

## Organisation du dépôt

| Dossier | Rôle |
|---|---|
| `app-web/` | L'app web, sous-module du dépôt [Brightspace_agenda](https://github.com/nidobyte-fr/Brightspace_agenda) |
| `icones/` | Icônes propres à Android, et leurs sources |
| `android/` | Projet Android : widgets, notifications, version |
| `scripts/www.mjs` | Assemble `www/` à partir de `app-web/` et `icones/`, avec `npm run sync` |

**Aucune modification de l'app ne se fait ici** : elle se fait dans Brightspace_agenda. `www/` est recréé par `npm run sync`.

## Construire en local

```bash
git clone --recurse-submodules https://github.com/nidobyte-fr/Brightspace_agenda.APK
cd Brightspace_agenda.APK
npm ci
npm run sync
```

Puis ouvrir `android/` dans Android Studio. Sur un clone existant : `git submodule update --init` puis `npm run sync` après chaque `git pull`.

## Publier une version

1. Si besoin, mettre à jour l'app web : fusionner la PR hebdomadaire de Dependabot, ou `git submodule update --remote app-web`
2. Dans `android/app/build.gradle`, augmenter `versionCode` de 1 (le build, obligatoire à chaque envoi) et, si l'utilisateur doit voir une différence, `versionName` (`x.y.z`, distinct de la version de l'app web)
3. Compléter `CHANGELOG.md` et `android/release-notes/fr-FR.txt`
4. Fusionner dans `master`

Chaque nouveau `versionCode` crée une Release GitHub **en brouillon** (`v1.3.0-6` pour la version 1.3.0, build 6) et part sur la piste de test du Play Store. Sans nouveau `versionCode`, rien n'est publié. Une version peut avoir plusieurs builds. L'application est payante : ne pas publier ces brouillons. La mise en production se fait dans la Play Console.

Les secrets et variables attendus sont décrits en tête du [workflow](.github/workflows/android.yml).

## 📄 Licence

[MIT](LICENSE), Copyright (c) 2026 Nidobyte. Projet indépendant, sans lien avec D2L. Pour signaler une faille : [SECURITY.md](SECURITY.md).
