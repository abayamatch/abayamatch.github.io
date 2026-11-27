/*
  abayaMatch demo data
  =====================
  This file holds the sample stores and abayas. You can edit it without
  touching any other code.

  To use your own photo for an abaya:
    1. Put the photo in the "images" folder (for example images/layal.jpg).
    2. Set that abaya's image to the file name: image: "images/layal.jpg"
    3. Every abaya needs a photo.

  You can also replace a photo without editing anything: sign in to the
  Store Dashboard, open "My abayas", choose "Edit" and upload a new photo.

  colors: any of Black, Pink, Burgundy, Beige, Blue, Green, Purple, Gray, White
  sizes:  the sizes that are AVAILABLE (48, 50, 52, 54, 56, 58, 60)
  category: Open abayas, Closed abayas, Embroidered, Everyday, Occasion
  categories (optional): list more than one, e.g. ["Open abayas", "Occasion"]; the abaya appears once under each
  brand (optional): the abaya's brand, shown on product cards and pages, separate from the store
  stock (optional): "In stock", "Low stock" or "Out of stock" (out of stock abayas are hidden from customers)
*/
window.AM_DATA = {
  stores: [
    { id: "ward", name: "Ward Boutique", city: "Riyadh", owner: "Mona Al-Shehri", shipping: 25, status: "Active", plan: "Monthly", joined: "5 Sep 2026",
      about: "Elegant everyday and occasion abayas, tailored in Riyadh." },
    { id: "sadeem", name: "Sadeem", city: "Khobar", owner: "Nouf Al-Dossari", shipping: 30, status: "Active", plan: "Yearly", joined: "18 Aug 2026",
      about: "Soft fabrics and classic cuts with a modern finish." },
    { id: "tala", name: "Tala Abayas", city: "Jeddah", owner: "Rahaf Al-Harthi", shipping: 25, status: "Active", plan: "Yearly", joined: "2 Jul 2026",
      about: "Hand-embroidered abayas made in small batches." },
    { id: "ruba", name: "Ruba Collection", city: "Riyadh", owner: "Ruba Al-Fahad", shipping: 20, status: "Active", plan: "Monthly", joined: "11 Oct 2026",
      about: "Minimal closed abayas for work and everyday wear." },
    { id: "lamsa", name: "Lamsa Abayas", city: "Riyadh", owner: "Sara Al-Qahtani", shipping: 25, status: "Pending", plan: "Monthly", joined: "24 Nov 2026",
      about: "Waiting for approval." },
    { id: "noor", name: "Noor Boutique", city: "Jeddah", owner: "Huda Al-Harbi", shipping: 30, status: "Pending", plan: "Yearly", joined: "23 Nov 2026",
      about: "Waiting for approval." },
    { id: "sitr", name: "Dar Al Sitr", city: "Dammam", owner: "Reem Al-Otaibi", shipping: 25, status: "Pending", plan: "Monthly", joined: "22 Nov 2026",
      about: "Waiting for approval." }
  ],

  products: [
    { id: "jory", name: "Jory", store: "ward", price: 310, category: "Everyday", colors: ["Blue"], sizes: [48, 50, 52, 54], image: "images/jory.jpg",
      description: "A soft denim-blue abaya for easy daytime wear." },
    { id: "asma", name: "Asma", store: "ruba", price: 320, category: "Open abayas", colors: ["Blue"], sizes: [48, 50, 52, 54, 56, 58, 60], image: "images/asma.jpg",
      description: "A light sky-blue open abaya in airy linen." },
    { id: "rawa-chain", name: "Rawa Chain Abaya", brand: "Rawa (رواء)", store: "ward", price: 460, category: "Embroidered", colors: ["Black", "Burgundy"], sizes: [50, 52, 54, 56, 58], image: "images/rawa-chain.jpg",
      description: "A black abaya with burgundy suede-look panels and chain embroidery along the front and cuffs." },
    { id: "rawa-plum", name: "Rawa Plum Velvet", brand: "Rawa (رواء)", store: "ward", price: 520, category: "Occasion", colors: ["Burgundy", "Purple"], sizes: [52, 54, 56, 58, 60], image: "images/rawa-plum-velvet.jpg",
      description: "A deep plum crushed-velvet abaya with a soft, relaxed drape." },
    { id: "rawa-wine", name: "Rawa Wine Velvet", brand: "Rawa (رواء)", store: "ward", price: 540, category: "Occasion", colors: ["Burgundy"], sizes: [50, 52, 54, 56, 58], image: "images/rawa-wine-velvet.jpg",
      description: "A wine-red crushed-velvet abaya with a dark shimmer panel across the shoulders." },
    { id: "aya-jewel", name: "Aya Jewel Velvet", brand: "Aya (آيا)", store: "ward", price: 580, category: "Open abayas", categories: ["Open abayas", "Occasion"], colors: ["Green"], sizes: [50, 52, 54, 56, 58], image: "images/aya-jewel-velvet.jpg",
      description: "An open velvet abaya in deep green with jewel-tone teal, purple and amber, finished with flared sleeves and a dark velvet hem." },
    { id: "aya-olive", name: "Aya Olive Velvet", brand: "Aya (آيا)", store: "ward", price: 560, category: "Open abayas", categories: ["Open abayas", "Occasion"], colors: ["Green"], sizes: [52, 54, 56, 58, 60], image: "images/aya-olive-velvet.jpg",
      description: "A draped olive-green velvet abaya with woven checked panels down the front and on the cuffs." },
    { id: "aya-emerald", name: "Aya Emerald Print", brand: "Aya (آيا)", store: "ward", price: 520, category: "Open abayas", categories: ["Open abayas", "Occasion"], colors: ["Green"], sizes: [48, 50, 52, 54, 56], image: "images/aya-emerald-print.jpg",
      description: "An open emerald abaya with a soft suede-look panel and geometric printed silk sides in teal, olive and cream." },
    { id: "pink-pastel", name: "Pastel Pink Abaya", brand: "", store: "ward", price: 390, category: "Open abayas", colors: ["Pink"], sizes: [50, 52, 54, 56, 58], image: "images/pink-pastel.jpg",
      description: "A flowing open abaya in soft pastel pink with watercolor tones of lilac and blue, worn over a white inner dress." },
    { id: "pink-lace", name: "Blush Lace Cuff Abaya", brand: "", store: "ward", price: 410, category: "Open abayas", colors: ["Pink"], sizes: [48, 50, 52, 54, 56], image: "images/pink-lace.jpg",
      description: "A blush-pink open abaya in a smooth crepe with delicate lace trim at the cuffs." },
    { id: "had-charcoal", name: "HAD Charcoal Abaya", brand: "HAD (حاد)", store: "ward", price: 350, category: "Open abayas", colors: ["Gray"], sizes: [50, 52, 54, 56, 58], image: "images/had-charcoal.jpg",
      description: "A relaxed open abaya in charcoal gray with wide kimono sleeves, a light chiffon front panel and a woven label on the sleeve." },
    { id: "had-velvet", name: "HAD Silver Velvet Abaya", brand: "HAD (حاد)", store: "ward", price: 590, category: "Open abayas", colors: ["Gray", "Black"], sizes: [52, 54, 56, 58, 60], image: "images/had-silver-velvet.jpg",
      description: "An open velvet abaya in black and silver-gray, with beaded trim down the front and thumb-hole cuffs." },
    { id: "white-landscape", name: "Ivory Landscape Abaya", brand: "", store: "ward", price: 450, category: "Closed abayas", colors: ["White"], sizes: [50, 52, 54, 56, 58], image: "images/white-landscape.jpg",
      description: "A flowing ivory-white abaya with wide sleeves and soft landscape-print bands in pastel pink, mint and gold at the cuffs and hem." },
    { id: "rawa-linen", name: "Rawa Beige Linen", brand: "Rawa (رواء)", store: "ward", price: 380, category: "Open abayas", categories: ["Open abayas", "Everyday"], colors: ["Beige"], sizes: [50, 52, 54, 56, 58], image: "images/rawa-beige-linen.jpg",
      description: "A relaxed open abaya in textured beige linen with a soft collar, button placket and full flared skirt." },
    { id: "had-cream", name: "HAD Cream Stitch Abaya", brand: "HAD (حاد)", store: "ward", price: 420, category: "Open abayas", categories: ["Open abayas", "Everyday"], colors: ["Beige"], sizes: [48, 50, 52, 54, 56], image: "images/had-cream-stitch.jpg",
      description: "A light cream-beige open abaya in a soft woven fabric with olive diamond motifs and a stitched border at the hem and cuffs." },
    { id: "black-lace-trim", name: "Black Lace Trim Abaya", brand: "", store: "ward", price: 330, category: "Closed abayas", categories: ["Closed abayas", "Everyday"], colors: ["Black"], sizes: [50, 52, 54, 56, 58], image: "images/black-lace-trim.jpg",
      description: "A flowing black abaya with wide sleeves and delicate cream lace trim at the shoulders and cuffs." },
    { id: "black-textured", name: "Black Textured Abaya", brand: "", store: "ward", price: 340, category: "Closed abayas", categories: ["Closed abayas", "Everyday"], colors: ["Black"], sizes: [48, 50, 52, 54, 56], image: "images/black-textured.jpg",
      description: "A full black abaya in a softly textured crinkle fabric with a smooth front panel." },
    { id: "black-velvet", name: "Black Velvet Abaya", brand: "", store: "ward", price: 420, category: "Closed abayas", categories: ["Closed abayas", "Everyday"], colors: ["Black"], sizes: [52, 54, 56, 58, 60], image: "images/black-velvet.jpg",
      description: "A relaxed black velvet abaya with wide batwing sleeves and soft pleated satin cuffs." }
  ]
};
