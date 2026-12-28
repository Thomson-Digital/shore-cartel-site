const CONFIG = {
  HERO_VIDEO_SRC: "",
  HERO_IMAGE_SRC: ""
};

/* Verified catalog (Dec 28, 2026): all 32 active Shore Cartel Etsy listings. Titles, prices, colorways, specs, and listing URLs checked against the live shop. */
const PIECES = [
  {
    id: "sig-tee-navy",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Signature Tee",
    category: "Tees",
    colorway: "Navy",
    blank: "Comfort Colors garment-dyed tee",
    price: "$29.99–$32.99",
    min: 29.99,
    max: 32.99,
    copy: "Cream script and a small breaking wave on the left chest, with a blank back. A heavyweight, garment-dyed shirt with a relaxed unisex fit.",
    sizes: "S–3XL",
    detail: "Left chest",
    url: "https://www.etsy.com/listing/4637762858",
    img: "assets/product-sig-tee-navy.webp",
    rackImg: "assets/cutouts/cutout-sig-tee-navy.webp",
    mirrorImg: "assets/cutouts/cutout-sig-tee-navy.webp",
    hangStyle: "coat-hanger",
    alt: "Signature Tee in Navy with cream Shore Cartel script and wave on the left chest"
  },
  {
    id: "sig-tee-moss",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Signature Tee",
    category: "Tees",
    colorway: "Moss",
    blank: "Comfort Colors garment-dyed tee",
    price: "$29.99–$32.99",
    min: 29.99,
    max: 32.99,
    copy: "Cream script and a small breaking wave on the left chest, with a blank back. A heavyweight, garment-dyed shirt with a relaxed unisex fit.",
    sizes: "S–3XL",
    detail: "Left chest",
    url: "https://www.etsy.com/listing/4640462250",
    img: "assets/product-sig-tee-moss.webp",
    rackImg: "assets/cutouts/cutout-sig-tee-moss.webp",
    mirrorImg: "assets/cutouts/cutout-sig-tee-moss.webp",
    hangStyle: "coat-hanger",
    alt: "Signature Tee in Moss with cream Shore Cartel script and wave on the left chest"
  },
  {
    id: "sig-tee-espresso",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Signature Tee",
    category: "Tees",
    colorway: "Espresso",
    blank: "Comfort Colors garment-dyed tee",
    price: "$29.99–$32.99",
    min: 29.99,
    max: 32.99,
    copy: "Cream script and a small breaking wave on the left chest, with a blank back. A heavyweight, garment-dyed shirt with a relaxed unisex fit.",
    sizes: "S–3XL",
    detail: "Left chest",
    url: "https://www.etsy.com/listing/4640613079",
    img: "assets/product-sig-tee-espresso.webp",
    rackImg: "assets/cutouts/cutout-sig-tee-espresso.webp",
    mirrorImg: "assets/cutouts/cutout-sig-tee-espresso.webp",
    hangStyle: "coat-hanger",
    alt: "Signature Tee in Espresso with cream Shore Cartel script and wave on the left chest"
  },
  {
    id: "sig-tee-brick",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Signature Tee",
    category: "Tees",
    colorway: "Brick",
    blank: "Comfort Colors garment-dyed tee",
    price: "$29.99–$32.99",
    min: 29.99,
    max: 32.99,
    copy: "Cream script and a small breaking wave on the left chest, with a blank back. A heavyweight, garment-dyed shirt with a relaxed unisex fit and a soft-washed, lived-in feel.",
    sizes: "S–3XL",
    detail: "Left chest",
    url: "https://www.etsy.com/listing/4640628479",
    img: "assets/product-sig-tee-brick.webp",
    rackImg: "assets/cutouts/cutout-sig-tee-brick.webp",
    mirrorImg: "assets/cutouts/cutout-sig-tee-brick.webp",
    hangStyle: "coat-hanger",
    alt: "Signature Tee in Brick with cream Shore Cartel script and wave on the left chest"
  },
  {
    id: "inlet",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Inlet at First Light Tee",
    category: "Tees",
    colorway: "Pepper",
    blank: "Comfort Colors heavyweight tee",
    price: "$34.99–$37.99",
    min: 34.99,
    max: 37.99,
    copy: "A breaking wave, the jetty, and a light at the end of it. A cream, woodcut-style illustration fills the upper back, with a small Shore Cartel mark on the left chest.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4638894461",
    img: "assets/product-inlet.webp",
    rackImg: "assets/cutouts/cutout-inlet.webp",
    mirrorImg: "assets/cutouts/cutout-inlet.webp",
    hangStyle: "coat-hanger",
    alt: "Inlet at First Light Tee in Pepper, back print of a jetty and breaking wave"
  },
  {
    id: "sea-glass",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Sea Glass Tee",
    category: "Tees",
    colorway: "Black",
    blank: "Comfort Colors heavyweight tee",
    price: "$34.99–$37.99",
    min: 34.99,
    max: 37.99,
    copy: "Five pieces of sea glass in faded blue, green and amber sit across the upper back. A small cream Shore Cartel mark sits on the left chest.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4638942589",
    img: "assets/product-sea-glass.webp",
    rackImg: "assets/cutouts/cutout-sea-glass.webp",
    mirrorImg: "assets/cutouts/cutout-sea-glass.webp",
    hangStyle: "coat-hanger",
    alt: "Sea Glass Tee in Black, back print of five pieces of sea glass"
  },
  {
    id: "freighter-pocket",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Freighter Pocket Tee",
    category: "Tees",
    colorway: "Pepper",
    blank: "Comfort Colors pocket tee",
    price: "$34.99–$42.99",
    min: 34.99,
    max: 42.99,
    copy: "The Freighter, in a quieter form. A small white ship is printed directly on the left chest pocket of a washed Pepper tee. The back is blank.",
    sizes: "S–3XL (L sold out)",
    detail: "Pocket print",
    url: "https://www.etsy.com/listing/4639467973",
    img: "assets/product-freighter-pocket.webp",
    rackImg: "assets/cutouts/cutout-freighter-pocket.webp",
    mirrorImg: "assets/cutouts/cutout-freighter-pocket.webp",
    hangStyle: "coat-hanger",
    alt: "Freighter Pocket Tee in Pepper with a small white ship on the chest pocket"
  },
  {
    id: "stash-pocket",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Stash House Pocket Tee",
    category: "Tees",
    colorway: "Black",
    blank: "Comfort Colors pocket tee",
    price: "$34.99–$38.99",
    min: 34.99,
    max: 38.99,
    copy: "A boarded-up coastal bungalow, a crooked dune fence, and a single lit window. The original Stash House illustration is printed in ivory on the back, with the Shore Cartel script on the left chest pocket.",
    sizes: "S–2XL",
    detail: "Pocket + back",
    url: "https://www.etsy.com/listing/4640955803",
    img: "assets/product-stash-pocket.webp",
    rackImg: "assets/cutouts/cutout-stash-pocket.webp",
    mirrorImg: "assets/cutouts/cutout-stash-pocket.webp",
    hangStyle: "coat-hanger",
    alt: "Stash House Pocket Tee in Black, back print of a boarded-up coastal bungalow"
  },
  {
    id: "standard-tee",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Cartel Standard Tee",
    category: "Tees",
    colorway: "Cream",
    blank: "Shaka Wear max heavyweight tee",
    price: "$42.99–$49.99",
    min: 42.99,
    max: 49.99,
    copy: "Small Shore Cartel logo on the chest. CARTEL printed across the back.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4639271706",
    img: "assets/product-cartel-standard-tee.jpg",
    rackImg: "assets/cutouts/cutout-standard-tee.webp",
    mirrorImg: "assets/cutouts/cutout-standard-tee.webp",
    hangStyle: "coat-hanger",
    alt: "Cartel Standard Tee in Cream, front with small Shore Cartel chest logo"
  },
  {
    id: "freighter-cream",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Freighter Tee",
    category: "Tees",
    colorway: "Cream",
    blank: "Shaka Wear max heavyweight tee",
    price: "$42.99–$49.99",
    min: 42.99,
    max: 49.99,
    copy: "A weathered steel freighter cuts through rough water, with SHORE CARTEL stenciled on the bow. The illustration is printed in dark navy across the upper back, with our signature mark on the left chest.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4639371006",
    img: "assets/product-freighter-cream.webp",
    rackImg: "assets/cutouts/cutout-freighter-cream.webp",
    mirrorImg: "assets/cutouts/cutout-freighter-cream.webp",
    hangStyle: "coat-hanger",
    alt: "Freighter Tee in Cream, back print of a freighter in rough water"
  },
  {
    id: "freighter-shadow",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Freighter Tee",
    category: "Tees",
    colorway: "Shadow",
    blank: "Shaka Wear max heavyweight tee",
    price: "$42.99–$49.99",
    min: 42.99,
    max: 49.99,
    copy: "A weathered steel freighter cuts through rough water, with SHORE CARTEL stenciled on the bow. The illustration is printed in white across the upper back, with our signature mark in white on the left chest.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4639398231",
    img: "assets/product-freighter-shadow.webp",
    rackImg: "assets/cutouts/cutout-freighter-shadow.webp",
    mirrorImg: "assets/cutouts/cutout-freighter-shadow.webp",
    hangStyle: "coat-hanger",
    alt: "Freighter Tee in Shadow, back print of a white freighter in rough water"
  },
  {
    id: "mr-bones",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Mr. Bones Tee",
    category: "Tees",
    colorway: "Shadow",
    blank: "Shaka Wear max heavyweight tee",
    price: "$42.99–$49.99",
    min: 42.99,
    max: 49.99,
    copy: "Mr. Bones keeps a low profile. An ivory engraved portrait sits on the upper back, with pinstripes and a single oxblood carnation. The Shore Cartel signature sits high on the left chest.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4639601002",
    img: "assets/product-mr-bones.webp",
    rackImg: "assets/cutouts/cutout-mr-bones.webp",
    mirrorImg: "assets/cutouts/cutout-mr-bones.webp",
    hangStyle: "coat-hanger",
    alt: "Mr. Bones Tee in Shadow, back print of an ivory engraved portrait"
  },
  {
    id: "night-run",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Night Run Tee",
    category: "Tees",
    colorway: "Black",
    blank: "Shaka Wear max heavyweight tee",
    price: "$42.99–$49.99",
    min: 42.99,
    max: 49.99,
    copy: "A speedboat cuts across dark water, leaving a white wake across the back. A small Shore Cartel signature sits high on the left chest.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4639637520",
    img: "assets/product-night-run.webp",
    rackImg: "assets/cutouts/cutout-night-run.webp",
    mirrorImg: "assets/cutouts/cutout-night-run.webp",
    hangStyle: "coat-hanger",
    alt: "Night Run Tee in Black, back print of a speedboat and white wake"
  },
  {
    id: "king-tide",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "King Tide Tee",
    category: "Tees",
    colorway: "Faded Indigo",
    blank: "AS Colour heavyweight tee",
    price: "$49.99",
    min: 49.99,
    max: 49.99,
    copy: "A wall of water breaks over the Shore Cartel freighter. Soft white ink picks out the foam, rigging, and name on the bow against faded indigo cotton. The Shore Cartel signature sits high on the left chest.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4639713364",
    img: "assets/product-king-tide.webp",
    rackImg: "assets/cutouts/cutout-king-tide.webp",
    mirrorImg: "assets/cutouts/cutout-king-tide.webp",
    hangStyle: "coat-hanger",
    alt: "King Tide Tee in Faded Indigo, back print of a wave breaking over a freighter"
  },
  {
    id: "eye-storm",
    slot: "top",
    group: "tees",
    kind: "tee",
    title: "Eye of the Storm Tee",
    category: "Tees",
    colorway: "Faded Indigo",
    blank: "AS Colour heavyweight tee",
    price: "$49.99",
    min: 49.99,
    max: 49.99,
    copy: "An ivory hurricane seen from above fills the back of the Eye of the Storm tee. A small freighter sits high on the left chest.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4640343185",
    img: "assets/product-eye-storm.webp",
    rackImg: "assets/cutouts/cutout-eye-storm.webp",
    mirrorImg: "assets/cutouts/cutout-eye-storm.webp",
    hangStyle: "coat-hanger",
    alt: "Eye of the Storm Tee in Faded Indigo, back print of an ivory hurricane seen from above"
  },
  {
    id: "white-hoodie",
    slot: "top",
    group: "layers",
    kind: "layer",
    title: "White Signature Hoodie",
    category: "Layers",
    colorway: "White",
    blank: "Cotton Heritage hoodie",
    price: "$59.99",
    min: 59.99,
    max: 59.99,
    copy: "Navy Shore Cartel signature logo on the left chest. Back is plain.",
    sizes: "XS–4XL",
    detail: "Chest logo",
    url: "https://www.etsy.com/listing/4641254889",
    img: "assets/product-white-signature-hoodie.jpg",
    rackImg: "assets/cutouts/cutout-white-hoodie.webp",
    mirrorImg: "assets/cutouts/cutout-white-hoodie.webp",
    hangStyle: "coat-hanger",
    alt: "White Signature Hoodie with navy Shore Cartel chest logo"
  },
  {
    id: "beach-path",
    slot: "top",
    group: "layers",
    kind: "layer",
    title: "Beach Path Hoodie",
    category: "Layers",
    colorway: "Denim",
    blank: "Comfort Colors garment-dyed pullover",
    price: "$69.99–$84.99",
    min: 69.99,
    max: 84.99,
    copy: "A crooked dune fence follows a path through the beach grass on the back. A small cream Shore Cartel mark sits on the left chest. No lettering on the back.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4638951493",
    img: "assets/product-beach-path-hoodie.jpg",
    rackImg: "assets/cutouts/cutout-beach-path-hoodie.webp",
    mirrorImg: "assets/cutouts/cutout-beach-path-hoodie.webp",
    hangStyle: "coat-hanger",
    alt: "Beach Path Hoodie in Denim, back print of a beach fence path"
  },
  {
    id: "stash-hoodie",
    slot: "top",
    group: "layers",
    kind: "layer",
    title: "Stash House Hoodie",
    category: "Layers",
    colorway: "Pepper",
    blank: "Comfort Colors garment-dyed pullover",
    price: "$69.99–$79.99",
    min: 69.99,
    max: 79.99,
    copy: "A shuttered beach bungalow, one light left on. The back print is centered below the hood, with our signature Shore Cartel script on the left chest.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4639529089",
    img: "assets/product-stash-hoodie.webp",
    rackImg: "assets/cutouts/cutout-stash-hoodie.webp",
    mirrorImg: "assets/cutouts/cutout-stash-hoodie.webp",
    hangStyle: "coat-hanger",
    alt: "Stash House Hoodie in Pepper, back print of a shuttered beach bungalow"
  },
  {
    id: "after-season",
    slot: "top",
    group: "layers",
    kind: "layer",
    title: "After the Season Hoodie",
    category: "Layers",
    colorway: "Pepper",
    blank: "Comfort Colors garment-dyed pullover",
    price: "$69.99–$79.99",
    min: 69.99,
    max: 79.99,
    copy: "The boardwalk after closing: shuttered storefronts, wet planks, and one amber arcade sign still lit. An ivory engraving-style back print and a small Shore Cartel script on the left chest.",
    sizes: "S–3XL",
    detail: "Chest + back",
    url: "https://www.etsy.com/listing/4641019519",
    img: "assets/product-after-season.webp",
    rackImg: "assets/cutouts/cutout-after-season.webp",
    mirrorImg: "assets/cutouts/cutout-after-season.webp",
    hangStyle: "coat-hanger",
    alt: "After the Season Hoodie in Pepper, back print of a closed boardwalk"
  },
  {
    id: "crewneck",
    slot: "top",
    group: "layers",
    kind: "layer",
    title: "Shore Script Crewneck",
    category: "Layers",
    colorway: "Washed Black",
    blank: "pigment-dyed crewneck sweatshirt",
    price: "$79.99–$84.99",
    min: 79.99,
    max: 84.99,
    copy: "Soft-black Shore Cartel script on a washed black crewneck. The tonal print sits across the upper chest, with the back and sleeves left blank. It's quiet from across the room and only reads up close.",
    sizes: "XS–3XL",
    detail: "Chest print",
    url: "https://www.etsy.com/listing/4638915890",
    img: "assets/product-crewneck.webp",
    rackImg: "assets/cutouts/cutout-crewneck.webp",
    mirrorImg: "assets/cutouts/cutout-crewneck.webp",
    hangStyle: "coat-hanger",
    alt: "Shore Script Crewneck in Washed Black with tonal Shore Cartel script on the chest"
  },
  {
    id: "white-joggers",
    slot: "bottom",
    group: "joggers",
    kind: "bottom",
    title: "White Signature Joggers",
    category: "Joggers",
    colorway: "White",
    blank: "embroidered fleece joggers",
    price: "$59.99",
    min: 59.99,
    max: 59.99,
    copy: "The Shore Cartel signature in navy embroidery on true-white fleece, just below the left front pocket. Designed to pair with the White Signature Hoodie, sold separately.",
    sizes: "XS–2XL",
    detail: "Navy embroidery",
    url: "https://www.etsy.com/listing/4641274559",
    img: "assets/product-white-joggers.webp",
    rackImg: "assets/cutouts/cutout-white-joggers.webp",
    mirrorImg: "assets/cutouts/cutout-white-joggers.webp",
    hangStyle: "clip-bar",
    alt: "White Signature Joggers with navy Shore Cartel embroidery below the left pocket"
  },
  {
    id: "script-joggers-black",
    slot: "bottom",
    group: "joggers",
    kind: "bottom",
    title: "Shore Script Joggers",
    category: "Joggers",
    colorway: "Pigment Black",
    blank: "fleece sweatpants",
    price: "$64.99–$69.99",
    min: 64.99,
    max: 69.99,
    copy: "Washed black fleece with a small tonal Shore Cartel signature on the left upper thigh. Cut relaxed with cuffed ankles, a flat drawcord, side pockets, and a back pocket.",
    sizes: "XS–2XL",
    detail: "Left upper thigh",
    url: "https://www.etsy.com/listing/4639729346",
    img: "assets/product-script-joggers-black.webp",
    rackImg: "assets/cutouts/cutout-script-joggers-black.webp",
    mirrorImg: "assets/cutouts/cutout-script-joggers-black.webp",
    hangStyle: "clip-bar",
    alt: "Shore Script Joggers in Pigment Black with tonal Shore Cartel signature on the left thigh"
  },
  {
    id: "script-joggers",
    slot: "bottom",
    group: "joggers",
    kind: "bottom",
    title: "Shore Script Joggers",
    category: "Joggers",
    colorway: "Pigment Slate Blue",
    blank: "fleece sweatpants",
    price: "$64.99–$69.99",
    min: 64.99,
    max: 69.99,
    copy: "Clean clothes. Dirty habits. Shore Cartel logo printed high on the left leg.",
    sizes: "XS–2XL",
    detail: "High left leg",
    url: "https://www.etsy.com/listing/4639754605",
    img: "assets/product-shore-script-joggers.jpg",
    rackImg: "assets/cutouts/cutout-script-joggers.webp",
    mirrorImg: "assets/cutouts/cutout-script-joggers.webp",
    hangStyle: "clip-bar",
    alt: "Shore Script Joggers in pigment Slate Blue with Shore Cartel logo on the upper left leg"
  },
  {
    id: "stash-joggers",
    slot: "bottom",
    group: "joggers",
    kind: "bottom",
    title: "Stash House Joggers",
    category: "Joggers",
    colorway: "Pigment Alpine Green",
    blank: "fleece sweatpants",
    price: "$64.99–$69.99",
    min: 64.99,
    max: 69.99,
    copy: "The original Shore Cartel Stash House artwork, printed high on the left thigh of pigment-dyed Alpine Green joggers. The weathered cottage, dune fence, and SC tag are all part of the original graphic.",
    sizes: "S–2XL",
    detail: "High left thigh",
    url: "https://www.etsy.com/listing/4641372992",
    img: "assets/product-stash-joggers.webp",
    rackImg: "assets/cutouts/cutout-stash-joggers.webp",
    mirrorImg: "assets/cutouts/cutout-stash-joggers.webp",
    hangStyle: "clip-bar",
    alt: "Stash House Joggers in Pigment Alpine Green with Stash House artwork on the left thigh"
  },
  {
    id: "bra-white",
    slot: "top",
    group: "activewear",
    kind: "bra",
    title: "Longline Sports Bra",
    category: "Activewear",
    colorway: "White Navy Pinstripe",
    blank: "longline racerback sports bra",
    price: "$59.99",
    min: 59.99,
    max: 59.99,
    copy: "Fine navy pinstripes on white, finished with the Shore Cartel name along the band. This longline racerback sports bra is cut for training and everyday wear.",
    sizes: "XS–3XL",
    detail: "Racerback",
    url: "https://www.etsy.com/listing/4645141781",
    img: "assets/product-bra-white.webp",
    rackImg: "assets/cutouts/cutout-bra-white.webp",
    mirrorImg: "assets/cutouts/cutout-bra-white.webp",
    hangStyle: "coat-hanger",
    alt: "Longline Sports Bra in White Navy Pinstripe with Shore Cartel name along the band"
  },
  {
    id: "bra-charcoal",
    slot: "top",
    group: "activewear",
    kind: "bra",
    title: "Longline Sports Bra",
    category: "Activewear",
    colorway: "Charcoal Stripe",
    blank: "longline racerback sports bra",
    price: "$59.99",
    min: 59.99,
    max: 59.99,
    copy: "Fine stripes on charcoal, finished with the Shore Cartel name along the band. This longline racerback sports bra is cut for training and everyday wear.",
    sizes: "XS–3XL",
    detail: "Racerback",
    url: "https://www.etsy.com/listing/4645124745",
    img: "assets/product-bra-charcoal.webp",
    rackImg: "assets/cutouts/cutout-bra-charcoal.webp",
    mirrorImg: "assets/cutouts/cutout-bra-charcoal.webp",
    hangStyle: "coat-hanger",
    alt: "Longline Sports Bra in Charcoal Stripe with Shore Cartel name along the band"
  },
  {
    id: "sea-pine",
    slot: "bottom",
    group: "activewear",
    kind: "bottom",
    title: "Sea Pine Green Pocket Leggings",
    category: "Activewear",
    colorway: "Sea Pine Green",
    blank: "pocket leggings",
    price: "$64.99",
    min: 64.99,
    max: 64.99,
    copy: "Solid Sea Pine Green with black stitching and the white Shore Cartel mark on the rear waistband.",
    sizes: "2XS–6XL",
    detail: "Side pocket",
    url: "https://www.etsy.com/listing/4645159304",
    img: "assets/product-sea-pine-leggings.jpg",
    rackImg: "assets/cutouts/cutout-sea-pine-leggings.webp",
    mirrorImg: "assets/cutouts/cutout-sea-pine-leggings.webp",
    hangStyle: "clip-bar",
    alt: "Sea Pine Green Pocket Leggings with white Shore Cartel mark on the rear waistband"
  },
  {
    id: "leggings-charcoal",
    slot: "bottom",
    group: "activewear",
    kind: "bottom",
    title: "Charcoal Pocket Leggings",
    category: "Activewear",
    colorway: "Charcoal",
    blank: "pocket leggings",
    price: "$64.99",
    min: 64.99,
    max: 64.99,
    copy: "Solid charcoal, no stripes. These high-rise Shore Cartel pocket leggings have a clean front and a small white Shore Cartel signature centered on the back waistband.",
    sizes: "2XS–6XL",
    detail: "Side pocket",
    url: "https://www.etsy.com/listing/4645156227",
    img: "assets/product-leggings-charcoal.webp",
    rackImg: "assets/cutouts/cutout-leggings-charcoal.webp",
    mirrorImg: "assets/cutouts/cutout-leggings-charcoal.webp",
    hangStyle: "clip-bar",
    alt: "Charcoal Pocket Leggings with white Shore Cartel signature on the back waistband"
  },
  {
    id: "signature-cap",
    slot: "headwear",
    group: "headwear",
    kind: "headwear",
    title: "Signature Two-Tone Cap",
    category: "Headwear",
    colorway: "Natural & Midnight",
    blank: "embroidered hat",
    price: "$34.99",
    min: 34.99,
    max: 34.99,
    copy: "Windows down. Radio off. Cream crown, navy brim, Shore Cartel logo embroidered on the front.",
    sizes: "One size",
    detail: "Embroidery",
    url: "https://www.etsy.com/listing/4639061604",
    img: "assets/product-signature-cap.jpg",
    rackImg: "assets/cutouts/cutout-twotone-cap.webp?v=4.3.1",
    mirrorImg: "assets/cutouts/cutout-twotone-cap.webp?v=4.3.1",
    hangStyle: "hat-hook",
    alt: "Signature Two-Tone Cap with natural cream crown, midnight navy brim, and embroidered Shore Cartel logo"
  },
  {
    id: "cap-walnut",
    slot: "headwear",
    group: "headwear",
    kind: "headwear",
    title: "Signature Two-Tone Cap",
    category: "Headwear",
    colorway: "Natural & Walnut",
    blank: "embroidered hat",
    price: "$34.99",
    min: 34.99,
    max: 34.99,
    copy: "The full Shore Cartel signature embroidered in Old Gold on a natural cotton crown with a Walnut brim. Soft, unstructured five-panel crown, flat brim, and an adjustable snapback.",
    sizes: "One size",
    detail: "Embroidery",
    url: "https://www.etsy.com/listing/4639066531",
    img: "assets/product-cap-walnut.webp",
    rackImg: "assets/cutouts/cutout-cap-walnut.webp",
    mirrorImg: "assets/cutouts/cutout-cap-walnut.webp",
    hangStyle: "hat-hook",
    alt: "Signature Two-Tone Cap with natural crown, walnut brim, and embroidered Shore Cartel logo"
  },
  {
    id: "beanie-ecru",
    slot: "headwear",
    group: "headwear",
    kind: "headwear",
    title: "Signature Cuff Beanie",
    category: "Headwear",
    colorway: "Ecru & Navy",
    blank: "embroidered beanie",
    price: "$36.99",
    min: 36.99,
    max: 36.99,
    copy: "A warm Ecru knit with the full Shore Cartel script and wave embroidered in navy. The smaller logo sits centered on the folded cuff, with no patch or extra lettering.",
    sizes: "One size",
    detail: "Cuff embroidery",
    url: "https://www.etsy.com/listing/4639054296",
    img: "assets/product-beanie-ecru.webp",
    rackImg: "assets/cutouts/cutout-beanie-ecru.webp",
    mirrorImg: "assets/cutouts/cutout-beanie-ecru.webp",
    hangStyle: "hat-hook",
    alt: "Signature Cuff Beanie in Ecru with navy Shore Cartel embroidery on the cuff"
  },
  {
    id: "beanie-navy",
    slot: "headwear",
    group: "headwear",
    kind: "headwear",
    title: "Signature Cuff Beanie",
    category: "Headwear",
    colorway: "Navy & White",
    blank: "embroidered beanie",
    price: "$36.99",
    min: 36.99,
    max: 36.99,
    copy: "A deep navy knit with the full Shore Cartel script and wave embroidered in white. The logo sits centered below the fold on the cuff, with no patch or extra lettering.",
    sizes: "One size",
    detail: "Cuff embroidery",
    url: "https://www.etsy.com/listing/4639058298",
    img: "assets/product-beanie-navy.webp",
    rackImg: "assets/cutouts/cutout-beanie-navy.webp",
    mirrorImg: "assets/cutouts/cutout-beanie-navy.webp",
    hangStyle: "hat-hook",
    alt: "Signature Cuff Beanie in Navy with white Shore Cartel embroidery on the cuff"
  },
];
const SLOT_ORDER = ["top", "bottom", "headwear"]; // #fit=top,bottom,cap
const SLOT_LABELS = { headwear: "Headwear", top: "Top / Hoodie", bottom: "Bottom" };
const MOOD_LABELS = { daylight: "Daylight", golden: "Golden Hour", midnight: "Midnight" };

const PRESETS = {
  "morning-surf": { name: "Morning Surf Check", fit: { top: "sig-tee-navy", bottom: "leggings-charcoal", headwear: "signature-cap" } },
  "dawn-walk": { name: "Dawn Walk", fit: { top: "standard-tee", bottom: "sea-pine", headwear: "signature-cap" } },
  "coffee-walk": { name: "Coffee Walk", fit: { top: "crewneck", bottom: "script-joggers-black", headwear: "beanie-ecru" } },
  "salt-air": { name: "Salt Air Standard", fit: { top: "white-hoodie", bottom: "script-joggers", headwear: "signature-cap" } },
  "midday-sun": { name: "Midday Sun", fit: { top: "bra-white", bottom: "sea-pine", headwear: "cap-walnut" } },
  "low-tide": { name: "Low Tide", fit: { top: "beach-path", bottom: "sea-pine", headwear: "signature-cap" } },
  "golden-hour": { name: "Golden Hour", fit: { top: "king-tide", bottom: "script-joggers", headwear: "cap-walnut" } },
  "dusk-layers": { name: "Dusk Layers", fit: { top: "beach-path", bottom: "script-joggers", headwear: "signature-cap" } },
  "harbor-evening": { name: "Harbor Evening", fit: { top: "stash-hoodie", bottom: "stash-joggers", headwear: "beanie-navy" } },
  "weekend-studio": { name: "Weekend Studio", fit: { top: "bra-charcoal", bottom: "leggings-charcoal", headwear: null } }
};
const DEFAULT_PRESET = "salt-air";

const byId = (id) => PIECES.find((p) => p.id === id);
const slotPieces = (slot) => PIECES.filter((p) => p.slot === slot);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- HERO MEDIA DROP-IN ---------- */
(function heroMedia() {
  const media = document.getElementById("hero-media");
  if (!media) return;
  if (CONFIG.HERO_VIDEO_SRC) {
    const video = document.createElement("video");
    video.className = "hero-video";
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    if (CONFIG.HERO_IMAGE_SRC) video.poster = CONFIG.HERO_IMAGE_SRC;
    const source = document.createElement("source");
    source.src = CONFIG.HERO_VIDEO_SRC;
    source.type = "video/mp4";
    video.appendChild(source);
    media.appendChild(video);
  } else if (CONFIG.HERO_IMAGE_SRC) {
    const img = document.createElement("img");
    img.className = "hero-photo";
    img.alt = "";
    img.src = CONFIG.HERO_IMAGE_SRC;
    media.appendChild(img);
  }
})();

/* ---------- NAVIGATION ---------- */
(function nav() {
  const toggle = document.getElementById("menu-toggle");
  const mobile = document.getElementById("mobile-nav");
  if (!toggle || !mobile) return;
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobile.hidden = !open;
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  mobile.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setOpen(false);
  });
})();

/* ---------- TOAST ---------- */
let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2200);
}

/* ---------- HANGER SVGs ---------- */
function hangerSvg(style, uid = "x") {
  if (style === "coat-hanger") {
    return `
      <svg class="hanger-svg hanger-coat" viewBox="0 0 220 82" aria-hidden="true">
        <defs>
          <linearGradient id="chromeHook-${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f3f6f9"/>
            <stop offset="50%" stop-color="#9aa7b4"/>
            <stop offset="100%" stop-color="#4e5a66"/>
          </linearGradient>
          <linearGradient id="walnutShoulder-${uid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#5c4636"/>
            <stop offset="55%" stop-color="#3a2a1f"/>
            <stop offset="100%" stop-color="#221811"/>
          </linearGradient>
        </defs>
        <path d="M110 3 C110 3 121 3 121 13 C121 21 110 23 110 31 L110 41" fill="none" stroke="url(#chromeHook-${uid})" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="110" cy="42" r="4" fill="#c7d1da"/>
        <path d="M110 42 C82 44 46 57 18 71 C14 73 15 79 21 79 L44 79 C64 68 88 57 110 55 C132 57 156 68 176 79 L199 79 C205 79 206 73 202 71 C174 57 138 44 110 42 Z" fill="url(#walnutShoulder-${uid})" stroke="rgba(255,255,255,0.14)" stroke-width="0.9"/>
      </svg>`;
  }
  if (style === "clip-bar") {
    return `
      <svg class="hanger-svg hanger-bar" viewBox="0 0 200 76" aria-hidden="true">
        <path d="M100 3 C100 3 111 3 111 13 C111 21 100 23 100 31 L100 45" fill="none" stroke="#c9d3dc" stroke-width="3.4" stroke-linecap="round"/>
        <rect x="28" y="45" width="144" height="7" rx="3.5" fill="#3b2b20" stroke="rgba(255,255,255,0.16)" stroke-width="0.8"/>
        <rect x="48" y="43" width="13" height="27" rx="2.5" fill="#b7c3ce" stroke="#47535f" stroke-width="1"/>
        <rect x="139" y="43" width="13" height="27" rx="2.5" fill="#b7c3ce" stroke="#47535f" stroke-width="1"/>
        <rect x="50" y="64" width="9" height="6" rx="1" fill="#232c36"/>
        <rect x="141" y="64" width="9" height="6" rx="1" fill="#232c36"/>
      </svg>`;
  }
  /* minimalist brushed-steel hat hook / peg */
  return `
    <svg class="hanger-svg hanger-hook" viewBox="0 0 200 76" aria-hidden="true">
      <defs>
        <linearGradient id="steelPeg-${uid}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#eef2f6"/>
          <stop offset="42%" stop-color="#b9c4ce"/>
          <stop offset="100%" stop-color="#5a6773"/>
        </linearGradient>
        <linearGradient id="steelCollar-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f5f8fb"/>
          <stop offset="50%" stop-color="#aeb9c4"/>
          <stop offset="100%" stop-color="#4e5b67"/>
        </linearGradient>
      </defs>
      <rect x="91" y="0" width="18" height="16" rx="3" fill="url(#steelCollar-${uid})"/>
      <rect x="96.5" y="14" width="7" height="58" rx="3.5" fill="url(#steelPeg-${uid})"/>
      <path d="M100 68 C100 78 104 82 112 82 C119 82 122 78 121 73" fill="none" stroke="url(#steelPeg-${uid})" stroke-width="7" stroke-linecap="round"/>
      <circle cx="121" cy="71" r="4.4" fill="#dbe3ea" stroke="#5b6874" stroke-width="0.8"/>
    </svg>`;
}

/* ---------- STATE ---------- */
const state = {
  filter: "all",
  activeIdx: 0, // set to the Cartel Standard Tee on load
  fit: { ...PRESETS[DEFAULT_PRESET].fit },
  mood: "daylight",
  drawerId: null
};

function filteredPieces() {
  if (state.filter === "all") return PIECES;
  return PIECES.filter((p) => p.group === state.filter);
}

/* ---------- 3D BOUTIQUE CLOTHES RACK ---------- */
const rackTrack = document.getElementById("rack-track");
const rackStage = document.getElementById("rack-stage");
const rackProgress = document.getElementById("rack-progress-bar");

function renderRackItems() {
  const list = filteredPieces();
  if (state.activeIdx >= list.length) state.activeIdx = 0;

  rackTrack.innerHTML = list.map((p, i) => {
    const isEquipped = isEquippedId(p.id);
    const bodyMarkup = `<div class="cutout-wrap cutout-${p.id} kind-${p.kind}">
           <img src="${p.rackImg}" alt="${p.alt}" loading="lazy" decoding="async" draggable="false" />
         </div>`;

    return `
      <article class="rack-item hang-${p.hangStyle}" data-idx="${i}" data-id="${p.id}">
        <div class="hanger-assembly">
          ${hangerSvg(p.hangStyle, `${state.filter}-${i}`)}
          <span class="hanger-badge mono" ${isEquipped ? "" : "hidden"}>In Mirror</span>
        </div>
        <button type="button" class="garment-trigger" data-idx="${i}" data-id="${p.id}" aria-label="${p.title}, ${p.colorway}, ${p.price}">
          ${bodyMarkup}
        </button>
      </article>`;
  }).join("");


  rackTrack.querySelectorAll(".garment-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (rackDragSuppressClick()) return;
      const idx = Number(btn.dataset.idx);
      if (idx !== state.activeIdx) {
        state.activeIdx = idx;
        updateRackPositions(true);
      } else {
        openDrawer(btn.dataset.id);
      }
    });
  });


  updateRackPositions(false);
}

function updateRackPositions(swayCenter) {
  const list = filteredPieces();
  const items = rackTrack.querySelectorAll(".rack-item");
  const isMobile = window.innerWidth < 720;
  const step1 = isMobile ? 195 : 272;
  const step2 = isMobile ? 340 : 490;
  const step3 = isMobile ? 460 : 660;

  items.forEach((el, i) => {
    const offset = i - state.activeIdx;
    const abs = Math.abs(offset);
    const sign = offset < 0 ? -1 : 1;

    let tx = 0, ry = 0, sc = 1, op = 1, br = 1, zi = 20, pe = "auto";
    if (abs === 0) {
      tx = 0; ry = 0; sc = 1; op = 1; br = 1; zi = 20;
    } else if (abs === 1) {
      tx = sign * step1; ry = -sign * 28; sc = isMobile ? 0.78 : 0.82; op = 0.76; br = 0.74; zi = 12;
    } else if (abs === 2) {
      tx = sign * step2; ry = -sign * 36; sc = isMobile ? 0.62 : 0.68; op = isMobile ? 0.25 : 0.4; br = 0.56; zi = 6;
    } else {
      tx = sign * step3; ry = -sign * 42; sc = 0.54; op = 0; br = 0.4; zi = 1; pe = "none";
    }

    el.style.transform = `translateX(${tx}px) perspective(1200px) rotateY(${ry}deg) scale(${sc})`;
    el.style.opacity = String(op);
    el.style.filter = abs === 0 ? "none" : `brightness(${br})`;
    el.style.zIndex = String(zi);
    el.style.pointerEvents = pe;
    el.classList.toggle("is-center", abs === 0);

    if (abs === 0 && swayCenter && !reduceMotion) {
      el.classList.remove("is-swaying");
      void el.offsetWidth;
      el.classList.add("is-swaying");
    }
  });


  const single = list.length <= 1;
  ["rail-prev", "rail-next"].forEach((id) => {
    const b = document.getElementById(id);
    b.classList.toggle("is-disabled", single);
    b.setAttribute("aria-disabled", String(single));
  });

  const active = list[state.activeIdx];
  if (active) {
    if (rackProgress) {
      const n = list.length;
      const w = Math.max(100 / n, n > 1 ? 14 : 100);
      const pos = n > 1 ? (state.activeIdx / (n - 1)) * (100 - w) : 0;
      rackProgress.style.width = `${w}%`;
      rackProgress.style.transform = `translateX(${(pos / w) * 100}%)`;
    }
    rackStage.setAttribute("aria-label", `Boutique clothes rack: ${active.title}, ${active.colorway}`);
    updatePlaque(active);
  }
}

function updatePlaque(piece) {
  document.getElementById("plaque-cat").textContent = piece.category;
  document.getElementById("plaque-blank").textContent = piece.blank;
  document.getElementById("plaque-title").textContent = piece.title;
  document.getElementById("plaque-colorway").textContent = piece.colorway;
  document.getElementById("plaque-price").textContent = piece.price;
  document.getElementById("plaque-etsy").href = piece.url;

  const equipped = state.fit[piece.slot] === piece.id;
  const tryBtn = document.getElementById("plaque-tryon");
  tryBtn.innerHTML = equipped
    ? `In Mirror <span aria-hidden="true">&#10003;</span>`
    : `Try On <span aria-hidden="true">&#8599;</span>`;
  tryBtn.setAttribute("aria-pressed", String(equipped));
}

function stepRack(dir) {
  const list = filteredPieces();
  if (list.length <= 1) return;
  state.activeIdx = (state.activeIdx + dir + list.length) % list.length;
  updateRackPositions(true);
}

document.getElementById("rail-prev").addEventListener("click", () => stepRack(-1));
document.getElementById("rail-next").addEventListener("click", () => stepRack(1));

/* Filter pills */
document.querySelectorAll(".filter-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach((p) => {
      const on = p === pill;
      p.classList.toggle("is-active", on);
      p.setAttribute("aria-selected", String(on));
    });
    state.filter = pill.dataset.filter;
    state.activeIdx = 0;
    renderRackItems();
  });
});

/* Plaque actions */
document.getElementById("plaque-tryon").addEventListener("click", () => {
  const active = filteredPieces()[state.activeIdx];
  if (!active) return;
  equipPiece(active.id, { scrollToMirror: true });
});

document.getElementById("plaque-inspect").addEventListener("click", () => {
  const active = filteredPieces()[state.activeIdx];
  if (active) openDrawer(active.id);
});

/* Drag / swipe on rack stage */
let rackSuppressClickUntil = 0;
function rackDragSuppressClick() {
  return Date.now() < rackSuppressClickUntil;
}
(function rackDrag() {
  let gesture = null;
  const THRESHOLD = 36;

  function begin(id, x, y, source) {
    gesture = { id, x, y, lastX: x, lastY: y, source };
  }
  function track(x, y) {
    if (!gesture) return;
    gesture.lastX = x;
    gesture.lastY = y;
  }
  function finish(x, y) {
    if (!gesture) return;
    const endX = typeof x === "number" ? x : gesture.lastX;
    const endY = typeof y === "number" ? y : gesture.lastY;
    const dx = endX - gesture.x;
    const dy = endY - gesture.y;
    const moved = Math.hypot(gesture.lastX - gesture.x, gesture.lastY - gesture.y);
    gesture = null;
    if (Math.abs(dx) >= THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.1) {
      rackSuppressClickUntil = Date.now() + 450;
      stepRack(dx < 0 ? 1 : -1);
    } else if (moved > 12) {
      rackSuppressClickUntil = Date.now() + 450;
    }
  }

  rackStage.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    begin(e.pointerId, e.clientX, e.clientY, "pointer");
  });
  rackStage.addEventListener("pointermove", (e) => {
    if (gesture && gesture.source === "pointer" && e.pointerId === gesture.id) track(e.clientX, e.clientY);
  });
  rackStage.addEventListener("pointerup", (e) => {
    if (gesture && gesture.source === "pointer" && e.pointerId === gesture.id) finish(e.clientX, e.clientY);
  });
  rackStage.addEventListener("pointercancel", (e) => {
    if (gesture && gesture.source === "pointer" && e.pointerId === gesture.id) finish(null, null);
  });
  window.addEventListener("pointerup", (e) => {
    if (gesture && gesture.source === "pointer" && e.pointerId === gesture.id) finish(e.clientX, e.clientY);
  });

  if (!window.PointerEvent) {
    rackStage.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) { gesture = null; return; }
      const t = e.touches[0];
      begin(t.identifier, t.clientX, t.clientY, "touch");
    }, { passive: true });
    rackStage.addEventListener("touchmove", (e) => {
      if (!gesture || gesture.source !== "touch") return;
      const t = Array.prototype.find.call(e.touches, (x) => x.identifier === gesture.id);
      if (t) track(t.clientX, t.clientY);
    }, { passive: true });
    rackStage.addEventListener("touchend", (e) => {
      if (!gesture || gesture.source !== "touch") return;
      const t = Array.prototype.find.call(e.changedTouches, (x) => x.identifier === gesture.id);
      finish(t ? t.clientX : null, t ? t.clientY : null);
    });
    rackStage.addEventListener("touchcancel", () => {
      if (gesture && gesture.source === "touch") finish(null, null);
    });
  }

  rackStage.addEventListener("click", (e) => {
    if (rackDragSuppressClick()) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
  rackStage.addEventListener("dragstart", (e) => e.preventDefault());

  window.addEventListener("keydown", (e) => {
    if (state.drawerId) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const rect = rackStage.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
    if (!inView && document.activeElement !== rackStage) return;
    e.preventDefault();
    stepRack(e.key === "ArrowRight" ? 1 : -1);
  });
})();

function isEquippedId(id) {
  return Object.values(state.fit).some((v) => v && v === id);
}

window.addEventListener("resize", () => updateRackPositions(false));

/* ---------- VIRTUAL FITTING ROOM ---------- */
function formatMoney(n) {
  return "$" + n.toFixed(2);
}

function activePresetKey() {
  for (const [key, preset] of Object.entries(PRESETS)) {
    if (SLOT_ORDER.every((s) => state.fit[s] === preset.fit[s])) return key;
  }
  return null;
}

function renderMirrorZone(slot, animate) {
  const stage = document.getElementById(`zone-stage-${slot}`);
  if (!stage) return;
  const piece = byId(state.fit[slot]);
  if (!piece) {
    stage.innerHTML = `<span class="mirror-empty mono">No headwear<span class="mirror-empty-sub">Tap &lsaquo; or &rsaquo; to add headwear</span></span>`;
    stage.setAttribute("aria-label", "No headwear. Tap an arrow to add headwear");
    stage.classList.add("is-empty");
  } else {
    stage.innerHTML = `<img class="mirror-cutout mirror-cutout-${piece.id} mirror-kind-${piece.kind}" src="${piece.mirrorImg}" alt="${piece.alt}" />`;
    stage.setAttribute("aria-label", `Inspect ${piece.title}`);
    stage.classList.remove("is-empty");
  }

  if (animate && !reduceMotion) {
    stage.classList.remove("is-swapping");
    void stage.offsetWidth;
    stage.classList.add("is-swapping");
  }
}

function renderFittingRoom(changedSlots = []) {
  const slots = changedSlots.length ? changedSlots : ["headwear", "top", "bottom"];
  slots.forEach((s) => renderMirrorZone(s, changedSlots.length > 0));

  /* Preset buttons + mirror etch name */
  const presetKey = activePresetKey();
  document.getElementById("mirror-look-name").textContent = presetKey ? PRESETS[presetKey].name : "Custom Look";
  document.querySelectorAll(".preset-btn").forEach((btn) => {
    const on = btn.dataset.preset === presetKey;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", String(on));
  });

  /* Outfit Receipt */
  const listEl = document.getElementById("fit-list");
  let minTotal = 0;
  let maxTotal = 0;
  const orderForReceipt = ["headwear", "top", "bottom"];
  let pieceCount = 0;

  listEl.innerHTML = orderForReceipt.map((slot) => {
    const p = byId(state.fit[slot]);
    if (!p) {
      return `<li class="receipt-item receipt-empty">
        <span class="receipt-thumb receipt-thumb-empty" aria-hidden="true">&mdash;</span>
        <div class="receipt-info">
          <span class="mono receipt-slot">${SLOT_LABELS[slot]}</span>
          <span class="receipt-name receipt-name-empty">No headwear</span>
          <span class="receipt-color">Tap &lsaquo; or &rsaquo; to add headwear</span>
        </div>
        <div class="receipt-right"><span class="mono receipt-price">&mdash;</span></div>
      </li>`;
    }
    pieceCount += 1;
    minTotal += p.min;
    maxTotal += p.max;
    return `
      <li class="receipt-item">
        <button type="button" class="receipt-thumb" data-inspect="${p.id}" aria-label="Inspect ${p.title}">
          <img src="${p.rackImg}" alt="" />
        </button>
        <div class="receipt-info">
          <span class="mono receipt-slot">${SLOT_LABELS[slot]}</span>
          <button type="button" class="receipt-name" data-inspect="${p.id}">${p.title}</button>
          <span class="receipt-color">${p.colorway}</span>
        </div>
        <div class="receipt-right">
          <span class="mono receipt-price">${p.price}</span>
          <a class="mono receipt-link" href="${p.url}" target="_blank" rel="noopener noreferrer">Shop on Etsy &#8599;</a>
        </div>
      </li>`;
  }).join("");

  listEl.querySelectorAll("[data-inspect]").forEach((el) => {
    el.addEventListener("click", () => openDrawer(el.dataset.inspect));
  });

  const totalText = Math.abs(maxTotal - minTotal) < 0.005
    ? formatMoney(minTotal)
    : `${formatMoney(minTotal)}–${formatMoney(maxTotal)}`;
  document.getElementById("look-total").textContent = totalText;
  const countEl = document.getElementById("outfit-count");
  if (countEl) countEl.textContent = `${pieceCount} Piece${pieceCount === 1 ? "" : "s"}`;

  /* Sync rack badges + plaque */
  rackTrack.querySelectorAll(".rack-item").forEach((el) => {
    const badge = el.querySelector(".hanger-badge");
    if (badge) badge.hidden = !isEquippedId(el.dataset.id);
  });
  const active = filteredPieces()[state.activeIdx];
  if (active) updatePlaque(active);

  /* Sync drawer button if open */
  if (state.drawerId) syncDrawerEquip(state.drawerId);

  /* Sync URL hash without jumping scroll */
  const hashVal = `#fit=${fitHashParts()}`;
  if (window.location.hash !== hashVal) {
    history.replaceState(null, "", hashVal);
  }
}

function equipPiece(id, opts = {}) {
  const piece = byId(id);
  if (!piece) return;
  state.fit[piece.slot] = piece.id;
  renderFittingRoom([piece.slot]);
  highlightZone(piece.slot);
  showToast(`${piece.title} equipped in mirror`);

  if (opts.scrollToMirror) {
    const mirror = document.getElementById("fitting-room");
    if (mirror) {
      mirror.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      const arch = document.getElementById("arch-mirror");
      if (arch && !reduceMotion) {
        arch.classList.remove("is-highlighted");
        void arch.offsetWidth;
        arch.classList.add("is-highlighted");
      }
    }
  }
}

/* Mirror quick-swap arrows */
document.querySelectorAll(".zone-arrow").forEach((btn) => {
  btn.addEventListener("click", () => {
    const slot = btn.dataset.swap;
    const dir = Number(btn.dataset.dir);
    const pool = slotPieces(slot).map((p) => p.id);
    if (slot === "headwear") pool.push(null); // lets the cap be taken off and put back on
    if (pool.length <= 1) return;
    const cur = Math.max(0, pool.indexOf(state.fit[slot] || null));
    const next = pool[(cur + dir + pool.length) % pool.length];
    state.fit[slot] = next;
    renderFittingRoom([slot]);
    highlightZone(slot);
    const np = byId(next);
    showToast(np ? `${SLOT_LABELS[slot]}: ${np.title}` : "Headwear removed");
  });
});

/* Click garment in mirror -> inspect */
document.querySelectorAll("[data-slot-inspect]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const slot = btn.dataset.slotInspect;
    if (state.fit[slot]) { openDrawer(state.fit[slot]); return; }
    if (slot === "headwear") {
      const cap = slotPieces("headwear")[0];
      if (cap) {
        state.fit.headwear = cap.id;
        renderFittingRoom(["headwear"]);
        highlightZone("headwear");
        showToast(`Headwear: ${cap.title}`);
      }
    }
  });
});

/* Lighting mood switcher */
document.querySelectorAll(".mood-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    const mood = pill.dataset.mood;
    state.mood = mood;
    const section = document.getElementById("fitting-room");
    section.dataset.mood = mood;
    document.getElementById("mirror-mood-name").textContent = MOOD_LABELS[mood];
    document.querySelectorAll(".mood-pill").forEach((p) => {
      const on = p === pill;
      p.classList.toggle("is-active", on);
      p.setAttribute("aria-pressed", String(on));
    });
  });
});

/* Shuffle look */
document.getElementById("shuffle-fit").addEventListener("click", () => {
  const tops = slotPieces("top");
  const bottoms = slotPieces("bottom");
  let nextTop = state.fit.top;
  let nextBottom = state.fit.bottom;
  for (let tries = 0; tries < 8; tries++) {
    nextTop = tops[Math.floor(Math.random() * tops.length)].id;
    nextBottom = bottoms[Math.floor(Math.random() * bottoms.length)].id;
    if (nextTop !== state.fit.top || nextBottom !== state.fit.bottom) break;
  }
  state.fit.top = nextTop;
  state.fit.bottom = nextBottom;
  renderFittingRoom(["top", "bottom"]);
  showToast("Shuffled look in mirror");
});

/* Copy fit link (works on http:// and https://) */
function fitHashParts() {
  return SLOT_ORDER.map((s) => state.fit[s] || "none").join(",");
}

function legacyCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.setAttribute("aria-hidden", "true");
  ta.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;font-size:16px;";
  document.body.appendChild(ta);
  const selection = document.getSelection();
  const saved = selection && selection.rangeCount ? selection.getRangeAt(0) : null;
  let ok = false;
  try {
    ta.focus({ preventScroll: true });
    ta.select();
    ta.setSelectionRange(0, text.length);
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  if (!ok) {
    try {
      ta.contentEditable = "true";
      ta.readOnly = false;
      const range = document.createRange();
      range.selectNodeContents(ta);
      selection.removeAllRanges();
      selection.addRange(range);
      ta.setSelectionRange(0, text.length);
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
  }
  document.body.removeChild(ta);
  if (selection) {
    selection.removeAllRanges();
    if (saved) selection.addRange(saved);
  }
  return ok;
}

async function copyText(text) {
  if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* fall through to the legacy copy */
    }
  }
  return legacyCopy(text);
}

document.getElementById("copy-fit").addEventListener("click", async () => {
  const url = `${window.location.origin}${window.location.pathname}#fit=${fitHashParts()}`;
  const statusEl = document.getElementById("copy-status");
  const fallbackEl = document.getElementById("copy-fallback");
  const ok = await copyText(url);
  if (fallbackEl) fallbackEl.hidden = true;
  if (ok) {
    statusEl.textContent = "Fit link copied to clipboard";
    showToast("Fit link copied");
  } else {
    statusEl.textContent = "Couldn't copy automatically. Copy the link below:";
    if (fallbackEl) {
      fallbackEl.hidden = false;
      fallbackEl.value = url;
      fallbackEl.focus({ preventScroll: true });
      fallbackEl.select();
    }
    showToast("Copy the link shown below");
  }
  clearTimeout(statusEl._t);
  statusEl._t = setTimeout(() => {
    statusEl.textContent = "";
    if (fallbackEl) fallbackEl.hidden = true;
  }, ok ? 3000 : 12000);
});

function highlightZone(slot) {
  const zone = document.querySelector(`.mirror-zone[data-zone="${slot}"]`);
  if (!zone || reduceMotion) return;
  zone.classList.remove("is-just-changed");
  void zone.offsetWidth;
  zone.classList.add("is-just-changed");
  setTimeout(() => zone.classList.remove("is-just-changed"), 1200);
}

/* Restore #fit= hash on load */
function restoreFromHash() {
  const m = window.location.hash.match(/^#fit=([a-z0-9,-]+)$/i);
  if (!m) return;
  const parts = m[1].split(",");
  if (parts.length !== 3) return;
  SLOT_ORDER.forEach((slot, i) => {
    if (slot === "headwear" && parts[i].toLowerCase() === "none") {
      state.fit.headwear = null;
      return;
    }
    const candidate = byId(parts[i]);
    if (candidate && candidate.slot === slot) state.fit[slot] = candidate.id;
  });
}

/* ---------- GARMENT SPEC DRAWER ---------- */
const drawer = document.getElementById("drawer");
const backdrop = document.getElementById("drawer-backdrop");
let lastFocused = null;

function syncDrawerEquip(id) {
  const p = byId(id);
  const btn = document.getElementById("drawer-equip");
  if (!p || !btn) return;
  const equipped = state.fit[p.slot] === p.id;
  btn.textContent = equipped ? "Equipped in Fitting Room ✓" : "Try On in Fitting Room";
  btn.setAttribute("aria-pressed", String(equipped));
}

function openDrawer(id) {
  const p = byId(id);
  if (!p) return;
  lastFocused = document.activeElement;
  state.drawerId = p.id;

  document.getElementById("drawer-index").textContent = "Garment Spec";
  const img = document.getElementById("drawer-img");
  img.src = p.img;
  img.alt = p.alt;
  document.getElementById("drawer-cat").textContent = p.category;
  document.getElementById("drawer-price").textContent = p.price;
  document.getElementById("drawer-title").textContent = p.title;
  document.getElementById("drawer-color").textContent = `${p.colorway} · ${p.blank}`;
  document.getElementById("drawer-copy").textContent = p.copy;
  document.getElementById("drawer-sizes").textContent = p.sizes;
  document.getElementById("drawer-detail").textContent = p.detail;
  document.getElementById("drawer-colorway").textContent = p.colorway;
  document.getElementById("drawer-shop").href = p.url;
  syncDrawerEquip(p.id);

  backdrop.hidden = false;
  drawer.hidden = false;
  drawer.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => {
    backdrop.classList.add("is-open");
    drawer.classList.add("is-open");
  });
  document.body.style.overflow = "hidden";
  document.getElementById("drawer-close").focus();
}

function closeDrawer() {
  if (!state.drawerId) return;
  state.drawerId = null;
  backdrop.classList.remove("is-open");
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  setTimeout(() => {
    if (!state.drawerId) {
      backdrop.hidden = true;
      drawer.hidden = true;
    }
  }, 260);
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

document.getElementById("drawer-close").addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && state.drawerId) closeDrawer();
});
document.getElementById("drawer-equip").addEventListener("click", () => {
  if (!state.drawerId) return;
  const id = state.drawerId;
  closeDrawer();
  equipPiece(id, { scrollToMirror: true });
});

/* Shared #fit= links opened while the page is already loaded only change the hash */
window.addEventListener("hashchange", () => {
  if (!/^#fit=/i.test(window.location.hash)) return;
  const before = fitHashParts();
  restoreFromHash();
  const after = fitHashParts();
  if (before !== after) {
    const changed = SLOT_ORDER.filter((slot, i) => before.split(",")[i] !== after.split(",")[i]);
    renderFittingRoom(changed);
  }
});

/* Curated look buttons (rendered from PRESETS, no numbering) */
(function renderPresets() {
  const grid = document.getElementById("presets-grid");
  if (!grid) return;
  grid.innerHTML = Object.entries(PRESETS).map(([key, preset]) => `
    <button type="button" class="preset-btn" data-preset="${key}" aria-pressed="false">
      <span class="preset-title">${preset.name}</span>
    </button>`).join("");
  grid.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = PRESETS[btn.dataset.preset];
      if (!preset) return;
      state.fit = { ...preset.fit };
      renderFittingRoom(["headwear", "top", "bottom"]);
      showToast(`Loaded ${preset.name}`);
    });
  });
})();

/* ---------- INIT ---------- */
restoreFromHash();
{
  const start = PIECES.findIndex((p) => p.id === "standard-tee");
  if (start >= 0) state.activeIdx = start;
}
renderRackItems();
renderFittingRoom();
