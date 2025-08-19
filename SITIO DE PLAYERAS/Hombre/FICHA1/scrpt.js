// Seleccionamos elementos
const btnHamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');

btnHamburger.addEventListener('click', () => {
    const isOpen = btnHamburger.classList.toggle('active');
    menu.classList.toggle('active');

    // Accesibilidad: actualizamos atributos ARIA
    btnHamburger.setAttribute('aria-expanded', isOpen);
    menu.setAttribute('aria-hidden', !isOpen);
});

// Ejemplo de datos de productos
const products = [{
        id: 1,
        title: 'Playera Licra Deportiva Correr Compresión Manga Larga',
        price: 108,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_760911-MLM78802993005_082024-F-playera-licra-deportiva-correr-compresion-manga-larga.webp'
    },
    {
        id: 2,
        title: 'Playera Licra Deportiva Compresión Correr Manga Corta Gym',
        price: 96,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_771226-MLM74444047232_022024-F-playera-licra-deportiva-compresion-correr-manga-corta-gym.webp'
    },
    {
        id: 3,
        title: 'Playera Deportiva Sin Mangas Tank Top Hombre Camiseta Gym',
        price: 128.00,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_607449-MLM89814359839_082025-F-playera-deportiva-sin-mangas-tank-top-hombre-camiseta-gym.webp'
    },
    {
        id: 4,
        title: 'Short adidas Hombre Cabellero Entrenamiento Aeroready Negro',
        price: 562,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_978039-MLM76203921831_052024-F-short-adidas-hombre-cabellero-entrenamiento-aeroready-negro.webp'
    },
    {
        id: 4,
        title: 'Short Yonex Básico Entrenamiento Tenis, Bádminton',
        price: 350,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_907212-MLM80661478403_112024-F-short-yonex-basico-entrenamiento-tenis-badminton.webp'
    },
    {
        id: 4,
        title: 'Short Deportivo Hombre Gym Lycra Correr Nailon Secado Rápido',
        price: 253,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_639546-MLM86112435676_062025-F-short-deportivo-hombre-gym-lycra-correr-nailon-secado-rapido.webp'
    },
    {
        id: 4,
        title: 'Shorts De Entrenamiento Para Hombre',
        price: 454,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_816481-MLM82983815755_032025-F-shorts-de-entrenamiento-para-hombre-nike-pro-fb7958-100.webp'
    },
    {
        id: 4,
        title: 'Gorra Puma Unisex Running',
        price: 274,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_635571-MLM84553360493_052025-F-gorra-puma-unisex-running-5291102-original-moda.webp'
    },
    {
        id: 4,
        title: 'Gorra Puma Gold Metal Cat',
        price: 274,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_711908-MLM83250954816_042025-F-gorra-puma-gold-metal-cat-negra-2126901-original-moda.webp'
    },
    {
        id: 4,
        title: 'Ecko Unltd Gorra Moda Deportiva ',
        price: 179,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_886189-MLM84171869206_052025-F-ecko-unltd-gorra-moda-deportiva-casual-ajustable-011.webp'
    },
    {
        id: 4,
        title: 'Lycra Fitness Mallas Correr Deportes',
        price: 88,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_613365-MLM75647142716_042024-F-lycra-fitness-mallas-correr-deportes-yoga-hombre-transpirabl.webp'
    },
    {
        id: 4,
        title: 'Mallas De Entrenamiento',
        price: 242,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_819631-CBT72886229435_112023-F-mallas-de-entrenamiento-de-compresion-para-hombre.webp'
    },
    {
        id: 4,
        title: 'Lycra Fitness Yoga',
        price: 93,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_972063-MLM69624721899_052023-F-lycra-fitness-yoga-hombre-transpirable-mallas-correr-deporte.webp'
    },
    {
        id: 4,
        title: ' Tines Premium Atleticos 6 Pares Paquete',
        price: 194,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_666477-MLM49114088992_022022-F-calcetines-tines-premium-atleticos-6-pares-paquete.webp'
    },
    {
        id: 4,
        title: 'Bojue® Zapatillas Para Correr',
        price: 182,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_897229-CBT82773887819_022025-F-bojue-zapatillas-para-correr-elegantes-y-transpirables.webp'
    },
    {
        id: 4,
        title: ' Zapatillas Deportivos Ligeros',
        price: 621,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_833882-CBT87310968943_072025-F-tenis-para-hombre-cloud-zero-active-zapatillas-deportivos-ligeros-lavables-amortiguacion-suave.webp'
    },
    {
        id: 4,
        title: 'Tenis Deportivos Transpirables',
        price: 192,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_754768-MLM78912792927_092024-F-tenis-deportivos-transpirables-con-suela-gruesa-para-hombre.webp'
    },
    {
        id: 4,
        title: ' Mochila Deportiva Gym ',
        price: 782,
        image: 'https://http2.mlstatic.com/D_NQ_NP_2X_986740-MLU73183527684_122023-F.webp'
    },

    // Añade más productos si lo necesitas
];

function formatPrice(price) {
    return '$' + price.toFixed(2).replace('.', ',');
}

function addToCart(productId) {
    const prod = products.find(p => p.id === productId);

}

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('productGrid');
    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <div class="product-details">
        <div>
          <div class="product-title">${p.title}</div>
          <div class="product-price">${formatPrice(p.price)}</div>
        </div>
        <button class="add-to-cart" onclick="addToCart(${p.id})">
          Mas informacion
          
      </div>
    `;
        grid.appendChild(card);
    });
});