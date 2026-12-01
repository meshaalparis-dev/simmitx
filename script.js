/* SUMMITX Outdoor — storefront tanpa framework. */
(() => {
  'use strict';
  // Data katalog lokal. Semua gambar mengarah ke folder img/.
  const data = {
    CATEGORIES: [
      { "slug": "sepatu", "name": "Sepatu", "tagline": "Trail & hiking", "image": "/img/sepatu-hiking-pro.png" },
      { "slug": "tas", "name": "Tas & Carrier", "tagline": "Daypack sampai 60L", "image": "/img/tas-carrier.png" },
      { "slug": "jaket", "name": "Jaket", "tagline": "Tahan angin & hujan", "image": "/img/jaket-windproof.png" },
      { "slug": "celana", "name": "Celana", "tagline": "Cargo & trekking", "image": "/img/celana-hiking-pria.png" },
      { "slug": "tenda", "name": "Tenda & Tidur", "tagline": "Shelter ekspedisi", "image": "/img/tenda-dome-pro.png" },
      { "slug": "alat", "name": "Alat & Aksesoris", "tagline": "Perlengkapan basecamp", "image": "/img/teropong-pro.png" }
    ],
    CATEGORY_MAP: { "sepatu": "Sepatu", "tas": "Tas & Carrier", "jaket": "Jaket", "celana": "Celana", "tenda": "Tenda & Tidur", "alat": "Alat & Aksesoris" },
    FAQ_SECTIONS: [
      { "id": "pengiriman", "title": "Pengiriman", "items": [{ "q": "Berapa lama pengiriman?", "a": "Pesanan dikemas dalam 1×24 jam kerja setelah pembayaran diverifikasi. Reguler 3–5 hari kerja, JNE YES 1–2 hari, SiCepat BEST 2–3 hari, J&T 2–4 hari." }, { "q": "Apakah gratis ongkir?", "a": "Ya. Pengiriman Reguler SummitX gratis untuk seluruh pesanan ke seluruh Indonesia tanpa minimum belanja." }, { "q": "Dari mana paket dikirim?", "a": "Semua paket dikirim dari basecamp kami di Malang, Jawa Timur." }] },
      { "id": "retur", "title": "Retur & Garansi", "items": [{ "q": "Bisa retur kalau ukuran tidak pas?", "a": "Bisa. Retur atau tukar ukuran dalam 15 hari sejak paket diterima, selama produk belum dipakai di luar ruangan dan label masih lengkap." }, { "q": "Bagaimana jika produk rusak saat pengiriman?", "a": "Hubungi support@summitx.com dengan foto paket dan produk, maksimal 2×24 jam setelah diterima. Kami ganti tanpa biaya tambahan." }, { "q": "Apakah produk original?", "a": "Setiap produk SummitX bergaransi resmi. Produk brand partner dikirim dari distributor resmi." }] },
      { "id": "ukuran", "title": "Panduan Ukuran", "items": [{ "q": "Bagaimana memilih ukuran sepatu?", "a": "Ukur panjang kaki dalam cm, lalu tambahkan 0,5–1 cm untuk ruang gerak. Sepatu hiking sebaiknya dipakai dengan kaus kaki tebal dan setengah nomor lebih besar dari sepatu harian." }, { "q": "Bagaimana memilih ukuran jaket?", "a": "Untuk layering, pilih satu ukuran lebih besar dari ukuran harian agar bisa memakai fleece di dalamnya. Tabel ukuran lengkap ada pada foto produk." }, { "q": "Carrier ukuran berapa yang saya butuhkan?", "a": "Daypack 20–30L untuk trip harian, 45–50L untuk 2–3 hari, dan 60L ke atas untuk ekspedisi lebih dari 3 hari." }] },
      { "id": "pembayaran", "title": "Pembayaran", "items": [{ "q": "Metode pembayaran apa yang tersedia?", "a": "Transfer BCA, transfer Mandiri, GoPay/DANA/OVO, dan COD (bayar di tempat)." }, { "q": "Berapa lama verifikasi pembayaran?", "a": "Maksimal 1×24 jam kerja setelah bukti pembayaran diunggah pada halaman pesanan." }, { "q": "Bagaimana cara melacak pesanan?", "a": "Buka halaman Lacak Pesanan dan masukkan nomor pesanan serta email yang dipakai saat checkout." }] }
    ],
    FOOTER_COLUMNS: [
      { "title": "Belanja", "links": [{ "label": "Semua Produk", "to": "/produk" }, { "label": "Sepatu", "to": "/produk?kategori=sepatu" }, { "label": "Tas & Carrier", "to": "/produk?kategori=tas" }, { "label": "Tenda & Tidur", "to": "/produk?kategori=tenda" }] },
      { "title": "Bantuan", "links": [{ "label": "Lacak Pesanan", "to": "/lacak" }, { "label": "Pengiriman & Retur", "to": "/bantuan" }, { "label": "Keranjang", "to": "/keranjang" }, { "label": "Hubungi Kami", "to": "/#kontak" }] }
    ],
    ORDER_STEPS: [
      { "key": "pending", "label": "Pesanan dibuat" },
      { "key": "confirmed", "label": "Dikonfirmasi" },
      { "key": "processing", "label": "Dikemas" },
      { "key": "shipped", "label": "Dikirim" },
      { "key": "completed", "label": "Selesai" }
    ],
    PAYMENT_METHODS: { "transfer_bca": { "id": "transfer_bca", "label": "Transfer BCA", "account": "Simulasi transfer melalui BCA", "type": "transfer", "instructions": ["Catat total belanja dan kode demo. Jangan kirim uang.", "Pilih berkas JPG, PNG, atau PDF contoh untuk mencoba alur bukti pembayaran."] }, "transfer_mandiri": { "id": "transfer_mandiri", "label": "Transfer Mandiri", "account": "Simulasi transfer melalui Mandiri", "type": "transfer", "instructions": ["Catat total belanja dan kode demo. Jangan kirim uang.", "Pilih berkas JPG, PNG, atau PDF contoh untuk mencoba alur bukti pembayaran."] }, "ewallet": { "id": "ewallet", "label": "GoPay / DANA / OVO", "account": "Simulasi pembayaran melalui dompet digital", "type": "ewallet", "instructions": ["Catat total belanja dan kode demo. Jangan kirim uang.", "Pilih berkas JPG, PNG, atau PDF contoh untuk mencoba alur bukti pembayaran."] }, "cod": { "id": "cod", "label": "COD — bayar di tempat", "account": "Simulasi pembayaran di tempat", "type": "cod", "instructions": [] } },
    PAYMENT_STATUS_LABELS: { "unpaid": "Belum dibayar", "waiting_confirmation": "Menunggu verifikasi", "paid": "Lunas", "refunded": "Dikembalikan" },
    SHIPPING_OPTIONS: [
      { "id": "reguler", "label": "Reguler SummitX", "eta": "3–5 hari kerja", "cost": 0 },
      { "id": "jne_yes", "label": "JNE YES", "eta": "1–2 hari kerja", "cost": 25000 },
      { "id": "sicepat", "label": "SiCepat BEST", "eta": "2–3 hari kerja", "cost": 18000 },
      { "id": "jnt", "label": "J&T Express", "eta": "2–4 hari kerja", "cost": 16000 }
    ],
    SORT_OPTIONS: [
      { "value": "-created_date", "label": "Terbaru" },
      { "value": "price", "label": "Harga terendah" },
      { "value": "-price", "label": "Harga tertinggi" },
      { "value": "-sold_count", "label": "Terlaris" }
    ],
    products: [
      { "slug": "sepatu-hiking-pro", "name": "Sepatu Hiking Pro", "brand": "SummitX Outdoor", "category": "sepatu", "categoryName": "Sepatu", "price": 4500000, "originalPrice": 5310000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Sepatu hiking dengan upper breathable dan outsole karet bergerigi untuk cengkeraman di jalur berbatu maupun tanah liat. Bantalan midsole menyerap benturan saat turunan panjang, sementara pelindung toe cap menjaga jari dari batu.", "images": ["/img/sepatu-hiking-pro.png"], "colors": [{ "name": "Olive", "hex": "#556b2f" }, { "name": "Black", "hex": "#111111" }, { "name": "Sand", "hex": "#d8cbb6" }], "sizes": ["39", "40", "41", "42", "43", "44", "45"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 12, "rating": 4.6, "reviewCount": 24, "soldCount": 40, "isFeatured": true, "isActive": true, "sortOrder": 0 },
      { "slug": "sepatu-trail", "name": "Sepatu Trail", "brand": "SummitX Outdoor", "category": "sepatu", "categoryName": "Sepatu", "price": 2900000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Sepatu hiking dengan upper breathable dan outsole karet bergerigi untuk cengkeraman di jalur berbatu maupun tanah liat. Bantalan midsole menyerap benturan saat turunan panjang, sementara pelindung toe cap menjaga jari dari batu.", "images": ["/img/sepatu-trail.png"], "colors": [{ "name": "Olive", "hex": "#556b2f" }, { "name": "Black", "hex": "#111111" }, { "name": "Sand", "hex": "#d8cbb6" }], "sizes": ["39", "40", "41", "42", "43", "44", "45"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 19, "rating": 4.9, "reviewCount": 41, "soldCount": 69, "isFeatured": true, "isActive": true, "sortOrder": 1 },
      { "slug": "sepatu-summit", "name": "Sepatu Summit", "brand": "SummitX Outdoor", "category": "sepatu", "categoryName": "Sepatu", "price": 3500000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Sepatu hiking dengan upper breathable dan outsole karet bergerigi untuk cengkeraman di jalur berbatu maupun tanah liat. Bantalan midsole menyerap benturan saat turunan panjang, sementara pelindung toe cap menjaga jari dari batu.", "images": ["/img/sepatu-summit.png"], "colors": [{ "name": "Olive", "hex": "#556b2f" }, { "name": "Black", "hex": "#111111" }, { "name": "Sand", "hex": "#d8cbb6" }], "sizes": ["39", "40", "41", "42", "43", "44", "45"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 26, "rating": 4.8, "reviewCount": 58, "soldCount": 98, "isFeatured": false, "isActive": true, "sortOrder": 2 },
      { "slug": "tas-daypack", "name": "Tas Daypack", "brand": "SummitX Outdoor", "category": "tas", "categoryName": "Tas & Carrier", "price": 2500000, "originalPrice": 2950000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Carrier dengan rangka punggung ergonomis, tali bahu berlapis busa, dan kompartemen terpisah untuk sleeping bag serta perlengkapan basah. Distribusi beban dibuat merata agar tetap nyaman dipakai berjam-jam.", "images": ["/img/tas-daypack.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Army", "hex": "#4a5a3a" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 33, "rating": 4.7, "reviewCount": 75, "soldCount": 127, "isFeatured": false, "isActive": true, "sortOrder": 3 },
      { "slug": "tas-carrier", "name": "Tas Carrier", "brand": "SummitX Outdoor", "category": "tas", "categoryName": "Tas & Carrier", "price": 5599000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Carrier dengan rangka punggung ergonomis, tali bahu berlapis busa, dan kompartemen terpisah untuk sleeping bag serta perlengkapan basah. Distribusi beban dibuat merata agar tetap nyaman dipakai berjam-jam.", "images": ["/img/tas-carrier.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Army", "hex": "#4a5a3a" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 40, "rating": 4.6, "reviewCount": 92, "soldCount": 156, "isFeatured": true, "isActive": true, "sortOrder": 4 },
      { "slug": "tas-waistbag", "name": "Tas Waistbag", "brand": "SummitX Outdoor", "category": "tas", "categoryName": "Tas & Carrier", "price": 1400000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Carrier dengan rangka punggung ergonomis, tali bahu berlapis busa, dan kompartemen terpisah untuk sleeping bag serta perlengkapan basah. Distribusi beban dibuat merata agar tetap nyaman dipakai berjam-jam.", "images": ["/img/tas-waistbag.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Army", "hex": "#4a5a3a" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 15, "rating": 4.9, "reviewCount": 109, "soldCount": 185, "isFeatured": false, "isActive": true, "sortOrder": 5 },
      { "slug": "tas-gunung-pro", "name": "Tas Gunung Pro", "brand": "SummitX Outdoor", "category": "tas", "categoryName": "Tas & Carrier", "price": 6900000, "originalPrice": 8140000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Carrier dengan rangka punggung ergonomis, tali bahu berlapis busa, dan kompartemen terpisah untuk sleeping bag serta perlengkapan basah. Distribusi beban dibuat merata agar tetap nyaman dipakai berjam-jam.", "images": ["/img/tas-gunung-pro.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Army", "hex": "#4a5a3a" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 22, "rating": 4.8, "reviewCount": 126, "soldCount": 214, "isFeatured": false, "isActive": true, "sortOrder": 6 },
      { "slug": "tas-summit-60l", "name": "Tas Summit 60L", "brand": "SummitX Outdoor", "category": "tas", "categoryName": "Tas & Carrier", "price": 2580000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Carrier dengan rangka punggung ergonomis, tali bahu berlapis busa, dan kompartemen terpisah untuk sleeping bag serta perlengkapan basah. Distribusi beban dibuat merata agar tetap nyaman dipakai berjam-jam.", "images": ["/img/tas-summit-60l.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Army", "hex": "#4a5a3a" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 29, "rating": 4.7, "reviewCount": 143, "soldCount": 243, "isFeatured": true, "isActive": true, "sortOrder": 7 },
      { "slug": "tas-hiking-45l", "name": "Tas Hiking 45L", "brand": "SummitX Outdoor", "category": "tas", "categoryName": "Tas & Carrier", "price": 4599000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Carrier dengan rangka punggung ergonomis, tali bahu berlapis busa, dan kompartemen terpisah untuk sleeping bag serta perlengkapan basah. Distribusi beban dibuat merata agar tetap nyaman dipakai berjam-jam.", "images": ["/img/tas-hiking-45l.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Army", "hex": "#4a5a3a" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 36, "rating": 4.6, "reviewCount": 30, "soldCount": 272, "isFeatured": false, "isActive": true, "sortOrder": 8 },
      { "slug": "tas-ekspedisi", "name": "Tas Ekspedisi", "brand": "SummitX Outdoor", "category": "tas", "categoryName": "Tas & Carrier", "price": 16500000, "originalPrice": 19470000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Carrier dengan rangka punggung ergonomis, tali bahu berlapis busa, dan kompartemen terpisah untuk sleeping bag serta perlengkapan basah. Distribusi beban dibuat merata agar tetap nyaman dipakai berjam-jam.", "images": ["/img/tas-ekspedisi.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Army", "hex": "#4a5a3a" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 43, "rating": 4.9, "reviewCount": 47, "soldCount": 41, "isFeatured": false, "isActive": true, "sortOrder": 9 },
      { "slug": "tas-sling", "name": "Tas Sling", "brand": "SummitX Outdoor", "category": "tas", "categoryName": "Tas & Carrier", "price": 900000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Carrier dengan rangka punggung ergonomis, tali bahu berlapis busa, dan kompartemen terpisah untuk sleeping bag serta perlengkapan basah. Distribusi beban dibuat merata agar tetap nyaman dipakai berjam-jam.", "images": ["/img/tas-sling.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Army", "hex": "#4a5a3a" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 18, "rating": 4.8, "reviewCount": 64, "soldCount": 70, "isFeatured": false, "isActive": true, "sortOrder": 10 },
      { "slug": "kacamata-vintage", "name": "Kacamata Vintage", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 2300000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/kacamata-vintage.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 25, "rating": 4.7, "reviewCount": 81, "soldCount": 99, "isFeatured": false, "isActive": true, "sortOrder": 11 },
      { "slug": "kacamata-polarized", "name": "Kacamata Polarized", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 1599000, "originalPrice": 1890000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/kacamata-polarized.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 32, "rating": 4.6, "reviewCount": 98, "soldCount": 128, "isFeatured": false, "isActive": true, "sortOrder": 12 },
      { "slug": "rompi-outdoor", "name": "Rompi Outdoor", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 1500000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/rompi-outdoor.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 39, "rating": 4.9, "reviewCount": 115, "soldCount": 157, "isFeatured": false, "isActive": true, "sortOrder": 13 },
      { "slug": "rompi-pro-series", "name": "Rompi Pro Series", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 7900000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/rompi-pro-series.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 14, "rating": 4.8, "reviewCount": 132, "soldCount": 186, "isFeatured": false, "isActive": true, "sortOrder": 14 },
      { "slug": "teropong-hiking", "name": "Teropong Hiking", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 2500000, "originalPrice": 2950000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/teropong-hiking.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 21, "rating": 4.7, "reviewCount": 149, "soldCount": 215, "isFeatured": false, "isActive": true, "sortOrder": 15 },
      { "slug": "teropong-pro", "name": "Teropong Pro", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 2587000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/teropong-pro.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 28, "rating": 4.6, "reviewCount": 36, "soldCount": 244, "isFeatured": false, "isActive": true, "sortOrder": 16 },
      { "slug": "carhartt-wip-jacket", "name": "Carhartt WIP Jacket", "brand": "SummitX Outdoor", "category": "jaket", "categoryName": "Jaket", "price": 2509000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Layer pelindung dengan jahitan tersegel dan kain tahan angin. Potongan dibuat longgar agar bisa dipakai berlapis di suhu dingin, dilengkapi hood yang bisa disesuaikan dan kantong zipper.", "images": ["/img/carhartt-wip-jacket.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Forest", "hex": "#2f4739" }, { "name": "Sand", "hex": "#cbbba0" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 35, "rating": 4.9, "reviewCount": 53, "soldCount": 273, "isFeatured": false, "isActive": true, "sortOrder": 17 },
      { "slug": "topi-outdoor", "name": "Topi Outdoor", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 3688000, "originalPrice": 4350000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/topi-outdoor.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 42, "rating": 4.8, "reviewCount": 70, "soldCount": 42, "isFeatured": false, "isActive": true, "sortOrder": 18 },
      { "slug": "trekking-pole", "name": "Trekking Pole", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 2787000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/trekking-pole.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 17, "rating": 4.7, "reviewCount": 87, "soldCount": 71, "isFeatured": true, "isActive": true, "sortOrder": 19 },
      { "slug": "sleeping-bag-waterproof", "name": "Sleeping Bag Waterproof", "brand": "SummitX Outdoor", "category": "tenda", "categoryName": "Tenda & Tidur", "price": 2500000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Shelter double layer dengan flysheet tahan air dan frame aluminium ringan. Mudah dipasang oleh satu orang, dilengkapi ventilasi anti-kondensasi dan tas penyimpanan.", "images": ["/img/sleeping-bag-waterproof.png"], "colors": [{ "name": "Forest", "hex": "#2f4739" }, { "name": "Sand", "hex": "#cbbba0" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 24, "rating": 4.6, "reviewCount": 104, "soldCount": 100, "isFeatured": false, "isActive": true, "sortOrder": 20 },
      { "slug": "tempat-minum", "name": "Tempat Minum", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 2500000, "originalPrice": 2950000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/tempat-minum.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 31, "rating": 4.9, "reviewCount": 121, "soldCount": 129, "isFeatured": false, "isActive": true, "sortOrder": 21 },
      { "slug": "tenda-camping-2p", "name": "Tenda Camping 2P", "brand": "SummitX Outdoor", "category": "tenda", "categoryName": "Tenda & Tidur", "price": 5500000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Shelter double layer dengan flysheet tahan air dan frame aluminium ringan. Mudah dipasang oleh satu orang, dilengkapi ventilasi anti-kondensasi dan tas penyimpanan.", "images": ["/img/tenda-camping-2p.png"], "colors": [{ "name": "Forest", "hex": "#2f4739" }, { "name": "Sand", "hex": "#cbbba0" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 38, "rating": 4.8, "reviewCount": 138, "soldCount": 158, "isFeatured": false, "isActive": true, "sortOrder": 22 },
      { "slug": "tenda-dome-pro", "name": "Tenda Dome Pro", "brand": "SummitX Outdoor", "category": "tenda", "categoryName": "Tenda & Tidur", "price": 6500000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Shelter double layer dengan flysheet tahan air dan frame aluminium ringan. Mudah dipasang oleh satu orang, dilengkapi ventilasi anti-kondensasi dan tas penyimpanan.", "images": ["/img/tenda-dome-pro.png"], "colors": [{ "name": "Forest", "hex": "#2f4739" }, { "name": "Sand", "hex": "#cbbba0" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 13, "rating": 4.7, "reviewCount": 25, "soldCount": 187, "isFeatured": true, "isActive": true, "sortOrder": 23 },
      { "slug": "sepatu-hiking-wanita", "name": "Sepatu Hiking Wanita", "brand": "SummitX Outdoor", "category": "sepatu", "categoryName": "Sepatu", "price": 3500000, "originalPrice": 4130000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Sepatu hiking dengan upper breathable dan outsole karet bergerigi untuk cengkeraman di jalur berbatu maupun tanah liat. Bantalan midsole menyerap benturan saat turunan panjang, sementara pelindung toe cap menjaga jari dari batu.", "images": ["/img/sepatu-hiking-wanita.png"], "colors": [{ "name": "Olive", "hex": "#556b2f" }, { "name": "Black", "hex": "#111111" }, { "name": "Sand", "hex": "#d8cbb6" }], "sizes": ["39", "40", "41", "42", "43", "44", "45"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 20, "rating": 4.6, "reviewCount": 42, "soldCount": 216, "isFeatured": false, "isActive": true, "sortOrder": 24 },
      { "slug": "meja-camping-lipat", "name": "Meja Camping Lipat", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 2500000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/meja-camping-lipat.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 27, "rating": 4.9, "reviewCount": 59, "soldCount": 245, "isFeatured": false, "isActive": true, "sortOrder": 25 },
      { "slug": "meja-ultralight", "name": "Meja Ultralight", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 2500000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/meja-ultralight.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 34, "rating": 4.8, "reviewCount": 76, "soldCount": 274, "isFeatured": false, "isActive": true, "sortOrder": 26 },
      { "slug": "jaket-fleece", "name": "Jaket Fleece", "brand": "SummitX Outdoor", "category": "jaket", "categoryName": "Jaket", "price": 2500000, "originalPrice": 2950000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Layer pelindung dengan jahitan tersegel dan kain tahan angin. Potongan dibuat longgar agar bisa dipakai berlapis di suhu dingin, dilengkapi hood yang bisa disesuaikan dan kantong zipper.", "images": ["/img/jaket-fleece.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Forest", "hex": "#2f4739" }, { "name": "Sand", "hex": "#cbbba0" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 41, "rating": 4.7, "reviewCount": 93, "soldCount": 43, "isFeatured": true, "isActive": true, "sortOrder": 27 },
      { "slug": "jaket-windproof", "name": "Jaket Windproof", "brand": "SummitX Outdoor", "category": "jaket", "categoryName": "Jaket", "price": 6500000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Layer pelindung dengan jahitan tersegel dan kain tahan angin. Potongan dibuat longgar agar bisa dipakai berlapis di suhu dingin, dilengkapi hood yang bisa disesuaikan dan kantong zipper.", "images": ["/img/jaket-windproof.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Forest", "hex": "#2f4739" }, { "name": "Sand", "hex": "#cbbba0" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 16, "rating": 4.6, "reviewCount": 110, "soldCount": 72, "isFeatured": true, "isActive": true, "sortOrder": 28 },
      { "slug": "jaket-rain-pro", "name": "Jaket Rain Pro", "brand": "SummitX Outdoor", "category": "jaket", "categoryName": "Jaket", "price": 3500000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Layer pelindung dengan jahitan tersegel dan kain tahan angin. Potongan dibuat longgar agar bisa dipakai berlapis di suhu dingin, dilengkapi hood yang bisa disesuaikan dan kantong zipper.", "images": ["/img/jaket-rain-pro.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Forest", "hex": "#2f4739" }, { "name": "Sand", "hex": "#cbbba0" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 23, "rating": 4.9, "reviewCount": 127, "soldCount": 101, "isFeatured": false, "isActive": true, "sortOrder": 29 },
      { "slug": "jaket-summit", "name": "Jaket Summit", "brand": "SummitX Outdoor", "category": "jaket", "categoryName": "Jaket", "price": 2500000, "originalPrice": 2950000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Layer pelindung dengan jahitan tersegel dan kain tahan angin. Potongan dibuat longgar agar bisa dipakai berlapis di suhu dingin, dilengkapi hood yang bisa disesuaikan dan kantong zipper.", "images": ["/img/jaket-summit.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Forest", "hex": "#2f4739" }, { "name": "Sand", "hex": "#cbbba0" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 30, "rating": 4.8, "reviewCount": 144, "soldCount": 130, "isFeatured": false, "isActive": true, "sortOrder": 30 },
      { "slug": "jaket-insulated", "name": "Jaket Insulated", "brand": "SummitX Outdoor", "category": "jaket", "categoryName": "Jaket", "price": 4500000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Layer pelindung dengan jahitan tersegel dan kain tahan angin. Potongan dibuat longgar agar bisa dipakai berlapis di suhu dingin, dilengkapi hood yang bisa disesuaikan dan kantong zipper.", "images": ["/img/jaket-insulated.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Forest", "hex": "#2f4739" }, { "name": "Sand", "hex": "#cbbba0" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 37, "rating": 4.7, "reviewCount": 31, "soldCount": 159, "isFeatured": false, "isActive": true, "sortOrder": 31 },
      { "slug": "jaket-alpine", "name": "Jaket Alpine", "brand": "SummitX Outdoor", "category": "jaket", "categoryName": "Jaket", "price": 4500000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Layer pelindung dengan jahitan tersegel dan kain tahan angin. Potongan dibuat longgar agar bisa dipakai berlapis di suhu dingin, dilengkapi hood yang bisa disesuaikan dan kantong zipper.", "images": ["/img/jaket-alpine.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Forest", "hex": "#2f4739" }, { "name": "Sand", "hex": "#cbbba0" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 12, "rating": 4.6, "reviewCount": 48, "soldCount": 188, "isFeatured": false, "isActive": true, "sortOrder": 32 },
      { "slug": "celana-hiking-pria", "name": "Celana Hiking Pria", "brand": "SummitX Outdoor", "category": "celana", "categoryName": "Celana", "price": 2599000, "originalPrice": 3070000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Celana trekking dengan kain stretch cepat kering, lutut berpanel, dan banyak kantong fungsional. Potongan artikulasi memudahkan langkah panjang saat menanjak.", "images": ["/img/celana-hiking-pria.png"], "colors": [{ "name": "Khaki", "hex": "#b3a179" }, { "name": "Black", "hex": "#111111" }, { "name": "Olive", "hex": "#556b2f" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 19, "rating": 4.9, "reviewCount": 65, "soldCount": 217, "isFeatured": false, "isActive": true, "sortOrder": 33 },
      { "slug": "celana-hiking-wanita", "name": "Celana Hiking Wanita", "brand": "SummitX Outdoor", "category": "celana", "categoryName": "Celana", "price": 1599000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Celana trekking dengan kain stretch cepat kering, lutut berpanel, dan banyak kantong fungsional. Potongan artikulasi memudahkan langkah panjang saat menanjak.", "images": ["/img/celana-hiking-wanita.png"], "colors": [{ "name": "Khaki", "hex": "#b3a179" }, { "name": "Black", "hex": "#111111" }, { "name": "Olive", "hex": "#556b2f" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 26, "rating": 4.8, "reviewCount": 82, "soldCount": 246, "isFeatured": false, "isActive": true, "sortOrder": 34 },
      { "slug": "celana-cargo-pro", "name": "Celana Cargo Pro", "brand": "SummitX Outdoor", "category": "celana", "categoryName": "Celana", "price": 5599000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Celana trekking dengan kain stretch cepat kering, lutut berpanel, dan banyak kantong fungsional. Potongan artikulasi memudahkan langkah panjang saat menanjak.", "images": ["/img/celana-cargo-pro.jpg"], "colors": [{ "name": "Khaki", "hex": "#b3a179" }, { "name": "Black", "hex": "#111111" }, { "name": "Olive", "hex": "#556b2f" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 33, "rating": 4.7, "reviewCount": 99, "soldCount": 275, "isFeatured": false, "isActive": true, "sortOrder": 35 },
      { "slug": "celana-pendek-trail", "name": "Celana Pendek Trail", "brand": "SummitX Outdoor", "category": "celana", "categoryName": "Celana", "price": 6589000, "originalPrice": 7780000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Celana trekking dengan kain stretch cepat kering, lutut berpanel, dan banyak kantong fungsional. Potongan artikulasi memudahkan langkah panjang saat menanjak.", "images": ["/img/celana-pendek-trail.jpg"], "colors": [{ "name": "Khaki", "hex": "#b3a179" }, { "name": "Black", "hex": "#111111" }, { "name": "Olive", "hex": "#556b2f" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 40, "rating": 4.6, "reviewCount": 116, "soldCount": 44, "isFeatured": false, "isActive": true, "sortOrder": 36 },
      { "slug": "celana-pendek-sport", "name": "Celana Pendek Sport", "brand": "SummitX Outdoor", "category": "celana", "categoryName": "Celana", "price": 2599000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Celana trekking dengan kain stretch cepat kering, lutut berpanel, dan banyak kantong fungsional. Potongan artikulasi memudahkan langkah panjang saat menanjak.", "images": ["/img/celana-pendek-sport.jpg"], "colors": [{ "name": "Khaki", "hex": "#b3a179" }, { "name": "Black", "hex": "#111111" }, { "name": "Olive", "hex": "#556b2f" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 15, "rating": 4.9, "reviewCount": 133, "soldCount": 73, "isFeatured": false, "isActive": true, "sortOrder": 37 },
      { "slug": "celana-panjang-wanita", "name": "Celana Panjang Wanita", "brand": "SummitX Outdoor", "category": "celana", "categoryName": "Celana", "price": 3000000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Celana trekking dengan kain stretch cepat kering, lutut berpanel, dan banyak kantong fungsional. Potongan artikulasi memudahkan langkah panjang saat menanjak.", "images": ["/img/celana-panjang-wanita.jpg"], "colors": [{ "name": "Khaki", "hex": "#b3a179" }, { "name": "Black", "hex": "#111111" }, { "name": "Olive", "hex": "#556b2f" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 22, "rating": 4.8, "reviewCount": 150, "soldCount": 102, "isFeatured": false, "isActive": true, "sortOrder": 38 },
      { "slug": "celana-panjang-pria", "name": "Celana Panjang Pria", "brand": "SummitX Outdoor", "category": "celana", "categoryName": "Celana", "price": 4599000, "originalPrice": 5430000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Celana trekking dengan kain stretch cepat kering, lutut berpanel, dan banyak kantong fungsional. Potongan artikulasi memudahkan langkah panjang saat menanjak.", "images": ["/img/celana-panjang-pria.jpg"], "colors": [{ "name": "Khaki", "hex": "#b3a179" }, { "name": "Black", "hex": "#111111" }, { "name": "Olive", "hex": "#556b2f" }], "sizes": ["S", "M", "L", "XL", "XXL"], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 29, "rating": 4.7, "reviewCount": 37, "soldCount": 131, "isFeatured": false, "isActive": true, "sortOrder": 39 },
      { "slug": "kursi-camping-lipat", "name": "Kursi Camping Lipat", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 1250000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/kursi-camping-lipat.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 36, "rating": 4.6, "reviewCount": 54, "soldCount": 160, "isFeatured": false, "isActive": true, "sortOrder": 40 },
      { "slug": "lampu-tenda-led", "name": "Lampu Tenda LED", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 349000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/lampu-tenda-led.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 43, "rating": 4.9, "reviewCount": 71, "soldCount": 189, "isFeatured": false, "isActive": true, "sortOrder": 41 },
      { "slug": "matras-camping", "name": "Matras Camping", "brand": "SummitX Outdoor", "category": "tenda", "categoryName": "Tenda & Tidur", "price": 899000, "originalPrice": 1060000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Shelter double layer dengan flysheet tahan air dan frame aluminium ringan. Mudah dipasang oleh satu orang, dilengkapi ventilasi anti-kondensasi dan tas penyimpanan.", "images": ["/img/matras-camping.png"], "colors": [{ "name": "Forest", "hex": "#2f4739" }, { "name": "Sand", "hex": "#cbbba0" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 18, "rating": 4.8, "reviewCount": 88, "soldCount": 218, "isFeatured": false, "isActive": true, "sortOrder": 42 },
      { "slug": "sarung-tangan-outdoor", "name": "Sarung Tangan Outdoor", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 450000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/sarung-tangan-outdoor.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 25, "rating": 4.7, "reviewCount": 105, "soldCount": 247, "isFeatured": false, "isActive": true, "sortOrder": 43 },
      { "slug": "alat-makan-set", "name": "Alat Makan Set", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 259000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/alat-makan-set.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 32, "rating": 4.6, "reviewCount": 122, "soldCount": 276, "isFeatured": false, "isActive": true, "sortOrder": 44 },
      { "slug": "botol-minum-1l", "name": "Botol Minum 1L", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 299000, "originalPrice": 350000, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/botol-minum-1l.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 39, "rating": 4.9, "reviewCount": 139, "soldCount": 45, "isFeatured": false, "isActive": true, "sortOrder": 45 },
      { "slug": "sarung-tangan-anti-slip", "name": "Sarung Tangan Anti-Slip", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 475000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/sarung-tangan-anti-slip.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 14, "rating": 4.8, "reviewCount": 26, "soldCount": 74, "isFeatured": false, "isActive": true, "sortOrder": 46 },
      { "slug": "patch-summitx", "name": "Patch SummitX", "brand": "SummitX Outdoor", "category": "alat", "categoryName": "Alat & Aksesoris", "price": 89000, "originalPrice": null, "shortDescription": "Dirancang dan diuji di jalur pegunungan Indonesia.", "description": "Perlengkapan basecamp yang ringkas dan tahan lama. Dirancang agar mudah dibawa, dirakit, dan dibersihkan setelah dipakai di medan outdoor.", "images": ["/img/patch-summitx.png"], "colors": [{ "name": "Black", "hex": "#111111" }, { "name": "Grey", "hex": "#8c8c8c" }], "sizes": [], "features": ["Material berkualitas tahan lama", "Diuji di medan pegunungan", "Garansi resmi SummitX 1 tahun"], "stock": 21, "rating": 4.7, "reviewCount": 43, "soldCount": 103, "isFeatured": false, "isActive": true, "sortOrder": 47 }
    ],
    reviews: [
      { "productSlug": "trekking-pole", "customerName": "Sari Wulandari", "rating": 5, "comment": "Ringan, kunci cepat, sangat membantu saat turunan." },
      { "productSlug": "tas-summit-60l", "customerName": "Andi Kurniawan", "rating": 4, "comment": "Muat semua gear ekspedisi 3 hari. Frame-nya kokoh." },
      { "productSlug": "tenda-dome-pro", "customerName": "Fajar Nugroho", "rating": 5, "comment": "Dipakai saat hujan deras semalaman, dalam tenda tetap kering. Pemasangan cepat." },
      { "productSlug": "jaket-windproof", "customerName": "Nadia Putri", "rating": 5, "comment": "Tahan angin di puncak, ringan dibawa dan cepat kering." },
      { "productSlug": "tas-carrier", "customerName": "Yoga Maulana", "rating": 4, "comment": "Carrier solid, rain cover-nya membantu saat hujan di Rinjani." },
      { "productSlug": "tas-carrier", "customerName": "Bagas Saputra", "rating": 5, "comment": "Beban 18 kg tetap nyaman di punggung. Jahitan rapi dan banyak kompartemen." },
      { "productSlug": "sepatu-hiking-pro", "customerName": "Dinda Ayu", "rating": 5, "comment": "Ukuran sesuai, bantalan empuk di turunan panjang. Worth it." },
      { "productSlug": "sepatu-hiking-pro", "customerName": "Rizky Pratama", "rating": 5, "comment": "Dipakai naik Semeru 4 hari, grip-nya benar-benar membantu di pasir. Tidak lecet sama sekali." }
    ],
    vouchers: [
      { "code": "TRAIL25", "description": "Diskon 25% untuk perlengkapan trail", "type": "percent", "value": 25, "minPurchase": 2000000, "maxDiscount": 1000000, "isActive": true },
      { "code": "OUTDOOR100", "description": "Potongan Rp 100.000 min. belanja Rp 1.500.000", "type": "fixed", "value": 100000, "minPurchase": 1500000, "maxDiscount": null, "isActive": true },
      { "code": "HEMAT50", "description": "Potongan Rp 50.000 min. belanja Rp 500.000", "type": "fixed", "value": 50000, "minPurchase": 500000, "maxDiscount": null, "isActive": true },
      { "code": "SUMMIT10", "description": "Diskon 10% maksimal Rp 500.000", "type": "percent", "value": 10, "minPurchase": 0, "maxDiscount": 500000, "isActive": true }
    ],
  };

  // Filter kurasi untuk kartu di beranda.
  const discovery = {
    audience: [
      { "slug": "pria", "title": "Pria", "description": "Sepatu, jaket, dan carrier untuk petualangan pria dari kota hingga puncak.", "products": ["jaket-fleece", "celana-hiking-pria", "sepatu-hiking-pro", "tas-carrier", "jaket-summit", "celana-panjang-pria", "sepatu-summit", "rompi-pro-series", "jaket-windproof"] },
      { "slug": "wanita", "title": "Wanita", "description": "Pilihan gear wanita dan uniseks untuk jalur pendakian, camping, atau sehari-hari.", "products": ["sepatu-hiking-wanita", "celana-hiking-wanita", "jaket-windproof", "tas-daypack", "celana-panjang-wanita", "jaket-rain-pro", "tas-sling", "kacamata-polarized", "jaket-fleece"] },
      { "slug": "anak", "title": "Anak", "description": "Perlengkapan untuk menemani petualangan keluarga: tenda, botol minum, dan aksesori untuk basecamp.", "products": ["tas-daypack", "botol-minum-1l", "tenda-camping-2p", "lampu-tenda-led", "tempat-minum", "matras-camping", "alat-makan-set", "kursi-camping-lipat"] }
    ],
    activities: [
      { "slug": "camping-hiking", "title": "Camping & Hiking", "description": "Dari tenda hingga sepatu, siapkan perlengkapan untuk camping dan jalur pendakian.", "products": ["tenda-dome-pro", "sepatu-hiking-pro", "tas-carrier", "sleeping-bag-waterproof", "trekking-pole", "lampu-tenda-led", "alat-makan-set", "matras-camping"] },
      { "slug": "travelling", "title": "Travelling", "description": "Tas ringkas dan barang praktis untuk perjalanan singkat maupun jauh.", "products": ["tas-daypack", "tas-sling", "tas-waistbag", "tas-ekspedisi", "tempat-minum", "kacamata-polarized", "jaket-fleece"] },
      { "slug": "riding", "title": "Riding", "description": "Jaket pelindung cuaca dan aksesori untuk menemani perjalanan berkendara.", "products": ["jaket-windproof", "jaket-rain-pro", "sarung-tangan-anti-slip", "kacamata-polarized", "tas-sling", "tas-waistbag"] },
      { "slug": "daily-wear", "title": "Daily Wear", "description": "Pakaian dan aksesori fungsional yang cocok dipakai sehari-hari.", "products": ["jaket-fleece", "carhartt-wip-jacket", "celana-panjang-pria", "celana-panjang-wanita", "tas-daypack", "topi-outdoor", "kacamata-vintage"] },
      { "slug": "running", "title": "Running", "description": "Pilihan ringan untuk lari dan bergerak di luar ruangan.", "products": ["sepatu-trail", "celana-pendek-sport", "celana-pendek-trail", "tas-waistbag", "topi-outdoor", "tempat-minum"] },
      { "slug": "tactical", "title": "Tactical", "description": "Lapisan dan aksesori kokoh untuk medan yang menuntut fleksibilitas.", "products": ["celana-cargo-pro", "rompi-pro-series", "rompi-outdoor", "tas-gunung-pro", "sarung-tangan-outdoor", "jaket-windproof"] },
      { "slug": "climbing", "title": "Climbing", "description": "Pakaian dan perlengkapan pendukung saat menjelajahi jalur berbatu.", "products": ["jaket-alpine", "celana-hiking-pria", "celana-hiking-wanita", "tas-gunung-pro", "sepatu-summit", "sarung-tangan-outdoor"] },
      { "slug": "cycling", "title": "Cycling", "description": "Pilihan perlengkapan untuk gowes: pelindung angin, kacamata, serta tempat minum.", "products": ["jaket-windproof", "kacamata-polarized", "sarung-tangan-anti-slip", "tas-waistbag", "tempat-minum", "celana-pendek-sport"] },
      { "slug": "yoga", "title": "Yoga", "description": "Matras dan perlengkapan pendukung untuk sesi yoga di ruang terbuka.", "products": ["matras-camping", "celana-pendek-sport", "botol-minum-1l", "tempat-minum", "tas-daypack"] }
    ],
    series: [
      { "slug": "basecamp", "title": "Basecamp Series", "description": "Tenda, furnitur, dan alat makan untuk basecamp yang nyaman.", "products": ["tenda-dome-pro", "tenda-camping-2p", "meja-camping-lipat", "meja-ultralight", "kursi-camping-lipat", "alat-makan-set", "lampu-tenda-led"] },
      { "slug": "alpine", "title": "Alpine Shell", "description": "Lapisan pelindung cuaca untuk jalur yang berubah-ubah.", "products": ["jaket-alpine", "jaket-windproof", "jaket-rain-pro", "jaket-fleece", "jaket-insulated", "jaket-summit"] },
      { "slug": "ekspedisi", "title": "Ekspedisi Series", "description": "Carrier dan gear pendukung untuk ekspedisi jarak jauh.", "products": ["tas-summit-60l", "tas-ekspedisi", "tas-hiking-45l", "tas-carrier", "tas-gunung-pro", "trekking-pole"] },
      { "slug": "summit-2026", "title": "Summit Series 2026", "description": "Perlengkapan unggulan SUMMITX untuk perjalanan ke puncak.", "products": ["sepatu-hiking-pro", "sepatu-summit", "tas-summit-60l", "jaket-summit", "jaket-alpine", "trekking-pole", "sleeping-bag-waterproof"] }
    ],
    gear: { "title": "48 Gear Pilihan", "description": "Perlengkapan outdoor pilihan SUMMITX dengan penawaran terbaik, dari sepatu hiking hingga peralatan basecamp.", "products": ["jaket-windproof", "tas-daypack", "sepatu-summit", "topi-outdoor", "jaket-fleece", "tas-carrier", "sepatu-trail", "tas-summit-60l", "tenda-dome-pro", "trekking-pole", "botol-minum-1l"], "includeAll": true },
  };

  // Interaksi dan navigasi halaman.
  const prefersLessMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const main = $('#main-content');
  const home = $('#home-view');
  const page = $('#page-view');
  const storeTitle = 'SUMMITX Outdoor';
  const cartStorage = 'summitx_cart_v1';
  const cartDialog = $('#cart-drawer');
  const menuDialog = $('#menu-drawer');
  const currency = new Intl.NumberFormat('id-ID');
  const money = number => 'Rp ' + currency.format(Number(number) || 0);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const safePath = value => {
    const local = String(value || '').replace(/^\//, '');
    return /^img\/[\w./-]+\.(webp|png|jpe?g)$/i.test(local) && !local.includes('..') ? local : 'img/logo.png';
  };
  const img = (path, alt = '', imageClass = '', eager = false, extra = '') => `<img src="${esc(safePath(path))}" alt="${esc(alt)}"${imageClass ? ` class="${esc(imageClass)}"` : ''} ${eager ? 'loading="eager"' : 'loading="lazy"'} ${extra}>`;
  const routes = value => typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value : '/';
  const href = path => '#' + routes(path);
  const attr = path => 'href="' + esc(href(path)) + '"';
  const link = (path, label, className = '') => `<a ${attr(path)}${className ? ` class="${className}"` : ''}>${label}</a>`;
  const current = { url: null, updateCheckout: null };
  const volatile = new Map();
  const products = data.products;

  const geometry = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bag: '<path d="M6 6h12l3 4v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10zM3 10h18"/><path d="M16 13a4 4 0 0 1-8 0"/>',
    x: '<path d="m18 6-12 12M6 6l12 12"/>',
    arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
    'arrow-left': '<path d="M19 12H5m7-7-7 7 7 7"/>',
    'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    sort: '<path d="m3 8 4-4 4 4M7 4v16m14-4-4 4-4-4m4 4V4"/>',
    minus: '<path d="M5 12h14"/>',
    plus: '<path d="M5 12h14m-7-7v14"/>',
    trash: '<path d="M3 6h18m-2 0-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6m4 0V3h6v3m-5 4v7m4-7v7"/>',
    truck: '<path d="M1 5h14v12H1zm14 5h4l3 3v4h-7"/><circle cx="5.5" cy="18" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/>',
    shield: '<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    return: '<path d="M3 12a9 9 0 1 1 2.7 6.4M3 12V6m0 6h6"/>',
    headphones: '<path d="M3 14v-3a9 9 0 0 1 18 0v3M3 13h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm18 0h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 18 18 0 0 1-7.9-2.8 18 18 0 0 1-5.8-5.8A18 18 0 0 1 3.3 5.4 2 2 0 0 1 5.3 3h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.5 2.1L9 11a14 14 0 0 0 5 5l1.4-1.3a2 2 0 0 1 2.1-.5l2.8.5a2 2 0 0 1 1.7 2.2Z"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    send: '<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    package: '<path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12m9-5-9 5-9-5m4.5-2.5 9 5"/>',
    tag: '<path d="M3 3h8l10 10a2 2 0 0 1 0 2.8l-5.2 5.2a2 2 0 0 1-2.8 0L3 11z"/><circle cx="7.5" cy="7.5" r=".65"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    upload: '<path d="M5 17v3h14v-3M12 3v13m-4-9 4-4 4 4"/>',
    star: '<path d="m12 2 3 6.2 6.8 1-4.9 4.7 1.2 6.8-6.1-3.2-6.1 3.2 1.2-6.8-4.9-4.7 6.8-1Z"/>',
    ruler: '<path d="m3 15 12-12 6 6L9 21zM12 6l2 2m-5 1 2 2m-5 1 2 2"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20m-16 5h3"/>',
  };
  const svg = (name, css = '') => `<svg class="icon${css ? ' ' + css : ''}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${geometry[name] || ''}</svg>`;
  const icon = (name, cls = '') => `<span data-icon="${name}"${cls ? ` class="${cls}"` : ''}>${svg(name)}</span>`;
  function decorate(root) {
    $$('[data-icon]', root).forEach(el => { if (!el.firstElementChild) el.innerHTML = svg(el.dataset.icon); });
  }
  function inject(node, markup) {
    if (!node) return;
    node.innerHTML = markup;
    decorate(node);
  }
  function set(markup, title) {
    inject(page, markup);
    document.title = title ? `${title} — ${storeTitle}` : `${storeTitle} — Perlengkapan Ekspedisi Premium`;
  }
  const notify = message => {
    const node = $('#notifications');
    node.textContent = '';
    requestAnimationFrame(() => { node.textContent = message; });
  };

  function read(key, fallback, session = false) {
    try {
      const value = (session ? sessionStorage : localStorage).getItem(key);
      if (value !== null) return JSON.parse(value);
    } catch { /* Mode privat dapat mematikan penyimpanan. */ }
    return volatile.has(key) ? volatile.get(key) : fallback;
  }
  function save(key, value, session = false) {
    volatile.set(key, value);
    try { (session ? sessionStorage : localStorage).setItem(key, JSON.stringify(value)); }
    catch { /* Sesi masih berfungsi dari memori. */ }
  }

  const rawCart = read(cartStorage, []);
  const cap = (qty, max = 99) => Math.max(1, Math.min(max, Math.trunc(Number(qty)) || 1));
  let items = Array.isArray(rawCart) ? rawCart.filter(i => i && typeof i.slug === 'string' && typeof i.name === 'string' && Number.isFinite(Number(i.price))).map(i => ({ ...i, price: Number(i.price), qty: cap(i.qty), color: String(i.color || ''), size: String(i.size || '') })) : [];
  const cart = {
    key: i => `${i.slug}::${i.color || ''}::${i.size || ''}`,
    items: () => items,
    count: () => items.reduce((sum, i) => sum + i.qty, 0),
    subtotal: () => items.reduce((sum, i) => sum + i.qty * i.price, 0),
    clear: () => { items = []; refreshCart(false); },
  };
  const checkout = createCommerce({
    data, $, $$, set, inject, esc, attr, icon, img, money, go, read, save, cart, notify,
    onCartChange: callback => { current.updateCheckout = callback; },
  });

  function addCart(product, opts = {}) {
    if (!product || product.stock <= 0) return;
    const newItem = {
      slug: product.slug, name: product.name, price: product.price, original_price: product.originalPrice || null,
      image: opts.image || product.images?.[0], color: opts.color ?? colorOptions(product)[0]?.name ?? '', size: opts.size ?? product.sizes?.[0] ?? '', qty: cap(opts.qty),
    };
    newItem.size = String(newItem.size);
    const old = items.find(i => cart.key(i) === cart.key(newItem));
    if (old) old.qty = cap(old.qty + newItem.qty);
    else items.push(newItem);
    refreshCart();
    notify(`${product.name} ditambahkan ke keranjang.`);
    if (opts.buy) go('/checkout');
    else openDialog(cartDialog);
  }
  function refreshCart(redraw = true) {
    save(cartStorage, items);
    $('#cart-count').textContent = cart.count();
    if (cartDialog.open) checkout.renderCartDrawer();
    if (redraw && current.url?.pathname === '/keranjang') checkout.renderCart();
    if (redraw && current.url?.pathname === '/checkout') {
      if (!items.length || !$('#checkout-form')) checkout.renderCheckout();
      else current.updateCheckout?.();
    }
  }
  function closeDialogs() { for (const dialog of [cartDialog, menuDialog]) if (dialog.open) dialog.close(); }
  function openDialog(dialog) {
    if (dialog.open) return;
    closeDialogs();
    if (dialog === cartDialog) checkout.renderCartDrawer();
    dialog.showModal();
    document.body.classList.add('modal-open');
    const toggle = $(dialog === cartDialog ? '[data-open=cart]' : '[data-open=menu]');
    toggle.setAttribute('aria-expanded', 'true');
  }
  [cartDialog, menuDialog].forEach(dialog => {
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => {
      if (!cartDialog.open && !menuDialog.open) document.body.classList.remove('modal-open');
      $(dialog === cartDialog ? '[data-open=cart]' : '[data-open=menu]').setAttribute('aria-expanded', 'false');
    });
  });

  // Gunakan bagian setelah # sebagai rute agar berjalan dari file lokal.
  function getUrl() {
    const fragment = location.hash.slice(1);
    const route = fragment.startsWith('/') ? routes(fragment) : '/' + (fragment ? '#' + fragment : '');
    const [screen, anchor = ''] = route.split('#', 2);
    const index = screen.indexOf('?');
    const pathname = (index < 0 ? screen : screen.slice(0, index)).replace(/\/$/, '') || '/';
    const search = index < 0 ? '' : screen.slice(index + 1);
    return { pathname, search, anchor, searchParams: new URLSearchParams(search) };
  }
  function decode(value) { try { return decodeURIComponent(value); } catch { return value; } }
  function scrollToRoute(url, focus) {
    requestAnimationFrame(() => {
      if (current.url !== url) return;
      if (url.anchor) document.getElementById(decode(url.anchor))?.scrollIntoView({ block: 'start' });
      else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        if (focus) main.focus({ preventScroll: true });
      }
    });
  }
  function go(path) {
    const target = href(path);
    closeDialogs();
    if (location.hash === target) renderRoute(true);
    else location.hash = target;
  }
  function renderRoute(focus = false) {
    const url = getUrl();
    const last = current.url;
    current.url = url;
    if (last && last.pathname === url.pathname && last.search === url.search) {
      if (focus || last.anchor !== url.anchor) scrollToRoute(url, focus);
      return;
    }
    closeDialogs();
    current.updateCheckout = null;
    const path = url.pathname;
    home.hidden = path !== '/';
    page.hidden = !home.hidden;
    if (!home.hidden) {
      page.replaceChildren();
      document.title = storeTitle + ' — Perlengkapan Ekspedisi Premium';
    } else if (path === '/produk') renderCatalog(url);
    else if (path === '/keranjang') checkout.renderCart();
    else if (path === '/checkout') checkout.renderCheckout();
    else if (path === '/lacak') checkout.renderTracking();
    else if (path === '/bantuan') renderHelp();
    else if (/^\/produk\/[a-z\d-]+$/.test(path)) renderDetail(decode(path.slice(8)));
    else if (/^\/pesanan\/[a-z\d-]+$/i.test(path)) checkout.renderOrder(decode(path.slice(9)));
    else notFound();
    scrollToRoute(url, focus);
  }

  const percent = p => p.originalPrice > p.price ? Math.round((p.originalPrice - p.price) / p.originalPrice * 100) : 0;
  const labelFor = p => data.CATEGORY_MAP[p.category] || p.categoryName || p.category;
  function colorOptions(product) {
    return (product.colors || []).map(x => typeof x === 'string' ? { name: x, hex: '#333333' } : x);
  }
  function productCard(product) {
    const route = `/produk/${encodeURIComponent(product.slug)}`;
    const alt = esc(product.name);
    const discount = percent(product);
    return `<article class="product-card"><div class="product-imagebox"><a class="product-link" ${attr(route)} aria-label="Lihat ${alt}"><div class="product-art">${img(product.images?.[0], product.name)}</div>${discount ? `<span class="sale-badge">-${discount}%</span>` : ''}</a>${product.stock > 0 ? `<button type="button" class="icon-button quick-add" data-add="${esc(product.slug)}" aria-label="Tambah ${alt} ke keranjang">${icon('plus')}</button>` : ''}</div><a class="product-link product-copy" ${attr(route)}><p class="micro">${esc(labelFor(product))}</p><h3>${alt}</h3><p class="product-price"><span>${money(product.price)}</span>${discount ? `<del>${money(product.originalPrice)}</del>` : ''}</p></a></article>`;
  }

  function wireHome() {
    const hero = $('.hero', home);
    const slides = $$('.hero-frame', hero);
    const dots = $$('[data-hero-dot]', hero);
    let selected = 0;
    let timer;

    function showSlide(index) {
      selected = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle('is-active', i === selected);
        slide.setAttribute('aria-hidden', String(i !== selected));
      });
      dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === selected)));
      $('#hero-title').textContent = slides[selected].dataset.caption;
      $('#hero-sub').textContent = slides[selected].dataset.sub;
      $('#hero-count').textContent = String(selected + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
    }
    function startSlider() {
      clearInterval(timer);
      if (!prefersLessMotion.matches) timer = setInterval(() => {
        if (!home.hidden && !document.hidden && !hero.contains(document.activeElement)) showSlide(selected + 1);
      }, 5500);
    }
    $$('[data-hero]', hero).forEach(button => button.addEventListener('click', () => {
      showSlide(selected + Number(button.dataset.hero));
      startSlider();
    }));
    dots.forEach(button => button.addEventListener('click', () => {
      showSlide(Number(button.dataset.heroDot));
      startSlider();
    }));
    prefersLessMotion.addEventListener('change', startSlider);
    startSlider();
    wireRails();
    wireContact();
  }

  function wireRails() {
    $$('.rail', home).forEach(track => {
      const buttons = $$(`[data-rail="${track.id}"]`);
      function update() {
        const max = track.scrollWidth - track.clientWidth;
        buttons.forEach(button => { button.disabled = Number(button.dataset.direction) < 0 ? track.scrollLeft <= 2 : track.scrollLeft >= max - 2; });
      }
      function scroll(direction) {
        const child = track.firstElementChild;
        if (!child) return;
        const span = (child.nextElementSibling ? child.nextElementSibling.offsetLeft - child.offsetLeft : child.offsetWidth) || child.offsetWidth;
        const distance = track.classList.contains('gear-rail') ? span * Math.max(1, Math.floor(track.clientWidth / span) - 1) : span;
        track.scrollBy({ left: direction * distance, behavior: prefersLessMotion.matches ? 'instant' : 'smooth' });
      }
      buttons.forEach(button => button.addEventListener('click', () => scroll(Number(button.dataset.direction))));
      track.addEventListener('scroll', update, { passive: true });
      track.addEventListener('keydown', event => {
        if (event.target === track && ['ArrowLeft', 'ArrowRight'].includes(event.key)) { event.preventDefault(); scroll(event.key === 'ArrowRight' ? 1 : -1); }
      });
      const resize = new ResizeObserver(update);
      resize.observe(track);
      update();
    });
  }

  function wireContact() {
    const form = $('#contact-form');
    const error = $('#contact-error');
    const sent = $('#contact-sent');
    const again = $('#contact-again');
    $('button[type=submit]', form).disabled = false;
    form.addEventListener('submit', event => {
      event.preventDefault();
      const draft = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
      error.hidden = true;
      if (!draft.name || !draft.email || !draft.message) {
        error.textContent = 'Nama, email, dan pesan wajib diisi.';
        error.hidden = false;
        return;
      }
      save('summitx_demo_contact_draft', draft, true);
      form.reset();
      form.hidden = true;
      sent.hidden = false;
      again.focus();
    });
    again.addEventListener('click', () => {
      sent.hidden = true;
      form.hidden = false;
      form.elements.name.focus();
    });
  }

  function collectionFrom(params) {
    if (params.get('koleksi') === 'gear-pilihan') return discovery.gear;
    return discovery.audience.find(s => s.slug === params.get('untuk')) || discovery.activities.find(s => s.slug === params.get('aktivitas')) || discovery.series.find(s => !s.warranty && s.slug === params.get('seri'));
  }
  function renderCatalog(url) {
    const params = url.searchParams;
    const group = collectionFrom(params);
    const category = data.CATEGORIES.find(item => item.slug === params.get('kategori'));
    const query = (params.get('q') || '').trim().slice(0, 100);
    const sort = data.SORT_OPTIONS.some(o => o.value === params.get('sort')) ? params.get('sort') : '-created_date';
    const title = group?.title || category?.name || 'Semua Perlengkapan';
    const desc = group?.description || (category ? `${category.tagline}. Dipilih untuk medan pendakian dan camping.` : 'Sepatu, carrier, tenda, jaket, dan alat camping yang siap dipakai di jalur.');
    const pathWith = (key, value) => {
      const next = new URLSearchParams(params);
      if (value) next.set(key, value); else next.delete(key);
      return `/produk${next.size ? '?' + next : ''}`;
    };
    const chip = (name, slug) => `<a ${attr(pathWith('kategori', slug))} class="chip${(category?.slug || '') === slug ? ' active' : ''}"${(category?.slug || '') === slug ? ' aria-current="true"' : ''}>${esc(name)}</a>`;
    set(`<div class="wrap page"><header class="page-title catalog-title"><p class="micro">Koleksi lengkap</p><div class="title-row"><h1>${esc(title.toUpperCase())}</h1><p class="meta-count" id="product-count" aria-live="polite"></p></div><p class="page-desc">${esc(desc)}</p></header><div class="filters"><nav class="chips" aria-label="Kategori produk">${chip('Semua', '')}${data.CATEGORIES.map(c => chip(c.name, c.slug)).join('')}</nav><div class="filter-fields"><form id="catalog-search" class="catalog-search" role="search"><button type="submit" aria-label="Cari produk">${icon('search')}</button><input type="search" name="q" placeholder="Cari produk..." aria-label="Cari produk" maxlength="100" value="${esc(query)}">${query ? link(pathWith('q', ''), `<span class="sr-only">Hapus pencarian</span>${icon('x')}`, 'clear-search') : ''}</form><label class="sort-select">${icon('sort')}<span class="sr-only">Urutan produk</span><select id="catalog-sort">${data.SORT_OPTIONS.map(o => `<option value="${o.value}"${sort === o.value ? ' selected' : ''}>${o.label}</option>`).join('')}</select></label></div></div>${group ? `<p class="collection-pill"><span>Koleksi: <strong>${esc(group.title)}</strong></span>${link('/produk', 'Lihat semua koleksi')}</p>` : ''}${query ? `<p class="filter-result">Hasil pencarian untuk <strong>“${esc(query)}”</strong></p>` : ''}<div id="catalog-results"></div></div>`, title);
    function update() {
      const curated = new Map((group?.products || []).map((key, i) => [key, i]));
      const queryText = query.toLocaleLowerCase('id');
      const list = products.filter(p => p.isActive !== false && (!category || p.category === category.slug) && (!group || group.includeAll || curated.has(p.slug)) && (!query || [p.name, p.categoryName, p.brand, p.shortDescription].some(t => String(t || '').toLocaleLowerCase('id').includes(queryText))));
      list.sort((a, b) => {
        if (sort === 'price') return a.price - b.price || a.sortOrder - b.sortOrder;
        if (sort === '-price') return b.price - a.price || a.sortOrder - b.sortOrder;
        if (sort === '-sold_count') return b.soldCount - a.soldCount || a.sortOrder - b.sortOrder;
        const byCollection = (curated.get(a.slug) ?? 9999) - (curated.get(b.slug) ?? 9999);
        return byCollection || a.sortOrder - b.sortOrder;
      });
      $('#product-count').textContent = `${list.length} produk`;
      inject($('#catalog-results'), list.length ? `<div class="product-grid">${list.map(p => productCard(p)).join('')}</div>` : `<div class="empty-panel is-catalog"><h2>PRODUK TIDAK DITEMUKAN</h2><p>Coba kata kunci lain atau pilih kategori yang berbeda.</p>${link('/produk', 'Reset filter', 'btn')}</div>`);
    }
    update();
    $('#catalog-search').addEventListener('submit', event => { event.preventDefault(); go(pathWith('q', event.currentTarget.elements.q.value.trim())); });
    $('#catalog-sort').addEventListener('change', event => go(pathWith('sort', event.target.value)));
  }

  const stars = rating => `<span class="stars" role="img" aria-label="${Number(rating) || 0} dari 5 bintang">${Array.from({ length: 5 }, (_, i) => svg('star', i < Math.round(rating) ? 'star-on' : '')).join('')}</span>`;
  const localReviews = slug => [...read('summitx_demo_reviews_' + slug, []), ...data.reviews.filter(r => r.productSlug === slug)];
  function nearby(p) { return products.filter(item => item.isActive !== false && item.category === p.category && item.slug !== p.slug).sort((a, b) => b.soldCount - a.soldCount).slice(0, 4); }
  function renderDetail(slug) {
    const product = products.find(p => p.slug === slug && p.isActive !== false);
    if (!product) { notFound(true); return; }
    paintDetail(product, nearby(product), localReviews(slug));
  }

  function paintDetail(p, related, reviewList) {
    let active = 0, qty = 1, rating = 5;
    let reviews = [...(reviewList || [])];
    const images = p.images?.length ? p.images : ['img/logo.png'];
    const colors = colorOptions(p);
    const sizes = (p.sizes || []).map(String);
    let color = colors[0]?.name || '', size = sizes[0] || '';
    const max = Math.max(1, Math.min(20, Number(p.stock) || 1));
    const off = Number(p.stock) <= 0;
    const sale = percent(p);
    const cross = icon('right');
    const optionButtons = (list, kind) => list.map((v, i) => {
      const hex = typeof v === 'object' && /^#[a-f\d]{3}([a-f\d]{3})?$/i.test(v.hex) ? v.hex : '#333333';
      return `<button class="option-button" type="button" data-option="${kind}" data-index="${i}" aria-pressed="${i === 0}">${kind === 'color' ? `<span class="swatch" style="background:${hex}"></span>` : ''}${esc(kind === 'color' ? v.name : v)}</button>`;
    }).join('');
    set(`<div class="wrap detail-page"><nav class="breadcrumb" aria-label="Jejak navigasi">${link('/', 'Beranda')}${cross}${link('/produk', 'Koleksi')}${cross}${link(`/produk?kategori=${encodeURIComponent(p.category)}`, esc(labelFor(p)))}</nav><div class="detail-grid"><div><div class="main-product-image">${img(images[0], p.name, '', true, 'id="detail-image"')}</div>${images.length > 1 ? `<div class="thumbs">${images.map((src, i) => `<button type="button" class="thumb" data-photo="${i}" aria-label="Foto ${i + 1}" aria-pressed="${i === 0}">${img(src, '')}</button>`).join('')}</div>` : ''}</div>
      <div class="detail-copy"><p class="micro">${esc(p.brand || storeTitle)}</p><h1>${esc(p.name.toUpperCase())}</h1><div class="rating-line">${stars(p.rating || 4.8)}<span class="mono">${(p.rating || 4.8).toFixed(1)}</span><i></i><span id="detail-review-count">${Number(p.reviewCount) || 0} ulasan</span><i></i><span>${Number(p.soldCount) || 0} terjual</span></div>
      <div class="detail-price"><strong>${money(p.price)}</strong>${sale ? `<del>${money(p.originalPrice)}</del><span>Hemat ${sale}%</span>` : ''}</div><p class="detail-intro">${esc(p.shortDescription || 'Perlengkapan outdoor yang diuji di jalur pendakian.')}</p>
      ${colors.length ? `<div class="option-block"><p class="micro">Warna</p><div class="option-row" role="group" aria-label="Warna">${optionButtons(colors, 'color')}</div></div>` : ''}${sizes.length ? `<div class="option-block"><div class="option-head"><p class="micro">${p.category === 'sepatu' ? 'Ukuran (EUR)' : 'Ukuran'}</p>${link('/bantuan#ukuran', 'Panduan ukuran')}</div><div class="option-row" role="group" aria-label="Ukuran">${optionButtons(sizes, 'size')}</div></div>` : ''}
      <div class="detail-qty"><div class="qty-group qty-lg"><button id="product-minus" type="button" aria-label="Kurangi jumlah" disabled>${icon('minus')}</button><output id="product-qty">1</output><button id="product-plus" type="button" aria-label="Tambah jumlah" ${max < 2 || off ? 'disabled' : ''}>${icon('plus')}</button></div><p>${off ? 'Stok habis' : `Stok tersedia (${Number(p.stock)})`}</p></div>
      <div class="detail-buttons"><button type="button" id="detail-add" class="btn" ${off ? 'disabled' : ''}>${icon('bag')} Tambah ke Keranjang</button><button type="button" id="detail-buy" class="btn signal" ${off ? 'disabled' : ''}>Beli Sekarang</button></div>
      <div class="detail-promises"><div>${icon('shield')}<p>100% Original</p></div><div>${icon('truck')}<p>Gratis ongkir</p></div><div>${icon('return')}<p>Retur 15 hari</p></div></div><div class="detail-delivery"><p><span>Pengiriman</span> · Dikirim dari Malang, Jawa Timur. Estimasi 2–5 hari kerja.</p><p><span>Jaminan</span> · 15 hari pengembalian, proteksi kerusakan pengiriman.</p></div></div></div>
      ${p.description ? `<section class="detail-section detail-description"><div><p class="micro">Deskripsi</p><h2>DETAIL PRODUK</h2></div><div><p class="detail-text">${esc(p.description)}</p><ul class="detail-features">${(p.features || []).map(text => `<li>${esc(text)}</li>`).join('')}</ul></div></section>` : ''}
      <section class="detail-section"><div class="section-head"><div><p class="micro">Ulasan pembeli</p><h2>KATA MEREKA</h2></div><p class="meta-count" id="visible-review-count"></p></div><div class="reviews-grid"><div class="reviews-list" id="reviews-list"></div><form id="review-form" class="review-form"><p class="micro">Tulis ulasan</p><div class="rating-select" id="rating-select" role="group" aria-label="Rating produk"></div><input class="form-input flat" name="name" aria-label="Nama kamu" placeholder="Nama kamu" maxlength="120" required><textarea class="form-input flat" name="comment" aria-label="Komentar" placeholder="Bagaimana performa produk ini di jalur?" rows="4" maxlength="1600" required></textarea><p class="form-ok" id="review-status" hidden role="status"></p><button class="btn full" type="submit">Kirim Ulasan</button></form></div></section>
      ${related?.length ? `<section class="detail-section"><div class="section-head"><div><p class="micro">Lengkapi perlengkapanmu</p><h2>PRODUK TERKAIT</h2></div></div><div class="product-grid related-grid">${related.map(x => productCard(x)).join('')}</div></section>` : ''}</div>`, p.name);

    $$('[data-photo]', main).forEach(button => button.addEventListener('click', () => {
      active = Number(button.dataset.photo);
      $('#detail-image').src = safePath(images[active]);
      $$('[data-photo]', main).forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    }));
    $$('[data-option]', main).forEach(button => button.addEventListener('click', () => {
      const i = Number(button.dataset.index), kind = button.dataset.option;
      if (kind === 'color') color = colors[i].name; else size = sizes[i];
      $$(`[data-option="${kind}"]`, main).forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    }));
    const less = $('#product-minus'), more = $('#product-plus');
    function setQty(amount) { qty = cap(amount, max); $('#product-qty').textContent = qty; less.disabled = qty <= 1; more.disabled = qty >= max; }
    less.addEventListener('click', () => setQty(qty - 1));
    more.addEventListener('click', () => setQty(qty + 1));
    $('#detail-add').addEventListener('click', () => addCart(p, { qty, color, size, image: images[active] }));
    $('#detail-buy').addEventListener('click', () => addCart(p, { qty, color, size, image: images[active], buy: true }));

    function paintReviews() {
      $('#visible-review-count').textContent = `${reviews.length} ulasan`;
      inject($('#reviews-list'), reviews.length ? reviews.map(item => `<article class="review-entry"><div><strong>${esc(item.customerName)}</strong>${stars(item.rating)}</div><p>${esc(item.comment)}</p></article>`).join('') : '<p class="page-desc">Belum ada ulasan. Jadi yang pertama membagikan pengalamanmu.</p>');
    }
    const rate = $('#rating-select');
    inject(rate, Array.from({ length: 5 }, (_, i) => `<button type="button" data-star="${i + 1}" aria-label="Beri ${i + 1} bintang" aria-pressed="${i === 4}">${svg('star', 'star-on')}</button>`).join(''));
    function paintRating() { $$('[data-star]', rate).forEach(button => { const r = Number(button.dataset.star); button.setAttribute('aria-pressed', String(r === rating)); $('.icon', button).classList.toggle('star-on', r <= rating); }); }
    rate.addEventListener('click', event => { const b = event.target.closest('[data-star]'); if (b) { rating = Number(b.dataset.star); paintRating(); } });
    paintReviews();
    const form = $('#review-form');
    const status = $('#review-status');
    form.addEventListener('submit', event => {
      event.preventDefault();
      const fields = new FormData(form);
      const customerName = String(fields.get('name')).trim();
      const comment = String(fields.get('comment')).trim();
      if (!customerName || !comment) return;
      const review = { customerName, comment, rating };
      const stored = read('summitx_demo_reviews_' + p.slug, []);
      save('summitx_demo_reviews_' + p.slug, [review, ...stored.slice(0, 19)]);
      reviews = [review, ...reviews];
      $('#detail-review-count').textContent = ((Number(p.reviewCount) || 0) + reviews.length - reviewList.length) + ' ulasan';
      form.reset();
      rating = 5;
      paintRating();
      paintReviews();
      status.textContent = 'Ulasan demo tersimpan di perangkat ini.';
      status.hidden = false;
    });
  }

  function renderHelp() {
    const faqIcons = { pengiriman: 'truck', retur: 'return', ukuran: 'ruler', pembayaran: 'card' };
    set(`<div class="wrap narrow help-page"><header class="page-title catalog-title"><p class="micro">Pusat bantuan</p><h1>PENGIRIMAN &amp; RETUR</h1><p class="page-desc">Semua yang perlu kamu tahu soal pengiriman, retur, ukuran, dan pembayaran di SummitX Outdoor.</p></header><nav class="chips faq-jumps" aria-label="Bagian pusat bantuan">${data.FAQ_SECTIONS.map(s => link(`/bantuan#${s.id}`, esc(s.title), 'chip')).join('')}</nav><div class="faq-stack">${data.FAQ_SECTIONS.map((s, i) => `<section class="faq-section" id="${s.id}"><h2>${icon(faqIcons[s.id])}${esc(s.title.toUpperCase())}</h2><div class="faq-list">${s.items.map((qa, j) => `<details name="faq"${i === 0 && j === 0 ? ' open' : ''}><summary>${esc(qa.q)}${icon('down')}</summary><p>${esc(qa.a)}</p></details>`).join('')}</div></section>`).join('')}</div><div class="help-contact"><div><p class="micro">Masih ada pertanyaan?</p><h2>HUBUNGI TIM KAMI</h2><p class="field-note">support@summitx.com · +62 812 3456 7890 · Senin–Sabtu 09.00–18.00 WIB</p></div><div class="actions">${link('/lacak', `Lacak Pesanan ${icon('arrow')}`, 'btn')}${link('/#kontak', 'Kontak', 'btn outline')}</div></div></div>`, 'Pengiriman & Retur');
  }

  function notFound(product = false) {
    const title = product ? 'Produk tidak ditemukan' : 'Halaman tidak ditemukan';
    set(`<div class="centre-empty">${product ? '' : '<p class="micro">404</p>'}<h1>${title.toUpperCase()}</h1><p>${product ? 'Produk sudah dihapus atau tautannya berubah.' : 'Halaman ini tidak tersedia. Kembali ke beranda untuk menjelajahi koleksi SummitX Outdoor.'}</p>${link(product ? '/produk' : '/', product ? 'Lihat koleksi lain' : 'Kembali ke Beranda', 'btn')}</div>`, title);
  }

  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const el = event.target;
    if (el.closest('.skip-link')) { event.preventDefault(); main.focus(); return; }
    const anchor = el.closest('a[href^="#/"]');
    if (anchor && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button === 0) {
      event.preventDefault();
      go(anchor.getAttribute('href').slice(1));
      return;
    }
    const button = el.closest('button');
    if (!button || button.disabled) return;
    if (button.hasAttribute('data-close')) { button.closest('dialog')?.close(); return; }
    if (button.dataset.open) { openDialog(button.dataset.open === 'cart' ? cartDialog : menuDialog); return; }
    if (button.dataset.add) { addCart(products.find(p => p.slug === button.dataset.add)); return; }
    if (button.dataset.cartKey) {
      const item = items.find(i => cart.key(i) === button.dataset.cartKey);
      if (!item) return;
      if (button.hasAttribute('data-cart-remove')) { items = items.filter(i => i !== item); notify(`${item.name} dihapus dari keranjang.`); }
      else if (button.dataset.cartChange) { item.qty = cap(item.qty + Number(button.dataset.cartChange)); notify(`${item.qty} ${item.name} di keranjang.`); }
      const scroll = $('.cart-drawer-scroll')?.scrollTop || 0;
      refreshCart();
      if (cartDialog.open) {
        if ($('.cart-drawer-scroll')) $('.cart-drawer-scroll').scrollTop = scroll;
        const next = $$('[data-cart-key]', cartDialog).find(b => b.dataset.cartKey === button.dataset.cartKey && b.dataset.cartChange === button.dataset.cartChange && !b.disabled);
        (next || $('[data-close]', cartDialog))?.focus({ preventScroll: true });
      }
    }
  });

  $$('[data-site-search]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const query = form.elements.q.value.trim();
    go(query ? `/produk?q=${encodeURIComponent(query)}` : '/produk');
  }));
  window.addEventListener('hashchange', () => renderRoute(true));
  matchMedia('(min-width: 1024px)').addEventListener('change', ({ matches }) => { if (matches && menuDialog.open) menuDialog.close(); });
  decorate(document);
  wireHome();
  refreshCart(false);
  renderRoute();

  // Keranjang, checkout, dan pelacakan demo. Seluruh operasi terjadi di browser.
  function createCommerce(ui) {
    const { data, $, $$, set, inject, esc, attr, icon, img, money, go, read, save, cart, notify } = ui;
    const shipping = data.SHIPPING_OPTIONS;
    const payments = data.PAYMENT_METHODS;
    const stepIcons = ['clock', 'check-circle', 'package', 'truck', 'check-circle'];
    const clean = value => String(value ?? '').trim();
    const orderEmail = value => clean(value).toLowerCase();
    const orderKey = value => clean(value).toUpperCase();
    const format = /^SMX-\d{6}-\d{4,10}$/;
    const offlineOrderKey = number => `summitx_demo_order_${orderKey(number)}`;
    const accessKey = number => `summitx_order_access_${orderKey(number)}`;
    const storeAccess = (number, email) => save(accessKey(number), orderEmail(email), true);
    const hideMessage = node => { node.hidden = true; node.textContent = ''; };
    const showMessage = (node, message) => { node.textContent = message; node.hidden = false; };
    const navigateLink = (path, label, cls = '') => `<a ${attr(path)} class="${esc(cls)}">${label}</a>`;
    const imgBox = (item, cls = 'cart-photo', link = false) => {
      const content = img(item.image, item.name);
      return link ? navigateLink(`/produk/${encodeURIComponent(item.slug)}`, content, cls) : `<div class="${cls}">${content}</div>`;
    };
    const variant = (item, qty = false) => [item.color, item.size, qty ? `${item.qty}×` : ''].filter(Boolean).join(' · ');
    const rowMoney = (label, amount, rowClass = '', amountClass = '') => `<div class="${rowClass}"><span>${esc(label)}</span><span class="mono ${amountClass}">${esc(amount)}</span></div>`;
    const orderButton = (label, cls = 'btn signal full') => navigateLink('/checkout', `${label} ${icon('arrow')}`, cls);

    function cartQty(item) {
      const key = esc(cart.key(item));
      return `<div class="qty-group" aria-label="Jumlah ${esc(item.name)}"><button type="button" data-cart-key="${key}" data-cart-change="-1" aria-label="Kurangi jumlah" ${item.qty <= 1 ? 'disabled' : ''}>${icon('minus')}</button><output>${item.qty}</output><button type="button" data-cart-key="${key}" data-cart-change="1" aria-label="Tambah jumlah" ${item.qty >= 99 ? 'disabled' : ''}>${icon('plus')}</button></div>`;
    }

    const remove = item => `<button class="remove" type="button" data-cart-key="${esc(cart.key(item))}" data-cart-remove aria-label="Hapus ${esc(item.name)}">${icon('trash')}</button>`;
    const itemName = item => navigateLink(`/produk/${encodeURIComponent(item.slug)}`, esc(item.name), 'item-name');

    function renderCartDrawer() {
      $('#cart-drawer-title').textContent = `${cart.count()} ITEM`;
      inject($('#cart-drawer-body'), !cart.items().length
        ? `<div class="drawer-empty">${icon('bag', 'empty-icon')}<h3>KERANJANG KOSONG</h3><p>Belum ada perlengkapan di keranjangmu. Mulai dari sepatu atau carrier.</p>${navigateLink('/produk', 'Mulai Belanja', 'btn')}</div>`
        : `<div class="cart-drawer-scroll">${cart.items().map(item => `<div class="drawer-row">${imgBox(item, 'cart-photo', true)}<div class="drawer-item">${itemName(item)}${variant(item) ? `<p class="item-variant">${esc(variant(item))}</p>` : ''}<p class="item-price">${money(item.price)}</p><div class="drawer-row-actions">${cartQty(item)}${remove(item)}</div></div></div>`).join('')}</div><div class="drawer-summary"><div><span>Subtotal</span><b>${money(cart.subtotal())}</b></div><p>Gratis ongkir · Pajak dihitung saat checkout</p>${navigateLink('/keranjang', 'Lihat Keranjang', 'btn full')}${orderButton('Checkout')}</div>`);
    }

    function renderCart() {
      set(`<div class="wrap page"><header class="page-title"><p class="micro">Langkah 1 dari 3</p><div class="title-row"><h1>KERANJANG BELANJA</h1><p class="meta-count">${cart.count()} item</p></div></header>${!cart.items().length
        ? `<div class="empty-panel">${icon('bag', 'empty-icon')}<h2>KERANJANG KOSONG</h2><p>Belum ada perlengkapan di keranjangmu. Mulai dari sepatu hiking atau carrier ekspedisi.</p>${navigateLink('/produk', `Mulai Belanja ${icon('arrow')}`, 'btn')}</div>`
        : `<div class="cart-grid"><div><div class="cart-table-head"><span>Produk</span><span>Jumlah</span><span>Subtotal</span><span></span></div>${cart.items().map(item => `<div class="cart-row"><div class="cart-product">${imgBox(item, 'cart-photo', true)}<div>${itemName(item)}${variant(item) ? `<p class="item-variant">${esc(variant(item))}</p>` : ''}<p class="item-price">${money(item.price)}</p></div></div>${cartQty(item)}<p class="cart-row-total">${money(item.price * item.qty)}</p>${remove(item)}</div>`).join('')}${navigateLink('/produk', '← Lanjut belanja', 'text-action cart-continue')}</div><aside class="summary-panel"><h2>RINGKASAN PESANAN</h2><div class="totals">${rowMoney(`Total produk (${cart.count()} item)`, money(cart.subtotal()))}${rowMoney('Ongkos kirim', 'GRATIS', '', 'free')}</div><div class="grand-total"><span>Total</span><strong>${money(cart.subtotal())}</strong></div>${orderButton('Checkout')}<p class="summary-note">${icon('shield')} Pembayaran aman. Voucher dan metode pengiriman dipilih saat checkout.</p></aside></div>`}</div>`, 'Keranjang Belanja');
    }

    function voucherDiscount(voucher, subtotal) {
      if (!voucher || subtotal < Number(voucher.minPurchase || 0)) return 0;
      const raw = voucher.type === 'percent' ? Math.round(subtotal * voucher.value / 100) : Number(voucher.value);
      return Math.max(0, Math.min(raw, voucher.maxDiscount ?? raw, subtotal));
    }

    function getVoucher(code, subtotal) {
      const voucher = data.vouchers.find(v => v.code === code && v.isActive);
      if (!voucher) throw Error('Kode voucher tidak ditemukan.');
      if (subtotal < voucher.minPurchase) throw Error(`Voucher ini berlaku untuk belanja minimal ${money(voucher.minPurchase)}.`);
      return voucher;
    }

    function checkoutItem(item, withLine = false) {
      return `<div class="summary-item">${imgBox(item, 'summary-photo')}<div><p class="item-name">${esc(item.name)}</p><p class="item-variant">${esc(variant(item, true))}</p>${withLine ? '' : `<p class="item-price">${money(item.price * item.qty)}</p>`}</div>${withLine ? `<span class="mono">${money(item.line_total)}</span>` : ''}</div>`;
    }

    function checkoutField(name, label, placeholder, options = {}) {
      const { required = false, wide = false, autocomplete = 'off', type = 'text', note = '', max = 180 } = options;
      return `<label class="field-label${wide ? ' form-span' : ''}"><span class="micro">${label}</span><input class="form-input" name="${name}" type="${type}" placeholder="${placeholder}" autocomplete="${autocomplete}" maxlength="${max}" ${required ? 'required' : ''}>${note ? `<span class="field-note">${note}</span>` : ''}</label>`;
    }

    const step = (number, title, html) => `<section class="checkout-step"><header><span>${number}</span><h2>${title}</h2></header>${html}</section>`;

    function renderCheckout() {
      if (!cart.items().length) {
        set(`<div class="centre-empty">${icon('bag', 'empty-icon')}<h1>KERANJANG KOSONG</h1><p>Tambahkan perlengkapan dulu sebelum melanjutkan ke checkout.</p>${navigateLink('/produk', 'Mulai Belanja', 'btn')}</div>`, 'Checkout');
        return;
      }
      let voucher = null;
      const recipientFields = `<div class="form-pair">${checkoutField('name', 'Nama lengkap', 'Nama penerima', { required: true, autocomplete: 'name', max: 120 })}${checkoutField('phone', 'Nomor HP', '08xxxxxxxxxx', { required: true, autocomplete: 'tel', type: 'tel', max: 32 })}${checkoutField('email', 'Email', 'nama@email.com', { required: true, wide: true, autocomplete: 'email', type: 'email', note: 'Email ini dipakai untuk membuka dan melacak pesananmu.' })}${checkoutField('address', 'Alamat lengkap', 'Jalan, nomor rumah, RT/RW, kecamatan', { required: true, wide: true, autocomplete: 'street-address', max: 240 })}${checkoutField('city', 'Kota / Kabupaten', 'Kota', { required: true, autocomplete: 'address-level2' })}${checkoutField('province', 'Provinsi', 'Provinsi', { autocomplete: 'address-level1' })}${checkoutField('postalCode', 'Kode pos', '65xxx', { autocomplete: 'postal-code', max: 15 })}${checkoutField('notes', 'Catatan (opsional)', 'Patokan alamat, warna alternatif', { max: 240 })}</div>`;
      const shipOptions = `<div class="choice-grid" role="group" aria-label="Metode pengiriman">${shipping.map((option, i) => `<label class="choice"><input class="sr-only" type="radio" name="shippingId" value="${option.id}"${i === 0 ? ' checked' : ''}><span><strong class="item-name">${esc(option.label)}</strong><small>${esc(option.eta)}</small></span><span class="mono">${option.cost ? money(option.cost) : 'GRATIS'}</span></label>`).join('')}</div>`;
      const payOptions = `<div class="choice-grid" role="group" aria-label="Metode pembayaran">${Object.values(payments).map((method, i) => `<label class="choice"><input class="sr-only" type="radio" name="paymentId" value="${method.id}"${i === 0 ? ' checked' : ''}><span class="choice-dot" aria-hidden="true">${icon('check')}</span><span><strong class="item-name">${esc(method.label)}</strong><small>${esc(method.account)}</small></span></label>`).join('')}</div>`;
      const voucherMarkup = `<div class="voucher-row"><label class="voucher-input">${icon('tag')}<input id="voucher-code" aria-label="Kode voucher" placeholder="SUMMIT10" maxlength="25" autocomplete="off"></label><button id="apply-voucher" class="btn" type="button">Pakai</button></div><div id="voucher-ok" class="voucher-ok" hidden><span id="voucher-msg"></span><button type="button" class="icon-button" id="remove-voucher" aria-label="Hapus voucher">${icon('x')}</button></div><p class="form-error" id="voucher-error" role="alert" hidden></p>`;
      set(`<div class="wrap page"><header class="page-title"><p class="micro">Langkah 2 dari 3</p><h1>CHECKOUT</h1></header><form id="checkout-form" class="checkout-grid"><div class="checkout-stack">${step(1, 'DATA PENERIMA', recipientFields)}${step(2, 'METODE PENGIRIMAN', shipOptions)}${step(3, 'METODE PEMBAYARAN', payOptions)}${step(4, 'VOUCHER', voucherMarkup)}</div><aside class="summary-panel"><h2>RINGKASAN</h2><div class="checkout-items">${cart.items().map(i => checkoutItem(i)).join('')}</div><div class="totals" id="checkout-totals"></div><div class="grand-total"><span>Total</span><strong id="checkout-total" aria-live="polite"></strong></div><p class="form-error" id="checkout-error" hidden role="alert"></p><button class="btn signal full" id="place-order" type="submit">Buat Pesanan ${icon('arrow')}</button><p class="demo-note">Mode demo: gunakan data contoh. Pesanan hanya tersimpan di tab ini; tidak ada pembayaran atau pengiriman sungguhan.</p></aside></form></div>`, 'Checkout');

      const form = $('#checkout-form');
      const selection = () => new FormData(form);
      const currentShip = () => shipping.find(s => s.id === selection().get('shippingId')) || shipping[0];
      const voucherError = $('#voucher-error');
      const voucherInput = $('#voucher-code');
      const useVoucher = $('#apply-voucher');
      const checkoutError = $('#checkout-error');

      function updateTotals() {
        const subtotal = cart.subtotal();
        const discount = voucherDiscount(voucher, subtotal);
        const ship = currentShip();
        inject($('#checkout-totals'), rowMoney('Subtotal', money(subtotal)) + (discount ? rowMoney(`Voucher (${voucher.code})`, `−${money(discount)}`, 'saving') : '') + rowMoney('Pengiriman', ship.cost ? money(ship.cost) : 'GRATIS'));
        $('#checkout-total').textContent = money(subtotal - discount + ship.cost);
        $('#voucher-ok').hidden = !voucher;
        if (voucher) $('#voucher-msg').textContent = `Voucher ${voucher.code} dipakai — hemat ${money(discount)}`;
      }

      function applyVoucher() {
        hideMessage(voucherError);
        const code = clean(voucherInput.value).toUpperCase();
        if (!code) { showMessage(voucherError, 'Masukkan kode voucher.'); return; }
        voucherInput.value = code;
        try {
          voucher = getVoucher(code, cart.subtotal());
        } catch (error) {
          voucher = null;
          showMessage(voucherError, error.message);
        }
        updateTotals();
      }

      form.addEventListener('change', updateTotals);
      ui.onCartChange(() => {
        if (!form.isConnected) return;
        inject($('.checkout-items', form), cart.items().map(i => checkoutItem(i)).join(''));
        if (voucher && cart.subtotal() < voucher.minPurchase) {
          voucher = null;
          showMessage(voucherError, 'Jumlah belanja tidak lagi memenuhi minimum voucher.');
        }
        updateTotals();
      });
      useVoucher.addEventListener('click', applyVoucher);
      voucherInput.addEventListener('keydown', event => {
        if (event.key === 'Enter') { event.preventDefault(); applyVoucher(); }
      });
      $('#remove-voucher').addEventListener('click', () => {
        voucher = null;
        voucherInput.value = '';
        hideMessage(voucherError);
        updateTotals();
        voucherInput.focus();
      });
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (!cart.items().length) return;
        hideMessage(checkoutError);
        const fields = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, clean(value)]));
        if (['name', 'phone', 'email', 'address', 'city'].some(key => !fields[key])) {
          showMessage(checkoutError, 'Lengkapi data penerima terlebih dahulu.');
          return;
        }
        const order = demoOrder(fields, voucher);
        storeAccess(order.orderNumber, fields.email);
        cart.clear();
        go('/pesanan/' + order.orderNumber);
      });
      updateTotals();
    }

    function demoOrder(customer, voucher) {
      const { shippingId, paymentId } = customer;
      const ship = shipping.find(s => s.id === shippingId) || shipping[0];
      const payment = payments[paymentId] || payments.transfer_bca;
      const now = new Date();
      const iso = now.toISOString();
      const compact = iso.slice(2, 10).replaceAll('-', '');
      const orderNumber = `SMX-${compact}-${String(Date.now()).slice(-8)}`;
      const items = cart.items().map(item => ({ ...item, line_total: item.price * item.qty }));
      const subtotal = cart.subtotal();
      const discount = voucherDiscount(voucher, subtotal);
      const cod = payment.type === 'cod';
      const order = {
        orderNumber, items, subtotal, discount, total: subtotal - discount + ship.cost, itemCount: cart.count(),
        shippingMethod: ship.label, shippingEta: ship.eta, shippingCost: ship.cost, voucherCode: voucher?.code || '',
        paymentMethod: payment.label, paymentAccount: payment.account, paymentCode: `${cod ? 'COD' : 'PAY'}-${String(Date.now()).slice(-6)}`,
        orderStatus: cod ? 'confirmed' : 'pending', paymentStatus: 'unpaid',
        customerName: customer.name, customerPhone: customer.phone, customerEmail: orderEmail(customer.email),
        address: customer.address, city: customer.city, province: customer.province, postalCode: customer.postalCode, notes: customer.notes,
        statusHistory: [{ status: cod ? 'confirmed' : 'pending', at: iso, note: cod ? 'Pesanan demo dibuat — pembayaran COD' : 'Pesanan demo dibuat, menunggu pembayaran' }],
      };
      save(offlineOrderKey(orderNumber), order, true);
      return order;
    }

    function lookup(number, email) {
      if (!format.test(number) || !email) throw Error('Periksa nomor pesanan dan email yang dipakai.');
      const order = read(offlineOrderKey(number), null, true);
      if (!order || order.customerEmail !== email) throw Error('Pesanan tidak ditemukan. Periksa nomor pesanan dan email yang dipakai.');
      return order;
    }

    function renderTracking() {
      set(`<div class="wrap narrow track-page"><div class="track-grid"><div><p class="micro">Status pesanan</p><h1>LACAK<br>PESANANMU.</h1><p class="page-desc">Masukkan nomor pesanan (format <span class="mono">SMX-260111-1234</span>) dan email yang dipakai saat checkout untuk melihat status pembayaran dan pengiriman.</p><div class="track-tips"><p>· Nomor pesanan tampil setelah checkout — catat atau simpan halamannya.</p><p>· Pembayaran diverifikasi maksimal 1×24 jam kerja.</p><p>· Estimasi pengiriman 2–5 hari kerja setelah pembayaran dikonfirmasi.</p></div><p class="demo-note">Mode demo: hanya bisa melacak pesanan yang dibuat di tab ini.</p></div><form class="track-panel" id="track-form">${icon('package')}<h2>CARI PESANAN</h2><label class="field-label"><span class="micro">Nomor pesanan</span><input class="form-input flat large mono" name="number" placeholder="SMX-260111-1234" maxlength="22" autocomplete="off" required></label><label class="field-label"><span class="micro">Email</span><input class="form-input flat large" name="email" type="email" placeholder="nama@email.com" autocomplete="email" maxlength="180" required></label><p class="form-error" id="track-error" hidden role="alert"></p><button type="submit" class="btn full">${icon('search')} Lacak Pesanan</button><p class="field-note">Tidak menemukan pesanan? Hubungi <a href="mailto:support@summitx.com">support@summitx.com</a> dengan nomor pesanan.</p><a class="text-action" href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">Chat WhatsApp ${icon('arrow')}</a></form></div></div>`, 'Lacak Pesanan');
      const form = $('#track-form');
      const errorNode = $('#track-error');
      form.elements.number.addEventListener('input', () => {
        form.elements.number.value = form.elements.number.value.toUpperCase();
      });
      form.addEventListener('submit', event => {
        event.preventDefault();
        hideMessage(errorNode);
        const { number, email } = Object.fromEntries(new FormData(form));
        try {
          lookup(orderKey(number), orderEmail(email));
          storeAccess(number, email);
          go('/pesanan/' + orderKey(number));
        } catch (error) {
          showMessage(errorNode, error.message);
        }
      });
    }

    function renderOrder(number) {
      const normalized = orderKey(number);
      const savedEmail = read(accessKey(normalized), '', true);
      set(`<div class="order-gate"><p class="micro">Lacak pesanan</p><h1>BUKA PESANANMU</h1><p class="page-desc">Masukkan email yang dipakai saat checkout untuk membuka pesanan <span class="mono">${esc(normalized)}</span>.</p><form id="order-lookup"><input class="form-input large" type="email" name="email" aria-label="Email pesanan" placeholder="nama@email.com" autocomplete="email" maxlength="180" value="${esc(savedEmail)}" required><p class="form-error" id="order-error" hidden role="alert"></p><button class="btn full" type="submit">Buka Pesanan</button></form><p>Lupa email? Hubungi <a href="mailto:support@summitx.com">support@summitx.com</a> dengan nomor pesananmu.</p></div>`, 'Pesanan');
      const form = $('#order-lookup');
      const errorNode = $('#order-error');
      function open(email) {
        hideMessage(errorNode);
        try {
          const order = lookup(normalized, email);
          storeAccess(normalized, email);
          renderOrderDetail(order);
        } catch (error) {
          showMessage(errorNode, error.message);
        }
      }
      form.addEventListener('submit', event => {
        event.preventDefault();
        open(orderEmail(form.elements.email.value));
      });
      if (savedEmail) open(savedEmail);
    }

    function dateTime(value) {
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return '—';
      return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + ' · ' + date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    }

    function copyRow(value, type, label, display = value) {
      return `<div class="copy-line"><span class="mono ${type}">${esc(display)}</span><button class="icon-button" type="button" data-copy="${esc(value)}" aria-label="${esc(label)}">${icon('copy')}</button></div>`;
    }

    function renderPayment(order, cod, paid, waiting) {
      const method = Object.values(payments).find(p => p.label === order.paymentMethod);
      if (order.orderStatus === 'cancelled' || order.paymentStatus === 'refunded') return '<h2>PEMBAYARAN DITUTUP</h2><p class="field-note">Hubungi tim SummitX bila ada pertanyaan soal pesanan ini.</p>';
      if (paid) return '<h2 class="success">PEMBAYARAN LUNAS</h2><p class="field-note">Pembayaranmu telah diverifikasi. Pesanan sedang diproses oleh tim SummitX.</p>';
      if (cod) return `<h2>BAYAR DI TEMPAT (COD)</h2><p class="field-note">Contoh nominal saat bayar di tempat: <strong class="mono">${money(order.total)}</strong>. Tidak ada kurir yang akan dikirim.</p>`;
      if (waiting) return `<h2 class="success">BUKTI DITERIMA</h2><p class="field-note">Simulasi unggah berhasil. Berkas tidak dikirim atau disimpan.</p>`;
      return `${copyRow(order.total, 'amount', 'Salin nominal', money(order.total))}<div class="payment-row"><p class="micro">${esc(order.paymentMethod)}</p><p>${esc(order.paymentAccount)}</p><p class="demo-note">Ini hanya simulasi. Jangan kirim pembayaran.</p></div><div class="payment-row"><p class="micro">Kode pembayaran</p>${copyRow(order.paymentCode, 'code', 'Salin kode pembayaran')}</div>${method?.instructions?.length ? `<div class="payment-row"><ol class="payment-instructions">${method.instructions.map(line => `<li>${esc(line)}</li>`).join('')}</ol></div>` : ''}<div class="payment-row"><label class="btn full upload-button">${icon('upload')} <span id="upload-label">Unggah Bukti Pembayaran</span><input id="proof-upload" type="file" accept="image/png,image/jpeg,application/pdf" aria-label="Unggah bukti pembayaran"></label><p class="field-note">JPG, PNG, atau PDF, maks. 8 MB. Simulasi tanpa menyimpan berkas.</p><p class="form-error" id="upload-error" hidden role="alert"></p></div>`;
    }

    function renderOrderDetail(order) {
      const cod = order.paymentMethod.toLowerCase().includes('cod');
      const paid = order.paymentStatus === 'paid';
      const waiting = order.paymentStatus === 'waiting_confirmation';
      const cancelled = order.orderStatus === 'cancelled';
      const idx = Math.max(0, data.ORDER_STEPS.findIndex(step => step.key === order.orderStatus));
      set(`<div class="wrap page order-page"><header class="page-title"><p class="micro">Langkah 3 dari 3 · Pesanan diterima</p><div class="title-row"><div class="order-basic"><h1>${cancelled ? 'PESANAN DIBATALKAN' : cod || paid ? 'TERIMA KASIH!' : 'SELESAIKAN PEMBAYARAN'}</h1><p class="mono">${esc(order.orderNumber)}</p></div><div class="status-badges"><span>${esc(data.PAYMENT_STATUS_LABELS[order.paymentStatus] || order.paymentStatus)}</span><span>${cancelled ? 'Dibatalkan' : esc(data.ORDER_STEPS[idx].label)}</span></div></div></header>
      <ol class="timeline" aria-label="Status pengiriman">${data.ORDER_STEPS.map((step, i) => `<li${!cancelled && i <= idx ? ' class="active"' : ''}${!cancelled && i === idx ? ' aria-current="step"' : ''}>${icon(stepIcons[i])}${esc(step.label)}</li>`).join('')}</ol>
      <div class="order-grid"><div class="order-stack">
        <section class="order-panel"><h2>ITEM PESANAN (${Number(order.itemCount)})</h2><div class="order-items">${order.items.map(i => checkoutItem(i, true)).join('')}</div><div class="order-money">${rowMoney('Subtotal', money(order.subtotal))}${order.discount ? rowMoney(`Voucher (${order.voucherCode})`, `−${money(order.discount)}`, 'saving') : ''}${rowMoney(`Pengiriman (${order.shippingMethod})`, order.shippingCost ? money(order.shippingCost) : 'GRATIS')}${rowMoney('Total', money(order.total))}</div></section>
        <section class="order-info-panel"><h2>ALAMAT PENGIRIMAN</h2><div><p><strong>${esc(order.customerName)}</strong></p><p>${esc(order.customerPhone)} · ${esc(order.customerEmail)}</p><p>${esc(order.address)}</p><p>${esc([order.city, order.province, order.postalCode].filter(Boolean).join(', '))}</p>${order.notes ? `<p class="field-note">Catatan: ${esc(order.notes)}</p>` : ''}<p class="field-note">${esc(order.shippingMethod)} · ${esc(order.shippingEta)}</p></div></section>
        ${order.statusHistory?.length ? `<section class="order-info-panel"><h2>RIWAYAT STATUS</h2><div><ol class="order-history">${order.statusHistory.map(item => `<li><span>${esc(item.note)}</span><time datetime="${esc(item.at)}">${dateTime(item.at)}</time></li>`).join('')}</ol></div></section>` : ''}
      </div><aside class="order-aside"><section class="payment-panel"><p class="micro">Pembayaran</p>${renderPayment(order, cod, paid, waiting)}<p class="form-ok" id="copy-status" role="status" hidden></p></section><section class="order-support"><p class="micro">Bantuan</p><p class="field-note">Simpan nomor pesanan ini. Untuk pertanyaan, hubungi kami dengan menyertakan nomor pesanan.</p><a class="btn full" href="mailto:support@summitx.com?subject=${encodeURIComponent(`Pesanan ${order.orderNumber}`)}">Email Support</a>${navigateLink('/produk', 'Belanja Lagi', 'btn outline full')}</section><p class="summary-note order-alert">${icon('shield')} Pesanan ini hanya simulasi dan tidak dikirim ke SUMMITX.</p></aside></div></div>`, `Pesanan ${order.orderNumber}`);
      $$('[data-copy]').forEach(button => button.addEventListener('click', async () => {
        const string = button.dataset.copy;
        const status = $('#copy-status');
        try {
          await navigator.clipboard.writeText(string);
          if (status.isConnected) showMessage(status, 'Disalin ke clipboard.');
        } catch {
          if (status.isConnected) showMessage(status, `Salin secara manual: ${string}`);
        }
      }));
      $('#proof-upload')?.addEventListener('change', event => {
        const input = event.currentTarget;
        const file = input.files?.[0];
        if (!file) return;
        const errorNode = $('#upload-error');
        hideMessage(errorNode);
        if (!['image/png', 'image/jpeg', 'application/pdf'].includes(file.type) || file.size === 0 || file.size > 8 * 1024 * 1024) {
          showMessage(errorNode, 'Pilih JPG, PNG, atau PDF dengan ukuran maksimal 8 MB.');
          input.value = '';
          return;
        }
        // Catat statusnya saja, jangan simpan isi berkas.
        const updated = {
          ...order,
          paymentStatus: 'waiting_confirmation',
          statusHistory: [...order.statusHistory, {
            status: order.orderStatus,
            at: new Date().toISOString(),
            note: 'Simulasi bukti pembayaran diterima',
          }],
        };
        save(offlineOrderKey(order.orderNumber), updated, true);
        renderOrderDetail(updated);
        notify('Simulasi bukti pembayaran diterima.');
      });
    }

    return { renderCartDrawer, renderCart, renderCheckout, renderTracking, renderOrder };
  }
})();
