// Elle seçilmiş kesitler. start/end saniye cinsinden, cümle sınırlarına oturtuldu.
// Videolar indirilmez; sayfa YouTube'un kendi oynatıcısında yalnızca bu aralığı oynatır.
// Aynı videonun kesitleri yan yana durur: video yeniden açılmaz, araya daha az reklam girer.
const CLIPS = [
  // Ülke
  { id: 'D6hB82zC1PQ', start: 13.4, end: 43.0, title: 'Güneşin yükseldiği yer', source: 'Barış Özcan' },
  { id: 'KaFDZHQWLJo', start: 1753.0, end: 1785.5, title: 'Fuji Dağı neden bu kadar önemli', source: 'TRT 1, Şehrime Hoş Geldiniz' },
  { id: 'gVPIA39W0Qg', start: 1712.2, end: 1739.5, title: 'Yusufçuk Adası', source: 'Barış Özcan' },
  { id: 'gVPIA39W0Qg', start: 968.5, end: 1045.6, title: 'Sesi koruma altında olan bambu ormanı', source: 'Barış Özcan' },

  // Eski Japonya
  { id: '2S_8USHxBm8', start: 79.5, end: 117.7, title: 'İlk imparatorlar ve güneş tanrıçası', source: 'DFT Tarih' },
  { id: '2S_8USHxBm8', start: 137.6, end: 198.6, title: 'Samuraylar nasıl ortaya çıktı', source: 'DFT Tarih' },
  { id: '2S_8USHxBm8', start: 305.6, end: 358.0, title: 'İlk şogun', source: 'DFT Tarih' },
  { id: '2S_8USHxBm8', start: 385.8, end: 424.5, title: 'Moğollar geliyor: Tanrıların Rüzgârı', source: 'DFT Tarih' },
  { id: 'zOr9cQxin8c', start: 1794.4, end: 1841.5, title: 'Şinto: sekiz milyon kutsal güç', source: 'Prof. Dr. Kürşad Demirci, Tarih Atlası' },
  { id: 'f8wQj7zbspE', start: 1114.0, end: 1164.5, title: '1400 yıldır kimsenin göremediği heykel', source: 'Barış Özcan' },
  { id: 'f8wQj7zbspE', start: 676.0, end: 736.0, title: 'Edo: bir milyon kişilik tertemiz şehir', source: 'Barış Özcan' },
  { id: 'KaFDZHQWLJo', start: 1838.0, end: 1912.0, title: 'At üstünde okçuluk', source: 'TRT 1, Şehrime Hoş Geldiniz' },
  { id: '50VrRm1sFIU', start: 591.8, end: 649.0, title: 'Kâğıt evde kış: bütün aile aynı yorganın altında', source: 'basit tarih' },

  // Dünyaya açılış
  { id: 'U2p0Iy3SvEY', start: 121.0, end: 177.1, title: '1853: her şeyi değiştiren dört gemi', source: 'DFT Tarih' },
  { id: '650tBw-sxeY', start: 821.5, end: 854.3, title: 'Sahile kurulan küçük tren', source: 'Haluk Tatar' },
  { id: '650tBw-sxeY', start: 1142.0, end: 1187.8, title: 'Yüz kişi, iki yıl: dünyayı öğrenmeye gidenler', source: 'Haluk Tatar' },
  { id: '650tBw-sxeY', start: 1209.6, end: 1250.2, title: 'Makineden korkan halk ve öncü kızlar', source: 'Haluk Tatar' },
  { id: 'U2p0Iy3SvEY', start: 343.6, end: 396.0, title: 'Samuraylara artık gerek kalmayınca', source: 'DFT Tarih' },
  { id: 'nrv2mUocF0c', start: 827.8, end: 883.8, title: 'Ertuğrul Fırkateyni ve doğan dostluk', source: 'Harp Tarihi' },
  { id: 'mziGrk-eths', start: 424.6, end: 487.0, title: 'Sadako ve bin kâğıt turna', source: 'Ruhi Çenet' },
  { id: 'Uy9qi9yIh8w', start: 355.0, end: 376.0, title: 'Savaştan vazgeçen ülke', source: 'DW Türkçe' },

  // Bugün
  { id: 'KaFDZHQWLJo', start: 1170.3, end: 1209.0, title: 'Haçiko: on yıl bekleyen köpek', source: 'TRT 1, Şehrime Hoş Geldiniz' },
  { id: 'f8wQj7zbspE', start: 1812.2, end: 1861.4, title: 'Dünyanın en işlek yaya geçidi', source: 'Barış Özcan' },
  { id: 'f8wQj7zbspE', start: 2121.6, end: 2161.9, title: 'Yüz yıl önce hayal edilen orman', source: 'Barış Özcan' },
  { id: 'f8wQj7zbspE', start: 325.0, end: 375.2, title: 'Üç milyon dolarlık balık', source: 'Barış Özcan' },
  { id: 'gVPIA39W0Qg', start: 1305.0, end: 1371.8, title: 'Kadınların saçıyla ayağa kalkan tapınak', source: 'Barış Özcan' },
  { id: 'dCw5G1Yi1ME', start: 1296.0, end: 1352.0, title: 'Çay töreni: bu an bir daha yaşanmayacak', source: 'TRT Belgesel, Lezzet Türevleri' },
  { id: 'dCw5G1Yi1ME', start: 1835.0, end: 1883.6, title: 'Tempura aslında Japonca değil', source: 'TRT Belgesel, Lezzet Türevleri' },
  { id: 'Fi1dUge_ew8', start: 1564.6, end: 1638.3, title: 'Hızlı tren ve küçük yemek kutusu', source: 'TRT Belgesel, Lezzet Türevleri' },
  { id: 'f8wQj7zbspE', start: 4479.0, end: 4522.6, title: 'Ateş çiçeği', source: 'Barış Özcan' }
];
