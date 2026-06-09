/**
 * Moodim - Movie Database & TMDb API Connector
 * Contains the curated movie IDs for 8 moods, cache manager, and TMDb API wrapper.
 */

const DEFAULT_API_KEY = "c560bd273e985277c30ae086d1147833";
let TMDB_BASE_URL = "https://api.themoviedb.org/3";
let IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

if (typeof window !== 'undefined' && window.location.protocol !== 'file:') {
  // Use Vercel/local proxy endpoints to bypass regional blocks (like in Turkey)
  TMDB_BASE_URL = window.location.origin + "/api-tmdb/3";
  IMAGE_BASE_URL = window.location.origin + "/image-tmdb";
}

// Curated Movie IDs (TMDb) for the 8 moods (20 movies each)
const MOOD_MOVIE_IDS = {
  dreamy: [
    194,    // Amélie
    38,     // Eternal Sunshine of the Spotless Mind
    59436,  // Midnight in Paris
    11104,  // Chungking Express
    120467, // The Grand Budapest Hotel
    587,    // Big Fish
    129,    // Spirited Away
    313369, // La La Land
    152601, // Her
    9372,   // Vanilla Sky
    1417,   // Pan's Labyrinth
    399055, // The Shape of Water
    116745, // The Secret Life of Walter Mitty
    76,     // Before Sunrise
    80,     // Before Sunset
    153,    // Lost in Translation
    10403,  // Wings of Desire
    10315,  // Fantastic Mr. Fox
    83666,  // Moonrise Kingdom
    398818  // Call Me by Your Name
  ],
  melancholic: [
    334543, // Lion
    152601, // Her (Dual mood)
    142,    // Brokeback Mountain
    641,    // Requiem for a Dream
    45849,  // Blue Valentine
    1389,   // The Fountain
    4960,   // Synecdoche, New York
    62215,  // Melancholia
    86829,  // Inside Llewyn Davis
    84892,  // The Perks of Being a Wallflower
    843,    // In the Mood for Love
    531428, // Portrait of a Lady on Fire
    207,    // Dead Poets Society
    785084, // The Whale
    965150, // Aftersun
    11216,  // Cinema Paradiso
    38,     // Eternal Sunshine of the Spotless Mind
    428493, // A Ghost Story
    810693, // The Banshees of Inisherin
    424     // Schindler's List
  ],
  adrenaline: [
    76341,  // Mad Max: Fury Road
    245891, // John Wick
    562,    // Die Hard
    155,    // The Dark Knight
    1637,   // Speed
    353081, // Mission: Impossible - Fallout
    339403, // Baby Driver
    1985,   // Crank
    280,    // Terminator 2: Judgment Day
    603,    // The Matrix
    244786, // Whiplash
    361743, // Top Gun: Maverick
    718930, // Bullet Train
    24,     // Kill Bill: Vol. 1
    545609, // Extraction
    273481, // Sicario
    94329,  // The Raid
    949,    // Heat
    27205,  // Inception
    7459    // Speed Racer
  ],
  existential: [
    4960,   // Synecdoche, New York
    19,     // The Truman Show
    157336, // Interstellar
    62,     // 2001: A Space Odyssey
    335984, // Blade Runner 2049
    550,    // Fight Club
    1398,   // Stalker
    9089,   // Waking Life
    34647,  // Enter the Void
    569547, // I'm Thinking of Ending Things
    490,    // The Seventh Seal
    44264,  // The Tree of Life
    545611, // Everything Everywhere All at Once
    62215,  // Melancholia
    461615, // First Reformed
    976893, // Perfect Days
    291276, // Anomalisa
    508442, // Soul
    3782,   // Ikiru
    11142   // Wild Strawberries
  ],
  dark: [
    807,    // Se7en
    274,    // The Silence of the Lambs
    550,    // Fight Club
    210577, // Gone Girl
    242582, // Nightcrawler
    1949,   // Zodiac
    44214,  // Black Swan
    146233, // Prisoners
    11324,  // Shutter Island
    1359,   // American Psycho
    670,    // Oldboy
    496243, // Parasite
    493922, // Hereditary
    530385, // Midsommar
    503919, // The Lighthouse
    141,    // Donnie Darko
    793,    // Blue Velvet
    641,    // Requiem for a Dream
    11210,  // Funny Games
    6977    // No Country for Old Men
  ],
  nostalgic: [
    11216,  // Cinema Paradiso
    598,    // Stand by Me
    194,    // Amélie
    9571,   // Dazed and Confused
    105,    // Back to the Future
    9340,   // The Goonies
    59436,  // Midnight in Paris
    38321,  // Super 8
    38240,  // Almost Famous
    36669,  // Sing Street
    313369, // La La Land
    83666,  // Moonrise Kingdom
    391713, // Lady Bird
    85350,  // Boyhood
    120467, // The Grand Budapest Hotel
    466282, // Mid90s
    112949, // Frances Ha
    601,    // E.T. the Extra-Terrestrial
    84892,  // The Perks of Being a Wallflower
    207     // Dead Poets Society
  ],
  cozy: [
    346648, // Paddington 2
    194,    // Amélie
    331482, // Little Women
    8392,   // My Neighbor Totoro
    16859,  // Kiki's Delivery Service
    228967, // Chef
    10315,  // Fantastic Mr. Fox
    120467, // The Grand Budapest Hotel
    122906, // About Time
    4348,   // Pride & Prejudice
    1581,   // The Holiday
    129,    // Spirited Away
    2062,   // Ratatouille
    24803,  // Julie & Julia
    37136,  // The Secret World of Arrietty
    4935,   // Howl's Moving Castle
    9489,   // You've Got Mail
    373571, // Paterson
    83666,  // Moonrise Kingdom
    59436   // Midnight in Paris
  ],
  mindbending: [
    27205,  // Inception
    157336, // Interstellar
    77,     // Memento
    1124,   // The Prestige
    11324,  // Shutter Island
    335984, // Blade Runner 2049
    141,    // Donnie Darko
    329865, // Arrival
    228205, // Coherence
    14337,  // Primer
    577922, // Tenet
    25195,  // Mr. Nobody
    63,     // 12 Monkeys
    603,    // The Matrix
    28794,  // Source Code
    545611, // Everything Everywhere All at Once
    2666,   // Dark City
    4977,   // Paprika
    834,    // Mulholland Drive
    38      // Eternal Sunshine of the Spotless Mind
  ]
};

// Bilingual Reasons/Feel descriptions (Turkish & English)
const MOOD_REASONS = {
  // Dreamy
  194: { en: "A whimsical, pastel-toned fairytale of modern Paris that warms the heart.", tr: "Paris'te geçen, iç ısıtan, pastel tonlarda düşsel bir modern masal." },
  38: { en: "A surreal, fragmented romance exploring the hazy corridors of memory.", tr: "Hafızanın puslu köşelerinde geçen, gerçeküstü ve parça parça bir aşk hikayesi." },
  59436: { en: "A nostalgic stroll through golden-hued Parisian streets of art and time.", tr: "Sanat ve zamanın iç içe geçtiği, altın sarısı Paris sokaklarında nostaljik bir yürüyüş." },
  11104: { en: "A neon-soaked, melancholic romance captured in beautiful slow-motion frames.", tr: "Harika ağır çekim karelerle yakalanmış, neon ışıklı ve melankolik bir aşk hikayesi." },
  120467: { en: "A meticulously centered, pastel-shaded caper that feels like a storybook.", tr: "Bir masal kitabını andıran, titizlikle merkezlenmiş, pastel tonlarda bir serüven." },
  587: { en: "A gorgeous, tall-tale spectacle blending southern gothic aesthetics with fantasy.", tr: "Güneyli gotik estetik ile fanteziyi harmanlayan muhteşem bir efsaneler şöleni." },
  129: { en: "A stunning, hand-drawn wonderland rich in mythology and breathtaking depth.", tr: "Mitolojiyle bezenmiş, nefes kesen derinliğe sahip harika bir el çizimi harikalar diyarı." },
  313369: { en: "A cinematic love letter to dreams, filled with jazz and twilight choreographies.", tr: "Caz müzikleri ve alacakaranlık danslarıyla dolu, hayallere yazılmış sinematik bir aşk mektubu." },
  80: { en: "A beautiful, conversational romance that captures the magic of brief encounters in Paris.", tr: "Paris'te kısa buluşmaların büyüsünü yakalayan, diyaloglarla bezeli harika bir aşk hikayesi." },
  152601: { en: "A soft, pastel-hued look at intimacy in a quiet, design-perfect future.", tr: "Sessiz ve tasarım harikası bir gelecekte yakınlığa pastel tonlarda yumuşak bir bakış." },
  9372: { en: "A psychological maze floating between high-rise realities and lucid dreams.", tr: "Gökdelen gerçeklikleri ile berrak rüyalar arasında süzülen psikolojik bir labirent." },
  1417: { en: "A dark, fairy-tale masterpiece blending historical trauma with magical realism.", tr: "Tarihsel travmayı büyülü gerçekçilikle harmanlayan karanlık bir masal şaheseri." },
  399055: { en: "A warm, water-colored retro fantasy about connection, silence, and beauty.", tr: "Bağ kurma, sessizlik ve güzelliğe dair sıcak, sulu boya tadında retro bir fantezi." },
  116745: { en: "An epic, scenic escape through massive landscapes of raw imagination.", tr: "Katıksız hayal gücünün devasa manzaralarında geçen epik, görsel bir kaçış." },
  76: { en: "A long, continuous conversation under the golden twilight of a European summer.", tr: "Bir Avrupa yazının altın alacakaranlığında geçen uzun ve kesintisiz bir sohbet." },
  153: { en: "A quiet, neon-lit neon nocturne of two lonely souls wandering Tokyo.", tr: "Tokyo'da dolaşan iki yalnız ruhun sessiz, neon ışıklı gece şarkısı." },
  10403: { en: "A black-and-white poetic masterpiece of angels listening to human thoughts.", tr: "İnsan düşüncelerini dinleyen meleklerin siyah-beyaz, şiirsel şaheseri." },
  10315: { en: "An autumnal, beautifully textured stop-motion adventure of wit and design.", tr: "Zeka ve tasarımla örülü, sonbahar renklerinde, harika dokulu bir stop-motion macera." },
  83666: { en: "A symmetrical, vintage-filtered tale of young adventure and escape.", tr: "Gençlik macerası ve kaçışına dair simetrik, nostaljik filtreli bir öykü." },
  398818: { en: "A sun-drenched, classical music-infused summer romance in northern Italy.", tr: "Kuzey İtalya'da geçen, güneşle yıkanmış, klasik müzikle bezenmiş bir yaz aşkı." },

  // Melancholic
  334543: { en: "A quiet, devastatingly raw look at grief, cold harbors, and enduring love.", tr: "Kayıp, soğuk limanlar ve kalıcı sevgiye dair sessiz ve sarsıcı derecede samimi bir bakış." },
  142: { en: "A sweeping, heartbreaking tragedy of hidden love against cold mountain peaks.", tr: "Soğuk dağ doruklarında gizli kalan bir aşkın sürükleyici, yürek burkan trajedisi." },
  641: { en: "A dark, hypnotic, and visual spiral of addiction and fading dreams.", tr: "Bağımlılığın ve solan düşlerin karanlık, hipnotik ve görsel sarmalı." },
  45849: { en: "A raw, intimate, and non-linear decay of a relationship shot on gritty film.", tr: "Bir ilişkinin pürüzlü filme çekilmiş, doğrusal olmayan, ham ve samimi çöküşü." },
  1389: { en: "A visual, multi-era opera about love, mortality, and the tree of life.", tr: "Aşk, ölümlülük ve hayat ağacı hakkında görsel, çok çağlı bir opera." },
  4960: { en: "A massive, theatrical exploration of decay, art, and the ticking clock of life.", tr: "Çürüme, sanat ve hayatın tıkırdayan saati üzerine devasa, tiyatral bir keşif." },
  62215: { en: "A beautiful, glacial depiction of depression and cosmic collision.", tr: "Depresyon ve kozmik çarpışmanın güzel, buz gibi bir tasviri." },
  86829: { en: "A winter-cold portrait of a folk singer wandering the snow-covered streets of Greenwich Village.", tr: "Greenwich Village'ın karla kaplı sokaklarında dolaşan bir halk şarkıcısının kış soğuğu portresi." },
  84892: { en: "An empathetic, cassette-tape flavored look at growing up and trauma.", tr: "Büyümek ve travmaya dair empatik, kaset çalar tadında bir bakış." },
  843: { en: "A masterpiece of restrained passion, rain-soaked alleys, and quiet sorrow.", tr: "Dizginlenmiş tutku, yağmurla ıslanmış ara sokaklar ve sessiz hüznün başyapıtı." },
  531428: { en: "A fiery, painterly period piece of glances, memory, and brief freedom.", tr: "Bakışlar, hafıza ve kısa süreli özgürlüğe dair ateşli, resimsel bir dönem yapıtı." },
  207: { en: "A tragic, inspiring classic about the beauty of individuality and the pain of lost dreams.", tr: "Bireyselliğin güzelliği ve solan düşlerin acısı hakkında ilham verici ve trajik bir klasik." },
  785084: { en: "A chamber piece detailing regret, redemption, and the search for beauty.", tr: "Pişmanlık, kefaret ve güzellik arayışını detaylandıran bir oda draması." },
  965150: { en: "A hazy, nostalgic video-camera memory of a final summer with a father.",
tr: "Bir babayla geçirilen son yaza dair puslu, nostaljik bir el kamerası anısı." },
  11216: { en: "A sweeping, tear-soaked love letter to celluloid and childhood cinema.", tr: "Selüloide ve çocukluk sinemasına yazılmış, gözyaşlarıyla yıkanmış görkemli bir aşk mektubu." },
  428493: { en: "A silent, sheet-draped ghost observing the slow, cosmic passage of time.", tr: "Zamanın yavaş, kozmik geçişini gözlemleyen çarşafa bürünmüş sessiz bir hayalet." },
  810693: { en: "A dark, tragicomic breakup of friendship set against wind-swept Irish cliffs.", tr: "Rüzgarlı İrlanda uçurumlarında geçen, dostluğun karanlık ve trajikomik bitişi." },
  424: { en: "A heartbreaking, essential epic of humanity in the darkest chapter of history.", tr: "Tarihin en karanlık döneminde insanlığa dair yürek burkan, can alıcı bir destan." },

  // Adrenaline
  76341: { en: "A high-octane, practical-effect masterpiece of fire, rust, and desert opera.", tr: "Ateş, pas ve çöl operasının yüksek oktanlı, pratik efektli başyapıtı." },
  245891: { en: "A neon-soaked, tactical ballet of rapid movements and mythic hitmen.", tr: "Hızlı hareketler ve efsanevi tetikçilerin neon ışıklı, taktiksel balesi." },
  562: { en: "The gold standard of action: confined, tense, witty, and explosive.", tr: "Aksiyonun altın standardı: sınırlı alan, gerilim, zeka ve patlamalar." },
  155: { en: "An operatic, gritty crime saga of chaos, philosophy, and city-scale terror.", tr: "Kaos, felsefe ve şehir çapında terörün operatik, pürüzlü suç destanı." },
  1637: { en: "A relentless, high-pressure race against speed limits and collapsing roads.", tr: "Hız sınırlarına ve çöken yollara karşı amansız, yüksek basınçlı bir yarış." },
  353081: { en: "An escalating chain of logic-defying stunts and kinetic pacing.", tr: "Mantık sınırlarını zorlayan dublörlüklerin ve kinetik temponun tırmanan zinciri." },
  339403: { en: "A music-synced car chase musical that operates at a high-speed pulse.", tr: "Yüksek hızlı bir nabızla işleyen, müzikle senkronize bir araba takibi müzikali." },
  1985: { en: "A video-game style hyper-action trip powered by non-stop chemical adrenaline.", tr: "Kesintisiz kimyasal adrenalinle beslenen video oyunu tarzında bir hiper aksiyon." },
  280: { en: "A relentless, heavy-metal chase featuring groundbreaking liquid-metal horror.", tr: "Çığır açan sıvı metal dehşetini barındıran amansız, heavy metal bir takip." },
  603: { en: "A cyberpunk, code-dripping revolution that redefined action cinema forever.", tr: "Aksiyon sinemasını sonsuza dek yeniden tanımlayan, kod sızdıran bir siberpunk devrimi." },
  244786: { en: "A sweat-and-blood tempo thriller that turns jazz drumming into a battlefield.", tr: "Caz davulculuğunu bir savaş alanına dönüştüren ter ve kanla yıkanmış bir tempo gerilimi." },
  361743: { en: "A high-g-force, practical jet-action thrill that demands big screens.", tr: "Büyük ekranlar gerektiren yüksek g-kuvvetli, gerçekçi bir jet aksiyonu heyecanı." },
  718930: { en: "A neon, hyper-stylized assassin train ride packed with fast-paced combat.", tr: "Hızlı dövüşlerle dolu, neon renklerde, aşırı stilize bir suikastçı tren yolculuğu." },
  24: { en: "A stylized, yellow-suited homage to martial arts and cinematic revenge.", tr: "Dövüş sanatlarına ve sinematik intikama sarı tulumlu, stilize bir saygı duruşu." },
  545609: { en: "A bruising, single-take style extraction mission with brutal choreography.", tr: "Vahşi koreografiye sahip, tek plan çekim tarzında yıpratıcı bir kurtarma görevi." },
  273481: { en: "A tense, heartbeat-pulsing border-thriller with dark, ominous tones.", tr: "Karanlık, uğursuz tonlara sahip, kalp atışlarını hızlandıran gergin bir sınır gerilimi." },
  94329: { en: "A relentless, bone-breaking ascent up a drug lord's apartment complex.", tr: "Bir uyuşturucu baronunun apartman kompleksinde yukarı doğru amansız, kemik kıran bir tırmanış." },
  949: { en: "A sprawling, architectural heist masterpiece with the loudest shootout in cinema.", tr: "Sinemanın en gürültülü çatışmasını barındıran, geniş çaplı, mimari bir soygun şaheseri." },
  27205: { en: "A gravity-defying, multi-layered heist through ticking dream timelines.", tr: "Tıkırdayan rüya zaman tünellerinde geçen yerçekimine meydan okuyan, çok katmanlı bir soygun." },
  7459: { en: "A candy-colored, kinetic hyper-speed race that feels like a neon dream.", tr: "Neon bir rüyayı andıran şeker renkli, kinetik, aşırı hızlı bir yarış." },

  // Existential
  19: { en: "A brilliant, tragicomic gaze at the artificial screens that surround our lives.", tr: "Hayatımızı çevreleyen yapay ekranlara parlak, trajikomik bir bakış." },
  157336: { en: "A cosmic journey through wormholes that questions human legacy and love across time.", tr: "İnsan mirasını ve zaman içindeki sevgiyi sorgulayan, solucan deliklerinden geçen kozmik bir yolculuk." },
  62: { en: "The ultimate cosmic mystery, linking human dawn with spatial silence.", tr: "İnsanlığın şafağını uzaysal sessizlikle ilişkilendiren en büyük kozmik gizem." },
  335984: { en: "A rain-drenched, neon-lit search for a soul in a cybernetic wasteland.", tr: "Sibernektik bir çöplükte ruh aramaya yönelik, yağmurla ıslanmış, neon aydınlatmalı bir arayış." },
  550: { en: "A punch to the jaw of consumer culture and the search for authentic selfhood.", tr: "Tüketim kültürünün çenesine inen bir yumruk ve otantik benlik arayışı." },
  1398: { en: "A slow, mist-covered journey into a zone where desires manifest physically.", tr: "Arzuların fiziksel olarak tezahür ettiği bir bölgeye doğru yavaş, sisli bir yolculuk." },
  9089: { en: "A rotoscoped, lucid dream discussing philosophy, death, and human connection.", tr: "Felsefe, ölüm ve insani bağları tartışan, rotoskop tekniğiyle yapılmış berrak bir rüya." },
  34647: { en: "A neon-drenched, hallucinatory flight over Tokyo exploring life after death.", tr: "Ölümden sonraki hayatı araştıran, Tokyo üzerinde neon aydınlatmalı, halüsinatif bir uçuş." },
  569547: { en: "A surreal, snow-swept nightmare of aging, loneliness, and regret.", tr: "Yaşlanma, yalnızlık ve pişmanlığa dair gerçeküstü, karlarla kaplı bir kabus." },
  490: { en: "A medieval chess game with Death himself, discussing faith and void.", tr: "Ölüm'ün kendisiyle oynanan, inanç ve boşluğu tartışan ortaçağdan kalma bir satranç oyunu." },
  44264: { en: "A visual hymn comparing cosmic creation to the small moments of childhood.", tr: "Kozmik yaratılışı çocukluğun küçük anlarıyla kıyaslayan görsel bir ilahi." },
  545611: { en: "A manic, multiversal search for warmth and kindness in absolute chaos.", tr: "Mutlak kaosun ortasında sıcaklık ve şefkat arayan çılgın, çoklu evrensel bir arayış." },
  461615: { en: "A cold, quiet study of spiritual isolation and environmental despair.", tr: "Manevi izolasyon ve çevresel çaresizliğe dair soğuk, sessiz bir çalışma." },
  976893: { en: "A peaceful, analog appreciation of toilet cleaning, cassette tapes, and light filters.", tr: "Tuvalet temizliği, kasetler ve ışık filtrelerinin huzurlu, analog bir takdiri." },
  291276: { en: "A melancholic stop-motion look at customer service, monotony, and unique voices.", tr: "Müşteri hizmetleri, monotonluk ve benzersiz seslere melankolik bir stop-motion bakış." },
  508442: { en: "A vibrant, jazz-fueled journey to the pre-life to discover the spark of living.", tr: "Yaşam kıvılcımını keşfetmek için yaşam öncesine yapılan canlı, caz esintili bir yolculuk." },
  3782: { en: "A classic masterpiece about a terminal bureaucrat seeking a single meaningful act.", tr: "Ölümcül hasta bir bürokratın tek bir anlamlı eylem arayışını konu alan klasik bir şaheser." },
  11142: { en: "A dreamlike journey down memory lane reflecting on youth, ego, and aging.", tr: "Gençlik, ego ve yaşlanma üzerine düşünen, anılar şeridinde rüya gibi bir yolculuk." },

  // Dark & Twisted
  807: { en: "A rainy, neo-noir crime masterpiece that stares directly into the abyss.", tr: "Doğrudan uçuruma bakan, yağmurlu bir neo-noir suç başyapıtı." },
  274: { en: "A legendary psychological game between a FBI cadet and a brilliant cannibal.", tr: "Bir FBI akademisi öğrencisi ile dahi bir yamyam arasındaki efsanevi psikolojik oyun." },
  210577: { en: "A cynical, razor-sharp critique of modern marriage and media manipulation.", tr: "Modern evliliğe ve medya manipülasyonuna yönelik alaycı, son derece keskin bir eleştiri." },
  242582: { en: "A chilling, night-crawler view of LA media ghouls and sociopathic drive.", tr: "Los Angeles medya canavarlarına ve sosyopatik hırslara tüyler ürpertici bir gece bakışı." },
  1949: { en: "An obsessive, procedural hunt for a shadow that breaks the hunters.", tr: "Avcıları yıpratan bir gölgeye yönelik saplantılı, usule uygun bir insan avı." },
  44214: { en: "A body-horror ballet descent into perfectionism, delusion, and feathers.", tr: "Mükemmeliyetçilik, kuruntu ve tüylerle dolu vücut-dehşeti dansına bir iniş." },
  146233: { en: "A cold, grey, moral maze of desperation and secret torture chambers.", tr: "Çaresizlik ve gizli işkence odalarından oluşan soğuk, gri, ahlaki bir labirent." },
  11324: { en: "A rain-swept, isolated island asylum where memories cannot be trusted.", tr: "Anılara güvenilemeyen, yağmurun dövdüğü, izole bir ada akıl hastanesi." },
  1359: { en: "A satirical, business-card-obsessed descent into yuppie consumer horror.", tr: "Yuppie tüketim dehşetine kartvizit takıntılı, hicivli bir iniş." },
  670: { en: "A tragic, hammer-wielding saga of vengeance and shocking revelations.", tr: "Trajik, çekiçli bir intikam destanı ve şok edici açıklamalar." },
  496243: { en: "A genre-bending, class-warfare thriller with dark basements and sudden rain.", tr: "Karanlık bodrumlar ve ani yağmurlarla dolu, sınırları zorlayan bir sınıf savaşı gerilimi." },
  493922: { en: "A slow-burn, grief-infused family nightmare featuring terrifying dollhouses.", tr: "Korkunç oyuncak evlerin yer aldığı, yavaş ilerleyen, yas dolu bir aile kabusu." },
  530385: { en: "A sunlit, flower-crowned Scandinavian nightmare of cults and catharsis.", tr: "Tarikatlar ve arınmadan oluşan, güneşle aydınlatılmış, çiçek taçlı bir İskandinav kabusu." },
  503919: { en: "A black-and-white, seawater-soaked descent into madness and lighthouse fires.", tr: "Deliliğe ve deniz feneri ateşlerine doğru siyah-beyaz, deniz suyuna batmış bir iniş." },
  141: { en: "A vintage, time-travel-infused high school nightmare about the end of the world.", tr: "Dünyanın sonuna dair nostaljik, zaman yolculuğu içeren bir lise kabusu." },
  793: { en: "A stylized look behind the white picket fences of suburbia into dark lounges.", tr: "Banliyölerin beyaz çitlerinin arkasına, karanlık salonlara doğru stilize bir bakış." },
  11210: { en: "A meta-thriller that turns the camera back on the viewer's consumption of violence.", tr: "Kamerayı izleyicinin şiddet tüketimine geri çeviren bir meta-gerilim." },
  6977: { en: "A bleak, dust-coated pursuit across Texas driven by an unstoppable force of death.", tr: "Durdurulamaz bir ölüm gücünün yönlendirdiği, Teksas boyunca kasvetli, tozlu bir takip." },

  // Nostalgic
  105: { en: "A charming, neon-and-delorean adventure through vintage 1950s Americana.", tr: "Nostaljik 1950'ler Amerikan kültürü boyunca neon ve delorean ile süslü, büyüleyici bir macera." },
  9340: { en: "The definitive 80s map-and-key adventure of childhood brotherhood.", tr: "Çocukluk kardeşliğinin kesinleşmiş 80'ler harita-ve-anahtar macerası." },
  9571: { en: "A warm, lazy, rock-and-roll-filled cruise through the last day of school.", tr: "Okulun son gününde geçen sıcak, tembel, rock-and-roll dolu bir gezinti." },
  38321: { en: "A grain-heavy, lens-flare filled love letter to childhood filmmaking.", tr: "Çocukluk filmi yapımına yazılmış bol grenli, mercek parlamalı bir aşk mektubu." },
  38240: { en: "A vinyl-scratched, golden-hour journey into the heart of 1970s rock music.", tr: "1970'lerin rock müziğinin kalbine plak çizikli, altın saatlerde bir yolculuk." },
  36669: { en: "A cassette-playing, post-punk musical escape in 1980s Dublin.", tr: "1980'lerin Dublin'inde geçen kaset çalan, post-punk bir müzikal kaçış." },
  391713: { en: "An affectionate, fast-talking look at high school exits and mothers.", tr: "Lise çıkışlarına ve annelere sevgi dolu, hızlı konuşulan bir bakış." },
  85350: { en: "A monumental cinematic experiment capturing actual growth over 12 years.", tr: "12 yıl boyunca gerçek büyümeyi yakalayan anıtsal bir sinema deneyi." },
  466282: { en: "A raw, skater-culture throwback to the mid-90s shot on 16mm film.", tr: "16mm filme çekilmiş, 90'ların ortalarındaki kaykay kültürüne ham bir geri dönüş." },
  112949: { en: "A black-and-white indie diary of a dancer trying to find her place in NYC.", tr: "New York'ta yerini bulmaya çalışan bir dansçının siyah-beyaz bağımsız günlüğü." },
  601: { en: "A magical, flashlight-illuminated childhood bond with a visitor from the stars.", tr: "Yıldızlardan gelen bir ziyaretçiyle kurulan, fenerle aydınlatılmış büyülü bir çocukluk bağı." },
  207: { en: "An inspiring, wood-paneled boarding school tale of poetry and seizing the day.", tr: "Şiir ve günü yakalamaya dair ahşap panelli yatılı okuldan ilham verici bir masal." },

  // Cozy
  331482: { en: "A warm, fire-lit hearth of sisterhood, writing, and snowy winters.", tr: "Kız kardeşlik, yazarlık ve karlı kışlara dair sıcak, şömine başında geçen bir yuva." },
  8392: { en: "A gentle, forest-scented sanctuary filled with friendly spirits and catbuses.", tr: "Dost canlısı orman ruhları ve kedi otobüsleriyle dolu nazik, orman kokulu bir sığınak." },
  16859: { en: "A bakery-scented, coastal town story of a young witch finding her independent voice.", tr: "Fırın kokulu, kıyı kasabasında geçen, bağımsız sesini bulan genç bir cadının öyküsü." },
  228967: { en: "A culinary road-trip filled with sizzling sandwiches and latin beats.", tr: "Cızırdayan sandviçler ve latin ritimleriyle dolu gastronomik bir yolculuk." },
  122906: { en: "A golden-lit time-travel romance highlighting the beauty of ordinary days.", tr: "Sıradan günlerin güzelliğini vurgulayan, altın ışıklarla bezeli bir zaman yolculuğu aşkı." },
  4348: { en: "A misty, piano-driven romance set in the rolling green estates of England.", tr: "İngiltere'nin dalgalı yeşil arazilerinde geçen, puslu, piyano eşliğinde bir aşk hikayesi." },
  1581: { en: "A snow-covered English cottage exchange filled with warmth and retro charm.", tr: "Sıcaklık ve retro çekicilikle dolu, karla kaplı bir İngiliz kulübesi değişimi." },
  2062: { en: "A gourmet Paris animation celebrating passion, kitchens, and tiny chefs.", tr: "Tutku, mutfaklar ve minik şefleri kutlayan gurme bir Paris animasyonu." },
  24803: { en: "A delicious, butter-scented dual story of cooking, blogging, and French food.", tr: "Yemek pişirme, blog yazma ve Fransız yemeklerine dair leziz, tereyağı kokulu ikili bir hikaye." },
  37136: { en: "A tiny, leaf-sheltered adventure under the floorboards of a quiet country house.", tr: "Sakin bir köy evinin döşeme tahtalarının altında geçen yapraklarla korunan küçük bir macera." },
  4935: { en: "A flying, steampunk castle fantasy of magic, stars, and washing dishes.", tr: "Sihir, yıldızlar ve bulaşık yıkama içeren uçan, steampunk bir şato fantezisi." },
  9489: { en: "A dial-up internet romance set in independent bookstores and autumn leaves.", tr: "Bağımsız kitapçılarda ve sonbahar yapraklarında geçen bir çevirmeli internet aşkı." },
  373571: { en: "A poetic, quiet observation of matches, bus routes, and local waterfalls.", tr: "Kibritler, otobüs güzergahları ve yerel şelalelere dair şiirsel, sessiz bir gözlem." },

  // Mind-Bending
  77: { en: "A reverse-chronological noir puzzle about short-term memory and polaroids.", tr: "Kısa süreli bellek ve polaroidler hakkında kronolojik olarak ters sırada kurulmuş noir bir bulmaca." },
  1124: { en: "A dark, Victorian stage-magic duel of obsession, clones, and top hats.", tr: "Saplantı, klonlar ve silindir şapkalarla örülü karanlık bir Viktorya dönemi sahne sihirbazlığı düellosu." },
  228205: { en: "A low-budget dinner party thriller that unravels into parallel realities.", tr: "Paralel gerçekliklere bölünen, düşük bütçeli bir akşam yemeği partisi gerilimi." },
  14337: { en: "A gritty, garage-built time travel equation that demands a whiteboard to solve.", tr: "Çözülmesi için yazı tahtası gerektiren, garajda kurulmuş pürüzlü bir zaman yolculuğu denklemi." },
  577922: { en: "A highly complex, reverse-entropy action puzzle that flows backward.", tr: "Geriye doğru akan, son derece karmaşık, ters entropili bir aksiyon bulmacası." },
  25195: { en: "A multi-choice life story told from the end of time, spanning many dimensions.", tr: "Zamanın sonundan anlatılan, birçok boyuta yayılan çok seçenekli bir hayat hikayesi." },
  63: { en: "A rain-drenched, viral apocalypse puzzle that moves back and forth in time.", tr: "Zaman içinde ileri geri hareket eden, yağmurla ıslanmış, viral bir kıyamet bulmacası." },
  28794: { en: "A high-concept train loop thriller solving a bomb mystery in eight-minute increments.", tr: "Bomba gizemini sekiz dakikalık dilimlerle çözen, yüksek konseptli bir tren döngüsü gerilimi." },
  2666: { en: "A shadow-drenched, circular city puzzle where the buildings rearrange at midnight.", tr: "Binaların gece yarısı yeniden düzenlendiği gölgelerle kaplı, dairesel bir şehir bulmacası." },
  4977: { en: "A colorful, jazz-infused anime parade marching through the landscape of dreams.", tr: "Rüyalar dünyasında yürüyen renkli, caz esintili bir anime geçidi." },
  834: { en: "A neon-lit Hollywood dreamscape that collapses into a devastating reality.", tr: "Yıkıcı bir gerçekliğe dönüşen neon ışıklı bir Hollywood rüya alemi." }
};

// Offline Mock Database for Graceful Fallback
const OFFLINE_FALLBACK = {
  "dreamy": [
    {
      "id": 194,
      "title": "Amélie",
      "year": 2001,
      "rating": "7.9",
      "genres": "Comedy, Romance",
      "overview": "At a tiny Parisian café, the adorable yet painfully shy Amélie accidentally discovers a gift for helping others. Soon Amelie is spending her days as a matchmaker, guardian angel, and all-around do-gooder. But when she bumps into a handsome stranger, will she find the courage to become the star of her very own love story?",
      "poster": "https://image.tmdb.org/t/p/w500/nSxDa3M9aMvGVLoItzWTepQ5h5d.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/6n53UI4mX9QMfe2S0Pgt8mGebY1.jpg",
      "director": "Jean-Pierre Jeunet",
      "cast": "Audrey Tautou, Mathieu Kassovitz, Rufus, Serge Merlin, Jamel Debbouze",
      "runtime": 122,
      "imdbLink": "https://www.imdb.com/title/tt0211915/",
      "reason": {
        "en": "A whimsical, pastel-toned fairytale of modern Paris that warms the heart.",
        "tr": "Paris'te geçen, iç ısıtan, pastel tonlarda düşsel bir modern masal."
      }
    },
    {
      "id": 38,
      "title": "Eternal Sunshine of the Spotless Mind",
      "year": 2004,
      "rating": "8.1",
      "genres": "Science Fiction, Drama, Romance",
      "overview": "Joel Barish, heartbroken that his girlfriend underwent a procedure to erase him from her memory, decides to do the same. However, as he watches his memories of her fade away, he realises that he still loves her, and may be too late to correct his mistake.",
      "poster": "https://image.tmdb.org/t/p/w500/5MwkWH9tYHv3mV9OdYTMR5qreIz.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/W1ffLQGHoxfAOq0ZYdPtJlvAdb.jpg",
      "director": "Michel Gondry",
      "cast": "Jim Carrey, Kate Winslet, Kirsten Dunst, Mark Ruffalo, Elijah Wood",
      "runtime": 108,
      "imdbLink": "https://www.imdb.com/title/tt0338013/",
      "reason": {
        "en": "A surreal, fragmented romance exploring the hazy corridors of memory.",
        "tr": "Hafızanın puslu köşelerinde geçen, gerçeküstü ve parça parça bir aşk hikayesi."
      }
    },
    {
      "id": 59436,
      "title": "Midnight in Paris",
      "year": 2011,
      "rating": "7.5",
      "genres": "Fantasy, Comedy, Romance",
      "overview": "While on a trip to Paris with his fiancée's family, a nostalgic screenwriter finds himself mysteriously going back to the 1920s every day at midnight.",
      "poster": "https://image.tmdb.org/t/p/w500/4wBG5kbfagTQclETblPRRGihk0I.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/oJ0nkBNSZ9TqMKNWYdkp09dPMRn.jpg",
      "director": "Woody Allen",
      "cast": "Owen Wilson, Rachel McAdams, Kathy Bates, Kurt Fuller, Adrien Brody",
      "runtime": 94,
      "imdbLink": "https://www.imdb.com/title/tt1605783/",
      "reason": {
        "en": "A nostalgic stroll through golden-hued Parisian streets of art and time.",
        "tr": "Sanat ve zamanın iç içe geçtiği, altın sarısı Paris sokaklarında nostaljik bir yürüyüş."
      }
    },
    {
      "id": 11104,
      "title": "Chungking Express",
      "year": 1994,
      "rating": "8.0",
      "genres": "Drama, Comedy, Romance",
      "overview": "Two melancholic Hong Kong policemen fall in love: one with a mysterious underworld figure, the other with a beautiful and ethereal server at a late-night restaurant.",
      "poster": "https://image.tmdb.org/t/p/w500/43I9DcNoCzpyzK8JCkJYpHqHqGG.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/vuglA60RqvpHK9rIcG8sXaiWw1L.jpg",
      "director": "Wong Kar-Wai",
      "cast": "Brigitte Lin, Takeshi Kaneshiro, Tony Leung Chiu-wai, Faye Wong, Valerie Chow",
      "runtime": 103,
      "imdbLink": "https://www.imdb.com/title/tt0109424/",
      "reason": {
        "en": "A neon-soaked, melancholic romance captured in beautiful slow-motion frames.",
        "tr": "Harika ağır çekim karelerle yakalanmış, neon ışıklı ve melankolik bir aşk hikayesi."
      }
    },
    {
      "id": 120467,
      "title": "The Grand Budapest Hotel",
      "year": 2014,
      "rating": "8.0",
      "genres": "Comedy, Drama",
      "overview": "The Grand Budapest Hotel tells of a legendary concierge at a famous European hotel between the wars and his friendship with a young employee who becomes his trusted protégé. The story involves the theft and recovery of a priceless Renaissance painting, the battle for an enormous family fortune and the slow and then sudden upheavals that transformed Europe during the first half of the 20th century.",
      "poster": "https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/9udCLTxTFl28RxnK8Q05E154ZGa.jpg",
      "director": "Wes Anderson",
      "cast": "Ralph Fiennes, F. Murray Abraham, Mathieu Amalric, Adrien Brody, Willem Dafoe",
      "runtime": 100,
      "imdbLink": "https://www.imdb.com/title/tt2278388/",
      "reason": {
        "en": "A meticulously centered, pastel-shaded caper that feels like a storybook.",
        "tr": "Bir masal kitabını andıran, titizlikle merkezlenmiş, pastel tonlarda bir serüven."
      }
    },
    {
      "id": 587,
      "title": "Big Fish",
      "year": 2003,
      "rating": "7.8",
      "genres": "Adventure, Fantasy, Drama",
      "overview": "Throughout his life Edward Bloom has always been a man of big appetites, enormous passions and tall tales. In his later years, he remains a huge mystery to his son, William. Now, to get to know the real man, Will begins piecing together a true picture of his father from flashbacks of his amazing adventures.",
      "poster": "https://image.tmdb.org/t/p/w500/tjK063yCgaBAluVU72rZ6PKPH2l.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/bLqUd0tBvKezDr9MEla7k34i3rp.jpg",
      "director": "Tim Burton",
      "cast": "Ewan McGregor, Albert Finney, Billy Crudup, Jessica Lange, Helena Bonham Carter",
      "runtime": 125,
      "imdbLink": "https://www.imdb.com/title/tt0319061/",
      "reason": {
        "en": "A gorgeous, tall-tale spectacle blending southern gothic aesthetics with fantasy.",
        "tr": "Güneyli gotik estetik ile fanteziyi harmanlayan muhteşem bir efsaneler şöleni."
      }
    },
    {
      "id": 129,
      "title": "Spirited Away",
      "year": 2001,
      "rating": "8.5",
      "genres": "Animation, Family, Fantasy",
      "overview": "A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had to free her family.",
      "poster": "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/dyJvKsNs2KP8qQnAXbRwDjblViy.jpg",
      "director": "Hayao Miyazaki",
      "cast": "Rumi Hiiragi, Miyu Irino, Mari Natsuki, Takashi Naito, Yasuko Sawaguchi",
      "runtime": 125,
      "imdbLink": "https://www.imdb.com/title/tt0245429/",
      "reason": {
        "en": "A stunning, hand-drawn wonderland rich in mythology and breathtaking depth.",
        "tr": "Mitolojiyle bezenmiş, nefes kesen derinliğe sahip harika bir el çizimi harikalar diyarı."
      }
    },
    {
      "id": 313369,
      "title": "La La Land",
      "year": 2016,
      "rating": "7.9",
      "genres": "Comedy, Drama, Romance",
      "overview": "Mia, an aspiring actress, serves lattes to movie stars in between auditions and Sebastian, a jazz musician, scrapes by playing cocktail party gigs in dingy bars, but as success mounts they are faced with decisions that begin to fray the fragile fabric of their love affair, and the dreams they worked so hard to maintain in each other threaten to rip them apart.",
      "poster": "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/nlPCdZlHtRNcF6C9hzUH4ebmV1w.jpg",
      "director": "Damien Chazelle",
      "cast": "Ryan Gosling, Emma Stone, John Legend, Rosemarie DeWitt, Finn Wittrock",
      "runtime": 129,
      "imdbLink": "https://www.imdb.com/title/tt3783958/",
      "reason": {
        "en": "A cinematic love letter to dreams, filled with jazz and twilight choreographies.",
        "tr": "Caz müzikleri ve alacakaranlık danslarıyla dolu, hayallere yazılmış sinematik bir aşk mektubu."
      }
    },
    {
      "id": 152601,
      "title": "Her",
      "year": 2013,
      "rating": "7.8",
      "genres": "Romance, Science Fiction, Drama",
      "overview": "In the not so distant future, Theodore, a lonely writer, purchases a newly developed operating system designed to meet the user's every need. To Theodore's surprise, a romantic relationship develops between him and his operating system. This unconventional love story blends science fiction and romance in a sweet tale that explores the nature of love and the ways that technology isolates and connects us all.",
      "poster": "https://image.tmdb.org/t/p/w500/eCOtqtfvn7mxGl6nfmq4b1exJRc.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/nG5zmbVeYlcDhckrPAe06fArywn.jpg",
      "director": "Spike Jonze",
      "cast": "Joaquin Phoenix, Scarlett Johansson, Lynn Adrianna, Lisa Renee Pitts, Gabe Gomez",
      "runtime": 126,
      "imdbLink": "https://www.imdb.com/title/tt1798709/",
      "reason": {
        "en": "A soft, pastel-hued look at intimacy in a quiet, design-perfect future.",
        "tr": "Sessiz ve tasarım harikası bir gelecekte yakınlığa pastel tonlarda yumuşak bir bakış."
      }
    },
    {
      "id": 9372,
      "title": "Super Size Me",
      "year": 2004,
      "rating": "6.7",
      "genres": "Documentary",
      "overview": "Morgan Spurlock subjects himself to a diet based only on McDonald's fast food three times a day for thirty days without exercising to try to prove why so many Americans are fat or obese. He submits himself to a complete check-up by three doctors, comparing his weight along the way, resulting in a scary conclusion.",
      "poster": "https://image.tmdb.org/t/p/w500/zYkbqQaCuIHBxqBDGgnQCwJ9jIG.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/f589RGsnKpDvHu9qvELM6LZBEbG.jpg",
      "director": "Morgan Spurlock",
      "cast": "Morgan Spurlock, Daryl Isaacs, Lisa Ganjhu, Stephen Siegel, Bridget Bennett",
      "runtime": 100,
      "imdbLink": "https://www.imdb.com/title/tt0390521/",
      "reason": {
        "en": "A psychological maze floating between high-rise realities and lucid dreams.",
        "tr": "Gökdelen gerçeklikleri ile berrak rüyalar arasında süzülen psikolojik bir labirent."
      }
    },
    {
      "id": 1417,
      "title": "Pan's Labyrinth",
      "year": 2006,
      "rating": "7.8",
      "genres": "Fantasy, Drama, War",
      "overview": "In post–civil war Spain, 10-year-old Ofelia moves with her pregnant mother to live under the control of her cruel stepfather. Drawn into a mysterious labyrinth, she meets a faun who reveals that she may be a lost princess from an underground kingdom. To return to her true father, she must complete a series of surreal and perilous tasks that blur the line between reality and fantasy.",
      "poster": "https://image.tmdb.org/t/p/w500/z7xXihu5wHuSMWymq5VAulPVuvg.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/6G6nqSW9S7EHA9HrYl0Z8uo2H7f.jpg",
      "director": "Guillermo del Toro",
      "cast": "Ivana Baquero, Sergi López, Maribel Verdú, Doug Jones, Ariadna Gil",
      "runtime": 118,
      "imdbLink": "https://www.imdb.com/title/tt0457430/",
      "reason": {
        "en": "A dark, fairy-tale masterpiece blending historical trauma with magical realism.",
        "tr": "Tarihsel travmayı büyülü gerçekçilikle harmanlayan karanlık bir masal şaheseri."
      }
    },
    {
      "id": 399055,
      "title": "The Shape of Water",
      "year": 2017,
      "rating": "7.2",
      "genres": "Drama, Fantasy, Romance",
      "overview": "An other-worldly story, set against the backdrop of Cold War era America circa 1962, where a mute janitor working at a lab falls in love with an amphibious man being held captive there and devises a plan to help him escape.",
      "poster": "https://image.tmdb.org/t/p/w500/9zfwPffUXpBrEP26yp0q1ckXDcj.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/abirSHwWgKajV3hXhaIR5lcCIXe.jpg",
      "director": "Guillermo del Toro",
      "cast": "Sally Hawkins, Michael Shannon, Richard Jenkins, Octavia Spencer, Michael Stuhlbarg",
      "runtime": 123,
      "imdbLink": "https://www.imdb.com/title/tt5580390/",
      "reason": {
        "en": "A warm, water-colored retro fantasy about connection, silence, and beauty.",
        "tr": "Bağ kurma, sessizlik ve güzelliğe dair sıcak, sulu boya tadında retro bir fantezi."
      }
    },
    {
      "id": 116745,
      "title": "The Secret Life of Walter Mitty",
      "year": 2013,
      "rating": "7.2",
      "genres": "Adventure, Comedy, Drama, Fantasy",
      "overview": "A timid magazine photo manager who lives life vicariously through daydreams embarks on a true-life adventure when a negative goes missing.",
      "poster": "https://image.tmdb.org/t/p/w500/iAo1hlzsPV9XpYcLQp6Ud065tGO.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/pzMrxeP9XkKOtQVUBPTq5yk4ck5.jpg",
      "director": "Ben Stiller",
      "cast": "Ben Stiller, Kristen Wiig, Sean Penn, Shirley MacLaine, Adam Scott",
      "runtime": 114,
      "imdbLink": "https://www.imdb.com/title/tt0359950/",
      "reason": {
        "en": "An epic, scenic escape through massive landscapes of raw imagination.",
        "tr": "Katıksız hayal gücünün devasa manzaralarında geçen epik, görsel bir kaçış."
      }
    },
    {
      "id": 76,
      "title": "Before Sunrise",
      "year": 1995,
      "rating": "8.0",
      "genres": "Drama, Romance",
      "overview": "An unexpected meeting on a train leads two travelers to spend an evening wandering through Vienna. As the night unfolds, they share stories and conversations about life and love, exploring new ideas while a quiet intimacy grows between them, knowing it may be their only night together.",
      "poster": "https://image.tmdb.org/t/p/w500/kf1Jb1c2JAOqjuzA3H4oDM263uB.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/qA2TyqPldTtoTVY3LKrNIG5g6bH.jpg",
      "director": "Richard Linklater",
      "cast": "Ethan Hawke, Julie Delpy, Andrea Eckert, Hanno Pöschl, Karl Bruckschwaiger",
      "runtime": 101,
      "imdbLink": "https://www.imdb.com/title/tt0112471/",
      "reason": {
        "en": "A long, continuous conversation under the golden twilight of a European summer.",
        "tr": "Bir Avrupa yazının altın alacakaranlığında geçen uzun ve kesintisiz bir sohbet."
      }
    },
    {
      "id": 153,
      "title": "Lost in Translation",
      "year": 2003,
      "rating": "7.4",
      "genres": "Drama, Comedy, Romance",
      "overview": "Two lost souls visiting Tokyo -- the young, neglected wife of a photographer and a washed-up movie star shooting a TV commercial -- find an odd solace and pensive freedom to be real in each other's company, away from their lives in America.",
      "poster": "https://image.tmdb.org/t/p/w500/3jCLmYDIIiSMPujbwygNpqdpM8N.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/6ITVHoipvxAS8luzKtHTbPaHLtT.jpg",
      "director": "Sofia Coppola",
      "cast": "Bill Murray, Scarlett Johansson, Giovanni Ribisi, Anna Faris, Akiko Takeshita",
      "runtime": 102,
      "imdbLink": "https://www.imdb.com/title/tt0335266/",
      "reason": {
        "en": "A quiet, neon-lit neon nocturne of two lonely souls wandering Tokyo.",
        "tr": "Tokyo'da dolaşan iki yalnız ruhun sessiz, neon ışıklı gece şarkısı."
      }
    },
    {
      "id": 10403,
      "title": "The Player",
      "year": 1992,
      "rating": "7.2",
      "genres": "Mystery, Drama, Thriller, Comedy, Crime",
      "overview": "A Hollywood studio executive is being sent death threats by a writer whose script he rejected - but which one?",
      "poster": "https://image.tmdb.org/t/p/w500/tZ3kDut2dhFVGkWNEn9xoCHCNAx.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/rXj1UrzBqsbiCbH1ntJ5yDeysYc.jpg",
      "director": "Robert Altman",
      "cast": "Tim Robbins, Greta Scacchi, Fred Ward, Whoopi Goldberg, Peter Gallagher",
      "runtime": 124,
      "imdbLink": "https://www.imdb.com/title/tt0105151/",
      "reason": {
        "en": "A black-and-white poetic masterpiece of angels listening to human thoughts.",
        "tr": "İnsan düşüncelerini dinleyen meleklerin siyah-beyaz, şiirsel şaheseri."
      }
    },
    {
      "id": 10315,
      "title": "Fantastic Mr. Fox",
      "year": 2009,
      "rating": "7.8",
      "genres": "Adventure, Animation, Comedy, Family",
      "overview": "The Fantastic Mr. Fox, bored with his current life, plans a heist against the three local farmers. The farmers, tired of sharing their chickens with the sly fox, seek revenge against him and his family.",
      "poster": "https://image.tmdb.org/t/p/w500/euZyZb6iGreujYKrGyZHRddhUYh.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/xRxSLhhjPG2D8l0BXi0KdN4IvPt.jpg",
      "director": "Wes Anderson",
      "cast": "George Clooney, Robin Hurlstone, Meryl Streep, Jason Schwartzman, Eric Chase Anderson",
      "runtime": 87,
      "imdbLink": "https://www.imdb.com/title/tt0432283/",
      "reason": {
        "en": "An autumnal, beautifully textured stop-motion adventure of wit and design.",
        "tr": "Zeka ve tasarımla örülü, sonbahar renklerinde, harika dokulu bir stop-motion macera."
      }
    },
    {
      "id": 83666,
      "title": "Moonrise Kingdom",
      "year": 2012,
      "rating": "7.7",
      "genres": "Comedy, Drama, Romance",
      "overview": "Set on an island off the coast of New England in the summer of 1965, Moonrise Kingdom tells the story of two twelve-year-olds who fall in love, make a secret pact, and run away together into the wilderness. As various authorities try to hunt them down, a violent storm is brewing off-shore – and the peaceful island community is turned upside down in more ways than anyone can handle.",
      "poster": "https://image.tmdb.org/t/p/w500/y4SXcbNl6CEF2t36icuzuBioj7K.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/bsYv9IFIGfpAV0oUbe7YTiyxhox.jpg",
      "director": "Wes Anderson",
      "cast": "Jared Gilman, Kara Hayward, Bruce Willis, Edward Norton, Bill Murray",
      "runtime": 94,
      "imdbLink": "https://www.imdb.com/title/tt1748122/",
      "reason": {
        "en": "A symmetrical, vintage-filtered tale of young adventure and escape.",
        "tr": "Gençlik macerası ve kaçışına dair simetrik, nostaljik filtreli bir öykü."
      }
    },
    {
      "id": 398818,
      "title": "Call Me by Your Name",
      "year": 2017,
      "rating": "8.1",
      "genres": "Romance, Drama",
      "overview": "In the summer of 1983, a 17-year-old Elio spends his days in his family's villa in Italy. One day Oliver, a graduate student, arrives to assist Elio's father, a professor of Greco-Roman culture. Soon, Elio and Oliver discover a summer that will alter their lives forever.",
      "poster": "https://image.tmdb.org/t/p/w500/mZ4gBdfkhP9tvLH1DO4m4HYtiyi.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/4Xh2a1WeTp6b8Ksvug0pAMbX3dT.jpg",
      "director": "Luca Guadagnino",
      "cast": "Armie Hammer, Timothée Chalamet, Michael Stuhlbarg, Amira Casar, Esther Garrel",
      "runtime": 132,
      "imdbLink": "https://www.imdb.com/title/tt5726616/",
      "reason": {
        "en": "A sun-drenched, classical music-infused summer romance in northern Italy.",
        "tr": "Kuzey İtalya'da geçen, güneşle yıkanmış, klasik müzikle bezenmiş bir yaz aşkı."
      }
    },
    {
      "id": 80,
      "title": "Before Sunset",
      "year": 2004,
      "rating": "7.8",
      "genres": "Drama, Romance",
      "overview": "Nine years after Jesse and Celine first met, they encounter each other again on the French leg of Jesse's book tour.",
      "poster": "https://m.media-amazon.com/images/M/MV5BMTQ1MjAwNTM5Ml5BMl5BanBnXkFtZTYwNDM0MTc3._V1_.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/v8325Y4hP9L78H8M5Zz5K8yWjMv.jpg",
      "director": "Richard Linklater",
      "cast": "Ethan Hawke, Julie Delpy, Vernon Dobtcheff, Louise-Laure Mariani",
      "runtime": 80,
      "imdbLink": "https://www.imdb.com/title/tt0381681/",
      "reason": {
        "en": "A beautiful, conversational romance that captures the magic of brief encounters in Paris.",
        "tr": "Paris'te kısa buluşmaların büyüsünü yakalayan, diyaloglarla bezeli harika bir aşk hikayesi."
      }
    }
  ],
  "melancholic": [
    {
      "id": 334543,
      "title": "Lion",
      "year": 2016,
      "rating": "8.0",
      "genres": "Drama",
      "overview": "A five-year-old Indian boy gets lost on the streets of Calcutta, thousands of kilometers from home. He survives many challenges before being adopted by a couple in Australia; 25 years later, he sets out to find his lost family.",
      "poster": "https://image.tmdb.org/t/p/w500/iBGRbLvg6kVc7wbS8wDdVHq6otm.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/ycABRSIK1Ff10Tc2A6WJHagp1Co.jpg",
      "director": "Garth Davis",
      "cast": "Dev Patel, Rooney Mara, David Wenham, Nicole Kidman, Abhishek Bharate",
      "runtime": 118,
      "imdbLink": "https://www.imdb.com/title/tt3741834/",
      "reason": {
        "en": "A quiet, devastatingly raw look at grief, cold harbors, and enduring love.",
        "tr": "Kayıp, soğuk limanlar ve kalıcı sevgiye dair sessiz ve sarsıcı derecede samimi bir bakış."
      }
    },
    {
      "id": 152601,
      "title": "Her",
      "year": 2013,
      "rating": "7.8",
      "genres": "Romance, Science Fiction, Drama",
      "overview": "In the not so distant future, Theodore, a lonely writer, purchases a newly developed operating system designed to meet the user's every need. To Theodore's surprise, a romantic relationship develops between him and his operating system. This unconventional love story blends science fiction and romance in a sweet tale that explores the nature of love and the ways that technology isolates and connects us all.",
      "poster": "https://image.tmdb.org/t/p/w500/eCOtqtfvn7mxGl6nfmq4b1exJRc.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/nG5zmbVeYlcDhckrPAe06fArywn.jpg",
      "director": "Spike Jonze",
      "cast": "Joaquin Phoenix, Scarlett Johansson, Lynn Adrianna, Lisa Renee Pitts, Gabe Gomez",
      "runtime": 126,
      "imdbLink": "https://www.imdb.com/title/tt1798709/",
      "reason": {
        "en": "A soft, pastel-hued look at intimacy in a quiet, design-perfect future.",
        "tr": "Sessiz ve tasarım harikası bir gelecekte yakınlığa pastel tonlarda yumuşak bir bakış."
      }
    },
    {
      "id": 142,
      "title": "Brokeback Mountain",
      "year": 2005,
      "rating": "7.8",
      "genres": "Drama, Romance",
      "overview": "In 1960s Wyoming, two men develop a strong emotional and sexual relationship that endures as a lifelong connection complicating their lives as they get married and start families of their own.",
      "poster": "https://image.tmdb.org/t/p/w500/aByfQOQBNa4CMFwIgq3QrqY2ZHh.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/vXzqV2RtJlT9WhNEM4NYWCEC6ZI.jpg",
      "director": "Ang Lee",
      "cast": "Heath Ledger, Jake Gyllenhaal, Michelle Williams, Anne Hathaway, Randy Quaid",
      "runtime": 134,
      "imdbLink": "https://www.imdb.com/title/tt0388795/",
      "reason": {
        "en": "A sweeping, heartbreaking tragedy of hidden love against cold mountain peaks.",
        "tr": "Soğuk dağ doruklarında gizli kalan bir aşkın sürükleyici, yürek burkan trajedisi."
      }
    },
    {
      "id": 641,
      "title": "Requiem for a Dream",
      "year": 2000,
      "rating": "8.0",
      "genres": "Crime, Drama",
      "overview": "The drug-induced utopias of four Coney Island residents are shattered when their addictions run deep.",
      "poster": "https://image.tmdb.org/t/p/w500/9BTwsLaMVHOGFlmsSlx5QYCaXb.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/fAGYRJCujRBMw7TCuTp893eSG8e.jpg",
      "director": "Darren Aronofsky",
      "cast": "Ellen Burstyn, Jared Leto, Jennifer Connelly, Marlon Wayans, Christopher McDonald",
      "runtime": 102,
      "imdbLink": "https://www.imdb.com/title/tt0180093/",
      "reason": {
        "en": "A dark, hypnotic, and visual spiral of addiction and fading dreams.",
        "tr": "Bağımlılığın ve solan düşlerin karanlık, hipnotik ve görsel sarmalı."
      }
    },
    {
      "id": 45849,
      "title": "Strikeforce: Shamrock vs. Diaz",
      "year": 2009,
      "rating": "0.0",
      "genres": "",
      "overview": "Strikeforce: Shamrock vs. Diaz was a mixed martial arts event held by Strikeforce on April 11, 2009 at the HP Pavilion in San Jose, California. It was the first event promoted by Strikeforce after their acquisition of assets from the defunct EliteXC promotion through its parent company ProElite. It aired on the Showtime cable network and online through Strikeforce All Access.Gus Johnson, Mauro Ranallo and Pat Miletich were commentating during the broadcast and Jimmy Lennon Jr. was the ring announcer. The official attendance was announced to be 14,409.",
      "poster": "https://image.tmdb.org/t/p/w500/mFay6j3xlM6CpUnIjXQReCAztaj.jpg",
      "backdrop": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1280&auto=format&fit=crop&q=60",
      "director": "Unknown Director",
      "cast": "Gilbert Melendez, Rodrigo Damm, Nick Diaz, Frank Shamrock, Scott Smith",
      "runtime": 147,
      "imdbLink": "",
      "reason": {
        "en": "A raw, intimate, and non-linear decay of a relationship shot on gritty film.",
        "tr": "Bir ilişkinin pürüzlü filme çekilmiş, doğrusal olmayan, ham ve samimi çöküşü."
      }
    },
    {
      "id": 1389,
      "title": "Out of Sight",
      "year": 1998,
      "rating": "6.7",
      "genres": "Romance, Comedy, Crime",
      "overview": "Meet Jack Foley, a smooth criminal who bends the law and is determined to make one last heist. Karen Sisco is a federal marshal who chooses all the right moves … and all the wrong guys. Now they're willing to risk it all to find out if there's more between them than just the law.",
      "poster": "https://image.tmdb.org/t/p/w500/v49q7AMR3pB4M762woWB1NYMCLF.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/fsUaDSKP9Vl1tewpUUnKsBOiOfR.jpg",
      "director": "Steven Soderbergh",
      "cast": "George Clooney, Jennifer Lopez, Ving Rhames, Don Cheadle, Steve Zahn",
      "runtime": 123,
      "imdbLink": "https://www.imdb.com/title/tt0120780/",
      "reason": {
        "en": "A visual, multi-era opera about love, mortality, and the tree of life.",
        "tr": "Aşk, ölümlülük ve hayat ağacı hakkında görsel, çok çağlı bir opera."
      }
    },
    {
      "id": 4960,
      "title": "Synecdoche, New York",
      "year": 2008,
      "rating": "7.5",
      "genres": "Drama",
      "overview": "A theater director struggles with his work, and the women in his life, as he attempts to create a life-size replica of New York inside a warehouse as part of his new play.",
      "poster": "https://image.tmdb.org/t/p/w500/5UwdhrjXhUgsiDhe1dpS9z4yj7q.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/insPcjOIWFf6Uc9DR0ORgXATqSM.jpg",
      "director": "Charlie Kaufman",
      "cast": "Philip Seymour Hoffman, Samantha Morton, Michelle Williams, Catherine Keener, Emily Watson",
      "runtime": 124,
      "imdbLink": "https://www.imdb.com/title/tt0383028/",
      "reason": {
        "en": "A massive, theatrical exploration of decay, art, and the ticking clock of life.",
        "tr": "Çürüme, sanat ve hayatın tıkırdayan saati üzerine devasa, tiyatral bir keşif."
      }
    },
    {
      "id": 62215,
      "title": "Melancholia",
      "year": 2011,
      "rating": "7.2",
      "genres": "Drama, Science Fiction",
      "overview": "Two sisters find their already strained relationship challenged as a mysterious new planet threatens to collide with Earth.",
      "poster": "https://image.tmdb.org/t/p/w500/fMneszMiQuTKY8JUXrGGB5vwqJf.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/qzrS5ShZZPsPdhM5ZbcQKG7fwFo.jpg",
      "director": "Lars von Trier",
      "cast": "Kirsten Dunst, Charlotte Gainsbourg, Kiefer Sutherland, Alexander Skarsgård, Cameron Spurr",
      "runtime": 136,
      "imdbLink": "https://www.imdb.com/title/tt1527186/",
      "reason": {
        "en": "A beautiful, glacial depiction of depression and cosmic collision.",
        "tr": "Depresyon ve kozmik çarpışmanın güzel, buz gibi bir tasviri."
      }
    },
    {
      "id": 86829,
      "title": "Inside Llewyn Davis",
      "year": 2013,
      "rating": "7.2",
      "genres": "Drama, Music",
      "overview": "In Greenwich Village in the early 1960s, gifted but volatile folk musician Llewyn Davis struggles with money, relationships, and his uncertain future.",
      "poster": "https://image.tmdb.org/t/p/w500/nNxK3pC3DMpPpWKMvo2p3liREVT.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/kdkCTC6Cl20TJSf4B1eIJXAFeXl.jpg",
      "director": "Joel Coen",
      "cast": "Oscar Isaac, Carey Mulligan, Justin Timberlake, Ethan Phillips, Robin Bartlett",
      "runtime": 105,
      "imdbLink": "https://www.imdb.com/title/tt2042568/",
      "reason": {
        "en": "A winter-cold portrait of a folk singer wandering the snow-covered streets of Greenwich Village.",
        "tr": "Greenwich Village'ın karla kaplı sokaklarında dolaşan bir halk şarkıcısının kış soğuğu portresi."
      }
    },
    {
      "id": 84892,
      "title": "The Perks of Being a Wallflower",
      "year": 2012,
      "rating": "7.8",
      "genres": "Drama",
      "overview": "Pittsburgh, Pennsylvania, 1991. High school freshman Charlie is a wallflower, always watching life from the sidelines, until two senior students, Sam and her stepbrother Patrick, become his mentors, helping him discover the joys of friendship, music and love.",
      "poster": "https://image.tmdb.org/t/p/w500/aKCvdFFF5n80P2VdS7d8YBwbCjh.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/8d9r0Ie7S6ly55pVoEP2nyVJzYA.jpg",
      "director": "Stephen Chbosky",
      "cast": "Logan Lerman, Emma Watson, Ezra Miller, Mae Whitman, Kate Walsh",
      "runtime": 103,
      "imdbLink": "https://www.imdb.com/title/tt1659337/",
      "reason": {
        "en": "An empathetic, cassette-tape flavored look at growing up and trauma.",
        "tr": "Büyümek ve travmaya dair empatik, kaset çalar tadında bir bakış."
      }
    },
    {
      "id": 843,
      "title": "In the Mood for Love",
      "year": 2000,
      "rating": "8.1",
      "genres": "Drama, Romance",
      "overview": "In 1960s Hong Kong, two neighbors form an intimate bond after making a discovery about their spouses in this visually stunning tale of unrequited love.",
      "poster": "https://image.tmdb.org/t/p/w500/iYypPT4bhqXfq1b6EnmxvRt6b2Y.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/ffQFnAUm2Uu4RU0nijpjPRf9TBT.jpg",
      "director": "Wong Kar-Wai",
      "cast": "Maggie Cheung, Tony Leung Chiu-wai, Siu Ping-Lam, Rebecca Pan, Kelly Lai Chen",
      "runtime": 99,
      "imdbLink": "https://www.imdb.com/title/tt0118694/",
      "reason": {
        "en": "A masterpiece of restrained passion, rain-soaked alleys, and quiet sorrow.",
        "tr": "Dizginlenmiş tutku, yağmurla ıslanmış ara sokaklar ve sessiz hüznün başyapıtı."
      }
    },
    {
      "id": 531428,
      "title": "Portrait of a Lady on Fire",
      "year": 2019,
      "rating": "8.1",
      "genres": "Drama, Romance",
      "overview": "On an isolated island in Brittany at the end of the eighteenth century, a female painter is obliged to paint a wedding portrait of a young woman.",
      "poster": "https://image.tmdb.org/t/p/w500/2LquGwEhbg3soxSCs9VNyh5VJd9.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/ivJ5UzT6IzucLVfbZwCCwiJJoBz.jpg",
      "director": "Céline Sciamma",
      "cast": "Noémie Merlant, Adèle Haenel, Luàna Bajrami, Valeria Golino, Christel Baras",
      "runtime": 121,
      "imdbLink": "https://www.imdb.com/title/tt8613070/",
      "reason": {
        "en": "A fiery, painterly period piece of glances, memory, and brief freedom.",
        "tr": "Bakışlar, hafıza ve kısa süreli özgürlüğe dair ateşli, resimsel bir dönem yapıtı."
      }
    },
    {
      "id": 785084,
      "title": "The Whale",
      "year": 2022,
      "rating": "7.8",
      "genres": "Drama",
      "overview": "A reclusive English teacher suffering from severe obesity attempts to reconnect with his estranged teenage daughter for one last chance at redemption.",
      "poster": "https://image.tmdb.org/t/p/w500/jQ0gylJMxWSL490sy0RrPj1Lj7e.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/46FRuCeAn6TrS4F1P4F9zhyCpyo.jpg",
      "director": "Darren Aronofsky",
      "cast": "Brendan Fraser, Sadie Sink, Ty Simpkins, Hong Chau, Samantha Morton",
      "runtime": 117,
      "imdbLink": "https://www.imdb.com/title/tt13833688/",
      "reason": {
        "en": "A chamber piece detailing regret, redemption, and the search for beauty.",
        "tr": "Pişmanlık, kefaret ve güzellik arayışını detaylandıran bir oda draması."
      }
    },
    {
      "id": 965150,
      "title": "Aftersun",
      "year": 2022,
      "rating": "7.7",
      "genres": "Drama",
      "overview": "Sophie reflects on the shared joy and private melancholy of a holiday she took with her father twenty years earlier. Memories fill the gaps between camcorder footages as she tries to reconcile the father she knew with the troubled man she didn't.",
      "poster": "https://image.tmdb.org/t/p/w500/evKz85EKouVbIr51zy5fOtpNRPg.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/4jdduww9j5RyzO4ITRcuBFhqNN1.jpg",
      "director": "Charlotte Wells",
      "cast": "Paul Mescal, Frankie Corio, Brooklyn Toulson, Celia Rowlson-Hall, Sally Messham",
      "runtime": 101,
      "imdbLink": "https://www.imdb.com/title/tt19770238/",
      "reason": {
        "en": "A hazy, nostalgic video-camera memory of a final summer with a father.",
        "tr": "Bir babayla geçirilen son yaza dair puslu, nostaljik bir el kamerası anısı."
      }
    },
    {
      "id": 11216,
      "title": "Cinema Paradiso",
      "year": 1988,
      "rating": "8.4",
      "genres": "Drama, Romance",
      "overview": "A filmmaker recalls his childhood, when he fell in love with the movies at his village's theater and formed a deep friendship with the theater's projectionist.",
      "poster": "https://image.tmdb.org/t/p/w500/gCI2AeMV4IHSewhJkzsur5MEp6R.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/zoVeIgKzGJzpdG6Gwnr7iOYfIMU.jpg",
      "director": "Giuseppe Tornatore",
      "cast": "Philippe Noiret, Jacques Perrin, Marco Leonardi, Salvatore Cascio, Agnese Nano",
      "runtime": 124,
      "imdbLink": "https://www.imdb.com/title/tt0095765/",
      "reason": {
        "en": "A sweeping, tear-soaked love letter to celluloid and childhood cinema.",
        "tr": "Selüloide ve çocukluk sinemasına yazılmış, gözyaşlarıyla yıkanmış görkemli bir aşk mektubu."
      }
    },
    {
      "id": 38,
      "title": "Eternal Sunshine of the Spotless Mind",
      "year": 2004,
      "rating": "8.1",
      "genres": "Science Fiction, Drama, Romance",
      "overview": "Joel Barish, heartbroken that his girlfriend underwent a procedure to erase him from her memory, decides to do the same. However, as he watches his memories of her fade away, he realises that he still loves her, and may be too late to correct his mistake.",
      "poster": "https://image.tmdb.org/t/p/w500/5MwkWH9tYHv3mV9OdYTMR5qreIz.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/W1ffLQGHoxfAOq0ZYdPtJlvAdb.jpg",
      "director": "Michel Gondry",
      "cast": "Jim Carrey, Kate Winslet, Kirsten Dunst, Mark Ruffalo, Elijah Wood",
      "runtime": 108,
      "imdbLink": "https://www.imdb.com/title/tt0338013/",
      "reason": {
        "en": "A surreal, fragmented romance exploring the hazy corridors of memory.",
        "tr": "Hafızanın puslu köşelerinde geçen, gerçeküstü ve parça parça bir aşk hikayesi."
      }
    },
    {
      "id": 428493,
      "title": "God's Own Country",
      "year": 2017,
      "rating": "7.7",
      "genres": "Romance, Drama",
      "overview": "A young farmer in rural Yorkshire numbs his daily frustrations with binge drinking and casual sex, until the arrival of a Romanian migrant worker.",
      "poster": "https://image.tmdb.org/t/p/w500/hKJz8Moim43P1f1kGrM9Gh0c0rf.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/8lWceqnTavoELCz7TP4pG9pd1CU.jpg",
      "director": "Francis Lee",
      "cast": "Josh O'Connor, Alec Secăreanu, Gemma Jones, Ian Hart, Harry Lister Smith",
      "runtime": 104,
      "imdbLink": "https://www.imdb.com/title/tt5635086/",
      "reason": {
        "en": "A silent, sheet-draped ghost observing the slow, cosmic passage of time.",
        "tr": "Zamanın yavaş, kozmik geçişini gözlemleyen çarşafa bürünmüş sessiz bir hayalet."
      }
    },
    {
      "id": 810693,
      "title": "Jujutsu Kaisen 0",
      "year": 2021,
      "rating": "8.1",
      "genres": "Animation, Action, Fantasy",
      "overview": "Yuta Okkotsu is a nervous high school student who is suffering from a serious problem—his childhood friend Rika has turned into a curse and won't leave him alone. Since Rika is no ordinary curse, his plight is noticed by Satoru Gojo, a teacher at Jujutsu High, a school where fledgling exorcists learn how to combat curses. Gojo convinces Yuta to enroll, but can he learn enough in time to confront the curse that haunts him?",
      "poster": "https://image.tmdb.org/t/p/w500/23oJaeBh0FDk2mQ2P240PU9Xxfh.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/rcEDPOOOUTLFxLLQJggfLffbofe.jpg",
      "director": "Sunghoo Park",
      "cast": "Megumi Ogata, Kana Hanazawa, Yuichi Nakamura, Takahiro Sakurai, Mikako Komatsu",
      "runtime": 105,
      "imdbLink": "https://www.imdb.com/title/tt14331144/",
      "reason": {
        "en": "A dark, tragicomic breakup of friendship set against wind-swept Irish cliffs.",
        "tr": "Rüzgarlı İrlanda uçurumlarında geçen, dostluğun karanlık ve trajikomik bitişi."
      }
    },
    {
      "id": 424,
      "title": "Schindler's List",
      "year": 1993,
      "rating": "8.6",
      "genres": "Drama, History, War",
      "overview": "The true story of how businessman Oskar Schindler saved over a thousand Jewish lives from the Nazis while they worked as slaves in his factory during World War II.",
      "poster": "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/zb6fM1CX41D9rF9hdgclu0peUmy.jpg",
      "director": "Steven Spielberg",
      "cast": "Liam Neeson, Ben Kingsley, Ralph Fiennes, Caroline Goodall, Jonathan Sagall",
      "runtime": 195,
      "imdbLink": "https://www.imdb.com/title/tt0108052/",
      "reason": {
        "en": "A heartbreaking, essential epic of humanity in the darkest chapter of history.",
        "tr": "Tarihin en karanlık döneminde insanlığa dair yürek burkan, can alıcı bir destan."
      }
    },
    {
      "id": 207,
      "title": "Dead Poets Society",
      "year": 1989,
      "rating": "8.3",
      "genres": "Drama",
      "overview": "At an elite boys' boarding school, an unorthodox English teacher inspires his students to seize the day and look at poetry in a different way.",
      "poster": "https://image.tmdb.org/t/p/w500/37O445cR2qgJgGfJ3nB6o8Y4B4G.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/4o7u7N3y47mO0lPz5y4s3u2t1r.jpg",
      "director": "Peter Weir",
      "cast": "Robin Williams, Robert Sean Leonard, Ethan Hawke, Josh Charles, Gale Hansen",
      "runtime": 128,
      "imdbLink": "https://www.imdb.com/title/tt0097165/",
      "reason": {
        "en": "A tragic, inspiring classic about the beauty of individuality and the pain of lost dreams.",
        "tr": "Bireyselliğin güzelliği ve solan düşlerin acısı hakkında ilham verici ve trajik bir klasik."
      }
    }
  ],
  "adrenaline": [
    {
      "id": 76341,
      "title": "Mad Max: Fury Road",
      "year": 2015,
      "rating": "7.6",
      "genres": "Action, Adventure, Science Fiction",
      "overview": "An apocalyptic story set in the furthest reaches of our planet, in a stark desert landscape where humanity is broken, and most everyone is crazed fighting for the necessities of life. Within this world exist two rebels on the run who just might be able to restore order.",
      "poster": "https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/uT895WNwm0aIJRtGizcQhrejWUo.jpg",
      "director": "George Miller",
      "cast": "Tom Hardy, Charlize Theron, Nicholas Hoult, Hugh Keays-Byrne, Josh Helman",
      "runtime": 121,
      "imdbLink": "https://www.imdb.com/title/tt1392190/",
      "reason": {
        "en": "A high-octane, practical-effect masterpiece of fire, rust, and desert opera.",
        "tr": "Ateş, pas ve çöl operasının yüksek oktanlı, pratik efektli başyapıtı."
      }
    },
    {
      "id": 245891,
      "title": "John Wick",
      "year": 2014,
      "rating": "7.5",
      "genres": "Action, Thriller",
      "overview": "Ex-hitman John Wick comes out of retirement to track down the gangsters that took everything from him.",
      "poster": "https://image.tmdb.org/t/p/w500/wXqWR7dHncNRbxoEGybEy7QTe9h.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/ff2ti5DkA9UYLzyqhQfI2kZqEuh.jpg",
      "director": "Chad Stahelski",
      "cast": "Keanu Reeves, Michael Nyqvist, Alfie Allen, Willem Dafoe, Dean Winters",
      "runtime": 101,
      "imdbLink": "https://www.imdb.com/title/tt2911666/",
      "reason": {
        "en": "A neon-soaked, tactical ballet of rapid movements and mythic hitmen.",
        "tr": "Hızlı hareketler ve efsanevi tetikçilerin neon ışıklı, taktiksel balesi."
      }
    },
    {
      "id": 562,
      "title": "Die Hard",
      "year": 1988,
      "rating": "7.8",
      "genres": "Action, Thriller",
      "overview": "High above the city of L.A. a team of terrorists has seized a building, taken hostages, and declared war. One man has manages to escape... An off-duty cop hiding somewhere inside. He's alone, tired... and the only chance anyone has got.",
      "poster": "https://image.tmdb.org/t/p/w500/7Bjd8kfmDSOzpmhySpEhkUyK2oH.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/bvk2AAH64lP2YZs02Q3jskfHT8j.jpg",
      "director": "John McTiernan",
      "cast": "Bruce Willis, Alan Rickman, Alexander Godunov, Bonnie Bedelia, Reginald VelJohnson",
      "runtime": 132,
      "imdbLink": "https://www.imdb.com/title/tt0095016/",
      "reason": {
        "en": "The gold standard of action: confined, tense, witty, and explosive.",
        "tr": "Aksiyonun altın standardı: sınırlı alan, gerilim, zeka ve patlamalar."
      }
    },
    {
      "id": 155,
      "title": "The Dark Knight",
      "year": 2008,
      "rating": "8.5",
      "genres": "Action, Crime, Thriller",
      "overview": "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker.",
      "poster": "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/cfT29Im5VDvjE0RpyKOSdCKZal7.jpg",
      "director": "Christopher Nolan",
      "cast": "Christian Bale, Heath Ledger, Aaron Eckhart, Michael Caine, Maggie Gyllenhaal",
      "runtime": 152,
      "imdbLink": "https://www.imdb.com/title/tt0468569/",
      "reason": {
        "en": "An operatic, gritty crime saga of chaos, philosophy, and city-scale terror.",
        "tr": "Kaos, felsefe ve şehir çapında terörün operatik, pürüzlü suç destanı."
      }
    },
    {
      "id": 1637,
      "title": "Speed",
      "year": 1994,
      "rating": "7.2",
      "genres": "Action, Thriller",
      "overview": "Tensions run high when a crazed bomber rigs a Los Angeles bus with a device that will kill everyone on board if the vehicle's speed dips below fifty miles per hour.",
      "poster": "https://image.tmdb.org/t/p/w500/82PkCE4R95KhHICUDF7G4Ly2z3l.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/lywmuPU5Hr1Mnpb9UGeDbILmkTx.jpg",
      "director": "Jan de Bont",
      "cast": "Keanu Reeves, Dennis Hopper, Sandra Bullock, Joe Morton, Jeff Daniels",
      "runtime": 116,
      "imdbLink": "https://www.imdb.com/title/tt0111257/",
      "reason": {
        "en": "A relentless, high-pressure race against speed limits and collapsing roads.",
        "tr": "Hız sınırlarına ve çöken yollara karşı amansız, yüksek basınçlı bir yarış."
      }
    },
    {
      "id": 353081,
      "title": "Mission: Impossible - Fallout",
      "year": 2018,
      "rating": "7.5",
      "genres": "Action, Adventure",
      "overview": "When an IMF mission ends badly, the world is faced with dire consequences. As Ethan Hunt takes it upon himself to fulfill his original briefing, the CIA begin to question his loyalty and his motives. The IMF team find themselves in a race against time, hunted by assassins while trying to prevent a global catastrophe.",
      "poster": "https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/5jnoAA74Qwb5w6B9FMvnc20n6Ie.jpg",
      "director": "Christopher McQuarrie",
      "cast": "Tom Cruise, Henry Cavill, Ving Rhames, Simon Pegg, Rebecca Ferguson",
      "runtime": 147,
      "imdbLink": "https://www.imdb.com/title/tt4912910/",
      "reason": {
        "en": "An escalating chain of logic-defying stunts and kinetic pacing.",
        "tr": "Mantık sınırlarını zorlayan dublörlüklerin ve kinetik temponun tırmanan zinciri."
      }
    },
    {
      "id": 339403,
      "title": "Baby Driver",
      "year": 2017,
      "rating": "7.4",
      "genres": "Action, Crime",
      "overview": "After being coerced into working for a crime boss, a young getaway driver finds himself taking part in a heist doomed to fail.",
      "poster": "https://image.tmdb.org/t/p/w500/tYzFuYXmT8LOYASlFCkaPiAFAl0.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/yir5430WblZSZuIMd9C6pIZerfA.jpg",
      "director": "Edgar Wright",
      "cast": "Ansel Elgort, Kevin Spacey, Lily James, Jon Hamm, Jamie Foxx",
      "runtime": 113,
      "imdbLink": "https://www.imdb.com/title/tt3890160/",
      "reason": {
        "en": "A music-synced car chase musical that operates at a high-speed pulse.",
        "tr": "Yüksek hızlı bir nabızla işleyen, müzikle senkronize bir araba takibi müzikali."
      }
    },
    {
      "id": 1985,
      "title": "The Constant Gardener",
      "year": 2005,
      "rating": "7.0",
      "genres": "Drama, Mystery, Thriller",
      "overview": "Justin Quayle is a low-level British diplomat who has always gone about his work very quietly, not causing any problems. But after his radical wife Tessa is killed he becomes determined to find out why, thrusting himself into the middle of a very dangerous conspiracy.",
      "poster": "https://image.tmdb.org/t/p/w500/nkXq7V7mmJVbvwZGr3nxkHo7HkS.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/ldPtMaobGaG7sSrKM1c9Vnd6UGq.jpg",
      "director": "Fernando Meirelles",
      "cast": "Ralph Fiennes, Rachel Weisz, Danny Huston, Bill Nighy, Pete Postlethwaite",
      "runtime": 129,
      "imdbLink": "https://www.imdb.com/title/tt0387131/",
      "reason": {
        "en": "A video-game style hyper-action trip powered by non-stop chemical adrenaline.",
        "tr": "Kesintisiz kimyasal adrenalinle beslenen video oyunu tarzında bir hiper aksiyon."
      }
    },
    {
      "id": 280,
      "title": "Terminator 2: Judgment Day",
      "year": 1991,
      "rating": "8.2",
      "genres": "Action, Thriller, Science Fiction",
      "overview": "Ten years after the events of the original, a reprogrammed T-800 is sent back in time to protect young John Connor from the shape-shifting T-1000. Together with his mother Sarah, he fights to stop Skynet from triggering a nuclear apocalypse.",
      "poster": "https://image.tmdb.org/t/p/w500/jFTVD4XoWQTcg7wdyJKa8PEds5q.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/izkMjmhauFx9DjoBQqM5sM5WAwE.jpg",
      "director": "James Cameron",
      "cast": "Arnold Schwarzenegger, Linda Hamilton, Edward Furlong, Robert Patrick, Earl Boen",
      "runtime": 137,
      "imdbLink": "https://www.imdb.com/title/tt0103064/",
      "reason": {
        "en": "A relentless, heavy-metal chase featuring groundbreaking liquid-metal horror.",
        "tr": "Çığır açan sıvı metal dehşetini barındıran amansız, heavy metal bir takip."
      }
    },
    {
      "id": 603,
      "title": "The Matrix",
      "year": 1999,
      "rating": "8.2",
      "genres": "Action, Science Fiction",
      "overview": "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.",
      "poster": "https://image.tmdb.org/t/p/w500/aOIuZAjPaRIE6CMzbazvcHuHXDc.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/tlm8UkiQsitc8rSuIAscQDCnP8d.jpg",
      "director": "Lana Wachowski",
      "cast": "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss, Hugo Weaving, Gloria Foster",
      "runtime": 136,
      "imdbLink": "https://www.imdb.com/title/tt0133093/",
      "reason": {
        "en": "A cyberpunk, code-dripping revolution that redefined action cinema forever.",
        "tr": "Aksiyon sinemasını sonsuza dek yeniden tanımlayan, kod sızdıran bir siberpunk devrimi."
      }
    },
    {
      "id": 244786,
      "title": "Whiplash",
      "year": 2014,
      "rating": "8.4",
      "genres": "Drama, Music, Thriller",
      "overview": "Under the direction of a ruthless instructor, a talented young drummer begins to pursue perfection at any cost, even his humanity.",
      "poster": "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/wbQa0EnWUyRzQ5d1pHLNRlmsCUP.jpg",
      "director": "Damien Chazelle",
      "cast": "Miles Teller, J.K. Simmons, Paul Reiser, Melissa Benoist, Austin Stowell",
      "runtime": 107,
      "imdbLink": "https://www.imdb.com/title/tt2582802/",
      "reason": {
        "en": "A sweat-and-blood tempo thriller that turns jazz drumming into a battlefield.",
        "tr": "Caz davulculuğunu bir savaş alanına dönüştüren ter ve kanla yıkanmış bir tempo gerilimi."
      }
    },
    {
      "id": 361743,
      "title": "Top Gun: Maverick",
      "year": 2022,
      "rating": "8.2",
      "genres": "Action, Drama",
      "overview": "After more than thirty years of service as one of the Navy’s top aviators, and dodging the advancement in rank that would ground him, Pete “Maverick” Mitchell finds himself training a detachment of TOP GUN graduates for a specialized mission the likes of which no living pilot has ever seen.",
      "poster": "https://image.tmdb.org/t/p/w500/n0YuM4f5lvGAP6MAW2kBIzugXnc.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/AaV1YIdWKnjAIAOe8UUKBFm327v.jpg",
      "director": "Joseph Kosinski",
      "cast": "Tom Cruise, Miles Teller, Jennifer Connelly, Bashir Salahuddin, Jon Hamm",
      "runtime": 131,
      "imdbLink": "https://www.imdb.com/title/tt1745960/",
      "reason": {
        "en": "A high-g-force, practical jet-action thrill that demands big screens.",
        "tr": "Büyük ekranlar gerektiren yüksek g-kuvvetli, gerçekçi bir jet aksiyonu heyecanı."
      }
    },
    {
      "id": 718930,
      "title": "Bullet Train",
      "year": 2022,
      "rating": "7.4",
      "genres": "Action, Comedy, Thriller",
      "overview": "Unlucky assassin Ladybug is determined to do his job peacefully after one too many gigs gone off the rails. Fate, however, may have other plans, as Ladybug's latest mission puts him on a collision course with lethal adversaries from around the globe—all with connected, yet conflicting, objectives—on the world's fastest train.",
      "poster": "https://image.tmdb.org/t/p/w500/j8szC8OgrejDQjjMKSVXyaAjw3V.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/y2Ca1neKke2mGPMaHzlCNDVZqsK.jpg",
      "director": "David Leitch",
      "cast": "Brad Pitt, Joey King, Aaron Taylor-Johnson, Brian Tyree Henry, Andrew Koji",
      "runtime": 126,
      "imdbLink": "https://www.imdb.com/title/tt12593682/",
      "reason": {
        "en": "A neon, hyper-stylized assassin train ride packed with fast-paced combat.",
        "tr": "Hızlı dövüşlerle dolu, neon renklerde, aşırı stilize bir suikastçı tren yolculuğu."
      }
    },
    {
      "id": 24,
      "title": "Kill Bill: Vol. 1",
      "year": 2003,
      "rating": "8.0",
      "genres": "Action, Crime",
      "overview": "An assassin is shot by her ruthless employer, Bill, and other members of their assassination circle – but she lives to plot her vengeance.",
      "poster": "https://image.tmdb.org/t/p/w500/v7TaX8kXMXs5yFFGR41guUDNcnB.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/iffzIhuLAO38Po6sh1s6ZEVwlNL.jpg",
      "director": "Quentin Tarantino",
      "cast": "Uma Thurman, Lucy Liu, Vivica A. Fox, Daryl Hannah, David Carradine",
      "runtime": 111,
      "imdbLink": "https://www.imdb.com/title/tt0266697/",
      "reason": {
        "en": "A stylized, yellow-suited homage to martial arts and cinematic revenge.",
        "tr": "Dövüş sanatlarına ve sinematik intikama sarı tulumlu, stilize bir saygı duruşu."
      }
    },
    {
      "id": 545609,
      "title": "Extraction",
      "year": 2020,
      "rating": "7.3",
      "genres": "Action, Thriller",
      "overview": "A hardened gun-for-hire's latest mission becomes a soul-searching race to survive when he's sent into Bangladesh to rescue a drug lord's kidnapped son.",
      "poster": "https://image.tmdb.org/t/p/w500/nygOUcBKPHFTbxsYRFZVePqgPK6.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/1R6cvRtZgsYCkh8UFuWFN33xBP4.jpg",
      "director": "Sam Hargrave",
      "cast": "Chris Hemsworth, Rudhraksh Jaiswal, Randeep Hooda, Golshifteh Farahani, Pankaj Tripathi",
      "runtime": 116,
      "imdbLink": "https://www.imdb.com/title/tt8936646/",
      "reason": {
        "en": "A bruising, single-take style extraction mission with brutal choreography.",
        "tr": "Vahşi koreografiye sahip, tek plan çekim tarzında yıpratıcı bir kurtarma görevi."
      }
    },
    {
      "id": 273481,
      "title": "Sicario",
      "year": 2015,
      "rating": "7.4",
      "genres": "Action, Crime, Thriller",
      "overview": "An idealistic FBI agent is enlisted by a government task force to aid in the escalating war against drugs at the border area between the U.S. and Mexico.",
      "poster": "https://image.tmdb.org/t/p/w500/lz8vNyXeidqqOdJW9ZjnDAMb5Vr.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/fKPgObonYgPgCdu88yjV7Hpn7Dp.jpg",
      "director": "Denis Villeneuve",
      "cast": "Emily Blunt, Benicio del Toro, Josh Brolin, Victor Garber, Jon Bernthal",
      "runtime": 122,
      "imdbLink": "https://www.imdb.com/title/tt3397884/",
      "reason": {
        "en": "A tense, heartbeat-pulsing border-thriller with dark, ominous tones.",
        "tr": "Karanlık, uğursuz tonlara sahip, kalp atışlarını hızlandıran gergin bir sınır gerilimi."
      }
    },
    {
      "id": 94329,
      "title": "The Raid",
      "year": 2012,
      "rating": "7.4",
      "genres": "Action, Thriller, Crime",
      "overview": "Deep in the heart of Jakarta's slums lies an impenetrable safe house for the world's most dangerous killers and gangsters. Until now, the run-down apartment block has been considered untouchable to even the bravest of police. Cloaked under the cover of pre-dawn darkness and silence, an elite swat team is tasked with raiding the safe house in order to take down the notorious drug lord that runs it.  But when a chance encounter with a spotter blows their cover and news of their assault reaches the drug lord, the building's lights are cut and all the exits blocked. Stranded on the sixth floor with no way out, the unit must fight their way through the city's worst to survive their mission. Starring Indonesian martial arts sensation Iko Uwais.",
      "poster": "https://image.tmdb.org/t/p/w500/Abnm1Ws3JH0ReCfEhLMPwPcMcGO.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/kFD6fVwnrHq085JIHCDXsSIqAZf.jpg",
      "director": "Gareth Evans",
      "cast": "Iko Uwais, Joe Taslim, Donny Alamsyah, Yayan Ruhian, Pierre Gruno",
      "runtime": 101,
      "imdbLink": "https://www.imdb.com/title/tt1899353/",
      "reason": {
        "en": "A relentless, bone-breaking ascent up a drug lord's apartment complex.",
        "tr": "Bir uyuşturucu baronunun apartman kompleksinde yukarı doğru amansız, kemik kıran bir tırmanış."
      }
    },
    {
      "id": 949,
      "title": "Heat",
      "year": 1995,
      "rating": "7.9",
      "genres": "Crime, Drama, Action",
      "overview": "Obsessive master thief Neil McCauley leads a top-notch crew on various daring heists throughout Los Angeles while determined detective Vincent Hanna pursues him without rest. Each man recognizes and respects the ability and the dedication of the other even though they are aware their cat-and-mouse game may end in violence.",
      "poster": "https://image.tmdb.org/t/p/w500/e09dLw1Ljtccd2P4NsuUvVtS5du.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/xKsnZDERG1dk95wuZ5q9iks3OL3.jpg",
      "director": "Michael Mann",
      "cast": "Al Pacino, Robert De Niro, Val Kilmer, Jon Voight, Tom Sizemore",
      "runtime": 170,
      "imdbLink": "https://www.imdb.com/title/tt0113277/",
      "reason": {
        "en": "A sprawling, architectural heist masterpiece with the loudest shootout in cinema.",
        "tr": "Sinemanın en gürültülü çatışmasını barındıran, geniş çaplı, mimari bir soygun şaheseri."
      }
    },
    {
      "id": 27205,
      "title": "Inception",
      "year": 2010,
      "rating": "8.4",
      "genres": "Action, Science Fiction, Adventure",
      "overview": "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \\\"inception\\\", the implantation of another person's idea into a target's subconscious.",
      "poster": "https://image.tmdb.org/t/p/w500/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
      "director": "Christopher Nolan",
      "cast": "Leonardo DiCaprio, Joseph Gordon-Levitt, Ken Watanabe, Tom Hardy, Elliot Page",
      "runtime": 148,
      "imdbLink": "https://www.imdb.com/title/tt1375666/",
      "reason": {
        "en": "A gravity-defying, multi-layered heist through ticking dream timelines.",
        "tr": "Tıkırdayan rüya zaman tünellerinde geçen yerçekimine meydan okuyan, çok katmanlı bir soygun."
      }
    },
    {
      "id": 7459,
      "title": "Speed Racer",
      "year": 2008,
      "rating": "6.4",
      "genres": "Family, Action, Adventure, Comedy",
      "overview": "Speed Racer is a young and brilliant racing driver. When corruption in the racing leagues costs his brother his life, Speed must team up with the police and the mysterious Racer X to bring an end to the corruption and criminal activities.",
      "poster": "https://image.tmdb.org/t/p/w500/fxRIpx9Op9h71q3tvuabx4GryyP.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/kH14XvCHKfMRz1sNsAMY0KpAKb0.jpg",
      "director": "Lana Wachowski",
      "cast": "Emile Hirsch, Christina Ricci, John Goodman, Susan Sarandon, Matthew Fox",
      "runtime": 135,
      "imdbLink": "https://www.imdb.com/title/tt0811080/",
      "reason": {
        "en": "A candy-colored, kinetic hyper-speed race that feels like a neon dream.",
        "tr": "Neon bir rüyayı andıran şeker renkli, kinetik, aşırı hızlı bir yarış."
      }
    }
  ],
  "existential": [
    {
      "id": 4960,
      "title": "Synecdoche, New York",
      "year": 2008,
      "rating": "7.5",
      "genres": "Drama",
      "overview": "A theater director struggles with his work, and the women in his life, as he attempts to create a life-size replica of New York inside a warehouse as part of his new play.",
      "poster": "https://image.tmdb.org/t/p/w500/5UwdhrjXhUgsiDhe1dpS9z4yj7q.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/insPcjOIWFf6Uc9DR0ORgXATqSM.jpg",
      "director": "Charlie Kaufman",
      "cast": "Philip Seymour Hoffman, Samantha Morton, Michelle Williams, Catherine Keener, Emily Watson",
      "runtime": 124,
      "imdbLink": "https://www.imdb.com/title/tt0383028/",
      "reason": {
        "en": "A massive, theatrical exploration of decay, art, and the ticking clock of life.",
        "tr": "Çürüme, sanat ve hayatın tıkırdayan saati üzerine devasa, tiyatral bir keşif."
      }
    },
    {
      "id": 19,
      "title": "Metropolis",
      "year": 1927,
      "rating": "8.1",
      "genres": "Drama, Science Fiction",
      "overview": "In a futuristic city sharply divided between the rich and the poor, the son of the city's mastermind meets a prophet who predicts the coming of a savior to mediate their differences.",
      "poster": "https://image.tmdb.org/t/p/w500/kr9wXRN23zLuWJIelahas1mtnYj.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/eeMoFKxjjiCi6iep2GEZtSAMYIr.jpg",
      "director": "Fritz Lang",
      "cast": "Gustav Fröhlich, Brigitte Helm, Alfred Abel, Rudolf Klein-Rogge, Theodor Loos",
      "runtime": 148,
      "imdbLink": "https://www.imdb.com/title/tt0017136/",
      "reason": {
        "en": "A brilliant, tragicomic gaze at the artificial screens that surround our lives.",
        "tr": "Hayatımızı çevreleyen yapay ekranlara parlak, trajikomik bir bakış."
      }
    },
    {
      "id": 157336,
      "title": "Interstellar",
      "year": 2014,
      "rating": "8.5",
      "genres": "Adventure, Drama, Science Fiction",
      "overview": "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
      "poster": "https://image.tmdb.org/t/p/w500/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/2ssWTSVklAEc98frZUQhgtGHx7s.jpg",
      "director": "Christopher Nolan",
      "cast": "Matthew McConaughey, Anne Hathaway, Michael Caine, Jessica Chastain, Casey Affleck",
      "runtime": 169,
      "imdbLink": "https://www.imdb.com/title/tt0816692/",
      "reason": {
        "en": "A cosmic journey through wormholes that questions human legacy and love across time.",
        "tr": "İnsan mirasını ve zaman içindeki sevgiyi sorgulayan, solucan deliklerinden geçen kozmik bir yolculuk."
      }
    },
    {
      "id": 62,
      "title": "2001: A Space Odyssey",
      "year": 1968,
      "rating": "8.0",
      "genres": "Science Fiction, Mystery, Adventure",
      "overview": "Humanity finds a mysterious object buried beneath the lunar surface and sets off to find its origins with the help of HAL 9000, the world's most advanced super computer.",
      "poster": "https://image.tmdb.org/t/p/w500/ve72VxNqjGM69Uky4WTo2bK6rfq.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/w5IDXtifKntw0ajv2co7jFlTQDM.jpg",
      "director": "Stanley Kubrick",
      "cast": "Keir Dullea, Gary Lockwood, William Sylvester, Douglas Rain, Daniel Richter",
      "runtime": 149,
      "imdbLink": "https://www.imdb.com/title/tt0062622/",
      "reason": {
        "en": "The ultimate cosmic mystery, linking human dawn with spatial silence.",
        "tr": "İnsanlığın şafağını uzaysal sessizlikle ilişkilendiren en büyük kozmik gizem."
      }
    },
    {
      "id": 335984,
      "title": "Blade Runner 2049",
      "year": 2017,
      "rating": "7.6",
      "genres": "Science Fiction, Drama",
      "overview": "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
      "poster": "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/mVr0UiqyltcfqxbAUcLl9zWL8ah.jpg",
      "director": "Denis Villeneuve",
      "cast": "Ryan Gosling, Harrison Ford, Ana de Armas, Dave Bautista, Robin Wright",
      "runtime": 164,
      "imdbLink": "https://www.imdb.com/title/tt1856101/",
      "reason": {
        "en": "A rain-drenched, neon-lit search for a soul in a cybernetic wasteland.",
        "tr": "Sibernektik bir çöplükte ruh aramaya yönelik, yağmurla ıslanmış, neon aydınlatmalı bir arayış."
      }
    },
    {
      "id": 550,
      "title": "Fight Club",
      "year": 1999,
      "rating": "8.4",
      "genres": "Drama, Thriller",
      "overview": "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground \\\"fight clubs\\\" forming in every town, until an eccentric gets in the way and ignites an out-of-control spiral toward oblivion.",
      "poster": "https://image.tmdb.org/t/p/w500/jSziioSwPVrOy9Yow3XhWIBDjq1.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/xRyINp9KfMLVjRiO5nCsoRDdvvF.jpg",
      "director": "David Fincher",
      "cast": "Edward Norton, Brad Pitt, Helena Bonham Carter, Meat Loaf, Jared Leto",
      "runtime": 139,
      "imdbLink": "https://www.imdb.com/title/tt0137523/",
      "reason": {
        "en": "A punch to the jaw of consumer culture and the search for authentic selfhood.",
        "tr": "Tüketim kültürünün çenesine inen bir yumruk ve otantik benlik arayışı."
      }
    },
    {
      "id": 1398,
      "title": "Stalker",
      "year": 1979,
      "rating": "8.1",
      "genres": "Science Fiction, Drama",
      "overview": "Near a gray and unnamed city is the Zone, a place guarded by barbed wire and soldiers, and where the normal laws of physics are victim to frequent anomalies. A stalker guides two men into the Zone, specifically to an area in which deep-seated desires are granted.",
      "poster": "https://image.tmdb.org/t/p/w500/1qhOyf5C4s9ZdvY8d5JDx9DFMeT.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/6yrbWzzrPp7pwz6zHdifspJk8t3.jpg",
      "director": "Andrei Tarkovsky",
      "cast": "Alisa Freyndlikh, Aleksandr Kaydanovskiy, Anatoliy Solonitsyn, Mykola Hrynko, Natalya Abramova",
      "runtime": 162,
      "imdbLink": "https://www.imdb.com/title/tt0079944/",
      "reason": {
        "en": "A slow, mist-covered journey into a zone where desires manifest physically.",
        "tr": "Arzuların fiziksel olarak tezahür ettiği bir bölgeye doğru yavaş, sisli bir yolculuk."
      }
    },
    {
      "id": 9089,
      "title": "Home for the Holidays",
      "year": 1995,
      "rating": "6.2",
      "genres": "Comedy, Drama, Romance",
      "overview": "After losing her job, making out with her soon-to-be former boss, and finding out that her daughter plans to spend Thanksgiving with her boyfriend, Claudia Larson faces spending the holiday with her unhinged family.",
      "poster": "https://image.tmdb.org/t/p/w500/3zqlKdOttWyExzopVxglz50Vjxq.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/lCugQmmEoUc5Z3U7IlBXNYjrtJi.jpg",
      "director": "Jodie Foster",
      "cast": "Holly Hunter, Robert Downey Jr., Anne Bancroft, Charles Durning, Dylan McDermott",
      "runtime": 103,
      "imdbLink": "https://www.imdb.com/title/tt0113321/",
      "reason": {
        "en": "A rotoscoped, lucid dream discussing philosophy, death, and human connection.",
        "tr": "Felsefe, ölüm ve insani bağları tartışan, rotoskop tekniğiyle yapılmış berrak bir rüya."
      }
    },
    {
      "id": 34647,
      "title": "Enter the Void",
      "year": 2010,
      "rating": "7.3",
      "genres": "Fantasy, Drama",
      "overview": "This psychedelic tour of life after death is seen entirely from the point of view of Oscar, a young American drug dealer and addict living in Tokyo with his prostitute sister, Linda. When Oscar is killed by police during a bust gone bad, his spirit journeys from the past -- where he sees his parents before their deaths -- to the present -- where he witnesses his own autopsy -- and then to the future, where he looks out for his sister from beyond the grave.",
      "poster": "https://image.tmdb.org/t/p/w500/krKnsfvSJM1PL40tLicRhVQ6kuG.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/2Mlw0JRNZHXLYxbeJ0LmiCCTiok.jpg",
      "director": "Gaspar Noé",
      "cast": "Paz de la Huerta, Nathaniel Brown, Cyril Roy, Olly Alexander, Masato Tanno",
      "runtime": 161,
      "imdbLink": "https://www.imdb.com/title/tt1191111/",
      "reason": {
        "en": "A neon-drenched, hallucinatory flight over Tokyo exploring life after death.",
        "tr": "Ölümden sonraki hayatı araştıran, Tokyo üzerinde neon aydınlatmalı, halüsinatif bir uçuş."
      }
    },
    {
      "id": 569547,
      "title": "Black Mirror: Bandersnatch",
      "year": 2018,
      "rating": "6.8",
      "genres": "Thriller, Science Fiction, Mystery",
      "overview": "In 1984, a young programmer begins to question reality as he adapts a dark fantasy novel into a video game. A mind-bending tale with multiple endings.",
      "poster": "https://image.tmdb.org/t/p/w500/fR0VZ0VE598zl1lrYf7IfBqEwQ2.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/1qSo3zT9XAQYcbZaLBn46mTeTHZ.jpg",
      "director": "David Slade",
      "cast": "Fionn Whitehead, Craig Parkinson, Alice Lowe, Asim Chaudhry, Will Poulter",
      "runtime": 90,
      "imdbLink": "https://www.imdb.com/title/tt9495224/",
      "reason": {
        "en": "A surreal, snow-swept nightmare of aging, loneliness, and regret.",
        "tr": "Yaşlanma, yalnızlık ve pişmanlığa dair gerçeküstü, karlarla kaplı bir kabus."
      }
    },
    {
      "id": 490,
      "title": "The Seventh Seal",
      "year": 1957,
      "rating": "8.2",
      "genres": "Fantasy, Drama",
      "overview": "When disillusioned Swedish knight Antonius Block returns home from the Crusades to find his country in the grips of the Black Death, he challenges Death to a chess match for his life. Tormented by the belief that God does not exist, Block sets off on a journey, meeting up with traveling players Jof and his wife, Mia, and becoming determined to evade Death long enough to commit one redemptive act while he still lives.",
      "poster": "https://image.tmdb.org/t/p/w500/wcZ21zrOsy0b52AfAF50XpTiv75.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/6s2BqtDvp1BMiP70zCDU5OW6hMy.jpg",
      "director": "Ingmar Bergman",
      "cast": "Gunnar Björnstrand, Bengt Ekerot, Nils Poppe, Max von Sydow, Bibi Andersson",
      "runtime": 96,
      "imdbLink": "https://www.imdb.com/title/tt0050976/",
      "reason": {
        "en": "A medieval chess game with Death himself, discussing faith and void.",
        "tr": "Ölüm'ün kendisiyle oynanan, inanç ve boşluğu tartışan ortaçağdan kalma bir satranç oyunu."
      }
    },
    {
      "id": 44264,
      "title": "True Grit",
      "year": 2010,
      "rating": "7.3",
      "genres": "Drama, Adventure, Western",
      "overview": "Following the murder of her father by a hired hand, a 14-year-old farm girl sets out to capture the killer. To aid her, she hires the toughest U.S. Marshal she can find—a man with 'true grit'—Reuben J. 'Rooster' Cogburn.",
      "poster": "https://image.tmdb.org/t/p/w500/tCrB8pcjadZjsDk7rleGJaIv78k.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/5dwlH8Krm2bsuc2Pubw2cBb03g5.jpg",
      "director": "Joel Coen",
      "cast": "Jeff Bridges, Hailee Steinfeld, Matt Damon, Josh Brolin, Barry Pepper",
      "runtime": 110,
      "imdbLink": "https://www.imdb.com/title/tt1403865/",
      "reason": {
        "en": "A visual hymn comparing cosmic creation to the small moments of childhood.",
        "tr": "Kozmik yaratılışı çocukluğun küçük anlarıyla kıyaslayan görsel bir ilahi."
      }
    },
    {
      "id": 545611,
      "title": "Everything Everywhere All at Once",
      "year": 2022,
      "rating": "7.7",
      "genres": "Action, Adventure, Science Fiction",
      "overview": "An aging Chinese immigrant is swept up in an insane adventure, where she alone can save what's important to her by connecting with the lives she could have led in other universes.",
      "poster": "https://image.tmdb.org/t/p/w500/u68AjlvlutfEIcpmbYpKcdi09ut.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg",
      "director": "Daniel Scheinert",
      "cast": "Michelle Yeoh, Stephanie Hsu, Ke Huy Quan, James Hong, Jamie Lee Curtis",
      "runtime": 140,
      "imdbLink": "https://www.imdb.com/title/tt6710474/",
      "reason": {
        "en": "A manic, multiversal search for warmth and kindness in absolute chaos.",
        "tr": "Mutlak kaosun ortasında sıcaklık ve şefkat arayan çılgın, çoklu evrensel bir arayış."
      }
    },
    {
      "id": 62215,
      "title": "Melancholia",
      "year": 2011,
      "rating": "7.2",
      "genres": "Drama, Science Fiction",
      "overview": "Two sisters find their already strained relationship challenged as a mysterious new planet threatens to collide with Earth.",
      "poster": "https://image.tmdb.org/t/p/w500/fMneszMiQuTKY8JUXrGGB5vwqJf.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/qzrS5ShZZPsPdhM5ZbcQKG7fwFo.jpg",
      "director": "Lars von Trier",
      "cast": "Kirsten Dunst, Charlotte Gainsbourg, Kiefer Sutherland, Alexander Skarsgård, Cameron Spurr",
      "runtime": 136,
      "imdbLink": "https://www.imdb.com/title/tt1527186/",
      "reason": {
        "en": "A beautiful, glacial depiction of depression and cosmic collision.",
        "tr": "Depresyon ve kozmik çarpışmanın güzel, buz gibi bir tasviri."
      }
    },
    {
      "id": 461615,
      "title": "MFKZ",
      "year": 2018,
      "rating": "7.2",
      "genres": "Science Fiction, Animation, Action, Crime, Comedy, Thriller",
      "overview": "Angelino is just one of thousands of deadbeats living in Dark Meat City. But an otherwise unremarkable scooter accident caused by a beautiful, mysterious stranger is about to transform his life... into a waking nightmare! He starts seeing monstrous forms prowling around all over the city... Is Angelino losing his mind, or could an alien invasion really be happening this quietly...?",
      "poster": "https://image.tmdb.org/t/p/w500/oSMIKsznGYzGfdl611kgEJF889.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/1HwTbEN3SFiFWxChqVXddxquKHf.jpg",
      "director": "Guillaume Renard",
      "cast": "Orelsan, Gringe, Redouanne Harjane, Féodor Atkine, Kelly Marot",
      "runtime": 95,
      "imdbLink": "https://www.imdb.com/title/tt4717402/",
      "reason": {
        "en": "A cold, quiet study of spiritual isolation and environmental despair.",
        "tr": "Manevi izolasyon ve çevresel çaresizliğe dair soğuk, sessiz bir çalışma."
      }
    },
    {
      "id": 976893,
      "title": "Perfect Days",
      "year": 2023,
      "rating": "7.8",
      "genres": "Drama",
      "overview": "Hirayama is content with his life as a toilet cleaner in Tokyo. Outside of his structured routine, he cherishes music on cassette tapes, books, and taking photos of trees. Through unexpected encounters, he reflects on finding beauty in the world.",
      "poster": "https://image.tmdb.org/t/p/w500/mjEk5Wwx6TYVqw29zSaUHclMIgp.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/hjWxngV6tidwDkfJDEgMjHD2KEz.jpg",
      "director": "Wim Wenders",
      "cast": "Koji Yakusho, Tokio Emoto, Arisa Nakano, Aoi Yamada, Yumi Aso",
      "runtime": 124,
      "imdbLink": "https://www.imdb.com/title/tt27503384/",
      "reason": {
        "en": "A peaceful, analog appreciation of toilet cleaning, cassette tapes, and light filters.",
        "tr": "Tuvalet temizliği, kasetler ve ışık filtrelerinin huzurlu, analog bir takdiri."
      }
    },
    {
      "id": 291276,
      "title": "Unlocked",
      "year": 2017,
      "rating": "6.3",
      "genres": "Action, Thriller",
      "overview": "After failing to apprehend the terrorist behind a Paris attack that claimed dozens of lives, CIA agent Alice Racine is forced to live in London as a caseworker. Her mentor unexpectedly calls her back into action when the CIA discovers that another attack is imminent. Alice soon learns that the classified information she's uncovered has been compromised...",
      "poster": "https://image.tmdb.org/t/p/w500/fBDLdEraxCBKGmOPb6pJPYiDQh1.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/76rh9uQWW0LmdCGe8kMwDbSbLB9.jpg",
      "director": "Michael Apted",
      "cast": "Noomi Rapace, Orlando Bloom, Michael Douglas, John Malkovich, Toni Collette",
      "runtime": 98,
      "imdbLink": "https://www.imdb.com/title/tt1734493/",
      "reason": {
        "en": "A melancholic stop-motion look at customer service, monotony, and unique voices.",
        "tr": "Müşteri hizmetleri, monotonluk ve benzersiz seslere melankolik bir stop-motion bakış."
      }
    },
    {
      "id": 508442,
      "title": "Soul",
      "year": 2020,
      "rating": "8.1",
      "genres": "Animation, Family, Drama, Music, Fantasy",
      "overview": "Joe Gardner is a middle school teacher with a love for jazz music. After a successful audition at the Half Note Club, he suddenly gets into an accident that separates his soul from his body and is transported to the You Seminar, a center in which souls develop and gain passions before being transported to a newborn child. Joe must enlist help from the other souls-in-training, like 22, a soul who has spent eons in the You Seminar, in order to get back to Earth.",
      "poster": "https://image.tmdb.org/t/p/w500/6jmppcaubzLF8wkXM36ganVISCo.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/rQaHA74pevnGsxcKGaoZVGWe9TC.jpg",
      "director": "Pete Docter",
      "cast": "Jamie Foxx, Tina Fey, Graham Norton, Rachel House, Alice Braga",
      "runtime": 101,
      "imdbLink": "https://www.imdb.com/title/tt2948372/",
      "reason": {
        "en": "A vibrant, jazz-fueled journey to the pre-life to discover the spark of living.",
        "tr": "Yaşam kıvılcımını keşfetmek için yaşam öncesine yapılan canlı, caz esintili bir yolculuk."
      }
    },
    {
      "id": 3782,
      "title": "Ikiru",
      "year": 1952,
      "rating": "8.3",
      "genres": "Drama",
      "overview": "Kanji Watanabe is a middle-aged man who has worked in the same monotonous bureaucratic position for decades. Learning he has cancer, he starts to look for the meaning of his life.",
      "poster": "https://image.tmdb.org/t/p/w500/dgNTS4EQDDVfkzJI5msKuHu2Ei3.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/stiGp1XzkLSYdUUEWTyQOZRkr49.jpg",
      "director": "Akira Kurosawa",
      "cast": "Takashi Shimura, Haruo Tanaka, Nobuo Kaneko, Bokuzen Hidari, Miki Odagiri",
      "runtime": 143,
      "imdbLink": "https://www.imdb.com/title/tt0044741/",
      "reason": {
        "en": "A classic masterpiece about a terminal bureaucrat seeking a single meaningful act.",
        "tr": "Ölümcül hasta bir bürokratın tek bir anlamlı eylem arayışını konu alan klasik bir şaheser."
      }
    },
    {
      "id": 11142,
      "title": "Der Clown",
      "year": 2005,
      "rating": "4.4",
      "genres": "Action, Crime, Thriller",
      "overview": "Former secret government agent Max Hecker (Sven Martinek) disguises himself with a clown mask in order to fight international crime. He hangs up his mask when one of his supporters, journalist Claudia (Diana Frank), is murdered. Four years later, he must put it back on as Claudia's sister Leah (Eva Habermann) is kidnapped by the same people that killed Claudia.",
      "poster": "https://image.tmdb.org/t/p/w500/ekPpYfjmlY0h5wfMHvpXcANdTzR.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/3p30RAj0bcDX5sWQmFnbfKMcc6p.jpg",
      "director": "Sebastian Vigg",
      "cast": "Sven Martinek, Eva Habermann, Thomas Anzenhofer, Götz Otto, Dirk Heinrichs",
      "runtime": 104,
      "imdbLink": "https://www.imdb.com/title/tt0373762/",
      "reason": {
        "en": "A dreamlike journey down memory lane reflecting on youth, ego, and aging.",
        "tr": "Gençlik, ego ve yaşlanma üzerine düşünen, anılar şeridinde rüya gibi bir yolculuk."
      }
    }
  ],
  "dark": [
    {
      "id": 807,
      "title": "Se7en",
      "year": 1995,
      "rating": "8.4",
      "genres": "Crime, Mystery, Thriller",
      "overview": "Two homicide detectives are on a desperate hunt for a serial killer whose crimes are based on the \\\"seven deadly sins\\\" in this dark and haunting film that takes viewers from the tortured remains of one victim to the next. The seasoned Det. Somerset researches each sin in an effort to get inside the killer's mind, while his novice partner, Mills, scoffs at his efforts to unravel the case.",
      "poster": "https://image.tmdb.org/t/p/w500/191nKfP0ehp3uIvWqgPbFmI4lv9.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/i5H7zusQGsysGQ8i6P361Vnr0n2.jpg",
      "director": "David Fincher",
      "cast": "Morgan Freeman, Brad Pitt, Gwyneth Paltrow, John Cassini, Peter Crombie",
      "runtime": 127,
      "imdbLink": "https://www.imdb.com/title/tt0114369/",
      "reason": {
        "en": "A rainy, neo-noir crime masterpiece that stares directly into the abyss.",
        "tr": "Doğrudan uçuruma bakan, yağmurlu bir neo-noir suç başyapıtı."
      }
    },
    {
      "id": 274,
      "title": "The Silence of the Lambs",
      "year": 1991,
      "rating": "8.3",
      "genres": "Crime, Thriller, Drama",
      "overview": "Clarice Starling is a top student at the FBI's training academy.  Jack Crawford wants Clarice to interview Dr. Hannibal Lecter, a brilliant psychiatrist who is also a violent psychopath, serving life behind bars for various acts of murder and cannibalism.  Crawford believes that Lecter may have insight into a case and that Starling, as an attractive young woman, may be just the bait to draw him out.",
      "poster": "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/aYcnDyLMnpKce1FOYUpZrXtgUye.jpg",
      "director": "Jonathan Demme",
      "cast": "Jodie Foster, Anthony Hopkins, Scott Glenn, Ted Levine, Anthony Heald",
      "runtime": 119,
      "imdbLink": "https://www.imdb.com/title/tt0102926/",
      "reason": {
        "en": "A legendary psychological game between a FBI cadet and a brilliant cannibal.",
        "tr": "Bir FBI akademisi öğrencisi ile dahi bir yamyam arasındaki efsanevi psikolojik oyun."
      }
    },
    {
      "id": 550,
      "title": "Fight Club",
      "year": 1999,
      "rating": "8.4",
      "genres": "Drama, Thriller",
      "overview": "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground \\\"fight clubs\\\" forming in every town, until an eccentric gets in the way and ignites an out-of-control spiral toward oblivion.",
      "poster": "https://image.tmdb.org/t/p/w500/jSziioSwPVrOy9Yow3XhWIBDjq1.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/xRyINp9KfMLVjRiO5nCsoRDdvvF.jpg",
      "director": "David Fincher",
      "cast": "Edward Norton, Brad Pitt, Helena Bonham Carter, Meat Loaf, Jared Leto",
      "runtime": 139,
      "imdbLink": "https://www.imdb.com/title/tt0137523/",
      "reason": {
        "en": "A punch to the jaw of consumer culture and the search for authentic selfhood.",
        "tr": "Tüketim kültürünün çenesine inen bir yumruk ve otantik benlik arayışı."
      }
    },
    {
      "id": 210577,
      "title": "Gone Girl",
      "year": 2014,
      "rating": "7.9",
      "genres": "Mystery, Thriller, Drama",
      "overview": "With his wife's disappearance having become the focus of an intense media circus, a man sees the spotlight turned on him when it's suspected that he may not be innocent.",
      "poster": "https://image.tmdb.org/t/p/w500/ts996lKsxvjkO2yiYG0ht4qAicO.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/iWak7wT0j6ycCc8lKr4NBz9c7n5.jpg",
      "director": "David Fincher",
      "cast": "Ben Affleck, Rosamund Pike, Neil Patrick Harris, Tyler Perry, Carrie Coon",
      "runtime": 149,
      "imdbLink": "https://www.imdb.com/title/tt2267998/",
      "reason": {
        "en": "A cynical, razor-sharp critique of modern marriage and media manipulation.",
        "tr": "Modern evliliğe ve medya manipülasyonuna yönelik alaycı, son derece keskin bir eleştiri."
      }
    },
    {
      "id": 242582,
      "title": "Nightcrawler",
      "year": 2014,
      "rating": "7.7",
      "genres": "Crime, Drama, Thriller",
      "overview": "When Lou Bloom, desperate for work, muscles into the world of L.A. crime journalism, he blurs the line between observer and participant to become the star of his own story. Aiding him in his effort is Nina, a TV-news veteran.",
      "poster": "https://image.tmdb.org/t/p/w500/j9HrX8f7GbZQm1BrBiR40uFQZSb.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/bdI6U1mT0kCdTJ6TWtiFxQ42GSn.jpg",
      "director": "Dan Gilroy",
      "cast": "Jake Gyllenhaal, Riz Ahmed, Rene Russo, Bill Paxton, Kevin Rahm",
      "runtime": 118,
      "imdbLink": "https://www.imdb.com/title/tt2872718/",
      "reason": {
        "en": "A chilling, night-crawler view of LA media ghouls and sociopathic drive.",
        "tr": "Los Angeles medya canavarlarına ve sosyopatik hırslara tüyler ürpertici bir gece bakışı."
      }
    },
    {
      "id": 1949,
      "title": "Zodiac",
      "year": 2007,
      "rating": "7.5",
      "genres": "Crime, Mystery, Thriller",
      "overview": "Over the course of a decade, editors of the San Francisco Chronicle entice themselves in the murders of the Zodiac Killer. However, as time runs its course, interest in the case dwindles in the eyes of the professionals. The Killer stops interacting with the public. However, believing he has the answers, an amateur cartoonist from the initial sightings races against time to prevent what he believes is another murder.",
      "poster": "https://image.tmdb.org/t/p/w500/6YmeO4pB7XTh8P8F960O1uA14JO.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/3zCPI4JFc54xvLaJ71oI2KoP3az.jpg",
      "director": "David Fincher",
      "cast": "Jake Gyllenhaal, Mark Ruffalo, Anthony Edwards, Robert Downey Jr., Chloë Sevigny",
      "runtime": 157,
      "imdbLink": "https://www.imdb.com/title/tt0443706/",
      "reason": {
        "en": "An obsessive, procedural hunt for a shadow that breaks the hunters.",
        "tr": "Avcıları yıpratan bir gölgeye yönelik saplantılı, usule uygun bir insan avı."
      }
    },
    {
      "id": 44214,
      "title": "Black Swan",
      "year": 2010,
      "rating": "7.7",
      "genres": "Drama, Thriller, Horror",
      "overview": "A committed dancer struggles to maintain her sanity after winning the lead role in a production of Tchaikovsky's \\\"Swan Lake.\\\"",
      "poster": "https://image.tmdb.org/t/p/w500/viWheBd44bouiLCHgNMvahLThqx.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/g0geLM1zXpLb9mpqKw1ePcA5bTJ.jpg",
      "director": "Darren Aronofsky",
      "cast": "Natalie Portman, Mila Kunis, Vincent Cassel, Barbara Hershey, Winona Ryder",
      "runtime": 108,
      "imdbLink": "https://www.imdb.com/title/tt0947798/",
      "reason": {
        "en": "A body-horror ballet descent into perfectionism, delusion, and feathers.",
        "tr": "Mükemmeliyetçilik, kuruntu ve tüylerle dolu vücut-dehşeti dansına bir iniş."
      }
    },
    {
      "id": 146233,
      "title": "Prisoners",
      "year": 2013,
      "rating": "8.1",
      "genres": "Drama, Thriller, Crime",
      "overview": "Keller Dover is facing every parent’s worst nightmare. His six-year-old daughter, Anna, is missing, together with her young friend, Joy, and as minutes turn to hours, panic sets in. The only lead is a dilapidated RV that had earlier been parked on their street.",
      "poster": "https://image.tmdb.org/t/p/w500/jsS3a3ep2KyBVmmiwaz3LvK49b1.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/n1ItmvzsDV5yLgDodSCLZpFlsP6.jpg",
      "director": "Denis Villeneuve",
      "cast": "Hugh Jackman, Jake Gyllenhaal, Viola Davis, Maria Bello, Terrence Howard",
      "runtime": 153,
      "imdbLink": "https://www.imdb.com/title/tt1392214/",
      "reason": {
        "en": "A cold, grey, moral maze of desperation and secret torture chambers.",
        "tr": "Çaresizlik ve gizli işkence odalarından oluşan soğuk, gri, ahlaki bir labirent."
      }
    },
    {
      "id": 11324,
      "title": "Shutter Island",
      "year": 2010,
      "rating": "8.2",
      "genres": "Drama, Thriller, Mystery",
      "overview": "World War II soldier-turned-U.S. Marshal Teddy Daniels investigates the disappearance of a patient from a hospital for the criminally insane, but his efforts are compromised by troubling visions and a mysterious doctor.",
      "poster": "https://image.tmdb.org/t/p/w500/nrmXQ0zcZUL8jFLrakWc90IR8z9.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/rbZvGN1A1QyZuoKzhCw8QPmf2q0.jpg",
      "director": "Martin Scorsese",
      "cast": "Leonardo DiCaprio, Mark Ruffalo, Ben Kingsley, Max von Sydow, Michelle Williams",
      "runtime": 138,
      "imdbLink": "https://www.imdb.com/title/tt1130884/",
      "reason": {
        "en": "A rain-swept, isolated island asylum where memories cannot be trusted.",
        "tr": "Anılara güvenilemeyen, yağmurun dövdüğü, izole bir ada akıl hastanesi."
      }
    },
    {
      "id": 1359,
      "title": "American Psycho",
      "year": 2000,
      "rating": "7.4",
      "genres": "Thriller, Drama, Crime",
      "overview": "A wealthy New York investment banking executive hides his alternate psychopathic ego from his co-workers and friends as he escalates deeper into his illogical, gratuitous fantasies.",
      "poster": "https://image.tmdb.org/t/p/w500/9uGHEgsiUXjCNq8wdq4r49YL8A1.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/5oaMV2q0qzxkIW2ukU3lldLu5q2.jpg",
      "director": "Mary Harron",
      "cast": "Christian Bale, Justin Theroux, Josh Lucas, Bill Sage, Chloë Sevigny",
      "runtime": 102,
      "imdbLink": "https://www.imdb.com/title/tt0144084/",
      "reason": {
        "en": "A satirical, business-card-obsessed descent into yuppie consumer horror.",
        "tr": "Yuppie tüketim dehşetine kartvizit takıntılı, hicivli bir iniş."
      }
    },
    {
      "id": 670,
      "title": "Oldboy",
      "year": 2003,
      "rating": "8.2",
      "genres": "Drama, Thriller, Mystery, Action",
      "overview": "With no clue how he came to be imprisoned, drugged and tortured for 15 years, a desperate man seeks revenge on his captors.",
      "poster": "https://image.tmdb.org/t/p/w500/pWDtjs568ZfOTMbURQBYuT4Qxka.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/sdwjQEM869JFwMytTmvr6ggvaUl.jpg",
      "director": "Park Chan-wook",
      "cast": "Choi Min-sik, Yoo Ji-tae, Kang Hye-jung, Kim Byeong-ok, Ji Dae-han",
      "runtime": 120,
      "imdbLink": "https://www.imdb.com/title/tt0364569/",
      "reason": {
        "en": "A tragic, hammer-wielding saga of vengeance and shocking revelations.",
        "tr": "Trajik, çekiçli bir intikam destanı ve şok edici açıklamalar."
      }
    },
    {
      "id": 496243,
      "title": "Parasite",
      "year": 2019,
      "rating": "8.5",
      "genres": "Comedy, Thriller, Drama",
      "overview": "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
      "poster": "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
      "director": "Bong Joon Ho",
      "cast": "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong, Choi Woo-shik, Park So-dam",
      "runtime": 133,
      "imdbLink": "https://www.imdb.com/title/tt6751668/",
      "reason": {
        "en": "A genre-bending, class-warfare thriller with dark basements and sudden rain.",
        "tr": "Karanlık bodrumlar ve ani yağmurlarla dolu, sınırları zorlayan bir sınıf savaşı gerilimi."
      }
    },
    {
      "id": 493922,
      "title": "Hereditary",
      "year": 2018,
      "rating": "7.3",
      "genres": "Horror, Mystery, Thriller",
      "overview": "Following the death of the Leigh family matriarch, Annie and her children uncover disturbing secrets about their heritage. Their daily lives are not only impacted, but they also become entangled in a chilling fate from which they cannot escape, driving them to the brink of madness.",
      "poster": "https://image.tmdb.org/t/p/w500/hjlZSXM86wJrfCv5VKfR5DI2VeU.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/gJbTXKNTL6O7r7PzF6ZRkJGBlPp.jpg",
      "director": "Ari Aster",
      "cast": "Toni Collette, Alex Wolff, Gabriel Byrne, Milly Shapiro, Ann Dowd",
      "runtime": 128,
      "imdbLink": "https://www.imdb.com/title/tt7784604/",
      "reason": {
        "en": "A slow-burn, grief-infused family nightmare featuring terrifying dollhouses.",
        "tr": "Korkunç oyuncak evlerin yer aldığı, yavaş ilerleyen, yas dolu bir aile kabusu."
      }
    },
    {
      "id": 530385,
      "title": "Midsommar",
      "year": 2019,
      "rating": "7.2",
      "genres": "Horror, Drama, Mystery",
      "overview": "Several friends travel to Sweden to study as anthropologists a summer festival that is held every ninety years in the remote hometown of one of them. What begins as a dream vacation in a place where the sun never sets, gradually turns into a dark nightmare as the mysterious inhabitants invite them to participate in their disturbing festive activities.",
      "poster": "https://image.tmdb.org/t/p/w500/7LEI8ulZzO5gy9Ww2NVCrKmHeDZ.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/pYgj8e2Y6RufnSyOA6OnzmxFXxZ.jpg",
      "director": "Ari Aster",
      "cast": "Florence Pugh, Jack Reynor, William Jackson Harper, Will Poulter, Vilhelm Blomgren",
      "runtime": 147,
      "imdbLink": "https://www.imdb.com/title/tt8772262/",
      "reason": {
        "en": "A sunlit, flower-crowned Scandinavian nightmare of cults and catharsis.",
        "tr": "Tarikatlar ve arınmadan oluşan, güneşle aydınlatılmış, çiçek taçlı bir İskandinav kabusu."
      }
    },
    {
      "id": 503919,
      "title": "The Lighthouse",
      "year": 2019,
      "rating": "7.5",
      "genres": "Drama, Fantasy, Thriller",
      "overview": "Two lighthouse keepers try to maintain their sanity while living on a remote and mysterious New England island in the 1890s.",
      "poster": "https://image.tmdb.org/t/p/w500/f1tIYarTbkBdIT1aW0gzelDwknv.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/sYLzRuEcwSz0L1Z92wQNrETHU9O.jpg",
      "director": "Robert Eggers",
      "cast": "Robert Pattinson, Willem Dafoe, Valeriia Karaman, Logan Hawkes, Kyla Nicolle",
      "runtime": 109,
      "imdbLink": "https://www.imdb.com/title/tt7984734/",
      "reason": {
        "en": "A black-and-white, seawater-soaked descent into madness and lighthouse fires.",
        "tr": "Deliliğe ve deniz feneri ateşlerine doğru siyah-beyaz, deniz suyuna batmış bir iniş."
      }
    },
    {
      "id": 141,
      "title": "Donnie Darko",
      "year": 2001,
      "rating": "7.8",
      "genres": "Fantasy, Drama, Mystery",
      "overview": "After narrowly escaping a bizarre accident, a troubled teenager is plagued by visions of a large bunny rabbit that manipulates him to commit a series of crimes.",
      "poster": "https://image.tmdb.org/t/p/w500/sv7D4vlfIH25lNjQYoXzoOFCYaz.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/msCHK5Kh1YbdZ0zPJ2nzPUhhSN9.jpg",
      "director": "Richard Kelly",
      "cast": "Jake Gyllenhaal, Jena Malone, James Duval, Drew Barrymore, Beth Grant",
      "runtime": 114,
      "imdbLink": "https://www.imdb.com/title/tt0246578/",
      "reason": {
        "en": "A vintage, time-travel-infused high school nightmare about the end of the world.",
        "tr": "Dünyanın sonuna dair nostaljik, zaman yolculuğu içeren bir lise kabusu."
      }
    },
    {
      "id": 793,
      "title": "Blue Velvet",
      "year": 1986,
      "rating": "7.6",
      "genres": "Mystery, Thriller, Crime",
      "overview": "The discovery of a severed human ear found in a field leads a young man on an investigation related to a beautiful, mysterious nightclub singer and a group of psychopathic criminals who have kidnapped her child.",
      "poster": "https://image.tmdb.org/t/p/w500/6v1zYh2FKOYVddY5pCQhd4PO9uX.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/s1CBwblInR0ZBIv59CSko2QdLD3.jpg",
      "director": "David Lynch",
      "cast": "Isabella Rossellini, Kyle MacLachlan, Dennis Hopper, Laura Dern, Hope Lange",
      "runtime": 120,
      "imdbLink": "https://www.imdb.com/title/tt0090756/",
      "reason": {
        "en": "A stylized look behind the white picket fences of suburbia into dark lounges.",
        "tr": "Banliyölerin beyaz çitlerinin arkasına, karanlık salonlara doğru stilize bir bakış."
      }
    },
    {
      "id": 641,
      "title": "Requiem for a Dream",
      "year": 2000,
      "rating": "8.0",
      "genres": "Crime, Drama",
      "overview": "The drug-induced utopias of four Coney Island residents are shattered when their addictions run deep.",
      "poster": "https://image.tmdb.org/t/p/w500/9BTwsLaMVHOGFlmsSlx5QYCaXb.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/fAGYRJCujRBMw7TCuTp893eSG8e.jpg",
      "director": "Darren Aronofsky",
      "cast": "Ellen Burstyn, Jared Leto, Jennifer Connelly, Marlon Wayans, Christopher McDonald",
      "runtime": 102,
      "imdbLink": "https://www.imdb.com/title/tt0180093/",
      "reason": {
        "en": "A dark, hypnotic, and visual spiral of addiction and fading dreams.",
        "tr": "Bağımlılığın ve solan düşlerin karanlık, hipnotik ve görsel sarmalı."
      }
    },
    {
      "id": 11210,
      "title": "Robinson Crusoe",
      "year": 1997,
      "rating": "6.0",
      "genres": "Adventure, Drama",
      "overview": "Robinson Crusoe flees Britain on a ship after killing his friend over the love of Mary. A fierce ocean storm wrecks his ship and leaves him stranded by himself on an uncharted island. Left to fend for himself, Crusoe seeks out a tentative survival on the island, until he meets Friday, a tribesman whom he saves from being sacrificed. Initially, Crusoe is thrilled to finally have a friend, but he has to defend himself against the tribe who uses the island to sacrifice tribesman to their gods. During time their relationship changes from master-slave to a mutual respected friendship despite their difference in culture and religion.",
      "poster": "https://image.tmdb.org/t/p/w500/93uRPzVpf4ZVjDfswmpsrAmBS4w.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/ynpag8C3nhpPrHIghrKH6kKXOSO.jpg",
      "director": "George T. Miller",
      "cast": "Pierce Brosnan, Polly Walker, Ian Hart, James Frain, Damian Lewis",
      "runtime": 92,
      "imdbLink": "https://www.imdb.com/title/tt0117496/",
      "reason": {
        "en": "A meta-thriller that turns the camera back on the viewer's consumption of violence.",
        "tr": "Kamerayı izleyicinin şiddet tüketimine geri çeviren bir meta-gerilim."
      }
    },
    {
      "id": 6977,
      "title": "No Country for Old Men",
      "year": 2007,
      "rating": "8.0",
      "genres": "Crime, Thriller, Western",
      "overview": "Llewelyn Moss stumbles upon dead bodies, $2 million and a hoard of heroin in a Texas desert, but methodical killer Anton Chigurh comes looking for it, with local sheriff Ed Tom Bell hot on his trail. The roles of prey and predator blur as the violent pursuit of money and justice collide.",
      "poster": "https://image.tmdb.org/t/p/w500/6d5XOczc226jECq0LIX0siKtgHR.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/gddUsvfyySrM5k8B8wwJy2VRlBx.jpg",
      "director": "Joel Coen",
      "cast": "Javier Bardem, Tommy Lee Jones, Josh Brolin, Woody Harrelson, Kelly Macdonald",
      "runtime": 122,
      "imdbLink": "https://www.imdb.com/title/tt0477348/",
      "reason": {
        "en": "A bleak, dust-coated pursuit across Texas driven by an unstoppable force of death.",
        "tr": "Durdurulamaz bir ölüm gücünün yönlendirdiği, Teksas boyunca kasvetli, tozlu bir takip."
      }
    }
  ],
  "nostalgic": [
    {
      "id": 11216,
      "title": "Cinema Paradiso",
      "year": 1988,
      "rating": "8.4",
      "genres": "Drama, Romance",
      "overview": "A filmmaker recalls his childhood, when he fell in love with the movies at his village's theater and formed a deep friendship with the theater's projectionist.",
      "poster": "https://image.tmdb.org/t/p/w500/gCI2AeMV4IHSewhJkzsur5MEp6R.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/zoVeIgKzGJzpdG6Gwnr7iOYfIMU.jpg",
      "director": "Giuseppe Tornatore",
      "cast": "Philippe Noiret, Jacques Perrin, Marco Leonardi, Salvatore Cascio, Agnese Nano",
      "runtime": 124,
      "imdbLink": "https://www.imdb.com/title/tt0095765/",
      "reason": {
        "en": "A sweeping, tear-soaked love letter to celluloid and childhood cinema.",
        "tr": "Selüloide ve çocukluk sinemasına yazılmış, gözyaşlarıyla yıkanmış görkemli bir aşk mektubu."
      }
    },
    {
      "id": 598,
      "title": "City of God",
      "year": 2002,
      "rating": "8.4",
      "genres": "Drama, Crime",
      "overview": "In the poverty-stricken favelas of Rio de Janeiro in the 1970s, two young men choose different paths. Rocket is a budding photographer who documents the increasing drug-related violence of his neighborhood, while José “Zé” Pequeno is an ambitious drug dealer diving into a dangerous life of crime.",
      "poster": "https://image.tmdb.org/t/p/w500/k7eYdWvhYQyRQoU2TB2A2Xu2TfD.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/uvitbjFU4JqvMwIkMWHp69bmUzG.jpg",
      "director": "Fernando Meirelles",
      "cast": "Alexandre Rodrigues, Leandro Firmino, Phellipe Haagensen, Douglas Silva, Jonathan Haagensen",
      "runtime": 129,
      "imdbLink": "https://www.imdb.com/title/tt0317248/",
      "reason": {
        "en": "A compelling, highly rated film that perfectly captures this specific atmosphere.",
        "tr": "Bu özel atmosferi mükemmel şekilde yakalayan sürükleyici, yüksek puanlı bir film."
      }
    },
    {
      "id": 194,
      "title": "Amélie",
      "year": 2001,
      "rating": "7.9",
      "genres": "Comedy, Romance",
      "overview": "At a tiny Parisian café, the adorable yet painfully shy Amélie accidentally discovers a gift for helping others. Soon Amelie is spending her days as a matchmaker, guardian angel, and all-around do-gooder. But when she bumps into a handsome stranger, will she find the courage to become the star of her very own love story?",
      "poster": "https://image.tmdb.org/t/p/w500/nSxDa3M9aMvGVLoItzWTepQ5h5d.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/6n53UI4mX9QMfe2S0Pgt8mGebY1.jpg",
      "director": "Jean-Pierre Jeunet",
      "cast": "Audrey Tautou, Mathieu Kassovitz, Rufus, Serge Merlin, Jamel Debbouze",
      "runtime": 122,
      "imdbLink": "https://www.imdb.com/title/tt0211915/",
      "reason": {
        "en": "A whimsical, pastel-toned fairytale of modern Paris that warms the heart.",
        "tr": "Paris'te geçen, iç ısıtan, pastel tonlarda düşsel bir modern masal."
      }
    },
    {
      "id": 9571,
      "title": "Dazed and Confused",
      "year": 1993,
      "rating": "7.3",
      "genres": "Comedy, Drama",
      "overview": "The adventures of a group of Texas teens on their last day of school in 1976, centering on student Randall Floyd, who moves easily among stoners, jocks and geeks. Floyd is a star athlete, but he also likes smoking weed, which presents a conundrum when his football coach demands he sign a \\\"no drugs\\\" pledge.",
      "poster": "https://image.tmdb.org/t/p/w500/msG9awbLhVZwv1Eh9Ge7SofMexW.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/mhYQOazZVBAPtKDw3TXybDtMJgK.jpg",
      "director": "Richard Linklater",
      "cast": "Jason London, Matthew McConaughey, Joey Lauren Adams, Rory Cochrane, Wiley Wiggins",
      "runtime": 102,
      "imdbLink": "https://www.imdb.com/title/tt0106677/",
      "reason": {
        "en": "A warm, lazy, rock-and-roll-filled cruise through the last day of school.",
        "tr": "Okulun son gününde geçen sıcak, tembel, rock-and-roll dolu bir gezinti."
      }
    },
    {
      "id": 105,
      "title": "Back to the Future",
      "year": 1985,
      "rating": "8.3",
      "genres": "Adventure, Comedy, Science Fiction",
      "overview": "Eighties teenager Marty McFly is accidentally sent back in time to 1955, inadvertently disrupting his parents' first meeting and attracting his mother's romantic interest. Marty must repair the damage to history by rekindling his parents' romance and - with the help of his eccentric inventor friend Doc Brown - return to 1985.",
      "poster": "https://image.tmdb.org/t/p/w500/vN5B5WgYscRGcQpVhHl6p9DDTP0.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/5bzPWQ2dFUl2aZKkp7ILJVVkRed.jpg",
      "director": "Robert Zemeckis",
      "cast": "Michael J. Fox, Christopher Lloyd, Crispin Glover, Lea Thompson, Claudia Wells",
      "runtime": 116,
      "imdbLink": "https://www.imdb.com/title/tt0088763/",
      "reason": {
        "en": "A charming, neon-and-delorean adventure through vintage 1950s Americana.",
        "tr": "Nostaljik 1950'ler Amerikan kültürü boyunca neon ve delorean ile süslü, büyüleyici bir macera."
      }
    },
    {
      "id": 9340,
      "title": "The Goonies",
      "year": 1985,
      "rating": "7.5",
      "genres": "Adventure, Comedy, Family",
      "overview": "Young teen Mikey Walsh and his friends set off on a quest to find Pirate One-Eyed Willie's treasure in hopes of saving their homes from demolition. However, on their quest to find the treasure, they run into a family of recently escaped criminals, determined to capture the kids and reach the treasure first.",
      "poster": "https://image.tmdb.org/t/p/w500/eBU7gCjTCj9n2LTxvCSIXXOvHkD.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/5qsyqA7FeYRymBmNbPBqBgqWPO4.jpg",
      "director": "Richard Donner",
      "cast": "Sean Astin, Josh Brolin, Jeff Cohen, Corey Feldman, Kerri Green",
      "runtime": 114,
      "imdbLink": "https://www.imdb.com/title/tt0089218/",
      "reason": {
        "en": "The definitive 80s map-and-key adventure of childhood brotherhood.",
        "tr": "Çocukluk kardeşliğinin kesinleşmiş 80'ler harita-ve-anahtar macerası."
      }
    },
    {
      "id": 59436,
      "title": "Midnight in Paris",
      "year": 2011,
      "rating": "7.5",
      "genres": "Fantasy, Comedy, Romance",
      "overview": "While on a trip to Paris with his fiancée's family, a nostalgic screenwriter finds himself mysteriously going back to the 1920s every day at midnight.",
      "poster": "https://image.tmdb.org/t/p/w500/4wBG5kbfagTQclETblPRRGihk0I.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/oJ0nkBNSZ9TqMKNWYdkp09dPMRn.jpg",
      "director": "Woody Allen",
      "cast": "Owen Wilson, Rachel McAdams, Kathy Bates, Kurt Fuller, Adrien Brody",
      "runtime": 94,
      "imdbLink": "https://www.imdb.com/title/tt1605783/",
      "reason": {
        "en": "A nostalgic stroll through golden-hued Parisian streets of art and time.",
        "tr": "Sanat ve zamanın iç içe geçtiği, altın sarısı Paris sokaklarında nostaljik bir yürüyüş."
      }
    },
    {
      "id": 38321,
      "title": "Priest",
      "year": 2011,
      "rating": "5.9",
      "genres": "Action, Fantasy, Horror",
      "overview": "In an alternate world, humanity and vampires have warred for centuries. After the last Vampire War, the veteran Warrior Priest lives in obscurity with other humans inside one of the Church's walled cities. When the Priest's niece is kidnapped by vampires, the Priest breaks his vows to hunt them down. He is accompanied by the niece's boyfriend, who is a wasteland sheriff, and a former Warrior Priestess.",
      "poster": "https://image.tmdb.org/t/p/w500/fYHiA7LPGl9DG7m3DUs0Td1VMcO.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/srrzHjAzhYzUulBbllQCNekgnQb.jpg",
      "director": "Scott Stewart",
      "cast": "Paul Bettany, Karl Urban, Lily Collins, Maggie Q, Stephen Moyer",
      "runtime": 87,
      "imdbLink": "https://www.imdb.com/title/tt0822847/",
      "reason": {
        "en": "A grain-heavy, lens-flare filled love letter to childhood filmmaking.",
        "tr": "Çocukluk filmi yapımına yazılmış bol grenli, mercek parlamalı bir aşk mektubu."
      }
    },
    {
      "id": 38240,
      "title": "First Ascent",
      "year": 2006,
      "rating": "6.1",
      "genres": "Documentary",
      "overview": "The classic film that inspired the National Geographic Series. Join a global quest with world-class climbers in pursuit of the ultimate goal: the first ascent. Featuring Dean Potter, Timmy O'Neill, Sonnie Trotter, and the amazing Didier Berthod on his quest for the first ascent of the Cobra Crack.",
      "poster": "https://image.tmdb.org/t/p/w500/9QYuG5hfH6D0EHk8g77TEcZwfkO.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/8T6FfSiHuzqzn50Mc9lOgvuadWz.jpg",
      "director": "Nick Rosen",
      "cast": "Alex Honnold, Didier Berthod, David Lama, Dean Potter, Derek Hersey",
      "runtime": 92,
      "imdbLink": "https://www.imdb.com/title/tt1139585/",
      "reason": {
        "en": "A vinyl-scratched, golden-hour journey into the heart of 1970s rock music.",
        "tr": "1970'lerin rock müziğinin kalbine plak çizikli, altın saatlerde bir yolculuk."
      }
    },
    {
      "id": 36669,
      "title": "Die Another Day",
      "year": 2002,
      "rating": "6.0",
      "genres": "Adventure, Action, Thriller",
      "overview": "James Bond is sent to investigate the connection between a North Korean terrorist and a diamond mogul, who is funding the development of an international space weapon.",
      "poster": "https://image.tmdb.org/t/p/w500/bZmGqOhMhaLn8AoFMvFDct4tbrL.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/ibJEhfV4CudcL3iaUgvhkBrfMCO.jpg",
      "director": "Lee Tamahori",
      "cast": "Pierce Brosnan, Halle Berry, Toby Stephens, Rosamund Pike, Rick Yune",
      "runtime": 133,
      "imdbLink": "https://www.imdb.com/title/tt0246460/",
      "reason": {
        "en": "A cassette-playing, post-punk musical escape in 1980s Dublin.",
        "tr": "1980'lerin Dublin'inde geçen kaset çalan, post-punk bir müzikal kaçış."
      }
    },
    {
      "id": 313369,
      "title": "La La Land",
      "year": 2016,
      "rating": "7.9",
      "genres": "Comedy, Drama, Romance",
      "overview": "Mia, an aspiring actress, serves lattes to movie stars in between auditions and Sebastian, a jazz musician, scrapes by playing cocktail party gigs in dingy bars, but as success mounts they are faced with decisions that begin to fray the fragile fabric of their love affair, and the dreams they worked so hard to maintain in each other threaten to rip them apart.",
      "poster": "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/nlPCdZlHtRNcF6C9hzUH4ebmV1w.jpg",
      "director": "Damien Chazelle",
      "cast": "Ryan Gosling, Emma Stone, John Legend, Rosemarie DeWitt, Finn Wittrock",
      "runtime": 129,
      "imdbLink": "https://www.imdb.com/title/tt3783958/",
      "reason": {
        "en": "A cinematic love letter to dreams, filled with jazz and twilight choreographies.",
        "tr": "Caz müzikleri ve alacakaranlık danslarıyla dolu, hayallere yazılmış sinematik bir aşk mektubu."
      }
    },
    {
      "id": 83666,
      "title": "Moonrise Kingdom",
      "year": 2012,
      "rating": "7.7",
      "genres": "Comedy, Drama, Romance",
      "overview": "Set on an island off the coast of New England in the summer of 1965, Moonrise Kingdom tells the story of two twelve-year-olds who fall in love, make a secret pact, and run away together into the wilderness. As various authorities try to hunt them down, a violent storm is brewing off-shore – and the peaceful island community is turned upside down in more ways than anyone can handle.",
      "poster": "https://image.tmdb.org/t/p/w500/y4SXcbNl6CEF2t36icuzuBioj7K.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/bsYv9IFIGfpAV0oUbe7YTiyxhox.jpg",
      "director": "Wes Anderson",
      "cast": "Jared Gilman, Kara Hayward, Bruce Willis, Edward Norton, Bill Murray",
      "runtime": 94,
      "imdbLink": "https://www.imdb.com/title/tt1748122/",
      "reason": {
        "en": "A symmetrical, vintage-filtered tale of young adventure and escape.",
        "tr": "Gençlik macerası ve kaçışına dair simetrik, nostaljik filtreli bir öykü."
      }
    },
    {
      "id": 391713,
      "title": "Lady Bird",
      "year": 2017,
      "rating": "7.3",
      "genres": "Drama, Comedy",
      "overview": "Lady Bird McPherson, a strong willed, deeply opinionated, artistic 17 year old comes of age in Sacramento. Her relationship with her mother and her upbringing are questioned and tested as she plans to head off to college.",
      "poster": "https://image.tmdb.org/t/p/w500/gl66K7zRdtNYGrxyS2YDUP5ASZd.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/jwBiY1kE5089i2WpfS1MHDYp3VO.jpg",
      "director": "Greta Gerwig",
      "cast": "Saoirse Ronan, Laurie Metcalf, Tracy Letts, Lucas Hedges, Timothée Chalamet",
      "runtime": 94,
      "imdbLink": "https://www.imdb.com/title/tt4925292/",
      "reason": {
        "en": "An affectionate, fast-talking look at high school exits and mothers.",
        "tr": "Lise çıkışlarına ve annelere sevgi dolu, hızlı konuşulan bir bakış."
      }
    },
    {
      "id": 85350,
      "title": "Boyhood",
      "year": 2014,
      "rating": "7.5",
      "genres": "Drama",
      "overview": "The film tells a story of a divorced couple trying to raise their young son. The story follows the boy for twelve years, from first grade at age 6 through 12th grade at age 17-18, and examines his relationship with his parents as he grows.",
      "poster": "https://image.tmdb.org/t/p/w500/2BvtvDUyxiMJ4dmKfiQf4qdOHQN.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/qRwkMMZhQRKM4uDaXpd2XbZZmkE.jpg",
      "director": "Richard Linklater",
      "cast": "Ellar Coltrane, Patricia Arquette, Ethan Hawke, Lorelei Linklater, Libby Villari",
      "runtime": 165,
      "imdbLink": "https://www.imdb.com/title/tt1065073/",
      "reason": {
        "en": "A monumental cinematic experiment capturing actual growth over 12 years.",
        "tr": "12 yıl boyunca gerçek büyümeyi yakalayan anıtsal bir sinema deneyi."
      }
    },
    {
      "id": 120467,
      "title": "The Grand Budapest Hotel",
      "year": 2014,
      "rating": "8.0",
      "genres": "Comedy, Drama",
      "overview": "The Grand Budapest Hotel tells of a legendary concierge at a famous European hotel between the wars and his friendship with a young employee who becomes his trusted protégé. The story involves the theft and recovery of a priceless Renaissance painting, the battle for an enormous family fortune and the slow and then sudden upheavals that transformed Europe during the first half of the 20th century.",
      "poster": "https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/9udCLTxTFl28RxnK8Q05E154ZGa.jpg",
      "director": "Wes Anderson",
      "cast": "Ralph Fiennes, F. Murray Abraham, Mathieu Amalric, Adrien Brody, Willem Dafoe",
      "runtime": 100,
      "imdbLink": "https://www.imdb.com/title/tt2278388/",
      "reason": {
        "en": "A meticulously centered, pastel-shaded caper that feels like a storybook.",
        "tr": "Bir masal kitabını andıran, titizlikle merkezlenmiş, pastel tonlarda bir serüven."
      }
    },
    {
      "id": 466282,
      "title": "To All the Boys I've Loved Before",
      "year": 2018,
      "rating": "7.6",
      "genres": "Comedy, Romance",
      "overview": "Lara Jean's love life goes from imaginary to out of control when her secret letters to every boy she's ever fallen for are mysteriously mailed out.",
      "poster": "https://image.tmdb.org/t/p/w500/hKHZhUbIyUAjcSrqJThFGYIR6kI.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/xXhta1NIKn09IXy0mfp68cabdWS.jpg",
      "director": "Susan Johnson",
      "cast": "Lana Condor, Noah Centineo, Israel Broussard, Janel Parrish, Anna Cathcart",
      "runtime": 100,
      "imdbLink": "https://www.imdb.com/title/tt3846674/",
      "reason": {
        "en": "A raw, skater-culture throwback to the mid-90s shot on 16mm film.",
        "tr": "16mm filme çekilmiş, 90'ların ortalarındaki kaykay kültürüne ham bir geri dönüş."
      }
    },
    {
      "id": 112949,
      "title": "Safe Haven",
      "year": 2013,
      "rating": "7.2",
      "genres": "Romance, Thriller",
      "overview": "A young woman with a mysterious past lands in Southport, North Carolina where her bond with a widower forces her to confront the dark secret that haunts her.",
      "poster": "https://image.tmdb.org/t/p/w500/2CbJ3HTb6SFbMeguYH52UQSHOwY.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/kUDzb7V5XuDHpY17lk8NQykiW5w.jpg",
      "director": "Lasse Hallström",
      "cast": "Julianne Hough, Josh Duhamel, Cobie Smulders, David Lyons, Mimi Kirkland",
      "runtime": 115,
      "imdbLink": "https://www.imdb.com/title/tt1702439/",
      "reason": {
        "en": "A black-and-white indie diary of a dancer trying to find her place in NYC.",
        "tr": "New York'ta yerini bulmaya çalışan bir dansçının siyah-beyaz bağımsız günlüğü."
      }
    },
    {
      "id": 601,
      "title": "E.T. the Extra-Terrestrial",
      "year": 1982,
      "rating": "7.5",
      "genres": "Adventure, Science Fiction, Family",
      "overview": "An alien is left behind on Earth and saved by the 10-year-old Elliott who decides to keep him hidden in his home. While a task force hunts for the extra-terrestrial, Elliott, his brother, and his little sister Gertie form an emotional bond with their new friend, and try to help him find his way home.",
      "poster": "https://image.tmdb.org/t/p/w500/an0nD6uq6byfxXCfk6lQBzdL2J1.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/mXLVA0YL6tcXi6SJSuAh9ONXFj5.jpg",
      "director": "Steven Spielberg",
      "cast": "Henry Thomas, Drew Barrymore, Robert MacNaughton, Peter Coyote, Dee Wallace",
      "runtime": 115,
      "imdbLink": "https://www.imdb.com/title/tt0083866/",
      "reason": {
        "en": "A magical, flashlight-illuminated childhood bond with a visitor from the stars.",
        "tr": "Yıldızlardan gelen bir ziyaretçiyle kurulan, fenerle aydınlatılmış büyülü bir çocukluk bağı."
      }
    },
    {
      "id": 84892,
      "title": "The Perks of Being a Wallflower",
      "year": 2012,
      "rating": "7.8",
      "genres": "Drama",
      "overview": "Pittsburgh, Pennsylvania, 1991. High school freshman Charlie is a wallflower, always watching life from the sidelines, until two senior students, Sam and her stepbrother Patrick, become his mentors, helping him discover the joys of friendship, music and love.",
      "poster": "https://image.tmdb.org/t/p/w500/aKCvdFFF5n80P2VdS7d8YBwbCjh.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/8d9r0Ie7S6ly55pVoEP2nyVJzYA.jpg",
      "director": "Stephen Chbosky",
      "cast": "Logan Lerman, Emma Watson, Ezra Miller, Mae Whitman, Kate Walsh",
      "runtime": 103,
      "imdbLink": "https://www.imdb.com/title/tt1659337/",
      "reason": {
        "en": "An empathetic, cassette-tape flavored look at growing up and trauma.",
        "tr": "Büyümek ve travmaya dair empatik, kaset çalar tadında bir bakış."
      }
    },
    {
      "id": 207,
      "title": "Dead Poets Society",
      "year": 1989,
      "rating": "8.3",
      "genres": "Drama",
      "overview": "At an elite, old-fashioned boarding school in New England, a passionate English teacher inspires his students to rebel against convention and seize the potential of every day, courting the disdain of the stern headmaster.",
      "poster": "https://image.tmdb.org/t/p/w500/erzbMlcNHOdx24AXOcn2ZKA7R1q.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/lFIXZpwwlF9hg8NM3RazaIJDuaj.jpg",
      "director": "Peter Weir",
      "cast": "Robin Williams, Robert Sean Leonard, Ethan Hawke, Josh Charles, Gale Hansen",
      "runtime": 129,
      "imdbLink": "https://www.imdb.com/title/tt0097165/",
      "reason": {
        "en": "An inspiring, wood-paneled boarding school tale of poetry and seizing the day.",
        "tr": "Şiir ve günü yakalamaya dair ahşap panelli yatılı okuldan ilham verici bir masal."
      }
    }
  ],
  "cozy": [
    {
      "id": 346648,
      "title": "Paddington 2",
      "year": 2017,
      "rating": "7.5",
      "genres": "Adventure, Comedy, Family",
      "overview": "Paddington, now happily settled with the Browns, picks up a series of odd jobs to buy the perfect present for his Aunt Lucy, but it is stolen.",
      "poster": "https://image.tmdb.org/t/p/w500/1OJ9vkD5xPt3skC6KguyXAgagRZ.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/kRVUMsXFzhuXjr20JcCGc6TapxA.jpg",
      "director": "Paul King",
      "cast": "Ben Whishaw, Sally Hawkins, Hugh Bonneville, Madeleine Harris, Samuel Joslin",
      "runtime": 104,
      "imdbLink": "https://www.imdb.com/title/tt4468740/",
      "reason": {
        "en": "A compelling, highly rated film that perfectly captures this specific atmosphere.",
        "tr": "Bu özel atmosferi mükemmel şekilde yakalayan sürükleyici, yüksek puanlı bir film."
      }
    },
    {
      "id": 194,
      "title": "Amélie",
      "year": 2001,
      "rating": "7.9",
      "genres": "Comedy, Romance",
      "overview": "At a tiny Parisian café, the adorable yet painfully shy Amélie accidentally discovers a gift for helping others. Soon Amelie is spending her days as a matchmaker, guardian angel, and all-around do-gooder. But when she bumps into a handsome stranger, will she find the courage to become the star of her very own love story?",
      "poster": "https://image.tmdb.org/t/p/w500/nSxDa3M9aMvGVLoItzWTepQ5h5d.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/6n53UI4mX9QMfe2S0Pgt8mGebY1.jpg",
      "director": "Jean-Pierre Jeunet",
      "cast": "Audrey Tautou, Mathieu Kassovitz, Rufus, Serge Merlin, Jamel Debbouze",
      "runtime": 122,
      "imdbLink": "https://www.imdb.com/title/tt0211915/",
      "reason": {
        "en": "A whimsical, pastel-toned fairytale of modern Paris that warms the heart.",
        "tr": "Paris'te geçen, iç ısıtan, pastel tonlarda düşsel bir modern masal."
      }
    },
    {
      "id": 331482,
      "title": "Little Women",
      "year": 2019,
      "rating": "7.9",
      "genres": "Drama, Romance",
      "overview": "Four sisters come of age in America in the aftermath of the Civil War.",
      "poster": "https://image.tmdb.org/t/p/w500/yn5ihODtZ7ofn8pDYfxCmxh8AXI.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/lqxxwTRk0l7CubY6JkJdhnwJEkn.jpg",
      "director": "Greta Gerwig",
      "cast": "Saoirse Ronan, Emma Watson, Florence Pugh, Eliza Scanlen, Laura Dern",
      "runtime": 135,
      "imdbLink": "https://www.imdb.com/title/tt3281548/",
      "reason": {
        "en": "A warm, fire-lit hearth of sisterhood, writing, and snowy winters.",
        "tr": "Kız kardeşlik, yazarlık ve karlı kışlara dair sıcak, şömine başında geçen bir yuva."
      }
    },
    {
      "id": 8392,
      "title": "My Neighbor Totoro",
      "year": 1988,
      "rating": "8.1",
      "genres": "Fantasy, Animation, Family",
      "overview": "Two sisters move to the country with their father in order to be closer to their hospitalized mother, and discover the surrounding trees are inhabited by Totoros, magical spirits of the forest. When the youngest runs away from home, the older sister seeks help from the spirits to find her.",
      "poster": "https://image.tmdb.org/t/p/w500/rtGDOeG9LzoerkDGZF9dnVeLppL.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/zkThiZAaAie8Lw7RAc5yPTOewBV.jpg",
      "director": "Hayao Miyazaki",
      "cast": "Noriko Hidaka, Chika Sakamoto, Hitoshi Takagi, Shigesato Itoi, Sumi Shimamoto",
      "runtime": 86,
      "imdbLink": "https://www.imdb.com/title/tt0096283/",
      "reason": {
        "en": "A gentle, forest-scented sanctuary filled with friendly spirits and catbuses.",
        "tr": "Dost canlısı orman ruhları ve kedi otobüsleriyle dolu nazik, orman kokulu bir sığınak."
      }
    },
    {
      "id": 16859,
      "title": "Kiki's Delivery Service",
      "year": 1989,
      "rating": "7.8",
      "genres": "Animation, Family, Fantasy",
      "overview": "A young witch, on her mandatory year of independent life, finds fitting into a new community difficult while she supports herself by running an air courier service.",
      "poster": "https://image.tmdb.org/t/p/w500/Aufa4YdZIv4AXpR9rznwVA5SEfd.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/h5pAEVma835u8xoE60kmLVopLct.jpg",
      "director": "Hayao Miyazaki",
      "cast": "Minami Takayama, Rei Sakuma, Kappei Yamaguchi, Keiko Toda, Mieko Nobusawa",
      "runtime": 103,
      "imdbLink": "https://www.imdb.com/title/tt0097814/",
      "reason": {
        "en": "A bakery-scented, coastal town story of a young witch finding her independent voice.",
        "tr": "Fırın kokulu, kıyı kasabasında geçen, bağımsız sesini bulan genç bir cadının öyküsü."
      }
    },
    {
      "id": 228967,
      "title": "The Interview",
      "year": 2014,
      "rating": "6.2",
      "genres": "Action, Comedy",
      "overview": "Dave Skylark and his producer Aaron Rapaport run the celebrity tabloid show \\\"Skylark Tonight\\\". When they land an interview with a surprise fan, North Korean dictator Kim Jong-un, they are recruited by the CIA to turn their trip to Pyongyang into an assassination mission.",
      "poster": "https://image.tmdb.org/t/p/w500/tIDC4xT65l7a8qbgg8GvwD5g8c5.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/3YKGMZQ0pwQXSBSASeKlfPlkso7.jpg",
      "director": "Evan Goldberg",
      "cast": "James Franco, Seth Rogen, Lizzy Caplan, Randall Park, Diana Bang",
      "runtime": 112,
      "imdbLink": "https://www.imdb.com/title/tt2788710/",
      "reason": {
        "en": "A culinary road-trip filled with sizzling sandwiches and latin beats.",
        "tr": "Cızırdayan sandviçler ve latin ritimleriyle dolu gastronomik bir yolculuk."
      }
    },
    {
      "id": 10315,
      "title": "Fantastic Mr. Fox",
      "year": 2009,
      "rating": "7.8",
      "genres": "Adventure, Animation, Comedy, Family",
      "overview": "The Fantastic Mr. Fox, bored with his current life, plans a heist against the three local farmers. The farmers, tired of sharing their chickens with the sly fox, seek revenge against him and his family.",
      "poster": "https://image.tmdb.org/t/p/w500/euZyZb6iGreujYKrGyZHRddhUYh.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/xRxSLhhjPG2D8l0BXi0KdN4IvPt.jpg",
      "director": "Wes Anderson",
      "cast": "George Clooney, Robin Hurlstone, Meryl Streep, Jason Schwartzman, Eric Chase Anderson",
      "runtime": 87,
      "imdbLink": "https://www.imdb.com/title/tt0432283/",
      "reason": {
        "en": "An autumnal, beautifully textured stop-motion adventure of wit and design.",
        "tr": "Zeka ve tasarımla örülü, sonbahar renklerinde, harika dokulu bir stop-motion macera."
      }
    },
    {
      "id": 120467,
      "title": "The Grand Budapest Hotel",
      "year": 2014,
      "rating": "8.0",
      "genres": "Comedy, Drama",
      "overview": "The Grand Budapest Hotel tells of a legendary concierge at a famous European hotel between the wars and his friendship with a young employee who becomes his trusted protégé. The story involves the theft and recovery of a priceless Renaissance painting, the battle for an enormous family fortune and the slow and then sudden upheavals that transformed Europe during the first half of the 20th century.",
      "poster": "https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/9udCLTxTFl28RxnK8Q05E154ZGa.jpg",
      "director": "Wes Anderson",
      "cast": "Ralph Fiennes, F. Murray Abraham, Mathieu Amalric, Adrien Brody, Willem Dafoe",
      "runtime": 100,
      "imdbLink": "https://www.imdb.com/title/tt2278388/",
      "reason": {
        "en": "A meticulously centered, pastel-shaded caper that feels like a storybook.",
        "tr": "Bir masal kitabını andıran, titizlikle merkezlenmiş, pastel tonlarda bir serüven."
      }
    },
    {
      "id": 122906,
      "title": "About Time",
      "year": 2013,
      "rating": "7.9",
      "genres": "Drama, Romance, Fantasy",
      "overview": "The night after another unsatisfactory New Year's party, Tim's father reveals to him that the men in their family have the ability to travel through time. They can't change history, but they can change what happens and has happened in their own lives. Thus begins the start of a lesson in learning to appreciate life itself as it is, as it comes, and most importantly, the people living alongside us.",
      "poster": "https://image.tmdb.org/t/p/w500/ls6zswrOZVhCXQBh96DlbnLBajM.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/einbto9qLXFx9QXxEHylaxDbKPx.jpg",
      "director": "Richard Curtis",
      "cast": "Domhnall Gleeson, Rachel McAdams, Bill Nighy, Tom Hollander, Margot Robbie",
      "runtime": 123,
      "imdbLink": "https://www.imdb.com/title/tt2194499/",
      "reason": {
        "en": "A golden-lit time-travel romance highlighting the beauty of ordinary days.",
        "tr": "Sıradan günlerin güzelliğini vurgulayan, altın ışıklarla bezeli bir zaman yolculuğu aşkı."
      }
    },
    {
      "id": 4348,
      "title": "Pride & Prejudice",
      "year": 2005,
      "rating": "8.1",
      "genres": "Drama, Romance",
      "overview": "A story of love and life among the landed English gentry during the Georgian era. Mr. Bennet is a gentleman living in Hertfordshire with his overbearing wife and five daughters, but if he dies their house will be inherited by a distant cousin whom they have never met, so the family's future happiness and security is dependent on the daughters making good marriages.",
      "poster": "https://image.tmdb.org/t/p/w500/o8UhmEbWPHmTUxP0lMuCoqNkbB3.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/1Onam6oWyFAUCcoxtdWkACtEiNr.jpg",
      "director": "Joe Wright",
      "cast": "Keira Knightley, Matthew Macfadyen, Brenda Blethyn, Rosamund Pike, Carey Mulligan",
      "runtime": 128,
      "imdbLink": "https://www.imdb.com/title/tt0414387/",
      "reason": {
        "en": "A misty, piano-driven romance set in the rolling green estates of England.",
        "tr": "İngiltere'nin dalgalı yeşil arazilerinde geçen, puslu, piyano eşliğinde bir aşk hikayesi."
      }
    },
    {
      "id": 1581,
      "title": "The Holiday",
      "year": 2006,
      "rating": "7.1",
      "genres": "Comedy, Romance",
      "overview": "Two women, one American and one British, swap homes at Christmastime following bad breakups. Each woman finds romance with a local man but realizes that the imminent return home may end the relationship.",
      "poster": "https://image.tmdb.org/t/p/w500/n26GUumac5MrzpJiv0DPI7MMIUJ.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/pvVpR8lPRAPbeVU6hqJwD4r9roo.jpg",
      "director": "Nancy Meyers",
      "cast": "Cameron Diaz, Kate Winslet, Jude Law, Jack Black, Eli Wallach",
      "runtime": 136,
      "imdbLink": "https://www.imdb.com/title/tt0457939/",
      "reason": {
        "en": "A snow-covered English cottage exchange filled with warmth and retro charm.",
        "tr": "Sıcaklık ve retro çekicilikle dolu, karla kaplı bir İngiliz kulübesi değişimi."
      }
    },
    {
      "id": 129,
      "title": "Spirited Away",
      "year": 2001,
      "rating": "8.5",
      "genres": "Animation, Family, Fantasy",
      "overview": "A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had to free her family.",
      "poster": "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/dyJvKsNs2KP8qQnAXbRwDjblViy.jpg",
      "director": "Hayao Miyazaki",
      "cast": "Rumi Hiiragi, Miyu Irino, Mari Natsuki, Takashi Naito, Yasuko Sawaguchi",
      "runtime": 125,
      "imdbLink": "https://www.imdb.com/title/tt0245429/",
      "reason": {
        "en": "A stunning, hand-drawn wonderland rich in mythology and breathtaking depth.",
        "tr": "Mitolojiyle bezenmiş, nefes kesen derinliğe sahip harika bir el çizimi harikalar diyarı."
      }
    },
    {
      "id": 2062,
      "title": "Ratatouille",
      "year": 2007,
      "rating": "7.8",
      "genres": "Animation, Comedy, Family, Fantasy",
      "overview": "Remy, a rat, possesses a palate far more refined than that of his fellow comrades. He dreams of becoming a chef, one who creates rather than scavenges. When fate deposits him in the sewers beneath one of Paris’s most famous restaurants, he finds himself ideally placed to fulfill his dream. Forming an unusual alliance with a hapless young kitchen worker, Remy begins a daring culinary double life.  As Remy pursues his vision, he must navigate the suspicions of the calculating Head Chef Skinner, the disapproval of Remy’s own colony, and the foreboding presence of renowned food critic Anton Ego, who strikes fear in the hearts of chefs all throughout France.",
      "poster": "https://image.tmdb.org/t/p/w500/t3vaWRPSf6WjDSamIkKDs1iQWna.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/xgDj56UWyeWQcxQ44f5A3RTWuSs.jpg",
      "director": "Brad Bird",
      "cast": "Patton Oswalt, Ian Holm, Lou Romano, Brian Dennehy, Peter Sohn",
      "runtime": 111,
      "imdbLink": "https://www.imdb.com/title/tt0382932/",
      "reason": {
        "en": "A gourmet Paris animation celebrating passion, kitchens, and tiny chefs.",
        "tr": "Tutku, mutfaklar ve minik şefleri kutlayan gurme bir Paris animasyonu."
      }
    },
    {
      "id": 24803,
      "title": "Julie & Julia",
      "year": 2009,
      "rating": "6.7",
      "genres": "Romance, Drama",
      "overview": "Julia Child and Julie Powell – both of whom wrote memoirs – find their lives intertwined. Though separated by time and space, both women are at loose ends... until they discover that with the right combination of passion, fearlessness and butter, anything is possible.",
      "poster": "https://image.tmdb.org/t/p/w500/1QZNWOOwfRi86ZApGvr2TtJZPBK.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/1tWpsnSelznXfkdssCWQGgavRZM.jpg",
      "director": "Nora Ephron",
      "cast": "Meryl Streep, Amy Adams, Stanley Tucci, Chris Messina, Linda Emond",
      "runtime": 123,
      "imdbLink": "https://www.imdb.com/title/tt1135503/",
      "reason": {
        "en": "A delicious, butter-scented dual story of cooking, blogging, and French food.",
        "tr": "Yemek pişirme, blog yazma ve Fransız yemeklerine dair leziz, tereyağı kokulu ikili bir hikaye."
      }
    },
    {
      "id": 37136,
      "title": "The Naked Gun: From the Files of Police Squad!",
      "year": 1988,
      "rating": "7.3",
      "genres": "Comedy, Crime",
      "overview": "When the bumbling Lieutenant Frank Drebin investigates events following the shooting of his partner, he stumbles upon an attempt to assassinate Queen Elizabeth II.",
      "poster": "https://image.tmdb.org/t/p/w500/zT0mhZqZQJE1gSY5Eg9qcGP4NYo.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/qpjuVCGZvNsbDa4UyxrbAa4Dno3.jpg",
      "director": "David Zucker",
      "cast": "Leslie Nielsen, Priscilla Presley, Ricardo Montalban, George Kennedy, O. J. Simpson",
      "runtime": 86,
      "imdbLink": "https://www.imdb.com/title/tt0095705/",
      "reason": {
        "en": "A tiny, leaf-sheltered adventure under the floorboards of a quiet country house.",
        "tr": "Sakin bir köy evinin döşeme tahtalarının altında geçen yapraklarla korunan küçük bir macera."
      }
    },
    {
      "id": 4935,
      "title": "Howl's Moving Castle",
      "year": 2004,
      "rating": "8.4",
      "genres": "Fantasy, Animation, Adventure",
      "overview": "Sophie, a young milliner, is turned into an elderly woman by a witch who enters her shop and curses her. She encounters a wizard named Howl and gets caught up in his resistance to fighting for the king.",
      "poster": "https://image.tmdb.org/t/p/w500/13kOl2v0nD2OLbVSHnHk8GUFEhO.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/nv5wwZou159v5OC61i4ElR7OqyY.jpg",
      "director": "Hayao Miyazaki",
      "cast": "Chieko Baisho, Takuya Kimura, Akihiro Miwa, Tatsuya Gashûin, Ryunosuke Kamiki",
      "runtime": 119,
      "imdbLink": "https://www.imdb.com/title/tt0347149/",
      "reason": {
        "en": "A flying, steampunk castle fantasy of magic, stars, and washing dishes.",
        "tr": "Sihir, yıldızlar ve bulaşık yıkama içeren uçan, steampunk bir şato fantezisi."
      }
    },
    {
      "id": 9489,
      "title": "You've Got Mail",
      "year": 1998,
      "rating": "6.7",
      "genres": "Comedy, Romance",
      "overview": "Book superstore magnate Joe Fox and independent book shop owner Kathleen Kelly fall in love in the anonymity of the Internet—both blissfully unaware that he's trying to put her out of business.",
      "poster": "https://image.tmdb.org/t/p/w500/e2uVtH6TpMfUl7WeOM70ezkcjsU.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/9lYpkcO7WuruOXB2mn8ppC6Ecaq.jpg",
      "director": "Nora Ephron",
      "cast": "Meg Ryan, Tom Hanks, Greg Kinnear, Parker Posey, Heather Burns",
      "runtime": 119,
      "imdbLink": "https://www.imdb.com/title/tt0128853/",
      "reason": {
        "en": "A dial-up internet romance set in independent bookstores and autumn leaves.",
        "tr": "Bağımsız kitapçılarda ve sonbahar yapraklarında geçen bir çevirmeli internet aşkı."
      }
    },
    {
      "id": 373571,
      "title": "Godzilla: King of the Monsters",
      "year": 2019,
      "rating": "6.7",
      "genres": "Science Fiction, Action",
      "overview": "Follows the heroic efforts of the crypto-zoological agency Monarch as its members face off against a battery of god-sized monsters, including the mighty Godzilla, who collides with Mothra, Rodan, and his ultimate nemesis, the three-headed King Ghidorah. When these ancient super-species, thought to be mere myths, rise again, they all vie for supremacy, leaving humanity's very existence hanging in the balance.",
      "poster": "https://image.tmdb.org/t/p/w500/mzOHg7Q5q9yUmY0b9Esu8Qe6Nnm.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/mzRJpkWPjXdXak0WCc8ZxVH4hug.jpg",
      "director": "Michael Dougherty",
      "cast": "Kyle Chandler, Vera Farmiga, Millie Bobby Brown, Ken Watanabe, Zhang Ziyi",
      "runtime": 132,
      "imdbLink": "https://www.imdb.com/title/tt3741700/",
      "reason": {
        "en": "A poetic, quiet observation of matches, bus routes, and local waterfalls.",
        "tr": "Kibritler, otobüs güzergahları ve yerel şelalelere dair şiirsel, sessiz bir gözlem."
      }
    },
    {
      "id": 83666,
      "title": "Moonrise Kingdom",
      "year": 2012,
      "rating": "7.7",
      "genres": "Comedy, Drama, Romance",
      "overview": "Set on an island off the coast of New England in the summer of 1965, Moonrise Kingdom tells the story of two twelve-year-olds who fall in love, make a secret pact, and run away together into the wilderness. As various authorities try to hunt them down, a violent storm is brewing off-shore – and the peaceful island community is turned upside down in more ways than anyone can handle.",
      "poster": "https://image.tmdb.org/t/p/w500/y4SXcbNl6CEF2t36icuzuBioj7K.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/bsYv9IFIGfpAV0oUbe7YTiyxhox.jpg",
      "director": "Wes Anderson",
      "cast": "Jared Gilman, Kara Hayward, Bruce Willis, Edward Norton, Bill Murray",
      "runtime": 94,
      "imdbLink": "https://www.imdb.com/title/tt1748122/",
      "reason": {
        "en": "A symmetrical, vintage-filtered tale of young adventure and escape.",
        "tr": "Gençlik macerası ve kaçışına dair simetrik, nostaljik filtreli bir öykü."
      }
    },
    {
      "id": 59436,
      "title": "Midnight in Paris",
      "year": 2011,
      "rating": "7.5",
      "genres": "Fantasy, Comedy, Romance",
      "overview": "While on a trip to Paris with his fiancée's family, a nostalgic screenwriter finds himself mysteriously going back to the 1920s every day at midnight.",
      "poster": "https://image.tmdb.org/t/p/w500/4wBG5kbfagTQclETblPRRGihk0I.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/oJ0nkBNSZ9TqMKNWYdkp09dPMRn.jpg",
      "director": "Woody Allen",
      "cast": "Owen Wilson, Rachel McAdams, Kathy Bates, Kurt Fuller, Adrien Brody",
      "runtime": 94,
      "imdbLink": "https://www.imdb.com/title/tt1605783/",
      "reason": {
        "en": "A nostalgic stroll through golden-hued Parisian streets of art and time.",
        "tr": "Sanat ve zamanın iç içe geçtiği, altın sarısı Paris sokaklarında nostaljik bir yürüyüş."
      }
    }
  ],
  "mindbending": [
    {
      "id": 27205,
      "title": "Inception",
      "year": 2010,
      "rating": "8.4",
      "genres": "Action, Science Fiction, Adventure",
      "overview": "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \\\"inception\\\", the implantation of another person's idea into a target's subconscious.",
      "poster": "https://image.tmdb.org/t/p/w500/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
      "director": "Christopher Nolan",
      "cast": "Leonardo DiCaprio, Joseph Gordon-Levitt, Ken Watanabe, Tom Hardy, Elliot Page",
      "runtime": 148,
      "imdbLink": "https://www.imdb.com/title/tt1375666/",
      "reason": {
        "en": "A gravity-defying, multi-layered heist through ticking dream timelines.",
        "tr": "Tıkırdayan rüya zaman tünellerinde geçen yerçekimine meydan okuyan, çok katmanlı bir soygun."
      }
    },
    {
      "id": 157336,
      "title": "Interstellar",
      "year": 2014,
      "rating": "8.5",
      "genres": "Adventure, Drama, Science Fiction",
      "overview": "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
      "poster": "https://image.tmdb.org/t/p/w500/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/2ssWTSVklAEc98frZUQhgtGHx7s.jpg",
      "director": "Christopher Nolan",
      "cast": "Matthew McConaughey, Anne Hathaway, Michael Caine, Jessica Chastain, Casey Affleck",
      "runtime": 169,
      "imdbLink": "https://www.imdb.com/title/tt0816692/",
      "reason": {
        "en": "A cosmic journey through wormholes that questions human legacy and love across time.",
        "tr": "İnsan mirasını ve zaman içindeki sevgiyi sorgulayan, solucan deliklerinden geçen kozmik bir yolculuk."
      }
    },
    {
      "id": 77,
      "title": "Memento",
      "year": 2000,
      "rating": "8.2",
      "genres": "Mystery, Thriller",
      "overview": "Leonard Shelby is tracking down the man who raped and murdered his wife. The difficulty of locating his wife's killer, however, is compounded by the fact that he suffers from a rare, untreatable form of short-term memory loss. Although he can recall details of life before his accident, Leonard cannot remember what happened fifteen minutes ago, where he's going, or why.",
      "poster": "https://image.tmdb.org/t/p/w500/fKTPH2WvH8nHTXeBYBVhawtRqtR.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/7Wev9JMo6R5XAfz2KDvXb7oPMmy.jpg",
      "director": "Christopher Nolan",
      "cast": "Guy Pearce, Carrie-Anne Moss, Joe Pantoliano, Mark Boone Junior, Russ Fega",
      "runtime": 113,
      "imdbLink": "https://www.imdb.com/title/tt0209144/",
      "reason": {
        "en": "A reverse-chronological noir puzzle about short-term memory and polaroids.",
        "tr": "Kısa süreli bellek ve polaroidler hakkında kronolojik olarak ters sırada kurulmuş noir bir bulmaca."
      }
    },
    {
      "id": 1124,
      "title": "The Prestige",
      "year": 2006,
      "rating": "8.2",
      "genres": "Drama, Mystery, Science Fiction",
      "overview": "A mysterious story of two magicians whose intense rivalry leads them on a life-long battle for supremacy -- full of obsession, deceit and jealousy with dangerous and deadly consequences.",
      "poster": "https://image.tmdb.org/t/p/w500/Ag2B2KHKQPukjH7WutmgnnSNurZ.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/z3br1ub7spqGMkxgjgJSdM4DC21.jpg",
      "director": "Christopher Nolan",
      "cast": "Hugh Jackman, Christian Bale, Michael Caine, Piper Perabo, Rebecca Hall",
      "runtime": 130,
      "imdbLink": "https://www.imdb.com/title/tt0482571/",
      "reason": {
        "en": "A dark, Victorian stage-magic duel of obsession, clones, and top hats.",
        "tr": "Saplantı, klonlar ve silindir şapkalarla örülü karanlık bir Viktorya dönemi sahne sihirbazlığı düellosu."
      }
    },
    {
      "id": 11324,
      "title": "Shutter Island",
      "year": 2010,
      "rating": "8.2",
      "genres": "Drama, Thriller, Mystery",
      "overview": "World War II soldier-turned-U.S. Marshal Teddy Daniels investigates the disappearance of a patient from a hospital for the criminally insane, but his efforts are compromised by troubling visions and a mysterious doctor.",
      "poster": "https://image.tmdb.org/t/p/w500/nrmXQ0zcZUL8jFLrakWc90IR8z9.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/rbZvGN1A1QyZuoKzhCw8QPmf2q0.jpg",
      "director": "Martin Scorsese",
      "cast": "Leonardo DiCaprio, Mark Ruffalo, Ben Kingsley, Max von Sydow, Michelle Williams",
      "runtime": 138,
      "imdbLink": "https://www.imdb.com/title/tt1130884/",
      "reason": {
        "en": "A rain-swept, isolated island asylum where memories cannot be trusted.",
        "tr": "Anılara güvenilemeyen, yağmurun dövdüğü, izole bir ada akıl hastanesi."
      }
    },
    {
      "id": 335984,
      "title": "Blade Runner 2049",
      "year": 2017,
      "rating": "7.6",
      "genres": "Science Fiction, Drama",
      "overview": "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
      "poster": "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/mVr0UiqyltcfqxbAUcLl9zWL8ah.jpg",
      "director": "Denis Villeneuve",
      "cast": "Ryan Gosling, Harrison Ford, Ana de Armas, Dave Bautista, Robin Wright",
      "runtime": 164,
      "imdbLink": "https://www.imdb.com/title/tt1856101/",
      "reason": {
        "en": "A rain-drenched, neon-lit search for a soul in a cybernetic wasteland.",
        "tr": "Sibernektik bir çöplükte ruh aramaya yönelik, yağmurla ıslanmış, neon aydınlatmalı bir arayış."
      }
    },
    {
      "id": 141,
      "title": "Donnie Darko",
      "year": 2001,
      "rating": "7.8",
      "genres": "Fantasy, Drama, Mystery",
      "overview": "After narrowly escaping a bizarre accident, a troubled teenager is plagued by visions of a large bunny rabbit that manipulates him to commit a series of crimes.",
      "poster": "https://image.tmdb.org/t/p/w500/sv7D4vlfIH25lNjQYoXzoOFCYaz.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/msCHK5Kh1YbdZ0zPJ2nzPUhhSN9.jpg",
      "director": "Richard Kelly",
      "cast": "Jake Gyllenhaal, Jena Malone, James Duval, Drew Barrymore, Beth Grant",
      "runtime": 114,
      "imdbLink": "https://www.imdb.com/title/tt0246578/",
      "reason": {
        "en": "A vintage, time-travel-infused high school nightmare about the end of the world.",
        "tr": "Dünyanın sonuna dair nostaljik, zaman yolculuğu içeren bir lise kabusu."
      }
    },
    {
      "id": 329865,
      "title": "Arrival",
      "year": 2016,
      "rating": "7.6",
      "genres": "Drama, Science Fiction, Mystery",
      "overview": "Taking place after alien crafts land around the world, an expert linguist is recruited by the military to determine whether they come in peace or are a threat.",
      "poster": "https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/uKPbFF08QkRMvIAsgCh1soeyPhZ.jpg",
      "director": "Denis Villeneuve",
      "cast": "Amy Adams, Jeremy Renner, Forest Whitaker, Michael Stuhlbarg, Mark O'Brien",
      "runtime": 116,
      "imdbLink": "https://www.imdb.com/title/tt2543164/",
      "reason": {
        "en": "A compelling, highly rated film that perfectly captures this specific atmosphere.",
        "tr": "Bu özel atmosferi mükemmel şekilde yakalayan sürükleyici, yüksek puanlı bir film."
      }
    },
    {
      "id": 228205,
      "title": "The Longest Ride",
      "year": 2015,
      "rating": "7.6",
      "genres": "Drama, Romance",
      "overview": "The lives of a young couple intertwine with a much older man as he reflects back on a lost love while he's trapped in an automobile crash.",
      "poster": "https://image.tmdb.org/t/p/w500/qdUVfvPBvT6cetDDM7rn8y2CNZE.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/fLgQ6bf9RKywpZckiEtAPnY3DLr.jpg",
      "director": "George Tillman Jr.",
      "cast": "Britt Robertson, Scott Eastwood, Alan Alda, Jack Huston, Oona Chaplin",
      "runtime": 128,
      "imdbLink": "https://www.imdb.com/title/tt2726560/",
      "reason": {
        "en": "A low-budget dinner party thriller that unravels into parallel realities.",
        "tr": "Paralel gerçekliklere bölünen, düşük bütçeli bir akşam yemeği partisi gerilimi."
      }
    },
    {
      "id": 14337,
      "title": "Primer",
      "year": 2004,
      "rating": "6.8",
      "genres": "Science Fiction, Drama, Thriller",
      "overview": "A group of fledgling inventors discover a complex method to manipulate reality. At first, they successfully game the stock market with it, but the consequences of the invention start to catch up with them.",
      "poster": "https://image.tmdb.org/t/p/w500/xEoq2WmDzpzxhkHEsmOYOg6BPg6.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/yxlGeAK6BrbKng8VSJSKTpSXSsL.jpg",
      "director": "Shane Carruth",
      "cast": "Shane Carruth, David Sullivan, Casey Gooden, Anand Upadhyaya, Carrie Crawford",
      "runtime": 77,
      "imdbLink": "https://www.imdb.com/title/tt0390384/",
      "reason": {
        "en": "A gritty, garage-built time travel equation that demands a whiteboard to solve.",
        "tr": "Çözülmesi için yazı tahtası gerektiren, garajda kurulmuş pürüzlü bir zaman yolculuğu denklemi."
      }
    },
    {
      "id": 577922,
      "title": "Tenet",
      "year": 2020,
      "rating": "7.2",
      "genres": "Action, Thriller, Science Fiction",
      "overview": "Armed with only one word - Tenet - and fighting for the survival of the entire world, the Protagonist journeys through a twilight world of international espionage on a mission that will unfold in something beyond real time.",
      "poster": "https://image.tmdb.org/t/p/w500/aCIFMriQh8rvhxpN1IWGgvH0Tlg.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/7BYtnXUfweV6EryNYDpZFeS31Ia.jpg",
      "director": "Christopher Nolan",
      "cast": "John David Washington, Robert Pattinson, Elizabeth Debicki, Kenneth Branagh, Dimple Kapadia",
      "runtime": 150,
      "imdbLink": "https://www.imdb.com/title/tt6723592/",
      "reason": {
        "en": "A highly complex, reverse-entropy action puzzle that flows backward.",
        "tr": "Geriye doğru akan, son derece karmaşık, ters entropili bir aksiyon bulmacası."
      }
    },
    {
      "id": 25195,
      "title": "Leap Year",
      "year": 2010,
      "rating": "6.9",
      "genres": "Romance, Comedy",
      "overview": "When yet another anniversary passes without a marriage proposal from her boyfriend, Anna decides to take action. Aware of a Celtic tradition that allows women to pop the question on Feb. 29, she plans to follow her lover to Dublin and ask him to marry her. Fate has other plans, however, and Anna winds up on the other side of the Emerald Isle with handsome, but surly, Declan -- an Irishman who may just lead Anna down the road to true love.",
      "poster": "https://image.tmdb.org/t/p/w500/i86hMi5iEF3WnYLCaGHdT5FPdYg.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/6wlM6qQIiB7nb9mUYX95XjDLikX.jpg",
      "director": "Anand Tucker",
      "cast": "Amy Adams, Matthew Goode, Adam Scott, John Lithgow, Noel O'Donovan",
      "runtime": 100,
      "imdbLink": "https://www.imdb.com/title/tt1216492/",
      "reason": {
        "en": "A multi-choice life story told from the end of time, spanning many dimensions.",
        "tr": "Zamanın sonundan anlatılan, birçok boyuta yayılan çok seçenekli bir hayat hikayesi."
      }
    },
    {
      "id": 63,
      "title": "Twelve Monkeys",
      "year": 1995,
      "rating": "7.6",
      "genres": "Science Fiction, Thriller, Mystery",
      "overview": "In the year 2035, convict James Cole reluctantly volunteers to be sent back in time to discover the origin of a deadly virus that wiped out nearly all of the earth's population and forced the survivors into underground communities. But when Cole is mistakenly sent to 1990 instead of 1996, he's arrested and locked up in a mental hospital. There he meets psychiatrist Dr. Kathryn Railly and the son of a famous virus expert who may hold the key to the Army of the 12 Monkeys; thought to be responsible for unleashing the killer disease.",
      "poster": "https://image.tmdb.org/t/p/w500/gt3iyguaCIw8DpQZI1LIN5TohM2.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/mKIkGoyuR71qz6FdiEiOjxvBQcS.jpg",
      "director": "Terry Gilliam",
      "cast": "Bruce Willis, Madeleine Stowe, Brad Pitt, Christopher Plummer, David Morse",
      "runtime": 129,
      "imdbLink": "https://www.imdb.com/title/tt0114746/",
      "reason": {
        "en": "A rain-drenched, viral apocalypse puzzle that moves back and forth in time.",
        "tr": "Zaman içinde ileri geri hareket eden, yağmurla ıslanmış, viral bir kıyamet bulmacası."
      }
    },
    {
      "id": 603,
      "title": "The Matrix",
      "year": 1999,
      "rating": "8.2",
      "genres": "Action, Science Fiction",
      "overview": "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.",
      "poster": "https://image.tmdb.org/t/p/w500/aOIuZAjPaRIE6CMzbazvcHuHXDc.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/tlm8UkiQsitc8rSuIAscQDCnP8d.jpg",
      "director": "Lana Wachowski",
      "cast": "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss, Hugo Weaving, Gloria Foster",
      "runtime": 136,
      "imdbLink": "https://www.imdb.com/title/tt0133093/",
      "reason": {
        "en": "A cyberpunk, code-dripping revolution that redefined action cinema forever.",
        "tr": "Aksiyon sinemasını sonsuza dek yeniden tanımlayan, kod sızdıran bir siberpunk devrimi."
      }
    },
    {
      "id": 28794,
      "title": "The House by the Cemetery",
      "year": 1981,
      "rating": "6.3",
      "genres": "Horror, Mystery",
      "overview": "After a doctor kills his mistress and himself while researching the mysterious previous owner of his Boston home, his colleague, Dr. Norman Boyle, takes over his studies and moves his family into the Boston mansion. Soon after, Boyle's young son Bob becomes plagued by visions of a young girl, who warns him of the danger within the house.",
      "poster": "https://image.tmdb.org/t/p/w500/yNUXcoopDqshs5xd2lOwUl1g4Df.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/vdokrAQX8D2SfNY12GB8f3YdCaT.jpg",
      "director": "Lucio Fulci",
      "cast": "Catriona MacColl, Paolo Malco, Ania Pieroni, Giovanni Frezza, Silvia Collatina",
      "runtime": 87,
      "imdbLink": "https://www.imdb.com/title/tt0082966/",
      "reason": {
        "en": "A high-concept train loop thriller solving a bomb mystery in eight-minute increments.",
        "tr": "Bomba gizemini sekiz dakikalık dilimlerle çözen, yüksek konseptli bir tren döngüsü gerilimi."
      }
    },
    {
      "id": 545611,
      "title": "Everything Everywhere All at Once",
      "year": 2022,
      "rating": "7.7",
      "genres": "Action, Adventure, Science Fiction",
      "overview": "An aging Chinese immigrant is swept up in an insane adventure, where she alone can save what's important to her by connecting with the lives she could have led in other universes.",
      "poster": "https://image.tmdb.org/t/p/w500/u68AjlvlutfEIcpmbYpKcdi09ut.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg",
      "director": "Daniel Scheinert",
      "cast": "Michelle Yeoh, Stephanie Hsu, Ke Huy Quan, James Hong, Jamie Lee Curtis",
      "runtime": 140,
      "imdbLink": "https://www.imdb.com/title/tt6710474/",
      "reason": {
        "en": "A manic, multiversal search for warmth and kindness in absolute chaos.",
        "tr": "Mutlak kaosun ortasında sıcaklık ve şefkat arayan çılgın, çoklu evrensel bir arayış."
      }
    },
    {
      "id": 2666,
      "title": "Dark City",
      "year": 1998,
      "rating": "7.3",
      "genres": "Mystery, Science Fiction",
      "overview": "A man struggles with memories of his past, including a wife he cannot remember, in a nightmarish world with no sun and run by beings with telekinetic powers who seek the souls of humans.",
      "poster": "https://image.tmdb.org/t/p/w500/tNPEGju4DpTdbhBphNmZoEi9Bd3.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/sWi4SSeVPii4NU365Df9vzX1yOX.jpg",
      "director": "Alex Proyas",
      "cast": "Rufus Sewell, William Hurt, Kiefer Sutherland, Jennifer Connelly, Richard O'Brien",
      "runtime": 101,
      "imdbLink": "https://www.imdb.com/title/tt0118929/",
      "reason": {
        "en": "A shadow-drenched, circular city puzzle where the buildings rearrange at midnight.",
        "tr": "Binaların gece yarısı yeniden düzenlendiği gölgelerle kaplı, dairesel bir şehir bulmacası."
      }
    },
    {
      "id": 4977,
      "title": "Paprika",
      "year": 2006,
      "rating": "7.8",
      "genres": "Animation, Science Fiction, Thriller",
      "overview": "When a machine that allows therapists to enter their patient's dreams is stolen, all hell breaks loose. Only a young female therapist can stop it and recover it before damage is done: Paprika.",
      "poster": "https://image.tmdb.org/t/p/w500/bLUUr474Go1DfeN1HLjE3rnZXBq.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/6oXn0037WWw4fTCc3Qczof71lSp.jpg",
      "director": "Satoshi Kon",
      "cast": "Megumi Hayashibara, Tohru Emori, Katsunosuke Hori, Toru Furuya, Akio Otsuka",
      "runtime": 90,
      "imdbLink": "https://www.imdb.com/title/tt0851578/",
      "reason": {
        "en": "A colorful, jazz-infused anime parade marching through the landscape of dreams.",
        "tr": "Rüyalar dünyasında yürüyen renkli, caz esintili bir anime geçidi."
      }
    },
    {
      "id": 834,
      "title": "Underworld: Evolution",
      "year": 2006,
      "rating": "6.6",
      "genres": "Fantasy, Action, Thriller",
      "overview": "As the war between the vampires and the Lycans rages on, Selene, a former member of the Death Dealers (an elite vampire special forces unit that hunts werewolves), and Michael, the werewolf hybrid, work together in an effort to unlock the secrets of their respective bloodlines.",
      "poster": "https://image.tmdb.org/t/p/w500/oJaQG353uOzOqffQ5K2hg03k4Vp.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/lao4tAa7y5QX5benDMyIeeRiTCb.jpg",
      "director": "Len Wiseman",
      "cast": "Kate Beckinsale, Scott Speedman, Tony Curran, Shane Brolly, Derek Jacobi",
      "runtime": 106,
      "imdbLink": "https://www.imdb.com/title/tt0401855/",
      "reason": {
        "en": "A neon-lit Hollywood dreamscape that collapses into a devastating reality.",
        "tr": "Yıkıcı bir gerçekliğe dönüşen neon ışıklı bir Hollywood rüya alemi."
      }
    },
    {
      "id": 38,
      "title": "Eternal Sunshine of the Spotless Mind",
      "year": 2004,
      "rating": "8.1",
      "genres": "Science Fiction, Drama, Romance",
      "overview": "Joel Barish, heartbroken that his girlfriend underwent a procedure to erase him from her memory, decides to do the same. However, as he watches his memories of her fade away, he realises that he still loves her, and may be too late to correct his mistake.",
      "poster": "https://image.tmdb.org/t/p/w500/5MwkWH9tYHv3mV9OdYTMR5qreIz.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/W1ffLQGHoxfAOq0ZYdPtJlvAdb.jpg",
      "director": "Michel Gondry",
      "cast": "Jim Carrey, Kate Winslet, Kirsten Dunst, Mark Ruffalo, Elijah Wood",
      "runtime": 108,
      "imdbLink": "https://www.imdb.com/title/tt0338013/",
      "reason": {
        "en": "A surreal, fragmented romance exploring the hazy corridors of memory.",
        "tr": "Hafızanın puslu köşelerinde geçen, gerçeküstü ve parça parça bir aşk hikayesi."
      }
    }
  ]
};

// Simple In-Memory Cache with LocalStorage Persistence
const CacheManager = {
  TTL: 24 * 60 * 60 * 1000, // 24 hours

  get(key) {
    try {
      if (typeof localStorage === 'undefined') return null;
      const dataStr = localStorage.getItem(`moodim_cache_v4_${key}`);
      if (!dataStr) return null;
      
      const cached = JSON.parse(dataStr);
      const isExpired = Date.now() - cached.timestamp > this.TTL;
      
      if (isExpired) {
        localStorage.removeItem(`moodim_cache_v4_${key}`);
        return null;
      }
      return cached.value;
    } catch (e) {
      console.warn("Cache retrieval failed:", e);
      return null;
    }
  },

  set(key, value) {
    try {
      if (typeof localStorage === 'undefined') return;
      const cacheObj = {
        timestamp: Date.now(),
        value: value
      };
      localStorage.setItem(`moodim_cache_v4_${key}`, JSON.stringify(cacheObj));
    } catch (e) {
      console.warn("Cache store failed:", e);
    }
  }
};

// TMDb API Connector Class
class TMDbService {
  constructor() {
    this.initApiKey();
  }

  initApiKey() {
    if (typeof localStorage !== 'undefined') {
      this.apiKey = localStorage.getItem("moodim_tmdb_key") || DEFAULT_API_KEY;
    } else {
      this.apiKey = DEFAULT_API_KEY;
    }
  }

  setApiKey(key) {
    const cleanKey = key.trim();
    if (cleanKey) {
      this.apiKey = cleanKey;
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem("moodim_tmdb_key", cleanKey);
      }
    } else {
      this.apiKey = DEFAULT_API_KEY;
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem("moodim_tmdb_key");
      }
    }
  }

  getApiKey() {
    return this.apiKey;
  }

  resetApiKey() {
    this.apiKey = DEFAULT_API_KEY;
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem("moodim_tmdb_key");
    }
  }

  // Validator method
  isValidMovie(movie) {
    if (!movie) return false;
    if (!movie.title || movie.title.trim() === "" || movie.title.startsWith("Cinematic Film")) return false;
    if (!movie.poster || movie.poster.trim() === "" || movie.poster.includes("undefined") || movie.poster.includes("null")) return false;
    if (!movie.overview || movie.overview.trim() === "") return false;
    return true;
  }

  // Fetch single movie details (Expanded with cast, director, runtime, imdb_id)
  async fetchMovie(id) {
    const cacheKey = `movie_${id}`;
    const cached = CacheManager.get(cacheKey);
    if (cached) {
      if (this.isValidMovie(cached)) return cached;
      return null;
    }

    try {
      const response = await fetch(`${TMDB_BASE_URL}/movie/${id}?api_key=${this.apiKey}&append_to_response=credits`);
      if (!response.ok) throw new Error(`TMDb movie ${id} fetch error: ${response.status}`);
      
      const data = await response.json();
      
      // Parse genres
      const genres = data.genres ? data.genres.map(g => g.name).join(", ") : "Drama";
      const year = data.release_date ? new Date(data.release_date).getFullYear() : "N/A";
      
      // Extract director
      let director = "Unknown Director";
      if (data.credits && data.credits.crew) {
        const dirObj = data.credits.crew.find(member => member.job === 'Director');
        if (dirObj) director = dirObj.name;
      }
      
      // Extract main cast (top 5)
      let cast = "N/A";
      if (data.credits && data.credits.cast) {
        cast = data.credits.cast.slice(0, 5).map(actor => actor.name).join(", ");
      }
      
      // Extract runtime & IMDb link
      const runtime = data.runtime || 0;
      const imdbLink = data.imdb_id ? `https://www.imdb.com/title/${data.imdb_id}/` : "";

      // Enforce valid poster existence in API response
      if (!data.poster_path) {
        throw new Error(`Movie ${id} lacks a poster path on TMDb.`);
      }

      // Build movie object
      const movie = {
        id: data.id,
        title: data.title,
        year: year,
        rating: data.vote_average ? data.vote_average.toFixed(1) : "0.0",
        genres: genres,
        overview: data.overview || "",
        poster: `${IMAGE_BASE_URL}/w500${data.poster_path}`,
        backdrop: data.backdrop_path ? `${IMAGE_BASE_URL}/w1280${data.backdrop_path}` : "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1280&auto=format&fit=crop&q=60",
        director: director,
        cast: cast,
        runtime: runtime,
        imdbLink: imdbLink,
        reason: MOOD_REASONS[data.id] || {
          en: `A compelling, highly rated film that perfectly captures this specific atmosphere.`,
          tr: `Bu özel atmosferi mükemmel şekilde yakalayan sürükleyici, yüksek puanlı bir film.`
        }
      };

      if (this.isValidMovie(movie)) {
        CacheManager.set(cacheKey, movie);
        return movie;
      } else {
        throw new Error(`Movie ${id} details failed validation.`);
      }
    } catch (e) {
      console.error(`TMDb API Fetch Failed for Movie ID ${id}. Falling back to offline database. Error details:`, e);
      // Retrieve from fallback if matching
      const fallbackList = Object.values(OFFLINE_FALLBACK).flat();
      const match = fallbackList.find(m => m.id === id);
      if (match && this.isValidMovie(match)) return match;
      
      return null; // Return null instead of a placeholder if fallback also fails or is invalid
    }
  }

  // Fetch all 20 movies for a given mood (Robust Try-Catch Parallel Request Protection)
  async fetchMoviesForMood(mood) {
    const ids = MOOD_MOVIE_IDS[mood];
    if (!ids) return [];

    const cacheKey = `mood_${mood}`;
    const cached = CacheManager.get(cacheKey);
    if (cached) return cached;

    // Load in parallel with individual error protection
    const promises = ids.map(async (id) => {
      try {
        return await this.fetchMovie(id);
      } catch (err) {
        console.warn(`Error loading movie ID ${id} in mood ${mood}:`, err);
        return null; // Don't crash the entire list if a single ID fails
      }
    });
    
    let results = await Promise.all(promises);
    results = results.filter(movie => movie !== null);
    
    CacheManager.set(cacheKey, results);
    return results;
  }

  // Search movies by title
  async searchMovie(query) {
    if (!query || query.trim() === "") return [];

    const cacheKey = `search_${encodeURIComponent(query.trim().toLowerCase())}`;
    const cached = CacheManager.get(cacheKey);
    if (cached) return cached;

    try {
      const response = await fetch(`${TMDB_BASE_URL}/search/movie?api_key=${this.apiKey}&query=${encodeURIComponent(query)}&include_adult=false`);
      if (!response.ok) throw new Error(`TMDb search error: ${response.status}`);
      
      const data = await response.json();
      
      const results = data.results.slice(0, 5).map(item => ({
        id: item.id,
        title: item.title,
        year: item.release_date ? new Date(item.release_date).getFullYear() : "N/A",
        poster: item.poster_path ? `${IMAGE_BASE_URL}/w500${item.poster_path}` : "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop&q=60"
      }));

      CacheManager.set(cacheKey, results);
      return results;
    } catch (e) {
      console.error(`TMDb API Search Failed for query "${query}". Falling back to offline local search. Error details:`, e);
      const allMovies = Object.values(OFFLINE_FALLBACK).flat();
      return allMovies.filter(m => m.title.toLowerCase().includes(query.toLowerCase())).slice(0, 5);
    }
  }

  // Fetch similar recommendations for a specific movie ID
  async fetchSimilarMovies(movieId) {
    const cacheKey = `similar_${movieId}`;
    const cached = CacheManager.get(cacheKey);
    if (cached) return cached;

    try {
      const response = await fetch(`${TMDB_BASE_URL}/movie/${movieId}/recommendations?api_key=${this.apiKey}`);
      if (!response.ok) throw new Error(`TMDb recommendations error: ${response.status}`);
      
      const data = await response.json();
      const recommendations = data.results.slice(0, 10);
      
      const moviePromises = recommendations.map(async (item) => {
        const gMap = (typeof window !== 'undefined' ? window.genreMap : global.genreMap) || genreMapData;
        const genres = item.genre_ids && gMap 
          ? item.genre_ids.map(id => gMap[id] || "Drama").slice(0, 2).join(", ")
          : "Cinema";
        
        return {
          id: item.id,
          title: item.title,
          year: item.release_date ? new Date(item.release_date).getFullYear() : "N/A",
          rating: item.vote_average ? item.vote_average.toFixed(1) : "0.0",
          genres: genres,
          overview: item.overview || "No description available.",
          poster: item.poster_path ? `${IMAGE_BASE_URL}/w500${item.poster_path}` : "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop&q=60",
          director: "N/A", // Will be fetched dynamically when details modal is triggered
          cast: "N/A",
          runtime: 120,
          imdbLink: "https://www.imdb.com",
          reason: {
            en: `Recommended based on similar atmospheric qualities, narrative pacing, and audience appeal.`,
            tr: `Benzer atmosferik nitelikler, anlatı hızı ve izleyici beğenisine göre önerilir.`
          }
        };
      });

      const results = await Promise.all(moviePromises);
      CacheManager.set(cacheKey, results);
      return results;
    } catch (e) {
      console.error(`TMDb API Similar Recommendations Fetch Failed for Movie ID ${movieId}. Falling back to offline fallback data. Error details:`, e);
      return Object.values(OFFLINE_FALLBACK).flat().slice(0, 5);
    }
  }
}

// Map of genre IDs to Names
const genreMapData = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western"
};

if (typeof window !== 'undefined') {
  window.genreMap = genreMapData;
  window.MoodimDB = new TMDbService();
} else {
  // Node.js fallback
  global.genreMap = genreMapData;
  global.MoodimDB = new TMDbService();
}
