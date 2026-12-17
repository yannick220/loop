# LOOPS — plan produit

Ce document garde la trace des décisions prises pour l'application, pour que rien ne se perde d'une conversation à l'autre.

## Principes

- **Un jeu qui se joue en vrai.** L'application est l'arbitre : elle donne les cibles et les missions, valide, raconte. Le jeu se passe dans la vie réelle.
- **Facile à découvrir.** Pas de vies, d'énergie, de niveaux, de coffres quotidiens ni de monnaies multiples. Une seule monnaie (les crédits) et un seul classement.
- **Navigation calme, moments forts animés.** Le dynamisme façon jeu mobile est réservé aux moments de jeu : découvrir sa cible, réussir une mission, se faire éliminer, voir quelqu'un tomber, finir un loop.
- **Charte en aplats.** Bleu nuit, jaune, formes arrondies irrégulières, une seule famille d'icônes pleines, pas d'émojis dans l'interface (ils restent possibles dans ce que les joueurs écrivent).

## Les amis : on ne devient amis qu'après avoir partagé un loop

Comme dans WYLO, où il faut avoir partagé une séance de cinéma.

- **Le loop est l'unité sociale.** Les joueurs d'un loop n'ont pas besoin d'être amis entre eux : ils partagent un contexte (une soirée, une classe, un voyage). Pendant le loop, chacun voit le prénom et la photo des autres, assez pour reconnaître sa cible.
- **Premier lancement, sans amis :** deux portes, rejoindre un loop (code, QR code ou lien reçu) ou en créer un, qui génère un QR code et un lien à partager.
- **Ensuite :** à la création d'un loop, on invite directement ses amis dans l'app, et toujours d'autres personnes par lien ou QR code.
- **Demande d'ami :** possible uniquement avec quelqu'un avec qui on a partagé au moins un loop, acceptée des deux côtés. Proposée en grand à la fin d'un loop. Les autres joueurs croisés restent dans « Déjà joué avec ».
- **Échanges :** un fil de groupe par loop (événements et messages publics). Pas de messages privés entre inconnus pendant un loop. Messages privés entre amis uniquement.
- **Sécurité :** signaler et bloquer depuis le profil, loops privés par défaut, aucune localisation affichée.

## Les étapes

1. **Entrer dans le jeu** — accueil au premier lancement, rejoindre par code, QR code ou lien, création d'un loop avec QR code et lien, invitation directe des amis. *(fait, v8)*
2. **Les amis** — profil d'un joueur, demande d'ami réservée aux joueurs partagés, amis / demandes / déjà joué avec dans « Moi », titre « Roi des défis » retiré du profil (il devient une récompense de fin de loop). *(fait, v8)*
3. **Les moments de jeu** — cible qu'on retourne pour la découvrir, écran d'élimination et mode spectateur, compteur et fil qui font vivre le loop, fin de loop en récap animé avec podium et proposition d'amis. *(fait, v8)*
4. **Échanger et se protéger** — fil du loop, messages entre amis, signaler et bloquer, sons et vibrations réglables. *(fait, v8)*

## Pour tester

Réglages (roue crantée sur « Moi ») > section « Démo » : se faire looper, faire tomber quelqu'un, fin de loop, nouvelle cible, revoir l'accueil, remettre la démo à zéro.

## Historique des versions

- v4 : motion design, balayage au doigt, écrans imaginés (cible, loop, création, classement, réglages).
- v5 : textes, icônes en aplat, résultats / listes / recherche / thèmes cliquables.
- v6 – v7 : pages secondaires en panneaux (5/6 de l'écran, écran principal flouté), ressort physique, carrousel en perspective forcée.
- v8 : amis, entrée dans le jeu, moments de jeu, fil du loop, messages, sons.
