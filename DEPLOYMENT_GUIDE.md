# Guide de Déploiement - Guinar Market 🇸🇳

## Étape 1: Configuration de la Base de Données

### 1.1 Exécuter le Script de Migration

Connectez-vous à votre tableau de bord Supabase et exécutez le script suivant dans l'éditeur SQL:

```sql
-- Add missing columns to orders table
ALTER TABLE orders ADD COLUMN IF NOT EXISTS quantity INTEGER DEFAULT 1;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_fee INTEGER DEFAULT 0;

-- Add missing columns to announcements table  
ALTER TABLE announcements ADD COLUMN IF NOT EXISTS breeder_phone TEXT;
ALTER TABLE announcements ADD COLUMN IF NOT EXISTS description TEXT;

-- Ensure status columns exist with proper defaults
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='orders' AND column_name='status'
  ) THEN
    ALTER TABLE orders ADD COLUMN status TEXT DEFAULT 'Pending' NOT NULL;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='announcements' AND column_name='status'
  ) THEN
    ALTER TABLE announcements ADD COLUMN status TEXT DEFAULT 'Pending' NOT NULL;
  END IF;
END $$;
```

### 1.2 Vérifier les Colonnes

Exécutez ces requêtes pour vérifier que toutes les colonnes sont présentes:

```sql
SELECT column_name, data_type, column_default 
FROM information_schema.columns 
WHERE table_name = 'orders'
ORDER BY ordinal_position;

SELECT column_name, data_type, column_default 
FROM information_schema.columns 
WHERE table_name = 'announcements'
ORDER BY ordinal_position;
```

### 1.3 Vérifier les Politiques RLS

Assurez-vous que les politiques de sécurité au niveau des lignes (RLS) sont actives:

```sql
-- Vérifier que RLS est activé
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN ('orders', 'announcements');
```

---

## Étape 2: Variables d'Environnement

Vérifiez que votre fichier `.env.local` contient:

```env
NEXT_PUBLIC_SUPABASE_URL=https://[votre-projet].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=[votre-clé-anon]
```

---

## Étape 3: Tests Fonctionnels

### 3.1 Test du Flux de Commande

1. Naviguez vers `/marche`
2. Sélectionnez un poids (ex: 1.8 kg)
3. Sélectionnez une quantité (ex: 2)
4. Cliquez sur "Commander cet Article"
5. Remplissez:
   - Nom: `Test Client`
   - Téléphone: `771234567`
   - Zone: `Dakar Plateau/Médina`
   - Paiement: `Wave`
6. Cliquez sur "Lancer ma Commande"
7. **Vérifications**:
   - ✅ Message de succès s'affiche
   - ✅ WhatsApp s'ouvre avec le bon message
   - ✅ Commande apparaît dans `/admin` (PIN: 2024)
   - ✅ Console du navigateur: pas d'erreurs

### 3.2 Test du Flux d'Annonce

1. Naviguez vers `/annonces/nouveau`
2. Remplissez:
   - Nom: `Ferme Test`
   - Poids: `1.9`
   - Quantité: `100`
   - Prix: `3500`
   - Localisation: `Thiès`
   - Téléphone: `771234567`
3. Cliquez sur "Lancer la Publication"
4. **Vérifications**:
   - ✅ Message de succès
   - ✅ Redirection vers `/annonces`
   - ✅ Annonce apparaît dans `/admin` > Approbations
   - ✅ Console: pas d'erreurs

### 3.3 Test du Tableau de Bord Admin

1. Naviguez vers `/admin`
2. Entrez le PIN: `2024`
3. **Vérifications**:
   - ✅ Onglet "Commandes" affiche les commandes
   - ✅ Onglet "Approbations" affiche les annonces en attente
   - ✅ Onglet "Trafic" affiche les statistiques
   - ✅ Bouton de rafraîchissement fonctionne
   - ✅ Changement de statut de commande fonctionne
   - ✅ Approbation/Rejet d'annonce fonctionne
   - ✅ Bouton "Synthèse Globale" ouvre la fenêtre d'impression

---

## Étape 4: Tests de Design

### 4.1 Responsive Design

Testez sur:
- **Desktop**: 1920x1080 (Chrome DevTools)
- **Tablet**: 768px (iPad)
- **Mobile**: 375px (iPhone SE)

**Points à vérifier**:
- ✅ Logo visible et bien dimensionné
- ✅ Menu mobile fonctionne
- ✅ Cartes de produits s'adaptent
- ✅ Formulaires utilisables
- ✅ Boutons accessibles

### 4.2 Visibilité des Éléments

- ✅ Icône "S'identifier" (UserCircle) visible dans la navbar
- ✅ Barre de défilement visible (gris foncé)
- ✅ Tous les boutons ont un bon contraste
- ✅ Textes lisibles sur tous les fonds

---

## Étape 5: Performance

### 5.1 Console du Navigateur

Ouvrez la console (F12) et vérifiez:
- ✅ Aucune erreur rouge
- ✅ Pas d'avertissements critiques
- ✅ Les logs de débogage s'affichent correctement

### 5.2 Temps de Chargement

- Page d'accueil: < 3 secondes
- Page marché: < 3 secondes
- Page annonces: < 4 secondes (avec données)
- Admin: < 4 secondes (avec données)

---

## Étape 6: Sécurité

### 6.1 Points de Sécurité Actuels

⚠️ **À améliorer avant production**:
- Le PIN admin (`2024`) est codé en dur
- Les politiques RLS permettent toutes les opérations
- Pas de rate limiting sur les insertions

✅ **Déjà en place**:
- Variables d'environnement pour Supabase
- Validation côté client
- Messages d'erreur informatifs (sans exposer les détails sensibles)

### 6.2 Recommandations pour Production

1. **Authentification Admin**: Remplacer le PIN par Supabase Auth
2. **RLS Policies**: Restreindre les updates/deletes aux admins authentifiés
3. **Rate Limiting**: Ajouter Supabase Edge Functions avec rate limiting
4. **HTTPS**: S'assurer que le site est servi en HTTPS
5. **Monitoring**: Configurer Sentry ou équivalent pour les erreurs

---

## Étape 7: Déploiement

### 7.1 Build de Production

```bash
npm run build
```

Vérifiez qu'il n'y a pas d'erreurs de build.

### 7.2 Déploiement sur Vercel (Recommandé)

1. Connectez votre repo GitHub à Vercel
2. Configurez les variables d'environnement:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Déployez

### 7.3 Test Post-Déploiement

Répétez tous les tests fonctionnels sur l'URL de production.

---

## Checklist Finale

- [ ] Script SQL de migration exécuté
- [ ] Toutes les colonnes vérifiées
- [ ] Variables d'environnement configurées
- [ ] Test de commande réussi
- [ ] Test d'annonce réussi
- [ ] Test admin réussi
- [ ] Tests responsive OK
- [ ] Aucune erreur console
- [ ] Performance acceptable
- [ ] Build de production réussi
- [ ] Déployé sur Vercel
- [ ] Tests post-déploiement OK

---

## Informations Importantes

### Identifiants Admin
- **URL**: `/admin`
- **PIN**: `2024`

### Contact WhatsApp
- **Numéro**: 221 78 603 79 13

### Support Technique
En cas de problème:
1. Vérifiez la console du navigateur
2. Vérifiez les logs Supabase
3. Vérifiez que toutes les colonnes existent dans les tables

---

## Améliorations Futures Recommandées

1. **Authentification Complète**: Supabase Auth pour les clients et éleveurs
2. **Paiement en Ligne**: Intégration Wave/Orange Money API
3. **Notifications**: SMS ou push pour les commandes
4. **Gestion de Stock**: Décrémenter automatiquement le stock
5. **Tableau de Bord Éleveur**: Interface dédiée pour les producteurs
6. **Analytics**: Google Analytics ou Plausible
7. **SEO**: Métadonnées optimisées pour chaque page
8. **PWA**: Transformer en Progressive Web App
