# ERP Virgile — Business Manager ERP

Application web Bun + PostgreSQL. Les données restent dans la base configurée pour cette instance.

## Démarrage local (Windows, macOS, Linux)

1. Installer Bun et PostgreSQL (versions maintenues), puis démarrer PostgreSQL. Créer une base et un utilisateur **distincts de la production**, avec mot de passe fort. Ex.: base `erp_local`.
2. Télécharger le dépôt ZIP depuis GitHub et le décompresser. Ouvrir un terminal dans le dossier.
3. Copier `.env.local.example` vers `.env.local` et renseigner `DATABASE_URL` et un code local aléatoire de 6 à 12 chiffres. Ne jamais réutiliser les identifiants Railway. Ne pas distribuer ce fichier.
4. Linux/macOS : `bash scripts/start-local.sh`. Windows PowerShell : `bun --env-file=.env.local server.mjs`.
5. Ouvrir http://127.0.0.1:8080. Créer une entreprise locale avec l'adresse e-mail et le code de l'opérateur local. Modifier le code ou retirer l'autorisation d'inscription locale après création des comptes.

Une fois les prérequis installés, cette instance fonctionne sans Internet. Elle n'utilise pas la base de production et ne synchronise pas automatiquement ses écritures avec le cloud. Les comptes et données sont indépendants; sauvegarder PostgreSQL régulièrement. L'accès HTTP est limité au loopback; ne pas exposer le port sur le réseau. Les invitations par e-mail, paiements en ligne et fournisseurs Internet nécessitent une connexion. La PWA publique met en cache uniquement la coquille publique; les données de compte ne sont jamais stockées dans le cache du navigateur. Elle ne permet donc pas de créer une vente sur le cloud hors connexion.

## Production (Railway)

- `BREVO_API_KEY` et `ERP_MAIL_FROM` : expéditeur Brevo vérifié. Un code d'inscription par e-mail précède la création de l'entreprise. Les codes expirent et sont à usage unique; l'activation réelle nécessite Brevo.
- `ERP_PUBLIC_URL` : URL HTTPS canonique, sans slash final; utilisée pour les liens e-mail, le sitemap et le retour des paiements.
- `ERP_CONTACT_EMAIL` : boîte de réception du support (par défaut l'expéditeur). Les demandes sont également conservées dans PostgreSQL. `BM_ADMIN_SHOP_ID` est le seul compte pouvant voir les messages du support.
- `MALIPO_API_KEY_SHOP_<identifiant de l'entreprise>` : clé propre au marchand. Pour les tests exclusivement, `MALIPO_API_KEY_SHOP_<identifiant de l'entreprise>_SANDBOX` accepte uniquement un préfixe `sk_test_`. Les sessions hébergées se créent depuis les factures USD via `/v1/checkout-session`, et le statut est contrôlé via `/v1/transaction-status?id=…` à partir de l'identifiant de transaction obtenu après paiement. L'ERP contrôle le montant, la devise, le mode et la référence de facture. Le rapprochement comptable reste manuel, et aucun test sandbox ne constitue un encaissement réel.
- `ERP_OLLAMA_URL` et `ERP_OLLAMA_MODEL` facultatifs : instance Ollama administrée par l'exploitant. Sans modèle, l'assistant métier gratuit répond aux questions prédéfinies et calcule les données autorisées en temps réel. La question de l'utilisateur est envoyée au modèle optionnel; ne pas inclure de données sensibles.
- Configurer `RECAPTCHA_SITE_KEY` et `RECAPTCHA_SECRET_KEY` pour la case Google reCAPTCHA v2; le domaine doit correspondre à `ERP_PUBLIC_URL`. À défaut, un défi arithmétique à usage unique et des limites de tentatives restent actifs, notamment en local.
- Les langues FR, EN-US, LN, SW, LUA ont un sélecteur persistant et une traduction des principaux contrôles. Les formulaires détaillés, documents, messages serveur et données de gestion restent en français à ce stade; les traductions locales doivent être validées par des locuteurs.
- `/robots.txt` et `/sitemap.xml` exposent l'entrée publique. Soumettre le sitemap via Google Search Console et Bing Webmaster Tools après le déploiement. Aucune indexation ni visibilité dans un assistant IA n'est garantie.

```sh
bun test
bun build server.mjs --target=bun --outdir /tmp/erp-build
node scripts/package-railway.mjs /tmp/erp-function.mjs
```

### Déploiement Railway de l'interface multilingue
Le catalogue de traductions est inclus dans `server.mjs` pour l'installation locale.
`node scripts/package-railway.mjs /tmp/erp-function.mjs` produit aussi
`/tmp/erp-function.mjs.locale.json`, contenant les variables publiques
`ERP_UI_TRANSLATIONS_*`. Appliquer ces variables au même service Railway avant
de déployer la fonction compilée. Elles ne contiennent aucune clé API.

### Notifications Malipo signées

- Sandbox : `https://erpvirgile.com/webhooks/malipo/<id-entreprise>/sandbox` ; variable Railway `MALIPO_WEBHOOK_SECRET_SHOP_<id-entreprise>_SANDBOX`.
- Live : `https://erpvirgile.com/webhooks/malipo/<id-entreprise>/live` ; variable Railway `MALIPO_WEBHOOK_SECRET_SHOP_<id-entreprise>_LIVE`.
- Dans Malipo, modifier l’endpoint de l’environnement voulu et copier son secret de signature (64 caractères hexadécimaux) dans la variable correspondante. Ne pas utiliser la clé API ici. Relancer le test : l’historique doit afficher HTTP 204 pour un événement standard, ou HTTP 200 pour un message JSON signé non standard reçu en sandbox. Ce dernier est identifié séparément par une empreinte SHA-256 et ne déclenche aucune opération de paiement. Le mode live exige toujours le format standard. `503` indique un secret absent ou mal formaté ; `400`, une signature, une date ou un événement invalide.
- Les notifications signées sont enregistrées une seule fois par entreprise et environnement. Seuls l’identifiant et le type d’événement sont conservés, sans le corps du paiement. Le webhook ne crée pas de règlement et ne modifie pas le statut des factures.

### Virgile AI 2.0 : voix et pièces jointes

- En mode **Questions générales**, le microphone propose la dictée du navigateur (si disponible), après accord explicite. Le texte est modifiable avant envoi. Les photos JPEG/PNG/WebP sont compressées en JPEG sur l’appareil ; un appareil photo peut être ouvert via le sélecteur natif. Un petit PDF ou audio MP3/WAV/AAC/OGG/FLAC peut également être joint (165 Ko par fichier ; une pièce jointe par question).
- L’analyse utilise la configuration existante `AI_ENABLED=true`, `AI_PROVIDER=gemini`, `GEMINI_API_KEY` et un `GEMINI_MODEL` compatible avec le format. Elle nécessite Internet et un quota disponible. Le serveur ne stocke pas le fichier ; une confirmation est requise avant chaque envoi externe. Ne pas joindre d’informations personnelles, financières ou confidentielles. Une indisponibilité du modèle est explicitement signalée, sans résultat inventé.
- Le mode **Mon espace** conserve les réponses métier filtrées par les droits et refuse les pièces jointes. La lecture vocale dépend des voix du navigateur ; dans ce mode, seule une voix locale correspondant à la langue sélectionnée est autorisée. Les sessions et fichiers en préparation sont effacés lors de la fermeture ou du changement de mode.
- La dictée est soumise à la compatibilité du navigateur et à la disponibilité des langues. Cette version ne fournit pas de conversation audio bidirectionnelle continue ni d’analyse Word/Excel.
- Vérification sans dépendance externe : `node --test tests/virgile-ai.test.mjs`.

### Moko Afrika / FreshPay — Mobile Money (intégration parallèle à Malipo)

L’intégration concerne les factures clients (compte marchand de chaque entreprise) et les abonnements ERP (compte marchand de la plateforme). Les quatre portefeuilles documentés sont M-Pesa, Airtel Money, Orange Money et Afrimoney. Les factures peuvent être en USD ou CDF ; les abonnements ERP restent en USD.

**Configuration Railway** (secrets serveur, jamais dans les pages publiques ni dans GitHub) :

- `MOKO_PLATFORM_MODE=simulation` : test local sans débit, ni accès au fournisseur, ni écriture comptable, ni prolongation d’abonnement. Pour une entreprise particulière, utiliser `MOKO_SHOP_<id>_MODE=simulation`. Sans variable, le fournisseur reste désactivé.
- Après approbation de Moko et validation de son environnement Mobile Money de test, configurer séparément `MOKO_PLATFORM_MERCHANT_ID` et `MOKO_PLATFORM_MERCHANT_SECRET` pour les abonnements, ou `MOKO_SHOP_<id>_MERCHANT_ID` et `MOKO_SHOP_<id>_MERCHANT_SECRET` pour les factures de cette entreprise. Le champ Mobile Money du fournisseur s’appelle `merchant_secrete`.
- L’encaissement réel exige également `MOKO_LIVE_ENABLED=true` et le mode `live` du compte marchand concerné. **Ne pas activer avant validation externe**. L’API de collecte/verify utilise exclusivement `https://api.gofreshpay.com/api/v1/gateway`. Ne pas employer les endpoints sandbox des cartes bancaires pour un test Mobile Money ; demander au fournisseur les identifiants et les conditions de test spécifiques.
- Une réponse initiale acceptée n’est jamais comptabilisée. La vérification authentifiée compare référence, opérateur, devise, montant, numéro de payeur (empreinte), identifiant fournisseur et action `debit`. Un résultat confirmé n’est comptabilisé qu’une seule fois dans une transaction de base de données. Un écart de solde, d’échéance, de prix ou de site entraîne l’état de rapprochement requis, sans modifier les finances. Une requête incertaine n’est jamais relancée automatiquement.
- Le client peut interroger le statut ; un écran de résultat ouvert vérifie toutes les dix secondes, jusqu’à 12 fois. Les callbacks Mobile Money non signés ne sont pas utilisés pour créditer les comptes. Une intégration des callbacks signés pourra être étudiée avec les identifiants de Moko.
- Vérification des régressions : `node --test tests/*.test.mjs`. Les tests Moko utilisent des réponses fournisseurs et requêtes SQL simulées ; aucun argent ne circule. Le rapprochement des frais/commissions et des divergences réelles nécessite un examen administratif.

Documentation officielle : https://docs.gofreshpay.com/mobile-money/overview et https://docs.gofreshpay.com/mobile-money/verify .
