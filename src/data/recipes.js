// Data resep Masakan Nusantara (dummy, tanpa backend).
// Struktur tiap resep:
// { id, name, category, image, rating, cookTime, description,
//   ingredients: [{ item, amount }], steps: [string], tips: [string], videoUrl }

export const recipes = [
  // ───────────────────────────── NASI ─────────────────────────────
  {
    id: 'nasi-goreng-kampung',
    name: 'Nasi Goreng Kampung',
    category: 'nasi',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Nasi_goreng_2.jpg?width=900',
    rating: 4.8,
    cookTime: 25,
    description:
      'Nasi goreng sederhana ala warung kaki lima dengan aroma bawang dan terasi yang khas, dilengkapi sambal pedas dan kerupuk.',
    ingredients: [
      { item: 'Nasi putih dingin', amount: '2 piring' },
      { item: 'Bawang merah, iris', amount: '4 siung' },
      { item: 'Bawang putih, cincang', amount: '3 siung' },
      { item: 'Cabai rawit', amount: '8 buah' },
      { item: 'Terasi bakar', amount: '1 sdt' },
      { item: 'Kecap manis', amount: '2 sdm' },
      { item: 'Telur ayam', amount: '2 butir' },
      { item: 'Garam & kaldu bubuk', amount: 'secukupnya' },
      { item: 'Minyak goreng', amount: '3 sdm' },
    ],
    steps: [
      'Haluskan cabai rawit, bawang merah, bawang putih, dan terasi.',
      'Panaskan minyak, tumis bumbu halus hingga harum dan matang.',
      'Sisihkan bumbu ke pinggir, orak-arik telur hingga setengah matang.',
      'Masukkan nasi, aduk rata bersama bumbu dan telur.',
      'Tambahkan kecap manis, garam, dan kaldu bubuk, aduk hingga merata dan sedikit kering.',
      'Sajikan panas dengan kerupuk, mentimun, dan bawang goreng.',
    ],
    tips: [
      'Gunakan nasi yang sudah dingin (semalam) agar tidak lembek dan menggumpal.',
      'Bakar terasi sebentar sebelum dihaluskan untuk aroma yang lebih kuat.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'nasi-kuning',
    name: 'Nasi Kuning',
    category: 'nasi',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Nasi_Kuning_khas_Manado.jpg?width=900',
    rating: 4.7,
    cookTime: 50,
    description:
      'Nasi gurih berwarna kuning cerah dari kunyit dan santan, wangi daun pandan dan serai. Sajian istimewa untuk syukuran.',
    ingredients: [
      { item: 'Beras, cuci bersih', amount: '500 g' },
      { item: 'Santan', amount: '600 ml' },
      { item: 'Kunyit, parut & peras', amount: '3 cm' },
      { item: 'Serai, memarkan', amount: '2 batang' },
      { item: 'Daun salam', amount: '2 lembar' },
      { item: 'Daun pandan', amount: '2 lembar' },
      { item: 'Garam', amount: '1 sdt' },
    ],
    steps: [
      'Campur santan dengan air perasan kunyit, serai, daun salam, daun pandan, dan garam.',
      'Masukkan beras, aron (masak) di panci hingga santan terserap habis sambil sesekali diaduk.',
      'Pindahkan beras aron ke kukusan yang sudah panas.',
      'Kukus selama 25–30 menit hingga nasi matang dan pulen.',
      'Aduk perlahan, sajikan dengan lauk pelengkap seperti telur balado dan kering tempe.',
    ],
    tips: [
      'Proses aron membuat nasi lebih pulen dan warna kuning merata.',
      'Tambahkan sedikit air jeruk nipis ke kunyit agar warna lebih cerah.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'nasi-liwet',
    name: 'Nasi Liwet Sunda',
    category: 'nasi',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Nasi_Liwet_Solo.jpg?width=900',
    rating: 4.6,
    cookTime: 45,
    description:
      'Nasi gurih dimasak bersama bumbu, teri, dan daun, dengan kerak tipis yang nikmat. Cocok disantap beramai-ramai.',
    ingredients: [
      { item: 'Beras, cuci bersih', amount: '400 g' },
      { item: 'Air', amount: '700 ml' },
      { item: 'Teri medan', amount: '50 g' },
      { item: 'Bawang merah, iris', amount: '5 siung' },
      { item: 'Bawang putih, iris', amount: '3 siung' },
      { item: 'Serai, memarkan', amount: '2 batang' },
      { item: 'Daun salam', amount: '3 lembar' },
      { item: 'Cabai rawit utuh', amount: '6 buah' },
      { item: 'Garam', amount: '1 sdt' },
    ],
    steps: [
      'Tumis bawang merah dan bawang putih hingga harum, sisihkan.',
      'Goreng teri hingga renyah, tiriskan.',
      'Masukkan beras, air, serai, daun salam, garam, dan tumisan bawang ke panci.',
      'Masak dengan api kecil hingga air menyusut, taburi teri dan cabai rawit.',
      'Tutup panci, masak hingga matang dan terbentuk kerak tipis di dasar.',
      'Aduk perlahan dan sajikan langsung dari panci.',
    ],
    tips: [
      'Gunakan panci tebal atau claypot agar kerak terbentuk merata tanpa gosong.',
      'Sisakan sedikit api kecil di akhir untuk kerak yang renyah.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'nasi-uduk',
    name: 'Nasi Uduk Betawi',
    category: 'nasi',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Nasi_uduk_netherlands.jpg?width=900',
    rating: 4.7,
    cookTime: 50,
    description:
      'Nasi santan gurih khas Betawi yang harum daun salam dan serai, biasa disajikan dengan tempe orek, telur, dan sambal kacang.',
    ingredients: [
      { item: 'Beras', amount: '500 g' },
      { item: 'Santan kental', amount: '650 ml' },
      { item: 'Serai, memarkan', amount: '2 batang' },
      { item: 'Daun salam', amount: '2 lembar' },
      { item: 'Daun jeruk', amount: '3 lembar' },
      { item: 'Garam', amount: '1 sdt' },
    ],
    steps: [
      'Rebus santan bersama serai, daun salam, daun jeruk, dan garam hingga mendidih.',
      'Masukkan beras, aron hingga santan terserap.',
      'Pindahkan ke kukusan panas, kukus 25–30 menit hingga matang.',
      'Aduk rata, sajikan dengan taburan bawang goreng dan pelengkap.',
    ],
    tips: [
      'Jangan masak santan terlalu lama sebelum diaron agar tidak pecah.',
      'Sajikan hangat dengan emping dan sambal kacang untuk rasa autentik.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'nasi-kebuli',
    name: 'Nasi Kebuli Kambing',
    category: 'nasi',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Nasi_Kebuli_Jakarta.JPG?width=900',
    rating: 4.9,
    cookTime: 90,
    description:
      'Nasi berempah kaya rasa dengan daging kambing empuk, aroma kapulaga, kayu manis, dan cengkih. Hidangan istimewa bernuansa Timur Tengah.',
    ingredients: [
      { item: 'Beras basmati', amount: '500 g' },
      { item: 'Daging kambing, potong', amount: '500 g' },
      { item: 'Susu cair / santan', amount: '500 ml' },
      { item: 'Bawang bombay, iris', amount: '1 buah' },
      { item: 'Jahe & bawang putih halus', amount: '2 sdm' },
      { item: 'Kapulaga, kayu manis, cengkih', amount: 'secukupnya' },
      { item: 'Jintan & ketumbar bubuk', amount: '1 sdm' },
      { item: 'Kaldu & garam', amount: 'secukupnya' },
    ],
    steps: [
      'Rebus daging kambing hingga empuk, simpan kaldunya.',
      'Tumis bawang bombay, jahe, bawang putih, dan rempah utuh hingga harum.',
      'Masukkan daging dan bumbu bubuk, aduk hingga meresap.',
      'Tuang kaldu dan susu, masukkan beras, masak hingga cairan menyusut.',
      'Kukus nasi hingga matang sempurna dan pulen.',
      'Sajikan dengan taburan bawang goreng dan acar.',
    ],
    tips: [
      'Cuci beras basmati lalu rendam 30 menit agar pulen dan tidak patah.',
      'Sangrai rempah sebentar untuk aroma yang lebih dalam.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },

  // ───────────────────────────── DAGING ─────────────────────────────
  {
    id: 'rendang-daging',
    name: 'Rendang Daging Padang',
    category: 'daging',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Rendang_daging_sapi_asli_Padang.JPG?width=900',
    rating: 4.9,
    cookTime: 180,
    description:
      'Rendang autentik Minang, daging empuk dimasak lama dalam santan dan bumbu rempah hingga kering, berwarna gelap dan kaya rasa.',
    ingredients: [
      { item: 'Daging sapi, potong', amount: '1 kg' },
      { item: 'Santan kental', amount: '1,5 liter' },
      { item: 'Cabai merah keriting', amount: '15 buah' },
      { item: 'Bawang merah', amount: '12 siung' },
      { item: 'Bawang putih', amount: '6 siung' },
      { item: 'Lengkuas, jahe, kunyit', amount: 'secukupnya' },
      { item: 'Serai, daun jeruk, daun kunyit', amount: 'secukupnya' },
      { item: 'Kelapa parut sangrai (kerisik)', amount: '4 sdm' },
    ],
    steps: [
      'Haluskan cabai, bawang merah, bawang putih, lengkuas, jahe, dan kunyit.',
      'Masak santan bersama bumbu halus, serai, dan dedaunan sambil terus diaduk.',
      'Setelah mendidih, masukkan daging, masak dengan api sedang.',
      'Aduk berkala hingga santan menyusut dan mengeluarkan minyak.',
      'Tambahkan kerisik, kecilkan api, masak terus hingga kering dan berwarna cokelat gelap.',
      'Rendang siap saat bumbu meresap dan kering. Sajikan dengan nasi hangat.',
    ],
    tips: [
      'Aduk terus terutama di akhir agar tidak gosong dan matang merata.',
      'Memasak perlahan (3–4 jam) adalah kunci daging empuk dan bumbu meresap.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'semur-daging',
    name: 'Semur Daging Betawi',
    category: 'daging',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Semur_Daging_Kentang.JPG?width=900',
    rating: 4.6,
    cookTime: 75,
    description:
      'Daging sapi empuk dalam kuah kecap manis gurih beraroma pala dan cengkih, hidangan klasik penuh kenangan.',
    ingredients: [
      { item: 'Daging sapi, potong', amount: '600 g' },
      { item: 'Kentang, potong', amount: '3 buah' },
      { item: 'Kecap manis', amount: '6 sdm' },
      { item: 'Bawang merah & putih halus', amount: 'secukupnya' },
      { item: 'Pala bubuk', amount: '1/2 sdt' },
      { item: 'Cengkih & kayu manis', amount: 'secukupnya' },
      { item: 'Tomat, potong', amount: '1 buah' },
      { item: 'Garam & merica', amount: 'secukupnya' },
    ],
    steps: [
      'Rebus daging hingga setengah empuk, simpan kaldunya.',
      'Tumis bumbu halus, cengkih, dan kayu manis hingga harum.',
      'Masukkan daging, kecap manis, dan pala, aduk rata.',
      'Tuang kaldu, masak hingga daging empuk dan kuah menyusut.',
      'Tambahkan kentang dan tomat, masak hingga matang.',
      'Koreksi rasa dan sajikan dengan taburan bawang goreng.',
    ],
    tips: [
      'Goreng kentang sebentar sebelum dimasukkan agar tidak hancur.',
      'Gunakan kecap manis berkualitas untuk warna dan rasa terbaik.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'sate-ayam-madura',
    name: 'Sate Ayam Madura',
    category: 'daging',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Sate_ayam-1.JPG?width=900',
    rating: 4.8,
    cookTime: 60,
    description:
      'Tusukan ayam empuk dibakar harum, disiram bumbu kacang manis gurih dan kecap. Favorit sepanjang masa.',
    ingredients: [
      { item: 'Daging ayam fillet, potong dadu', amount: '500 g' },
      { item: 'Kacang tanah goreng', amount: '200 g' },
      { item: 'Kecap manis', amount: '5 sdm' },
      { item: 'Bawang merah & putih', amount: 'secukupnya' },
      { item: 'Cabai rawit', amount: '5 buah' },
      { item: 'Gula merah', amount: '1 sdm' },
      { item: 'Tusuk sate', amount: 'secukupnya' },
    ],
    steps: [
      'Tusuk potongan ayam ke tusuk sate, lumuri sedikit kecap.',
      'Haluskan kacang goreng, bawang, cabai, dan gula merah dengan air hingga jadi bumbu kacang.',
      'Bakar sate di atas bara sambil diolesi bumbu kacang dan kecap.',
      'Panggang hingga matang merata dan harum.',
      'Sajikan dengan siraman bumbu kacang, kecap, dan irisan bawang serta lontong.',
    ],
    tips: [
      'Rendam tusuk sate bambu dalam air agar tidak mudah terbakar.',
      'Bakar dengan api sedang agar matang ke dalam tanpa gosong.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'dendeng-balado',
    name: 'Dendeng Balado',
    category: 'daging',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Dendeng_balado.JPG?width=900',
    rating: 4.7,
    cookTime: 70,
    description:
      'Daging sapi diiris tipis, digoreng kering, lalu dilumuri sambal balado merah pedas khas Padang yang menggigit.',
    ingredients: [
      { item: 'Daging sapi has', amount: '500 g' },
      { item: 'Cabai merah keriting', amount: '12 buah' },
      { item: 'Bawang merah', amount: '8 siung' },
      { item: 'Bawang putih', amount: '3 siung' },
      { item: 'Tomat', amount: '2 buah' },
      { item: 'Air jeruk nipis', amount: '1 sdm' },
      { item: 'Garam & gula', amount: 'secukupnya' },
    ],
    steps: [
      'Rebus daging hingga empuk, iris tipis melebar.',
      'Lumuri daging dengan garam dan jeruk nipis, goreng hingga kering.',
      'Ulek kasar cabai, bawang merah, bawang putih, dan tomat.',
      'Tumis sambal dengan sedikit minyak hingga matang dan harum.',
      'Masukkan dendeng goreng, aduk rata hingga sambal melekat.',
      'Sajikan dengan nasi hangat.',
    ],
    tips: [
      'Iris daging searah serat lalu pukul-pukul agar empuk dan mudah kering.',
      'Goreng daging dengan api sedang agar garing merata.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'gulai-kambing',
    name: 'Gulai Kambing',
    category: 'daging',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Gulai_kambing_masakan_Padang.JPG?width=900',
    rating: 4.6,
    cookTime: 90,
    description:
      'Daging kambing empuk dalam kuah santan kuning kental yang kaya rempah, hangat dan menggugah selera.',
    ingredients: [
      { item: 'Daging kambing', amount: '700 g' },
      { item: 'Santan', amount: '1 liter' },
      { item: 'Cabai merah', amount: '8 buah' },
      { item: 'Bawang merah & putih', amount: 'secukupnya' },
      { item: 'Kunyit, jahe, lengkuas', amount: 'secukupnya' },
      { item: 'Ketumbar & jintan', amount: '1 sdm' },
      { item: 'Serai, daun jeruk, daun salam', amount: 'secukupnya' },
    ],
    steps: [
      'Haluskan semua bumbu kecuali dedaunan dan serai.',
      'Tumis bumbu halus bersama serai dan dedaunan hingga harum.',
      'Masukkan daging kambing, aduk hingga berubah warna.',
      'Tuang santan, masak dengan api kecil sambil sesekali diaduk.',
      'Masak hingga daging empuk dan kuah mengental.',
      'Sajikan panas dengan taburan bawang goreng.',
    ],
    tips: [
      'Rebus daging kambing dengan daun jeruk untuk mengurangi bau prengus.',
      'Aduk santan agar tidak pecah selama dimasak.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },

  // ───────────────────────────── KUAH ─────────────────────────────
  {
    id: 'soto-ayam',
    name: 'Soto Ayam Lamongan',
    category: 'kuah',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Soto_ayam.JPG?width=900',
    rating: 4.8,
    cookTime: 60,
    description:
      'Soto ayam kuning bening segar dengan suwiran ayam, soun, dan taburan koya gurih khas Lamongan.',
    ingredients: [
      { item: 'Ayam', amount: '1/2 ekor' },
      { item: 'Air', amount: '2 liter' },
      { item: 'Kunyit, jahe, kemiri', amount: 'secukupnya' },
      { item: 'Bawang merah & putih', amount: 'secukupnya' },
      { item: 'Serai & daun jeruk', amount: 'secukupnya' },
      { item: 'Soun, tauge, kol', amount: 'secukupnya' },
      { item: 'Koya (kerupuk + bawang putih)', amount: 'secukupnya' },
    ],
    steps: [
      'Rebus ayam hingga matang, angkat, suwir-suwir, simpan kaldunya.',
      'Haluskan kunyit, jahe, kemiri, bawang merah, dan bawang putih.',
      'Tumis bumbu halus bersama serai dan daun jeruk hingga harum.',
      'Masukkan tumisan ke dalam kaldu, masak hingga mendidih dan harum.',
      'Tata soun, tauge, kol, dan suwiran ayam di mangkuk, siram kuah panas.',
      'Taburi koya, bawang goreng, dan seledri. Sajikan dengan jeruk nipis.',
    ],
    tips: [
      'Buat koya dari kerupuk udang dan bawang putih goreng yang dihaluskan.',
      'Saring kuah agar bening dan bersih sebelum disajikan.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'sayur-lodeh',
    name: 'Sayur Lodeh',
    category: 'kuah',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Sayur_lodeh.JPG?width=900',
    rating: 4.5,
    cookTime: 40,
    description:
      'Sayur santan berisi labu siam, terong, dan kacang panjang yang gurih dan menenangkan, cocok dengan nasi hangat.',
    ingredients: [
      { item: 'Labu siam, potong', amount: '1 buah' },
      { item: 'Terong, potong', amount: '1 buah' },
      { item: 'Kacang panjang', amount: '5 batang' },
      { item: 'Santan', amount: '700 ml' },
      { item: 'Cabai, bawang merah & putih', amount: 'secukupnya' },
      { item: 'Lengkuas & daun salam', amount: 'secukupnya' },
      { item: 'Garam & gula', amount: 'secukupnya' },
    ],
    steps: [
      'Haluskan cabai, bawang merah, dan bawang putih.',
      'Rebus santan bersama bumbu halus, lengkuas, dan daun salam.',
      'Masukkan labu siam dan kacang panjang, masak hingga setengah empuk.',
      'Tambahkan terong, masak hingga semua sayur matang.',
      'Bumbui garam dan gula, koreksi rasa, lalu sajikan.',
    ],
    tips: [
      'Masukkan terong belakangan agar tidak terlalu lembek.',
      'Aduk perlahan agar santan tidak pecah.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'rawon-surabaya',
    name: 'Rawon Surabaya',
    category: 'kuah',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Rawon_Setan.jpg?width=900',
    rating: 4.7,
    cookTime: 90,
    description:
      'Sup daging berkuah hitam pekat dari kluwek, kaya rempah dan gurih, disajikan dengan tauge pendek dan sambal.',
    ingredients: [
      { item: 'Daging sandung lamur', amount: '600 g' },
      { item: 'Kluwek, ambil isinya', amount: '4 buah' },
      { item: 'Bawang merah & putih', amount: 'secukupnya' },
      { item: 'Kunyit, jahe, kemiri', amount: 'secukupnya' },
      { item: 'Serai, daun jeruk, lengkuas', amount: 'secukupnya' },
      { item: 'Tauge pendek', amount: 'secukupnya' },
      { item: 'Garam & gula', amount: 'secukupnya' },
    ],
    steps: [
      'Rebus daging hingga empuk, potong dadu, simpan kaldu.',
      'Haluskan kluwek, bawang, kunyit, jahe, dan kemiri.',
      'Tumis bumbu halus dengan serai, daun jeruk, dan lengkuas hingga harum.',
      'Masukkan tumisan ke kaldu, tambahkan daging, masak hingga meresap.',
      'Koreksi rasa, masak hingga kuah berwarna hitam pekat.',
      'Sajikan dengan tauge pendek, telur asin, dan sambal terasi.',
    ],
    tips: [
      'Pilih kluwek yang isinya hitam mengkilat dan tidak pahit.',
      'Rendam isi kluwek dengan air panas agar lebih mudah dihaluskan.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'bakso-malang',
    name: 'Bakso Malang',
    category: 'kuah',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Bakso_mi_bihun.jpg?width=900',
    rating: 4.6,
    cookTime: 75,
    description:
      'Bakso sapi kenyal dalam kuah kaldu bening gurih, lengkap dengan tahu, pangsit, dan mie. Comfort food sejati.',
    ingredients: [
      { item: 'Daging sapi giling', amount: '500 g' },
      { item: 'Tepung tapioka', amount: '100 g' },
      { item: 'Bawang putih halus', amount: '4 siung' },
      { item: 'Es batu', amount: '50 g' },
      { item: 'Kaldu sapi', amount: '2 liter' },
      { item: 'Mie kuning & bihun', amount: 'secukupnya' },
      { item: 'Tahu & pangsit', amount: 'secukupnya' },
    ],
    steps: [
      'Blender daging giling dengan es batu, bawang putih, dan garam hingga halus.',
      'Campur dengan tapioka, uleni hingga kalis dan lengket.',
      'Bentuk bola-bola, rebus dalam air mendidih hingga mengapung.',
      'Didihkan kaldu, bumbui dengan bawang putih goreng, garam, dan merica.',
      'Tata mie, bihun, tahu, dan bakso di mangkuk, siram kuah panas.',
      'Sajikan dengan sambal, kecap, dan saus.',
    ],
    tips: [
      'Gunakan es batu saat menggiling agar adonan tetap dingin dan bakso kenyal.',
      'Jangan terlalu banyak tepung agar tekstur bakso tetap padat berisi.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'sop-buntut',
    name: 'Sop Buntut',
    category: 'kuah',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Nasi_Putih_dan_Sop_Buntut.jpg?width=900',
    rating: 4.8,
    cookTime: 120,
    description:
      'Buntut sapi empuk dalam kuah bening hangat beraroma pala dan cengkih, dengan wortel dan kentang. Klasik dan mewah.',
    ingredients: [
      { item: 'Buntut sapi', amount: '800 g' },
      { item: 'Wortel & kentang', amount: 'secukupnya' },
      { item: 'Bawang bombay', amount: '1 buah' },
      { item: 'Bawang putih', amount: '4 siung' },
      { item: 'Pala, cengkih, kayu manis', amount: 'secukupnya' },
      { item: 'Seledri & daun bawang', amount: 'secukupnya' },
      { item: 'Garam & merica', amount: 'secukupnya' },
    ],
    steps: [
      'Rebus buntut hingga empuk (bisa pakai panci presto), buang busa kotorannya.',
      'Tumis bawang bombay dan bawang putih, masukkan ke kaldu.',
      'Tambahkan pala, cengkih, dan kayu manis, masak hingga harum.',
      'Masukkan wortel dan kentang, masak hingga matang.',
      'Bumbui garam dan merica, koreksi rasa.',
      'Sajikan dengan taburan bawang goreng, seledri, dan sambal kecap.',
    ],
    tips: [
      'Gunakan panci presto untuk mempersingkat waktu agar buntut cepat empuk.',
      'Buang busa pertama saat merebus agar kuah jernih.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },

  // ───────────────────────────── GORENG ─────────────────────────────
  {
    id: 'tempe-goreng',
    name: 'Tempe Goreng Tepung',
    category: 'goreng',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Mendoan.jpg?width=900',
    rating: 4.5,
    cookTime: 20,
    description:
      'Tempe gurih berbalut tepung renyah dengan bumbu bawang dan ketumbar, camilan sederhana yang selalu disukai.',
    ingredients: [
      { item: 'Tempe, iris tipis', amount: '1 papan' },
      { item: 'Tepung terigu', amount: '150 g' },
      { item: 'Tepung beras', amount: '50 g' },
      { item: 'Bawang putih halus', amount: '3 siung' },
      { item: 'Ketumbar bubuk', amount: '1 sdt' },
      { item: 'Air es', amount: '200 ml' },
      { item: 'Garam', amount: 'secukupnya' },
    ],
    steps: [
      'Campur tepung terigu, tepung beras, bawang putih, ketumbar, dan garam.',
      'Tuang air es sedikit demi sedikit, aduk hingga adonan kental.',
      'Celupkan irisan tempe ke adonan tepung.',
      'Goreng dalam minyak panas hingga kuning keemasan dan renyah.',
      'Tiriskan dan sajikan hangat dengan cabai rawit.',
    ],
    tips: [
      'Gunakan air es agar hasil gorengan lebih renyah dan tahan lama.',
      'Pastikan minyak benar-benar panas sebelum menggoreng.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'ayam-goreng-lengkuas',
    name: 'Ayam Goreng Lengkuas',
    category: 'goreng',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Ayam_Goreng_Kalasan.jpg?width=900',
    rating: 4.8,
    cookTime: 60,
    description:
      'Ayam ungkep berbumbu kuning, digoreng bersama serundeng lengkuas yang gurih dan harum. Renyah di luar, juicy di dalam.',
    ingredients: [
      { item: 'Ayam, potong', amount: '1 ekor' },
      { item: 'Lengkuas, parut', amount: '8 cm' },
      { item: 'Kunyit & kemiri', amount: 'secukupnya' },
      { item: 'Bawang merah & putih', amount: 'secukupnya' },
      { item: 'Ketumbar', amount: '1 sdm' },
      { item: 'Serai & daun salam', amount: 'secukupnya' },
      { item: 'Garam & gula', amount: 'secukupnya' },
    ],
    steps: [
      'Haluskan kunyit, kemiri, bawang, dan ketumbar.',
      'Ungkep ayam dengan bumbu halus, parutan lengkuas, serai, dan daun salam.',
      'Masak hingga air menyusut dan bumbu meresap.',
      'Angkat ayam, sisihkan serundeng lengkuas.',
      'Goreng ayam hingga kecokelatan, lalu goreng serundeng hingga kering.',
      'Sajikan ayam dengan taburan serundeng lengkuas dan sambal.',
    ],
    tips: [
      'Ungkep ayam lebih lama agar bumbu meresap sampai ke dalam.',
      'Goreng serundeng dengan api kecil agar tidak gosong.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'pisang-goreng',
    name: 'Pisang Goreng Crispy',
    category: 'goreng',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Pisang_Goreng_dipiring.jpg?width=900',
    rating: 4.6,
    cookTime: 20,
    description:
      'Pisang manis berbalut tepung renyah yang garing tahan lama, camilan sore favorit ditemani teh hangat.',
    ingredients: [
      { item: 'Pisang kepok / raja', amount: '6 buah' },
      { item: 'Tepung terigu', amount: '150 g' },
      { item: 'Tepung beras', amount: '50 g' },
      { item: 'Gula pasir', amount: '2 sdm' },
      { item: 'Air es', amount: '200 ml' },
      { item: 'Garam', amount: 'sejumput' },
    ],
    steps: [
      'Campur tepung, gula, dan garam, tuang air es hingga jadi adonan.',
      'Belah pisang memanjang atau pipihkan.',
      'Celupkan pisang ke adonan tepung hingga terbalut rata.',
      'Goreng dalam minyak panas hingga keemasan dan renyah.',
      'Tiriskan dan sajikan hangat dengan taburan gula halus atau cokelat.',
    ],
    tips: [
      'Pilih pisang yang matang sempurna agar manis alami.',
      'Tambahkan sedikit tepung sagu agar lebih garing dan renyah.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'bakwan-sayur',
    name: 'Bakwan Sayur',
    category: 'goreng',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Cabbage_fritters_gorengan.JPG?width=900',
    rating: 4.4,
    cookTime: 25,
    description:
      'Gorengan sayur renyah berisi kol, wortel, dan tauge, gurih dengan bumbu bawang. Pas dicocol sambal atau cabai rawit.',
    ingredients: [
      { item: 'Kol, iris halus', amount: '100 g' },
      { item: 'Wortel, serut', amount: '1 buah' },
      { item: 'Tauge', amount: '50 g' },
      { item: 'Daun bawang', amount: '2 batang' },
      { item: 'Tepung terigu', amount: '150 g' },
      { item: 'Bawang putih & ketumbar', amount: 'secukupnya' },
      { item: 'Air', amount: '150 ml' },
    ],
    steps: [
      'Campur sayuran dengan tepung dan bumbu halus.',
      'Tuang air sedikit demi sedikit hingga adonan bisa dibentuk.',
      'Ambil satu sendok adonan, goreng dalam minyak panas.',
      'Goreng hingga kedua sisi kecokelatan dan renyah.',
      'Tiriskan dan sajikan hangat dengan cabai rawit.',
    ],
    tips: [
      'Jangan terlalu banyak air agar bakwan renyah dan tidak lembek.',
      'Goreng dengan minyak banyak (deep fry) agar matang merata.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'tahu-isi',
    name: 'Tahu Isi Sayur',
    category: 'goreng',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Tahu_Isi.jpg?width=900',
    rating: 4.5,
    cookTime: 35,
    description:
      'Tahu goreng berisi tumis sayur, dibalut tepung renyah. Camilan gurih yang mengenyangkan dan ekonomis.',
    ingredients: [
      { item: 'Tahu pong / kulit', amount: '10 buah' },
      { item: 'Wortel & kol, cincang', amount: '150 g' },
      { item: 'Tauge', amount: '50 g' },
      { item: 'Bawang putih halus', amount: '3 siung' },
      { item: 'Tepung terigu', amount: '150 g' },
      { item: 'Daun bawang', amount: '1 batang' },
      { item: 'Garam & merica', amount: 'secukupnya' },
    ],
    steps: [
      'Tumis bawang putih, masukkan wortel, kol, dan tauge, bumbui garam dan merica.',
      'Belah tahu, keruk sedikit bagian tengahnya, isi dengan tumisan sayur.',
      'Buat adonan tepung kental berbumbu.',
      'Celupkan tahu isi ke adonan tepung.',
      'Goreng hingga keemasan dan renyah, tiriskan.',
      'Sajikan hangat dengan cabai rawit.',
    ],
    tips: [
      'Gunakan tahu pong yang berongga agar mudah diisi.',
      'Tiriskan tumisan sayur agar tahu tidak lembek saat digoreng.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },

  // ───────────────────────────── REBUSAN ─────────────────────────────
  {
    id: 'sayur-asem',
    name: 'Sayur Asem',
    category: 'rebusan',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Sayur_asem_vegetable_soup.jpg?width=900',
    rating: 4.6,
    cookTime: 40,
    description:
      'Sayur berkuah asam segar berisi melinjo, kacang panjang, jagung, dan labu. Penyeimbang sempurna untuk lauk goreng.',
    ingredients: [
      { item: 'Kacang panjang & labu siam', amount: 'secukupnya' },
      { item: 'Jagung manis, potong', amount: '1 buah' },
      { item: 'Daun & buah melinjo', amount: 'secukupnya' },
      { item: 'Asam jawa', amount: '2 sdm' },
      { item: 'Cabai, bawang merah & putih', amount: 'secukupnya' },
      { item: 'Lengkuas & daun salam', amount: 'secukupnya' },
      { item: 'Gula merah & garam', amount: 'secukupnya' },
    ],
    steps: [
      'Haluskan bawang merah, bawang putih, dan cabai.',
      'Rebus air bersama bumbu halus, lengkuas, dan daun salam.',
      'Masukkan jagung dan melinjo, masak hingga setengah empuk.',
      'Tambahkan kacang panjang dan labu siam.',
      'Bumbui asam jawa, gula merah, dan garam, masak hingga matang.',
      'Koreksi rasa hingga seimbang asam, manis, dan asin.',
    ],
    tips: [
      'Masukkan sayuran bertahap sesuai tingkat kematangannya.',
      'Seimbangkan rasa asam dan manis untuk kesegaran maksimal.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'tumis-kangkung',
    name: 'Tumis Kangkung Terasi',
    category: 'rebusan',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Cah_kangkung_pedas.jpg?width=900',
    rating: 4.5,
    cookTime: 15,
    description:
      'Kangkung segar ditumis cepat dengan bumbu terasi pedas gurih, tetap hijau dan renyah. Praktis dan nikmat.',
    ingredients: [
      { item: 'Kangkung, siangi', amount: '2 ikat' },
      { item: 'Bawang merah, iris', amount: '5 siung' },
      { item: 'Bawang putih, iris', amount: '3 siung' },
      { item: 'Cabai rawit & merah', amount: 'secukupnya' },
      { item: 'Terasi', amount: '1 sdt' },
      { item: 'Saus tiram', amount: '1 sdm' },
      { item: 'Garam & gula', amount: 'secukupnya' },
    ],
    steps: [
      'Tumis bawang merah, bawang putih, dan cabai hingga harum.',
      'Masukkan terasi, aduk hingga matang dan wangi.',
      'Masukkan kangkung, aduk cepat dengan api besar.',
      'Tambahkan saus tiram, garam, dan gula.',
      'Aduk sebentar hingga kangkung layu namun tetap hijau, sajikan segera.',
    ],
    tips: [
      'Masak dengan api besar dan cepat agar kangkung tetap renyah dan hijau.',
      'Tambahkan sedikit air agar bumbu merata tanpa membuat kangkung lembek.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'gado-gado',
    name: 'Gado-Gado',
    category: 'rebusan',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Gado_gado.jpg?width=900',
    rating: 4.7,
    cookTime: 45,
    description:
      'Salad sayur rebus khas Indonesia dengan tahu, tempe, telur, dan lontong, disiram bumbu kacang gurih manis pedas.',
    ingredients: [
      { item: 'Kentang, kacang panjang, kol', amount: 'secukupnya' },
      { item: 'Tauge & bayam', amount: 'secukupnya' },
      { item: 'Tahu & tempe goreng', amount: 'secukupnya' },
      { item: 'Telur rebus', amount: '2 butir' },
      { item: 'Kacang tanah goreng', amount: '200 g' },
      { item: 'Gula merah & cabai', amount: 'secukupnya' },
      { item: 'Air asam jawa', amount: '1 sdm' },
    ],
    steps: [
      'Rebus semua sayuran secara terpisah hingga matang, tiriskan.',
      'Haluskan kacang tanah, cabai, dan gula merah.',
      'Encerkan bumbu kacang dengan air matang dan air asam jawa.',
      'Masak bumbu kacang sebentar hingga mengental dan harum.',
      'Tata sayuran, tahu, tempe, telur, dan lontong di piring.',
      'Siram dengan bumbu kacang, taburi bawang goreng dan kerupuk.',
    ],
    tips: [
      'Jangan merebus sayuran terlalu lama agar tetap renyah dan berwarna cerah.',
      'Atur kekentalan bumbu kacang sesuai selera saat menyiram.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'pecel-sayur',
    name: 'Pecel Sayur',
    category: 'rebusan',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Pecel_Hariadhi.JPG?width=900',
    rating: 4.6,
    cookTime: 35,
    description:
      'Aneka sayur rebus disiram sambal kacang pedas beraroma kencur dan daun jeruk. Sederhana, sehat, dan menggugah.',
    ingredients: [
      { item: 'Bayam, kacang panjang, tauge', amount: 'secukupnya' },
      { item: 'Kol & kemangi', amount: 'secukupnya' },
      { item: 'Kacang tanah goreng', amount: '200 g' },
      { item: 'Kencur', amount: '2 cm' },
      { item: 'Cabai rawit', amount: '6 buah' },
      { item: 'Gula merah & asam jawa', amount: 'secukupnya' },
      { item: 'Daun jeruk', amount: '2 lembar' },
    ],
    steps: [
      'Rebus semua sayuran hingga matang, tiriskan.',
      'Ulek kacang tanah, kencur, cabai, gula merah, dan daun jeruk.',
      'Tambahkan air asam jawa dan air matang hingga jadi sambal kental.',
      'Tata sayuran rebus di piring.',
      'Siram dengan sambal kacang, sajikan dengan rempeyek atau kerupuk.',
    ],
    tips: [
      'Kencur adalah kunci aroma khas sambal pecel — jangan dilewatkan.',
      'Sajikan sambal terpisah agar sayur tidak cepat layu.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'lalapan-rebus',
    name: 'Sayur Bening Bayam',
    category: 'rebusan',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Sayur_bening_atau_Gangan_manis.jpg?width=900',
    rating: 4.4,
    cookTime: 20,
    description:
      'Sup sayur bening ringan berisi bayam dan jagung manis, segar dengan kuah kunci temu dan rasa manis alami.',
    ingredients: [
      { item: 'Bayam, siangi', amount: '2 ikat' },
      { item: 'Jagung manis, pipil', amount: '1 buah' },
      { item: 'Bawang merah, iris', amount: '4 siung' },
      { item: 'Bawang putih, iris', amount: '2 siung' },
      { item: 'Temu kunci', amount: '2 ruas' },
      { item: 'Gula & garam', amount: 'secukupnya' },
      { item: 'Air', amount: '1 liter' },
    ],
    steps: [
      'Didihkan air bersama bawang merah, bawang putih, dan temu kunci.',
      'Masukkan jagung manis, masak hingga setengah matang.',
      'Tambahkan bayam, masak sebentar hingga layu.',
      'Bumbui gula dan garam, koreksi rasa.',
      'Angkat segera agar bayam tidak terlalu lembek, sajikan hangat.',
    ],
    tips: [
      'Jangan memasak bayam terlalu lama agar warnanya tetap hijau segar.',
      'Temu kunci memberi aroma khas sayur bening — gunakan jika tersedia.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },

  // ───────────────────────────── DESSERT ─────────────────────────────
  {
    id: 'es-cendol',
    name: 'Es Cendol',
    category: 'dessert',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Cendol_pulut.jpg?width=900',
    rating: 4.8,
    cookTime: 45,
    description:
      'Minuman segar dengan cendol hijau kenyal, santan gurih, dan gula merah cair manis legit. Pelepas dahaga khas Nusantara.',
    ingredients: [
      { item: 'Tepung beras', amount: '100 g' },
      { item: 'Tepung sagu', amount: '50 g' },
      { item: 'Air daun pandan & suji', amount: '400 ml' },
      { item: 'Santan', amount: '500 ml' },
      { item: 'Gula merah', amount: '250 g' },
      { item: 'Daun pandan', amount: '2 lembar' },
      { item: 'Es batu', amount: 'secukupnya' },
    ],
    steps: [
      'Masak tepung beras, sagu, dan air pandan-suji sambil diaduk hingga kental.',
      'Tekan adonan melalui cetakan cendol ke atas air es agar terbentuk butiran.',
      'Rebus gula merah dan daun pandan dengan sedikit air hingga jadi sirup, saring.',
      'Rebus santan dengan sedikit garam, dinginkan.',
      'Tata cendol di gelas, tuang santan, sirup gula merah, dan es batu.',
      'Sajikan dingin.',
    ],
    tips: [
      'Aduk adonan cendol terus agar tidak menggumpal saat dimasak.',
      'Gunakan air es di bawah cetakan agar cendol langsung set dan kenyal.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'klepon',
    name: 'Klepon',
    category: 'dessert',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Klepon_Khas_Tulungagung.jpg?width=900',
    rating: 4.7,
    cookTime: 40,
    description:
      'Bola ketan hijau pandan berisi gula merah cair yang meledak di mulut, dibalut kelapa parut gurih. Jajanan pasar legendaris.',
    ingredients: [
      { item: 'Tepung ketan', amount: '250 g' },
      { item: 'Air daun pandan & suji', amount: '180 ml' },
      { item: 'Gula merah, sisir', amount: '150 g' },
      { item: 'Kelapa parut', amount: '100 g' },
      { item: 'Garam', amount: 'sejumput' },
      { item: 'Daun pandan', amount: '1 lembar' },
    ],
    steps: [
      'Kukus kelapa parut dengan sejumput garam dan daun pandan, sisihkan.',
      'Campur tepung ketan dengan air pandan-suji hingga bisa dibentuk.',
      'Ambil sedikit adonan, pipihkan, isi dengan gula merah, bulatkan rapat.',
      'Rebus bola ketan dalam air mendidih hingga mengapung.',
      'Angkat, tiriskan, lalu gulingkan ke kelapa parut kukus.',
      'Sajikan klepon dalam keadaan hangat.',
    ],
    tips: [
      'Pastikan adonan menutup gula rapat agar tidak bocor saat direbus.',
      'Kukus kelapa dengan garam agar gurih dan tidak cepat basi.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'kolak-pisang',
    name: 'Kolak Pisang',
    category: 'dessert',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/JackfruitKolak.jpg?width=900',
    rating: 4.6,
    cookTime: 30,
    description:
      'Pisang dan ubi dimasak dalam kuah santan dan gula merah yang manis legit, harum daun pandan. Favorit saat berbuka puasa.',
    ingredients: [
      { item: 'Pisang kepok, potong', amount: '5 buah' },
      { item: 'Ubi jalar, potong dadu', amount: '200 g' },
      { item: 'Santan', amount: '700 ml' },
      { item: 'Gula merah', amount: '200 g' },
      { item: 'Daun pandan', amount: '2 lembar' },
      { item: 'Garam', amount: 'sejumput' },
    ],
    steps: [
      'Rebus gula merah dengan sedikit air dan daun pandan hingga larut, saring.',
      'Masukkan ubi jalar, masak hingga setengah empuk.',
      'Tambahkan pisang, masak hingga matang.',
      'Tuang santan dan sejumput garam, aduk perlahan.',
      'Masak hingga mendidih ringan, jaga agar santan tidak pecah.',
      'Sajikan hangat atau dingin dengan es.',
    ],
    tips: [
      'Masak ubi lebih dulu karena lebih lama empuk dibanding pisang.',
      'Aduk perlahan setelah santan masuk agar tidak pecah.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'dadar-gulung',
    name: 'Dadar Gulung',
    category: 'dessert',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Kue_dadar_gulung.JPG?width=900',
    rating: 4.6,
    cookTime: 45,
    description:
      'Kulit dadar hijau pandan yang lembut, digulung dengan isian kelapa parut dan gula merah (unti) yang manis gurih.',
    ingredients: [
      { item: 'Tepung terigu', amount: '150 g' },
      { item: 'Telur', amount: '1 butir' },
      { item: 'Santan', amount: '300 ml' },
      { item: 'Air daun pandan & suji', amount: '50 ml' },
      { item: 'Kelapa parut', amount: '150 g' },
      { item: 'Gula merah, sisir', amount: '120 g' },
      { item: 'Daun pandan', amount: '1 lembar' },
    ],
    steps: [
      'Buat unti: masak kelapa parut, gula merah, dan daun pandan hingga kalis, sisihkan.',
      'Campur terigu, telur, santan, dan air pandan-suji hingga jadi adonan kulit halus.',
      'Tuang tipis adonan ke wajan datar, masak hingga matang (jangan dibalik).',
      'Letakkan unti di atas kulit dadar.',
      'Gulung rapi seperti amplop.',
      'Sajikan dadar gulung sebagai kudapan manis.',
    ],
    tips: [
      'Saring adonan kulit agar mulus tanpa gumpalan.',
      'Gunakan wajan anti lengket dan api kecil agar kulit tidak sobek.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 'bubur-sumsum',
    name: 'Bubur Sumsum',
    category: 'dessert',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/SumsumPorridge.jpg?width=900',
    rating: 4.5,
    cookTime: 30,
    description:
      'Bubur tepung beras lembut dan gurih dari santan, disiram kuah gula merah (kinca) manis legit. Lembut dan menenangkan.',
    ingredients: [
      { item: 'Tepung beras', amount: '100 g' },
      { item: 'Santan', amount: '700 ml' },
      { item: 'Daun pandan', amount: '2 lembar' },
      { item: 'Garam', amount: '1/2 sdt' },
      { item: 'Gula merah', amount: '200 g' },
      { item: 'Air', amount: '150 ml' },
    ],
    steps: [
      'Larutkan tepung beras dengan sebagian santan hingga tidak menggumpal.',
      'Masak sisa santan dengan daun pandan dan garam hingga hangat.',
      'Tuang larutan tepung, aduk terus hingga mengental dan meletup-letup.',
      'Masak kinca: rebus gula merah dan air hingga larut, saring.',
      'Sajikan bubur sumsum dengan siraman kuah gula merah.',
    ],
    tips: [
      'Aduk terus tanpa henti agar bubur halus dan tidak menggumpal.',
      'Masak hingga benar-benar matang agar tidak terasa tepung mentah.',
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
]

// ── Helper ──
export const getRecipesByCategory = (categoryId) =>
  recipes.filter((r) => r.category === categoryId)

export const getRecipeById = (id) => recipes.find((r) => r.id === id)

export const searchRecipes = (query) => {
  const q = query.trim().toLowerCase()
  if (!q) return recipes
  return recipes.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.ingredients.some((i) => i.item.toLowerCase().includes(q)),
  )
}
