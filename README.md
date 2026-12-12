# Modèle d'application Versen ID (Next.js)

Point de départ pour une application qui se connecte avec Versen ID, avec `@versenco/sso`.

## Démarrer

1. Créez une application dans le portail développeur, avec l'URI de redirection `http://localhost:3000/auth/callback`.
2. `cp .env.example .env.local`, puis remplissez les valeurs depuis l'onglet « Intégration » (le secret n'est montré qu'à sa création).
3. Dans « Intégration → Déconnexion », ajoutez `http://localhost:3000` aux adresses de retour. Sans cela, la déconnexion reste sur Versen ID au lieu de revenir sur votre application.
4. `pnpm install && pnpm dev`, puis ouvrez `http://localhost:3000/account`.

## Ce qui est en place

| Fichier | Rôle |
|---|---|
| `lib/sso.ts` | configuration de `@versenco/sso` (serveur seulement) |
| `app/auth/*` | connexion, retour, déconnexion, déconnexion globale |
| `app/account/page.tsx` | exemple de page protégée |
| `lib/revocation.ts` | sessions fermées par la déconnexion globale |

## Limites

- Les sessions fermées par la déconnexion globale sont gardées en mémoire : avec plusieurs instances, remplacez `lib/revocation.ts` par un stockage partagé.
- Déclarez `APP_URL/auth/backchannel-logout` dans « Intégration » pour recevoir la déconnexion globale (adresse https accessible depuis Internet).
- Vérifiez la session dans chaque page et route protégée ; une redirection dans un proxy ne suffit pas.
- Aucune valeur secrète dans le dépôt : `.env.local` est ignoré par git.

## Licence

MIT, voir `LICENSE`.
