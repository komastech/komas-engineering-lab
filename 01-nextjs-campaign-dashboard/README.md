# Komas Demo - Campaign Dashboard

Dashboard frontend de gestion de campagnes, développé avec Next.js, React et TypeScript.

## Fonctionnalités

- afficher une liste de campagnes mockées ;
- afficher le statut et le canal principal de chaque campagne ;
- créer une campagne avec un formulaire ;
- ajouter immédiatement la campagne à la liste ;
- mettre à jour le compteur sans recharger la page.

## Stack

- Next.js 16 avec App Router ;
- React 19 ;
- TypeScript ;
- CSS et CSS Modules ;
- données locales en mémoire.

Cette version fonctionne avec un jeu de données local et ne dépend d'aucun service externe.

## Lancement

Prérequis : Node.js 20 ou une version plus récente.

```bash
npm install
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000).

Commandes complémentaires :

```bash
npm run lint
npm run build
npm run start
```

`npm run start` doit être exécuté après `npm run build`.

## Arborescence utile

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── page.module.css
├── components/
│   ├── CampaignDashboard.tsx
│   ├── CampaignForm.tsx
│   ├── CampaignList.tsx
│   └── CampaignStatusBadge.tsx
├── data/
│   └── mockCampaigns.ts
└── types/
    └── campaign.ts
```

Les fichiers `.module.css` placés à côté des composants contiennent leurs styles locaux.

## Rôle des fichiers

### `src/app/page.tsx`

Page associée à la route `/`. Elle reste un Server Component et fournit les campagnes initiales au dashboard.

### `src/components/CampaignDashboard.tsx`

Composant client qui possède l'état principal :

```tsx
const [campaigns, setCampaigns] = useState(initialCampaigns);
```

Il relie le formulaire et la liste. Lorsqu'une campagne est créée, il produit un nouveau tableau et demande à React de mettre l'interface à jour.

### `src/components/CampaignForm.tsx`

Composant client contenant des champs contrôlés. Chaque champ possède une valeur dans un `useState` et la modifie avec `onChange`.

Le formulaire transmet la campagne créée au parent en appelant la prop `onCreateCampaign`.

### `src/components/CampaignList.tsx`

Reçoit un tableau `Campaign[]` par props et utilise `.map()` pour produire un élément de liste par campagne.

Chaque élément possède une `key` stable basée sur l'identifiant de la campagne.

### `src/components/CampaignStatusBadge.tsx`

Transforme un statut technique, par exemple `RUNNING`, en libellé et en couleur adaptés à l'utilisateur.

### `src/types/campaign.ts`

Définit les enums `CampaignStatus`, `CampaignChannel` et l'interface `Campaign`. Ces types constituent le contrat des données manipulées par les composants.

### `src/data/mockCampaigns.ts`

Contient les données initiales utilisées par le dashboard.

## Flux des données

```text
mockCampaigns
      ↓ initialCampaigns
CampaignDashboard
      ├── campaigns → CampaignList
      └── addCampaign → CampaignForm
                           ↓ onCreateCampaign
                     CampaignDashboard
                           ↓ setCampaigns
                     nouveau rendu React
```

Les valeurs descendent du parent vers les enfants par les props. Le formulaire prévient le parent en appelant une fonction reçue par prop.

## Périmètre actuel

- les données ne sont pas persistées ;
- un rafraîchissement rétablit les campagnes mockées ;
- aucune validation métier avancée ;
- aucune authentification ;
- aucun backend ni appel réseau ;
- aucun test automatisé à ce stade.
