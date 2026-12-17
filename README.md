# SPORTDATE.fr

Site de SPORTDATE.fr — la communauté multisport des sportifs majeurs et célibataires.
« Le sport nous rassemble. La rencontre nous rapproche. »

## Étape 1 : site vitrine et préinscriptions

- Page d'accueil avec le logo officiel et la présentation des deux univers (communauté sportive, mode Rencontre facultatif).
- Formulaire de préinscription ouvert à toute la France : email, prénom (facultatif), ville, code postal, sports, intentions, souhait d'organiser des sorties, déclaration 18+ et célibataire, consentement RGPD.
- Tableau « ouverture ville par ville » : nombre de préinscrits par ville, seuil d'ouverture à 150 (`src/lib/constants.ts`). Une ville n'apparaît qu'à partir de 5 inscrits.
- Page `/confidentialite` (brouillon à faire valider par un juriste).

Stack : Next.js 16 (App Router, TypeScript, Tailwind CSS 4), Supabase (PostgreSQL, région UE).

## Démarrer en local

```bash
npm install
npm run dev
```

Sans variables Supabase, les préinscriptions sont enregistrées dans `.data/preinscriptions.json` (développement uniquement).

## Mise en ligne

1. Créer un projet Supabase en **région UE** (Francfort ou Paris).
2. Dans l'éditeur SQL, exécuter `supabase/schema.sql`.
3. Importer ce dépôt dans Vercel, définir `SUPABASE_URL` et `SUPABASE_SERVICE_ROLE_KEY` (voir `.env.example`), région de fonction `cdg1` (Paris).
4. Brancher le domaine `sportdate.fr` dans Vercel (Settings > Domains) et mettre à jour les DNS chez le registraire.

La clé `service_role` reste côté serveur uniquement ; la table est protégée par RLS sans politique publique.

## Production

- Vercel : projet `sportdate-fr` (équipe NemesyS Info), déploiement automatique à chaque push sur `main`. URL : https://sportdate-fr.vercel.app
- Supabase : projet SPORTDATE.fr (région eu-west-2, Londres).

## Exporter les préinscriptions

Supabase > Table Editor > `preinscriptions` > Export CSV.
