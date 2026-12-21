# ERP VIRGILE — Android (préparation)

Cette branche prépare une Trusted Web Activity vers https://erpvirgile.com/. Elle ne modifie pas la production web. La variante de prévisualisation utilise com.erpvirgile.app.preview. L'identifiant proposé pour la version Play Store est com.erpvirgile.app ; confirmer sa disponibilité dans la console avant le premier envoi. L'API cible est 36, Android 16. Le logo est issu du dépôt ERP.

## Vérification technique

Le workflow Android preview compile l'APK debug et un AAB release non signé. L'APK est réservé aux essais techniques, l'AAB n'est pas prêt à être envoyé. En local : JDK 17, Android SDK 36, Gradle 8.11.1, puis gradle -p android :app:assembleDebug :app:bundleRelease :app:lintRelease.

## Avant les tests Google Play

- Vérifier le domaine avec Digital Asset Links et le SHA-256 du certificat de signature Play (distinct de la clé d'importation). Sans cette vérification, le navigateur peut afficher sa barre d'adresse.
- Configurer une clé d'importation dédiée, conservée en coffre privé, jamais dans GitHub ni dans un artefact public. Signer le fichier AAB avec cette clé.
- Adapter les parcours d'abonnement ERP aux règles de paiement Google Play. La variante de prévisualisation ne comporte pas encore cette adaptation.
- Publier une politique de confidentialité réelle et un parcours de demande de suppression de compte accessible dans l'application et via URL publique. Confirmer les règles de conservation et les prestataires avec le responsable.
- Tester inscription, connexion, navigation, stock, reçus/téléchargements, caméra, scanner, assistant, autorisations et retour Android sur appareils réels. L'installation Android utilise le service web en ligne ; elle n'est pas une installation locale PostgreSQL autonome.
- Fournir un compte de test dédié, sans données réelles, via les instructions d'accès Play Console.
- Préparer des captures réelles et les visuels Play. Ne pas déclarer de fonctionnalité ou de politique de données non vérifiée.
- Lancer le test fermé avec au moins 12 testeurs inscrits en continu pendant 14 jours, conformément au tableau de bord du compte.

## Fiche Play Store — brouillon

Nom : ERP VIRGILE

Description courte : Gérez vos ventes, stocks, agents et succursales depuis un seul espace.

Description complète : ERP VIRGILE est une solution de gestion destinée aux commerçants, entrepreneurs et responsables d'entreprises. Suivez vos ventes et vos stocks, organisez vos succursales, gérez les accès de vos collaborateurs, consultez les rapports et éditez vos pièces commerciales. La plateforme centralise vos informations de gestion et propose un assistant métier. La disponibilité des fonctionnalités dépend de votre compte, de votre configuration et de votre connexion.

Catégorie : Professionnel. Langue principale : français. Site : https://erpvirgile.com/.

Les déclarations de confidentialité, sécurité des données, santé et fonctions financières doivent correspondre à la version effectivement soumise et à ses flux réels.
