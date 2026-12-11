/* Demo data. Replace with real producer data before printing codes. */
window.GROVES = {
  armeni: {
    id: "armeni",
    name: { el: "Λιόφυτο Αρμένων", en: "Armeni Grove" },
    village: { el: "Αρμένοι, Ρέθυμνο", en: "Armeni, Rethymno" },
    producer: { el: "Γιώργης Κουτσουράκης", en: "Giorgos Koutsourakis" },
    area: 2.4,
    trees: 180,
    variety: { el: "Κορωνέικη", en: "Koroneiki" },
    altitude: 320,
    harvest: {
      from: "2026-11-14",
      to: "2026-12-09",
      method: { el: "Πρώιμη συγκομιδή με το χέρι", en: "Early harvest by hand" },
      mill: { el: "Ελαιουργείο Αρμένων", en: "Armeni olive mill" },
      temp: 26,
      litres: 310
    },
    taste: {
      el: ["Φρουτώδες", "Πικρό", "Πιπεράτο"],
      en: ["Fruity", "Bitter", "Peppery"]
    },
    acidity: 0.28,
    price: "14 € / 500 ml",
    shops: {
      el: ["Ταβέρνα «Η Ελιά», Αρμένοι", "Παντοπωλείο Κορνάρου, Ρέθυμνο", "Λαϊκή αγορά Ρεθύμνου, Σάββατο"],
      en: ["Taverna \"I Elia\", Armeni", "Kornaros grocery, Rethymno", "Rethymno farmers market, Saturday"]
    },
    story: {
      el: "Ο παππούς του Γιώργη φύτεψε αυτές τις ελιές το 1958. Τα δέντρα είναι ψηλά και ακατάστατα, και γι' αυτό ο καρπός μαζεύεται με τα χέρια. Το λάδι πηγαίνει στο μύλο την ίδια μέρα.",
      en: "Giorgos's grandfather planted these trees in 1958. The trees are tall and wild, so the fruit is picked by hand. The oil goes to the mill the same day."
    },
    contact: { phone: "+306900000001", email: "armeni@example.gr" },
    map: "Armeni Rethymno Crete"
  },
  viannos: {
    id: "viannos",
    name: { el: "Ελαιώνας Βιάννου", en: "Viannos Grove" },
    village: { el: "Άνω Βιάννος, Ηράκλειο", en: "Ano Viannos, Heraklion" },
    producer: { el: "Μαρία Πετράκη", en: "Maria Petrakis" },
    area: 1.8,
    trees: 140,
    variety: { el: "Κορωνέικη", en: "Koroneiki" },
    altitude: 480,
    harvest: {
      from: "2026-11-20",
      to: "2026-12-15",
      method: { el: "Πρώιμη συγκομιδή με το χέρι", en: "Early harvest by hand" },
      mill: { el: "Αγροτικός Συνεταιρισμός Βιάννου", en: "Viannos cooperative mill" },
      temp: 25,
      litres: 240
    },
    taste: {
      el: ["Βότανα", "Πικρό", "Αμύγδαλο"],
      en: ["Herbs", "Bitter", "Almond"]
    },
    acidity: 0.31,
    price: "13 € / 500 ml",
    shops: {
      el: ["Φούρνος Βιάννου", "Παντοπωλείο Άνω Βιάννου"],
      en: ["Viannos bakery", "Ano Viannos grocery"]
    },
    story: {
      el: "Ο ελαιώνας είναι σε πλαγιά 480 μέτρων, πάνω από το χωριό. Η Μαρία κρατά το λάδι σε ανοξείδωτη δεξαμενή και το εμφιαλώνει μόνη της, λίγα μπουκάλια τη φορά.",
      en: "The grove sits on a slope at 480 metres, above the village. Maria keeps the oil in a steel tank and bottles it herself, a few bottles at a time."
    },
    contact: { phone: "+306900000002", email: "viannos@example.gr" },
    map: "Ano Viannos Crete"
  },
  messara: {
    id: "messara",
    name: { el: "Λιόφυτο Μεσσαράς", en: "Messara Grove" },
    village: { el: "Βώροι, Ηράκλειο", en: "Voroi, Heraklion" },
    producer: { el: "Νίκος και Δημήτρης Φανουράκης", en: "Nikos and Dimitris Fanourakis" },
    area: 3.2,
    trees: 260,
    variety: { el: "Κορωνέικη", en: "Koroneiki" },
    altitude: 90,
    harvest: {
      from: "2026-11-05",
      to: "2026-12-01",
      method: { el: "Πρώιμη συγκομιδή, μηχανή και χέρι", en: "Early harvest, machine and hand" },
      mill: { el: "Ελαιουργείο Βώρων", en: "Voroi olive mill" },
      temp: 27,
      litres: 520
    },
    taste: {
      el: ["Ώριμος καρπός", "Απαλό", "Πιπεράτο"],
      en: ["Ripe fruit", "Mild", "Peppery"]
    },
    acidity: 0.34,
    price: "11 € / 500 ml",
    shops: {
      el: ["Μουσείο Ελιάς Βώρων", "Αγορά Ηρακλείου, οδός 1866"],
      en: ["Voroi Olive Museum shop", "Heraklion market, 1866 Street"]
    },
    story: {
      el: "Δύο αδέρφια, ένας κάμπος, 260 δέντρα. Η σοδειά του 2026 ήταν μικρή, αλλά το λάδι βγήκε δυνατό. Πουλάνε κυρίως από το σπίτι και στο μουσείο.",
      en: "Two brothers, one plain, 260 trees. The 2026 crop was small, but the oil came out strong. They sell mostly from home and at the museum."
    },
    contact: { phone: "+306900000003", email: "messara@example.gr" },
    map: "Voroi Crete"
  }
};
