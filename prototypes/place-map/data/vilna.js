// Curated place map: Vilna
//
// A curator picks collection objects and places them on the map.
//
// Books and Yizkor books are referenced by collection record ID (`ref`). Their title,
// Yiddish title, author, year, link and cover come from the collection data exports
// (spielberg_located.parquet, yizkor_located.parquet) via ../build-records.sh, so
// nothing about the object itself is typed in here.
// Oral histories and audio aren't in those exports yet, so they still carry their own
// title/creator/year/url (real records from yiddishbookcenter.org).
// Newspapers are SAMPLE items (no Vilna newspapers found online yet).
//
// Fields:
//   ref       collection record ID (item_id) — details pulled from the collection data
//   type      decides the pin icon + colour (see ITEM_TYPES in ../index.html)
//   pinLabel  curator: name of the spot the pin marks; lat/lng = pin position (approximate)
//   note      curator: optional one-line note shown when the item is selected
//   zoom      curator: optional, how close to fly in when selected
//   url       (non-collection items only) path of the item's page on yiddishbookcenter.org
//   search    for authors: the search term used to link to a pre-filled site search
//   sample    true = made-up item with no page on the live site
window.PLACE_MAPS = window.PLACE_MAPS || {};
window.PLACE_MAPS.vilna = {
  siteBase: "https://www.yiddishbookcenter.org",
  place: {
    name: "Vilna",
    yiddish: "ווילנע",
    variants: ["Vilnius", "Wilno", "Vilne"],
    nickname: "Yerushalayim d'Lite — the Jerusalem of Lithuania",
    intro:
      "For centuries Vilna was a capital of Jewish learning and Yiddish culture: home to the Vilna Gaon, the Romm printing house, the Strashun Library and YIVO. Explore books, recordings, oral histories and memorial books connected to the city and the towns around it.",
    center: [54.6855, 25.2800],
    zoom: 14,
  },

  items: [
    // ---- Books (Spielberg Digital Yiddish Library) ----
    { id: "b1", type: "book", pinLabel: "Former ghetto, Rudnicki Street", lat: 54.6786, lng: 25.2818,
      note: "Sutzkever's account of the Vilna ghetto, published in Paris by the Farband of Vilna Jews in France.",
      ref: "spb-nybc200748" },
    { id: "b2", type: "book", pinLabel: "Former ghetto theatre", lat: 54.6792, lng: 25.2830,
      note: "Songs written and sung in the Vilna ghetto, collected after the war.",
      ref: "spb-dosgezangfunvi00kacz" },
    { id: "b3", type: "book", pinLabel: "Old Town", lat: 54.6952, lng: 25.2781,
      note: "Stories of Grade's mother and the Vilna of his youth.",
      ref: "spb-nybc201659" },
    { id: "b4", type: "book", pinLabel: "Synagogue courtyard", lat: 54.6809, lng: 25.2840,
      note: "Grade's first book of poems, published in Vilna by Kletskin while he was part of Yung Vilne.",
      ref: "spb-nybc202125" },
    { id: "b5", type: "book", pinLabel: "B. Kletskin publishing house", lat: 54.6800, lng: 25.2858,
      note: "Kulbak's collected works, published in Vilna by B. Kletskin.",
      ref: "spb-nybc202782" },
    { id: "b6", type: "book", pinLabel: "Yidishe gas", lat: 54.6814, lng: 25.2843,
      note: "Early poems, published in Vilna by the Association of Jewish Writers and Journalists.",
      ref: "spb-shirim00kulb" },
    { id: "b7", type: "book", pinLabel: "Old Town", lat: 54.6822, lng: 25.2862,
      note: "A history of the Yung Vilne group of young writers and artists.",
      ref: "spb-nybc210319" },
    { id: "b8", type: "book", pinLabel: "YIVO building, Vivulskio Street", lat: 54.6788, lng: 25.2702,
      note: "Report of YIVO's 1929 conference held in Vilna.",
      ref: "spb-nybc206131" },
    { id: "b9", type: "book", pinLabel: "Former ghetto hospital", lat: 54.6782, lng: 25.2826,
      note: "A doctor's account of the struggle for health in the Vilna ghetto.",
      ref: "spb-nybc210828" },
    { id: "b10", type: "book", pinLabel: "Site of the Gaon's kloyz", lat: 54.6806, lng: 25.2846,
      note: "A biography of Elijah ben Solomon Zalman, the Vilna Gaon.",
      ref: "spb-nybc205147" },

    // ---- Yizkor (memorial) books: shown as ordinary books ----
    { id: "y1", type: "book", pinLabel: "Vilna", lat: 54.6829, lng: 25.2885,
      note: "A memorial anthology for Jewish Vilna.",
      ref: "yzk-nybc313669" },
    { id: "y2", type: "book", pinLabel: "Smorgon (Smarhon)", lat: 54.4797, lng: 26.3972, zoom: 12,
      note: "Memorial book for Smorgon, in the Vilna district.",
      ref: "yzk-nybc314002" },
    { id: "y3", type: "book", pinLabel: "Olkenik (Valkininkai)", lat: 54.3597, lng: 24.8436, zoom: 12,
      note: "Memorial book for the community of Olkenik, Vilna province.",
      ref: "yzk-nybc301869" },
    { id: "y4", type: "book", pinLabel: "Vileyka (Vilejka)", lat: 54.4914, lng: 26.9264, zoom: 12,
      note: "Memorial book for Vileyka and its district, Vilna province.",
      ref: "yzk-nybc301582" },

    // ---- Newspapers: SAMPLE items (no Vilna newspapers found on the live site yet) ----
    { id: "n1", type: "newspaper", title: "Der tog", creator: "Vol. 12, issue 148", year: 1931, sample: true,
      pinLabel: "Editorial office, Old Town", lat: 54.6834, lng: 25.2856,
      note: "Vilna's leading Yiddish daily between the wars." },
    { id: "n2", type: "newspaper", title: "Vilner tog", creator: "Vol. 3, issue 72", year: 1926, sample: true,
      pinLabel: "Printing works, Daytshe gas", lat: 54.6803, lng: 25.2862,
      note: "News, literature and debate for the city's Yiddish readers." },
    { id: "n3", type: "newspaper", title: "Di tsayt", creator: "Issue 21", year: 1935, sample: true,
      pinLabel: "Editorial office, Zavalne gas", lat: 54.6772, lng: 25.2790,
      note: "Weekly paper featuring young Vilna writers." },

    // ---- Audio (Frances Brandt Online Yiddish Audio Library) ----
    { id: "a1", type: "audio", title: "Sutzkever recites 13 poems", creator: "Avrom Sutzkever", year: null,
      pinLabel: "YIVO building, Vivulskio Street", lat: 54.6791, lng: 25.2697,
      note: "The poet reads thirteen of his own poems.",
      url: "/collections/archival-recordings/frances-brandt/fbr-976_4975/sutzkever-recites-13-poems-avrom-sutzkever" },
    { id: "a2", type: "audio", title: "The Young Vilna group of writers, and the \"Ballad of Yung Vilne\"", creator: "Avrom Sutzkever", year: null,
      pinLabel: "Old Town", lat: 54.6818, lng: 25.2868,
      note: "Sutzkever on the Yung Vilne group, reading his ballad about it.",
      url: "/collections/archival-recordings/frances-brandt/fbr-121_4121/young-vilna-group-writers-and-reads-ballad-young-vilna-avrom-sutzkever" },
    { id: "a3", type: "audio", title: "Speech at the ghetto memorial", creator: "Shmerke Kaczerginski", year: 1953,
      pinLabel: "Former ghetto gate", lat: 54.6780, lng: 25.2810,
      note: "Kaczerginski speaks at a memorial for the Vilna ghetto.",
      url: "/collections/archival-recordings/frances-brandt/fbr-40_4040/speech-ghetto-memorial-shmerke-katsherginski" },
    { id: "a4", type: "audio", title: "41st anniversary of the Vilna ghetto: Vilna memorial", creator: "Memorial evening", year: 1984,
      pinLabel: "Former ghetto", lat: 54.6790, lng: 25.2815,
      note: "A memorial evening marking the liquidation of the Vilna ghetto.",
      url: "/collections/archival-recordings/frances-brandt/fbr-1259_5254/41st-anniversary-vilna-ghetto-vilna-memorial" },

    // ---- Oral histories (Wexler Oral History Project): full interviews + excerpts ----
    { id: "o1", type: "oral_history", title: "Liba Augenfeld", creator: "Full interview", year: 2012,
      pinLabel: "Old Town", lat: 54.6818, lng: 25.2838,
      note: "Vilna native, former Jewish partisan and Yiddish cultural activist.",
      url: "/collections/oral-histories/interviews/woh-fi-0000314/liba-augenfeld-2012" },
    { id: "o2", type: "oral_history", title: "Remembering literary landmarks of pre-war Vilne", creator: "Liba Augenfeld · excerpt", year: 2012,
      pinLabel: "Strashun Library", lat: 54.6806, lng: 25.2832,
      note: "Libraries and publishing houses of pre-war Vilna.",
      url: "/collections/oral-histories/excerpts/woh-ex-0002152/libraries-and-publishing-houses-remembering-literary-landmarks-pre-war-vilne-vilna" },
    { id: "o3", type: "oral_history", title: "Samuel (Shmuel) Bak", creator: "Full interview", year: 2014,
      pinLabel: "Old Town", lat: 54.6830, lng: 25.2872,
      note: "Jewish artist born in Vilna.",
      url: "/collections/oral-histories/interviews/woh-fi-0000641/samuel-shmuel-bak-2014" },
    { id: "o4", type: "oral_history", title: "Hidden among the books in Vilna", creator: "Samuel Bak · excerpt", year: 2014,
      pinLabel: "Former ghetto", lat: 54.6784, lng: 25.2834,
      note: "Bak remembers spending the end of the Second World War hidden among books.",
      url: "/collections/oral-histories/excerpts/woh-ex-0004143/we-spent-end-world-war-two-hidden-among-books-vilna" },
    { id: "o5", type: "oral_history", title: "Visiting Max Weinreich in the YIVO building", creator: "Gabriel Weinreich · excerpt", year: 2013,
      pinLabel: "YIVO building, Vivulskio Street", lat: 54.6785, lng: 25.2707,
      note: "The son of YIVO's co-founder remembers the institute in Vilna.",
      url: "/collections/oral-histories/excerpts/woh-ex-0002412/visiting-max-weinreich-yivo-building-vilna" },
    { id: "o6", type: "oral_history", title: "Mira (Mirele) Sutzkever", creator: "Full interview", year: 2014,
      pinLabel: "YIVO building (Paper Brigade)", lat: 54.6782, lng: 25.2712,
      note: "The daughter of poet Avrom Sutzkever talks about her father and his work.",
      url: "/collections/oral-histories/interviews/woh-fi-0000570/mira-mirele-sutzkever-2014" },
    { id: "o7", type: "oral_history", title: "Shimon Alperovitch", creator: "Full interview", year: 2012,
      pinLabel: "Jewish Community of Lithuania, Pylimo Street", lat: 54.6797, lng: 25.2787,
      note: "Co-president of the Lithuanian Jewish Community.",
      url: "/collections/oral-histories/interviews/woh-fi-0000328/shimon-alperovitch-2012" },

    // ---- Authors: link to a site search for the author ----
    { id: "p1", type: "author", title: "Avrom Sutzkever", creator: "Poet, 1913–2010", year: null, search: "Sutzkever",
      pinLabel: "YIVO building (Paper Brigade)", lat: 54.6779, lng: 25.2702,
      note: "Member of the Paper Brigade that hid books and documents from the Nazis." },
    { id: "p2", type: "author", title: "Chaim Grade", creator: "Novelist and poet, 1910–1982", year: null, search: "Chaim Grade",
      pinLabel: "Old Town", lat: 54.6957, lng: 25.2790,
      note: "Grew up in Vilna; a founder of the Yung Vilne literary group." },
    { id: "p3", type: "author", title: "Moyshe Kulbak", creator: "Poet and novelist, 1896–1940", year: null, search: "Kulbak",
      pinLabel: "Old Town", lat: 54.6825, lng: 25.2855,
      note: "Taught in Vilna in the 1920s; his collected works were published here by Kletskin." },
    { id: "p4", type: "author", title: "Shmerke Kaczerginski", creator: "Poet and collector, 1908–1954", year: null, search: "Kaczerginski",
      pinLabel: "Former ghetto", lat: 54.6789, lng: 25.2824,
      note: "Wrote and gathered ghetto songs; Paper Brigade member." },
  ],
};
