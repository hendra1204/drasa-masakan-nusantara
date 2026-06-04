// Daftar kategori masakan Nusantara.
// `icon` merujuk ke nama komponen lucide-react yang dipetakan di CategoryItem.
export const categories = [
  {
    id: 'nasi',
    name: 'Nasi',
    icon: 'Wheat',
    description: 'Aneka olahan nasi khas Nusantara, dari yang gurih hingga berempah.',
  },
  {
    id: 'daging',
    name: 'Daging',
    icon: 'Beef',
    description: 'Hidangan daging kaya bumbu, empuk, dan menggugah selera.',
  },
  {
    id: 'kuah',
    name: 'Kuah',
    icon: 'Soup',
    description: 'Sajian berkuah hangat yang menenangkan dan kaya rasa.',
  },
  {
    id: 'goreng',
    name: 'Goreng',
    icon: 'Flame',
    description: 'Gorengan renyah dan lauk garing favorit keluarga.',
  },
  {
    id: 'rebusan',
    name: 'Rebusan',
    icon: 'CookingPot',
    description: 'Masakan rebus dan tumis sayur yang sehat dan segar.',
  },
  {
    id: 'dessert',
    name: 'Dessert',
    icon: 'IceCream',
    description: 'Manisan dan jajanan tradisional penutup yang legit.',
  },
]

export const getCategoryById = (id) => categories.find((c) => c.id === id)
