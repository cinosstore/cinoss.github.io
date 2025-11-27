// =======================================
// DATA PRODUK DUMMY
// =======================================
// Dibuat 120 item untuk demonstrasi tepat 6 halaman (120/20 = 6)
const products = [
    { id: 1, name: 'Elzatta Hijab Jilbab Segiempat Scarf Polycotton Polos Obelia Samida', price: 'Rp 30.000', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rasb-m5me8cjluqjs78.webp', link: 'https://s.shopee.co.id/2B7KMWZJjg', terjual: '10RB+ terjual' },
{ id: 2, name: 'Mukena Traveling Terbaru Mini Pouc 2in1 Laser Cut Motif Bahan Katun Micro Premium Free Tasbih', price: 'Rp 47.000', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7ra0s-mcn2alecc8ccee.webp', link: 'https://s.shopee.co.id/20nuADZx4f', terjual: '2RB+ terjual' },
{ id: 3, name: 'Sarung WADIMOR Hitam Putih Polos Premium Original Dewasa Anak Grosir Kain Samping Tumpal Sholat Santri Junior Remaja Tanggung SMP Pria Laki Cowok Couple Ayah Jumbo Store Warna Abu Coklat Katun Motif Padang Harga Murah 100% Ori Official Terbaru Tahun 2025', price: 'Rp 65.998', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rasb-m3m5p8v5k15veb.webp', link: 'https://s.shopee.co.id/2VkAl8Y33m', terjual: '10RB+ terjual' },
{ id: 4, name: '𝗦𝘆𝗮𝗺𝘀𝗶𝗮𝗿 - [40 Warna] Jilbab / Hijab Instan Camila Jersey Premium Anak - Kerudung Jersey pastan viral terbaik', price: 'Rp 11.731', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/sg-11134201-23020-wq1xjkbmytnv7c.webp', link: 'https://s.shopee.co.id/2LQkYpYgOl', terjual: '10RB+ terjual' },
{ id: 5, name: 'Hijab Segi Empat Paris Jadul By VARISHA Jilbab Warna Terlaris Kekinian Soft Colour', price: 'Rp 15.749', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rbk2-m6qauuaoihkccf.webp', link: 'https://s.shopee.co.id/BMFyqgvnM', terjual: '10RB+ terjual' },
{ id: 6, name: 'Jumuna - Mukena Dewasa Premium Silk Lasercut Beatrix', price: 'Rp 94.905', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rasj-m1z4thkq7rbd6d.webp', link: 'https://s.shopee.co.id/12pmXhZ8L', terjual: '2RB+ terjual' },
{ id: 7, name: 'Baju Koko Bordir Pria Lengan Panjang Pendek Dewasa Muslim New Casual Baju Koko Pria Katun', price: 'Rp 60.000', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-8224p-mgvydnzwdrf028.webp', link: 'https://s.shopee.co.id/Vz6NSff7S', terjual: '3RB+ terjual' },
{ id: 8, name: 'Mooi Dress Anak Gamis Anak Perempuan Raya Collection Namyra Dress', price: 'Rp 189.000', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rbkc-m68199d3xq54d9.webp', link: 'https://s.shopee.co.id/LfgB9gISR', terjual: '27 terjual' },
{ id: 9, name: 'HIJAB INSTAN BERGO HUMA BAHAN KAOS RAYON COOLTECH MELEYOT PASHMINA TOP BISA EMPAT MODEL SIZE M', price: 'Rp 39.796', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7ra0n-mdr7w51tywtw8e.webp', link: 'https://s.shopee.co.id/qbwm4eORY', terjual: '10RB+ terjual' },
{ id: 10, name: 'Mukena Jumbo Dewasa Khadijah Katun Premium Full Bordir Cantik', price: 'Rp 52.800', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rbk9-m8wo3luu425ped.webp', link: 'https://s.shopee.co.id/gIWZlf1mX', terjual: '10RB+ terjual' },
{ id: 11, name: 'HIJAB SEGITIGA INSTAN JERSEY|| SEGITIGA INSTAN JERSEY|| JILBAB SEGITIGA INSTAN JERSEY', price: 'Rp 20.880', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/sg-11134201-23020-1745an7pyanv92.webp', link: 'https://s.shopee.co.id/1BEnAgd7le', terjual: '10RB+ terjual' },
{ id: 12, name: 'Hijab Segitiga Instan Anak (0-4th) Spandex Jersey Premium I CAMILA I Pashmina Instan Anak', price: 'Rp 12.550', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/sg-11134201-22120-0ueb85mcbmlv71.webp', link: 'https://s.shopee.co.id/10vMyNdl6d', terjual: '82 terjual' },
{ id: 13, name: '𝗦𝘆𝗮𝗺𝘀𝗶𝗮𝗿 - [35 Warna] Jilbab Hijab Segitiga Setia Instan Jersey Premium / Hijab Jersey premium setia / kerudung Segi tiga segi3 3', price: 'Rp 14.900', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/565bde9b9274e7e6cf5e2b9bfc9b45ee.webp', link: 'https://s.shopee.co.id/4AsOkCRhgG', terjual: '10RB+ terjual' },
{ id: 14, name: 'Sajadah Turki Premium Tebal / Sejadah antislip bentuk Kubah 70x110cm', price: 'Rp 50.560', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7r98v-lm77ga0cku5na8.webp', link: 'https://s.shopee.co.id/40YyXtSL1F', terjual: '9RB+ terjual' },
{ id: 15, name: 'Pashmina Kaos Rayon | Pashmina Oman (Turkey Shawl)', price: 'Rp 35.500', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rask-m1pt3cbdk2pi90.webp', link: 'https://s.shopee.co.id/4VVF8oQR0M', terjual: '1RB+ terjual' },
{ id: 16, name: 'Mooi Adam Koko Set Setelan Koko Anak Raya Collection', price: 'Rp 129.000', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rasg-m4uo8nai400633.webp', link: 'https://s.shopee.co.id/4LBowVR4LL', terjual: '10RB+ terjual' },
{ id: 17, name: 'KENAN - Clara Instan Hijab Daily Bergo Nonpad Size M', price: 'Rp 29.999', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-8224w-mhcun1ung7bg00.webp', link: 'https://s.shopee.co.id/4q85XQPAKS', terjual: '10RB+ terjual' },
{ id: 18, name: 'Mukena Dewasa SAFIRA | Mukenah Katun Motif Premium Jumbo Mewah', price: 'Rp 58.000', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-81ztq-mf4tumrr6uq2ba.webp', link: 'https://s.shopee.co.id/4fofL7PnfR', terjual: '10RB+ terjual' },
{ id: 19, name: 'Gamis Mecca Abaya Set Kerudung Gamis Syari Terbaru Bahan Jersey Premium Abaya Umroh Busui Friendly', price: 'Rp 125.000', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7r98u-lwsauxjb7j1a2d.webp', link: 'https://s.shopee.co.id/5Akvw2NteY', terjual: '1RB+ terjual' },
{ id: 20, name: 'Jilbab Instan Anak Jersey Premium I Kerudung Anak Sakinah Pinguin Jersey By Shamira', price: 'Rp 16.999', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7qukw-ljp4o2dimt1b71.webp', link: 'https://s.shopee.co.id/50RVjjOWzX', terjual: '10RB+ terjual' },
{ id: 21, name: 'Hijab segiempat Paris premium/jadul | Redrose | varisha | Azara Paris jadul', price: 'Rp 16.944', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rash-m55frnzt8npy02.webp', link: 'https://s.shopee.co.id/4VVFApWrWz', terjual: '10RB+ terjual' },
{ id: 22, name: 'Full Set Mukena Travel Coquette Bordir Pita Parasut Korea Premium 2in1 + Sajadah Traveling Kashmeer', price: 'Rp 102.700', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rbk0-m78ysdfwaj6d36.webp', link: 'https://s.shopee.co.id/40YyZuYlXu', terjual: '10RB+ terjual' },
{ id: 23, name: 'BYDIANAFZ | ALENA DRESS PART 1,5,6,7,8,9 | GAMIS RAYON PREMIUM | GAMIS MUSLIMAH BUSUI', price: 'Rp 199.900', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rbk6-m6gay7ouxibt8a.webp', link: 'https://s.shopee.co.id/4AsOmDY8Cx', terjual: '7RB+ terjual' },
{ id: 24, name: 'Hijab Bergo Hamidah Jersey Alika Jilbab Sekolah Pinguin Anak By Kalishaofficial', price: 'Rp 14.900', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rbk8-mav0y2ue0ie64f.webp', link: 'https://s.shopee.co.id/50RVlkUxW8', terjual: '10RB+ terjual' },
{ id: 25, name: 'KENAN - Pastel Instan Hijab Daily Bergo Nonpad Size L', price: 'Rp 36.999', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-8224t-mgdftrg4oaoce0.webp', link: 'https://s.shopee.co.id/5Akvy3UKBB', terjual: '10RB+ terjual' },
{ id: 26, name: 'Skylumba Tasbih Digital Smart Ring Zikr Ring Tasbeeh Counter Cincin Digital Display &amp; Bluetooth SR01', price: 'Rp 107.990', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7ra0s-mdlnprxl6n6346.webp', link: 'https://s.shopee.co.id/4fofN8WEC6', terjual: '10RB+ terjual' },
{ id: 27, name: 'KENAN - Dzevada Instan Daily ( Hijab Bergo Jersey Size M )', price: 'Rp 31.999', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-81zth-mf988sk9oyz3ec.webp', link: 'https://s.shopee.co.id/4q85ZRVar9', terjual: '8RB+ terjual' },
{ id: 28, name: 'Alika Hijab Instan Anak Kerudung Sekolah Anak Bergo Anak 4 - 9 Tahun Jilbab Pinguin Anak Sekolah', price: 'Rp 15.900', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rbkd-mav0y2ue1wym6d.webp', link: 'https://s.shopee.co.id/30gRO4cZZo', terjual: '10RB+ terjual' },
{ id: 29, name: 'Ciput Kaos Premium Inner Basic Arab - Dalaman Hijab', price: 'Rp 3.999', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134211-7r98p-lrnx26x3mm2c03.webp', link: 'https://s.shopee.co.id/3AzraNbwEr', terjual: '10RB+ terjual' },
{ id: 30, name: 'Mukena Dewasa Silk Daily Resleting Dagu 2in1 New Series Premium', price: 'Rp 134.300', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7r98p-lxkvsh5tyfi551.webp', link: 'https://s.shopee.co.id/2g3azSdqFm', terjual: '10RB+ terjual' },
{ id: 31, name: 'Pashmina Kaos Rayon Basic by Sfgiandra', price: 'Rp 48.800', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rasl-m55dxc37nha830.webp', link: 'https://s.shopee.co.id/2qN1BldCup', terjual: '1RB+ terjual' },
{ id: 32, name: 'Viloralove Kerudung Sekolah Warna Baru 2022 Adem Nyaman', price: 'Rp 29.450', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7r992-lowdskcjwgvndd.webp', link: 'https://s.shopee.co.id/3fw8BIa2E0', terjual: '10RB+ terjual' },
{ id: 33, name: 'KENAN - Lana Instan Bergo Daily Hijab Size L', price: 'Rp 35.738', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rasb-m3u0u73a6vh003.webp', link: 'https://s.shopee.co.id/3qFYNbZOt3', terjual: '10RB+ terjual' },
{ id: 34, name: 'Sajadah Turki Fashion Muslim 70×110 Beludru Premium Tebal Anti-Slip Nyaman Dipakai Sehari-hari', price: 'Rp 54.200', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/sg-11134201-7rdwx-mdbg60vvfo0026.webp', link: 'https://s.shopee.co.id/3LJHmgbIty', terjual: '10RB+ terjual' },
{ id: 35, name: 'Pashmina Kaos Turkey Bahan Cotton Rayon | Pashmina kaos bahan adem, lembut dan ringan | Pashmina Kaos Jasmine', price: 'Rp 56.600', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7r98u-lnpiwrths68641.webp', link: 'https://s.shopee.co.id/3VchyzafZ1', terjual: '10RB+ terjual' },
{ id: 36, name: 'Jilbab Sport Hijab Instant Anak Jilbab Anak Instan Jersey Premium', price: 'Rp 15.246', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-8224u-mg1td996eyhbfe.webp', link: 'https://s.shopee.co.id/1gB3ncheHg', terjual: '10RB+ terjual' },
{ id: 37, name: 'JILBAB KHIMAR JUMBO/HIJAB PED ANTEM/INSTAN BERGO SYARI/JILBAB BAGUS MURAH', price: 'Rp 19.250', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/09f7a9d8fd083b285a351281ea6a52bc.webp', link: 'https://s.shopee.co.id/1qUTzvh0wj', terjual: '10RB+ terjual' },
{ id: 38, name: 'Mukena Dewasa Jatuh Silk 2in1 Laser Cut Motif Terbaru', price: 'Rp 136.369', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7ra0j-mc9ft79icz23c5.webp', link: 'https://s.shopee.co.id/1LYDP0iuxe', terjual: '10RB+ terjual' },
{ id: 39, name: 'HIJAB JILBAB KERUDUNG PASHMINA INSTAN OVAL JERSEY', price: 'Rp 34.650', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rasf-m5ba22u7hxig22.webp', link: 'https://s.shopee.co.id/1VrdbJiHch', terjual: '10RB+ terjual' },
{ id: 40, name: '30+ WARNA (CAMILA) Pashtan Anak Camila / Pashmina Instan Anak jersey', price: 'Rp 13.999', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7r992-lpamp8dqna0jaa.webp', link: 'https://s.shopee.co.id/2LQkaqf6vs', terjual: '669 terjual' },
{ id: 41, name: 'Ciput Kaos Rayon Premium / Inner Basic Turkey Premium', price: 'Rp 10.000', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/a3c78e8d282029c47995008a0d450075.webp', link: 'https://s.shopee.co.id/BMG1bLyiO', terjual: '10RB+ terjual' },
{ id: 42, name: '[SAJADAH COUPLE LOVE] KUBAH TRAVEL/ CUSTOM INISIAL NAMA', price: 'Rp 155.000', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-81zto-mf0ws0adyarwa3.webp', link: 'https://s.shopee.co.id/12ppIMc3N', terjual: '10RB+ terjual' },
{ id: 43, name: 'KENAN - Lana Instan Hijab Bergo Daily Size L', price: 'Rp 36.999', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-81zth-metowvoqk4xw91.webp', link: 'https://s.shopee.co.id/Vz6QDKi2U', terjual: '752 terjual' },
{ id: 44, name: 'Hijab Bergo Jersey Hamidah / Bergo Jersey menutup dada / Hijab instan jersey Sarah / bergo sport jersey', price: 'Rp 9.999', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-81ztc-mf4roq6vnxftfb.webp', link: 'https://s.shopee.co.id/LfgDuLLNT', terjual: '10RB+ terjual' },
{ id: 45, name: 'BERGO INSTAN JERSEY PREMIUM/ HIJAB INSTAN BERGO PENGUIN NON PET JERSEY', price: 'Rp 19.200', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7r98w-lnmpdt637bb5ff.webp', link: 'https://s.shopee.co.id/qbwopJRMa', terjual: '10RB+ terjual' },
{ id: 46, name: 'ALFUTUH - Mukena Travelling Mini Pouch Parasut Korea Premium Motif LaserCut Tas Bulat', price: 'Rp 83.600', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-81ztn-mfnnzpt2ch6ye2.webp', link: 'https://s.shopee.co.id/gIWcWK4hZ', terjual: '10RB+ terjual' },
{ id: 47, name: 'hijab segiempat harga grosir paris jadul 𝐎𝐑𝐈 𝐕𝐀𝐑𝐈𝐒𝐇𝐀', price: 'Rp 16.890', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rbk6-mb00vpq5cjncaf.webp', link: 'https://s.shopee.co.id/1BEnDRIAgg', terjual: '1RB+ terjual' },
{ id: 48, name: 'Hijab Segi Empat Motif /Kerudung Voal Premium | Jilbab Voal Motip terlaris hijab segi tiga jilbab segi4 lasercut hijab deenay kerudung paris hijab instan dan sport', price: 'Rp 22.400', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7r98x-lzhjc95vvyct82.webp', link: 'https://s.shopee.co.id/10vN18Io1f', terjual: '10RB+ terjual' },
{ id: 49, name: 'COZYOU - Natalia Pashmina Kaos Rayon Cool Tech Adem Flowy Stretch Premium', price: 'Rp 33.550', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7r98y-lr47to24agxgc3.webp', link: 'https://s.shopee.co.id/9KaUwRn57I', terjual: '10RB+ terjual' },
{ id: 50, name: 'ALFUTUH - Mukena Mini Pouch Terkecil Parasut Premium Korea Daily Lasercut Travel Free Gantungan Sajadah', price: 'Rp 69.900', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rbkd-ma83uyn6ryao40.webp', link: 'https://s.shopee.co.id/9Utv8kmRmL', terjual: '10RB+ terjual' },
{ id: 51, name: 'KENAN - Dzevada Instan Bergo Daily Hijab Size M', price: 'Rp 25.999', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-81zte-metdo14uygw3ca.webp', link: 'https://s.shopee.co.id/9fDLL3loRO', terjual: '10RB+ terjual' },
{ id: 52, name: 'Aurellie Pashmina Kaos Meleyot Jersey Premium', price: 'Rp 22.900', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rasi-m5qxc5totknn85.webp', link: 'https://s.shopee.co.id/9pWlXMlB6R', terjual: '10RB+ terjual' },
{ id: 53, name: 'GR OVERSIZED / ATASAN BLOUSE JUMBO LD 130 BABYTERRY PREMIUM SR300', price: 'Rp 29.445', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/sg-11134201-22100-itjhco13l4iv9e.webp', link: 'https://s.shopee.co.id/9zqBjfkXlU', terjual: '10RB+ terjual' },
{ id: 54, name: 'BeachCoco Topi Visor Haji Umroh Putih Katun Nyaman Lipat Praktis Tepi Lebar', price: 'Rp 69.991', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-81ztf-meh0gycv6l8hf5.webp', link: 'https://s.shopee.co.id/AA9bvyjuQX', terjual: '10RB+ terjual' },
{ id: 55, name: 'PROMO!!!!HIJAB BERGO HAMIDAH INSTAN SIZE M LABEL BESI by SN HIJAB', price: 'Rp 10.599', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7r98s-lxbd8omr0lu54e.webp', link: 'https://s.shopee.co.id/AKT28HjH5a', terjual: '749 terjual' },
{ id: 56, name: 'KENAN - Dzevada Instan ( Hijab Bergo Daily Size M )', price: 'Rp 27.900', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/fff21636115ac56d2fe1882cdbd82ffb.webp', link: 'https://s.shopee.co.id/AUmSKaidkd', terjual: '10RB+ terjual' },
{ id: 57, name: 'SHEEVA - BERGO YURA RAYON COOLTECH Hijab Malay Instan Lembut Nyaman Cantik Panjang dengan 2 Baris Jahitan Tepi - Stretch', price: 'Rp 37.240', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134201-8224y-mgftx1jatte1ad.webp', link: 'https://s.shopee.co.id/8057Lzs9pA', terjual: '10RB+ terjual' },
{ id: 58, name: 'SOFEEYA - FREYA SERIES Sajadah Travel Anti Slip Premium Cocok untuk Souvenir Tahlilan, Oleh-Oleh Umroh &amp; Haji', price: 'Rp 61.898', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7ra0n-mbeynbsbhw8bfd.webp', link: 'https://s.shopee.co.id/8AOXYIrWUD', terjual: '10RB+ terjual' },
{ id: 59, name: 'Pashmina Rayon Cool Tech Ranaya Flowy Adem', price: 'Rp 39.499', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7r990-ln5pyoqb91n3d1.webp', link: 'https://s.shopee.co.id/8Khxkbqt9G', terjual: '10RB+ terjual' },
{ id: 60, name: 'RIFANYHIJAB Bella Square Pollycotton Premium Segiempat', price: 'Rp 13.900', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/9809f370e3ac4af89be7a27f05ed1406.webp', link: 'https://s.shopee.co.id/8V1NwuqFoJ', terjual: '10RB+ terjual' },
{ id: 61, name: 'SF - hijab instan bergo daily Azalea Size L', price: 'Rp 23.900', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-8224q-mh8kabxny1otf7.webp', link: 'https://s.shopee.co.id/6pt9yzYSIx', terjual: '10RB+ terjual' },
{ id: 62, name: 'Mukena Terusan Mini Travel Motif 2in1 Mini Pouch Parasut Korea Premium Bahan Adem Lembut Free Sejadah', price: 'Rp 98.000', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7ras9-m40o51x1cj9med.webp', link: 'https://s.shopee.co.id/6KwtO4aMJs', terjual: '1RB+ terjual' },
{ id: 63, name: 'Kalisha - Jilbab Instan Kerudung Bergo Zaida Hamidah Hijab Instan Malay Jilbab Non Pet Jersey Daily', price: 'Rp 20.100', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7r98s-lstkeif2ajy12d.webp', link: 'https://s.shopee.co.id/6VGJaNZiyv', terjual: '1RB+ terjual' },
{ id: 64, name: 'Hijab Segiempat Voal Motif By Dinnalulhijab WITH POUCH', price: 'Rp 32.500', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-81zth-mfnowg1gr5e556.webp', link: 'https://s.shopee.co.id/60K2zSbczq', terjual: '6RB+ terjual' },
{ id: 65, name: 'Jilbab bergo Hamidah Jersey / Hijab Jersey / jilbab sport / Hijab Instan Jersey Pinguin', price: 'Rp 15.579', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/acda645db27da6f76af4c90e550592fc.webp', link: 'https://s.shopee.co.id/6AdTBlazet', terjual: '10RB+ terjual' },
{ id: 66, name: 'Mukena Sukki Series | Mukena Traveling Medium Pouch Motif | Mukena 2in1 Motif Resleting Dagu', price: 'Rp 51.000', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7r98q-lsrq6r16d7bdfa.webp', link: 'https://s.shopee.co.id/5fhCaqctfo', terjual: '1RB+ terjual' },
{ id: 67, name: 'Kinanthi Tunik (Hanya Tunik Saja) - (PRE ORDER)', price: 'Rp 115.000', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7ra0m-mbuunqvirdd084.webp', link: 'https://s.shopee.co.id/5q0cn9cGKr', terjual: '1RB+ terjual' },
{ id: 68, name: 'Part 2 Basic Voal UMAMA Dan Paris Premium Tersedia 100+ Warna Terlengkap | Jilbab Segiempat Voal Paris Premium Tegak Tidak Licin', price: 'Rp 21.900', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/4c146d02cb0991154127e68ae959b688.webp', link: 'https://s.shopee.co.id/5L4MCEeALm', terjual: '10RB+ terjual' },
{ id: 69, name: 'ZIYA Pashmina Ceruti Pashmina Ceruty Babydoll Premium 180x75 cm', price: 'Rp 32.775', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7ra0i-mcfpfne6mlaff2.webp', link: 'https://s.shopee.co.id/5VNmOXdX0p', terjual: '10RB+ terjual' },
{ id: 70, name: 'Sajadah Turki Rajut Travel 10 pcs Model Terbaru Motif Daun Rumbai Nyaman Mewah', price: 'Rp 218.000', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-81ztc-mf2dt6hskxs94d.webp', link: 'https://s.shopee.co.id/AKT29QL8Cm', terjual: '10RB+ terjual' },
{ id: 71, name: 'PARIS VOAL JAHIT TEPI FULL PREMIUM TANPA LABEL', price: 'Rp 22.250', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rbkc-m9h5vbi2t84ef9.webp', link: 'https://s.shopee.co.id/AUmSLjKUrp', terjual: '421 terjual' },
{ id: 72, name: 'Dhinda Hijab - Bergo Non Pet Antem Jersey Ity Size M', price: 'Rp 31.899', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7ra0h-mcj6xx5mounrbc.webp', link: 'https://s.shopee.co.id/9zqBkoMOsk', terjual: '10RB+ terjual' },
{ id: 73, name: 'Hijab Segi Empat Paris Premium Jahit Tepi Anti Letoy | Segiempat Polos AL MAHIRA', price: 'Rp 22.999', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-23010-c0ibgk0l6umv7b.webp', link: 'https://s.shopee.co.id/AA9bx7LlXn', terjual: '10RB+ terjual' },
{ id: 74, name: 'BELIMUKENA PREMIUM - Mukena Dewasa Microtex 2in1 Motif', price: 'Rp 72.900', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rbk9-m7iwv2xangue29.webp', link: 'https://s.shopee.co.id/9fDLMCNfYi', terjual: '10RB+ terjual' },
{ id: 75, name: 'Ciput Turki Cepol Full Renda Brukat / Inner Bahan Kaos Pe Premium', price: 'Rp 10.750', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134201-7qul6-lf0m0w715gzh00.webp', link: 'https://s.shopee.co.id/9pWlYVN2Dl', terjual: '210 terjual' },
{ id: 76, name: 'KENAN - Segiempat Hijab Instan Jersey Rayon (Tirany)', price: 'Rp 27.999', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rbk0-m667jn6c7o8yd7.webp', link: 'https://s.shopee.co.id/9KaUxaOwEg', terjual: '10RB+ terjual' },
{ id: 77, name: 'HIJAB SEGI EMPAT VOAL PREMIUM MOTIP LASER CUT', price: 'Rp 24.500', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/fcac4345c8195a5546acf134dcb883ef.webp', link: 'https://s.shopee.co.id/9Utv9tOItj', terjual: '10RB+ terjual' },
{ id: 78, name: 'Jumuna - (Free Sajadah) Mukena 2In1 Travel Mini Parasut Motif Sheryl', price: 'Rp 139.900', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7rasm-m5jkj4yek9hie0.webp', link: 'https://s.shopee.co.id/8zxeYyQCue', terjual: '10RB+ terjual' },
{ id: 79, name: 'Jilbab Instan Pinguin Non Ped / Syiria Menutup Perut /Jilbab Instan/Bergo Sport Zaida Size S M L', price: 'Rp 10.329', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/id-11134207-7ra0r-mcdfonza2nk522.webp', link: 'https://s.shopee.co.id/9AH4lHPZZh', terjual: '10RB+ terjual' },
{ id: 80, name: 'Termurah kaos kaki jempol nilon wanita motif polos muslimah dewasa telapak hitam', price: 'Rp 6.099', category: 'fashion-muslim', image: 'https://down-ws-id.img.susercontent.com/054c221ab5afeb7897ac4d700d887e16.webp', link: 'https://s.shopee.co.id/8fKoAMRTac', terjual: '10RB+ terjual' },
{ id: 81, name: 'Hijab Segi Empat Paris Premium Jahit Tepi Anti Letoy | Segiempat Polos AL MAHIRA', price: 'Rp 22.999', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-23010-c0ibgk0l6umv7b.webp', link: 'https://s.shopee.co.id/12soxWYVO', terjual: '10RB+ terjual' },
{ id: 82, name: 'KENAN - Daily Yoga Instan Hijab Bergo Size S', price: 'Rp 26.999', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-81ztc-metnd8k6vvnpcf.webp', link: 'https://s.shopee.co.id/BMJ1GVvAR', terjual: '10RB+ terjual' },
{ id: 83, name: 'Mukena Terusan Mini Travel Motif 2in1 Mini Pouch Parasut Korea Premium Bahan Adem Lembut Free Sejadah', price: 'Rp 98.986', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7ras9-m40o51x1cj9med.webp', link: 'https://s.shopee.co.id/10vQ0nSkTc', terjual: '1RB+ terjual' },
{ id: 84, name: 'ZIYA Pashmina Ceruty Babydoll Premium Pashmina Ceruti 180x75 cm', price: 'Rp 34.500', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7ra0i-mcfpfne6mlaff2.webp', link: 'https://s.shopee.co.id/1BEqD6S78f', terjual: '10RB+ terjual' },
{ id: 85, name: 'Jilbab Instan Pinguin Non Ped / Syiria Menutup Perut /Jilbab Instan/Bergo Sport Zaida Size S M L', price: 'Rp 13.999', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7ra0r-mcdfonza2nk522.webp', link: 'https://s.shopee.co.id/gIZcBU19a', terjual: '10RB+ terjual' },
{ id: 86, name: 'Pashmina Airflow Premium Sattka / Adem Lentur Ringan', price: 'Rp 51.731', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7r98y-luaez45zdrij4b.webp', link: 'https://s.shopee.co.id/qbzoUTNod', terjual: '10RB+ terjual' },
{ id: 87, name: 'Nooroutfit | Mukena Traveling Bahan Katun Micro Mini Pouch Motif 2in1 Laser Cut', price: 'Rp 48.995', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7rbkd-m97bsawakhoy67.webp', link: 'https://s.shopee.co.id/1gB6o1QD7o', terjual: '3RB+ terjual' },
{ id: 88, name: 'Kalisha - Jilbab Instan Kerudung Bergo Zaida Hamidah Hijab Instan Malay Jilbab Non Pet Jersey Daily', price: 'Rp 17.900', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7r98s-lstkeif2ajy12d.webp', link: 'https://s.shopee.co.id/1qUX0KPZmr', terjual: '10RB+ terjual' },
{ id: 89, name: '(Xora) Isaura Hijab - Hijab Instan Non Pad Kerudung Wanita', price: 'Rp 34.900', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-8224v-mgt24ppknpcd4e.webp', link: 'https://s.shopee.co.id/1LYGPPRTnm', terjual: '3RB+ terjual' },
{ id: 90, name: 'Jilbab BERGO maryam instan diamond', price: 'Rp 22.000', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/17da369de5eb78a90b2d5c69f4670fc9.webp', link: 'https://s.shopee.co.id/1VrgbiQqSp', terjual: '10RB+ terjual' },
{ id: 91, name: 'BELIMUKENA PREMIUM - Mukena Dewasa Microtex 2in1 Motif', price: 'Rp 75.900', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7rbk9-m7iwv2xangue29.webp', link: 'https://s.shopee.co.id/2LQnbFNfm0', terjual: '10RB+ terjual' },
{ id: 92, name: '(Xora) Haneen Viscose Rayon Size XL Syari - Hijab Malay Kerudung Wanita Muslim Instan Daily Malay Non Pad', price: 'Rp 69.875', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-82250-mgir9lqyhez378.webp', link: 'https://s.shopee.co.id/2VkDnYN2R3', terjual: '935 terjual' },
{ id: 93, name: 'Ciput Turki Cepol Full Renda Brukat / Inner Bahan Kaos Pe Premium', price: 'Rp 10.750', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134201-7qul6-lf0m0w715gzh00.webp', link: 'https://s.shopee.co.id/20nxCdOwRy', terjual: '10RB+ terjual' },
{ id: 94, name: 'Termurah kaos kaki jempol nilon wanita motif polos muslimah dewasa telapak hitam', price: 'Rp 6.099', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/054c221ab5afeb7897ac4d700d887e16.webp', link: 'https://s.shopee.co.id/2B7NOwOJ71', terjual: '10RB+ terjual' },
{ id: 95, name: 'Sajadah Turki Rajut Travel 10 pcs Model Terbaru Motif Daun Rumbai Nyaman Mewah', price: 'Rp 218.000', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-81ztc-mf2dt6hskxs94d.webp', link: 'https://s.shopee.co.id/8Ki0kH0pbE', terjual: '2RB+ terjual' },
{ id: 96, name: 'KENAN - Segiempat Hijab Instan Jersey Rayon (Tirany)', price: 'Rp 27.999', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7rbk0-m667jn6c7o8yd7.webp', link: 'https://s.shopee.co.id/8V1Qwa0CGH', terjual: '10RB+ terjual' },
{ id: 97, name: 'HIJAB SEGI EMPAT INSTAN 2 LAYER PLUS INNER 2IN1 | SEGITIGA INSTAN INNER 2IN1 | CERUTY BABYDOLL 120CM X 120CM', price: 'Rp 96.900', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7r98v-lsh6vynj0md0b0.webp', link: 'https://s.shopee.co.id/805ALf26HC', terjual: '10RB+ terjual' },
{ id: 98, name: 'Kerudung Segiempat Polos BELLA SQUARE Hijab Pollycotton Jilbab Bela Grosir Murah Part 1 "Full Warna"', price: 'Rp 7.616', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/sg-11134201-22120-wybkdxq4bskv2b.webp', link: 'https://s.shopee.co.id/8AOaXy1SwF', terjual: '10RB+ terjual' },
{ id: 99, name: 'Mukena Sukki Series | Mukena Traveling Medium Pouch Motif | Mukena 2in1 Motif Resleting Dagu', price: 'Rp 51.000', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7r98q-lsrq6r16d7bdfa.webp', link: 'https://s.shopee.co.id/8zxhXUyIFQ', terjual: '10RB+ terjual' },
{ id: 100, name: 'Hijab CRIA non pet size M premium jersey daily hijab', price: 'Rp 16.999', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7r98o-lsn2h55rh87hdc.webp', link: 'https://s.shopee.co.id/9AH7jnxeuT', terjual: '10RB+ terjual' },
{ id: 101, name: 'Gamis polos jersey | Dress Mayung | dress panjang | daleman wanita | iner dress', price: 'Rp 75.000', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7r992-lqwmwv3d2rec09.webp', link: 'https://s.shopee.co.id/40Z1avah7s', terjual: '10RB+ terjual' },
{ id: 102, name: 'HIJAB DINAS POLWAN/PNS Bahan Sepandek Premium GRAMASI 200/180.GM', price: 'Rp 21.000', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7ra0o-mdefaqp7iybg5d.webp', link: 'https://s.shopee.co.id/4AsRnEa3mv', terjual: '8RB+ terjual' },
{ id: 103, name: 'Jqvitek Smart Ring Zikir Cincin Tasbih Digital LED Display Bluetooth &amp; Tahan Air - SR01', price: 'Rp 113.990', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-8224w-mfugxpsa5lvt36.webp', link: 'https://s.shopee.co.id/4LBrzXZQRy', terjual: '784 terjual' },
{ id: 104, name: 'HIJAB BERGO Hamidah Instan SIZE M LABEL BESI BY SN Hijab', price: 'Rp 10.599', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7rask-m23fgavulztc0c.webp', link: 'https://s.shopee.co.id/4VVIBqYn71', terjual: '10RB+ terjual' },
{ id: 105, name: 'Pashmina Inner Ceruty Babydoll/Hijab Pashmina Inner Ceruti/Pasmina Instan Inner Ceruti', price: 'Rp 29.999', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/896790078470c24f9b8c62fe414742cc.webp', link: 'https://s.shopee.co.id/3LJKnhdETo', terjual: '10RB+ terjual' },
{ id: 106, name: 'HIJAB SEGIEMPAT PARIS JADUL / Varisha / redrose', price: 'Rp 16.999', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7rbk9-malgcmtp0i23c6.webp', link: 'https://s.shopee.co.id/3Vcl00cb8r', terjual: '10RB+ terjual' },
{ id: 107, name: 'SAJADAH KUBAH FLOWER JUMBO THREEMSTORE', price: 'Rp 143.981', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7rbkb-m8abvksagjrl32.webp', link: 'https://s.shopee.co.id/3fwBCJbxnu', terjual: '776 terjual' },
{ id: 108, name: 'Tsurayya - Khimar Jema Nonped Bahan Mazen Anti UV by Sultan Free Cadar Tali', price: 'Rp 204.000', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7r98o-ly9j0goazlrc70.webp', link: 'https://s.shopee.co.id/3qFbOcbKSx', terjual: '10RB+ terjual' },
{ id: 109, name: 'RIFANYHIJAB Bella Square Pollycotton Premium Segiempat Warna Baru', price: 'Rp 17.800', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-81ztl-mein7v1va4g0ca.webp', link: 'https://s.shopee.co.id/2g3e0Tflpk', terjual: '10RB+ terjual' },
{ id: 110, name: 'RASYUKA - Halwa Hijab Syari - Segi Empat Oval Polycotton size 120,130,140', price: 'Rp 54.600', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-81zti-meaxmmjlavpdcf.webp', link: 'https://s.shopee.co.id/2qN4Cmf8Un', terjual: '10RB+ terjual' },
{ id: 111, name: 'Alfarizi Mukena Dewasa Traveling Motif Terbaru Syakilla Dahi Kerut Resleting 2in1 Laser Cut', price: 'Rp 46.899', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134211-7rasg-m50xtezkfbtk77.webp', link: 'https://s.shopee.co.id/30gUP5eV9q', terjual: '3RB+ terjual' },
{ id: 112, name: 'msyu™ Part 2 Jilbab Bergo Instan / Jilbab Instan / Jilbab Sport / Bergo Sport Size S M', price: 'Rp 11.599', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7rbk7-m89x1z8zafpe20.webp', link: 'https://s.shopee.co.id/3AzubOdrot', terjual: '10RB+ terjual' },
{ id: 113, name: 'DRESS SERUT SATIN TALI - GAMIS SERUT DRESS SILK KONDANGAN - BAJU KONDANGN PUSAT BEALLY COLLECTION', price: 'Rp 69.999', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7r98r-lqahv2328cz688.webp', link: 'https://s.shopee.co.id/20nxDFiJBg', terjual: '3RB+ terjual' },
{ id: 114, name: '50+TERLENGKAP HIJAB BASIC VOAL UMAMA SCARF / PARIS PREMIUM / PARIS BASIC / BABY VOAL', price: 'Rp 22.769', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/1cc18ba6833de9b00e2c272ab8033980.webp', link: 'https://s.shopee.co.id/2B7NPYhfqj', terjual: '10RB+ terjual' },
{ id: 115, name: 'DELIKA - Mukena Dewasa Traveling Jumbo Raayon Viscose Motif Premium Adem dan Lembut', price: 'Rp 161.655', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7rbk4-m7gllelbq1zp87.webp', link: 'https://s.shopee.co.id/2LQnbrh2Vm', terjual: '103 terjual' },
{ id: 116, name: 'JARUM PENTUL MINI', price: 'Rp 628', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/sg-11134201-7qvfy-ljp6puux1ac789.webp', link: 'https://s.shopee.co.id/2VkDoAgPAp', terjual: '10RB+ terjual' },
{ id: 117, name: 'Jilbab Sport Murah | Hijab Olahraga | Hijab Instan', price: 'Rp 8.799', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/b3498353487da32bde4cb4514e001561.webp', link: 'https://s.shopee.co.id/1LYGQ1kqXc', terjual: '10RB+ terjual' },
{ id: 118, name: 'HIJAB VOAL SEGI EMPAT MOTIF TERBARU/ Hijab Square Printing (100 MOTIP)', price: 'Rp 25.200', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/ded07ba9be8f516886375ba1eb64fc55.webp', link: 'https://s.shopee.co.id/1VrgcKkDCf', terjual: '10RB+ terjual' },
{ id: 119, name: 'Mukena Dewasa Katun Rayon Premium 2 in 1 Series by Mazaya FREE GIFT', price: 'Rp 205.000', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7qul0-lhoom6btywk44f.webp', link: 'https://s.shopee.co.id/1gB6odjZri', terjual: '2RB+ terjual' },
{ id: 120, name: 'Nathelabel - Plain Paris Japan (Hijab Segiempat Paris Japan Premium)', price: 'Rp 77.900', category: 'fashion-muslim', image: 'https://down-bs-id.img.susercontent.com/id-11134207-7ras9-m0pvyesmb18sfe.webp', link: 'https://s.shopee.co.id/1qUX0wiwWl', terjual: '10RB+ terjual' },
];

// =======================================
// PAGINATION LOGIC (20 ITEMS PER PAGE)
// =======================================
const itemsPerPage = 20; // 20 ITEM PER HALAMAN
let currentPage = 1;
let currentFilterCategory = 'all'; 

const productGrid = document.getElementById('product-grid');
const paginationControls = document.getElementById('pagination-controls');
const categoriesList = document.getElementById('categories');

let currentProductList = products; // Daftar produk yang sedang ditampilkan/difilter

// Fungsi untuk merender produk ke dalam grid
function renderProducts(page) {
    productGrid.innerHTML = ''; 

    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const itemsToShow = currentProductList.slice(startIndex, endIndex);

    if (itemsToShow.length === 0) {
        productGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 50px;">Tidak ada produk ditemukan.</p>';
        return;
    }

    itemsToShow.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-details">
                <p class="product-name">${product.name}</p>
                <p class="product-price" style="text-align:center">${product.price}</p>
                <p class="product-terjual" style="text-align:center">${product.terjual}</p>
                <a href="${product.link}" target="_blank" class="buy-now-link">Beli Sekarang</a>
            </div>
        `;
        productGrid.appendChild(card);
    });
    
    window.scrollTo({ top: 200, behavior: 'smooth' });
}

// Fungsi untuk merender kontrol pagination
function renderPagination() {
    paginationControls.innerHTML = '';
    const totalPages = Math.ceil(currentProductList.length / itemsPerPage);
    if (totalPages <= 1) return;

    const ul = document.createElement('ul');
    ul.className = 'pagination';

    // Helper untuk membuat item pagination
    const createPageItem = (content, pageNum, className = '') => {
        const li = document.createElement('li');
        li.className = 'page-item ' + className;
        const a = document.createElement('a');
        a.className = 'page-link';
        a.href = '#';
        a.innerHTML = content;
        
        if (pageNum) {
            a.onclick = (e) => { e.preventDefault(); setCurrentPage(pageNum); };
        }
        li.appendChild(a);
        return li;
    };
    
    // Previous Button
    ul.appendChild(
        createPageItem('&lt;', currentPage > 1 ? currentPage - 1 : null, currentPage === 1 ? 'disabled' : '')
    );

    // Tampilkan nomor halaman (max 5)
    const maxPagesToShow = 5;
    let startPage = 1;
    let endPage = totalPages;

    if (totalPages > maxPagesToShow) {
        startPage = Math.max(1, currentPage - 2);
        endPage = Math.min(totalPages, currentPage + 2);

        if (currentPage <= 3) { endPage = maxPagesToShow; } 
        else if (currentPage > totalPages - 2) { startPage = totalPages - maxPagesToShow + 1; }
    }
    
    // Tampilkan Halaman 1 dan elipsis di awal jika tersembunyi
    if (startPage > 1) {
        ul.appendChild(createPageItem(1, 1)); 
        if (startPage > 2) { ul.appendChild(createPageItem('...', null, 'ellipsis')); }
    }

    // Tampilkan angka di range
    for (let i = startPage; i <= endPage; i++) {
        const className = (i === currentPage) ? 'active' : '';
        ul.appendChild(createPageItem(i, i, className));
    }
    
    // Tampilkan elipsis dan halaman terakhir jika tersembunyi di akhir
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) { ul.appendChild(createPageItem('...', null, 'ellipsis')); }
        ul.appendChild(createPageItem(totalPages, totalPages));
    }

    // Next Button
    ul.appendChild(
        createPageItem('&gt;', currentPage < totalPages ? currentPage + 1 : null, currentPage === totalPages ? 'disabled' : '')
    );

    paginationControls.appendChild(ul);
}

// Gabungan rendering
function renderPageAndControls() {
    renderProducts(currentPage);
    renderPagination();
}

function setCurrentPage(page) {
    const totalPages = Math.ceil(currentProductList.length / itemsPerPage);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderPageAndControls();
    }
}

// =======================================
// SEARCH HISTORY & SUGGESTION LOGIC
// =======================================
const HISTORY_KEY = 'cinosSearchHistory';
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-btn');
const suggestionBox = document.getElementById('suggestion-box');

function getHistory() {
    const historyString = localStorage.getItem(HISTORY_KEY);
    return historyString ? JSON.parse(historyString) : [];
}

function saveToHistory(query) {
    if (!query || query.trim() === '') return;
    let history = getHistory();
    const queryLower = query.toLowerCase().trim();

    history = history.filter(item => item.toLowerCase().trim() !== queryLower);
    history.unshift(query.trim());
    history = history.slice(0, 8); 

    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function displayHistorySuggestions() {
    const history = getHistory();
    suggestionBox.innerHTML = ''; 

    // Saran Voucher Default
    suggestionBox.innerHTML += `<div class="suggestion-item top-suggestion">PAKAI: Voucher 99% s/d 120RB</div>`;
    
    if (history.length > 0) {
        history.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.className = 'suggestion-item history-item';
            historyItem.textContent = item;

            historyItem.onclick = function() {
                searchInput.value = item;
                handleSearch(); // Lakukan pencarian saat diklik
                suggestionBox.style.display = 'none'; 
            };
            suggestionBox.appendChild(historyItem);
        });
    } else {
         suggestionBox.innerHTML += `<div class="suggestion-item">Belum ada riwayat pencarian.</div>`;
    }
}

function handleSearch() {
    const query = searchInput.value.trim();

    // Jika query kosong, kita tidak perlu melanjutkan search/simpan history
    if (!query) {
        // Panggil fungsi reset jika query kosong
        resetSearchAndRenderAllProducts(); 
        return; 
    }

    // 1. Simpan ke Riwayat (Hanya jika query TIDAK kosong)
    saveToHistory(query);
    
    // 2. Filter Produk
    currentProductList = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
    currentPage = 1; 
    renderPageAndControls(); 
    
    searchInput.blur();
    suggestionBox.style.display = 'none';
}

// Fungsi baru untuk mereset tampilan ke semua produk
function resetSearchAndRenderAllProducts() {
    // Pastikan filter kategori kembali ke 'all' (jika diperlukan)
    currentFilterCategory = 'all'; 
    
    // Set daftar produk saat ini kembali ke daftar produk lengkap
    currentProductList = products; 
    
    currentPage = 1; 
    
    // Render semua produk dan kontrol pagination
    renderPageAndControls(); 
    
    // Pastikan kategori 'Semua' ditandai sebagai aktif
    updateCategoryActiveClass();
}

// =======================================
// INICIALISASI & EVENT LISTENERS
// =======================================

// Event Listener Search
searchButton.onclick = handleSearch;
searchInput.onfocus = showSuggestions;
searchInput.onblur = hideSuggestions;

// --- PERUBAHAN UTAMA DI SINI ---
searchInput.oninput = function() {
    // Jika kolom pencarian kosong, reset filter produk
    if (this.value.trim() === '') {
        resetSearchAndRenderAllProducts();
    }
};

searchInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') { handleSearch(); }
});

// ... (lanjutan script.js)

function showSuggestions() {
    displayHistorySuggestions(); 
    setTimeout(() => { suggestionBox.style.display = 'block'; }, 100); 
}

function hideSuggestions() {
    setTimeout(() => { if (!suggestionBox.matches(':hover')) { suggestionBox.style.display = 'none'; } }, 200);
}

function filterProducts(category) {
    currentFilterCategory = category;
    if (category === 'all') {
        currentProductList = products;
    } else {
        // Filter sederhana berdasarkan kata kunci dari kategori
        currentProductList = products.filter(p => p.category === category);
    }
    currentPage = 1; 
    renderPageAndControls();
    // Update class active pada kategori
    document.querySelectorAll('#categories a').forEach(a => {
        a.classList.remove('active');
        if (a.dataset.category === currentFilterCategory) { a.classList.add('active'); }
    });
}

// =======================================
// EVENT LISTENERS
// =======================================

// Event Listener Kategori
categoriesList.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
        e.preventDefault();
        const selectedCategory = e.target.getAttribute('data-category'); 
        filterProducts(selectedCategory);
    }
});

// Event Listener Search
searchButton.onclick = handleSearch;
searchInput.onfocus = showSuggestions;
searchInput.onblur = hideSuggestions;
searchInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') { handleSearch(); }
});

// Inisialisasi: Render halaman pertama
document.addEventListener('DOMContentLoaded', () => {
    renderPageAndControls();
});