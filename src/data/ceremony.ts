export const ceremony = {
  name: "Ceremony",
  tagline: "Musik som skapas i mötet med lyssnaren — bara här, bara nu.",
  taglineEn: "Music created in the meeting with the listener — only here, only now.",

  conceptShort:
    "Ceremony är ett band vars musik inte kan spelas in en gång för alla. Den skapas i stunden, i mötet med dig.",

  conceptLong: `Ceremony är mer än ett band — det är en filosofi om hur musik görs och upplevs.

Namnet pekar på kärnan: varje framförande är en ceremoni. Musiken har en stark grund, men den fulländas i mötet med lyssnaren. Den finns bara i detta ögonblick, och skapas tillsammans.

Det är svängigt, improvisatoriskt, glädjefyllt. Du bjuds inte in som publik — du bjuds in som deltagare.`,

  conceptShortEn:
    "Ceremony is a band whose music cannot be recorded once and for all. It is created in the moment, in the meeting with you.",

  conceptLongEn: `Ceremony is more than a band — it is a philosophy about how music is made and experienced.

The name points to the core: every performance is a ceremony. The music has a strong foundation, but it is completed in the meeting with the listener. It exists only in this moment, and is created together.

It is swinging, improvisatory, joyful. You are not invited as an audience — you are invited as a participant.`,

  sound: `Melodiska gitarrslingor med rötter i svensk folkmusik. Trummar och rytm från dansinspirerade traditioner världen över. I hög grad akustiskt. Svängigt, råt, glädjefyllt.`,

  soundEn: `Melodic guitar lines rooted in Swedish folk music. Drums and rhythm drawn from dance-inspired traditions from around the world. Largely acoustic. Swinging, raw, joyful.`,

  inspirations: [
    {
      name: "Sons of Kemet",
      note: "Genomtänkt budskap och ställningstagande. Att musik kan bära en hel ideologi.",
    },
    {
      name: "Wild Birds and Peace Drums",
      note: "Avskalat, råt sound och exceptionella livespelningar.",
    },
  ],

  members: [
    {
      name: "Jonas Lennermo",
      role: "Trummor & Slagverk",
      roleEn: "Drums & Percussion",
      bio: "Trummis och konstnärlig drivkraft bakom Ceremony. Utforskar hur rytm och ceremoni kan skapa en gemensam stund med lyssnaren.",
    },
    {
      name: "Jonathan Berglund",
      role: "Gitarr",
      roleEn: "Guitar",
      bio: "Gitarrist med rötter i nordisk folkmusik och ett öra för det oväntade melodiska.",
    },
  ],

  shows: [
    // Inga bekräftade spelningar ännu.
    // Lägg till på formatet:
    // { date: "2025-06-14", venue: "Venue Name", city: "Palermo", country: "Italien", ticketUrl: "" },
  ] as Array<{
    date: string;
    venue: string;
    city: string;
    country: string;
    ticketUrl?: string;
  }>,

  contact: {
    email: "ceremony@jonaslennermomusic.com",
    instagram: "",
    instagramHandle: "",
    // Lägg till övriga kanaler här
  },

  presskit: {
    bioShort: `Ceremony är ett duo bestående av Jonas Lennermo (trummor) och Jonathan Berglund (gitarr). Deras musik är djupt förankrad i improvisation och live-framförandet — varje konsert är en ceremoni som skapas i mötet med publiken. Med influenser från Sons of Kemet och Wild Birds and Peace Drums förenas nordisk folkmusiktradition med rytmiska influenser från hela världen.`,

    bioShortEn: `Ceremony is a duo consisting of Jonas Lennermo (drums) and Jonathan Berglund (guitar). Their music is deeply rooted in improvisation and live performance — every concert is a ceremony created in the meeting with the audience. Drawing on influences from Sons of Kemet and Wild Birds and Peace Drums, Nordic folk tradition meets rhythmic influences from around the world.`,

    bioPdf: "", // Lägg till: "/presskit/bio_ceremony.pdf"

    photos: [
      // Lägg till pressfoton här när de finns:
      // { label: "Livefoto 1", thumb: "/presskit/photos/1_thumb.jpg", full: "/presskit/photos/1.jpg" },
    ] as Array<{ label: string; thumb: string; full: string }>,

    logos: [
      // Lägg till logotyper här när de finns:
      // { label: "Logotyp (svart, PNG)", file: "/presskit/logos/ceremony_black.png" },
      // { label: "Logotyp (vit, PNG)", file: "/presskit/logos/ceremony_white.png" },
    ] as Array<{ label: string; file: string }>,

    rider: "", // Lägg till: "/presskit/rider_ceremony.pdf"

    downloadAll: "", // Lägg till: "/presskit/presskit.zip" när det finns
  },
}
