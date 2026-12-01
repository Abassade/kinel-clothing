// ==========================================================
// Kinel Clothing: products shown on collection.html
// Loaded BEFORE main.js so the cards exist when main.js runs.
// ==========================================================
//
// Fill in as you go:
//   price: a plain number such as 28000 (null shows "[ADD PRICE]")
//   sizes: a list such as ["S", "M", "L"] ([] shows "[ADD SIZES]" in data-sizes
//          and no size dropdown on the card)
//   image: stock photos from Pexels (free licence). Swap for your own photos.
//
// category must match a data-category on a <section> in collection.html.

const PEXELS = "https://images.pexels.com/photos/";

function pexels(id) {
  return PEXELS + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=600";
}

const PRICE_PLACEHOLDER = "[ADD PRICE]";
const SIZES_PLACEHOLDER = "[ADD SIZES]";

const products = [
  // ----- T-Shirts & Round Neck -----
  { category: "tops", name: "Classic T-Shirt", price: null, sizes: [], image: pexels(2112636), line: "Everyday t-shirt. Fabric and fit details to be confirmed." },
  { category: "tops", name: "Plain White T-Shirt", price: null, sizes: [], image: pexels(2112648), line: "Plain white tee. Fabric and fit details to be confirmed." },
  { category: "tops", name: "Printed T-Shirt", price: null, sizes: [], image: pexels(14867670), line: "T-shirt with a printed design. Details to be confirmed." },
  { category: "tops", name: "Black Round Neck Tee", price: null, sizes: [], image: pexels(9558567), line: "Black round neck tee. Fabric and fit details to be confirmed." },
  { category: "tops", name: "Black Round Neck Top", price: null, sizes: [], image: pexels(9558252), line: "Black round neck top. Fabric and fit details to be confirmed." },
  { category: "tops", name: "Men's Round Neck Tee", price: null, sizes: [], image: pexels(8638772), line: "Round neck tee for men. Details to be confirmed." },
  { category: "tops", name: "Relaxed-Fit Round Neck", price: null, sizes: [], image: pexels(4325446), line: "Round neck tee. Fit and fabric details to be confirmed." },

  // ----- Pants & Jeans -----
  { category: "bottoms", name: "Straight-Fit Jeans", price: null, sizes: [], image: pexels(4109797), line: "Denim jeans. Wash, fit and fabric details to be confirmed." },
  { category: "bottoms", name: "Relaxed Jeans", price: null, sizes: [], image: pexels(6764143), line: "Blue denim jeans. Fit details to be confirmed." },
  { category: "bottoms", name: "Slim-Fit Jeans", price: null, sizes: [], image: pexels(4210866), line: "Denim jeans. Fit and wash details to be confirmed." },
  { category: "bottoms", name: "Light Wash Jeans", price: null, sizes: [], image: pexels(7444977), line: "Blue denim jeans. Fit details to be confirmed." },
  { category: "bottoms", name: "Dark Wash Jeans", price: null, sizes: [], image: pexels(1598507), line: "Dark denim jeans. Fit details to be confirmed." },
  { category: "bottoms", name: "Cargo Pants", price: null, sizes: [], image: pexels(18036895), line: "Cargo-style pants. Fabric and fit details to be confirmed." },
  { category: "bottoms", name: "Grey Cargo Pants", price: null, sizes: [], image: pexels(19220710), line: "Grey cargo-style pants. Fit details to be confirmed." },

  // ----- Ready-to-Wear & Ankara -----
  { category: "ready-to-wear", name: "Ankara Print Dress", price: null, sizes: [], image: pexels(35714343), line: "Dress in Ankara print. Fit and fabric details to be confirmed." },
  { category: "ready-to-wear", name: "Ankara Fabric Top", price: null, sizes: [], image: pexels(30971566), line: "Top in Ankara print fabric. Details to be confirmed." },
  { category: "ready-to-wear", name: "Ankara Traditional Outfit", price: null, sizes: [], image: pexels(19061782), line: "Traditional outfit in African print. Details to be confirmed." },
  { category: "ready-to-wear", name: "Ready-to-Wear Dress", price: null, sizes: [], image: pexels(36200256), line: "Ready-to-wear dress. Fabric and fit details to be confirmed." },
  { category: "ready-to-wear", name: "Ready-to-Wear Set", price: null, sizes: [], image: pexels(5424922), line: "Ready-to-wear outfit. Pieces and sizing to be confirmed." },
  { category: "ready-to-wear", name: "Ready-to-Wear Shirt", price: null, sizes: [], image: pexels(4857762), line: "Ready-to-wear shirt. Fabric and fit details to be confirmed." },
];

function createCard(product) {
  const hasPrice = typeof product.price === "number";
  const hasSizes = product.sizes.length > 0;

  const card = document.createElement("article");
  card.dataset.name = product.name;
  card.dataset.price = hasPrice ? product.price : PRICE_PLACEHOLDER;
  card.dataset.sizes = hasSizes ? product.sizes.join(",") : SIZES_PLACEHOLDER;

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.name;
  image.loading = "lazy";
  card.appendChild(image);

  const title = document.createElement("h3");
  title.textContent = product.name;
  card.appendChild(title);

  const line = document.createElement("p");
  line.textContent = product.line;
  card.appendChild(line);

  // The size dropdown goes before the price so the price stays right before the Order link
  if (hasSizes) {
    const select = document.createElement("select");
    select.className = "size";
    select.setAttribute("aria-label", "Size");
    select.add(new Option("Select size", ""));
    product.sizes.forEach(function (size) {
      select.add(new Option(size, size));
    });
    card.appendChild(select);
  }

  const price = document.createElement("p");
  price.textContent = hasPrice ? "N" + product.price.toLocaleString("en-US") : PRICE_PLACEHOLDER;
  card.appendChild(price);

  const order = document.createElement("a");
  order.href = "contact.html";
  order.textContent = "Order";
  card.appendChild(order);

  return card;
}

products.forEach(function (product) {
  const section = document.querySelector('section[data-category="' + product.category + '"]');
  if (section) section.appendChild(createCard(product));
});
