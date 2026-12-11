// Fonction Avis Google - MODE DORMANT depuis le 11 décembre 2026.
//
// Raison : impossible de trouver la fiche Google Business APTA via l'API Places (New).
// Audit SEO Local en cours pour diagnostiquer le problème (fiche probablement non vérifiée,
// mal géolocalisée, ou nommée "ADTP" au lieu de "APTA" sur Google Maps).
//
// Une fois la fiche GBP corrigée et le Place ID moderne (ChIJ...) obtenu, remplacer
// cette fonction par l'implémentation /places/{PLACE_ID} stockée en historique Git.
//
// Variables d'env Netlify requises quand réactivé :
//   GOOGLE_PLACES_API_KEY (déjà en place, marquée secrète)

export default async () => {
  return new Response(
    JSON.stringify({
      status: "dormant",
      message: "Avis Google en cours de configuration.",
    }),
    {
      status: 503,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      },
    }
  );
};
