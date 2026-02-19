# Ceremony — Presskitmapp

Den här mappen innehåller allt presskitmaterial för Ceremony.

## Hur du lägger till material

### Pressfoton
1. Lägg foton i `photos/` — t.ex. `1.jpg`, `2.jpg` etc.
2. Skapa thumbnails (ca 400x400 px) och döp dem `1_thumb.jpg`, `2_thumb.jpg` etc.
3. Öppna `src/data/ceremony.ts` och lägg till dem i `presskit.photos`:

```typescript
photos: [
  { label: "Livefoto 1", thumb: "/presskit/photos/1_thumb.jpg", full: "/presskit/photos/1.jpg" },
  { label: "Livefoto 2", thumb: "/presskit/photos/2_thumb.jpg", full: "/presskit/photos/2.jpg" },
],
```

### Logotyper
1. Lägg logotyper i `logos/` — t.ex. `ceremony_black.png`, `ceremony_white.png`
2. Öppna `src/data/ceremony.ts` och lägg till dem i `presskit.logos`:

```typescript
logos: [
  { label: "Logotyp (svart, PNG)", file: "/presskit/logos/ceremony_black.png" },
  { label: "Logotyp (vit, PNG)", file: "/presskit/logos/ceremony_white.png" },
],
```

### Bio (PDF)
1. Lägg PDF i den här mappen — t.ex. `bio_ceremony.pdf`
2. Uppdatera i `src/data/ceremony.ts`:

```typescript
bioPdf: "/presskit/bio_ceremony.pdf",
```

### Rider (PDF)
1. Lägg rider-PDF här — t.ex. `rider_ceremony.pdf`
2. Uppdatera i `src/data/ceremony.ts`:

```typescript
rider: "/presskit/rider_ceremony.pdf",
```

### Hela presspaketet (ZIP)
1. Skapa ett ZIP-arkiv med allt (foton, logotyper, bio, rider)
2. Döp det `presskit.zip` och lägg det här
3. Uppdatera i `src/data/ceremony.ts`:

```typescript
downloadAll: "/presskit/presskit.zip",
```

---

Inga kodskunskaper behövs utöver att uppdatera `ceremony.ts` — ändringarna syns direkt efter deploy.
