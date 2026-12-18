/* Sugar Rush map look. Small file so the big game stays untouched.
   Candy-atlas style: soft land, country medallions, a three-thing card,
   a pink ribbon path, and a car inside a country / plane between. */
(function () {
  'use strict';
  if (window.__sugarRushMapLoaded) return;
  window.__sugarRushMapLoaded = true;

  var COUNTRIES = {
    'new zealand': ['🥝', [['🌿', 'silver fern'], ['🌊', 'harbours'], ['🥝', 'kiwi']]],
    'cook islands': ['🌺', [['🏝️', 'lagoon'], ['🌺', 'hibiscus'], ['🛶', 'outrigger']]],
    tonga: ['🥥', [['🥥', 'coconut'], ['🐋', 'whales'], ['👑', 'royal']]],
    samoa: ['🌴', [['🏝️', 'two islands'], ['🏠', 'fale'], ['🌅', 'sunset']]],
    australia: ['🦘', [['🦘', 'kangaroo'], ['🐠', 'reef'], ['🎭', 'opera']]],
    'papua new guinea': ['🐦', [['🐦', 'bird of paradise'], ['⛰️', 'highlands'], ['🎭', 'masks']]],
    'solomon islands': ['🐚', [['🐚', 'shells'], ['🐠', 'reefs'], ['🛶', 'canoes']]],
    vanuatu: ['🌋', [['🌋', 'volcano'], ['💦', 'waterfall'], ['🌿', 'kava']]],
    fiji: ['🌊', [['🐠', 'reef'], ['🌴', 'palm'], ['🌺', 'bula']]],
    'new caledonia': ['🐠', [['🏝️', 'lagoon'], ['🌲', 'pine'], ['🐠', 'reef']]],
    indonesia: ['🛕', [['🛕', 'temples'], ['🌾', 'rice'], ['🏝️', 'islands']]],
    vietnam: ['🏮', [['🏮', 'lanterns'], ['🛶', 'river'], ['👘', 'ao dai']]],
    malaysia: ['🦋', [['🏙️', 'towers'], ['🌳', 'rainforest'], ['🦋', 'butterfly']]],
    thailand: ['🐘', [['🛕', 'temples'], ['🐘', 'elephant'], ['🛶', 'longtail']]],
    myanmar: ['🏯', [['🏯', 'pagodas'], ['✨', 'gold'], ['🛶', 'river']]],
    india: ['🪷', [['🪷', 'lotus'], ['🐯', 'tigers'], ['🚪', 'gates']]],
    nepal: ['🏔️', [['🏔️', 'mountains'], ['🚩', 'prayer flags'], ['🛕', 'temples']]],
    bangladesh: ['🛺', [['🛶', 'rivers'], ['🛺', 'rickshaw'], ['🍵', 'tea']]],
    'sri lanka': ['🍵', [['🍵', 'tea'], ['🐘', 'elephants'], ['🏰', 'fort']]],
    singapore: ['🌆', [['🌿', 'gardens'], ['🌆', 'skyline'], ['🦁', 'merlion']]],
    cambodia: ['🛕', [['🛕', 'temples'], ['🛶', 'river'], ['🪷', 'lotus']]],
    philippines: ['⛵', [['🏝️', 'islands'], ['🚌', 'jeepney'], ['⛵', 'boats']]],
    laos: ['🌿', [['🛶', 'river'], ['🛕', 'stupas'], ['🥭', 'mango']]],
    bhutan: ['🐉', [['🏔️', 'mountains'], ['🏯', 'dzong'], ['🐉', 'dragon']]],
    pakistan: ['🏔️', [['🏔️', 'mountains'], ['🍵', 'tea'], ['🚛', 'truck art']]],
    afghanistan: ['🪁', [['🏔️', 'mountains'], ['🏪', 'bazaar'], ['🪁', 'kites']]],
    iran: ['🌷', [['🌷', 'roses'], ['🟦', 'tiles'], ['🏪', 'bazaar']]],
    uzbekistan: ['🕌', [['🟦', 'blue tiles'], ['🧵', 'silk'], ['🕌', 'mosques']]],
    kazakhstan: ['🐎', [['🌾', 'steppe'], ['🐎', 'horses'], ['🦅', 'eagles']]],
    china: ['🐉', [['🐉', 'dragon'], ['🧱', 'great wall'], ['🏮', 'lanterns']]],
    taiwan: ['🧋', [['🌃', 'night markets'], ['🍵', 'tea'], ['🧋', 'bubble tea']]],
    japan: ['🗻', [['🌸', 'cherry blossoms'], ['⛩️', 'ancient temples'], ['🌊', 'coastlines']]],
    'south korea': ['🎌', [['🏯', 'palace'], ['👘', 'hanbok'], ['🥬', 'kimchi']]],
    korea: ['🎌', [['🏯', 'palace'], ['👘', 'hanbok'], ['🥬', 'kimchi']]],
    palau: ['🪼', [['🪨', 'rock islands'], ['🪼', 'jellyfish lake'], ['🌊', 'ocean']]],
    'federated states of micronesia': ['🪸', [['🪸', 'reef'], ['🏛️', 'ancient city'], ['🌊', 'ocean']]],
    'marshall islands': ['🛶', [['⭕', 'atolls'], ['🛶', 'canoe'], ['🌊', 'ocean']]],
    nauru: ['🌴', [['🌴', 'palm'], ['🌊', 'ocean'], ['🏝️', 'island']]],
    kiribati: ['🌅', [['🌅', 'sunrise'], ['⭕', 'atolls'], ['🛶', 'canoe']]],
    russia: ['🚂', [['🚂', 'Trans-Siberian'], ['🧊', 'Lake Baikal'], ['🏰', 'onion domes']]],
    mongolia: ['🐎', [['🐎', 'horses'], ['⛺', 'gers'], ['🌾', 'steppe']]],
    kyrgyzstan: ['🏔️', [['🏔️', 'mountains'], ['🐎', 'horse games'], ['🌊', 'Issyk-Kul']]],
    oman: ['🏜️', [['🏜️', 'dunes'], ['⛵', 'dhows'], ['🏰', 'forts']]],
    'united arab emirates': ['🏙️', [['🏙️', 'skyline'], ['🕌', 'mosques'], ['🐪', 'camels']]],
    uae: ['🏙️', [['🏙️', 'skyline'], ['🕌', 'mosques'], ['🐪', 'camels']]],
    'saudi arabia': ['🌴', [['🌴', 'dates'], ['🏜️', 'desert'], ['🐪', 'camels']]]
  };

  var SHORT = { 'federated states of micronesia': 'Micronesia', 'united arab emirates': 'UAE' };

  function info(country) {
    var key = String(country || '').trim().toLowerCase();
    return COUNTRIES[key] || ['📍', [['📍', 'a new stop'], ['🗺️', 'on the trail'], ['🍬', 'sweet shop']]];
  }

  /* 1.9.282 Three unique things for every real place on the trail.
     Short, checked facts. No sport. Icons sit in round pastel chips. */
  var PLACES = {
    'onerahi': [['🌊', 'Sits on the shore of Whangārei Harbour'], ['✈️', 'Home to Whangārei\'s airport'], ['🚂', 'An old railway line is now a harbour walkway']],
    "sarah's house": [['🏡', 'Sarah\'s home in Whangārei'], ['🌅', 'Morning sun over Whangārei Harbour'], ['💖', 'Level 2\'s sweet shop is hers']],
    'whangārei': [['💦', 'Whangārei Falls drop about 26 m'], ['🎨', 'Hundertwasser Art Centre opened in 2022'], ['⚓', 'Town Basin marina full of yachts']],
    'auckland post office': [['🌋', 'Auckland is built on about 50 volcanoes'], ['🗼', 'The Sky Tower stands 328 m tall'], ['⛵', 'Nicknamed the City of Sails']],
    'hamilton': [['🌸', 'Hamilton Gardens has themed gardens'], ['🏞️', 'The Waikato, NZ\'s longest river, runs through'], ['🎈', 'Hot-air balloons fill the autumn sky']],
    'rotorua': [['♨️', 'Geysers and bubbling mud pools'], ['🌲', 'A treewalk high in the giant redwoods'], ['🥚', 'Sulphur gives the air an eggy smell']],
    'taupō station': [['🏞️', 'Lake Taupō is NZ\'s largest lake'], ['🌋', 'The lake fills an ancient volcano'], ['💦', 'Huka Falls roar just up the river']],
    'napier': [['🏛️', 'Rebuilt in Art Deco after the 1931 quake'], ['🍇', 'Hawke\'s Bay fruit and wine country'], ['🌊', 'Marine Parade runs along the sea']],
    'wellington': [['🏛️', 'New Zealand\'s capital city'], ['🚋', 'A red cable car climbs to the gardens'], ['💨', 'Famous for its windy days']],
    'nelson': [['☀️', 'One of NZ\'s sunniest places'], ['📍', 'A hilltop marks the Centre of NZ'], ['🏖️', 'Abel Tasman National Park is close by']],
    'kaikōura': [['🐋', 'Sperm whales feed close to shore'], ['🦭', 'Fur seals lounge on the rocks'], ['⛰️', 'Mountains rise straight from the sea']],
    'christchurch': [['🌳', 'Known as the Garden City'], ['🛶', 'Punts glide along the Avon River'], ['🚋', 'Heritage trams loop the city centre']],
    'franz josef': [['🧊', 'A glacier flows down toward rainforest'], ['🚁', 'Helicopters land up on the ice'], ['🌿', 'Lush West Coast rainforest']],
    'queenstown': [['🚠', 'A gondola climbs Bob\'s Peak'], ['⛰️', 'The Remarkables tower over the lake'], ['⛴️', 'TSS Earnslaw, a 1912 steamship']],
    'dunedin': [['🚂', 'A grand old railway station'], ['🐧', 'Albatross and penguins on the peninsula'], ['🏴', 'Its name is Gaelic for Edinburgh']],
    'bluff': [['🦪', 'Famous for Bluff oysters'], ['🪧', 'Stirling Point signpost to the world'], ['⛴️', 'Ferries cross to Stewart Island']],
    'rarotonga': [['🏝️', 'A turquoise lagoon rings the island'], ['🛣️', 'One road loops the coast, about 32 km'], ['🌺', 'Main island of the Cook Islands']],
    'tonga': [['👑', 'The Pacific\'s only kingdom'], ['🐋', 'Humpback whales visit July to October'], ['💨', 'Blowholes spout along Tongatapu']],
    'samoa': [['🏠', 'Open-sided fale homes'], ['🌊', 'To Sua Ocean Trench swimming hole'], ['🌄', 'Among the first places to see each day']],
    'sydney': [['🎭', 'The Opera House has sail-shaped roofs'], ['🌉', 'Harbour Bridge, nicknamed the Coathanger'], ['⛴️', 'Ferries criss-cross the harbour']],
    'sydney lolly shop': [['🍭', 'A side-path sweet shop just after the Sydney stop'], ['🎭', 'The Opera House sails sit across the harbour'], ['🌉', 'The Harbour Bridge is the shop\'s back-window view']],
    'punanga nui market': [['🏮', 'A sunset side path just after the Rarotonga stop'], ['🛶', 'A vaka of sweets comes ashore at the lagoon'], ['🥁', 'Stallholders call out baskets as the drums pick up']],
    'gold coast': [['🏖️', 'Long golden beaches'], ['🏙️', 'High-rise towers along the beachfront'], ['🌿', 'Rainforest in the hills behind']],
    'perth': [['🦢', 'Black swans on the Swan River'], ['🐾', 'Quokkas live on nearby Rottnest Island'], ['🌳', 'Kings Park, a huge inner-city park']],
    'adelaide': [['🟩', 'A city planned around leafy squares'], ['🐸', 'Home of the frog cake'], ['🍇', 'Barossa Valley vineyards nearby']],
    'melbourne': [['🚋', 'The world\'s largest tram network'], ['☕', 'Laneway cafés and street art'], ['🕰️', 'Flinders Street Station\'s clocks']],
    'brisbane': [['🌉', 'Story Bridge over the Brisbane River'], ['⛴️', 'CityCat ferries zip along the river'], ['🐨', 'Lone Pine, the first koala sanctuary']],
    'port moresby': [['🏛️', 'Capital of Papua New Guinea'], ['🏘️', 'Hanuabada stilt village over the sea'], ['🐦', 'A bird of paradise is on PNG\'s flag']],
    'solomon islands': [['🏝️', 'Nearly 1,000 islands'], ['🐚', 'Shell money is still used in custom'], ['🌊', 'Marovo, a giant saltwater lagoon']],
    'vanuatu': [['🌋', 'Mount Yasur, an active volcano'], ['📮', 'A post office under the sea'], ['🗣️', 'Over 100 local languages']],
    'fiji': [['🏝️', 'More than 300 islands'], ['👋', '"Bula!" means hello'], ['🪸', 'Called the soft coral capital']],
    'new caledonia': [['🪸', 'One of the world\'s largest lagoons'], ['🌲', 'Tall column pines line the coast'], ['🥖', 'French-speaking, with fresh baguettes']],
    'indonesia': [['🏝️', 'More than 17,000 islands'], ['🌾', 'Bali\'s terraced rice fields'], ['🛕', 'Borobudur, the largest Buddhist temple']],
    'canberra': [['🏛️', 'Australia\'s planned capital city'], ['🏞️', 'Lake Burley Griffin at its heart'], ['🎈', 'Hot-air balloons each autumn']],
    'hobart': [['⛰️', 'kunanyi / Mount Wellington above the city'], ['⚓', 'Australia\'s second-oldest capital'], ['🧺', 'Salamanca Market every Saturday']],
    'vietnam': [['🛵', 'Saigon streets buzz with motorbikes'], ['🍜', 'Home of phở noodle soup'], ['🏝️', 'Hạ Long Bay\'s limestone islands']],
    'malaysia': [['🏙️', 'Petronas Twin Towers, 452 m tall'], ['🌳', 'Some of the oldest rainforests on Earth'], ['🌺', 'Rafflesia, the world\'s biggest flower']],
    'thailand': [['🛕', 'Wat Arun, the Temple of Dawn'], ['🐘', 'The elephant is a national symbol'], ['🛶', 'Floating markets on canals']],
    'myanmar': [['✨', 'Golden Shwedagon Pagoda in Yangon'], ['🛕', 'Thousands of temples at Bagan'], ['🚣', 'Inle Lake fishers row with one leg']],
    'india': [['🕌', 'The Taj Mahal, built of white marble'], ['🐯', 'Home to most of the world\'s wild tigers'], ['🍬', 'Sweets like jalebi and laddoo']],
    'nepal': [['🏔️', 'Home to Everest, the highest peak'], ['🚩', 'The only non-rectangular national flag'], ['🎏', 'Prayer flags flutter on the passes']],
    'bangladesh': [['🐯', 'The Sundarbans, a vast mangrove forest'], ['🛺', 'Dhaka\'s colourful cycle rickshaws'], ['🏖️', 'Cox\'s Bazar, a very long sandy beach']],
    'sri lanka': [['🍵', 'Famous for Ceylon tea'], ['🪨', 'Sigiriya, an ancient rock fortress'], ['🐘', 'Elephant herds gather at Minneriya']],
    'singapore': [['🌳', 'Supertrees at Gardens by the Bay'], ['🦁', 'The Merlion, half lion and half fish'], ['🏝️', 'A city, island and country in one']],
    'cambodia': [['🛕', 'Angkor Wat, the largest religious monument'], ['🏞️', 'The Tonlé Sap river reverses each year'], ['🚩', 'Angkor Wat is on the national flag']],
    'philippines': [['🏝️', 'More than 7,000 islands'], ['🚙', 'Colourful jeepneys carry passengers'], ['🍫', 'Bohol\'s Chocolate Hills']],
    'laos': [['✨', 'Golden Pha That Luang in Vientiane'], ['🛶', 'The Mekong River runs along its border'], ['🧡', 'Morning alms walk in Luang Prabang']],
    'bhutan': [['😊', 'It measures Gross National Happiness'], ['🏯', 'Tiger\'s Nest monastery clings to a cliff'], ['🐉', 'Land of the Thunder Dragon']],
    'pakistan': [['🏔️', 'K2, the world\'s second-highest peak'], ['🕌', 'Faisal Mosque in Islamabad'], ['🚛', 'Brightly painted truck art']],
    'afghanistan': [['💎', 'Lapis lazuli mined for 6,000 years'], ['🏞️', 'Band-e-Amir\'s deep blue lakes'], ['🍎', 'Famous for juicy pomegranates']],
    'iran': [['🕌', 'Isfahan\'s great tiled square'], ['🧶', 'Hand-knotted Persian carpets'], ['🌹', 'Rosewater made from Kashan\'s roses']],
    'uzbekistan': [['🟦', 'Samarkand\'s blue-tiled Registan'], ['🐫', 'Old cities on the Silk Road'], ['🍞', 'Round non bread from clay ovens']],
    'kazakhstan': [['🌍', 'The world\'s largest landlocked country'], ['🚀', 'Baikonur, the first spaceport'], ['🍎', 'Wild apples first grew here']],
    'beijing': [['🧱', 'The Great Wall winds north of the city'], ['🏯', 'The Forbidden City, 600 years old'], ['🦆', 'Home of Peking duck']],
    "xi'an": [['🗿', 'The Terracotta Army of 8,000 figures'], ['🧱', 'Ancient city walls still stand'], ['🐫', 'A start of the old Silk Road']],
    'chengdu': [['🐼', 'Giant panda breeding base'], ['🌶️', 'Spicy Sichuan cooking'], ['🍵', 'Teahouses in People\'s Park']],
    'chongqing': [['🚝', 'A monorail runs through a building'], ['🌁', 'Nicknamed the Fog City'], ['🏞️', 'Where the Jialing meets the Yangtze']],
    'shanghai': [['🏛️', 'The Bund\'s riverside buildings'], ['🗼', 'Shanghai Tower, 632 m tall'], ['🥟', 'Xiaolongbao soup dumplings']],
    'guangzhou': [['🌸', 'Known as the City of Flowers'], ['🗼', 'Canton Tower beside the Pearl River'], ['🥟', 'Home of Cantonese dim sum']],
    'nanjing': [['🏯', 'A former capital of China'], ['🧱', 'A huge Ming-era city wall'], ['🌸', 'Plum blossoms on Purple Mountain']],
    'hangzhou': [['🏞️', 'West Lake, a World Heritage site'], ['🍵', 'Longjing (Dragon Well) green tea'], ['🌉', 'The Broken Bridge of the White Snake tale']],
    'fuzhou': [['🌳', 'Called the Banyan City'], ['🏘️', 'Three Lanes and Seven Alleys'], ['♨️', 'Hot springs bubble under the city']],
    'xiamen': [['🎹', 'Gulangyu, the Piano Island'], ['🏝️', 'A city built on an island'], ['🛕', 'Nanputuo Temple by the hills']],
    'quanzhou': [['⛵', 'A great Maritime Silk Road port'], ['🌉', 'Luoyang Bridge, nearly 1,000 years old'], ['🗿', 'A giant stone statue of Laozi']],
    'shenzhen': [['🏙️', 'Grew from towns to a megacity in 40 years'], ['📱', 'A world hub for electronics'], ['🗼', 'Ping An Finance Centre, 599 m']],
    'hong kong': [['🌃', 'Victoria Harbour\'s glittering skyline'], ['⛴️', 'The Star Ferry has sailed since 1888'], ['🥮', 'Mooncakes at Mid-Autumn Festival']],
    'haikou': [['🌴', 'Capital of tropical Hainan Island'], ['🥥', 'Famous for fresh coconuts'], ['🌋', 'Ancient volcano craters nearby']],
    'taipei': [['🗼', 'Taipei 101, once the world\'s tallest'], ['🌃', 'Busy night markets like Shilin'], ['🧋', 'Bubble tea was invented in Taiwan']],
    'naha': [['🏯', 'Shuri Castle of the Ryukyu Kingdom'], ['🦁', 'Shisa lion-dogs guard the rooftops'], ['🪸', 'Coral reefs and turquoise seas']],
    'fukuoka': [['🍜', 'Famous for Hakata ramen'], ['🏮', 'Yatai food stalls by the river'], ['🌸', 'Cherry blossoms at the castle ruins']],
    'seoul': [['🏯', 'Gyeongbokgung, a grand royal palace'], ['👘', 'Visitors stroll in colourful hanbok'], ['🥬', 'Kimchi with every meal']],
    'tokyo': [['🗼', 'Tokyo Skytree, 634 m tall'], ['🚅', 'Bullet trains since 1964'], ['🌸', 'Cherry blossoms in Ueno Park']],
    'koror': [['🪼', 'Jellyfish Lake full of golden jellies'], ['🪨', 'The Rock Islands, a World Heritage site'], ['🦈', 'Palau made the first shark sanctuary']],
    'palikir': [['🏛️', 'Capital of the Federated States of Micronesia'], ['🗿', 'Nan Madol, an ancient city on islets'], ['🌧️', 'Pohnpei is one of the rainiest places']],
    'majuro': [['⭕', 'A ring-shaped coral atoll'], ['🗺️', 'Stick charts once guided navigators'], ['🛶', 'Outrigger canoes on the lagoon']],
    'yaren': [['🏝️', 'Nauru is the third-smallest country'], ['🏛️', 'Nauru has no official capital'], ['🛣️', 'One road rings the whole island']],
    'south tarawa': [['🌐', 'Kiribati spans all four hemispheres'], ['⭕', 'Built along a narrow coral atoll'], ['🌄', 'Kiribati greets each new day first']],
    'vladivostok': [['🌉', 'The Golden Horn Bridge opened in 2012'], ['🚂', 'The end of the Trans-Siberian railway'], ['⚓', 'Home of Russia\'s Pacific fleet']],
    'khabarovsk': [['🌊', 'Stands where the Amur and Ussuri rivers meet'], ['🐅', 'Amur tigers live in the nearby forests'], ['❄️', 'The Amur freezes solid in winter']],
    'irkutsk': [['🧊', 'Lake Baikal is the deepest lake on Earth'], ['🏠', 'Famous for carved wooden houses'], ['🐟', 'Baikal omul fish are a local treat']],
    'novosibirsk': [['🚂', 'Grew up around the Trans-Siberian railway'], ['🎭', 'Its opera house is among the largest in Russia'], ['🏙️', 'The biggest city in Siberia']],
    'choibalsan': [['🌾', 'On the wide eastern steppe of Mongolia'], ['🐎', 'Horses outnumber people in Mongolia'], ['🦌', 'Gazelles roam the grasslands']],
    'ulaanbaatar': [['❄️', 'The coldest capital city in the world'], ['⛺', 'Many families still live in gers'], ['🏔️', 'Surrounded by four sacred mountains']],
    'darkhan': [['🏭', 'Mongolia\'s second-largest city'], ['🌾', 'Grain fields stretch across the valley'], ['🚂', 'Sits on the railway to Russia']],
    'erdenet': [['⛏️', 'Home to one of the world\'s biggest copper mines'], ['🏔️', 'Built in the hills of northern Mongolia'], ['🧱', 'Founded as a mining town in 1974']],
    'karakol': [['🌊', 'Sits near the shore of Issyk-Kul lake'], ['🥾', 'A base for hiking in the Tian Shan'], ['⛪', 'A wooden Russian Orthodox church']],
    'bishkek': [['🏔️', 'Snowy Ala-Too peaks rise behind the city'], ['🌳', 'Wide, leafy avenues and parks'], ['🍎', 'Fresh apples and apricots at the bazaar']],
    'osh': [['🏪', 'A bazaar that has traded for 3,000 years'], ['⛰️', 'Sulayman-Too is a sacred World Heritage mountain'], ['🍉', 'Famous for melons and sweet bread']],
    'muscat': [['⛵', 'Traditional dhows sail from its harbour'], ['🕌', 'The Sultan Qaboos Grand Mosque is a landmark'], ['🧴', 'Frankincense has been traded here for ages']],
    'nizwa': [['🏰', 'A great round fort towers over the town'], ['🐐', 'A famous Friday goat market'], ['🌴', 'Date palms grow in the oasis']],
    'salalah': [['🌧️', 'The khareef monsoon turns the hills green'], ['🌿', 'Where frankincense trees grow'], ['🥥', 'Coconut and banana groves by the sea']],
    'dubai': [['🏙️', 'The Burj Khalifa is the world\'s tallest tower'], ['🐪', 'Desert safaris start on the city\'s edge'], ['🌴', 'The palm-shaped Palm Jumeirah is man-made']],
    'abu dhabi': [['🕌', 'Sheikh Zayed Grand Mosque has 82 domes'], ['🏝️', 'Built on an island in the Gulf'], ['🦅', 'Falcons even have their own hospital']],
    'al ain': [['🌴', 'The garden city of the UAE'], ['🏺', 'Oases and tombs thousands of years old'], ['🐘', 'Has a famous zoo and safari']],
    'dammam': [['🦪', 'Pearl diving was a way of life on this coast'], ['🌊', 'A big port on the Arabian Gulf'], ['🛢️', 'Near the heart of the oil fields']],
    'riyadh': [['🏙️', 'The Kingdom Centre has a sky bridge'], ['🌴', 'Date palms line many streets'], ['🏜️', 'Sits in the heart of the Arabian desert']],
    'buraidah': [['🌴', 'Home of one of the world\'s largest date markets'], ['🎪', 'A date festival is held each year'], ['🐪', 'A famous camel market too']],
    'baghdad': [['📚', 'Al-Mutanabbi Street is a famous book market'], ['🌊', 'The Tigris River runs through the city'], ['🕌', 'Golden-domed shrines stand along the river']],
    'erbil': [['🏰', 'The citadel sits on a high ancient hill'], ['📜', 'One of the oldest continuously lived-in cities'], ['🌿', 'A ring of gardens surrounds the citadel']],
    "sana'a": [['🏰', 'Famous for tall decorated tower houses'], ['🏔️', 'One of the highest capital cities in the world'], ['🧱', 'Its old town is a World Heritage site']],
    'aden': [['⚓', 'A natural harbour in an old volcano crater'], ['🌊', 'A port on the Gulf of Aden'], ['🐪', 'Ships and camel caravans met here for centuries']],
    'taiz': [['⛰️', 'Sits on the slopes of Mount Sabir'], ['🌿', 'Green terraces climb the mountain'], ['🕌', 'Known for its old mosques']],
    'ashgabat': [['🏛️', 'Called the white marble city'], ['🐎', 'Home of the famous Akhal-Teke horses'], ['🏜️', 'The Karakum desert is right next door']],
    'merv': [['🏺', 'An ancient Silk Road city'], ['🐪', 'Camel caravans stopped here for centuries'], ['🧱', 'Its mud-brick ruins are a World Heritage site']],
    'darvaza': [['🔥', 'The Door to Hell crater has burned for decades'], ['🏜️', 'Sits in the middle of the Karakum desert'], ['⭐', 'Glows brightly after dark']],
    'dushanbe': [['🌹', 'Famous for its rose gardens'], ['⛰️', 'Ringed by the Hissar mountains'], ['🍵', 'Its teahouses serve tea in painted bowls']],
    'khujand': [['🏯', 'An old city with a hilltop fortress'], ['🌊', 'Sits on the Syr Darya river'], ['🛍️', 'The Panjshanbe market is a busy bazaar']],
    'murghab': [['⛰️', 'One of the highest towns in Central Asia'], ['🐑', 'Yaks and sheep graze on the Pamir plateau'], ['❄️', 'Winters here are very cold']],
    'hanimaadhoo': [['🏝️', 'A northern island in the Maldives'], ['🐢', 'Sea turtles visit the lagoon'], ['✈️', 'Has its own little airport']],
    'malé': [['🏝️', 'The capital is on one tiny crowded island'], ['⛵', 'Small dhoni boats ferry people between islands'], ['🐠', 'Coral reefs surround the atolls']],
    'addu atoll': [['🪸', 'The southernmost atoll in the Maldives'], ['🏝️', 'Islands are joined by a long causeway road'], ['🐚', 'Famous for shells and coral']],
    'doha': [['🦪', 'The city grew from a pearl-diving harbour'], ['⛵', 'Wooden dhow boats still sail the bay'], ['🏙️', 'A skyline of curved towers faces the sea']],
    'al zubarah': [['🏰', 'A sandy-stone fort guards an old pearl town'], ['🦪', 'Pearl merchants once traded here'], ['🏜️', 'It sits beside quiet northern dunes']],
    'lusail': [['🏙️', 'A new city of shining towers by the sea'], ['🌊', 'Canals wind between the islands'], ['⛲', 'Fountains light up at night']],
    'kuwait city': [['🗼', 'Tall slender blue towers stand on the bay'], ['⛵', 'Wooden boats rest in the old harbour'], ['🌅', 'Sunsets glow over the water']],
    'failaka': [['🏝️', 'A small island a short ferry ride from the coast'], ['🏺', 'Ancient pottery has been found here'], ['🌴', 'Quiet beaches and palm trees']],
    'salmiya': [['🏖️', 'A lively seaside town on the bay'], ['🍧', 'Famous for cold treats on warm evenings'], ['⛵', 'Boats bob beside the promenade']],
    'manama': [['🛍️', 'A busy old souk sells spices and sweets'], ['🌴', 'Date palms line the waterfront'], ['🦪', 'Pearls made the island famous']],
    'muharraq': [['🦪', 'A trail of old merchant houses follows the pearl trade'], ['🏠', 'Doors are carved and painted'], ['🐚', 'Oyster shells wash up on the shore']],
    'riffa': [['🏰', 'A hilltop fort looks over the town'], ['🌳', 'A lone ancient tree stands in the desert nearby'], ['🐎', 'Horses race on the sandy track']],
    'amman': [['🏛️', 'An old Roman theatre sits in the city centre'], ['⛰️', 'The city is built over many hills'], ['🍯', 'Honey sweets are a local favourite']],
    'petra': [['🌹', 'Carved from rose-red rock'], ['🏛️', 'A grand temple front is cut into the cliff'], ['🐪', 'Camels wait in the narrow canyon']],
    'wadi rum': [['🏜️', 'Red sand valleys and tall sandstone cliffs'], ['⭐', 'The night sky is full of stars'], ['🐪', 'Camel trails cross the valley']],
    'bandar seri begawan': [['🕌', 'A golden-domed mosque shines beside a lagoon'], ['⛵', 'Water taxis zip across the river'], ['🌿', 'Green rainforest hills lie behind the city']],
    'kampong ayer': [['🏘️', 'A village of houses built on stilts over the river'], ['⛵', 'Boats are the main way to get around'], ['🐟', 'Fish markets open early']],
    'jerudong': [['✨', 'Golden domes catch the evening light'], ['🌴', 'Palm-lined roads run to the sea'], ['🏖️', 'A quiet beach lies nearby']],
    'baku': [['🔥', 'Three flame-shaped towers glow over the bay'], ['🧱', 'Its old walled city is a World Heritage site']],
    'sheki': [['🏰', 'A small palace is covered in coloured glass windows'], ['🍯', 'Famous for layered honey and nut sweets']],
    'gabala': [['⛰️', 'Green mountain forests rise behind the town'], ['💧', 'Waterfalls tumble through the nearby valleys']],
    'ganja': [['🌳', 'Shady parks line the old city streets'], ['🍎', 'Pomegranates grow in the warm valleys']],
    'lankaran': [['🍵', 'Tea is grown on the warm southern hills'], ['🌿', 'Lush green forests meet the Caspian Sea']],
    'tbilisi': [['🏠', 'Old houses have carved wooden balconies'], ['♨️', 'Warm sulphur baths sit in the old town']],
    'batumi': [['🌊', 'A pebbly beach runs along the Black Sea'], ['🌴', 'Subtropical gardens grow right by the coast']],
    'kutaisi': [['🕳️', 'Huge caves with shining rock shapes lie nearby'], ['⛪', 'A great medieval cathedral stands on a hill']],
    'mtskheta': [['⛪', 'A little stone church sits on a hilltop above two rivers'], ['📜', 'One of the oldest towns in the country']],
    'kazbegi': [['🏔️', 'A snowy peak towers over the village'], ['⛪', 'A tiny church stands high on a green ridge']],
    'yerevan': [['🍑', 'Apricots are the national fruit'], ['🏔️', 'Snowy Mount Ararat can be seen from the city']],
    'gyumri': [['🏠', 'Dark stone buildings line the old streets'], ['🎭', 'Known for its humour and music']],
    'dilijan': [['🌲', 'Thick green forests surround the town'], ['🏘️', 'Old wooden houses sit on a quiet lane']],
    'sevan': [['🏞️', 'One of the largest high-mountain lakes anywhere'], ['⛪', 'An old monastery stands on the shore']],
    'goris': [['⛰️', 'Tall rock pillars rise above the valley'], ['🕳️', 'Old cave homes are carved into the cliffs']],
    'tatev': [['🚠', 'A long cable car swings over a deep gorge'], ['⛪', 'A monastery sits on the edge of the cliff']],
    'izmir': [['🍈', 'Figs and grapes grow in the sunny hills'], ['⛵', 'A wide blue bay curves around the city']],
    'antalya': [['🍊', 'Orange trees line many streets'], ['🏖️', 'Warm beaches sit below mountains']],
    'pamukkale': [['⬜', 'White terraces hold warm blue pools'], ['🏛️', 'Ancient ruins sit on the hill above']],
    'goreme': [['🎈', 'Hot air balloons float over the valleys at sunrise'], ['🪨', 'Tall rock cones are carved into homes']],
    'ankara': [['🏛️', 'The capital city sits high on a dry plateau'], ['🐐', 'Soft angora wool comes from nearby goats']],
    'istanbul': [['🕌', 'Domes and slender towers crowd the skyline'], ['🌉', 'The city sits on two continents']],
    'larnaca': [['🍋', 'Lemon and orange groves grow nearby'], ['🦩', 'Pink flamingos visit a big salt lake']],
    'limassol': [['🍇', 'Vineyards cover the hills behind the city'], ['⛵', 'A busy marina sits by the old harbour']],
    'paphos': [['🧩', 'Ancient floor mosaics show colourful scenes'], ['🐢', 'Turtles nest on nearby beaches']],
    'troodos': [['🌲', 'Cool pine forests cover the mountains'], ['⛪', 'Little painted churches hide in the hills']],
    'nicosia': [['🧱', 'Old stone walls form a star shape around the centre'], ['🍯', 'Honey and almond sweets are a local treat']],
    'beirut': [['🌊', 'A long seaside walkway runs along the water'], ['🌅', 'Sunsets glow over the Mediterranean']],
    'byblos': [['⚓', 'One of the oldest ports in the world'], ['🏰', 'A little stone castle watches the harbour']],
    'baalbek': [['🏛️', 'Giant Roman temple columns still stand'], ['⛰️', 'It sits in a wide valley between two mountain ranges']],
    'tyre': [['🐚', 'Ancient traders made purple dye from sea snails'], ['🏖️', 'A long sandy beach lies beside the ruins']],
    'bsharri': [['🌲', 'Old cedar trees grow on the snowy slopes'], ['❄️', 'A winter ski area sits high above the valley']],
    'alexandria': [['🗼', 'An enormous ancient lighthouse once stood here'], ['🌊', 'A long curved bay runs along the city']],
    'cairo': [['🛍️', 'A big old bazaar sells spices and lanterns'], ['🌊', 'The Nile flows through the middle of the city']],
    'giza': [['🔺', 'Three great pyramids stand at the edge of the desert'], ['🦁', 'A huge stone sphinx guards the site']],
    'luxor': [['🏛️', 'Giant temple columns line the river bank'], ['🎈', 'Hot air balloons float over the valley at dawn']],
    'aswan': [['⛵', 'White sailboats glide along the river'], ['🌴', 'Palm islands sit in the sparkling water']],
    'athens': [['🏛️', 'A marble temple stands on a rocky hill'], ['🫒', 'Olive trees and honey are local favourites']],
    'delphi': [['🏛️', 'An ancient temple sits on a mountain slope'], ['🌿', 'Laurel trees grow in the hills nearby']],
    'meteora': [['⛰️', 'Tall rock towers rise from the plain'], ['⛪', 'Old monasteries sit on top of the rocks']],
    'chania': [['🏮', 'A lantern-lit harbour sits in the old town'], ['⛵', 'Small boats bob beside pastel houses']],
    'oia': [['💙', 'Blue-domed churches sit above the sea'], ['🌅', 'Sunsets here are famous for their colours']],
    'naples': [['🍦', 'Creamy gelato is sold on many streets'], ['🌋', 'A sleeping volcano rises behind the bay']],
    'amalfi': [['🍋', 'Giant lemons grow on terraces above the sea'], ['🏘️', 'Colourful houses cling to the cliffs']],
    'florence': [['🏛️', 'A great red dome rises above the roofs'], ['🌳', 'Cypress trees line the hills around the city']],
    'venice': [['🚣', 'Long black gondolas glide along the canals'], ['🌉', 'The city is built on many small islands']],
    'rome': [['🏟️', 'A huge ancient arena stands in the centre'], ['⛲', 'Fountains splash in many squares']],
    'zurich': [['🍫', 'Famous for fine chocolate'], ['⛵', 'A bright blue lake touches the city']],
    'lucerne': [['🌉', 'An old covered wooden bridge crosses the river'], ['🏔️', 'Snowy peaks surround the lake']],
    'interlaken': [['🌼', 'Flower meadows lie between two blue lakes'], ['🪂', 'Paragliders float over the valley']],
    'zermatt': [['🏔️', 'A sharp pointed peak towers over the village'], ['🚠', 'Cable cars climb high into the snow']],
    'geneva': [['⛲', 'A tall fountain shoots water high above the lake'], ['⌚', 'Famous for finely made watches']],
    'mont-saint-michel': [['🏰', 'An abbey sits on top of a tidal island'], ['🌊', 'The tide comes in very fast across the flats']],
    'bordeaux': [['🍇', 'Vineyards stretch across the countryside'], ['🏛️', 'A grand riverside square shows off its fountain']],
    'lyon': [['🍰', 'Pink pralines are baked into local tarts'], ['🏘️', 'Secret covered passages link the old streets']],
    'nice': [['💜', 'Violet sweets and flowers are a local favourite'], ['🏖️', 'A long pebbly beach curves along a blue bay']],
    'paris': [['🗼', 'A lattice iron tower stands by the river'], ['🥐', 'Bakeries sell croissants and macarons']],
    'valencia': [['🍊', 'Orange groves surround the city'], ['🏛️', 'A futuristic arts city gleams in a garden']],
    'barcelona': [['⛪', 'A tall cathedral with many spires is still being built'], ['🏖️', 'A city beach sits right beside the old streets']],
    'granada': [['🏰', 'A red palace with courtyards sits on a hill'], ['🍎', 'The city is named after the pomegranate']],
    'seville': [['🍊', 'Orange trees line the streets'], ['💃', 'Famous for music, dance and tiled courtyards']],
    'madrid': [['🥖', 'Churros and chocolate are a favourite treat'], ['🏛️', 'Grand squares and fountains fill the centre']],
    'porto': [['🌉', 'An iron bridge crosses the river'], ['🏠', 'Blue and white tiles cover many buildings']],
    'sintra': [['🏰', 'A colourful hilltop palace looks like a fairy tale'], ['🌲', 'Misty green forests cover the hills']],
    'lisbon': [['🚋', 'Little yellow trams climb steep streets'], ['🥧', 'Custard tarts are baked here']],
    'lagos': [['🏖️', 'Golden cliffs and quiet coves line the coast'], ['⛵', 'Boat trips visit sea caves']],
    'funchal': [['🌺', 'The island is known for flower festivals'], ['🍌', 'Sweet little bananas grow on the hillsides']],
    'chefchaouen': [['💙', 'Many walls and steps are painted blue'], ['⛰️', 'Green mountains rise behind the town']],
    'fes': [['🧩', 'Tile mosaics decorate old courtyards'], ['🛍️', 'A maze of market lanes sells leather and spices']],
    'essaouira': [['💨', 'A steady sea breeze blows along the wall'], ['⛵', 'Blue fishing boats fill the little harbour']],
    'marrakech': [['🛍️', 'A great square fills with stalls and snacks'], ['🌴', 'Palm gardens surround the red city']],
    'casablanca': [['🕌', 'A huge white mosque stands beside the ocean'], ['🌊', 'Atlantic waves roll in along the corniche']],
    'dili': [['⛪', 'A statue of Cristo Rei watches over the bay'], ['🐠', 'Great coral reefs lie just offshore'], ['☕', 'Timor coffee is grown in the hills']],
    'baucau': [['🏛️', 'An old town of Portuguese-style buildings'], ['🏖️', 'White-sand beaches nearby'], ['⛰️', 'Sits on a high plateau']],
    'jaco island': [['🏝️', 'A small uninhabited island off the east tip'], ['🐢', 'Turtles nest on its beaches'], ['🪸', 'Clear water and coral reefs']],
    'basra': [['🌴', 'Famous for its date-palm groves'], ['⚓', 'Iraq\'s main port, on the Shatt al-Arab'], ['🔀', 'Near where the Tigris and Euphrates meet']]
  };
  var CHIPS = ['#d9f5e6', '#ffe3d6', '#e6e0ff', '#d8f0ff', '#fff1c7'];

  function placeFacts(place, country) {
    var key = String(place || '').trim().toLowerCase();
    if (PLACES[key]) return PLACES[key];
    var c = info(country)[1];
    return c.map(function (bit) { return [bit[0], bit[1].charAt(0).toUpperCase() + bit[1].slice(1)]; });
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  var placeOpen = null;
  function hidePlace() {
    var card = document.getElementById('sr-place-card');
    if (card) card.hidden = true;
    placeOpen = null;
    var map = document.getElementById('map');
    if (map) map.classList.remove('sr-placing');
    var stage = document.getElementById('mapstage');
    if (stage && stage.dataset.placeShift) { stage.dataset.placeShift = ''; stage.dataset.framed = ''; }
  }

  var PLACE_CARD_OFF_564 = true; // 1.9.564
  function showPlace(opts) {
    opts = opts || {};
    // 1.9.564 Shane: the stop info card is unhooked; tapping an open stop goes straight into that level. Card code and fun facts kept.
    if (PLACE_CARD_OFF_564) { if (opts.open && typeof opts.play === 'function') opts.play(); return; }
    var map = document.getElementById('map');
    if (!map) { if (opts.open && opts.play) opts.play(); return; }
    injectStyle();
    var card = document.getElementById('sr-place-card');
    if (!card) {
      card = document.createElement('div');
      card.id = 'sr-place-card';
      card.className = 'sr-place-card';
      card.setAttribute('role', 'dialog');
      card.setAttribute('aria-modal', 'false');
      card.hidden = true;
      map.appendChild(card);
      card.addEventListener('click', function (e) {
        var t = e.target.closest ? e.target.closest('[data-sr-place]') : null;
        if (!t) return;
        if (t.dataset.srPlace === 'close') hidePlace();
        else if (t.dataset.srPlace === 'play' && placeOpen && placeOpen.play) { var go = placeOpen.play; hidePlace(); go(); }
      });
    }
    var facts = placeFacts(opts.factKey || opts.place, opts.country); // 1.9.521 level 1 shows as Whangārei but keeps its own facts
    var title = opts.place === "Sarah's House" ? "Sarah's House" : opts.place;
    card.dataset.n = String(opts.n || '');
    card.setAttribute('aria-label', 'Three unique things about ' + title);
    card.innerHTML = '<button type="button" class="sr-pc-x" data-sr-place="close" aria-label="Close">×</button>' +
      '<h3 class="sr-pc-name">' + esc(title) + '</h3>' +
      (opts.country && opts.country.toLowerCase() !== String(opts.place || '').toLowerCase() ? '<p class="sr-pc-country">' + esc(opts.country) + '</p>' : '') +
      '<hr class="sr-pc-rule">' +
      '<p class="sr-pc-head">Three unique things</p>' +
      '<ul class="sr-pc-list">' + facts.map(function (f, i) {
        return '<li><i aria-hidden="true">' + f[0] + '</i><span>' + esc(f[1]) + '</span></li>';
      }).join('') + '</ul>' +
      (opts.open
        ? '<button type="button" class="sr-pc-play" data-sr-place="play"' + (opts.name ? ' title="' + esc(opts.name) + '"' : '') + '>' + esc(opts.playLabel || ('▶ Play level ' + opts.n)) + '</button>'
        : '<p class="sr-pc-lock">' + esc(opts.lockText || ('🔒 Finish level ' + ((opts.n || 2) - 1) + ' to unlock')) + '</p>');
    placeOpen = opts;
    var cc = document.getElementById('sr-country-card');
    var ctop = cc && !cc.hidden && cc.offsetHeight ? cc.getBoundingClientRect().bottom + 8 : 64;
    card.style.setProperty('--sr-pc-top', Math.round(ctop) + 'px');
    card.hidden = false;
    map.classList.add('sr-placing');
    clearStop(opts.n, card);
    if (window.srPageCard) window.srPageCard(card);
  }

  /* Keep the tapped stop (and the star) visible: slide the map so the stop sits in the open sea
     between the place card and the country buttons. */
  function clearStop(n, card) {
    var stage = document.getElementById('mapstage');
    var pin = document.querySelector('.stops .lv[data-n="' + n + '"] .pin');
    if (!stage || !pin || stage.classList.contains('travel-shot')) return;
    var m = /translate(?:3d)?\(\s*([-\d.]+)px,\s*([-\d.]+)px/.exec(stage.style.transform || '');
    if (!m) return;
    var r = pin.getBoundingClientRect(), c = card.getBoundingClientRect();
    var vw = window.innerWidth, vh = window.innerHeight;
    var zoneTop = c.bottom + 56, zoneBot = vh - 175;
    var x = r.left + r.width / 2, y = r.top + r.height / 2;
    var want = zoneBot > zoneTop ? (zoneTop + zoneBot) / 2 : zoneTop;
    var dy = (y >= zoneTop && y <= zoneBot) ? 0 : want - y;
    var dx = x < 40 ? 40 - x : (x > vw - 40 ? vw - 40 - x : 0);
    if (!dx && !dy) return;
    stage.style.transition = 'transform .35s ease';
    stage.style.transform = stage.style.transform.replace(m[0], m[0].replace(m[1] + 'px', (+m[1] + dx).toFixed(1) + 'px').replace(m[2] + 'px', (+m[2] + dy).toFixed(1) + 'px'));
    stage.dataset.placeShift = '1';
  }

  function stageScale(stage) {
    var m = /scale\(([\d.]+)\)/.exec(stage.style.transform || '');
    var k = m ? parseFloat(m[1]) : 1;
    return k > 0 ? k : 1;
  }

  /* Keep the player and country badges a fixed size on screen when a small
     country is zoomed in, and slide the player beside the stop so the land
     and the star pin stay visible. */
  /* In the world view the country badges sit on their countries; where several share a few pixels
     (South and Southeast Asia) they are eased apart so each stays tappable. */
  function spreadWorldBadges(stage) {
    if (!stage.classList.contains('sr-world-view')) { stage.dataset.spread = ''; return; }
    var key = stage.dataset.framed + ':' + stageScale(stage).toFixed(3);
    if (stage.dataset.spread === key) return;
    stage.dataset.spread = key;
    var sw = stage.clientWidth, sh = stage.clientHeight, k = stageScale(stage);
    var medals = Array.prototype.slice.call(document.querySelectorAll('.stops .lv .sr-medal'));
    var pts = medals.map(function (m) {
      var pin = m.parentNode;
      var x = parseFloat(pin.dataset.ox || pin.style.left) / 100 * sw * k, y = parseFloat(pin.dataset.oy || pin.style.top) / 100 * sh * k;
      return { m: m, x0: x, y0: y, dx: 0, dy: 0 };
    });
    var min = 44;
    for (var it = 0; it < 140; it++) {
      for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) {
        var a = pts[i], b = pts[j];
        var dx = (b.x0 + b.dx) - (a.x0 + a.dx), dy = (b.y0 + b.dy) - (a.y0 + a.dy), d = Math.sqrt(dx * dx + dy * dy);
        if (d >= min) continue;
        if (d < 0.01) { dx = 1; dy = 0.3 * (i % 3 - 1); d = Math.sqrt(dx * dx + dy * dy); }
        var push = (min - d) / 2 * 0.6;
        a.dx -= dx / d * push; a.dy -= dy / d * push; b.dx += dx / d * push; b.dy += dy / d * push;
      }
      pts.forEach(function (p) { p.dx *= 0.997; p.dy *= 0.997; });
    }
    pts.forEach(function (p) { p.m.style.setProperty('--dx', p.dx.toFixed(1) + 'px'); p.m.style.setProperty('--dy', p.dy.toFixed(1) + 'px'); });
  }

  function fitMarkers() {
    var stage = document.getElementById('mapstage');
    if (!stage) return;
    var k = stage.classList.contains('travel-shot') ? 1 : stageScale(stage);
    var ks = k.toFixed(3);
    if (stage.style.getPropertyValue('--sr-k') !== ks) stage.style.setProperty('--sr-k', ks);
    document.querySelectorAll('#racers .racer').forEach(function (el) {
      if (!el.dataset.srBase) el.dataset.srBase = el.style.transform || '';
      var nums = (el.dataset.srBase.match(/[+-] ?-?[\d.]+px/g) || []).map(function (t) { return parseFloat(t.replace(/^\+ ?/, '').replace(/^- ?/, '-')); });
      var x = nums[0] || 0, y = nums[1] || 0, dxs = 0, dys = 0;
      if (el.classList.contains('me')) {
        var pin = document.querySelector('.stops .lv[data-n="' + el.dataset.stop + '"]');
        var side = pin && pin.classList.contains('lab-left') ? 1 : -1;
        var small = k >= 1.6; /* zoomed in on a small country: sit out in the sea */
        x += side * (small ? 44 : 14); y -= small ? 12 : 6;
        if (pin) { dxs = parseFloat(pin.dataset.dx) || 0; dys = parseFloat(pin.dataset.dy) || 0; }
      }
      var want = 'translate(-50%, -50%) translate(' + (x / k + dxs).toFixed(1) + 'px, ' + (y / k + dys).toFixed(1) + 'px) scale(' + (1 / k).toFixed(3) + ')';
      if (el.style.transform !== want) el.style.transform = want;
    });
    spreadWorldBadges(stage);
    var here = document.querySelector('.stops .lv.here');
    document.querySelectorAll('.stops .lv .sr-star').forEach(function (s) { if (s.parentNode !== here) s.remove(); });
    if (here && !here.querySelector('.sr-star')) {
      var star = document.createElement('span');
      star.className = 'sr-star';
      star.setAttribute('aria-hidden', 'true');
      star.innerHTML = '<svg viewBox="0 0 40 52" width="34" height="44"><defs><radialGradient id="srStarRed" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#ff7a86"/><stop offset=".55" stop-color="#f0283f"/><stop offset="1" stop-color="#b8102a"/></radialGradient></defs>' +
        '<path d="M20 50 C20 50 4 31 4 19 A16 16 0 1 1 36 19 C36 31 20 50 20 50 Z" fill="url(#srStarRed)" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M20 9.5 L22.9 15.6 L29.5 16.4 L24.6 20.9 L25.9 27.4 L20 24.2 L14.1 27.4 L15.4 20.9 L10.5 16.4 L17.1 15.6 Z" fill="#ffd54a" stroke="#f0a400" stroke-width="1" stroke-linejoin="round"/>' +
        '<ellipse cx="14" cy="12" rx="4" ry="2.4" fill="#fff" opacity=".45" transform="rotate(-30 14 12)"/></svg>';
      here.appendChild(star);
    }
    var lab = here && here.querySelector('.sr-star-label');
    if (here && !lab) {
      lab = document.createElement('b');
      lab.className = 'sr-star-label';
      here.querySelector('.sr-star').appendChild(lab);
    }
    if (lab) {
      var lt = "You're here · Level " + here.dataset.n;
      if (lab.textContent !== lt) lab.textContent = lt;
    }
  }

  /* 1.9.282 Map art v2, after Shane's two references: raised pastel land with
     cliff sides and a soft shadow, white foam along every coast, a turquoise
     swirl sea, rocky islets, bushes and pebbles, and a thick pink route with
     cream nodes. Painted once per map, no SVG filters, so phones stay smooth. */
  var SVGNS = 'http://www.w3.org/2000/svg';
  var V2_FILL = {
    'sr-land': 'v2-meadow', 'sr-candy-strawberry': 'v2-peach', 'sr-candy-peach': 'v2-peach',
    'sr-candy-lemon': 'v2-mint', 'sr-candy-mint': 'v2-mint', 'sr-candy-blueberry': 'v2-lilac', 'sr-candy-grape': 'v2-lilac'
  };
  var V2_DEFS =
    '<linearGradient id="v2-meadow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4f0c6"/><stop offset=".42" stop-color="#c3e9bd"/><stop offset=".7" stop-color="#f3dcc0"/><stop offset="1" stop-color="#f6c2ab"/></linearGradient>' +
    '<linearGradient id="v2-mint" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2f8ea"/><stop offset="1" stop-color="#b9e8cf"/></linearGradient>' +
    '<linearGradient id="v2-peach" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe7d9"/><stop offset="1" stop-color="#f8c4ad"/></linearGradient>' +
    '<linearGradient id="v2-lilac" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eee4fb"/><stop offset="1" stop-color="#d3c1f0"/></linearGradient>' +
    '<pattern id="v2-swirl" width="260" height="260" patternUnits="userSpaceOnUse">' +
    '<path d="M-10 60 C 40 20 90 100 140 60 S 230 30 270 70" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>' +
    '<path d="M20 180 C 60 150 100 210 150 180 C 190 156 210 196 240 176" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".28"/>' +
    '<path d="M150 118 c 18 -16 46 -10 44 10 c -2 16 -24 18 -28 6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".3"/>' +
    '<path d="M30 240 c 14 -12 36 -8 34 8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".25"/>' +
    '</pattern>' +
    '<g id="v2-bush"><ellipse cx="0" cy="3.2" rx="7.5" ry="2.6" fill="#5b9b78" opacity=".28"/><circle cx="-3.6" cy="0" r="3.6" fill="#78c08a"/><circle cx="3.6" cy="0.4" r="3.4" fill="#6cb682"/><circle cx="0" cy="-2.6" r="4" fill="#8fd09a"/><circle cx="-1.2" cy="-4" r="1.5" fill="#c4ecc0"/></g>' +
    '<g id="v2-pebbles" fill="#fff6e8"><circle cx="0" cy="0" r="1.5"/><circle cx="4" cy="1" r="1.3"/><circle cx="8" cy="0" r="1.5"/><circle cx="2" cy="3.5" r="1.3"/><circle cx="6" cy="4" r="1.5"/><circle cx="10" cy="3" r="1.2"/><circle cx="4" cy="7" r="1.3"/></g>' +
    '<g id="v2-islet"><ellipse cx="0" cy="5" rx="15" ry="6.5" fill="#fff" opacity=".55"/><path d="M-9 2 L-7 -5 L-2 -8 L5 -7 L9 -2 L9 3 Q0 6 -9 2 Z" fill="#e4bfa8"/><path d="M-9 -1 L-7 -6 L-2 -9 L5 -8 L9 -3 L8 0 Q0 2.5 -9 -1 Z" fill="#f6e3d2" stroke="#fff" stroke-width="1"/></g>' +
    '<g id="v2-islet-green"><ellipse cx="0" cy="6" rx="18" ry="7" fill="#fff" opacity=".55"/><path d="M-12 1 Q-12 -6 0 -7 Q12 -6 12 1 L11 5 Q0 8 -11 5 Z" fill="#e8b49e"/><ellipse cx="0" cy="-2" rx="12" ry="6" fill="#bfe6b3" stroke="#fff" stroke-width="1"/><circle cx="-3" cy="-4" r="3.5" fill="#7cc48c"/><circle cx="3" cy="-3.4" r="3" fill="#6cb682"/></g>';

  function v2rng(seed) {
    var a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function el(tag, attrs) {
    var n = document.createElementNS(SVGNS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  function stopPoints(svg) {
    var vb = svg.viewBox.baseVal;
    return Array.prototype.map.call(document.querySelectorAll('.stops .lv'), function (b) {
      return { n: +b.dataset.n, country: b.dataset.country, done: b.classList.contains('done'), here: b.classList.contains('here'),
        x: vb.x + parseFloat(b.style.left) / 100 * vb.width, y: vb.y + parseFloat(b.style.top) / 100 * vb.height };
    });
  }

  function paintMap() {
    var svg = document.querySelector('#mapstage svg.nzsvg');
    if (!svg || svg.__v2) return;
    if (!document.querySelector('.stops .lv')) return;
    svg.__v2 = true;
    var t0 = performance.now();
    svg.classList.add('sr-v2');
    var defs = svg.querySelector('defs');
    var holder = el('g', {});
    holder.innerHTML = V2_DEFS;
    while (holder.firstChild) defs.appendChild(holder.firstChild);
    var sea = svg.querySelector('#sr-sea');
    if (sea) {
      var cols = ['#5ad6ea', '#43c9e2', '#62d7e6'];
      sea.querySelectorAll('stop').forEach(function (s, i) { s.setAttribute('stop-color', cols[Math.min(i, 2)]); });
    }
    var seaRect = svg.querySelector('rect[fill="url(#sr-sea)"]');
    var vb = svg.viewBox.baseVal;
    var swirl = el('rect', { x: vb.x, y: vb.y, width: vb.width, height: vb.height, fill: 'url(#v2-swirl)', 'class': 'sr-v2-swirl', 'pointer-events': 'none' });
    if (seaRect) seaRect.parentNode.insertBefore(swirl, seaRect.nextSibling);
    svg.querySelectorAll('.sr-pacific > rect').forEach(function (r) {
      r.setAttribute('fill', '#8ae8ee'); r.setAttribute('opacity', '.5'); r.setAttribute('stroke', '#fff'); r.setAttribute('stroke-width', '3'); r.removeAttribute('stroke-dasharray');
    });

    var lands = Array.prototype.filter.call(svg.querySelectorAll('path[fill^="url(#sr-"],ellipse[fill^="url(#sr-"],circle[fill^="url(#sr-"]'), function (n) {
      var id = (n.getAttribute('fill').match(/#([\w-]+)/) || [])[1];
      return V2_FILL[id] && !n.closest('.sr-terrain,.sr-landmarks');
    });
    var stops = stopPoints(svg);
    var byParent = new Map();
    lands.forEach(function (n) {
      var id = n.getAttribute('fill').match(/#([\w-]+)/)[1];
      n.setAttribute('fill', 'url(#' + V2_FILL[id] + ')');
      n.removeAttribute('filter');
      if (n.closest('.sr-inset')) return;
      if (!byParent.has(n.parentNode)) byParent.set(n.parentNode, []);
      byParent.get(n.parentNode).push(n);
    });
    var rand = v2rng(20261120);
    var bushes = 0, pebbles = 0;
    var bigLands = [];
    byParent.forEach(function (list, parent) {
      var under = el('g', { 'class': 'sr-v2-under', 'pointer-events': 'none' });
      var shadow = el('g', { opacity: '.17' }), foamOut = el('g', { opacity: '.2' }), foamIn = el('g', { opacity: '.6' }), cliff = el('g', {});
      under.appendChild(shadow); under.appendChild(foamOut); under.appendChild(foamIn); under.appendChild(cliff);
      var tex = el('g', { 'class': 'sr-v2-texture', 'pointer-events': 'none' });
      list.forEach(function (n) {
        var bb; try { bb = n.getBBox(); } catch (e) { return; }
        var size = Math.max(bb.width, bb.height);
        var d = Math.max(0.5, Math.min(12, size * 0.03));
        var foam = Math.max(0.6, Math.min(10, size * 0.03));
        var sw = parseFloat(n.getAttribute('stroke-width') || '3');
        function copy(dy, attrs, into) {
          var g = el('g', { transform: 'translate(0 ' + dy.toFixed(1) + ')' });
          var c = n.cloneNode(false);
          c.removeAttribute('class'); c.removeAttribute('id');
          for (var k in attrs) c.setAttribute(k, attrs[k]);
          g.appendChild(c); into.appendChild(g);
        }
        copy(d + Math.max(0.6, d * 0.7), { fill: '#1d7d9c', stroke: '#1d7d9c', 'stroke-width': sw + d * 0.3 }, shadow);
        copy(d, { fill: 'none', stroke: '#fff', 'stroke-width': sw + foam * 2.6 }, foamOut);
        copy(d, { fill: 'none', stroke: '#fff', 'stroke-width': sw + foam }, foamIn);
        copy(d, { fill: '#d98f7c', stroke: '#d98f7c', 'stroke-width': sw }, cliff);
        if (d >= 1.2) copy(d * 0.6, { fill: '#e8a68f', stroke: '#e8a68f', 'stroke-width': sw }, cliff);
        copy(d * 0.28, { fill: '#f2bda6', stroke: '#f2bda6', 'stroke-width': sw }, cliff);
        var s0 = Math.max(0.12, Math.min(0.8, size * 0.0022)); // bush scale follows the land, so it reads the same zoomed in
        if (n.tagName.toLowerCase() !== 'path' || n.getAttribute('transform') || size < 18) return;
        bigLands.push(n);
        var area = bb.width * bb.height;
        var wantB = Math.min(38, Math.round(area / (1500 * s0 * s0))), wantP = Math.min(22, Math.round(area / (2600 * s0 * s0)));
        var pt = svg.createSVGPoint();
        function inside(x, y, m) {
          pt.x = x; pt.y = y; if (!n.isPointInFill(pt)) return false;
          pt.x = x - m; if (!n.isPointInFill(pt)) return false;
          pt.x = x + m; if (!n.isPointInFill(pt)) return false;
          pt.x = x; pt.y = y + m; return n.isPointInFill(pt);
        }
        function nearStop(x, y, r) {
          for (var i = 0; i < stops.length; i++) { var dx = stops[i].x - x, dy = stops[i].y - y; if (dx * dx + dy * dy < r * r) return true; }
          return false;
        }
        var tries = 0, gotB = 0, gotP = 0;
        while ((gotB < wantB || gotP < wantP) && tries < (wantB + wantP) * 4 && bushes < 320 && pebbles < 200) {
          tries++;
          var x = bb.x + rand() * bb.width, y = bb.y + rand() * bb.height;
          if (nearStop(x, y, Math.max(1.5, 20 * s0)) || !inside(x, y, 12 * s0)) continue;
          var s = (s0 * (0.75 + rand() * 0.6)).toFixed(3);
          if (gotB < wantB && (gotP >= wantP || rand() < 0.62)) {
            var cl = el('g', { transform: 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + s + ')' });
            cl.appendChild(el('use', { href: '#v2-bush' }));
            if (rand() < 0.55) cl.appendChild(el('use', { href: '#v2-bush', x: (6 + rand() * 4).toFixed(1), y: (2 + rand() * 3).toFixed(1) }));
            tex.appendChild(cl); gotB++; bushes++;
          } else {
            tex.appendChild(el('use', { href: '#v2-pebbles', transform: 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + s + ')' }));
            gotP++; pebbles++;
          }
        }
      });
      parent.insertBefore(under, list[0]);
      var last = list[list.length - 1];
      parent.insertBefore(tex, last.nextSibling);
    });

    // Rocky islets out at sea, away from coasts, stops and the inset panels.
    var panels = Array.prototype.map.call(svg.querySelectorAll('.sr-inset > rect'), function (r) { return r.getBBox(); });
    var isle = el('g', { 'class': 'sr-v2-islets', 'pointer-events': 'none' });
    var placed = [], pt2 = svg.createSVGPoint(), tries2 = 0;
    function onLand(x, y) {
      for (var i = 0; i < lands.length; i++) {
        pt2.x = x; pt2.y = y;
        try { if (lands[i].isPointInFill(pt2)) return true; } catch (e) {}
      }
      return false;
    }
    while (placed.length < 34 && tries2 < 800) {
      tries2++;
      var x = vb.x + 20 + rand() * (vb.width - 40), y = vb.y + 20 + rand() * (vb.height - 40);
      var bad = panels.some(function (b) { return x > b.x - 8 && x < b.x + b.width + 8 && y > b.y - 8 && y < b.y + b.height + 8; });
      if (bad) continue;
      if (stops.some(function (s) { return Math.abs(s.x - x) < 22 && Math.abs(s.y - y) < 22; })) continue;
      if (placed.some(function (p) { return Math.abs(p[0] - x) < 60 && Math.abs(p[1] - y) < 60; })) continue;
      if (onLand(x, y) || onLand(x - 14, y) || onLand(x + 14, y) || onLand(x, y - 14) || onLand(x, y + 14)) continue;
      placed.push([x, y]);
      var big = rand() < 0.4;
      isle.appendChild(el('use', { href: big ? '#v2-islet-green' : '#v2-islet', transform: 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + (0.3 + rand() * 0.25).toFixed(2) + ')' }));
    }
    swirl.parentNode.insertBefore(isle, swirl.nextSibling);
    try { paintCartoon(svg, stops, panels); } catch (e) { svg.dataset.cartoonErr = String((e && e.message) || e); }
    svg.dataset.v2 = bushes + '/' + pebbles + '/' + placed.length + '/' + Math.round(performance.now() - t0) + 'ms';
  }

  /* 1.9.367 Cartoon terrain. Mountains with snow caps, smoking volcanoes, lakes, winding rivers, little forests and
     hills sit on the real places, and the sea gets shallow-water rings, wave marks, boats and whales. Everything is
     painted once as plain shapes (no SVG filters), sized so it reads the same at each country's zoom, kept clear of the
     nodes, the road and the name labels, and sits behind the route, the pins and the landmark art. */
  var CT_DEFS =
    '<g id="ct-mtn"><ellipse cx="1" cy="7.4" rx="12" ry="2.4" fill="#2b6f8a" opacity=".13"/><path d="M-11 7 L-1 -10 L3.2 -3.4 L5.6 -7 L11 7 Z" fill="#d6bb9f"/><path d="M-1 -10 L3.2 -3.4 L5.6 -7 L11 7 L1 7 Z" fill="#c1a086"/><path d="M-4.8 -3.4 L-1 -10 L3.2 -3.4 L1.4 -4.8 L-.4 -2.6 L-2.6 -4.6 Z" fill="#fff"/><path d="M3.9 -5.4 L5.6 -7 L7.2 -4.7 L5.7 -5.5 Z" fill="#fff"/><path d="M-11 7 L-1 -10 L3.2 -3.4 L5.6 -7 L11 7 Z" fill="none" stroke="#a07f6b" stroke-width="1.5" stroke-linejoin="round"/></g>' +
    '<g id="ct-alp"><ellipse cx="1" cy="7.4" rx="12" ry="2.4" fill="#2b6f8a" opacity=".13"/><path d="M-10 7 L0 -13 L4 -6.5 L6 -9 L11 7 Z" fill="#bccae3"/><path d="M0 -13 L4 -6.5 L6 -9 L11 7 L2 7 Z" fill="#a4b4d6"/><path d="M-4.6 -4.6 L0 -13 L4 -6.5 L2.6 -7.4 L1 -4.8 L-.8 -6.6 L-2.6 -4.8 Z" fill="#fff"/><path d="M4.8 -7.5 L6 -9 L7.4 -6.6 L6.2 -7.2 Z" fill="#fff"/><path d="M-10 7 L0 -13 L4 -6.5 L6 -9 L11 7 Z" fill="none" stroke="#7587ad" stroke-width="1.5" stroke-linejoin="round"/></g>' +
    '<g id="ct-vol"><ellipse cx="0" cy="7.4" rx="14.5" ry="2.6" fill="#2b6f8a" opacity=".13"/><path d="M-13 7 L-4.2 -6.6 L4.2 -6.6 L13 7 Z" fill="#d49a8a"/><path d="M4.2 -6.6 L13 7 L3 7 Z" fill="#bd806f"/><path d="M-13 7 L-4.2 -6.6 L4.2 -6.6 L13 7 Z" fill="none" stroke="#97675b" stroke-width="1.5" stroke-linejoin="round"/><path d="M-4.2 -6.6 Q0 -4.4 4.2 -6.6 Q0 -9.2 -4.2 -6.6 Z" fill="#94554f"/><path d="M-2.6 -6.1 Q-3.4 -1 -1.8 1.2 Q-.8 -1.6 0 -4.8 Q1 -.2 2.4 -2.4 Q3.2 -4.4 2.8 -6.1 Q0 -4.7 -2.6 -6.1 Z" fill="#ffa862"/></g>' +
    '<g id="ct-hill"><path d="M-12 6 Q-11 -5.6 0 -5.6 Q11 -5.6 12 6 Z" fill="#c3ebad" stroke="#82c18b" stroke-width="1.4" stroke-linejoin="round"/><path d="M-6.5 -1.2 Q-4.6 -3.6 -1.6 -3.8" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".6"/></g>' +
    '<g id="ct-pine"><rect x="-1" y="4.6" width="2" height="3" rx=".7" fill="#9a6b4f"/><path d="M0 -9.5 L5 -1.4 L2.6 -1.4 L6 5.2 L-6 5.2 L-2.6 -1.4 L-5 -1.4 Z" fill="#62bb83" stroke="#3a9266" stroke-width="1.2" stroke-linejoin="round"/><path d="M-0.4 -6 L-2.6 -2.2" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".45"/></g>' +
    '<g id="ct-tree"><rect x="-1.1" y="1" width="2.2" height="5.4" rx=".8" fill="#9a6b4f"/><circle cx="0" cy="-2.6" r="5.2" fill="#7fd391" stroke="#439f6e" stroke-width="1.3"/><circle cx="-1.8" cy="-4.4" r="1.7" fill="#fff" opacity=".4"/></g>' +
    '<g id="ct-boat"><ellipse cx="0" cy="5.6" rx="9" ry="1.8" fill="#fff" opacity=".6"/><path d="M-.6 -9 L-.6 1 L-6.4 1 Z" fill="#fff" stroke="#6bb5cf" stroke-width=".8" stroke-linejoin="round"/><path d="M.9 -6.6 L.9 1 L5 1 Z" fill="#ffd978" stroke="#d9a53b" stroke-width=".8" stroke-linejoin="round"/><path d="M-7 1.6 L7 1.6 L4.6 5 L-4.6 5 Z" fill="#ff7b9c" stroke="#fff" stroke-width="1" stroke-linejoin="round"/></g>' +
    '<g id="ct-whale"><ellipse cx="0" cy="6.4" rx="12" ry="1.8" fill="#fff" opacity=".5"/><path d="M-6.4 -3.6 Q-6.4 -9 -9.4 -10.2 M-6.4 -3.6 Q-6.4 -9 -3.4 -10.2" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><path d="M-12 3 C-12 -4 -2 -6.6 5 -3.6 C8 -2.2 10 -4 12.5 -8.4 C13 -3.4 12.4 .2 9.2 2.4 C4 6.4 -8 6.6 -12 3 Z" fill="#6b9fe0" stroke="#3f6fb0" stroke-width="1.3" stroke-linejoin="round"/><path d="M-10 3.2 C-4 5.4 4 5 8.6 2.4 C3 3.2 -5 2.2 -10 3.2 Z" fill="#e1f0ff"/><circle cx="-7.6" cy="-.4" r=".9" fill="#2f4f86"/></g>' +
    '<g id="ct-wave"><path d="M0 0 q2.4 -2.8 4.8 0 t4.8 0 t4.8 0" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g>';
  /* [kind, width in screen px, [[lat, lon], ...]] */
  var CT_RANGES = [
    ['alp', 30, [[-42.0, 172.7], [-43.1, 171.4], [-43.9, 170.2], [-44.6, 169.2], [-45.3, 168.1], [-45.9, 167.2]]],
    ['alp', 34, [[33.2, 76], [31, 79.3], [29.4, 82], [28.2, 85.4], [27.9, 88.4], [27.8, 91.5], [28.4, 94.5], [28.6, 97]]],
    ['alp', 28, [[36.4, 71.3], [35.8, 74], [35.5, 76.8], [35.4, 78.6]]],
    ['alp', 28, [[42.3, 72], [42.2, 76], [42, 80], [43, 84], [43.6, 88]]],
    ['alp', 28, [[50.4, 86], [49.6, 89], [48.7, 91.6], [47.7, 93.6]]],
    ['alp', 28, [[35.8, 81], [35.8, 87], [35.6, 93], [35.2, 98]]],
    ['mtn', 28, [[66, 64.5], [63, 59.8], [59, 59.2], [55, 58.6], [52, 58.4]]],
    ['mtn', 28, [[57.2, 119], [56.6, 124], [56.2, 129]]],
    ['mtn', 26, [[48, 138.3], [45.5, 136.5], [43.3, 134.6]]],
    ['mtn', 30, [[-37.3, 148.3], [-35.6, 149.2], [-33, 150.4], [-30, 151.5], [-26, 150.6], [-22.4, 148.7], [-18.4, 145.8]]],
    ['mtn', 28, [[37.2, 137.8], [36.1, 137.5], [35.5, 137.4]]],
    ['mtn', 26, [[40, 140.9], [38.4, 140.4], [37.4, 139.9]]],
    ['mtn', 26, [[24.8, 121.5], [23.6, 121], [22.6, 120.8]]],
    ['mtn', 26, [[18.2, 121.1], [16.6, 120.9], [15.2, 121.2]]],
    ['mtn', 26, [[20, 104.1], [17.2, 106.5], [14.4, 108], [12, 108.4]]],
    ['mtn', 28, [[5.4, 96.6], [2.4, 98.7], [-.6, 100.8], [-3.2, 102.4], [-5.4, 104.6]]],
    ['mtn', 26, [[3.2, 114.4], [1.6, 115.4], [0, 114.4]]],
    ['mtn', 28, [[-5.4, 141], [-6, 143], [-6.4, 145.4], [-7.4, 147.2]]],
    ['mtn', 28, [[36.4, 46.4], [34.2, 47.4], [31.8, 50], [29.2, 52.4]]],
    ['mtn', 26, [[37, 49.4], [36.6, 52.4], [36.4, 55.4]]],
    ['mtn', 26, [[25.6, 56.2], [23.6, 57.8]]],
    ['mtn', 28, [[20.2, 73.4], [16.4, 73.9], [12.6, 75.3], [9.4, 77.1]]],
    ['mtn', 28, [[34.2, 104], [34.2, 108], [33.8, 111.2]]],
    ['mtn', 26, [[39.2, 127.6], [37.6, 128.7], [35.6, 128.1]]],
    ['alp', 26, [[28.4, 99.3], [26.4, 99.6], [24, 99.4]]],
    ['mtn', 26, [[22, 93.4], [19.4, 94], [17.2, 94.5]]],
    ['mtn', 26, [[51, 122], [48.4, 120.6], [45.6, 119.2]]],
    ['mtn', 24, [[-32.2, 138.7], [-31, 138.6]]],
    ['mtn', 24, [[-22.6, 117.6], [-22.2, 120]]],
    ['mtn', 26, [[-41.9, 146.1], [-42.7, 146.6]]]
  ];
  /* [lat, lon, island px | 0] */
  var CT_VOLCANOES = [
    [35.36, 138.73, 0], [31.6, 130.66, 0], [32.88, 131.1, 0], [-39.28, 175.57, 0], [-39.3, 174.06, 0],
    [13.26, 123.69, 0], [14.0, 120.99, 0], [15.13, 120.35, 0], [6.99, 125.27, 0],
    [-7.54, 110.44, 0], [-7.94, 112.95, 0], [-8.34, 115.51, 0], [-6.1, 105.42, 0], [-8.41, 116.46, 0], [-1.7, 101.26, 0],
    [-4.27, 152.2, 0], [-5.05, 151.33, 0], [56.06, 160.64, 0], [35.95, 52.11, 0],
    [-13.6, -172.5, 22], [-19.75, -175.07, 20]
  ];
  /* [lat, lon, half-length px, half-width px, rotation] */
  var CT_LAKES = [
    [-38.8, 175.9, 15, 12, 20], [-38.1, 176.3, 7, 6, 0], [-45.1, 168.5, 15, 4.5, 80], [-44.1, 170.15, 8, 5, 20], [-45.3, 167.8, 10, 4.5, 80],
    [-44.5, 169.1, 8, 6, 20], [53.5, 108, 42, 9, 62], [42.45, 77.25, 18, 6.5, 0], [46.5, 74, 28, 9, 20], [51, 100.5, 14, 5, 90],
    [50.3, 92.8, 14, 8, 0], [36.9, 100.2, 22, 12, 0], [12.9, 104.1, 17, 8, -8], [2.65, 98.85, 16, 6, 40], [29, 116.3, 12, 7, 0],
    [29.3, 112.9, 12, 8, 0], [35.3, 136.1, 11, 4.5, 60], [20.6, 96.9, 8, 3.5, 90], [7.9, 124.25, 8, 6, 0], [14.35, 121.25, 9, 6, 20],
    [-28.4, 137.3, 22, 12, 0], [45.6, 79, 10, 6, 0], [31.6, 90.5, 22, 7, 5], [30.8, 81.5, 7, 4, 0]
  ];
  var CT_RIVERS = [
    [[-37.35, 174.75], [-37.7, 175.05], [-37.9, 175.3], [-38.35, 175.55], [-38.75, 175.85]],
    [[-46.4, 169.8], [-45.7, 169.4], [-45.1, 169.2], [-44.5, 169.3]],
    [[-35.3, 139.3], [-34.2, 140.9], [-34.1, 142.2], [-35.3, 143.6], [-35.9, 145.2], [-36.1, 147.2], [-36.2, 148.3]],
    [[-34.1, 141.9], [-32.6, 143.6], [-31.5, 145.8], [-30.2, 147.4], [-29.2, 149]],
    [[9.6, 106.6], [11.3, 105.1], [13.6, 105.9], [15.4, 105.9], [17.8, 104.7], [19.8, 100.2], [21.6, 100.7], [24.2, 99.2], [27.4, 98.9]],
    [[21.8, 89.1], [23.6, 89.4], [24.6, 88], [25.5, 85.4], [25.5, 83], [26.6, 80.6], [28.5, 79], [30.3, 78.5]],
    [[26.2, 91.7], [27.2, 94.2], [28.2, 95.5], [29.2, 92.5], [29.3, 89.6], [29.2, 86]],
    [[24, 67.4], [26.4, 68.4], [28.6, 69.8], [30.6, 71], [33, 71.6], [34.8, 73.6], [35.6, 76.4]],
    [[31.4, 121.9], [31.9, 119.5], [30.6, 114.4], [30.6, 111.3], [29.6, 106.6], [28.7, 104.4], [27.4, 101.8], [29.2, 98.6], [32.6, 96]],
    [[37.8, 119], [37.1, 116.5], [35.2, 113.6], [34.8, 110.4], [38.8, 111], [40.6, 108.4], [38.2, 106.6], [36.2, 103.5], [35.4, 99.8]],
    [[53, 141], [50.4, 137.6], [48.6, 135.2], [49.6, 128], [53.2, 121.8], [52.4, 117]],
    [[71.2, 83.2], [67.4, 86.4], [62, 90], [58, 92.4], [54, 91.4], [51.6, 91.8]],
    [[52, 104.8], [54.8, 102], [57.2, 98.4], [58.8, 97]],
    [[51.4, 106.6], [49.6, 106.3], [47.6, 106.9]],
    [[16, 95], [18.6, 95.2], [21.6, 96.1], [24.6, 97.2], [26.4, 97.6]],
    [[13.4, 100.5], [15.6, 100.1], [18, 99.7], [19.6, 99.5]],
    [[30, 48.4], [32.2, 46], [33.6, 44.4], [36.2, 43.2], [37.6, 41.2]],
    [[43.6, 59.6], [41, 61.6], [38.2, 65], [37, 68.6], [37.4, 72]],
    [[37.6, 126.5], [37.6, 127.5], [37.4, 128.6]],
    [[-3.8, 144.6], [-4.4, 143], [-4.5, 141.4]],
    [[-8.4, 143.7], [-7.6, 142.4], [-6.4, 141.3]],
    [[60.6, 69], [58, 68.8], [56.8, 72.4], [55.2, 75.6], [53.6, 78]],
    [[22.8, 113.6], [23.2, 111.6], [23.6, 109.6], [24.6, 107]]
  ];
  /* [lat, lon, radius in degrees, tree, clumps]; tree is p (pines) or t (round) */
  var CT_FORESTS = [
    [-45.4, 167.4, 1, 'p', 3], [-35.5, 173.9, .7, 't', 2], [-38.4, 176.5, 1.1, 't', 3], [-41.4, 172.4, .8, 'p', 2], [-43.4, 170.4, .8, 'p', 2],
    [36.5, 138.4, 2, 'p', 5], [43.3, 142.8, 1.4, 'p', 3], [34.6, 133, 1.4, 't', 3], [32.6, 131, 1, 't', 2], [39.6, 140.6, 1, 'p', 2],
    [60, 100, 7, 'p', 14], [56, 125, 4, 'p', 8], [62, 70, 5, 'p', 8], [57, 85, 4, 'p', 8], [50, 135, 3, 'p', 6], [66, 125, 4, 'p', 5],
    [1, 114, 3, 't', 8], [-1, 102, 3, 't', 7], [16, 121, 1.2, 't', 3], [8, 125, 1.2, 't', 3], [-6, 145, 3, 't', 8], [18, 99, 3, 't', 6],
    [15, 107, 2, 't', 4], [4, 102, 2, 't', 4], [-7.5, 110.5, 1.6, 't', 3], [-2, 121, 1.5, 't', 3], [37, 128.2, 1.6, 'p', 3],
    [25, 101, 3, 't', 5], [-18, 145.5, 2, 't', 4], [-42, 146.5, 1, 'p', 2], [-37, 147, 1.4, 'p', 2], [-34.5, 116, 1.4, 't', 3],
    [12, 76, 2, 't', 4], [26, 93, 2, 't', 4], [30, 110, 3, 't', 5], [46, 128, 3, 'p', 5], [23, 105.5, 2, 't', 3], [45, 135, 2, 'p', 3]
  ];
  /* [lat, lon, radius in degrees, hills] */
  var CT_HILLS = [
    [47, 103, 5, 6], [48, 68, 5, 5], [-39, 176, 1.4, 4], [-44, 171.4, 1.1, 3], [-34, 148.4, 3, 6], [18, 77, 4, 6], [36, 108, 3, 5],
    [-27, 142, 5, 5], [60, 40, 6, 4], [52, 112, 3, 4], [40, 90, 4, 4], [23, 112, 2, 3], [-8, 112, 1.5, 2], [10, 122, 2, 3], [40, 127, 2, 3]
  ];
  function paintCartoon(svg, stops, panels) {
    var worldXY = window.SugarRush && SugarRush.worldXY;
    if (typeof worldXY !== 'function') return;
    var t0 = performance.now();
    var vb = svg.viewBox.baseVal;
    var defs = svg.querySelector('defs'), holder = el('g', {});
    holder.innerHTML = CT_DEFS;
    while (holder.firstChild) defs.appendChild(holder.firstChild);
    var rand = v2rng(20261128);
    var P = svg.createSVGPoint();
    var idx = [];
    Array.prototype.forEach.call(svg.querySelectorAll('path[fill^="url(#v2-"],ellipse[fill^="url(#v2-"],circle[fill^="url(#v2-"]'), function (n) {
      if (n.closest('.sr-v2-under,.sr-v2-texture,.sr-terrain,.sr-landmarks,.sr-v2-islets')) return;
      var bb; try { bb = n.getBBox(); } catch (e) { return; }
      idx.push({ n: n, x0: bb.x - 1, y0: bb.y - 1, x1: bb.x + bb.width + 1, y1: bb.y + bb.height + 1, size: Math.max(bb.width, bb.height) });
    });
    function hit(x, y) {
      for (var i = 0; i < idx.length; i++) {
        var L = idx[i];
        if (x < L.x0 || x > L.x1 || y < L.y0 || y > L.y1) continue;
        P.x = x; P.y = y;
        try { if (L.n.isPointInFill(P)) return true; } catch (e) {}
      }
      return false;
    }
    function onLand(x, y, m) { return hit(x, y) && (!m || (hit(x - m, y) && hit(x + m, y) && hit(x, y - m) && hit(x, y + m))); }
    function nearLand(x, y, r) {
      if (hit(x, y)) return true;
      for (var a = 0; a < 8; a++) if (hit(x + Math.cos(a * .785) * r, y + Math.sin(a * .785) * r)) return true;
      return false;
    }
    // the zoom each country is framed at (px per map unit), so a feature can be sized in screen pixels
    var frames = {};
    stops.forEach(function (s) {
      var f = frames[s.country] || (frames[s.country] = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 });
      f.x0 = Math.min(f.x0, s.x); f.x1 = Math.max(f.x1, s.x); f.y0 = Math.min(f.y0, s.y); f.y1 = Math.max(f.y1, s.y);
    });
    var frameList = Object.keys(frames).map(function (k) {
      var f = frames[k];
      f.z = Math.max(.5, Math.min(3, 390 / Math.max(f.x1 - f.x0 + 60, 130), 440 / Math.max(f.y1 - f.y0 + 60, 130)) * .86);
      f.cx = (f.x0 + f.x1) / 2; f.cy = (f.y0 + f.y1) / 2;
      f.hw = 195 / f.z + 12; f.hh = 390 / f.z; // what a phone shows around the country when it is framed
      return f;
    });
    function zoomAt(x, y) {
      var z = 0;
      frameList.forEach(function (f) { if (Math.abs(x - f.cx) < f.hw && Math.abs(y - f.cy) < f.hh) z = Math.max(z, f.z); });
      return z || 2;
    }
    var ordered = stops.slice().sort(function (a, b) { return a.n - b.n; });
    var legs = [];
    for (var q = 0; q + 1 < ordered.length; q++) if (ordered[q].country === ordered[q + 1].country) legs.push([ordered[q], ordered[q + 1]]);
    function blocked(x, y, z, soft) {
      for (var i = 0; i < panels.length; i++) { var b = panels[i]; if (x > b.x - 8 && x < b.x + b.width + 8 && y > b.y - 8 && y < b.y + b.height + 8) return true; }
      for (var j = 0; j < stops.length; j++) {
        var s = stops[j], dx = Math.abs(s.x - x), dy = y - s.y;
        if (dx < (soft === 1 ? 22 : 42) / z && dy > (soft === 1 ? -16 : -26) / z && dy < (soft === 1 ? 22 : 46) / z) return true; // the pin and its name label
      }
      if (!soft) for (var k = 0; k < legs.length; k++) if (segDist(x, y, legs[k][0].x, legs[k][0].y, legs[k][1].x, legs[k][1].y) < 17 / z) return true;
      return false;
    }
    var taken = [];
    function free(x, y, r) {
      for (var i = 0; i < taken.length; i++) { var t = taken[i], dx = t[0] - x, dy = t[1] - y, rr = t[2] + r; if (dx * dx + dy * dy < rr * rr) return false; }
      return true;
    }
    function at(x, y, s, flip) { return 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + (flip ? -s : s).toFixed(3) + ' ' + s.toFixed(3) + ')'; }
    function nudge(x, y, m, reach) {
      if (onLand(x, y, m)) return { x: x, y: y };
      for (var r = 4; r <= reach; r += 4) for (var a = 0; a < 6.28; a += .785) {
        var nx = x + Math.cos(a) * r, ny = y + Math.sin(a) * r;
        if (onLand(nx, ny, m)) return { x: nx, y: ny };
      }
      return null;
    }
    var count = { mtn: 0, vol: 0, lake: 0, river: 0, tree: 0, hill: 0, wave: 0, boat: 0, whale: 0 };
    var land = el('g', { 'class': 'ct-land', 'pointer-events': 'none', opacity: '.92' });
    var flat = el('g', {}), items = [];
    land.appendChild(flat);
    function item(y, node) { items.push({ y: y, node: node }); }

    // lakes
    function blob(rx, ry) {
      var n = 9, p = [], i;
      for (i = 0; i < n; i++) { var a = i / n * 6.2832, r = .84 + rand() * .3; p.push([Math.cos(a) * rx * r, Math.sin(a) * ry * r]); }
      function mid(a, b) { return ((a[0] + b[0]) / 2).toFixed(1) + ' ' + ((a[1] + b[1]) / 2).toFixed(1); }
      var d = 'M' + mid(p[0], p[1]);
      for (i = 1; i <= n; i++) { var c = p[i % n], e = p[(i + 1) % n]; d += ' Q' + c[0].toFixed(1) + ' ' + c[1].toFixed(1) + ' ' + mid(c, e); }
      return d + 'Z';
    }
    CT_LAKES.forEach(function (L) {
      var w = worldXY(L[0], L[1]), z = zoomAt(w.x, w.y), rx = L[2] / z, ry = L[3] / z;
      var c = nudge(w.x, w.y, Math.min(rx, ry) * .55, 14);
      if (!c || blocked(c.x, c.y, z, 1)) return;
      var sw = clamp(2.6 / z, .5, 5), g = el('g', { transform: 'translate(' + c.x.toFixed(1) + ' ' + c.y.toFixed(1) + ') rotate(' + L[4] + ')' });
      g.appendChild(el('path', { d: blob(rx, ry), fill: '#92e6f5', stroke: '#46aed0', 'stroke-width': sw.toFixed(2), 'stroke-linejoin': 'round' }));
      g.appendChild(el('path', { d: 'M' + (-rx * .5).toFixed(1) + ' ' + (-ry * .1).toFixed(1) + ' Q' + (-rx * .3).toFixed(1) + ' ' + (-ry * .5).toFixed(1) + ' ' + (rx * .15).toFixed(1) + ' ' + (-ry * .5).toFixed(1),
        fill: 'none', stroke: '#fff', 'stroke-width': (sw * .6).toFixed(2), 'stroke-linecap': 'round', opacity: '.65' }));
      flat.appendChild(g); count.lake++;
      taken.push([c.x, c.y, Math.max(rx, ry) * .5]);
    });
    // rivers: only the stretches that run over land, gently winding
    CT_RIVERS.forEach(function (R) {
      var pts = R.map(function (p) { return worldXY(p[0], p[1]); });
      var mx = pts[pts.length >> 1], z = zoomAt(mx.x, mx.y), w = clamp(3.2 / z, .8, 4.2), step = Math.max(5, 9 / z);
      var dense = [];
      for (var i = 0; i + 1 < pts.length; i++) {
        var a = pts[i], b = pts[i + 1], len = Math.hypot(b.x - a.x, b.y - a.y), n = Math.max(1, Math.round(len / step));
        for (var k = 0; k < n; k++) {
          var t = k / n, nx = -(b.y - a.y) / (len || 1), ny = (b.x - a.x) / (len || 1), o = Math.sin(dense.length * 1.35) * w * 1.1;
          dense.push({ x: a.x + (b.x - a.x) * t + nx * o, y: a.y + (b.y - a.y) * t + ny * o });
        }
      }
      var run = [];
      function flush() {
        if (run.length >= 3) {
          var d = catmull(run);
          flat.appendChild(el('path', { d: d, fill: 'none', stroke: '#46aed0', 'stroke-width': (w * 1.9).toFixed(2), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
          flat.appendChild(el('path', { d: d, fill: 'none', stroke: '#9bebf8', 'stroke-width': w.toFixed(2), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
          count.river++;
        }
        run = [];
      }
      dense.forEach(function (p) { if (onLand(p.x, p.y, 0)) run.push(p); else flush(); });
      flush();
    });
    // the curated landmark spots for mountains, volcanoes and lakes: draw them in the same cartoon style
    Array.prototype.forEach.call(svg.querySelectorAll('.sr-landmark.sr-mountains,.sr-landmark.sr-volcano,.sr-landmark.sr-lake'), function (g, gi) {
      var im = g.querySelector('image');
      if (!im) return;
      var x = parseFloat(im.getAttribute('x')), y = parseFloat(im.getAttribute('y')), w = parseFloat(im.getAttribute('width')), h = parseFloat(im.getAttribute('height'));
      var cx = x + w / 2, cy = y + h / 2, node;
      g.setAttribute('display', 'none');
      if (g.classList.contains('sr-lake')) {
        var rx = w * .36, ry = h * .34, sw = clamp(w * .045, .5, 2.4);
        node = el('g', { transform: 'translate(' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')' });
        node.appendChild(el('path', { d: blob(rx, ry), fill: '#92e6f5', stroke: '#46aed0', 'stroke-width': sw.toFixed(2), 'stroke-linejoin': 'round' }));
        node.appendChild(el('path', { d: 'M' + (-rx * .5).toFixed(1) + ' ' + (-ry * .1).toFixed(1) + ' Q' + (-rx * .3).toFixed(1) + ' ' + (-ry * .5).toFixed(1) + ' ' + (rx * .15).toFixed(1) + ' ' + (-ry * .5).toFixed(1), fill: 'none', stroke: '#fff', 'stroke-width': (sw * .6).toFixed(2), 'stroke-linecap': 'round', opacity: '.65' }));
        item(cy, node); count.lake++;
      } else if (g.classList.contains('sr-volcano')) {
        var sv = w * .9 / 26, by = y + h * .62;
        node = el('g', { transform: at(cx, by, sv, gi % 2) });
        node.appendChild(el('use', { href: '#ct-vol' }));
        item(by, node);
        var sm = el('g', { transform: 'translate(' + cx.toFixed(1) + ' ' + by.toFixed(1) + ') scale(' + sv.toFixed(3) + ')' });
        var pf = el('g', { 'class': 'ct-puffs', style: 'animation-delay:-' + ((gi * 1.3) % 5).toFixed(1) + 's' });
        [[0, -11, 3.2], [1.8, -16.6, 4], [-.6, -22.6, 4.6]].forEach(function (p) { pf.appendChild(el('circle', { cx: p[0], cy: p[1], r: p[2], fill: '#fff', stroke: '#d3e3ee', 'stroke-width': '.9', opacity: '.95' })); });
        sm.appendChild(pf); item(by + 1, sm); count.vol++;
      } else {
        var pw = w * .36;
        [[-.27, .12, .9, 0], [.27, .12, .95, 1], [0, -.06, 1.2, 0], [-.05, .28, .72, 1]].forEach(function (pk, i) {
          var px = cx + pk[0] * w, py = cy + pk[1] * h;
          node = el('g', { transform: at(px, py, pw * pk[2] / 22, pk[3]) });
          node.appendChild(el('use', { href: i === 3 ? '#ct-mtn' : '#ct-alp' }));
          item(py, node); count.mtn++;
        });
      }
      taken.push([cx, cy, Math.max(w, h) * .42]);
    });
    // mountain ranges
    var MAXM = 150;
    CT_RANGES.forEach(function (R) {
      var pts = R[2].map(function (p) { return worldXY(p[0], p[1]); });
      var mid = pts[pts.length >> 1], z = zoomAt(mid.x, mid.y), W = R[1] / z, s = W / 22, gap = W * .8, carry = 0, row = 0;
      for (var i = 0; i + 1 < pts.length; i++) {
        var a = pts[i], b = pts[i + 1], len = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / (len || 1), uy = (b.y - a.y) / (len || 1);
        for (var d = carry; d < len; d += gap) {
          row++;
          var jit = (rand() - .5) * W * .3, off = (row % 2 ? -1 : 1) * W * .2;
          var x = a.x + ux * d - uy * (jit + off), y = a.y + uy * d + ux * (jit + off), k = .86 + rand() * .3;
          if (count.mtn >= MAXM || !onLand(x, y, W * .22) || blocked(x, y, z, false) || !free(x, y, W * .34 * k)) continue;
          var g = el('g', { transform: at(x, y, s * k, rand() < .4) });
          g.appendChild(el('use', { href: '#' + R[0] }));
          item(y, g); taken.push([x, y, W * .34 * k]); count.mtn++;
        }
        carry = (carry + Math.ceil((len - carry) / gap) * gap) - len;
        if (carry < 0) carry = 0;
      }
    });
    // volcanoes with a soft puff of smoke
    CT_VOLCANOES.forEach(function (V, vi) {
      var w = worldXY(V[0], V[1]), z = zoomAt(w.x, w.y), W = (V[2] || 40) / z, s = W / 26;
      var c = null, rr, aa;
      for (rr = 0; rr <= (V[2] ? 3 : 30) && !c; rr += 5) for (aa = 0; aa < 6.28 && !c; aa += .785) {
        var vx = w.x + Math.cos(aa) * rr, vy = w.y + Math.sin(aa) * rr;
        if (onLand(vx, vy, 0) && !blocked(vx, vy, z, V[2] ? 1 : 2) && (V[2] || free(vx, vy, W * .9))) c = { x: vx, y: vy };
      }
      if (!c) return;
      var g = el('g', { transform: at(c.x, c.y, s, vi % 2) });
      g.appendChild(el('use', { href: '#ct-vol' }));
      item(c.y, g); taken.push([c.x, c.y, V[2] ? 3 : W * .5]); count.vol++;
      var sm = el('g', { transform: 'translate(' + c.x.toFixed(1) + ' ' + c.y.toFixed(1) + ') scale(' + s.toFixed(3) + ')' });
      var puffs = el('g', { 'class': 'ct-puffs', style: 'animation-delay:-' + ((vi * 1.7) % 5).toFixed(1) + 's' });
      [[0, -11, 3.2], [1.8, -16.6, 4], [-.6, -22.6, 4.6]].forEach(function (p) {
        puffs.appendChild(el('circle', { cx: p[0], cy: p[1], r: p[2], fill: '#fff', stroke: '#d3e3ee', 'stroke-width': '.9', opacity: '.95' }));
      });
      sm.appendChild(puffs); item(c.y + 1, sm);
    });
    // hills and little forests for texture
    CT_HILLS.forEach(function (H) {
      var w = worldXY(H[0], H[1]), z = zoomAt(w.x, w.y), W = 34 / z, s = W / 24, R = H[2] * 11, got = 0;
      for (var t = 0; t < H[3] * 8 && got < H[3]; t++) {
        var x = w.x + (rand() * 2 - 1) * R, y = w.y + (rand() * 2 - 1) * R, k = .8 + rand() * .4;
        if (!onLand(x, y, W * .3) || blocked(x, y, z, false) || !free(x, y, W * .5 * k)) continue;
        var g = el('g', { transform: at(x, y, s * k, rand() < .5) });
        g.appendChild(el('use', { href: '#ct-hill' }));
        item(y, g); taken.push([x, y, W * .5 * k]); got++; count.hill++;
      }
    });
    var MAXT = 240;
    CT_FORESTS.forEach(function (F) {
      var w = worldXY(F[0], F[1]), z = zoomAt(w.x, w.y), W = 20 / z, s = W / (F[3] === 'p' ? 12 : 11), R = F[2] * 11;
      for (var c = 0; c < F[4]; c++) {
        var cx = w.x + (rand() * 2 - 1) * R, cy = w.y + (rand() * 2 - 1) * R, n = 3 + Math.floor(rand() * 3);
        for (var t = 0; t < n && count.tree < MAXT; t++) {
          var x = cx + (rand() - .5) * W * 2.6, y = cy + (rand() - .5) * W * 1.7, k = .85 + rand() * .35;
          if (!onLand(x, y, W * .25) || blocked(x, y, z, false) || !free(x, y, W * .42 * k)) continue;
          var g = el('g', { transform: at(x, y, s * k, false) });
          g.appendChild(el('use', { href: F[3] === 'p' ? '#ct-pine' : '#ct-tree' }));
          item(y, g); taken.push([x, y, W * .42 * k]); count.tree++;
        }
      }
    });
    // a light sprinkle of hills, trees and small peaks over the big landmasses, by latitude, so no country is bare
    var MAXG = 300, gen = 0;
    idx.forEach(function (L) {
      if (L.size < 30 || L.n.tagName.toLowerCase() !== 'path' || L.n.closest('.sr-inset')) return;
      var z0 = 2, cell = 100 / z0;
      for (var gy = L.y0; gy < L.y1 && gen < MAXG; gy += cell) for (var gx = L.x0; gx < L.x1 && gen < MAXG; gx += cell) {
        var x = gx + rand() * cell, y = gy + rand() * cell, z = zoomAt(x, y), lat = Math.abs((1691 - y) / 10.97), roll = rand();
        if (rand() < .22 || !L.n.isPointInFill((P.x = x, P.y = y, P)) || !onLand(x, y, 8 / z) || blocked(x, y, z, false)) continue;
        var g, r, k = .8 + rand() * .4;
        if (roll < (lat > 48 ? .55 : lat > 25 ? .3 : .5)) { // trees in little clumps
          var pine = lat > 40 || rand() < .25, W = 20 / z, sT = W / (pine ? 12 : 11), got = 0;
          for (var t = 0; t < 3 + Math.floor(rand() * 2); t++) {
            var tx = x + (rand() - .5) * W * 2.4, ty = y + (rand() - .5) * W * 1.5, kk = .85 + rand() * .35;
            if (!onLand(tx, ty, W * .25) || blocked(tx, ty, z, false) || !free(tx, ty, W * .42 * kk)) continue;
            g = el('g', { transform: at(tx, ty, sT * kk, false) });
            g.appendChild(el('use', { href: pine ? '#ct-pine' : '#ct-tree' }));
            item(ty, g); taken.push([tx, ty, W * .42 * kk]); count.tree++; got++;
          }
          gen += got ? 1 : 0;
        } else if (roll < (lat > 48 ? .8 : lat > 25 ? .62 : .9)) { // rolling hills
          r = 17 / z * k;
          if (!free(x, y, r)) continue;
          g = el('g', { transform: at(x, y, 34 / z / 24 * k, rand() < .5) });
          g.appendChild(el('use', { href: '#ct-hill' }));
          item(y, g); taken.push([x, y, r]); count.hill++; gen++;
        } else { // a lone peak
          var Wm = 26 / z;
          r = Wm * .36 * k;
          if (!free(x, y, r)) continue;
          g = el('g', { transform: at(x, y, Wm / 22 * k, rand() < .4) });
          g.appendChild(el('use', { href: lat > 28 && rand() < .5 ? '#ct-alp' : '#ct-mtn' }));
          item(y, g); taken.push([x, y, r]); count.mtn++; gen++;
        }
      }
    });
    items.sort(function (a, b) { return a.y - b.y; });
    items.forEach(function (it) { land.appendChild(it.node); });
    var anchor = svg.querySelector('.sr-terrain') || svg.querySelector('.sr-landmarks');
    if (anchor) anchor.parentNode.insertBefore(land, anchor);
    else svg.appendChild(land);

    // the sea: shallow-water rings round the bigger coasts, wave marks, boats and whales
    var byParent = new Map();
    idx.forEach(function (L) {
      if (L.size < 14 || L.n.tagName.toLowerCase() !== 'path' || L.n.closest('.sr-inset')) return;
      if (!byParent.has(L.n.parentNode)) byParent.set(L.n.parentNode, []);
      byParent.get(L.n.parentNode).push(L);
    });
    byParent.forEach(function (list, parent) {
      var halo = el('g', { 'class': 'ct-halo', 'pointer-events': 'none' });
      [[2.5, '#7fe4ee', .3], [1.65, '#a6f0f3', .38], [.9, '#d4fbf8', .46]].forEach(function (ring) {
        var g = el('g', { opacity: ring[2] });
        list.forEach(function (L) {
          var sw = parseFloat(L.n.getAttribute('stroke-width') || '3'), h = clamp(L.size * .04, 2.5, 14);
          var c = L.n.cloneNode(false);
          c.removeAttribute('class'); c.removeAttribute('id'); c.removeAttribute('filter');
          c.setAttribute('fill', 'none'); c.setAttribute('stroke', ring[1]); c.setAttribute('stroke-width', (sw + 2 * h * ring[0]).toFixed(1)); c.setAttribute('stroke-linejoin', 'round');
          g.appendChild(c);
        });
        halo.appendChild(g);
      });
      var under = parent.querySelector(':scope > .sr-v2-under');
      parent.insertBefore(halo, under || list[0].n);
    });
    var sea = el('g', { 'class': 'ct-ocean', 'pointer-events': 'none' });
    var seaTaken = [], tries = 0;
    function seaFree(x, y, r) { for (var i = 0; i < seaTaken.length; i++) if (Math.hypot(seaTaken[i][0] - x, seaTaken[i][1] - y) < r + seaTaken[i][2]) return false; return true; }
    while (count.wave < 78 && tries < 1800) {
      tries++;
      var x = vb.x + 12 + rand() * (vb.width - 24), y = vb.y + 12 + rand() * (vb.height - 24), z = zoomAt(x, y), W = 22 / z;
      var coastal = count.wave % 2 === 0;
      if (hit(x, y) || hit(x + W, y) || hit(x + W * .5, y + 6 / z) || blocked(x, y, z, 1) || !seaFree(x, y, W * 1.1)) continue;
      if (coastal ? (!nearLand(x, y, 30 / z) || nearLand(x, y, 11 / z)) : nearLand(x, y, 30 / z)) continue;
      var k = .8 + rand() * .5, wv = el('use', { href: '#ct-wave', transform: 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + (W / 14.4 * k).toFixed(3) + ')', opacity: (coastal ? .78 : .58) });
      if (count.wave % 6 === 0) { var wg = el('g', { 'class': 'ct-wv', style: 'animation-delay:-' + (rand() * 6).toFixed(1) + 's' }); wg.appendChild(wv); sea.appendChild(wg); } else sea.appendChild(wv);
      if (rand() < .6) sea.appendChild(el('use', { href: '#ct-wave', transform: 'translate(' + (x + W * .5).toFixed(1) + ' ' + (y + 5.5 / z).toFixed(1) + ') scale(' + (W / 14.4 * k * .62).toFixed(3) + ')', opacity: '.5' }));
      seaTaken.push([x, y, W * .6]); count.wave++;
    }
    function ship(kind, wantOpen, n) {
      var t = 0, got = 0;
      while (got < n && t < 900) {
        t++;
        var x = vb.x + 30 + rand() * (vb.width - 60), y = vb.y + 30 + rand() * (vb.height - 60), z = zoomAt(x, y), W = (kind === 'ct-whale' ? 44 : 34) / z, s = W / (kind === 'ct-whale' ? 26 : 16);
        if (hit(x, y) || blocked(x, y, z, false) || !seaFree(x, y, 70)) continue;
        if (wantOpen ? nearLand(x, y, 46 / z) : (!nearLand(x, y, 40 / z) || nearLand(x, y, 15 / z))) continue;
        var g = el('g', { transform: at(x, y, s, rand() < .5) }), b = el('g', { 'class': 'ct-bob', style: 'animation-delay:-' + (rand() * 4).toFixed(1) + 's' });
        b.appendChild(el('use', { href: '#' + kind })); g.appendChild(b); sea.appendChild(g);
        seaTaken.push([x, y, 70]); got++; count[kind === 'ct-whale' ? 'whale' : 'boat']++;
      }
    }
    ship('ct-whale', true, 3); ship('ct-boat', true, 3); ship('ct-boat', false, 4);
    var isle = svg.querySelector('.sr-v2-islets');
    if (isle) isle.parentNode.insertBefore(sea, isle.nextSibling);
    else svg.insertBefore(sea, svg.firstChild.nextSibling);
    svg.dataset.cartoon = ['mtn', 'vol', 'lake', 'river', 'tree', 'hill', 'wave', 'boat', 'whale'].map(function (k) { return count[k]; }).join('/') + '/' + Math.round(performance.now() - t0) + 'ms';
  }

  /* The world view links one badge per country, in game order, instead of every stop. */
  function worldRoutePts(svg) {
    var vb = svg.viewBox.baseVal;
    return Array.prototype.map.call(document.querySelectorAll('.stops .lv'), function (b) {
      if (!b.querySelector('.sr-medal')) return null;
      return { n: +b.dataset.n, country: b.dataset.country, done: b.classList.contains('done'), here: b.classList.contains('here'),
        x: vb.x + parseFloat(b.dataset.ox || b.style.left) / 100 * vb.width, y: vb.y + parseFloat(b.dataset.oy || b.style.top) / 100 * vb.height };
    }).filter(Boolean).sort(function (a, b) { return a.n - b.n; });
  }
  /* Thick pink route through the framed country's stops, cream nodes on top. */
  function catmull(p) {
    if (p.length < 2) return '';
    var d = 'M' + p[0].x.toFixed(1) + ' ' + p[0].y.toFixed(1);
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += ' C' + (b.x + (c.x - a.x) / 6).toFixed(1) + ' ' + (b.y + (c.y - a.y) / 6).toFixed(1) + ' ' +
        (c.x - (e.x - b.x) / 6).toFixed(1) + ' ' + (c.y - (e.y - b.y) / 6).toFixed(1) + ' ' + c.x.toFixed(1) + ' ' + c.y.toFixed(1);
    }
    return d;
  }
  function syncRoute(country) {
    var svg = document.querySelector('#mapstage svg.nzsvg');
    var stage = document.getElementById('mapstage');
    if (!svg || !stage || !svg.__v2) return;
    var k = stageScale(stage);
    var unit = (stage.clientWidth || 1) / svg.viewBox.baseVal.width * k; // screen px per map unit
    var winPath = svg.querySelector('#sr-path-win');
    if (winPath && !stage.classList.contains('travel-shot')) winPath.style.strokeWidth = (8 / unit).toFixed(3);
    var swirlPat = svg.querySelector('#v2-swirl');
    if (swirlPat) { var ps = 'scale(' + (1.2 / unit).toFixed(4) + ')'; if (swirlPat.getAttribute('patternTransform') !== ps) swirlPat.setAttribute('patternTransform', ps); }
    var pts = stopPoints(svg).filter(function (s) { return country === WORLD || s.country === country; }).sort(function (a, b) { return a.n - b.n; });
    if (country === WORLD) pts = worldRoutePts(svg);
    var hereI = -1;
    pts.forEach(function (p, i) { if (p.here) hereI = i; else if (p.done && hereI < 0) hereI = Math.max(hereI, -1); });
    var lastDone = -1;
    pts.forEach(function (p, i) { if (p.done || p.here) lastDone = i; });
    var key = country + ':' + pts.length + ':' + lastDone + ':' + unit.toFixed(2) + ':' + (stage.dataset.sr3sig || '');
    var g = svg.querySelector('#sr-v2-route');
    if (g && g.dataset.key === key) return;
    if (!g) {
      g = el('g', { id: 'sr-v2-route', 'pointer-events': 'none' });
      var before = svg.querySelector('#sr-path-win') || svg.querySelector('#sr-travel-plane');
      if (before && before.parentNode) before.parentNode.insertBefore(g, before); else svg.appendChild(g);
    }
    g.dataset.key = key;
    var w = (country === WORLD ? 3.4 : 9) / unit;
    var all = catmull(pts), done = lastDone > 0 ? catmull(pts.slice(0, lastDone + 1)) : '';
    g.innerHTML = all ? (
      '<path d="' + all + '" fill="none" stroke="#c9547f" stroke-opacity=".18" stroke-width="' + (w * 1.5).toFixed(2) + '" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 ' + (2.5 / unit).toFixed(2) + ')"/>' +
      '<path d="' + all + '" fill="none" stroke="#fff" stroke-width="' + (w * 1.3).toFixed(2) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + all + '" fill="none" stroke="#f9bcd2" stroke-width="' + (w * 0.72).toFixed(2) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      (done ? '<path d="' + done + '" fill="none" stroke="#f483ac" stroke-width="' + w.toFixed(2) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path class="sr599-spark" d="' + done + '" fill="none" stroke="#fff6c2" stroke-width="' + Math.max(1.4 / unit, w * 0.18).toFixed(2) + '" stroke-linecap="round" stroke-dasharray="' + (2.4 / unit).toFixed(2) + ' ' + (9 / unit).toFixed(2) + '"/>' : '') +
      '<path d="' + all + '" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="' + (1.6 / unit).toFixed(2) + '" stroke-dasharray="' + (7 / unit).toFixed(1) + ' ' + (8 / unit).toFixed(1) + '" stroke-linecap="round"/>'
    ) : '';
  }

  /* Big puffy clouds in the corners of the screen, like the reference. */
  var CLOUD = '<svg viewBox="0 0 200 110" aria-hidden="true"><ellipse cx="100" cy="98" rx="86" ry="9" fill="#2a8fb0" opacity=".14"/><path d="M30 92 C6 92 4 64 26 60 C22 36 52 26 66 42 C72 16 112 10 122 36 C134 22 164 26 164 50 C188 48 198 72 182 86 C176 94 166 96 156 94 Z" fill="#fff"/><path d="M30 92 C14 90 10 78 18 70 C30 82 60 86 90 84 C120 86 158 82 184 76 C186 88 174 96 156 94 Z" fill="#dbe9f2" opacity=".75"/><ellipse cx="70" cy="48" rx="16" ry="9" fill="#fff" opacity=".9"/></svg>';
  function syncClouds() {
    var map = document.getElementById('map');
    if (!map || document.getElementById('sr-v2-clouds')) return;
    var box = document.createElement('div');
    box.id = 'sr-v2-clouds';
    box.className = 'sr-v2-clouds';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = ['tl', 'tr', 'ml', 'br'].map(function (c) { return '<i class="sr-v2-cloud c-' + c + '">' + CLOUD + '</i>'; }).join('');
    map.appendChild(box);
  }

  function injectStyle() {
    if (document.getElementById('sr-map-extra-style')) return;
    var css = document.createElement('style');
    css.id = 'sr-map-extra-style';
    css.textContent = [
      '.mapview{background:#7ee8f5;overflow:hidden;overscroll-behavior:none}',
      '.nzsvg .sr-atlas,.nzsvg .sr-bob{display:none}',
      '.nzsvg path{stroke-linejoin:round}',
      '.stops .lv .pin{width:18px;height:18px;border:2px solid #fff;background:#fff;box-shadow:0 1px 0 rgba(31, 105, 189,.12);color:#1976e1}',
      '.stops .lv .pin .no{font-size:0}',
      '.stops .lv .pin .mark,.stops .lv .pin .hardmark{display:none}',
      '.stops .lv.done .pin{background:#fff6d8;border-color:#f0c14b}',
      '.stops .lv.here .pin{width:22px;height:22px;background:#fff;border-color:#f0c14b;box-shadow:0 0 0 6px rgba(255,180,0,.35)}',
      '.stops .lv .meta,.stops .st{opacity:0;max-height:0;overflow:hidden;pointer-events:none}',
      '.sr-medal{position:absolute;z-index:3;left:50%;top:50%;transform:translate(-50%,-58%);display:flex;flex-direction:column;align-items:center;pointer-events:none}',
      '.sr-medal i{width:42px;height:42px;border-radius:50%;background:#fff;border:3px solid #fff;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:22px;box-shadow:0 3px 0 rgba(82, 131, 188,.12),0 6px 12px rgba(90,140,170,.18)}',
      '.sr-medal b{margin-top:3px;padding:2px 7px;border-radius:9px;background:rgba(255,255,255,.94);color:#3d4a62;font:800 10px/1.15 ui-rounded,system-ui,sans-serif;white-space:nowrap;box-shadow:0 1px 0 rgba(255,255,255,.8)}',
      '.stops .lv.here .sr-medal i{box-shadow:0 0 0 4px rgba(255,180,0,.4),0 4px 10px rgba(90,140,170,.2)}',
      '.sr-country-card{position:absolute;left:50%;top:58px;transform:translateX(-50%);z-index:9;width:min(92%,340px);padding:10px 14px 12px;border-radius:22px;background:rgba(255,255,255,.97);box-shadow:0 6px 16px rgba(90,140,170,.18);pointer-events:none;text-align:center}',
      '.sr-country-card[hidden]{display:none}',
      'body:not(.onmap) .sr-country-card{display:none}',
      '.sr-country-card .sr-cname{display:block;font:900 22px/1.1 ui-rounded,system-ui,sans-serif;color:#55a2fa;margin:0 0 8px}',
      '.sr-country-card .sr-bits{display:flex;justify-content:space-between;gap:6px}',
      '.sr-country-card .sr-bit{flex:1 1 0;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0}',
      '.sr-country-card .sr-bit i{font-style:normal;font-size:16px;line-height:1}',
      '.sr-country-card .sr-bit span{font:700 10px/1.15 ui-rounded,system-ui,sans-serif;color:#5c6b82;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}',
      '#sr-path-wide{stroke:#89befa;stroke-width:10}',
      '#sr-path-dash{stroke:#fff;stroke-width:2.4;opacity:.9}',
      '#sr-future{stroke:#6fb2ff;stroke-width:7;stroke-dasharray:3 8;opacity:.96}',
      '.sr-zoom{position:absolute;inset:0;z-index:12;display:none;background:linear-gradient(180deg,#8eecf6,#7ee0ee 40%,#b7f3e4);overflow:hidden}',
      '.sr-zoom.on{display:block}',
      '.sr-zoom svg{position:absolute;inset:0;width:100%;height:100%}',
      '.sr-zoom .sr-ride{position:absolute;left:8%;top:68%;animation:srRide 2.6s ease-in-out forwards}',
      '@keyframes srRide{from{transform:translate(0,0)}to{transform:translate(62vw,-34vh)}}',
      '.sr-zoom .sr-fly{position:absolute;left:10%;top:46%;animation:srFly 2.6s ease-in-out forwards}',
      '@keyframes srFly{from{transform:translate(0,10px) rotate(-8deg)}to{transform:translate(70vw,-26vh) rotate(6deg)}}',
      '.sr-zoom-label{position:absolute;left:50%;top:64px;transform:translateX(-50%);padding:8px 14px;border-radius:16px;background:rgba(255,255,255,.96);color:#1976e1;font:900 16px/1.2 ui-rounded,system-ui,sans-serif;box-shadow:0 4px 12px rgba(90,140,170,.18);white-space:nowrap}',
      '.sr-nav{position:absolute;left:50%;bottom:72px;transform:translateX(-50%);z-index:20;display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:24px;background:#fff;border:2px solid #8ac1ff;box-shadow:0 4px 0 #9bc7f9}',
      'body:not(.onmap) .sr-nav{display:none}',
      '.sr-nav button{width:48px;height:48px;border:0;border-radius:50%;background:#4fa1ff;color:#fff;font:900 26px/1 ui-rounded,system-ui,sans-serif;box-shadow:0 3px 0 #1976e1}',
      '.sr-nav button:disabled{opacity:.35}',
      '.sr-nav span{min-width:120px;text-align:center;font:900 14px/1.1 ui-rounded,system-ui,sans-serif;color:#1976e1}',
      /* 1.9.282 player + badges stay a fixed size on screen when zoomed */
      '#racers .racer.me .face{width:30px;height:30px;font-size:16px;border-width:2.5px}',
      '#racers .racer .nm{opacity:.92}',
      '#racers .racer .face.av{color:#fff;font:800 12px/1 ui-rounded,system-ui,sans-serif;overflow:hidden}',
      '#racers .racer .face.av img{width:100%;height:100%;object-fit:cover;display:block}',
      '.stops .lv .sr-medal{transform-origin:0 0;scale:calc(1 / var(--sr-k, 1))}',
      '.stops .lv.here .sr-medal{display:none}',
      /* glowing red star pin on the current stop */
      '.stops .lv.here .pin,.stops .lv.here:not(.locked) .pin{background:transparent;border-color:transparent;box-shadow:none;animation:none}',
      '.sr-star{position:absolute;left:50%;top:50%;z-index:6;width:34px;height:44px;margin-left:-17px;margin-top:-43px;transform-origin:50% 98%;scale:calc(1 / var(--sr-k, 1));pointer-events:none;filter:drop-shadow(0 0 6px rgba(255,70,90,.75)) drop-shadow(0 3px 2px rgba(120,10,30,.25));animation:srStarGlow 2.2s ease-in-out infinite}',
      '.sr-star svg{display:block}',
      '.sr-star::after{content:"";position:absolute;left:50%;bottom:-5px;width:26px;height:10px;margin-left:-13px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,90,110,.55),rgba(255,90,110,0));z-index:-1}',
      '@keyframes srStarGlow{0%,100%{filter:drop-shadow(0 0 5px rgba(255,70,90,.6)) drop-shadow(0 3px 2px rgba(120,10,30,.25))}50%{filter:drop-shadow(0 0 13px rgba(255,90,110,.95)) drop-shadow(0 3px 2px rgba(120,10,30,.25))}}',
      '@media (prefers-reduced-motion:reduce){.sr-star{animation:none}}',
      /* three unique things card */
      '.sr-place-card{position:fixed;left:10px;right:10px;top:var(--sr-pc-top,140px);transform:none;z-index:40;width:auto;max-width:430px;margin:0 auto;max-height:min(calc(100dvh - var(--sr-pc-top,140px) - 24px), calc(100% - var(--sr-pc-top,140px) - 24px));overflow:hidden;display:flex;flex-direction:column;box-sizing:border-box;padding:16px 18px 14px;border-radius:24px;background:#fff;box-shadow:0 10px 28px rgba(60,110,140,.25),0 2px 0 rgba(255,255,255,.9) inset;text-align:left;font-family:ui-rounded,system-ui,sans-serif}',
      '.sr-place-card[hidden]{display:none}',
      'body:not(.onmap) .sr-place-card{display:none}',
      '.sr-pc-x{position:absolute;right:10px;top:8px;width:32px;height:32px;border:0;border-radius:50%;background:#f1f6f8;color:#6b7f90;font:700 20px/1 ui-rounded,system-ui,sans-serif;cursor:pointer}',
      '.sr-pc-name{overflow-wrap:anywhere;margin:0 34px 0 0;color:#159a9c;font:900 21px/1.1 ui-rounded,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase}',
      '.sr-pc-country{margin:3px 0 0;color:#7c8ea0;font:700 12px/1.2 ui-rounded,system-ui,sans-serif}',
      '.sr-pc-rule{border:0;border-top:1.5px solid #e3edf0;margin:10px 0 9px}',
      '.sr-pc-head{margin:0 0 8px;color:#f2706a;font:900 12px/1.2 ui-rounded,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase}',
      '.sr-pc-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}',
      '.sr-pc-list li span{min-width:0;overflow-wrap:anywhere}','.sr-pc-list li{display:flex;align-items:center;gap:10px;color:#3d4a62;font:700 14px/1.25 ui-rounded,system-ui,sans-serif}',
      '.sr-pc-list i{flex:0 0 34px;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:18px;box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 2px 4px rgba(90,140,170,.15)}',
      '.sr-pc-play{display:block;width:100%;margin-top:12px;padding:11px 12px;border:0;border-radius:16px;background:#4fa1ff;color:#fff;font:900 15px/1.2 ui-rounded,system-ui,sans-serif;box-shadow:0 3px 0 #1976e1;cursor:pointer}',
      '.sr-pc-lock{margin:12px 0 0;padding:9px 12px;border-radius:14px;background:#f1f7fd;color:#5283bc;font:800 13px/1.2 ui-rounded,system-ui,sans-serif;text-align:center}',
      '.stops .lv.locked{cursor:pointer}',
      /* 1.9.282 map art v2 */
      '.mapview{background:#4fcfe6}',
      '.nzsvg.sr-v2 .sr-ripples{display:none}',
      '.mapstage:not(.travel-shot) .nzsvg.sr-v2 #sr-future,.mapstage:not(.travel-shot) .nzsvg.sr-v2 #sr-future-border,.mapstage:not(.travel-shot) .nzsvg.sr-v2 #sr-path-wide,.mapstage:not(.travel-shot) .nzsvg.sr-v2 #sr-path-dash{display:none}',
      '.mapstage.travel-shot #sr-v2-route{display:none}',
      '.stops .lv .pin{width:13px;height:13px;border:2.5px solid #fff;background:#fff6e4;box-shadow:0 0 0 1.5px #e9bf98,0 2px 3px rgba(150,80,60,.22);scale:calc(1 / var(--sr-k, 1))}',
      '.stops .lv.done .pin{background:#fff1cf;box-shadow:0 0 0 1.5px #a3c9f4,0 2px 3px rgba(150,80,60,.22)}',
      '.stops .lv.locked .pin{background:#fff8ee;border-color:#fff;box-shadow:0 0 0 1.5px #eed6c4,0 2px 3px rgba(150,80,60,.16)}',
      '.stops .lv .pin::before{content:"";position:absolute;inset:-14px;border-radius:50%}',
      '.sr-medal{transform:translate(-50%,calc(-100% - 16px))}',
      '.sr-medal i{width:54px;height:54px;flex-direction:column;gap:1px;border:0;background:#fff;box-shadow:0 0 0 2px rgba(255,255,255,.9),0 4px 0 rgba(113, 157, 207,.16),0 8px 14px rgba(40,110,140,.22)}',
      '.sr-medal i u{text-decoration:none;font-size:19px;line-height:1}',
      '.sr-medal i b{margin:0;padding:0 3px;background:none;box-shadow:none;color:#2f4a5c;font:800 8px/1.05 ui-rounded,system-ui,sans-serif;white-space:normal;text-align:center;max-width:50px}',
      '.sr-country-card{padding:10px 12px 12px;border-radius:24px;box-shadow:0 6px 0 rgba(255,255,255,.6) inset,0 8px 18px rgba(40,110,140,.22)}',
      '.sr-country-card .sr-cname{font-size:26px;color:#57a1f6}',
      '.sr-country-card .sr-bit{flex-direction:row;justify-content:center;gap:4px}',
      '.sr-country-card .sr-bit+.sr-bit{border-left:1.5px solid #e2e9f0}',
      '.sr-country-card .sr-bit i{font-size:17px}',
      '.sr-country-card .sr-bit span{display:inline-block;font-size:10.5px;color:#3d4a62;white-space:normal;line-height:1.1;text-align:left}','.sr-country-card .sr-bit span::first-letter{text-transform:uppercase}',
      '.sr-v2-clouds{position:absolute;inset:0;z-index:8;pointer-events:none;overflow:hidden}',
      'body:not(.onmap) .sr-v2-clouds{display:none}',
      '.sr-v2-cloud{position:absolute;display:block;width:190px;animation:srV2Cloud 28s ease-in-out infinite alternate}',
      '.sr-v2-cloud svg{display:block;width:100%;height:auto}',
      '.sr-v2-cloud.c-tl{left:-70px;top:150px;width:170px;animation-duration:31s}',
      '.sr-v2-cloud.c-tr{right:-80px;top:240px;width:210px;animation-duration:26s}',
      '.sr-v2-cloud.c-ml{left:-90px;bottom:190px;width:220px;animation-duration:34s}',
      '.sr-v2-cloud.c-br{right:-60px;bottom:150px;width:180px;animation-duration:29s}',
      '@keyframes srV2Cloud{from{transform:translateX(0)}to{transform:translateX(18px)}}',
      '@media (prefers-reduced-motion:reduce){.sr-v2-cloud{animation:none}}',
      /* 1.9.283 world map: every country at true size on one projection, mini badges you can tap */
      '.sr-world-btn{position:absolute;right:12px;bottom:152px;z-index:21;padding:9px 13px;border:2px solid #8ac1ff;border-radius:18px;background:#fff;color:#1976e1;font:900 13px/1 ui-rounded,system-ui,sans-serif;box-shadow:0 3px 0 #9bc7f9;cursor:pointer}',
      'body:not(.onmap) .sr-world-btn{display:none}',
      '.mapstage.sr-world-view .stops .lv .pin{opacity:0}',
      '.mapstage.sr-world-view .sr-medal{transform:translate(calc(-50% + var(--dx, 0px)),calc(-50% + var(--dy, 0px)));pointer-events:auto;cursor:pointer}',
      '.mapstage.sr-world-view .stops .lv.here .sr-medal{display:flex}',
      '.mapstage.sr-world-view .sr-medal i{width:28px;height:28px;box-shadow:0 0 0 2px #fff,0 3px 6px rgba(40,110,140,.28)}',
      '.mapstage.sr-world-view .sr-medal i u{font-size:15px}',
      '.mapstage.sr-world-view .sr-medal i b{display:none}',
      '.mapstage.sr-world-view .stops .lv.here .sr-medal i{box-shadow:0 0 0 2.5px #4fa1ff,0 3px 6px rgba(40,110,140,.28)}',
      '.stops .lv .gotbadge{scale:calc(1 / var(--sr-k, 1))}',
      '.mapstage.sr-world-view .stops .lv .gotbadge{display:none}',
      /* 1.9.284 find my level: numbered stops, a labelled star, a level chip with Play, Find me */
      '.mapstage .stops.path{margin:0}', /* the old grid .path margin pushed every pin ~90px off the route when zoomed */
      '.stops .lv .pin{width:20px;height:20px}',
      '.stops .lv .pin .no{font:900 10px/1 ui-rounded,system-ui,sans-serif;color:#3e80cb;letter-spacing:-.02em}',
      '.stops .lv.locked .pin .no{color:#a8948a}',
      '.stops .lv.here .pin .no{opacity:0}',
      '.stops .lv.here{z-index:30}',
      '.sr-star-label{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);margin-bottom:4px;white-space:nowrap;padding:5px 10px;border-radius:13px;background:#3d98ff;color:#fff;font:900 12px/1 ui-rounded,system-ui,sans-serif;box-shadow:0 2px 0 #136ace,0 4px 10px rgba(10, 43, 120,.25);pointer-events:none}',
      '.stops .lv.here.sr-pulse .sr-star{animation:srFindMe .5s ease-in-out 3}',
      '@keyframes srFindMe{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}',
      '.racer.me .nm{background:#3d98ff;color:#fff}',
      '.sr-level-chip{position:absolute;left:10px;right:10px;top:var(--sr-lc-top,140px);z-index:20;max-width:430px;margin:0 auto;display:flex;align-items:center;gap:8px;box-sizing:border-box;padding:6px 6px 6px 12px;border-radius:22px;background:#fff;box-shadow:0 3px 0 #9bc7f9,0 6px 14px rgba(40,110,140,.2);font-family:ui-rounded,system-ui,sans-serif}',
      /* 1.9.364 map layout v3 */
      '.mapview{cursor:grab}',
      '.mapstage:not(.sr-world-view) .sr-medal{display:none}',
      '.sr-lm{position:absolute;left:50%;top:50%;width:46px;height:60px;margin:-30px 0 0 -23px;z-index:2;pointer-events:none;transform:translate(calc(var(--lx,0px) / var(--sr-k,1)),calc(var(--ly,0px) / var(--sr-k,1))) scale(calc(1 / var(--sr-k,1)));transform-origin:50% 50%;filter:drop-shadow(1.3px 0 0 #fff) drop-shadow(-1.3px 0 0 #fff) drop-shadow(0 1.3px 0 #fff) drop-shadow(0 -1.3px 0 #fff) drop-shadow(0 3px 3px rgba(30,100,130,.3))}',
      '.sr-lm svg{display:block;width:100%;height:100%}',
      '.mapstage.sr-world-view .sr-lm{display:none}',
      '.sr-medal i u{display:flex;align-items:center;justify-content:center;width:100%}',
      '.sr-medal i u svg{width:30px;height:38px;display:block}',
      '.mapstage.sr-world-view .sr-medal i{width:38px;height:38px;box-shadow:0 0 0 2px #fff,0 3px 7px rgba(40,110,140,.3)}',
      '.mapstage.sr-world-view .sr-medal i u svg{width:25px;height:32px;margin-top:2px}',
      '.stops .lv .sr-star-label{display:none}',
      '.stops .lv.here.sr-pulse .sr-star-label{display:block}',
      '.sr-focus{position:absolute;z-index:19;transform:translate(-50%,0);padding:4px 10px;border-radius:12px;background:rgba(255,255,255,.96);color:#3d4a62;font:800 11.5px/1.1 ui-rounded,system-ui,sans-serif;box-shadow:0 2px 6px rgba(40,110,140,.24);pointer-events:none;white-space:nowrap}',
      '.sr-hint{position:absolute;left:50%;top:calc(var(--sr-lc-top,140px) + 58px);transform:translateX(-50%);z-index:19;padding:6px 12px;border-radius:14px;background:rgba(61,74,98,.86);color:#fff;font:800 12px/1.2 ui-rounded,system-ui,sans-serif;white-space:nowrap;pointer-events:none;transition:opacity .5s}',
      '.sr-hint.off{opacity:0}',
      'body:not(.onmap) .sr-hint{display:none}',
      '.mapstage .stops .lv{pointer-events:none}',
      '.mapstage .stops .lv .pin{pointer-events:auto}',
      '.sr-nav span{min-width:0;flex:1 1 auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px}',
      '.sr-nav button{flex:none;width:44px;height:44px}',
      '.sr-focus[hidden],body:not(.onmap) .sr-focus{display:none}',
      '.sr-v2-cloud{opacity:.5}',
      '.nzsvg .sr-terrain{opacity:.5}',
      '.stops .lv .pin{width:22px;height:22px}',
      '.sr-level-chip[hidden],body:not(.onmap) .sr-level-chip,#map.sr-placing .sr-level-chip{display:none}',
      '.sr-lc-where{flex:1 1 auto;min-width:0;display:flex;align-items:baseline;gap:5px;border:0;background:none;padding:4px 0;color:#3d4a62;font:800 14px/1.2 ui-rounded,system-ui,sans-serif;text-align:left;cursor:pointer;white-space:nowrap;overflow:hidden}',
      '.sr-lc-where b{color:#2681ea;font-weight:900;flex:none}',
      '.sr-lc-where span{overflow:hidden;text-overflow:ellipsis}',
      '.sr-lc-play{flex:none;border:0;border-radius:17px;padding:11px 18px;background:#4fa1ff;color:#fff;font:900 16px/1 ui-rounded,system-ui,sans-serif;box-shadow:0 3px 0 #1976e1;cursor:pointer}',
      '.sr-findme-btn{position:absolute;left:12px;bottom:152px;z-index:21;padding:9px 13px;border:2px solid #8ac1ff;border-radius:18px;background:#fff;color:#1976e1;font:900 13px/1 ui-rounded,system-ui,sans-serif;box-shadow:0 3px 0 #9bc7f9;cursor:pointer}',
      'body:not(.onmap) .sr-findme-btn{display:none}',
      '.ct-land,.ct-ocean,.ct-halo{pointer-events:none}',
      '.ct-bob,.ct-puffs,.ct-wv{transform-box:fill-box;transform-origin:50% 100%}',
      '.ct-bob{animation:ctBob 4.8s ease-in-out infinite alternate}',
      '.ct-puffs{animation:ctPuff 5.4s ease-in-out infinite}',
      '.ct-wv{animation:ctWave 6.5s ease-in-out infinite alternate}',
      '@keyframes ctBob{from{transform:translateY(0)}to{transform:translateY(1.4px)}}',
      '@keyframes ctPuff{0%{transform:translateY(1px) scale(.94);opacity:.95}65%{transform:translateY(-2.4px) scale(1.04);opacity:.6}100%{transform:translateY(-3.6px) scale(1.07);opacity:.1}}',
      '@keyframes ctWave{from{transform:translateX(0);opacity:1}to{transform:translateX(2px);opacity:.45}}',
      'body:not(.onmap) .ct-bob,body:not(.onmap) .ct-puffs,body:not(.onmap) .ct-wv{animation:none}',
      /* 1.9.486 shared icing chrome for the country / three-unique-things sheet */
      '.sr-place-card{overflow:visible;background-color:#e8dfc8;background-image:none;border:0 solid transparent;border-image-source:url("img/sugar-rush/ui2-k-frame-53547187.webp");border-image-slice:137 135 133 142 fill;border-image-width:52px 56px 50px 54px;border-image-repeat:stretch;border-radius:0;box-shadow:none;padding:10px 10px 12px}',
      '.sr-pc-x{right:2px;top:2px;width:36px;height:36px;border:0;border-radius:50%;background:transparent url("img/sugar-rush/ui2-k-chip-733c5907.webp") center/100% 100% no-repeat;color:#1f3a7a;font:800 20px/36px ui-rounded,system-ui,sans-serif;box-shadow:none}',
      '.sr-pc-name{margin:0 40px 0 4px;color:#159a9c;text-shadow:0 1px 0 rgba(255,255,255,.7)}',
      '.sr-pc-country{margin:2px 4px 0;color:#7c8ea0}',
      '.sr-pc-rule{border-top-color:rgba(14, 103, 204,.18);margin:8px 4px 8px}',
      '.sr-pc-head{margin:0 4px 8px;color:#f2706a}',
      '.sr-pc-list{gap:10px;margin:0 2px;overflow:auto}',
      '.sr-pc-list i{flex:0 0 40px;width:40px;height:40px;border-radius:50%;background:transparent url("img/sugar-rush/ui2-k-chip-733c5907.webp") center/100% 100% no-repeat;box-shadow:none;font-size:20px}',
      '.sr-pc-play{margin-top:14px;padding:14px 16px;border:0;border-radius:999px;background-color:transparent;background-image:url("img/sugar-rush/ui2-k-pill-orange-4f3e5db2.webp");background-size:100% 100%;background-repeat:no-repeat;color:#fff;text-shadow:0 1px 0 rgba(18, 40, 90,.35);box-shadow:none;font:900 16px/1.2 ui-rounded,system-ui,sans-serif}',
      '.sr-pc-play:active{background-image:url("img/sugar-rush/ui2-k-pill-pressed-c977b280.webp")}',
      '.sr-pc-lock{margin:12px 4px 0;background:rgba(255,255,255,.55);border:0}'
    ,
      '@media (prefers-reduced-motion:reduce){.ct-bob,.ct-puffs,.ct-wv{animation:none}}',
      /* 1.9.599 Current stop floats a little. Completed route keeps a few still highlights, and they travel only when motion is allowed. */
      '@keyframes sr599float{0%,100%{translate:0 0}50%{translate:0 calc(-4px * var(--sr-k, 1))}}',
      '@keyframes sr599spark{to{stroke-dashoffset:-72}}',
      '@media (prefers-reduced-motion:no-preference){',
      '.stops .lv.here:not([disabled]):not(.locked) .pin{animation:herepulse 1.8s ease-in-out infinite,sr599float 2.4s ease-in-out infinite}',
      '.stops .lv.here .sr-star{animation:srStarGlow 2.2s ease-in-out infinite,sr599float 2.6s ease-in-out infinite}',
      '.mapstage.sr-world-view .stops .lv.here .sr-medal{animation:sr599float 2.6s ease-in-out infinite}',
      '#sr-v2-route .sr599-spark{animation:sr599spark 1.7s linear infinite}',
      '}'
    ].join('');
    document.head.appendChild(css);
  }

  function decorate() {
    var seen = {};
    var pins = document.querySelectorAll('.stops .lv[data-country]');
    pins.forEach(function (pin) {
      var country = pin.dataset.country || '';
      var key = country.toLowerCase();
      var prefer = pin.classList.contains('country-stop');
      if (seen[key] && !prefer) return;
      if (seen[key] && prefer) {
        var old = document.querySelector('.sr-medal[data-country="' + country.replace(/"/g, '') + '"]');
        if (old && old.parentNode !== pin) old.remove();
      }
      seen[key] = true;
      if (pin.querySelector('.sr-medal')) return;
      var pair = info(country);
      var medal = document.createElement('span');
      medal.className = 'sr-medal';
      medal.dataset.country = country;
      medal.innerHTML = '<i aria-hidden="true"><u>' + pair[0] + '</u><b>' + (SHORT[key] || country) + '</b></i>';
      pin.appendChild(medal);
      var mu = medal.querySelector('u'), mlm = LM_COUNTRY[country];
      if (mu && mlm) mu.innerHTML = lmSvg(mlm);
    });
  }

  /* 1.9.364 Landmarks: our own flat, soft-outlined drawings (no photos, nothing copied). One per country (shown on the world
     map as its badge) and a few key cities (shown beside their nodes when you open a country). 56 x 72 box, ground at y 66. */
  var LMO = '#9c6f5a';
  var LM_S = '#f7ecdd', LM_S2 = '#e8d3b8', LM_S3 = '#cfb394', LM_RED = '#f0546e', LM_TEAL = '#34b6b8', LM_BLUE = '#58a6ea', LM_GOLD = '#f7c64a', LM_GRN = '#62c585', LM_BRN = '#b8825a', LM_GRY = '#9fb0c4';
  function lmS(f) { return ' fill="' + f + '" stroke="' + LMO + '" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round"'; }
  function lmR(x, y, w, h, f, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '"' + lmS(f) + '/>'; }
  function lmP(d, f) { return '<path d="' + d + '"' + lmS(f) + '/>'; }
  function lmC(x, y, r, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"' + lmS(f) + '/>'; }
  function lmE(x, y, a, b, f) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '"' + lmS(f) + '/>'; }
  function lmL(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 1) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function lmDome(cx, by, r, f) { return lmP('M' + (cx - r) + ' ' + by + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + by + ' Z', f); }
  function lmOnion(cx, by, r, f) { return lmP('M' + (cx - r) + ' ' + by + ' Q' + (cx - r * 1.25) + ' ' + (by - r * 1.3) + ' ' + cx + ' ' + (by - r * 2.3) + ' Q' + (cx + r * 1.25) + ' ' + (by - r * 1.3) + ' ' + (cx + r) + ' ' + by + ' Z', f) + lmL('M' + cx + ' ' + (by - r * 2.3) + ' L' + cx + ' ' + (by - r * 2.9), LM_GOLD, 1.2); }
  function lmMin(x, top, by, f, cap) { return lmR(x - 1.8, top + 6, 3.6, by - top - 6, f, .8) + lmP('M' + (x - 2.6) + ' ' + (top + 6) + ' L' + x + ' ' + top + ' L' + (x + 2.6) + ' ' + (top + 6) + ' Z', cap || LM_GOLD); }
  function lmFrond(x, y, a, len) { var r = a * Math.PI / 180, ex = x + Math.cos(r) * len, ey = y + Math.sin(r) * len, mx = (x + ex) / 2 - Math.sin(r) * len * .25, my = (y + ey) / 2 + Math.cos(r) * len * .25 - 3;
    return lmP('M' + x + ' ' + y + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + ex.toFixed(1) + ' ' + (ey + 3).toFixed(1) + ' Q' + mx.toFixed(1) + ' ' + (my + 5).toFixed(1) + ' ' + x + ' ' + (y + 1) + ' Z', LM_GRN); }
  function lmPalm(x, by, top, dx) { return lmP('M' + x + ' ' + by + ' Q' + (x + dx * .3) + ' ' + ((by + top) / 2) + ' ' + (x + dx) + ' ' + top + ' L' + (x + dx + 2.4) + ' ' + top + ' Q' + (x + dx * .3 + 3) + ' ' + ((by + top) / 2) + ' ' + (x + 3.2) + ' ' + by + ' Z', LM_BRN) +
    [200, 240, 285, 330, 20, 160].map(function (a) { return lmFrond(x + dx + 1.2, top, a, 13); }).join(''); }
  function lmBattle(x0, n, w, y, f) { var s = ''; for (var i = 0; i < n; i++) s += lmR(x0 + i * (w / n) * 1.0, y, w / n * .62, 5, f, .6); return s; }
  var LM_ART = {
    sky: function () { return lmP('M23 66 L28 44 L33 66 Z', LM_S2) + lmR(26.4, 22, 3.2, 28, '#eef3f9', 1) + lmE(28, 25, 9.5, 3.6, LM_TEAL) + lmR(21, 19.5, 14, 5, '#cfe8f5', 2) + lmR(27.3, 5, 1.4, 15, LM_RED, .6) + lmR(25.5, 40, 5, 2.4, LM_BLUE, 1); },
    geyser: function () { return lmP('M8 66 Q28 46 48 66 Z', LM_S3) + lmP('M25 54 Q22 34 28 14 Q34 34 31 54 Z', '#e6f7ff') + lmC(20, 26, 4.5, '#fff') + lmC(36, 24, 5, '#fff') + lmC(28, 12, 6, '#fff') + lmC(16, 16, 3, '#fff'); },
    glacier: function () { return lmP('M4 66 L22 26 L30 40 L38 20 L54 66 Z', '#9fc3e6') + lmP('M22 26 L16 40 L22 37 L27 42 L30 40 Z', '#fff') + lmP('M38 20 L31 38 L37 35 L42 40 L46 36 Z', '#fff') + lmP('M24 66 Q28 50 34 66 Z', '#d6f0ff'); },
    peaks: function () { return lmP('M2 66 L20 28 L28 42 L38 24 L54 66 Z', '#8fcf9e') + lmP('M20 28 L15 40 L20 37 L25 41 Z', '#fff') + lmP('M38 24 L32 38 L38 35 L43 40 Z', '#fff') + lmL('M12 62 L34 34', LM_GRY, .9) + lmR(26, 42, 5, 4, LM_RED, 1); },
    opera: function () { return lmR(4, 60, 48, 6, LM_S2, 1.5) + lmP('M8 60 Q10 36 30 30 Q26 46 25 60 Z', '#fff') + lmP('M22 60 Q26 26 46 22 Q40 42 39 60 Z', '#fff') + lmP('M38 60 Q42 42 53 40 Q51 52 50 60 Z', '#fff') + lmL('M14 58 Q18 44 28 36 M30 58 Q34 40 42 28', LM_S3, .8); },
    hut: function () { return lmPalm(42, 66, 24, -6) + lmR(8, 50, 22, 16, '#e9c68a', 1) + lmP('M5 51 L19 36 L33 51 Z', '#c98a52') + lmR(16, 56, 6, 10, LM_BRN, 1); },
    trilithon: function () { return lmR(10, 30, 9, 36, LM_S2, 2) + lmR(37, 30, 9, 36, LM_S2, 2) + lmR(6, 20, 44, 11, LM_S, 3) + lmL('M12 40 L12 60 M42 40 L42 60', LM_S3, .8); },
    fale: function () { return lmP('M5 44 Q28 12 51 44 Z', '#d9a066') + lmL('M16 40 Q28 20 40 40 M28 20 L28 43', '#b97c44', .9) + [12, 25, 38].map(function (x) { return lmR(x, 44, 3.4, 18, LM_BRN, .8); }).join('') + lmE(28, 63, 24, 4, LM_S2); },
    bird: function () { return lmP('M20 46 Q4 54 6 66 Q14 56 24 52 Z', LM_RED) + lmP('M22 48 Q10 62 18 68 Q22 58 28 52 Z', LM_GOLD) + lmE(30, 44, 11, 7, '#e8a23a') + lmC(40, 36, 5.5, '#f5d14a') + lmP('M45 36 L52 38 L45 40 Z', '#e8574d') + lmC(41.5, 35, 1, '#333') + lmL('M12 62 L44 54', LM_BRN, 2.2); },
    canoe: function () { return lmP('M4 54 Q28 72 52 54 L48 50 Q28 62 8 50 Z', LM_BRN) + lmR(27, 14, 1.8, 38, LM_S3, .6) + lmP('M29 16 L29 48 L46 46 Z', '#f6e2b4') + lmL('M4 66 Q10 63 16 66 Q22 69 28 66 Q34 63 40 66 Q46 69 52 66', LM_BLUE, 1.2); },
    volcano: function () { return lmP('M4 66 L21 28 Q28 22 35 28 L52 66 Z', '#b9856a') + lmP('M21 28 Q28 33 35 28 L33 36 L28 31 L24 38 Z', '#ff7a4d') + lmC(30, 16, 4.4, '#d9dfe6') + lmC(25, 11, 3.2, '#e6ebf0') + lmC(33, 8, 2.6, '#eef2f6'); },
    bure: function () { return lmR(14, 46, 28, 20, '#f3d9a8', 1) + lmP('M7 48 L28 12 L49 48 Z', '#c99356') + lmL('M16 42 L28 22 M40 42 L28 22', '#a87238', .9) + lmR(24, 52, 8, 14, LM_BRN, 1.5); },
    lighthouse: function () { return lmP('M20 66 L23 26 L33 26 L36 66 Z', '#fff') + lmP('M21.4 46 L34.6 46 L35.4 56 L20.6 56 Z', LM_RED) + lmP('M22.4 32 L33.6 32 L33.9 38 L22.1 38 Z', LM_RED) + lmR(21, 19, 14, 7, '#ffe07a', 2) + lmP('M19 19 L28 8 L37 19 Z', LM_RED) + lmL('M13 14 L8 11 M43 14 L48 11', LM_GOLD, 1.4); },
    gate: function () { return lmP('M6 66 L6 42 L10 42 L10 32 L14 32 L14 22 L20 22 L20 66 Z', LM_S3) + lmP('M50 66 L50 42 L46 42 L46 32 L42 32 L42 22 L36 22 L36 66 Z', LM_S3) + lmP('M20 66 L20 22 L36 22 L36 66 Z', '#bfe6f2') + lmL('M10 50 L10 62 M46 50 L46 62', LM_S, 1.2); },
    onepillar: function () { return lmE(28, 66, 22, 3.2, '#7fd0e6') + lmR(25, 44, 6, 22, LM_S3, 1) + lmR(14, 31, 28, 14, '#e8b06c', 1) + lmP('M9 33 L28 17 L47 33 Z', LM_RED) + lmR(24, 36, 8, 9, '#6b4c3a', 1); },
    petronas: function () { var t = function (x) { return lmP('M' + x + ' 66 L' + x + ' 38 L' + (x + 4.5) + ' 24 L' + (x + 9) + ' 38 L' + (x + 9) + ' 66 Z', '#d6e3ee') + lmR(x + 4, 10, 1.2, 14, LM_GRY, .5) + lmL('M' + (x + 3) + ' 40 L' + (x + 3) + ' 62 M' + (x + 6) + ' 40 L' + (x + 6) + ' 62', '#a9bfd2', .8); }; return t(12) + t(35) + lmR(21, 46, 14, 3.4, LM_GRY, 1); },
    prang: function () { return lmP('M10 66 L15 48 L41 48 L46 66 Z', LM_GOLD) + lmP('M16 48 L21 33 L35 33 L40 48 Z', '#f9d777') + lmP('M22 33 L25 19 L31 19 L34 33 Z', LM_GOLD) + lmP('M25.5 19 L28 5 L30.5 19 Z', '#e8a43a') + lmL('M20 56 L36 56 M24 41 L32 41', '#e8a43a', 1); },
    stupa: function () { return lmP('M8 66 L8 60 L48 60 L48 66 Z', LM_S2) + lmP('M13 60 Q13 40 28 36 Q43 40 43 60 Z', LM_GOLD) + lmP('M23 36 L28 10 L33 36 Z', '#f0a830') + lmC(28, 8, 2.4, LM_RED) + lmL('M18 54 Q28 46 38 54', '#e8a43a', 1); },
    taj: function () { return lmR(8, 57, 40, 9, '#fff', 1) + lmR(18, 39, 20, 18, '#fff', 1) + lmP('M18 41 Q18 22 28 20 Q38 22 38 41 Z', '#fff') + lmR(27.3, 8, 1.4, 13, LM_GOLD, .5) + lmR(7, 34, 4.4, 30, '#fff', 1) + lmR(44.6, 34, 4.4, 30, '#fff', 1) + lmDome(9.2, 34, 3.2, '#fff') + lmDome(46.8, 34, 3.2, '#fff') + lmP('M25 57 L25 47 Q28 43 31 47 L31 57 Z', '#6aa6e0'); },
    boudha: function () { return lmR(8, 58, 40, 8, LM_S, 1) + lmR(13, 52, 30, 6.5, LM_S2, 1) + lmP('M14 52 Q14 34 28 31 Q42 34 42 52 Z', '#fff') + lmR(21, 21, 14, 10, LM_GOLD, 1) + lmC(25, 26, 1.3, '#3f78c8') + lmC(31, 26, 1.3, '#3f78c8') + lmP('M24 21 L28 6 L32 21 Z', LM_GOLD) + lmL('M28 6 L8 16 M28 6 L48 16', LM_RED, .9) + lmL('M28 8 L14 18 M28 8 L42 18', LM_BLUE, .9); },
    mosque3: function () { return lmR(7, 46, 42, 20, '#f4e7d6', 1) + lmDome(15, 46, 7, '#7cc89a') + lmDome(28, 46, 9.5, '#7cc89a') + lmDome(41, 46, 7, '#7cc89a') + lmR(27.4, 26, 1.2, 6, LM_GOLD, .4) + lmP('M12 66 L12 56 Q15 52 18 56 L18 66 Z', '#8a6a52') + lmP('M25 66 L25 56 Q28 52 31 56 L31 66 Z', '#8a6a52') + lmP('M38 66 L38 56 Q41 52 44 56 L44 66 Z', '#8a6a52'); },
    sigiriya: function () { return lmP('M6 66 Q6 40 18 30 Q28 22 38 30 Q50 40 50 66 Z', '#d49a6e') + lmP('M18 30 Q28 22 38 30 L38 33 L18 33 Z', '#7cc57a') + lmC(24, 28, 3, LM_GRN) + lmC(33, 27, 3.4, LM_GRN) + lmL('M26 66 L26 58 L32 56 L28 48', LM_S, 1.2); },
    mbs: function () { var t = function (x) { return lmP('M' + x + ' 66 L' + (x + 1.5) + ' 24 L' + (x + 8.5) + ' 24 L' + (x + 10) + ' 66 Z', '#9ec9ee') + lmL('M' + (x + 4) + ' 28 L' + (x + 4.4) + ' 62', '#d6ebfa', 1); }; return t(8) + t(23) + t(38) + lmP('M2 24 L54 18 L54 22 L2 28 Z', '#fff') + lmL('M12 24 L44 20.5', LM_TEAL, 1.4) + lmE(14, 18, 4, 1.6, LM_GRN); },
    angkor: function () { var t = function (x, h, w) { return lmP('M' + (x - w) + ' 56 L' + (x - w) + ' ' + (56 - h * .35) + ' L' + (x - w * .7) + ' ' + (56 - h * .55) + ' L' + (x - w * .45) + ' ' + (56 - h * .78) + ' L' + x + ' ' + (56 - h) + ' L' + (x + w * .45) + ' ' + (56 - h * .78) + ' L' + (x + w * .7) + ' ' + (56 - h * .55) + ' L' + (x + w) + ' ' + (56 - h * .35) + ' L' + (x + w) + ' 56 Z', '#d9b48a'); }; return lmR(4, 54, 48, 12, '#c9a07a', 1) + t(12, 24, 6) + t(44, 24, 6) + t(21, 34, 6.5) + t(35, 34, 6.5) + t(28, 46, 8) + lmL('M6 60 L50 60', LM_S3, .9); },
    mayon: function () { return lmP('M2 66 Q22 32 28 22 Q34 32 54 66 Z', '#a2c78a') + lmP('M28 22 Q22 32 17 40 Q28 36 39 40 Q34 32 28 22 Z', '#8a7360') + lmC(31, 15, 3.4, '#e1e7ee') + lmC(26, 10, 2.6, '#eef2f6') + lmP('M2 66 L54 66 L54 62 Q28 56 2 62 Z', '#7fb27a'); },
    thatluang: function () { return lmR(8, 58, 40, 8, LM_GOLD, 1) + lmR(14, 52, 28, 6, '#f9d777', 1) + lmP('M20 52 L22 30 L28 6 L34 30 L36 52 Z', LM_GOLD) + lmR(11, 40, 6, 13, '#f0a830', 2) + lmR(39, 40, 6, 13, '#f0a830', 2) + lmL('M23 40 L33 40 M22 46 L34 46', '#e8a43a', 1); },
    tigernest: function () { return lmP('M16 66 L16 22 Q20 12 40 12 L40 66 Z', '#c9b49c') + lmL('M20 30 L20 60 M26 24 L26 62 M33 28 L33 60', '#b09a82', .9) + lmR(22, 36, 13, 8, '#fff', 1) + lmP('M20 36 L28.5 27 L37 36 Z', '#d99b3a') + lmR(28, 50, 9, 6, '#f4e7d6', 1) + lmP('M26.5 50 L32.5 44 L38.5 50 Z', '#d99b3a'); },
    badshahi: function () { return lmR(6, 50, 44, 16, '#d8735a', 1) + lmDome(28, 50, 10, '#fff') + lmDome(14, 50, 5, '#fff') + lmDome(42, 50, 5, '#fff') + lmMin(5, 30, 66, '#d8735a', '#fff') + lmMin(51, 30, 66, '#d8735a', '#fff') + lmR(27.4, 34, 1.2, 6, LM_GOLD, .4) + lmP('M24 66 L24 58 Q28 53 32 58 L32 66 Z', '#8a4a3a'); },
    minaret: function () { return lmP('M18 66 L21 28 L35 28 L38 66 Z', '#d9a470') + lmL('M19 56 L37 56 M19.8 46 L36.2 46 M20.6 37 L35.4 37', '#b8824f', 1) + lmR(22, 19, 12, 9, '#e8bb86', 1.5) + lmP('M21 19 L28 8 L35 19 Z', '#c98a52') + lmL('M22 62 L34 62', '#b8824f', 1); },
    azadi: function () { return lmP('M6 66 L6 42 Q6 16 28 12 Q50 16 50 42 L50 66 L41 66 L41 44 Q41 27 28 25 Q15 27 15 44 L15 66 Z', '#fff') + lmR(26.4, 3, 3.2, 9, LM_TEAL, 1) + lmR(2, 63, 52, 3.5, LM_S2, 1); },
    madrasa: function () { return lmDome(28, 32, 10, LM_TEAL) + lmR(17, 24, 22, 42, '#e8d1a4', 1) + lmP('M23 66 L23 40 Q28 31 33 40 L33 66 Z', '#3f78c8') + lmR(5, 36, 12, 30, '#e8d1a4', 1) + lmR(39, 36, 12, 30, '#e8d1a4', 1) + lmDome(11, 36, 5, LM_BLUE) + lmDome(45, 36, 5, LM_BLUE) + lmL('M19 28 L37 28 M19 32 L37 32', '#3f78c8', 1); },
    baiterek: function () { return lmP('M23 66 Q26 50 27 38 L29 38 Q30 50 33 66 Z', '#fff') + lmP('M28 40 Q14 40 16 26 M28 40 Q42 40 40 26', LM_S3, 0) + lmC(28, 22, 11, '#ffd75e') + lmE(28, 22, 11, 3.4, '#f4b83a') + lmR(27.3, 3, 1.4, 8, LM_GOLD, .5) + lmL('M23 44 Q28 40 33 44', LM_S3, 1); },
    templeheaven: function () { return lmE(28, 64, 22, 4, '#fff') + lmE(28, 59, 17, 3.6, '#fff') + lmR(16, 38, 24, 20, LM_RED, 1) + lmP('M5 50 Q28 32 51 50 Z', LM_BLUE) + lmP('M12 38 Q28 22 44 38 Z', LM_BLUE) + lmP('M19 26 Q28 8 37 26 Z', LM_BLUE) + lmC(28, 7, 2.4, LM_GOLD); },
    warrior: function () { return lmR(14, 62, 28, 4.5, LM_S3, 1.5) + lmR(22, 46, 5.4, 17, '#b9714f', 1.5) + lmR(29, 46, 5.4, 17, '#b9714f', 1.5) + lmR(19, 22, 18, 26, '#c98a64', 4) + lmC(28, 15, 6, '#d99b74') + lmC(28, 8, 2.6, '#b9714f') + lmR(13, 26, 6, 16, '#b9714f', 2.5) + lmR(37, 26, 6, 16, '#b9714f', 2.5) + lmL('M22 32 L34 32 M22 38 L34 38', '#a35f3e', 1); },
    panda: function () { return lmE(28, 52, 14, 13, '#fff') + lmC(28, 30, 12, '#fff') + lmC(18.5, 20.5, 4.6, '#38404c') + lmC(37.5, 20.5, 4.6, '#38404c') + lmE(23, 29, 3.3, 4.2, '#38404c') + lmE(33, 29, 3.3, 4.2, '#38404c') + lmC(28, 35, 2, '#38404c') + lmE(14, 50, 4.4, 8, '#38404c') + lmE(42, 50, 4.4, 8, '#38404c') + lmR(47, 28, 3.4, 38, LM_GRN, 1.5) + lmP('M47 36 L53 34 L50 40 Z', LM_GRN); },
    pearl: function () { return lmL('M20 66 L27 44 M36 66 L29 44 M28 66 L28 44', '#9fb0c4', 2.4) + lmC(28, 49, 6, '#ff9ab8') + lmC(28, 30, 9.5, '#f56e9a') + lmR(27.3, 6, 1.4, 14, LM_GRY, .5) + lmC(28, 17, 3.2, '#ff9ab8') + lmL('M21 28 Q28 24 35 28', '#fff', 1.2); },
    tp101: function () { var s = ''; for (var i = 0; i < 8; i++) { var y = 64 - i * 6.6, w = 7 + (i % 2 ? 0 : 1); s += lmP('M' + (28 - w) + ' ' + y + ' L' + (28 + w) + ' ' + y + ' L' + (28 + w + 2) + ' ' + (y - 6.6) + ' L' + (28 - w - 2) + ' ' + (y - 6.6) + ' Z', i % 2 ? '#8fd6ac' : '#7fcf9e'); } return s + lmR(27.3, 2, 1.4, 6, LM_GRY, .5); },
    tokyotower: function () { return lmP('M12 66 L26 22 L30 22 L44 66 Z', LM_RED) + lmP('M19 44 L37 44 L39 52 L17 52 Z', '#fff') + lmP('M24 28 L32 28 L33 33 L23 33 Z', '#fff') + lmR(22, 36, 12, 3.4, '#fff', 1) + lmR(27.3, 4, 1.4, 18, LM_RED, .5) + lmL('M16 60 L36 44 M40 60 L20 44', '#fff', 1); },
    shuri: function () { return lmR(8, 46, 40, 20, '#e8574d', 1) + lmP('M3 48 L13 32 L43 32 L53 48 Z', '#c93c3c') + lmP('M11 32 L21 18 L35 18 L45 32 Z', '#d94b4b') + lmR(24, 52, 8, 14, '#6b4c3a', 1) + lmL('M3 48 L53 48 M11 32 L45 32', LM_GOLD, 1.4) + lmC(28, 14, 2, LM_GOLD); },
    nseoul: function () { return lmP('M6 66 Q28 50 50 66 Z', LM_GRN) + lmP('M25 62 L27 36 L29 36 L31 62 Z', '#fff') + lmE(28, 31, 8.5, 4.8, '#6aa6e0') + lmR(26.6, 8, 2.8, 20, LM_S2, 1) + lmL('M22 34 Q28 38 34 34', '#d6ebfa', 1); },
    rockisle: function () { return lmE(28, 67, 24, 3, '#7fd0e6') + lmP('M7 66 Q10 58 14 56 Q16 60 19 66 Z', '#b7c2a8') + lmP('M22 66 Q24 52 30 50 Q38 52 40 66 Z', '#b7c2a8') + lmE(16, 52, 10, 5.4, LM_GRN) + lmE(32, 46, 13, 6, LM_GRN) + lmC(44, 56, 5, LM_GRN) + lmP('M40 66 Q42 58 44 58 Q48 60 50 66 Z', '#b7c2a8'); },
    nanmadol: function () { var s = lmR(6, 60, 44, 6, LM_S3, 1.4) + lmR(10, 52, 36, 7, LM_S2, 1.4) + lmR(14, 44, 28, 7, LM_S3, 1.4) + lmR(18, 36, 20, 7, LM_S2, 1.4) + lmR(22, 28, 12, 7, LM_S3, 1.4); return s + lmP('M25 66 L25 58 Q28 54 31 58 L31 66 Z', '#6b4c3a') + lmL('M12 55 L20 55 M34 47 L40 47', '#b69a7c', 1); },
    atoll: function () { return lmE(28, 62, 24, 6.5, '#f7e2a8') + lmE(28, 62, 14, 3.4, '#7fd0e6') + lmPalm(34, 60, 30, -4) + lmPalm(18, 62, 40, 3); },
    pinnacle: function () { return lmP('M4 66 L10 38 L15 52 L21 24 L27 52 L33 32 L38 54 L44 38 L52 66 Z', '#c4c0b4') + lmP('M21 24 L18 34 L23 32 Z', LM_GRN) + lmP('M10 38 L8 46 L13 44 Z', LM_GRN) + lmP('M44 38 L42 46 L47 45 Z', LM_GRN); },
    maneaba: function () { return lmR(6, 64, 44, 3, LM_S3, 1) + [9, 21, 33, 44].map(function (x) { return lmR(x, 50, 3.2, 15, LM_BRN, .6); }).join('') + lmP('M2 54 L28 18 L54 54 Z', '#d5a766') + lmL('M14 48 L28 26 L42 48 M8 52 L28 24 M48 52 L28 24', '#b98442', .9); },
    basil: function () { return lmR(6, 52, 44, 14, '#e8836a', 1) + lmP('M22 52 L22 34 L28 14 L34 34 L34 52 Z', '#f5f0e6') + lmOnion(28, 22, 6.5, LM_RED) + lmOnion(13, 52, 6.2, '#59b36e') + lmOnion(43, 52, 6.2, LM_GOLD) + lmOnion(19.5, 46, 4.6, LM_BLUE) + lmOnion(36.5, 46, 4.6, '#c58ae8') + lmL('M23 24 L26 12 M33 24 L30 12', '#fff', 1) + lmP('M26 66 L26 59 Q28 56 30 59 L30 66 Z', '#6b4c3a'); },
    bridge: function () { return lmL('M18 22 L2 52 M18 22 L12 52 M18 22 L24 52 M18 22 L32 52 M40 18 L26 52 M40 18 L36 52 M40 18 L46 52 M40 18 L54 52', '#f0a8b8', .9) + lmP('M14 66 L16.5 20 L20 20 L22 66 Z', '#e8574d') + lmP('M37 66 L38 16 L42 16 L44 66 Z', '#e8574d') + lmR(0, 50, 56, 4.4, LM_GRY, 1) + lmL('M0 66 Q10 63 20 66 Q30 69 40 66 Q50 63 56 66', LM_BLUE, 1.2); },
    genghis: function () { return lmR(10, 56, 36, 10, LM_S2, 1.5) + lmL('M16 56 L15 49 M23 56 L23 49 M35 56 L36 49 M42 56 L43 49', '#aab8c6', 2.6) + lmE(29, 46, 15, 6.4, '#c9d3dc') + lmP('M37 44 L42 30 L47 32 L45 42 Z', '#c9d3dc') + lmP('M41 30 L49 28 L50 33 L44 35 Z', '#c9d3dc') + lmR(22, 25, 7, 18, '#aab8c6', 3) + lmC(25.5, 20, 4, '#c9d3dc') + lmL('M14 44 Q10 48 12 54', '#aab8c6', 2) + lmR(50.6, 12, 1.2, 18, LM_S3, .4) + lmP('M51.4 12 L56 15 L51.4 18 Z', LM_RED); },
    ger: function () { return lmR(9, 44, 38, 20, '#fff', 2) + lmP('M5 47 Q28 18 51 47 Z', '#f4f0e4') + lmC(28, 27, 3.4, LM_RED) + lmR(9, 44, 38, 3.4, LM_TEAL, 1) + lmR(23, 50, 10, 14, '#d9a066', 1.5) + lmL('M23 50 L33 50 M28 50 L28 64', LM_RED, 1) + lmL('M14 36 Q28 22 42 36', LM_S3, .8); },
    burana: function () { return lmP('M6 66 Q28 60 50 66 L48 63 Q28 58 8 63 Z', '#9fc98a') + lmP('M20 64 L22 22 L34 22 L36 64 Z', '#d99a6c') + lmL('M21 54 L35 54 M21.4 44 L34.6 44 M21.8 34 L34.2 34', '#b8764a', 1) + lmR(23, 16, 10, 6.4, '#e8b08a', 1) + lmL('M12 66 L12 58 M44 66 L44 60', LM_GRY, 2.2); },
    nizwa: function () { return lmP('M10 66 L10 32 L42 32 L42 66 Z', '#e0b88a') + lmBattle(10, 5, 32, 26, '#e0b88a') + lmR(42, 44, 10, 22, '#d9aa78', 1) + lmBattle(42, 2, 10, 39, '#d9aa78') + lmP('M21 66 L21 54 Q26 47 31 54 L31 66 Z', '#6b4c3a') + lmL('M12 42 L40 42 M12 48 L19 48', '#c99c68', 1); },
    dhow: function () { return lmP('M4 54 L50 54 L52 50 L48 64 L12 64 Z', LM_BRN) + lmR(26, 10, 1.8, 44, LM_S3, .6) + lmP('M28 12 L28 52 L54 48 Z', '#fff5dd') + lmP('M28 12 L28 52 L12 50 Z', '#f6e2b4') + lmL('M4 66 Q10 63 16 66 Q22 69 28 66 Q34 63 40 66 Q46 69 52 66', LM_BLUE, 1.2); },
    incense: function () { return lmP('M25 66 Q23 52 28 40 Q33 52 31 66 Z', LM_BRN) + lmC(18, 36, 9, LM_GRN) + lmC(36, 33, 10, LM_GRN) + lmC(27, 24, 9.5, LM_GRN) + lmC(24, 33, 3, '#fff3b0') + lmC(32, 28, 2.4, '#fff3b0') + lmC(14, 38, 2, LM_GOLD); },
    burj: function () { return lmP('M18 66 L18 52 L22 48 L22 38 L25 34 L25 24 L27 14 L27.4 4 L28.6 4 L29 14 L31 24 L31 34 L34 38 L34 48 L38 52 L38 66 Z', '#cfe0ee') + lmP('M28 4 L29 14 L31 24 L31 34 L34 38 L34 48 L38 52 L38 66 L28 66 Z', '#a9c3d9') + lmL('M25 30 L25 60 M22 44 L22 60', '#e8f2fa', .9); },
    zayed: function () { return lmR(4, 52, 48, 14, '#fff', 1) + lmDome(28, 52, 12.5, '#fff') + lmDome(13, 52, 6, '#fff') + lmDome(43, 52, 6, '#fff') + lmR(27.3, 33, 1.4, 7, LM_GOLD, .4) + lmMin(3, 28, 66, '#fff', LM_GOLD) + lmMin(53, 28, 66, '#fff', LM_GOLD) + [10, 19, 28, 37, 46].map(function (x) { return lmP('M' + (x - 2.4) + ' 66 L' + (x - 2.4) + ' 58 Q' + x + ' 54 ' + (x + 2.4) + ' 58 L' + (x + 2.4) + ' 66 Z', '#e8dcc8'); }).join(''); },
    fortjahili: function () { return lmR(8, 40, 32, 26, '#d9b58a', 1) + lmBattle(8, 5, 32, 34, '#d9b58a') + lmR(34, 26, 14, 40, '#e0bf94', 1) + lmBattle(34, 3, 14, 20, '#e0bf94') + lmP('M17 66 L17 55 Q22 48 27 55 L27 66 Z', '#6b4c3a') + lmL('M10 46 L32 46 M36 36 L46 36', '#c99c68', 1); },
    kingdom: function () { return lmP('M16 66 L16 24 Q28 -2 40 24 L40 66 Z', '#8fb6dc') + lmP('M23 26 Q28 10 33 26 Z', '#7ee8f5') + lmR(21, 25, 14, 3, '#cfe3f5', 1) + lmL('M20 30 L20 62 M25 32 L25 62 M31 32 L31 62 M36 30 L36 62', '#b9d3ea', .9) + lmR(24, 60, 8, 6, '#5c8ec2', 1); },
    datepalm: function () { return lmPalm(25, 66, 22, 4) + lmC(32, 30, 2.1, '#e8873a') + lmC(36, 33, 2.1, '#e8873a') + lmC(29, 33, 2.1, '#e8873a') + lmC(34, 36, 2, '#e8873a'); },
    baghdad: function () { return lmR(8, 50, 40, 16, '#f4e7d6', 1) + lmDome(28, 50, 11, '#e0b85c') + lmMin(6, 24, 66, '#f4e7d6', LM_GOLD) + lmMin(50, 24, 66, '#f4e7d6', LM_GOLD) + lmP('M24 66 L24 56 Q28 52 32 56 L32 66 Z', '#8a6a52'); },
    citadel: function () { return lmP('M6 66 Q8 48 28 44 Q48 48 50 66 Z', '#c9a078') + lmR(16, 28, 24, 24, '#d9b58a', 1) + lmBattle(16, 4, 24, 22, '#d9b58a') + lmR(36, 18, 10, 34, '#e0bf94', 1) + lmBattle(36, 2, 10, 14, '#e0bf94') + lmP('M22 52 L22 42 Q28 36 34 42 L34 52 Z', '#6b4c3a'); },
    shatt: function () { return lmL('M4 66 Q16 60 28 66 Q40 72 52 66', LM_BLUE, 2) + lmPalm(18, 62, 18, 4) + lmPalm(32, 64, 16, 5) + lmC(36, 28, 2, '#e8873a') + lmC(40, 31, 2, '#e8873a'); }
  };
  var LM_AT = { 4: 'sky', 6: 'geyser', 13: 'glacier', 14: 'peaks', 20: 'opera', 17: 'hut', 18: 'trilithon', 19: 'fale', 26: 'bird', 27: 'canoe', 28: 'volcano', 29: 'bure', 30: 'lighthouse', 31: 'gate', 34: 'onepillar', 35: 'petronas',
    36: 'prang', 37: 'stupa', 38: 'taj', 39: 'boudha', 40: 'mosque3', 41: 'sigiriya', 42: 'mbs', 43: 'angkor', 44: 'mayon', 45: 'thatluang', 46: 'tigernest', 47: 'badshahi', 48: 'minaret', 49: 'azadi', 50: 'madrasa', 51: 'baiterek',
    52: 'templeheaven', 53: 'warrior', 54: 'panda', 56: 'pearl', 66: 'tp101', 67: 'shuri', 69: 'nseoul', 70: 'tokyotower', 71: 'rockisle', 72: 'nanmadol', 73: 'atoll', 74: 'pinnacle', 75: 'maneaba', 76: 'bridge', 79: 'basil', 80: 'ger',
    81: 'genghis', 85: 'burana', 87: 'dhow', 88: 'nizwa', 89: 'incense', 90: 'burj', 91: 'zayed', 92: 'fortjahili', 94: 'kingdom', 95: 'datepalm', 96: 'baghdad', 97: 'citadel', 98: 'shatt', 99: 'minaret', 102: 'madrasa', 105: 'burana', 108: 'atoll', 111: 'lighthouse', 114: 'dhow', 117: 'kingdom', 120: 'datepalm', 123: 'citadel', 126: 'zayed', 129: 'burj', 134: 'citadel', 139: 'burana', 145: 'zayed', 151: 'lighthouse', 156: 'incense', 161: 'peaks', 166: 'trilithon', 171: 'bridge', 176: 'glacier', 181: 'tokyotower', 186: 'fortjahili', 191: 'lighthouse', 196: 'minaret' };
  var LM_COUNTRY = { 'New Zealand': 'sky', 'Cook Islands': 'hut', Tonga: 'trilithon', Samoa: 'fale', Australia: 'opera', 'Papua New Guinea': 'bird', 'Solomon Islands': 'canoe', Vanuatu: 'volcano', Fiji: 'bure', 'New Caledonia': 'lighthouse',
    Indonesia: 'gate', Vietnam: 'onepillar', Malaysia: 'petronas', Thailand: 'prang', Myanmar: 'stupa', India: 'taj', Nepal: 'boudha', Bangladesh: 'mosque3', 'Sri Lanka': 'sigiriya', Singapore: 'mbs', Cambodia: 'angkor', Philippines: 'mayon',
    Laos: 'thatluang', Bhutan: 'tigernest', Pakistan: 'badshahi', Afghanistan: 'minaret', Iran: 'azadi', Uzbekistan: 'madrasa', Kazakhstan: 'baiterek', China: 'templeheaven', Taiwan: 'tp101', Japan: 'tokyotower', 'South Korea': 'nseoul',
    Palau: 'rockisle', 'Federated States of Micronesia': 'nanmadol', 'Marshall Islands': 'atoll', Nauru: 'pinnacle', Kiribati: 'maneaba', Russia: 'basil', Mongolia: 'genghis', Kyrgyzstan: 'burana', Oman: 'nizwa', 'United Arab Emirates': 'burj',
    'Saudi Arabia': 'kingdom', Iraq: 'baghdad', Yemen: 'minaret', Turkmenistan: 'madrasa', Tajikistan: 'burana', Maldives: 'atoll', 'Timor-Leste': 'lighthouse', Qatar: 'dhow', Kuwait: 'kingdom', Bahrain: 'datepalm', Jordan: 'citadel', Brunei: 'zayed', Azerbaijan: 'burj', Georgia: 'citadel', Armenia: 'burana', Turkey: 'zayed', Cyprus: 'lighthouse', Lebanon: 'incense', Egypt: 'peaks', Greece: 'trilithon', Italy: 'bridge', Switzerland: 'glacier', France: 'tokyotower', Spain: 'fortjahili', Portugal: 'lighthouse', Morocco: 'minaret' };
  function lmSvg(id) {
    var f = LM_ART[id];
    if (!f) return '';
    return '<svg viewBox="0 0 56 72" aria-hidden="true" focusable="false"><ellipse cx="28" cy="67" rx="19" ry="3.4" fill="#1d7d9c" opacity=".2"/>' + f() + '</svg>';
  }

  /* 1.9.364 Map layout v3: roomier, pannable country and world views. Nodes are eased apart so every one is a finger-sized
     target, the world shows one landmark badge per country, and city names appear for the node in the middle of the screen
     (or the one you tap) instead of everywhere at once. */
  var SR3 = { minGap: 36, maxScale: 8, worldScale: 2.2, margin: 64 };
  function reduceMotion() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function relaxPoints(P, d) {
    var Q = P.map(function (p) { return { x: p.x, y: p.y }; }), i, j, it;
    for (it = 0; it < 220; it++) {
      for (i = 0; i < Q.length; i++) for (j = i + 1; j < Q.length; j++) {
        var dx = Q[j].x - Q[i].x, dy = Q[j].y - Q[i].y, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist >= d) continue;
        if (dist < 0.01) { dx = 0.5; dy = 0.3 * ((i % 3) - 1); dist = Math.sqrt(dx * dx + dy * dy); }
        var push = (d - dist) / 2 * 0.7;
        Q[i].x -= dx / dist * push; Q[i].y -= dy / dist * push; Q[j].x += dx / dist * push; Q[j].y += dy / dist * push;
      }
      if (it < 170) for (i = 0; i < Q.length; i++) { Q[i].x += (P[i].x - Q[i].x) * 0.012; Q[i].y += (P[i].y - Q[i].y) * 0.012; }
    }
    return Q;
  }
  function segDist(px, py, ax, ay, bx, by) {
    var vx = bx - ax, vy = by - ay, l2 = vx * vx + vy * vy, t = l2 ? clamp(((px - ax) * vx + (py - ay) * vy) / l2, 0, 1) : 0;
    var cx = ax + vx * t, cy = ay + vy * t;
    return Math.sqrt((px - cx) * (px - cx) + (py - cy) * (py - cy));
  }
  /* Put each landmark beside its node, on the side with the most room (away from other nodes, the route and other landmarks). */
  function placeLandmarks(items, s) {
    var S = items.map(function (it) { return { x: it.x * s, y: it.y * s, it: it }; }), placed = [];
    S.forEach(function (a) {
      if (!a.it.lm) return;
      var best = null;
      [44, 58].forEach(function (D) {
        if (best && best.score > 0) return;
        for (var ang = 0; ang < 360; ang += 30) {
          var cs = Math.cos(ang * Math.PI / 180), sn = Math.sin(ang * Math.PI / 180);
          if (sn > 0.55) continue; /* keep the name label below the node clear */
          var cx = a.x + cs * D, cy = a.y + sn * D, score = 1e9;
          S.forEach(function (b) { if (b !== a) score = Math.min(score, Math.hypot(b.x - cx, b.y - cy) - 30); });
          placed.forEach(function (q) { score = Math.min(score, Math.hypot(q.x - cx, q.y - cy) - 50); });
          for (var k = 0; k + 1 < S.length; k++) score = Math.min(score, segDist(cx, cy, S[k].x, S[k].y, S[k + 1].x, S[k + 1].y) - 26);
          score -= Math.abs(Math.abs(cs) - 0.9) * 0.01; /* tie-break: beside rather than above */
          if (!best || score > best.score) best = { score: score, x: cx, y: cy, dx: cs * D, dy: sn * D };
        }
      });
      placed.push(best);
      a.it.el.style.setProperty('--lx', best.dx.toFixed(1) + 'px');
      a.it.el.style.setProperty('--ly', best.dy.toFixed(1) + 'px');
    });
  }
  function resetPins() {
    document.querySelectorAll('.stops .lv').forEach(function (p) {
      if (p.dataset.ox) { p.style.left = p.dataset.ox; p.style.top = p.dataset.oy; }
      delete p.dataset.sr3; delete p.dataset.dx; delete p.dataset.dy;
    });
  }
  function setStageTransform(stage, pan, animate) {
    stage.style.transformOrigin = '0 0';
    stage.style.transition = animate && !reduceMotion() ? 'transform .35s ease' : 'none';
    stage.style.transform = 'translate(' + pan.tx.toFixed(1) + 'px,' + pan.ty.toFixed(1) + 'px) scale(' + pan.s.toFixed(3) + ')';
  }
  function layoutCountry(stage, view, pins, world, sw, sh, vw, vh, top, bottom, perUnit) {
    var items = pins.map(function (p) {
      if (!p.dataset.ox) { p.dataset.ox = p.style.left; p.dataset.oy = p.style.top; }
      return { el: p, n: +p.dataset.n, done: p.classList.contains('done'), here: p.classList.contains('here'), x: parseFloat(p.dataset.ox) / 100 * sw, y: parseFloat(p.dataset.oy) / 100 * sh };
    }).sort(function (a, b) { return a.n - b.n; });
    var P = items.map(function (it) { return { x: it.x, y: it.y }; }), s, Q = P, k;
    var bb = function (A) { var r = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 }; A.forEach(function (p) { r.x0 = Math.min(r.x0, p.x); r.x1 = Math.max(r.x1, p.x); r.y0 = Math.min(r.y0, p.y); r.y1 = Math.max(r.y1, p.y); }); return r; };
    var win = vh - bottom - top;
    if (world) {
      var fit = Math.min(vw / sw, win / sh) * 0.98;
      s = Math.max(fit, SR3.worldScale);
    } else {
      var b0 = bb(P), pad = 30 * perUnit, minBox = 130 * perUnit;
      var bw = Math.max(minBox, b0.x1 - b0.x0 + pad * 2), bh = Math.max(minBox, b0.y1 - b0.y0 + pad * 2);
      var sfit = Math.min(vw / bw, win / bh), nn = [];
      P.forEach(function (a, i) { var m = 1e9; P.forEach(function (b, j) { if (i !== j) m = Math.min(m, Math.hypot(a.x - b.x, a.y - b.y)); }); if (m < 1e9) nn.push(m); });
      nn.sort(function (a, b) { return a - b; });
      var q = nn.length ? nn[Math.floor(nn.length * 0.35)] : 0, sneed = q > 0.05 ? 46 / q : 0;
      s = clamp(Math.max(sfit, sneed), 0.3, SR3.maxScale);
      s = Math.min(s, Math.max(sfit, SR3.maxScale));
      Q = relaxPoints(P, SR3.minGap / s);
      items.forEach(function (it, i) {
        it.x = Q[i].x; it.y = Q[i].y;
        it.el.style.left = (Q[i].x / sw * 100).toFixed(3) + '%'; it.el.style.top = (Q[i].y / sh * 100).toFixed(3) + '%';
        it.el.dataset.dx = (Q[i].x - P[i].x).toFixed(2); it.el.dataset.dy = (Q[i].y - P[i].y).toFixed(2);
        it.el.dataset.sr3 = '1';
        if (LM_AT[it.n]) it.lm = LM_AT[it.n];
      });
      /* landmarks live inside their node so they follow it; only this country's are built */
      document.querySelectorAll('.stops .lv .sr-lm').forEach(function (n) { n.remove(); });
      items.forEach(function (it) {
        if (!it.lm) return;
        var span = document.createElement('span');
        span.className = 'sr-lm'; span.dataset.lm = it.lm; span.setAttribute('aria-hidden', 'true');
        span.innerHTML = lmSvg(it.lm);
        it.el.appendChild(span); it.el = span;
      });
      placeLandmarks(items.map(function (it) { return it; }), s);
    }
    var box = bb(items), m = SR3.margin;
    var pan = { s: s, world: world, vw: vw, winTop: top, winH: win, items: items };
    var txMin = vw - box.x1 * s - m, txMax = -box.x0 * s + m, tyMin = top + win - box.y1 * s - m, tyMax = top - box.y0 * s + m;
    if (txMin > txMax) txMin = txMax = (txMin + txMax) / 2;
    if (tyMin > tyMax) tyMin = tyMax = (tyMin + tyMax) / 2;
    pan.txMin = txMin; pan.txMax = txMax; pan.tyMin = tyMin; pan.tyMax = tyMax;
    var focus = items.filter(function (it) { return it.here; })[0];
    if (!focus && !world) focus = items.filter(function (it) { return !it.done; })[0] || items[0];
    if (!focus) focus = items[0];
    var fitsAll = (box.x1 - box.x0) * s + m * 2 <= vw && (box.y1 - box.y0) * s + m * 2 <= win;
    var fitsX = (box.x1 - box.x0) * s + m * 2 <= vw, fitsY = (box.y1 - box.y0) * s + m * 2 <= win;
    var cx = fitsX ? (box.x0 + box.x1) / 2 : focus.x, cy = fitsY ? (box.y0 + box.y1) / 2 : focus.y;
    pan.tx = clamp(vw / 2 - cx * s, txMin, txMax);
    pan.ty = clamp(top + win / 2 - cy * s, tyMin, tyMax);
    stage.__pan = pan;
    if (!fitsX || !fitsY) dragHint(world);
    stage.dataset.sr3sig = s.toFixed(2) + ':' + items.length + ':' + (items[0] ? Math.round(items[0].x) : 0);
    setStageTransform(stage, pan, true);
    return pan;
  }
  /* One floating name for whichever node (or country badge, in the world view) is nearest the middle of the view. */
  function updateFocus() {
    var map = document.getElementById('map'), stage = document.getElementById('mapstage'), view = document.getElementById('mapview');
    if (!map) return;
    var lab = document.getElementById('sr-focus');
    if (!lab) {
      lab = document.createElement('div'); lab.id = 'sr-focus'; lab.className = 'sr-focus'; lab.hidden = true; lab.setAttribute('aria-hidden', 'true');
      map.appendChild(lab);
    }
    var pan = stage && stage.__pan;
    if (!pan || !view || !document.body.classList.contains('onmap') || stage.classList.contains('travel-shot')) { lab.hidden = true; return; }
    var vr = view.getBoundingClientRect(), mr = map.getBoundingClientRect();
    var cx = vr.left + pan.vw / 2, cy = vr.top + pan.winTop + pan.winH / 2, best = null;
    pan.items.forEach(function (it) {
      var pe = it.el.classList && it.el.classList.contains('sr-lm') ? it.el.parentNode : it.el;
      var x = vr.left + pan.tx + it.x * pan.s, y = vr.top + pan.ty + it.y * pan.s, d = Math.hypot(x - cx, y - cy);
      if (pan.world && !pe.querySelector('.sr-medal')) return;
      if (!best || d < best.d) best = { d: d, x: x, y: y, pin: pe };
    });
    if (!best || best.d > 150) { lab.hidden = true; return; }
    var text = '';
    if (pan.world) text = best.pin.dataset.country || '';
    else { var b = best.pin.querySelector('.meta b'); text = b ? b.textContent : ''; }
    if (!text) { lab.hidden = true; return; }
    if (lab.textContent !== text) lab.textContent = text;
    lab.hidden = false;
    var w = Math.max(40, text.length * 6.6 + 20), h = 22, pos = { x: 0, y: pan.world ? 26 : 22 };
    if (!pan.world) {
      /* beside the node, on the side with the most room (clear of other nodes, landmarks and the route) */
      var nodes = pan.items.map(function (it) { return { x: vr.left + pan.tx + it.x * pan.s, y: vr.top + pan.ty + it.y * pan.s, lm: it.el.classList && it.el.classList.contains('sr-lm') ? { x: parseFloat(it.el.style.getPropertyValue('--lx')) || 0, y: parseFloat(it.el.style.getPropertyValue('--ly')) || 0 } : null }; });
      var cands = [[w / 2 + 16, 0], [-(w / 2 + 16), 0], [0, 24], [0, -24], [w / 2 + 12, 22], [-(w / 2 + 12), 22], [w / 2 + 12, -22], [-(w / 2 + 12), -22]], bs = -1e9;
      var boxDist = function (px, py, cx2, cy2) { var dx = Math.max(Math.abs(px - cx2) - w / 2, 0), dy = Math.max(Math.abs(py - cy2) - h / 2, 0); return Math.hypot(dx, dy); };
      cands.forEach(function (c, ci) {
        var cx2 = best.x + c[0], cy2 = best.y + c[1], sc = 1e9;
        nodes.forEach(function (n) { if (Math.abs(n.x - best.x) + Math.abs(n.y - best.y) < 1) return; sc = Math.min(sc, boxDist(n.x, n.y, cx2, cy2) - 13); if (n.lm) sc = Math.min(sc, boxDist(n.x + n.lm.x, n.y + n.lm.y, cx2, cy2) - 24); });
        nodes.forEach(function (n) { if (Math.abs(n.x - best.x) + Math.abs(n.y - best.y) < 1 && n.lm) sc = Math.min(sc, boxDist(n.x + n.lm.x, n.y + n.lm.y, cx2, cy2) - 24); });
        for (var k = 0; k + 1 < nodes.length; k++) for (var t = 0; t <= 1; t += 0.2) sc = Math.min(sc, boxDist(nodes[k].x + (nodes[k + 1].x - nodes[k].x) * t, nodes[k].y + (nodes[k + 1].y - nodes[k].y) * t, cx2, cy2) - 4);
        sc -= ci * 0.3;
        if (cx2 - w / 2 < mr.left + 6 || cx2 + w / 2 > mr.right - 6) sc -= 40;
        if (sc > bs) { bs = sc; pos = { x: c[0], y: c[1] }; }
      });
      lab.style.transform = 'translate(-50%,-50%)';
    } else lab.style.transform = 'translate(-50%,0)';
    lab.style.left = (best.x - mr.left + pos.x).toFixed(1) + 'px';
    lab.style.top = (best.y - mr.top + pos.y).toFixed(1) + 'px';
  }
  var hintShown = {};
  function dragHint(world) {
    var key = world ? 'w' : 'c';
    if (hintShown[key]) return;
    hintShown[key] = true;
    var map = document.getElementById('map');
    if (!map) return;
    var h = document.createElement('div');
    h.className = 'sr-hint'; h.setAttribute('aria-hidden', 'true');
    h.textContent = world ? '✋ Drag to explore · tap a landmark badge' : '✋ Drag to follow the path';
    map.appendChild(h);
    setTimeout(function () { h.classList.add('off'); setTimeout(function () { h.remove(); }, 600); }, 4200);
  }
  var dragMoved = false;
  function bindPan() {
    var view = document.getElementById('mapview');
    if (!view || view.__pan3) return;
    view.__pan3 = true;
    var st = null;
    view.style.touchAction = 'none';
    view.addEventListener('pointerdown', function (e) {
      var stage = document.getElementById('mapstage'), pan = stage && stage.__pan;
      if (!pan || stage.classList.contains('travel-shot') || (e.pointerType === 'mouse' && e.button !== 0)) return;
      st = { id: e.pointerId, x: e.clientX, y: e.clientY, tx: pan.tx, ty: pan.ty, moved: false };
    });
    view.addEventListener('pointermove', function (e) {
      if (!st || e.pointerId !== st.id) return;
      var stage = document.getElementById('mapstage'), pan = stage && stage.__pan;
      if (!pan) return;
      var dx = e.clientX - st.x, dy = e.clientY - st.y;
      if (!st.moved) {
        if (Math.hypot(dx, dy) < 8) return;
        st.moved = true; dragMoved = true;
        try { view.setPointerCapture(e.pointerId); } catch (err) {}
      }
      pan.tx = clamp(st.tx + dx, pan.txMin, pan.txMax); pan.ty = clamp(st.ty + dy, pan.tyMin, pan.tyMax);
      setStageTransform(stage, pan, false);
      updateFocus();
    });
    var end = function (e) {
      if (!st || e.pointerId !== st.id) return;
      var moved = st.moved; st = null;
      if (moved) setTimeout(function () { dragMoved = false; }, 80);
    };
    view.addEventListener('pointerup', end);
    view.addEventListener('pointercancel', end);
    view.addEventListener('wheel', function (e) {
      var stage = document.getElementById('mapstage'), pan = stage && stage.__pan;
      if (!pan || !document.body.classList.contains('onmap')) return;
      e.preventDefault();
      pan.tx = clamp(pan.tx - e.deltaX, pan.txMin, pan.txMax); pan.ty = clamp(pan.ty - e.deltaY, pan.tyMin, pan.tyMax);
      setStageTransform(stage, pan, false); updateFocus();
    }, { passive: false });
  }
  /* a drag must never count as a tap on a node or badge; registered before the world-badge click handler below */
  document.addEventListener('click', function (e) {
    if (!dragMoved) return;
    e.preventDefault(); e.stopImmediatePropagation();
  }, true);

  var picked = '';
  var lastHere = '';

  function countryList() {
    var seen = {};
    var list = [];
    var pins = Array.prototype.slice.call(document.querySelectorAll('.stops .lv[data-country]'));
    pins.sort(function (a, b) { return (+a.dataset.n) - (+b.dataset.n); });
    pins.forEach(function (pin) {
      var c = pin.dataset.country;
      if (!c || seen[c]) return;
      seen[c] = true;
      list.push(c);
    });
    return list;
  }

  function currentCountry() {
    var here = document.querySelector('.stops .lv.here');
    return (here && here.dataset.country) || '';
  }

  function ensurePicked() {
    var list = countryList();
    if (!list.length) return '';
    var here = currentCountry();
    if (here && here !== lastHere) {
      lastHere = here;
      picked = here;
      var stage = document.getElementById('mapstage');
      if (stage) stage.dataset.framed = '';
    }
    if (picked === WORLD) return WORLD;
    if (!picked || list.indexOf(picked) < 0) picked = here || list[0];
    return picked;
  }

  var WORLD = '__world';
  function frameCountry(country) {
    var stage = document.getElementById('mapstage');
    var view = document.getElementById('mapview');
    if (!stage || !view || !country) return;
    if (stage.classList.contains('travel-shot')) return;
    var world = country === WORLD;
    stage.classList.toggle('sr-world-view', world);
    var all = document.querySelectorAll('.stops .lv, .stops .future-stop');
    var pins = [];
    all.forEach(function (pin) {
      var on = world ? pin.classList.contains('lv') : pin.dataset.country === country;
      pin.style.visibility = on ? '' : 'hidden';
      if (on && pin.classList.contains('lv')) pins.push(pin);
    });
    if (!pins.length) return;
    // 1.9.284 the game's showMap scrolls #mapview to the stop; the overlay frames with a transform, so keep the view unscrolled
    if (view.scrollLeft || view.scrollTop) { view.scrollLeft = 0; view.scrollTop = 0; }
    var key = country + ':' + pins.length;
    var laidOut = world || pins.every(function (p) { return p.dataset.sr3 === '1'; });
    if (stage.dataset.framed === key && laidOut) return;
    var sw = stage.clientWidth, sh = stage.clientHeight, vw = view.clientWidth, vh = view.clientHeight;
    if (!sw || !sh || !vw || !vh) return;
    stage.dataset.framed = key;
    var svg = stage.querySelector('svg.nzsvg');
    var perUnit = svg && svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? sw / svg.viewBox.baseVal.width : 1;
    var top = 150, bottom = 190; // title card (and the level chip) above; Find me / World and the country buttons below
    var chipEl = document.getElementById('sr-level-chip');
    if (chipEl && !chipEl.hidden && chipEl.offsetHeight) top = Math.max(top, chipEl.offsetTop + chipEl.offsetHeight + 14);
    // One world projection: frame the country's stops with a margin, but never closer than ~300 km across,
    // so a one-stop island still shows its neighbourhood at the same scale as everything else.
    var pad = 30 * perUnit, minBox = 130 * perUnit;
    resetPins();
    if (view.scrollLeft || view.scrollTop) { view.scrollLeft = 0; view.scrollTop = 0; }
    view.style.overflow = 'hidden';
    layoutCountry(stage, view, pins, world, sw, sh, vw, vh, top, bottom, perUnit);
    updateFocus();
  }

  function stepCountry(dir) {
    var list = countryList();
    if (!list.length) return;
    if (ensurePicked() === WORLD && document.getElementById('sr-saga')) { sgOpen(''); return; } // 1.9.374
    if (ensurePicked() === WORLD) { picked = currentCountry() || list[0]; var st0 = document.getElementById('mapstage'); if (st0) st0.dataset.framed = ''; frameCountry(picked); showCard(); syncNav(); return; }
    var i = list.indexOf(ensurePicked());
    if (i < 0) i = 0;
    var next = i + dir;
    if (next < 0 || next >= list.length) return;
    picked = list[next];
    var stage = document.getElementById('mapstage');
    if (stage) stage.dataset.framed = '';
    frameCountry(picked);
    showCard();
    syncNav();
  }

  function findMe() {
    if (SG.on && document.getElementById('sr-saga')) { sgFind(true); return; } // 1.9.374
    hidePlace();
    picked = currentCountry() || countryList()[0] || '';
    var stage = document.getElementById('mapstage');
    if (stage) stage.dataset.framed = '';
    frameCountry(picked);
    showCard();
    syncNav();
    var here = document.querySelector('.stops .lv.here');
    if (here) {
      here.classList.remove('sr-pulse');
      void here.offsetWidth;
      here.classList.add('sr-pulse');
      setTimeout(function () { here.classList.remove('sr-pulse'); }, 1700);
    }
  }

  function hereInfo() {
    var here = document.querySelector('.stops .lv.here');
    if (!here) return null;
    var b = here.querySelector('.meta b');
    return { n: +here.dataset.n, place: b ? b.textContent : '', country: here.dataset.country || '', open: !here.classList.contains('locked') };
  }

  function syncLevelChip() {
    var map = document.getElementById('map');
    if (!map) return;
    var chip = document.getElementById('sr-level-chip');
    if (!chip) {
      chip = document.createElement('div');
      chip.id = 'sr-level-chip';
      chip.className = 'sr-level-chip';
      chip.innerHTML = '<button type="button" class="sr-lc-where" aria-label="Find my level"></button><button type="button" class="sr-lc-play">▶ Play</button>';
      chip.querySelector('.sr-lc-where').addEventListener('click', findMe);
      chip.querySelector('.sr-lc-play').addEventListener('click', function () {
        var h = hereInfo(), ui = window.SugarRush && window.SugarRush.ui;
        if (!h || !ui || !ui.openLevel) return;
        try { if (ui.unlockAudio) ui.unlockAudio(); } catch (e) {}
        ui.openLevel(h.n);
      });
      map.appendChild(chip);
    }
    var h = hereInfo();
    chip.hidden = !h;
    if (!h) return;
    var card = document.getElementById('sr-country-card');
    var top = card && !card.hidden && card.offsetHeight ? card.offsetTop + card.offsetHeight + 8 : 140;
    var tv = top + 'px';
    if (chip.style.getPropertyValue('--sr-lc-top') !== tv) chip.style.setProperty('--sr-lc-top', tv);
    var html = '<b>Level ' + h.n + '</b><span>· ' + esc(h.place) + '</span>';
    var where = chip.querySelector('.sr-lc-where');
    if (where.dataset.key !== html) { where.dataset.key = html; where.innerHTML = html; }
    chip.querySelector('.sr-lc-play').setAttribute('aria-label', 'Play level ' + h.n + ', ' + h.place);
    var fb = document.getElementById('sr-findme-btn');
    if (!fb) {
      fb = document.createElement('button');
      fb.type = 'button';
      fb.id = 'sr-findme-btn';
      fb.className = 'sr-findme-btn';
      fb.textContent = '◎ Find me';
      fb.setAttribute('aria-label', 'Find me: show my level on the map');
      fb.addEventListener('click', findMe);
      map.appendChild(fb);
    }
  }

  var wasOnMap = false;
  function openOnMyLevel() {
    var on = document.body.classList.contains('onmap');
    if (on && !wasOnMap && currentCountry()) {
      picked = currentCountry();
      lastHere = picked;
      var stage = document.getElementById('mapstage');
      if (stage) stage.dataset.framed = '';
    }
    wasOnMap = on;
  }

  function gotoCountry(c) {
    if (!c || c === WORLD) {
      if (typeof sgOpen === 'function' && document.getElementById('sr-saga')) { sgOpen(''); return; }
      picked = currentCountry() || countryList()[0] || '';
      var stW = document.getElementById('mapstage');
      if (stW) stW.dataset.framed = '';
      frameCountry(picked); showCard(); syncNav();
      return;
    }
    if (c && c !== WORLD && typeof sgOpen === 'function' && document.getElementById('sr-saga')) { sgOpen(c); return; } // 1.9.563 world globe unhooked: go straight to the road map
    picked = c;
    var stage = document.getElementById('mapstage');
    if (stage) stage.dataset.framed = '';
    frameCountry(picked);
    showCard();
    syncNav();
  }

  function syncNav() {
    var map = document.getElementById('map');
    if (!map) return;
    var nav = document.getElementById('sr-nav');
    if (!nav) {
      nav = document.createElement('div');
      nav.id = 'sr-nav';
      nav.className = 'sr-nav';
      nav.innerHTML = '<button type="button" id="sr-prev" aria-label="Previous country">‹</button><span></span><button type="button" id="sr-next" aria-label="Next country">›</button>';
      nav.querySelector('#sr-prev').addEventListener('click', function () { stepCountry(-1); });
      nav.querySelector('#sr-next').addEventListener('click', function () { stepCountry(1); });
      map.appendChild(nav);
    }
    var wb = document.getElementById('sr-world-btn');
    if (wb) wb.style.display = 'none';
    var inWorld = ensurePicked() === WORLD;
    var list = countryList();
    var country = ensurePicked();
    var i = list.indexOf(country);
    nav.querySelector('#sr-prev').disabled = !inWorld && i <= 0;
    nav.querySelector('#sr-next').disabled = !inWorld && (i < 0 || i >= list.length - 1);
    if (nav.dataset.country !== country) {
      nav.dataset.country = country;
      nav.querySelector('span').innerHTML = (inWorld ? 'World map' : (country || 'Country')) ;
    }
    nav.style.display = document.body.classList.contains('onmap') ? '' : 'none';
  }

  function showCard() {
    var map = document.getElementById('map');
    if (!map) return;
    var card = document.getElementById('sr-country-card');
    if (!card) {
      card = document.createElement('div');
      card.id = 'sr-country-card';
      card.className = 'sr-country-card';
      card.hidden = true;
      card.innerHTML = '<b class="sr-cname"></b><div class="sr-bits"></div>';
      map.appendChild(card);
    }
    var country = ensurePicked();
    if (!country || !document.body.classList.contains('onmap')) {
      card.hidden = true;
      return;
    }
    if (card.dataset.country === country) {
      card.hidden = false;
      return;
    }
    var pair = country === WORLD
      ? ['🌏', [['🗺️', countryList().length + ' countries'], ['📍', document.querySelectorAll('.stops .lv').length + ' stops'], ['⭐', document.querySelectorAll('.stops .lv.done').length + ' cleared']]]
      : info(country);
    card.dataset.country = country;
    card.querySelector('.sr-cname').textContent = country === WORLD ? 'World tour' : country;
    card.querySelector('.sr-bits').innerHTML = pair[1].map(function (bit) {
      return '<div class="sr-bit"><i aria-hidden="true">' + bit[0] + '</i><span>' + bit[1] + '</span></div>';
    }).join('');
    card.hidden = false;
  }

  function svgNode(markup) {
    var doc = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">' + markup + '</svg>', 'image/svg+xml');
    return doc.documentElement.firstElementChild;
  }

  function carBits() {
    return '<rect class="sr-car-bit" x="-14" y="-6" width="28" height="13" rx="4" fill="#e23b4a" stroke="#fff" stroke-width="1.4"/>' +
      '<rect class="sr-car-bit" x="-8" y="-11" width="16" height="7" rx="2.5" fill="#7ec8ff" stroke="#fff" stroke-width="1"/>' +
      '<circle class="sr-car-bit" cx="-7" cy="7" r="3.2" fill="#243044"/>' +
      '<circle class="sr-car-bit" cx="8" cy="7" r="3.2" fill="#243044"/>';
  }

  function rememberPlane(plane) {
    if (plane.dataset.planePath) return;
    var path = plane.querySelector('path');
    if (path) plane.dataset.planePath = path.outerHTML;
  }

  function setMode(plane, car) {
    rememberPlane(plane);
    var bits = plane.querySelectorAll('.sr-car-bit');
    var path = plane.querySelector('path');
    if (car) {
      if (path) path.setAttribute('display', 'none');
      if (!bits.length) {
        var wrapped = svgNode('<g>' + carBits() + '</g>');
        while (wrapped && wrapped.firstChild) plane.appendChild(wrapped.firstChild);
      } else {
        bits.forEach(function (bit) { bit.removeAttribute('display'); });
      }
      plane.dataset.mode = 'car';
    } else {
      plane.querySelectorAll('.sr-car-bit').forEach(function (bit) { bit.remove(); });
      if (path) path.removeAttribute('display');
      else if (plane.dataset.planePath) plane.insertAdjacentHTML('beforeend', plane.dataset.planePath);
      plane.dataset.mode = 'plane';
    }
  }

  function sameCountryTrip() {
    var here = document.querySelector('.stops .lv.here');
    if (!here) return false;
    var n = parseInt(here.dataset.n, 10);
    if (!n || n < 2) return false;
    var prev = document.querySelector('.stops .lv[data-n="' + (n - 1) + '"]');
    if (!prev) return false;
    var a = (here.dataset.country || '').trim().toLowerCase();
    var b = (prev.dataset.country || '').trim().toLowerCase();
    return !!(a && b && a === b);
  }

  function syncTravel() {
    var plane = document.getElementById('sr-travel-plane');
    if (!plane) return;
    var shown = plane.getAttribute('display') !== 'none';
    if (!shown) {
      if (plane.dataset.mode === 'car') setMode(plane, false);
      return;
    }
    setMode(plane, sameCountryTrip());
  }

  function zoomScene(car) {
    var ride = car
      ? '<g class="sr-ride"><rect x="0" y="0" width="54" height="26" rx="8" fill="#e23b4a" stroke="#fff" stroke-width="2"/><rect x="10" y="-10" width="28" height="14" rx="5" fill="#7ec8ff" stroke="#fff" stroke-width="1.5"/><circle cx="12" cy="26" r="7" fill="#243044"/><circle cx="42" cy="26" r="7" fill="#243044"/></g>'
      : '<g class="sr-fly"><path d="M28 4 L34 16 L52 22 L52 26 L34 24 L32 36 L40 40 L40 44 L28 40 L16 44 L16 40 L24 36 L22 24 L4 26 L4 22 L22 16 Z" fill="#fff" stroke="#2878c8" stroke-width="2"/><ellipse cx="28" cy="24" rx="8" ry="4" fill="#7ec8ff"/></g>';
    return '<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="srzsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8eecf6"/><stop offset="1" stop-color="#b7f3e4"/></linearGradient></defs>' +
      '<rect width="360" height="640" fill="url(#srzsea)"/>' +
      '<path d="M0 210 C 80 190 140 230 220 200 C 280 180 320 210 360 190 L360 640 L0 640 Z" fill="#d7f4ea" opacity=".7"/>' +
      '<path d="M-10 250 C 70 220 120 280 190 250 C 250 226 300 270 370 240 L370 640 L-10 640 Z" fill="#cfead8" stroke="#fff" stroke-width="8"/>' +
      '<path d="M-10 430 C 40 390 90 450 150 410 C 210 372 250 430 310 400 C 340 388 370 410 380 400" fill="none" stroke="#f48fb1" stroke-width="16" stroke-linecap="round"/>' +
      '<path d="M-10 430 C 40 390 90 450 150 410 C 210 372 250 430 310 400 C 340 388 370 410 380 400" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 10" opacity=".8"/>' +
      '<circle cx="300" cy="392" r="16" fill="#fff" stroke="#f0c14b" stroke-width="4"/>' +
      '<circle cx="300" cy="392" r="28" fill="none" stroke="#ffe08a" stroke-width="6" opacity=".7"/>' +
      '<ellipse cx="70" cy="90" rx="34" ry="16" fill="#fff" opacity=".85"/>' +
      '<ellipse cx="250" cy="70" rx="40" ry="18" fill="#fff" opacity=".8"/>' +
      ride +
      '</svg>';
  }

  function syncZoom() {
    var map = document.getElementById('map');
    var stage = document.getElementById('mapstage');
    if (!map || !stage) return;
    var panel = document.getElementById('sr-zoom');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'sr-zoom';
      panel.className = 'sr-zoom';
      map.appendChild(panel);
    }
    var traveling = stage.classList.contains('travel-shot');
    if (!traveling) {
      panel.classList.remove('on');
      panel.dataset.mode = '';
      return;
    }
    var car = sameCountryTrip();
    var mode = car ? 'car' : 'plane';
    if (panel.dataset.mode === mode && panel.classList.contains('on')) return;
    panel.dataset.mode = mode;
    panel.innerHTML = zoomScene(car) +
      '<div class="sr-zoom-label">' + (car ? 'Driving' : 'Flying') + ' · ' +
      ((document.querySelector('.stops .lv.here') || {}).dataset || {}).country + '</div>';
    panel.classList.add('on');
  }

  var busy = false;
  function tick() {
    if (busy) return;
    busy = true;
    try { obs.disconnect(); } catch (e) {}
    try {
      injectStyle();
      decorate();
      openOnMyLevel();
      showCard();
      syncLevelChip();
      var stage = document.getElementById('mapstage');
      if (stage && stage.classList.contains('travel-shot')) {
        stage.dataset.wasTravel = '1';
      } else {
        if (stage && stage.dataset.wasTravel === '1') {
          stage.dataset.wasTravel = '';
          stage.dataset.framed = '';
        }
        frameCountry(ensurePicked());
      }
      bindPan();
      paintMap();
      syncRoute(ensurePicked());
      syncClouds();
      showCard();
      syncNav();
      fitMarkers();
      updateFocus();
      sgSync(); // 1.9.374 saga road
      if (placeOpen && !document.body.classList.contains('onmap')) hidePlace();
    } finally {
      busy = false;
      var root = document.getElementById('map');
      if (root) obs.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    }
  }

  document.addEventListener('click', function (e) {
    var stage = document.getElementById('mapstage');
    if (!stage || !stage.classList.contains('sr-world-view')) return;
    var lv = e.target && e.target.closest ? e.target.closest('.stops .lv') : null;
    if (!lv || !lv.dataset.country) return;
    e.preventDefault();
    e.stopPropagation();
    gotoCountry(lv.dataset.country);
  }, true);
  /* 1.9.374 Saga path: the level picker is now a Candy Crush-style road you scroll up. Each country is its own themed
     area (its landmarks, local colours, a ribbon banner and flag), level bubbles sit on a fruit road, and the
     world map stays one tap away. Off-screen areas are drawn only when they scroll near (95+ levels stay light). */
  var SG = { on: true, sig: '', W: 0, H: 0, vh: 0, segs: [], pts: [], side: [], samples: [], here: 0, hereCountry: '', flying: false, shown: false, rendered: {}, raf: 0, hopFrom: 0, glide: 0 };
  var SG_SP = 135, SG_GAP = 150, SG_TOP = 250, SG_BOT = 210, SG_HX = 130, SG_AX = 90, SG_LX = 150; // r4: SG_AX arch gap, SG_LX loop gap // SG_HX 1.9.499: extra road length where it climbs over a hill
  var SG_FLAG = { 'New Zealand': 'NZ', 'Cook Islands': 'CK', Tonga: 'TO', Samoa: 'WS', Australia: 'AU', 'Papua New Guinea': 'PG', 'Solomon Islands': 'SB', Vanuatu: 'VU', Fiji: 'FJ', 'New Caledonia': 'NC',
    Indonesia: 'ID', Vietnam: 'VN', Malaysia: 'MY', Thailand: 'TH', Myanmar: 'MM', India: 'IN', Nepal: 'NP', Bangladesh: 'BD', 'Sri Lanka': 'LK', Singapore: 'SG', Cambodia: 'KH', Philippines: 'PH', Laos: 'LA',
    Bhutan: 'BT', Pakistan: 'PK', Afghanistan: 'AF', Iran: 'IR', Uzbekistan: 'UZ', Kazakhstan: 'KZ', China: 'CN', Taiwan: 'TW', Japan: 'JP', 'South Korea': 'KR', Palau: 'PW', 'Federated States of Micronesia': 'FM',
    'Marshall Islands': 'MH', Nauru: 'NR', Kiribati: 'KI', Russia: 'RU', Mongolia: 'MN', Kyrgyzstan: 'KG', Oman: 'OM', 'United Arab Emirates': 'AE', 'Saudi Arabia': 'SA', Tuvalu: 'TV', Niue: 'NU', 'Timor-Leste': 'TL', Brunei: 'BN',
    Maldives: 'MV', 'North Korea': 'KP', Tajikistan: 'TJ', Turkmenistan: 'TM', Qatar: 'QA', Kuwait: 'KW', Bahrain: 'BH', Yemen: 'YE', Jordan: 'JO', Iraq: 'IQ', 'Timor-Leste': 'TL' };
  function sgFlag(c) { var k = SG_FLAG[c]; if (!k) return info(c)[0]; return String.fromCodePoint(0x1F1E6 + k.charCodeAt(0) - 65, 0x1F1E6 + k.charCodeAt(1) - 65); }
  /* Area palettes: ground top/bottom, ground speckle, leaf colours, accent (lamp glow, roofs), water. */
  var SG_THEMES = {
    meadow: { g: ['#b6ef7a', '#8edc4e'], dot: '#5cb82a', leaf: ['#2aa83a', '#3ec24c', '#1f9e3a'], fluff: ['#ff8c1a', '#ffd000', '#e8360e'], roof: ['#ff8c1a', '#ffd000', '#2aa83a'], wall: '#fff6e9', water: '#4eb8e8', kinds: ['tree', 'tree', 'cotton', 'house', 'lamp', 'sheep', 'flower', 'hill', 'pond', 'bear'], label: 'Green hills' },
    reef: { g: ['#c3f1f3', '#98e3ed'], dot: '#f6e7b8', leaf: ['#3fbf8f', '#5ad1a0', '#2fae7f'], fluff: ['#ffb6d0', '#ffe08a'], roof: ['#ffa94d', '#ff7fae', '#35c3c8'], wall: '#fff3dc', water: '#6fd5ee', kinds: ['palm', 'palm', 'flower', 'hut', 'lamp', 'pond', 'shell', 'cotton', 'bear'], label: 'Island lagoons' },
    jungle: { g: ['#c3ecab', '#9fdc8e'], dot: '#86cc7a', leaf: ['#2fa65c', '#4cbf6a', '#259453'], fluff: ['#ffb3c9', '#ffd27a'], roof: ['#ff8a5c', '#e05aa0', '#ffc145'], wall: '#fff3e0', water: '#7fd3ea', kinds: ['palm', 'tree', 'tree', 'cotton', 'hut', 'lamp', 'flower', 'pond', 'bear'], label: 'Jungle trail' },
    desert: { g: ['#ffeec2', '#fcdc98'], dot: '#f1c97a', leaf: ['#5cb55e', '#7cc76a', '#4aa257'], fluff: ['#ffc0d6', '#ffd7a0'], roof: ['#3fb6c4', '#ff8fae', '#ffb347'], wall: '#fff4df', water: '#7fd6ec', kinds: ['palm', 'dune', 'dune', 'cactus', 'house', 'lamp', 'flower', 'bear'], label: 'Golden sands' },
    snow: { g: ['#f4f9ff', '#dfeefe'], dot: '#cfe2fa', leaf: ['#3f9f7a', '#57b58b', '#2f8c6a'], fluff: ['#ffd1e4', '#cfe0ff'], roof: ['#ff7f9e', '#7d8cff', '#ffb347'], wall: '#ffffff', water: '#9fd8f5', kinds: ['pine', 'pine', 'snowman', 'house', 'lamp', 'mtn', 'mtn', 'bear'], label: 'Snowy steppe' },
    blossom: { g: ['#d4f5b5', '#b7e89a'], dot: '#9fd884', leaf: ['#5cc07a', '#77cf86', '#4cab6c'], fluff: ['#ff8c1a', '#ffd000', '#e8360e'], roof: ['#ff8c1a', '#2aa83a', '#ffd000'], wall: '#fffaf3', water: '#4eb8e8', kinds: ['cotton', 'cotton', 'tree', 'house', 'lamp', 'pond', 'flower', 'bear'], label: 'Orchard lanes' },
    outback: { g: ['#ffe2c4', '#fbc999'], dot: '#f0b47e', leaf: ['#7cb85a', '#93c96b', '#64a44f'], fluff: ['#ffb6cc', '#ffd89a'], roof: ['#ff7f6e', '#35b9c9', '#ffb347'], wall: '#fff3e2', water: '#7fd6ec', kinds: ['tree', 'tree', 'rock', 'roo', 'house', 'lamp', 'flower', 'bear'], label: 'Sunny outback' },
    spice: { g: ['#efe4ff', '#ddcffb'], dot: '#cdbcf5', leaf: ['#4cb873', '#6ccb83', '#3aa463'], fluff: ['#ffb0cf', '#ffd27e', '#c9b6ff'], roof: ['#ff7fae', '#ffb347', '#35c3c8'], wall: '#fff6ea', water: '#90d9f2', kinds: ['cotton', 'tree', 'house', 'lamp', 'mtn', 'flower', 'pond', 'bear'], label: 'Spice hills' }
  };
  var SG_THEME_OF = { 'New Zealand': 'meadow', Australia: 'outback', 'Papua New Guinea': 'jungle', Indonesia: 'jungle', Vietnam: 'jungle', Malaysia: 'jungle', Thailand: 'jungle', Myanmar: 'jungle', Cambodia: 'jungle', Laos: 'jungle',
    Philippines: 'jungle', Singapore: 'jungle', Bangladesh: 'jungle', 'Sri Lanka': 'jungle', India: 'spice', Nepal: 'spice', Bhutan: 'spice', Pakistan: 'desert', Afghanistan: 'desert', Iran: 'desert', Uzbekistan: 'desert',
    Oman: 'desert', 'United Arab Emirates': 'desert', 'Saudi Arabia': 'desert', Iraq: 'desert', Yemen: 'desert', Turkmenistan: 'desert', Tajikistan: 'snow', Maldives: 'reef', 'Timor-Leste': 'jungle', Qatar: 'desert', Kuwait: 'desert', Bahrain: 'desert', Jordan: 'desert', Brunei: 'jungle', Azerbaijan: 'desert', Georgia: 'meadow', Armenia: 'spice', Turkey: 'spice', Cyprus: 'reef', Lebanon: 'meadow', Egypt: 'desert', Greece: 'reef', Italy: 'meadow', Switzerland: 'snow', France: 'blossom', Spain: 'spice', Portugal: 'reef', Morocco: 'desert', Kazakhstan: 'snow', Kyrgyzstan: 'snow', Mongolia: 'snow', Russia: 'snow', China: 'blossom', Taiwan: 'blossom', Japan: 'blossom', 'South Korea': 'blossom' };
  /* 1.9.590 Flags and area colours for the new countries on levels 235-264 (Hong Kong to Brazil). */
  Object.assign(SG_FLAG, { 'Hong Kong': 'HK', Macau: 'MO', Hawaii: 'US', Mexico: 'MX', Cuba: 'CU', Jamaica: 'JM', 'Dominican Republic': 'DO', 'Puerto Rico': 'PR', Colombia: 'CO', Ecuador: 'EC', Peru: 'PE', Bolivia: 'BO', Chile: 'CL', Argentina: 'AR', Uruguay: 'UY', Paraguay: 'PY', Brazil: 'BR' });
  Object.assign(SG_THEME_OF, { 'Hong Kong': 'blossom', Macau: 'blossom', Hawaii: 'reef', Mexico: 'desert', Cuba: 'reef', Jamaica: 'reef', 'Dominican Republic': 'reef', 'Puerto Rico': 'reef', Colombia: 'jungle', Ecuador: 'jungle', Peru: 'spice', Bolivia: 'snow', Chile: 'meadow', Argentina: 'meadow', Uruguay: 'meadow', Paraguay: 'jungle', Brazil: 'jungle' });
  function sgTheme(c) { return SG_THEMES[SG_THEME_OF[c] || 'reef']; }
  function sgHash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function f1(v) { return (Math.round(v * 10) / 10).toString(); }
  function sgReduce() { return reduceMotion(); }

  /* ---- decor art: small cartoon pieces drawn around (0,0) = their base, about 40-60 units tall ---- */
  var SG_OL = '#7a5a6e';
  function so(f, w) { return ' fill="' + f + '" stroke="' + SG_OL + '" stroke-width="' + (w || 1.6) + '" stroke-linejoin="round" stroke-linecap="round"'; }
  var SG_ART_URL = {
    tree: 'img/sugar-rush/scenery-tree-b4a4a797.webp',
    cotton: 'img/sugar-rush/scenery-tree-b4a4a797.webp',
    palm: 'img/sugar-rush/scenery-tree-b4a4a797.webp',
    pine: 'img/sugar-rush/scenery-tree-b4a4a797.webp',
    house: 'img/sugar-rush/scenery-house-b59f2335.webp',
    hut: 'img/sugar-rush/scenery-house-b59f2335.webp'
  };
  var SG_ART = {
    tree: function (T, r) { var c = T.leaf[r() * T.leaf.length | 0]; return '<path d="M-3 0 L-2 -20 L2 -20 L3 0 Z"' + so('#8a5520') + '/><circle cx="0" cy="-32" r="17"' + so(c) + '/><circle cx="-6" cy="-37" r="5" fill="#fff" opacity=".28"/><circle cx="7" cy="-28" r="3.1" fill="#e8360e"/><circle cx="-8" cy="-24" r="2.8" fill="#ff8c1a"/><circle cx="2" cy="-36" r="2.6" fill="#ffd000"/>'; },
    cotton: function (T, r) { var c = T.leaf[r() * T.leaf.length | 0]; return '<path d="M-2.5 0 L-2 -18 L2 -18 L2.5 0 Z"' + so('#8a5520') + '/><circle cx="0" cy="-32" r="18"' + so(c) + '/><circle cx="-8" cy="-28" r="3.2" fill="#e8360e"/><circle cx="7" cy="-34" r="3.2" fill="#ff8c1a"/><circle cx="2" cy="-24" r="3" fill="#ffd000"/><circle cx="-4" cy="-38" r="2.6" fill="#e8360e"/>'; },
    palm: function (T, r) { var c = T.leaf[r() * T.leaf.length | 0]; return '<path d="M-2 0 Q2 -20 6 -40 L9 -39 Q6 -20 3 0 Z"' + so('#c99566') + '/><path d="M7 -40 Q-8 -48 -20 -36 Q-6 -40 7 -38 Z M7 -40 Q22 -50 30 -36 Q18 -40 7 -38 Z M7 -41 Q0 -56 -12 -54 Q2 -50 7 -40 Z M7 -41 Q16 -58 26 -52 Q14 -50 7 -40 Z"' + so(c, 1.4) + '/><circle cx="5" cy="-38" r="2.6" fill="#a8653c"/><circle cx="9.5" cy="-37" r="2.6" fill="#a8653c"/>'; },
    pine: function (T, r) { var c = T.leaf[r() * T.leaf.length | 0]; return '<rect x="-3" y="-8" width="6" height="8"' + so('#b07a55') + '/><path d="M0 -50 L14 -26 L7 -26 L18 -8 L-18 -8 L-7 -26 L-14 -26 Z"' + so(c) + '/><path d="M0 -50 L7 -38 Q0 -35 -7 -38 Z M-7 -26 Q0 -22 7 -26 L10 -21 Q0 -17 -10 -21 Z" fill="#fff"/>'; },
    house: function (T, r) { return '<rect x="-18" y="-16" width="36" height="16" rx="1"' + so('#f0d6a0') + '/><path d="M-22 -16 L0 -32 L22 -16 Z"' + so('#ff8c1a') + '/><rect x="-18" y="-16" width="36" height="4" fill="#2aa83a"/><circle cx="-8" cy="-6" r="4"' + so('#e8360e') + '/><circle cx="0" cy="-5" r="4"' + so('#ff8c1a') + '/><circle cx="8" cy="-6" r="3.5"' + so('#ffd000') + '/>'; },
    hut: function (T, r) { var rf = T.roof[r() * T.roof.length | 0]; return '<rect x="-13" y="-18" width="26" height="18" rx="2"' + so('#f6dcae') + '/><path d="M-20 -16 L0 -36 L20 -16 Z"' + so('#e3b35e') + '/><path d="M-14 -22 L14 -22 M-8 -28 L8 -28" stroke="#c98d3a" stroke-width="1.4"/><rect x="-4" y="-11" width="8" height="11" rx="1.5"' + so(rf, 1.2) + '/>'; },
    lamp: function (T, r) { return '<path d="M-1.8 0 L-1.8 -36 L1.8 -36 L1.8 0 Z"' + so('#8a5520') + '/><rect x="-7" y="-50" width="14" height="12" rx="2"' + so('#ffb347') + '/><path d="M-7 -50 L0 -56 L7 -50 Z"' + so('#2aa83a') + '/><circle class="sg-glow" cx="0" cy="-44" r="8" fill="#fff6a8" opacity=".4"/>'; },
    sheep: function () { return '<path d="M-9 0 L-9 -6 M9 0 L9 -6" stroke="#6a5560" stroke-width="2.4" stroke-linecap="round"/><path d="M-14 -10 C-18 -16 -12 -24 -5 -21 C-2 -27 8 -27 9 -20 C16 -21 18 -11 12 -8 C10 -3 -10 -3 -14 -10 Z"' + so('#fff') + '/><ellipse cx="15" cy="-15" rx="5" ry="6"' + so('#6a5560', 1.2) + '/><circle cx="16.5" cy="-16" r="1.1" fill="#fff"/>'; },
    roo: function () { return '<path d="M-14 0 Q-4 -2 2 -6 Q-10 -6 -14 0 Z"' + so('#d99a62', 1.2) + '/><ellipse cx="2" cy="-14" rx="8" ry="10"' + so('#e6aa6e') + '/><ellipse cx="7" cy="-29" rx="5" ry="5.5"' + so('#e6aa6e') + '/><path d="M5 -33 L4 -41 L8 -34 Z M8 -33 L10 -40 L11 -32 Z"' + so('#e6aa6e', 1.1) + '/><circle cx="9" cy="-29" r="1.1" fill="#4a3440"/><ellipse cx="3" cy="-11" rx="4" ry="5" fill="#f7d2a8"/>'; },
    flower: function (T, r) { var s = '', n = 3; for (var i = 0; i < n; i++) { var x = (i - 1) * 9, h = 8 + r() * 6, c = T.fluff[(r() * T.fluff.length) | 0]; s += '<path d="M' + x + ' 0 L' + x + ' ' + (-h) + '" stroke="#4aa85e" stroke-width="1.6"/><circle cx="' + x + '" cy="' + (-h - 3) + '" r="4.2"' + so(c, 1.1) + '/><circle cx="' + x + '" cy="' + (-h - 3) + '" r="1.6" fill="#ffd34d"/>'; } return s; },
    shell: function () { return '<path d="M-12 0 Q-12 -16 0 -18 Q12 -16 12 0 Z"' + so('#ffd0dc') + '/><path d="M0 -18 L0 0 M-6 -16 L-4 0 M6 -16 L4 0" stroke="#e8a0b6" stroke-width="1.3"/>'; },
    cactus: function (T) { return '<path d="M-4 0 L-4 -30 Q0 -36 4 -30 L4 0 Z M-4 -14 L-10 -14 L-10 -22 M4 -18 L10 -18 L10 -26"' + so(T.leaf[0], 1.6) + ' stroke-width="1.6"/><path d="M-10 -14 L-10 -24 Q-10 -27 -7.5 -26 L-7.5 -16 Z M10 -18 L10 -28 Q10 -31 7.5 -30 L7.5 -20 Z"' + so(T.leaf[0], 1.2) + '/><circle cx="0" cy="-33" r="2.6" fill="#ff7fae"/>'; },
    dune: function (T) { return '<path d="M-34 0 Q-14 -22 6 -10 Q18 -18 34 0 Z" fill="' + T.dot + '" opacity=".85"/><path d="M-22 -8 Q-12 -16 -2 -10" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/>'; },
    rock: function () { return '<path d="M-30 0 Q-28 -20 -12 -24 Q4 -28 18 -22 Q30 -16 30 0 Z"' + so('#e9895c') + '/><path d="M-18 -16 Q-6 -20 8 -18" fill="none" stroke="#fff" stroke-width="1.6" opacity=".45"/>'; },
    mtn: function (T) { return '<path d="M-36 0 L-10 -44 L2 -30 L12 -48 L38 0 Z"' + so('#b9c8f2') + '/><path d="M-10 -44 L-3 -32 L-8 -30 L-14 -36 Z M12 -48 L20 -34 L14 -32 L8 -36 L4 -34 Z" fill="#fff"/>'; },
    hill: function (T) { return '<path d="M-38 0 Q-20 -30 0 -28 Q22 -30 38 0 Z" fill="' + T.leaf[1] + '" opacity=".55"/><circle cx="-10" cy="-18" r="2.4" fill="#fff" opacity=".8"/><circle cx="12" cy="-14" r="2" fill="#ff7fae"/>'; },
    pond: function (T) { return '<ellipse cx="0" cy="-8" rx="32" ry="13"' + so(T.water, 1.4) + '/><ellipse cx="-8" cy="-11" rx="12" ry="3" fill="#fff" opacity=".55"/><g class="sg-ripple"><ellipse cx="10" cy="-6" rx="6" ry="2" fill="none" stroke="#fff" stroke-width="1.2" opacity=".8"/></g><circle cx="20" cy="-4" r="4" fill="#5cc46a" stroke="' + SG_OL + '" stroke-width="1"/>'; },
    snowman: function () { return '<circle cx="0" cy="-9" r="10"' + so('#fff') + '/><circle cx="0" cy="-25" r="7"' + so('#fff') + '/><path d="M0 -25 L7 -23 L0 -22 Z" fill="#ff9a3c"/><circle cx="-2.5" cy="-27" r="1" fill="#4a3440"/><circle cx="2" cy="-27.5" r="1" fill="#4a3440"/><path d="M-7 -19 Q0 -16 7 -19" stroke="#ff7fae" stroke-width="3" fill="none" stroke-linecap="round"/>'; },
    bear: function (T, r) { var c = ['#ff7fae', '#ffb347', '#7ed46e', '#8f8cff', '#4fc8e6'][r() * 5 | 0]; return '<g class="sg-bob"><ellipse cx="0" cy="-11" rx="10" ry="11"' + so(c) + '/><circle cx="0" cy="-27" r="8.5"' + so(c) + '/><circle cx="-6.5" cy="-34" r="3.4"' + so(c, 1.2) + '/><circle cx="6.5" cy="-34" r="3.4"' + so(c, 1.2) + '/><circle cx="-3" cy="-28" r="1.3" fill="#4a3440"/><circle cx="3" cy="-28" r="1.3" fill="#4a3440"/><path d="M-2.4 -24.5 Q0 -22.5 2.4 -24.5" stroke="#4a3440" stroke-width="1.1" fill="none" stroke-linecap="round"/><ellipse cx="-4" cy="-14" rx="3" ry="2" fill="#fff" opacity=".45"/></g>'; }
  };
  var SG_SIZE = { tree: [20, 54], cotton: [26, 52], palm: [30, 58], pine: [19, 52], house: [21, 42], hut: [21, 38], lamp: [10, 52], sheep: [20, 28], roo: [16, 42], flower: [14, 20], shell: [13, 19], cactus: [12, 36], dune: [35, 22], rock: [31, 28], mtn: [38, 50], hill: [38, 30], pond: [33, 22], snowman: [11, 34], bear: [11, 38] };

  /* ---- data: read the level pins sugar-rush.js draws, so stars / locks / the current stop stay exactly in step ---- */
  function sgRead() {
    var pins = Array.prototype.slice.call(document.querySelectorAll('#path .lv[data-n]'));
    var lv = [], side = [];
    pins.forEach(function (b) {
      var meta = b.querySelector('.meta'), nm = meta && meta.querySelector('b'), em = meta && meta.querySelector('em'), ci = meta && meta.querySelector('i.country');
      var d = { el: b, n: b.dataset.n, country: b.dataset.country || '', place: nm ? nm.textContent : '', name: em ? em.textContent : '', stars: b.querySelectorAll('.st .on').length,
        open: b.classList.contains('open') && !b.classList.contains('locked'), done: b.classList.contains('done'), here: b.classList.contains('here') || b.classList.contains('here-shop') || b.classList.contains('here-market'),
        hard: b.classList.contains('hard'), sarah: b.classList.contains('sarah'), icon: (b.querySelector('.pin .no') || {}).textContent || '', badge: (b.querySelector('.gotbadge') || {}).textContent || '', aria: b.getAttribute('aria-label') || '' };
      if (/^\d+$/.test(d.n)) { d.n = +d.n; lv.push(d); }
      else { d.parent = ci ? ci.textContent.replace(/^.*·\s*/, '').trim() : ''; side.push(d); }
    });
    lv.sort(function (a, b) { return a.n - b.n; });
    return { lv: lv, side: side };
  }
  function sgSig(data, W) {
    var s = W + '|';
    data.lv.forEach(function (d) { s += d.n + d.country.charAt(0) + (d.open ? 'o' : '') + (d.here ? 'h' : '') + d.stars + (d.badge ? 'b' : '') + ','; });
    data.side.forEach(function (d) { s += d.n + (d.open ? 'o' : '') + (d.done ? 'd' : '') + ','; });
    return s;
  }

  /* ---- layout: level 1 at the bottom, the road snakes upward; a banner gap opens at every border ---- */

  /* 1.9.523 3D road map: each country is a stack of 2:3 painted panels (Krea 3) that all share one perspective road
     template (same road shape on every tile), so the level pads sit on fixed template slots and line up with the art.
     Alternate panels are mirrored, the old candy SVG road, props, bunting gates and paint strips are not drawn. */
  var SG_PM = false; /* 1.9.543: back to the original 2D road map, fruit instead of sweets */
  var SG_PM_ART = {"afghanistan":"img/sugar-rush/map3d-afghanistan-6e308599.webp","armenia":"img/sugar-rush/map3d-armenia-a6ce5ceb.webp","australia":"img/sugar-rush/map3d-australia-c5877ff6.webp","azerbaijan":"img/sugar-rush/map3d-azerbaijan-791b9e89.webp","bahrain":"img/sugar-rush/map3d-bahrain-4d44bc50.webp","bangladesh":"img/sugar-rush/map3d-bangladesh-2cdb3741.webp","bhutan":"img/sugar-rush/map3d-bhutan-43ed3a02.webp","brunei":"img/sugar-rush/map3d-brunei-9512cd04.webp","cambodia":"img/sugar-rush/map3d-cambodia-8e5533be.webp","china-2":"img/sugar-rush/map3d-china-2-7dbc8b6a.webp","china":"img/sugar-rush/map3d-china-86af6352.webp","cook-islands":"img/sugar-rush/map3d-cook-islands-18442934.webp","cyprus":"img/sugar-rush/map3d-cyprus-d94c9166.webp","egypt":"img/sugar-rush/map3d-egypt-d4203db8.webp","fiji":"img/sugar-rush/map3d-fiji-dd5dc510.webp","france":"img/sugar-rush/map3d-france-b50aed2f.webp","generic":"img/sugar-rush/map3d-generic-965ee524.webp","georgia":"img/sugar-rush/map3d-georgia-26f7f4cf.webp","greece":"img/sugar-rush/map3d-greece-7bf6446c.webp","india":"img/sugar-rush/map3d-india-93c87eca.webp","indonesia":"img/sugar-rush/map3d-indonesia-dda62cd0.webp","iran":"img/sugar-rush/map3d-iran-c87064d9.webp","iraq":"img/sugar-rush/map3d-iraq-20ead8ae.webp","italy":"img/sugar-rush/map3d-italy-9bcf9165.webp","japan":"img/sugar-rush/map3d-japan-a091effa.webp","jordan":"img/sugar-rush/map3d-jordan-8d5e4b65.webp","kazakhstan":"img/sugar-rush/map3d-kazakhstan-fb18e452.webp","kiribati":"img/sugar-rush/map3d-kiribati-cc8e8378.webp","kuwait":"img/sugar-rush/map3d-kuwait-8873b292.webp","kyrgyzstan":"img/sugar-rush/map3d-kyrgyzstan-ca8da07a.webp","laos":"img/sugar-rush/map3d-laos-ea0d789a.webp","lebanon":"img/sugar-rush/map3d-lebanon-a289f382.webp","malaysia":"img/sugar-rush/map3d-malaysia-f409258e.webp","maldives":"img/sugar-rush/map3d-maldives-1584ca60.webp","marshall-islands":"img/sugar-rush/map3d-marshall-islands-f7320711.webp","micronesia":"img/sugar-rush/map3d-micronesia-0cf3603e.webp","mongolia":"img/sugar-rush/map3d-mongolia-9adf3579.webp","morocco":"img/sugar-rush/map3d-morocco-d51c4cc7.webp","myanmar":"img/sugar-rush/map3d-myanmar-5843b687.webp","nauru":"img/sugar-rush/map3d-nauru-46a8417a.webp","nepal":"img/sugar-rush/map3d-nepal-9221a15d.webp","new-caledonia":"img/sugar-rush/map3d-new-caledonia-07cc5383.webp","new-zealand":"img/sugar-rush/map3d-new-zealand-036fac97.webp","new-zealand-2":"img/sugar-rush/map3d-new-zealand-2-d10e540a.webp","oman":"img/sugar-rush/map3d-oman-4c10eae0.webp","pakistan":"img/sugar-rush/map3d-pakistan-aa641c08.webp","palau":"img/sugar-rush/map3d-palau-389e8492.webp","papua-new-guinea":"img/sugar-rush/map3d-papua-new-guinea-68d34382.webp","philippines":"img/sugar-rush/map3d-philippines-677b6421.webp","portugal":"img/sugar-rush/map3d-portugal-c4088d21.webp","qatar":"img/sugar-rush/map3d-qatar-6fda0c4b.webp","russia":"img/sugar-rush/map3d-russia-3251a593.webp","samoa":"img/sugar-rush/map3d-samoa-ef8dac9d.webp","saudi-arabia":"img/sugar-rush/map3d-saudi-arabia-06bfc94f.webp","singapore":"img/sugar-rush/map3d-singapore-e59ad083.webp","solomon-islands":"img/sugar-rush/map3d-solomon-islands-0958eebd.webp","south-korea":"img/sugar-rush/map3d-south-korea-68541f41.webp","spain":"img/sugar-rush/map3d-spain-1eeb62e6.webp","sri-lanka":"img/sugar-rush/map3d-sri-lanka-ab10691e.webp","switzerland":"img/sugar-rush/map3d-switzerland-56521219.webp","taiwan":"img/sugar-rush/map3d-taiwan-b46fa0b2.webp","tajikistan":"img/sugar-rush/map3d-tajikistan-f69e92f6.webp","thailand":"img/sugar-rush/map3d-thailand-0913f80f.webp","timor-leste":"img/sugar-rush/map3d-timor-leste-02015709.webp","tonga":"img/sugar-rush/map3d-tonga-1019b9f5.webp","turkey":"img/sugar-rush/map3d-turkey-f871078c.webp","turkmenistan":"img/sugar-rush/map3d-turkmenistan-a8756997.webp","uae":"img/sugar-rush/map3d-uae-a6ad2166.webp","uzbekistan":"img/sugar-rush/map3d-uzbekistan-e068995a.webp","vanuatu":"img/sugar-rush/map3d-vanuatu-64e63429.webp","vietnam":"img/sugar-rush/map3d-vietnam-ae760c5b.webp","yemen":"img/sugar-rush/map3d-yemen-d03dd9e4.webp"};
  var SG_PM_SLOT = [[0.4854, 0.835, 0.965], [0.6315, 0.655, 0.702], [0.4427, 0.525, 0.5], [0.4409, 0.43, 0.5]];
  var SG_PM_USE = { 1: [0], 2: [0, 2], 3: [0, 1, 2], 4: [0, 1, 2, 3] };
  /* 1.9.533 road links: a link picture sits at every join. Native tile = 832x1248 (PH). The link spans from this tile's row RB (0.93, wide road) down to the
     previous tile's row RA (0.40, thin road) plus a feather F at each end, so the road in the link is the same road as in both neighbours. */
  var SG_LK_RB = 1161, SG_LK_RA = 499, SG_LK_CC = 376, SG_LK_F = 130, SG_LK_G = (1161 - 499 + 376) / 1248;
  var SG_LK_ART = {"green0": "img/sugar-rush/link-green-0-e2344626.webp", "green1": "img/sugar-rush/link-green-1-79472737.webp", "tropical0": "img/sugar-rush/link-tropical-0-386a8a60.webp", "tropical1": "img/sugar-rush/link-tropical-1-41bbda37.webp", "desert0": "img/sugar-rush/link-desert-0-62178e49.webp", "desert1": "img/sugar-rush/link-desert-1-3c640d8e.webp", "alpine0": "img/sugar-rush/link-alpine-0-e4d2b1e6.webp", "alpine1": "img/sugar-rush/link-alpine-1-9515819d.webp"};
  var SG_LK_SEA = {"green":"img/sugar-rush/link-sea-green-0-b1b714d6.webp","tropical":"img/sugar-rush/link-sea-tropical-0-10ef7a67.webp"};
  var SG_LK_BR = {"green":"img/sugar-rush/link-bridge-green-0-e5f8dd13.webp","tropical":"img/sugar-rush/link-bridge-tropical-0-420ca54e.webp"};
  var SG_LK_CTR = [[386.5, 495], [393, 442], [448, 384], [507.5, 333], [528.5, 279], [493, 216], [377.5, 157], [336.5, 113], [438, 60]];
  var SG_LK_DES = { bahrain: 1, cyprus: 1, egypt: 1, iraq: 1, iran: 1, jordan: 1, kuwait: 1, lebanon: 1, morocco: 1, oman: 1, qatar: 1, 'saudi-arabia': 1, turkmenistan: 1, uae: 1, uzbekistan: 1, yemen: 1, afghanistan: 1, australia: 1 };
  var SG_LK_ALP = { switzerland: 1, nepal: 1, bhutan: 1, kyrgyzstan: 1, tajikistan: 1, mongolia: 1, kazakhstan: 1, russia: 1, georgia: 1, armenia: 1, azerbaijan: 1 };
  var SG_LK_TRO = { fiji: 1, 'cook-islands': 1, kiribati: 1, 'marshall-islands': 1, micronesia: 1, nauru: 1, palau: 1, 'papua-new-guinea': 1, samoa: 1, 'solomon-islands': 1, tonga: 1, vanuatu: 1, 'new-caledonia': 1, maldives: 1, 'timor-leste': 1, thailand: 1, cambodia: 1, laos: 1, myanmar: 1, vietnam: 1, malaysia: 1, singapore: 1, brunei: 1, indonesia: 1, philippines: 1, 'sri-lanka': 1, bangladesh: 1, india: 1 };
  Object.assign(SG_LK_TRO, { hawaii: 1, cuba: 1, jamaica: 1, 'dominican-republic': 1, 'puerto-rico': 1, colombia: 1, ecuador: 1, paraguay: 1, brazil: 1, 'hong-kong': 1, macau: 1 }); Object.assign(SG_LK_DES, { mexico: 1 }); Object.assign(SG_LK_ALP, { peru: 1, bolivia: 1 }); // 1.9.590
  var SG_LK_TV = {"afghanistan":["green","alpine"],"armenia":["alpine","green"],"australia":["alpine","alpine"],"azerbaijan":["green","alpine"],"bahrain":["tropical","desert"],"bangladesh":["desert","alpine"],"bhutan":["green","alpine"],"brunei":["green","alpine"],"cambodia":["alpine","green"],"china-2":["alpine","alpine"],"china":["green","alpine"],"cook-islands":["tropical","green"],"cyprus":["green","desert"],"egypt":["desert","desert"],"fiji":["tropical","tropical"],"france":["green","alpine"],"generic":["alpine","alpine"],"georgia":["alpine","alpine"],"greece":["tropical","desert"],"india":["alpine","desert"],"indonesia":["green","alpine"],"iran":["alpine","alpine"],"iraq":["desert","alpine"],"italy":["desert","desert"],"japan":["desert","alpine"],"jordan":["desert","tropical"],"kazakhstan":["desert","alpine"],"kiribati":["tropical","tropical"],"kuwait":["green","green"],"kyrgyzstan":["tropical","green"],"laos":["green","green"],"lebanon":["tropical","desert"],"malaysia":["alpine","alpine"],"maldives":["tropical","green"],"marshall-islands":["tropical","tropical"],"micronesia":["green","alpine"],"mongolia":["desert","green"],"morocco":["desert","alpine"],"myanmar":["green","alpine"],"nauru":["tropical","alpine"],"nepal":["alpine","alpine"],"new-caledonia":["green","alpine"],"new-zealand":["green","alpine"],"new-zealand-2":["green","green"],"oman":["desert","desert"],"pakistan":["green","alpine"],"palau":["tropical","green"],"papua-new-guinea":["green","alpine"],"philippines":["tropical","alpine"],"portugal":["green","alpine"],"qatar":["desert","tropical"],"russia":["desert","alpine"],"samoa":["green","green"],"saudi-arabia":["desert","desert"],"singapore":["alpine","green"],"solomon-islands":["tropical","green"],"south-korea":["tropical","desert"],"spain":["alpine","alpine"],"sri-lanka":["green","alpine"],"switzerland":["green","alpine"],"taiwan":["green","green"],"tajikistan":["tropical","alpine"],"thailand":["green","alpine"],"timor-leste":["green","alpine"],"tonga":["tropical","green"],"turkey":["desert","alpine"],"turkmenistan":["desert","desert"],"uae":["desert","desert"],"uzbekistan":["desert","desert"],"vanuatu":["green","green"],"vietnam":["green","alpine"],"yemen":["alpine","alpine"]};
  function sgLkKey(src) { var m = /map3d-(.+)-[0-9a-f]{8}\.webp/.exec(src || ''); return m ? m[1] : 'generic'; }
  function sgLkVar(c) { var k = sgPmKey(c); return SG_LK_DES[k] ? 'desert' : SG_LK_ALP[k] ? 'alpine' : SG_LK_TRO[k] ? 'tropical' : 'green'; }
  /* road centre line through a link, from the previous tile's top (t=1) up to this tile's bottom (t=0); x in 0..W */
  function sgLkRoad(lk, W) {
    var pts = [], i, n = SG_LK_CTR.length - 1, g1 = lk.g === 1;
    for (i = n; i >= 0; i--) {
      var t = i / n, c = SG_LK_CTR[i][0] + (g1 ? 60 * (1 - t) : 0), w = SG_LK_CTR[i][1];
      if (lk.m) c = 832 - c;
      pts.push({ x: c / 832 * W, t: t, k: clamp(0.34 + (w - 60) / 435 * 0.66, 0.34, 1.0) });
    }
    return pts;
  }
  var SG_PM_BAND = 92, SG_PM_TOPX = 230, SG_PM_GEN = 0, SG_PM_OV = 0.375; // overlap = sky height: the next picture's road starts at this one's horizon
  function sgPmKey(c) { return ({ 'Federated States of Micronesia': 'micronesia', 'United Arab Emirates': 'uae' })[c] || String(c).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function sgPmArt(c, j) {
    var k = sgPmKey(c), v = [k];
    if (SG_PM_ART[k + '-2']) v.push(k + '-2');
    var src = SG_PM_ART[v[j % v.length]];
    if (!src) { src = SG_PM_ART.generic; return { src: src, flip: (SG_PM_GEN++) % 2 === 1 }; }
    return { src: src, flip: Math.floor(j / v.length) % 2 === 1 };
  }
  function sgPmLayout(data, W) {
    var segs = [], cur = null;
    data.lv.forEach(function (d, k) {
      if (!cur || cur.country !== d.country) { cur = { country: d.country, lv: [], i: segs.length }; segs.push(cur); }
      cur.lv.push(k);
    });
    var PH = Math.round(W * 1.5), pts = [], yb = 0, G = Math.round(PH * SG_LK_G), OV = PH - G;
    SG_PM_GEN = 0;
    segs.forEach(function (s, si) {
      s.bot = yb; s.banner = yb + (si === 0 ? 30 : 0);
      var n = s.lv.length, np = Math.ceil(n / 4), per = [], left = n, idx = 0, j;
      for (j = 0; j < np; j++) { var c = Math.ceil(left / (np - j)); per.push(c); left -= c; }
      s.panels = [];
      per.forEach(function (c, j2) {
        var a = sgPmArt(s.country, j2), pb = yb;
        s.panels.push({ yb: pb, src: a.src, flip: a.flip, jn: !(si === 0 && j2 === 0), country: s.country });
        SG_PM_USE[c].forEach(function (sl) {
          var Q = SG_PM_SLOT[sl], k = s.lv[idx++], x = a.flip ? 1 - Q[0] : Q[0];
          pts[k] = { yb: pb + (1 - Q[1]) * PH, x: Math.round(x * W), d: data.lv[k], k: k, s: si, sc: Math.max(0.64, Q[2]), pi: s.panels.length - 1, ny: Q[1] };
        });
        yb += G;
      });
      s.top = yb;
    });
    var gp = null;
    segs.forEach(function (s) { s.panels.forEach(function (p) { if (gp) p.lk = { g: !!gp.flip === !!p.flip ? 0 : 1, m: !!gp.flip, vA: (SG_LK_TV[sgLkKey(gp.src)] || ['green'])[0], vB: (SG_LK_TV[sgLkKey(p.src)] || ['green', 'green'])[1], a: gp }; gp = p; }); });
    (function () {
      var gap = 0, need = 3;
      segs.forEach(function (s) { s.panels.forEach(function (p) {
        if (!p.lk) return;
        gap++;
        var va = sgLkVar(p.lk.a.country), vb = sgLkVar(p.country), kind = (va === vb && (va === 'green' || va === 'tropical')) ? va : '';
        if (kind && p.lk.g === 0 && SG_LK_BR[kind] && gap >= need) { p.lk.br = kind; gap = 0; need = need === 3 ? 4 : 3; }
      }); });
    })();
    segs.forEach(function (s) { s.panels.forEach(function (p) {
      if (!p.lk || !p.lk.a || p.lk.a.country === p.country) return;
      var va = sgLkVar(p.lk.a.country), vb = sgLkVar(p.country);
      p.lk.sea = (va === 'tropical' || vb === 'tropical') ? 'tropical' : 'green';
      p.lk.br = '';
    }); });
    if (gp) gp.last = true;
    var H = yb + OV + SG_PM_TOPX;
    if (segs.length) segs[segs.length - 1].top = H;
    pts.forEach(function (p) { p.y = H - p.yb; });
    segs.forEach(function (s) { s.y0 = H - s.top; s.y1 = H - s.bot; s.bannerY = H - s.banner; s.first = data.lv[s.lv[0]].n; s.last = data.lv[s.lv[s.lv.length - 1]].n; s.panels.forEach(function (p) { p.y = H - p.yb - PH; }); });
    var side = [];
    data.side.forEach(function (d) {
      var par = null;
      pts.forEach(function (p) { if (!par && d.parent && p.d.place.toLowerCase() === d.parent.toLowerCase()) par = p; });
      if (!par) pts.forEach(function (p) { if (!par && p.d.country === d.country && p.d.place.toLowerCase().indexOf(d.parent.toLowerCase()) >= 0) par = p; });
      if (!par) return;
      var dir = par.x < W / 2 ? 1 : -1;
      side.push({ d: d, par: par, x: clamp(par.x + dir * 128, 42, W - 42), y: par.y - 18, s: par.s });
    });
    segs.forEach(function (s, si) { var q = si > 0 ? segs[si - 1].panels[segs[si - 1].panels.length - 1] : null; s.bside = q && q.flip ? 'l' : 'r'; });
    return { segs: segs, pts: pts, side: side, samples: [], H: H, PH: PH };
  }
  /* 1.9.526 calm sky motion (1.9.528: no kites, sparse balloons): CSS-only sprites, kept off the road and pads, pointer-events none */
  var SG_FX_ART = {"balloonA":"img/sugar-rush/fx-balloon-a-4af17be8.webp","balloonB":"img/sugar-rush/fx-balloon-b-94e5efda.webp","bird":"img/sugar-rush/fx-bird-cf3b5a20.webp","butterfly":"img/sugar-rush/fx-butterfly-c23c612d.webp","cloud":"img/sugar-rush/fx-cloud-99d84777.webp","lantern":"img/sugar-rush/fx-lantern-86ed190a.webp","gull":"img/sugar-rush/fx-gull-9290e31d.webp"};
  var SG_FX_LANTERN = { Japan: 1, China: 1, Taiwan: 1, 'South Korea': 1, Vietnam: 1, Thailand: 1, Cambodia: 1, Laos: 1, Myanmar: 1, Singapore: 1, Bhutan: 1 };
  function sgPmFxItem(kind, cls, left, top, w, r) {
    var d = (cls.indexOf('fly') >= 0 ? 18 + r() * 12 : cls.indexOf('cloud') >= 0 ? 70 + r() * 40 : cls.indexOf('lantern') >= 0 ? 80 + r() * 30 : cls.indexOf('balloon') >= 0 ? 110 + r() * 40 : cls.indexOf('flutter') >= 0 ? 6 + r() * 4 : 55 + r() * 30);
    return '<span class="sg-fx ' + cls + '" style="left:' + f1(left) + '%;top:' + f1(top) + '%;width:' + f1(w) + '%;--d:' + f1(d) + 's;--delay:-' + f1(r() * 24) + 's"><i><img src="' + SG_FX_ART[kind] + '" alt="" decoding="async"></i></span>';
  }
  function sgPmGIdx(s, j) {
    var n = 0;
    for (var i = 0; i < s.i; i++) n += (SG.segs[i].panels || []).length;
    return n + j;
  }
  function sgPmFx(s, p, j, PH) {
    var r = v2rng(sgHash(s.country + ':fx:' + j)), reduce = typeof sgReduce === 'function' && sgReduce(), t = p.y - s.y0, html = '', leftSky = r() < .5;
    html += sgPmFxItem('cloud', 'sg-fx-cloud', leftSky ? 4 + r() * 16 : 62 + r() * 16, 2 + r() * 8, 20 + r() * 10, r);
    // 1.9.528: no kites; balloons only on every 3rd panel overall and only about half of those (at most one per screen), smaller and slower
    var g = sgPmGIdx(s, j), rb = r(), bx = leftSky ? 66 + r() * 16 : 3 + r() * 16, by = 4 + r() * 10, bw = r();
    if (SG_FX_LANTERN[s.country]) html += sgPmFxItem('lantern', 'sg-fx-lantern', bx, by, 10 + bw * 5, r);
    else if (g % 3 === 1 && rb < .5) html += sgPmFxItem(rb < .25 ? 'balloonA' : 'balloonB', 'sg-fx-balloon', bx, by, 6 + bw * 2, r);
    if (!reduce) {
      var coastal = SG_COAST[s.country] || /Island|Fiji|Maldives|Palau|Nauru|Kiribati|Micronesia|Marshall|Samoa|Tonga|Cook|Caledonia|Timor|Philippines|Indonesia|Greece|Italy|Spain|Portugal|Morocco|Egypt|Cyprus|Lebanon|Oman|Qatar|Kuwait|Bahrain|Malaysia|Singapore|Taiwan|Japan/.test(s.country);
      var fly = coastal ? 'gull' : 'bird', flip = r() < .5;
      html += sgPmFxItem(fly, 'sg-fx-fly' + (flip ? ' f' : ''), flip ? 70 : 0, 5 + r() * 14, 8 + r() * 3, r);
      if (r() < .75) html += sgPmFxItem('butterfly', 'sg-fx-flutter', r() < .5 ? 2 + r() * 10 : 84 + r() * 8, 40 + r() * 18, 5.5 + r() * 2, r);
    }
    return '<div class="sg-fx-layer" style="top:' + f1(t) + 'px;height:' + PH + 'px' + (p.last ? '' : ';clip-path:inset(40% 0 0 0)') + '" aria-hidden="true">' + html + '</div>';
  }
  /* preview: a little car waits at your current stop and drives up the road when you advance; a plane flies each country join.
     Only the current level's pad shows. No sound; with reduced motion the car just appears at the new stop. */
  var SG_CAR_ART = 'img/sugar-rush/map-car-2fe93064.webp', SG_PLANE_ART = 'img/sugar-rush/map-plane-82e032f9.webp';
  function sgCarK(ny) { return clamp(0.36 + (ny - 0.43) * 1.5, 0.42, 1.05); }
  function sgCarSpot(n) {
    var p = SG.pts[n - 1];
    if (!p) return null;
    var ny = p.ny != null ? p.ny : 0.7, k = sgCarK(ny);
    return { x: p.x, y: p.y + 40 * (p.sc || 0.7) + 66 * k, k: k, op: 1, s: p.s, pi: p.pi, ny: ny };
  }
  function sgVeh(kind) {
    var box = document.getElementById('sr-saga'), track = box && box.firstChild;
    if (!track) return null;
    var el = track.querySelector('.sg-veh.' + kind);
    if (!el) {
      el = document.createElement('span');
      el.className = 'sg-veh ' + kind;
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<img src="' + (kind === 'car' ? SG_CAR_ART : SG_PLANE_ART) + '" alt="" decoding="async">';
      track.appendChild(el);
    }
    return el;
  }
  function sgVehPut(el, x, y, k, rot, flip, op) {
    if (!el) return;
    el.style.transform = 'translate(' + f1(x) + 'px,' + f1(y) + 'px) translate(-50%,-100%) scale(' + (flip ? -k : k).toFixed(3) + ',' + k.toFixed(3) + ') rotate(' + (rot || 0).toFixed(1) + 'deg)';
    el.style.opacity = op == null ? '1' : String(op);
  }
  function sgCar() {
    if (!SG_PM || SG.tripRun) return;
    var n = SG.carBusy && SG.trip ? SG.trip.a : SG.here, c = n ? sgCarSpot(n) : null, el = sgVeh('car');
    if (!el) return;
    if (!c) { el.style.opacity = '0'; return; }
    sgVehPut(el, c.x, c.y, c.k, 0, false, 1);
    var pl = sgVeh('plane'); if (pl) pl.style.opacity = '0';
  }
  function sgTripDone() {
    SG.tripRun = false; SG.carBusy = false; SG.trip = null;
    var box = document.getElementById('sr-saga');
    if (box) box.classList.remove('sg-trip');
    sgCar();
    sgFind(true);
  }
  function sgTripPrep(a, b) {
    if (!SG_PM) return;
    var t = { a: a, b: b };
    SG.trip = t; SG.carBusy = true; SG.tripRun = false;
    var box = document.getElementById('sr-saga');
    if (box) box.classList.add('sg-trip');
    setTimeout(function () { if (SG.trip === t) sgTripDone(); }, 15000);
    sgCar();
  }
  function sgEase(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  /* road waypoints from stop a to stop b inside one country: the car drives into the distance of one picture,
     fades, and comes up the near road of the next picture (the pictures overlap at that horizon) */
  function sgRoadPath(a, b) {
    var out = [], prev = null, PH = Math.round(SG.W * 1.5);
    for (var n = a; n <= b; n++) {
      var c = sgCarSpot(n);
      if (!c) continue;
      if (prev && c.pi !== prev.pi) {
        var A = SG.segs[prev.s].panels[prev.pi], B = SG.segs[c.s].panels[c.pi];
        var pf = PH / 1248, yb0 = A.y + SG_LK_RA * pf;
        if (B.lk) sgLkRoad(B.lk, SG.W).forEach(function (q) { out.push({ x: q.x, y: yb0 - (1 - q.t) * SG_LK_CC * pf, k: q.k, op: 1 }); });
      }
      out.push(c); prev = c;
    }
    return out;
  }
  function sgRun(dur, step) {
    return new Promise(function (res) {
      var t0 = 0;
      function f(ts) {
        if (!t0) t0 = ts;
        var t = Math.min(1, (ts - t0) / dur);
        step(t);
        if (t < 1 && SG.tripRun) requestAnimationFrame(f); else res();
      }
      requestAnimationFrame(f);
    });
  }
  function sgFollow(y) {
    var box = document.getElementById('sr-saga');
    if (!box) return;
    box.scrollTop = clamp(y - box.clientHeight * 0.62, 0, Math.max(0, SG.H - box.clientHeight));
  }
  function sgDrive(path) {
    var car = sgVeh('car'), L = [0], tot = 0, i;
    for (i = 1; i < path.length; i++) { tot += path[i].jump ? 0 : Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y); L.push(tot); }
    if (!car || tot < 2) return Promise.resolve();
    var dur = clamp(tot * 3.4, 1500, 6000);
    return sgRun(dur, function (t) {
      var d = sgEase(t) * tot, j = 1;
      while (j < path.length - 1 && L[j] < d) j++;
      var p = path[j - 1], q = path[j], u = L[j] > L[j - 1] ? (d - L[j - 1]) / (L[j] - L[j - 1]) : 1;
      var x = p.x + (q.x - p.x) * u, y = p.y + (q.y - p.y) * u, k = p.k + (q.k - p.k) * u, op = p.op + (q.op - p.op) * u;
      sgVehPut(car, x, y, k, clamp((q.x - p.x) / Math.max(1, Math.abs(q.y - p.y)) * 14, -12, 12), false, op);
      sgFollow(y);
    });
  }
  function sgFly(a, b) {
    var car = sgVeh('car'), pl = sgVeh('plane'), A = sgCarSpot(a), B = sgCarSpot(b);
    if (!car || !pl || !A || !B) return Promise.resolve();
    var W = SG.W, sy = A.y - 50 * A.k, ey = B.y - 50 * B.k, sx = -80, ex = W + 80;
    var dur = clamp(Math.abs(ey - sy) * 2.6 + 1600, 2600, 5200), px = sx, py = sy;
    return sgRun(420, function (t) { sgVehPut(car, A.x, A.y, A.k * (1 - 0.3 * t), 0, false, 1 - t); }).then(function () {
      return sgRun(dur, function (t) {
        var e = sgEase(t);
        var x = sx + (ex - sx) * t, y = sy + (ey - sy) * e - Math.sin(Math.PI * t) * 50;
        var dx = x - px, dy = y - py;
        var rot = clamp(Math.atan2(dy, Math.max(0.5, dx)) * 180 / Math.PI * 0.6, -26, 12);
        var k = 0.95 + Math.sin(Math.PI * t) * 0.25;
        sgVehPut(pl, x, y, k, rot, false, 1);
        sgFollow(y + 40);
        px = x; py = y;
      });
    }).then(function () {
      pl.style.opacity = '0';
      return sgRun(420, function (t) { sgVehPut(car, B.x, B.y, B.k * (0.7 + 0.3 * t), 0, false, t); });
    });
  }
  function sgTrip(a, b) {
    if (!SG_PM) return Promise.resolve(false);
    if (!SG.trip || SG.trip.a !== a || SG.trip.b !== b) sgTripPrep(a, b);
    var t = SG.trip;
    return new Promise(function (res) {
      var n = 0;
      (function wait() {
        var box = document.getElementById('sr-saga');
        var ok = SG.shown && SG.pts[a - 1] && SG.pts[b - 1] && box && box.clientHeight > 0 && document.getElementById('map').classList.contains('sr-saga-on');
        if (!ok && n++ < 30) { setTimeout(wait, 100); return; }
        if (!ok || SG.trip !== t || sgReduce() || b <= a) { sgTripDone(); res(false); return; }
        SG.tripRun = true;
        var cross = SG.pts[a - 1].s !== SG.pts[b - 1].s;
        sgCar(); SG.tripRun = true;
        var A = sgCarSpot(a); sgFollow(A.y);
        var go = cross ? sgFly(a, b) : sgDrive(sgRoadPath(a, b));
        go.then(function () { if (SG.trip === t) sgTripDone(); res(true); }, function () { sgTripDone(); res(false); });
      })();
    });
  }
  function sgLkHtml(p, y0, PH) {
    var pf = PH / 1248, lk = p.lk, top = p.y + (SG_LK_RB - SG_LK_F) * pf - y0, h = (SG_LK_CC + 2 * SG_LK_F) * pf, a = (lk.sea && SG_LK_SEA[lk.sea]) || (lk.br && SG_LK_BR[lk.br]) || SG_LK_ART[lk.vA + lk.g], b = (lk.sea || lk.br) ? a : SG_LK_ART[lk.vB + lk.g];
    return '<div class="sg-lnk' + (lk.m ? ' f' : '') + (lk.sea ? ' sea' : '') + (lk.br ? ' br' : '') + '" style="top:' + f1(top) + 'px;height:' + f1(h) + 'px" aria-hidden="true"><img src="' + a + '" alt="" decoding="async">' + (b !== a ? '<img class="o" src="' + b + '" alt="" decoding="async">' : '') + '</div>';
  }
  function sgPmHtml(s) {
    var W = SG.W, P = SG.pts, PH = Math.round(W * 1.5), y0 = s.y0, h = s.y1 - s.y0, html = '';
    s.panels.forEach(function (p, j) {
      var t = p.y - y0;
      html += '<div class="sg-pnl' + (p.flip ? ' f' : '') + (p.jn ? ' jn' : '') + '" style="top:' + f1(t) + 'px;height:' + PH + 'px" aria-hidden="true"><img src="' + p.src + '" alt="" decoding="async"></div>';
      html += sgPmFx(s, p, j, PH);
      if (p.lk) html += sgLkHtml(p, y0, PH);
    });
    if (s.i === SG.segs.length - 1) html += '<i class="sg-seam sg-seam-top" aria-hidden="true" style="top:' + f1(s.panels[s.panels.length - 1].y - y0) + 'px"></i>';
    for (var k = s.lv[0]; k <= s.lv[s.lv.length - 1]; k++) html += sgBubble(P[k], y0).replace('style="', 'style="--k:' + P[k].sc + ';');
    SG.side.forEach(function (q) { if (q.s === s.i) html += sgSideBubble(q, y0).replace('style="', 'style="--k:.8;'); });
    var c = s.country, firstN = s.first, lastN = s.last;
    html += '<div class="sg-banner sg-b' + (s.bside || 'r') + '" style="top:' + f1(s.bannerY - y0) + 'px"><div class="sg-ribbon"><i class="sg-flag" aria-hidden="true">' + sgFlag(c) + '</i><b>' + esc(SHORT[c.toLowerCase()] || c) + '</b></div>' +
      '<small>' + (s.i === 0 ? 'Start · ' : '') + 'Level' + (lastN !== firstN ? 's ' : ' ') + firstN + (lastN !== firstN ? '–' + lastN : '') + '</small></div>';
    if (s.i === SG.segs.length - 1) html += '<div class="sg-soon" style="top:' + f1(SG_PM_TOPX * .45) + 'px"><b>🚧 More countries coming soon</b><span>Keep collecting stars!</span></div>';
    return html;
  }
  function sgPmStyle() {
    if (document.getElementById('sr-saga-pm-style')) return;
    var st = document.createElement('style');
    st.id = 'sr-saga-pm-style';
    st.textContent = [
      '#sr-saga.sg-pm{background:#2b9a46}',
      '#sr-saga.sg-pm .sg-seg{background:linear-gradient(#1f7fe6,#6cc0ff 70%,#9fdcff)!important}',
      '#sr-saga.sg-pm .sg-pnl{position:absolute;left:0;right:0;overflow:hidden;pointer-events:none;background:#3aa356}',
      '#sr-saga.sg-pm .sg-pnl img{display:block;width:100%;height:100%;object-fit:cover;user-select:none}',
      '#sr-saga.sg-pm .sg-pnl.f img{transform:scaleX(-1)}',
      '#sr-saga.sg-pm .sg-pnl{background:transparent}',
      '#sr-saga.sg-pm .sg-seg{background:transparent!important}',
      '#sr-saga.sg-pm{background:linear-gradient(#2f8ff0,#9fdcff 600px,#3aa356 601px)}',
      '#sr-saga.sg-pm .sg-lnk{position:absolute;left:0;right:0;z-index:1;pointer-events:none;overflow:visible}',
      '#sr-saga.sg-pm .sg-lnk img{position:absolute;left:0;top:0;width:100%;height:100%;display:block;user-select:none}',
      '#sr-saga.sg-pm .sg-lnk.f img{transform:scaleX(-1)}',
      '#sr-saga.sg-pm .sg-lnk img.o{-webkit-mask-image:linear-gradient(to bottom,#000 32%,transparent 68%);mask-image:linear-gradient(to bottom,#000 32%,transparent 68%)}',
      '#sr-saga.sg-pm .sg-banner{z-index:4;width:auto;transform:translate(0,-50%)}',
      '#sr-saga.sg-pm .sg-banner.sg-br{left:auto;right:8px;align-items:flex-end}',
      '#sr-saga.sg-pm .sg-banner.sg-bl{left:8px;right:auto;align-items:flex-start}',
      '#sr-saga.sg-pm .sg-ribbon{min-width:0;padding:5px 14px 6px;font-size:15px}',
      '#sr-saga.sg-pm .sg-ribbon{box-shadow:0 4px 0 #b84f06,0 10px 18px rgba(0,0,0,.35)}',
      '#sr-saga-ui .sg-clip,#srtvReplay,#srmenu-clip{display:none!important}',
      '#sr-clip-cta{visibility:hidden!important;pointer-events:none!important}',
      '#sr-saga.sg-pm .sg-lv.here{transition:opacity .45s ease}',
      '#sr-saga.sg-pm.sg-trip .sg-lv.here{opacity:0;pointer-events:none}',
      '#sr-saga .sg-veh{position:absolute;left:0;top:0;width:84px;z-index:6000;pointer-events:none;transform-origin:50% 100%;will-change:transform,opacity;opacity:0}',
      '#sr-saga .sg-veh img{display:block;width:100%;height:auto;filter:drop-shadow(0 5px 4px rgba(0,0,0,.35))}',
      '#sr-saga .sg-veh.plane{width:120px}',
      '#sr-saga.sg-pm .sg-seam{position:absolute;left:0;right:0;height:66px;margin-top:-50px;z-index:1;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27206%27 height=%2796%27 viewBox=%270 0 206 96%27%3E%3Cg fill=%27%23dbeeff%27%3E%3Ccircle cx=%2714%27 cy=%2762%27 r=%2730%27/%3E%3Ccircle cx=%2760%27 cy=%2756%27 r=%2736%27/%3E%3Ccircle cx=%27112%27 cy=%2764%27 r=%2730%27/%3E%3Ccircle cx=%27160%27 cy=%2754%27 r=%2738%27/%3E%3Ccircle cx=%27206%27 cy=%2762%27 r=%2730%27/%3E%3C/g%3E%3Cg fill=%27%23fff%27%3E%3Ccircle cx=%2714%27 cy=%2754%27 r=%2728%27/%3E%3Ccircle cx=%2760%27 cy=%2746%27 r=%2734%27/%3E%3Ccircle cx=%27112%27 cy=%2756%27 r=%2728%27/%3E%3Ccircle cx=%27160%27 cy=%2744%27 r=%2736%27/%3E%3Ccircle cx=%27206%27 cy=%2754%27 r=%2728%27/%3E%3Crect x=%270%27 y=%2758%27 width=%27206%27 height=%2738%27/%3E%3C/g%3E%3C/svg%3E") 0 0/142px 66px repeat-x;filter:drop-shadow(0 -3px 4px rgba(30,70,140,.18))}',
      '#sr-saga.sg-pm .sg-seam:after{content:"";position:absolute;left:0;right:0;top:100%;height:16px;background:linear-gradient(#fff,rgba(255,255,255,0))}',
      '#sr-saga.sg-pm .sg-seam-top{height:90px;margin-top:-60px;background:linear-gradient(#9fdcff,rgba(159,220,255,0));filter:none}','#sr-saga.sg-pm .sg-seam-top:after{display:none}',
      '#sr-saga.sg-pm .sg-band{position:absolute;left:0;right:0;height:' + SG_PM_BAND + 'px;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,0) 40%),linear-gradient(#1e8a3e,#16702f);border-top:5px solid #ffc928;border-bottom:5px solid #ffc928;box-shadow:0 -4px 10px rgba(0,0,0,.25),0 4px 10px rgba(0,0,0,.25)}',
      '#sr-saga.sg-pm .sg-banner{z-index:2}',
      '#sr-saga.sg-pm .sg-ribbon{background-image:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,0) 52%),linear-gradient(#ff9f1c,#f46d0b);box-shadow:0 4px 0 #b84f06,0 8px 14px rgba(0,0,0,.3);text-shadow:0 2px 0 rgba(140,60,0,.5)}',
      '#sr-saga.sg-pm .sg-banner small{color:#14532d;background:#fff;border-color:#fff}',
      '#sr-saga.sg-pm .sg-lv{scale:calc(' + SG_BB + ' * var(--k,1));z-index:3}',
      '#sr-saga.sg-pm .sg-lv::before{content:"";position:absolute;left:-16%;right:-16%;bottom:-18%;height:46%;border-radius:50%;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 50% 38%,#fbf6ea 0 28%,#d3c8b2 60%,#8d826f 100%);box-shadow:0 3px 0 #6d6455,0 7px 10px rgba(0,0,0,.35)}',
      '#sr-saga.sg-pm .sg-name{scale:calc(1 / var(--k,1));background:rgba(255,255,255,.95);color:#123e7a;box-shadow:0 2px 6px rgba(0,0,0,.25)}',
      '#sr-saga.sg-pm .sg-name.r,#sr-saga.sg-pm .sg-whos.r{transform-origin:0 50%}',
      '#sr-saga.sg-pm .sg-name.l,#sr-saga.sg-pm .sg-whos.l{transform-origin:100% 50%}',
      '#sr-saga.sg-pm .sg-whos{scale:calc(1 / var(--k,1))}',
      '#sr-saga.sg-pm .sg-me{scale:calc(1 / var(--k,1));transform-origin:50% 100%}',
      '#sr-saga.sg-pm .sg-side .sg-name{transform-origin:50% 0}',
      '#sr-saga.sg-pm .sg-soon{z-index:2}',
      '#sr-saga.sg-pm .sg-fx-layer{position:absolute;left:0;right:0;overflow:hidden;pointer-events:none;z-index:2}',
      '#sr-saga.sg-pm .sg-fx{position:absolute;pointer-events:none;will-change:transform;animation-duration:var(--d,60s);animation-delay:var(--delay,0s)}',
      '#sr-saga.sg-pm .sg-fx i{display:block;transform-origin:50% 80%;animation-delay:var(--delay,0s)}',
      '#sr-saga.sg-pm .sg-fx img{display:block;width:100%;height:auto;user-select:none;-webkit-user-drag:none;pointer-events:none}',
      '#sr-saga.sg-pm .sg-fx.f i{transform:scaleX(-1)}',
      '#sr-saga.sg-pm .sg-fx-cloud{animation-name:sgFxDrift;animation-timing-function:linear;animation-iteration-count:infinite}',
      '#sr-saga.sg-pm .sg-fx-balloon,#sr-saga.sg-pm .sg-fx-lantern{animation-name:sgFxRise;animation-timing-function:linear;animation-iteration-count:infinite}',
      '#sr-saga.sg-pm .sg-fx-balloon i{animation:sgFxBob 7.5s ease-in-out infinite alternate}',
      '#sr-saga.sg-pm .sg-fx-balloon i{animation:sgFxBob 7.5s ease-in-out infinite alternate}',
      '#sr-saga.sg-pm .sg-fx-lantern i{animation:sgFxSway 7.5s ease-in-out infinite alternate}',
      '#sr-saga.sg-pm .sg-fx-fly{animation-name:sgFxFly;animation-timing-function:linear;animation-iteration-count:infinite}',
      '#sr-saga.sg-pm .sg-fx-fly.f{animation-name:sgFxFlyRev}',
      '#sr-saga.sg-pm .sg-fx-flutter{animation-name:sgFxFlutter;animation-timing-function:ease-in-out;animation-iteration-count:infinite}',
      '#sr-saga.sg-pm .sg-fx-flutter i{animation:sgFxFlap .95s ease-in-out infinite alternate}',
      '@keyframes sgFxDrift{from{transform:translate3d(0,0,0)}to{transform:translate3d(16%,5%,0)}}',
      '@keyframes sgFxRise{from{transform:translate3d(0,22%,0)}to{transform:translate3d(8%,-45%,0)}}',
      '@keyframes sgFxBob{from{transform:translate3d(0,0,0)}to{transform:translate3d(5px,-11px,0)}}',
      '@keyframes sgFxSway{from{transform:rotate(-6deg)}to{transform:rotate(7deg)}}',
      '@keyframes sgFxFly{from{transform:translate3d(-40%,0,0)}to{transform:translate3d(140%,-12%,0)}}',
      '@keyframes sgFxFlyRev{from{transform:translate3d(140%,0,0)}to{transform:translate3d(-40%,-10%,0)}}',
      '@keyframes sgFxFlutter{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(12px,-18px,0)}}',
      '@keyframes sgFxFlap{from{transform:rotate(-10deg) scaleX(.94)}to{transform:rotate(10deg) scaleX(1.06)}}',
      '@media (prefers-reduced-motion:reduce){#sr-saga.sg-pm .sg-fx,#sr-saga.sg-pm .sg-fx i{animation:none!important}}',
      '#sr-saga.sg-pm #sr-saga-air,#map.sg-pm-map #sr-saga-sky,#map.sg-pm-map #sr-saga-haze{display:none!important}'
    ].join('\n');
    document.head.appendChild(st);
  }
  // 1.9.568-preview per side stop: [side (+1 = away from road centre, -1 = towards it), label (+1 below / -1 above), dx, dy]
  // [dx from the parent stop in px, dy (negative = up), label: -1 above / 1 below]
  var SG_SIDE568 = {
    'side-melb-laneway': [-124, -96, -1],
    'side-bangkok-floating': [190, -18, -1],
    'side-shanghai-boats': [-170, -50, -1],
    'side-vlad-pier': [124, -96, -1],
    'side-baghdad-bazaar': [-124, -96, -1],
    'side-manama-souk': [185, -85, -1],
    'side-istanbul-ferry': [200, 35, 1],
    'side-zurich-lake': [200, -30, -1],
    'side-marrakech-souk': [220, 0, 1],
    'side-windhoek-oasis': [200, -30, -1]
  };
  function sgLayout(data, W) {
    if (SG_PM) return sgPmLayout(data, W);
    var segs = [], cur = null;
    data.lv.forEach(function (d, k) {
      if (!cur || cur.country !== d.country) { cur = { country: d.country, lv: [], i: segs.length }; segs.push(cur); }
      cur.lv.push(k);
    });
    var A = 111, pts = [], yb = SG_BOT;
    segs.forEach(function (s, si) {
      s.bot = si === 0 ? 0 : yb;
      yb += SG_GAP;
      s.banner = yb - SG_GAP / 2 - 6;
      var hg = {}, lg = {}, hr = v2rng(sgHash(s.country + ':road')), nl = s.lv.length, g = hr() * 2 | 0;
      if (nl >= 4) lg[1 + (hr() * (nl - 3) | 0)] = 1; // one loop-the-loop overpass per bigger country
      for (; g < nl - 1; g += 2 + (hr() * 2 | 0)) if (!lg[g]) hg[g] = 1; // raised arch bridges
      s.lv.forEach(function (k, g2) { yb += SG_SP / 2; pts[k] = { yb: yb, x: Math.round(W / 2 + A * Math.sin(k * 0.82 + 0.5) + (k % 3 === 1 ? 8 : 0)), d: data.lv[k], k: k, s: si, arch: !!hg[g2], loop: !!lg[g2] }; yb += SG_SP / 2 + (lg[g2] ? SG_LX : hg[g2] ? SG_AX : 0); });
      s.top = yb;
    });
    pts.forEach(function (p, k) { var q = pts[k + 1]; if (!p.loop || !q) return; var sd = (p.x + q.x) / 2 < W / 2 ? 1 : -1; p.loopSd = sd; p.x = q.x = Math.round(W / 2 - sd * 87); });
    var H = yb + SG_TOP;
    if (segs.length) segs[segs.length - 1].top = H;
    pts.forEach(function (p) { p.y = H - p.yb; });
    segs.forEach(function (s) { s.y0 = H - s.top; s.y1 = H - s.bot; s.bannerY = H - s.banner; s.first = data.lv[s.lv[0]].n; s.last = data.lv[s.lv[s.lv.length - 1]].n; });
    // side stops (Sweet Shop, Night Market) branch off beside their parent stop
    var side = [];
    data.side.forEach(function (d) {
      var par = null;
      pts.forEach(function (p) { if (!par && d.parent && p.d.place.toLowerCase() === d.parent.toLowerCase()) par = p; });
      if (!par) pts.forEach(function (p) { if (!par && p.d.country === d.country && p.d.place.toLowerCase().indexOf(d.parent.toLowerCase()) >= 0) par = p; });
      if (!par) return;
      var dir = par.x < W / 2 ? 1 : -1;
      // 1.9.568-preview new side stops sit further out and higher than their stop, clear of its place label.
      if (/^side-/.test(d.n)) {
        var o568 = SG_SIDE568[d.n] || [124, -96, -1];
        side.push({ d: d, par: par, x: clamp(par.x + o568[0], 40, W - 40), y: par.y + o568[1], s: par.s, s568: true, below: o568[2] > 0 });
        return;
      }
      side.push({ d: d, par: par, x: clamp(par.x + dir * 118, 46, W - 46), y: par.y - 34, s: par.s });
    });
    // fine samples of the road, for keeping scenery off it
    var samples = [];
    for (var i = 0; i + 1 < pts.length; i++) {
      var b = sgBez(pts, i);
      for (var t = 0, st = b.L ? 1 / 48 : .125; t < 1; t += st) samples.push(sgAt(b, t));
    }
    if (pts.length) samples.push({ x: pts[pts.length - 1].x, y: pts[pts.length - 1].y });
    return { segs: segs, pts: pts, side: side, samples: samples, H: H };
  }
  function sgLoop(a, b) { // a loop-the-loop between two stops: the road swings out, circles and passes over itself
    var dx = b.x - a.x, dy = b.y - a.y, H = Math.hypot(dx, dy) || 1, cx = dx / H, cy = dy / H, nx = -cy, ny = cx, r = H / 6.2832, d = r * 2.6, lo = .01, hi = 3.14;
    if (nx * (a.loopSd || 1) < 0) { nx = -nx; ny = -ny; }
    for (var k = 0; k < 40; k++) { var m = (lo + hi) / 2; if (r * m - d * Math.sin(m) < 0) lo = m; else hi = m; }
    var B = [a, a, b, b]; B.L = { a: a, cx: cx, cy: cy, nx: nx, ny: ny, r: r, d: d, t2: (Math.PI + lo) / (2 * Math.PI) }; return B;
  }
  function sgBez(P, i) {
    if (P[i].loop && P[i + 1]) return sgLoop(P[i], P[i + 1]);
    var p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
    return [p1, { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 }, { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 }, p2];
  }
  function sgAt(b, t) {
    if (b.L) { var L = b.L, th = Math.PI * (2 * t - 1), X = L.r * (th + Math.PI) - L.d * Math.sin(th), Y = L.d * (1 + Math.cos(th)); return { x: L.a.x + L.cx * X + L.nx * Y, y: L.a.y + L.cy * X + L.ny * Y }; }
    var u = 1 - t;
    return { x: u * u * u * b[0].x + 3 * u * u * t * b[1].x + 3 * u * t * t * b[2].x + t * t * t * b[3].x, y: u * u * u * b[0].y + 3 * u * u * t * b[1].y + 3 * u * t * t * b[2].y + t * t * t * b[3].y };
  }
  function sgRoad(P, i0, i1) {
    i0 = Math.max(0, i0); i1 = Math.min(P.length - 1, i1);
    if (i1 <= i0) return '';
    var d = 'M' + f1(P[i0].x) + ' ' + f1(P[i0].y);
    for (var i = i0; i < i1; i++) { var b = sgBez(P, i); if (b.L) { for (var tt = 1; tt <= 40; tt++) { var qq = sgAt(b, tt / 40); d += ' L' + f1(qq.x) + ' ' + f1(qq.y); } continue; } d += ' C' + f1(b[1].x) + ' ' + f1(b[1].y) + ' ' + f1(b[2].x) + ' ' + f1(b[2].y) + ' ' + f1(b[3].x) + ' ' + f1(b[3].y); }
    return d;
  }

  /* 1.9.414 polish helpers: colour mixing, parallax terrain, bunting, coasts, sand islets */
  function sgRgb(h) { h = String(h).replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  function sgMix(a, b, t) { var A = sgRgb(a), B = sgRgb(b); return 'rgb(' + A.map(function (v, i) { return Math.round(v + (B[i] - v) * t); }).join(',') + ')'; }
  var SG_COAST = { 'New Zealand': 1, Australia: 1, 'Papua New Guinea': 1, Indonesia: 1, Vietnam: 1, Malaysia: 1, Thailand: 1, Bangladesh: 1, 'Sri Lanka': 1, Singapore: 1, Philippines: 1, Oman: 1, Taiwan: 1, Japan: 1, 'South Korea': 1, China: 0 };
  var SG_PARTICLE = { meadow: 'petal', blossom: 'petal', spice: 'petal', snow: 'snow', reef: 'spark', desert: 'spark', outback: 'spark', jungle: 'leaf' };
  function sgWave(x, y, n, w, a) { var d = 'M' + f1(x) + ' ' + f1(y) + ' q' + f1(w / 2) + ' ' + f1(-a) + ' ' + f1(w) + ' 0'; for (var i = 1; i < n; i++) d += ' t' + f1(w) + ' 0'; return d; }
  /* soft rolling terrain, cloud shadows and a few theme marks, drawn tall so it can drift slower than the road (parallax) */
  function sgFar(s, key, T, r, W, h) {
    var FH = h + 360, o = '', i, j, lite = sgMix(T.g[0], '#ffffff', .6), dark = sgMix(T.g[1], '#7a4e86', .16);
    for (i = 0; i < 5; i++) {
      var y = r() * FH, amp = 16 + r() * 26, bh = 70 + r() * 150;
      o += '<path d="M-30 ' + f1(y) + ' Q' + f1(W * .25) + ' ' + f1(y - amp) + ' ' + f1(W * .5) + ' ' + f1(y) + ' T' + f1(W + 30) + ' ' + f1(y) + ' L' + f1(W + 30) + ' ' + f1(y + bh) + ' L-30 ' + f1(y + bh) + ' Z" fill="' + (i % 2 ? lite : dark) + '" opacity="' + (i % 2 ? '.4' : '.2') + '"/>';
    }
    if (key === 'reef') {
      for (i = 0; i < 9; i++) o += '<path d="' + sgWave(r() * W - 20, r() * FH, 4, 20, 5) + '" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="' + f1(.35 + r() * .35) + '"/>';
      for (i = 0; i < 4; i++) o += '<ellipse cx="' + f1(r() * W) + '" cy="' + f1(r() * FH) + '" rx="' + f1(50 + r() * 60) + '" ry="' + f1(14 + r() * 14) + '" fill="#e9fffd" opacity=".28"/>';
    } else if (key === 'desert' || key === 'outback') {
      for (i = 0; i < 6; i++) o += '<path d="M' + f1(-20 + r() * W * .4) + ' ' + f1(r() * FH) + ' q60 -22 130 -4 t120 6" fill="none" stroke="' + sgMix(T.g[1], '#b87a3c', .35) + '" stroke-width="2.6" stroke-linecap="round" opacity=".35"/>';
    } else if (key === 'snow') {
      for (i = 0; i < 18; i++) o += '<circle cx="' + f1(r() * W) + '" cy="' + f1(r() * FH) + '" r="' + f1(1.4 + r() * 2.2) + '" fill="#fff" opacity=".9"/>';
    } else if (key === 'blossom') {
      for (i = 0; i < 26; i++) o += '<ellipse cx="' + f1(r() * W) + '" cy="' + f1(r() * FH) + '" rx="4" ry="2.4" transform="rotate(' + (r() * 180 | 0) + ' ' + f1(r() * W) + ' 0)" fill="#ffb3cf" opacity=".5"/>';
    } else if (key === 'jungle') {
      for (i = 0; i < 8; i++) { var lx = i % 2 ? W + 6 : -6, ly = r() * FH; o += '<ellipse cx="' + lx + '" cy="' + f1(ly) + '" rx="' + f1(52 + r() * 30) + '" ry="' + f1(16 + r() * 8) + '" transform="rotate(' + ((i % 2 ? 160 : 20) + (r() * 30 | 0)) + ' ' + lx + ' ' + f1(ly) + ')" fill="' + T.leaf[i % 3] + '" opacity=".28"/>'; }
    } else {
      for (i = 0; i < 16; i++) { var fx = r() * W, fy = r() * FH; o += '<circle cx="' + f1(fx) + '" cy="' + f1(fy) + '" r="2.6" fill="#fff" opacity=".7"/><circle cx="' + f1(fx) + '" cy="' + f1(fy) + '" r="1" fill="#ffd34d"/>'; }
    }
    for (j = 0; j < 3; j++) {
      var cx = r() * W, cy = r() * FH, sc = 0.8 + r() * 0.7;
      o += '<g class="sg-drift" style="animation-duration:' + f1(38 + r() * 30) + 's;animation-delay:-' + f1(r() * 30) + 's"><g transform="translate(' + f1(cx) + ' ' + f1(cy) + ') scale(' + f1(sc) + ')" fill="#fff" opacity=".3"><ellipse cx="0" cy="0" rx="46" ry="14"/><ellipse cx="-24" cy="-8" rx="22" ry="12"/><ellipse cx="14" cy="-12" rx="26" ry="14"/></g></g>';
    }
    return '<div class="sg-farwrap"><svg class="sg-far" style="top:-180px" viewBox="0 0 ' + W + ' ' + f1(FH) + '" width="' + W + '" height="' + f1(FH) + '" aria-hidden="true" focusable="false">' + o + '</svg></div>';
  }
  /* bunting across the width and candy posts at the foot of a region's banner: the "welcome" gate */
  function sgGate(s, T, W, by) {
    var y = by - 58, cols = T.roof.concat(['#ffd23f', '#5fb4ff']), o = '', n = 11, i, Q = function (t) { return { x: 14 + (W - 28) * t, y: y + 20 * 2 * t * (1 - t) }; };
    o += '<path d="M14 ' + f1(y) + ' Q' + f1(W / 2) + ' ' + f1(y + 20) + ' ' + f1(W - 14) + ' ' + f1(y) + '" fill="none" stroke="' + SG_OL + '" stroke-width="1.6" stroke-linecap="round"/>';
    for (i = 0; i < n; i++) {
      var t0 = (i + .25) / n, t1 = (i + .75) / n, tm = (i + .5) / n;
      var a = Q(t0), b = Q(t1), c = Q(tm);
      o += '<path d="M' + f1(a.x) + ' ' + f1(a.y) + ' L' + f1(b.x) + ' ' + f1(b.y) + ' L' + f1(c.x) + ' ' + f1(c.y + 15) + ' Z"' + so(cols[i % cols.length], 1.1) + '/>';
    }
    [14, W - 14].forEach(function (x) {
      o += '<ellipse cx="' + x + '" cy="' + f1(by + 38) + '" rx="12" ry="4" fill="rgba(90,50,80,.18)"/>' +
        '<path d="M' + x + ' ' + f1(by + 38) + ' L' + x + ' ' + f1(y - 8) + '" stroke="' + SG_OL + '" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="M' + x + ' ' + f1(by + 38) + ' L' + x + ' ' + f1(y - 8) + '" stroke="#fff" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M' + x + ' ' + f1(by + 36) + ' L' + x + ' ' + f1(y - 6) + '" stroke="#8a5520" stroke-width="6"/>' +
        '<circle cx="' + x + '" cy="' + f1(y - 12) + '" r="7"' + so(x < W / 2 ? '#e8360e' : '#ff8c1a', 1.3) + '/>' +
        '<ellipse cx="' + (x - 2) + '" cy="' + f1(y - 15) + '" rx="2.2" ry="1.3" fill="#fff" opacity=".4"/>' +
        '<path d="M' + x + ' ' + f1(y - 19) + ' q3 -6 7 -2" fill="none" stroke="#2aa83a" stroke-width="1.8" stroke-linecap="round"/>';
    });
    return o;
  }
  /* the sea-edge of a coastal country: foam, wave marks and a few shells, kept narrow and away from the road */
  function sgCoast(s, T, r, W, y0, h, blocks) {
    var left = (sgHash(s.country) & 1) === 0, cw = 26 + r() * 22, o = '', n = Math.ceil(h / 40) + 1, i, d = '', foam = '', ex = left ? 0 : W, sg = left ? 1 : -1;
    d = 'M' + ex + ' ' + f1(y0 - 10);
    foam = d;
    for (i = 0; i <= n; i++) {
      var yy = y0 - 10 + i * 40 + 20, wx = cw + Math.sin(i * 1.3 + s.i) * 9 + r() * 4;
      d += ' Q' + f1(ex + sg * (wx + 12)) + ' ' + f1(yy - 20) + ' ' + f1(ex + sg * wx) + ' ' + f1(yy);
      foam += ' Q' + f1(ex + sg * (wx + 16)) + ' ' + f1(yy - 20) + ' ' + f1(ex + sg * (wx + 4)) + ' ' + f1(yy);
      if (i % 2 === 0) blocks.push([ex + sg * (cw + 2), yy, cw * .6 + 16]);
    }
    var cl = ' L' + ex + ' ' + f1(y0 + h + 40) + ' Z';
    o += '<path d="' + foam + cl + '" fill="#fff" opacity=".85"/><path class="sg-coast594" d="' + d + cl + '" fill="' + sgMix(T.water, '#ffffff', .1) + '"/><path d="' + d + cl + '" fill="' + sgMix(T.water, '#2a8fc0', .22) + '" opacity=".45" transform="translate(' + (-sg * 8) + ' 0)"/>';
    for (i = 0; i < Math.round(h / 90); i++) o += '<path d="' + sgWave(ex + sg * (6 + r() * 6) - (left ? 0 : 18), y0 + 20 + r() * (h - 40), 2, 12, 3.5) + '" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>';
    return o;
  }
  function sgIslet(x, y, rx, ry) {
    return '<ellipse cx="' + f1(x) + '" cy="' + f1(y + 3) + '" rx="' + f1(rx + 7) + '" ry="' + f1(ry + 5) + '" fill="#fff" opacity=".75"/><ellipse cx="' + f1(x) + '" cy="' + f1(y) + '" rx="' + f1(rx) + '" ry="' + f1(ry) + '" fill="#fbe7b6"/><ellipse cx="' + f1(x - rx * .22) + '" cy="' + f1(y - ry * .3) + '" rx="' + f1(rx * .55) + '" ry="' + f1(ry * .4) + '" fill="#fff4d2" opacity=".85"/>';
  }

  /* ---- one area: ground, river, scenery, landmarks, road and bubbles ---- */
  var SG_THEME_ART = { 'meadow': 'img/sugar-rush/map-theme-meadow-9c6519ed.webp', 'reef': 'img/sugar-rush/map-theme-reef-26e48828.webp', 'jungle': 'img/sugar-rush/map-theme-jungle-2ad179bd.webp', 'desert': 'img/sugar-rush/map-theme-desert-7db65a47.webp', 'snow': 'img/sugar-rush/map-theme-snow-f73ac22b.webp', 'blossom': 'img/sugar-rush/map-theme-blossom-f1f16afe.webp', 'outback': 'img/sugar-rush/map-theme-outback-5d504ef4.webp', 'spice': 'img/sugar-rush/map-theme-spice-366dab65.webp' };
  var SG_COUNTRY_ART = { 'Azerbaijan': 'img/sugar-rush/map-country-azerbaijan-9d3ce986.webp', 'Georgia': 'img/sugar-rush/map-country-georgia-e8954e47.webp', 'Armenia': 'img/sugar-rush/map-country-armenia-f18c26cc.webp', 'Turkey': 'img/sugar-rush/map-country-turkey-fa7d3b90.webp', 'Cyprus': 'img/sugar-rush/map-country-cyprus-76b5511f.webp', 'Lebanon': 'img/sugar-rush/map-country-lebanon-efdc9c12.webp', 'Egypt': 'img/sugar-rush/map-country-egypt-571e050d.webp', 'Greece': 'img/sugar-rush/map-country-greece-2eee1c53.webp', 'Italy': 'img/sugar-rush/map-country-italy-31ee3e5d.webp', 'Switzerland': 'img/sugar-rush/map-country-switzerland-da4def76.webp', 'France': 'img/sugar-rush/map-country-france-48303f63.webp', 'Spain': 'img/sugar-rush/map-country-spain-2aff3e46.webp', 'Portugal': 'img/sugar-rush/map-country-portugal-0e12d375.webp', 'Morocco': 'img/sugar-rush/map-country-morocco-7c57eb68.webp', 'Qatar': 'img/sugar-rush/map-country-qatar-af3649df.webp', 'Kuwait': 'img/sugar-rush/map-country-kuwait-7613d244.webp', 'Bahrain': 'img/sugar-rush/map-country-bahrain-2b01028e.webp', 'Jordan': 'img/sugar-rush/map-country-jordan-ed37b7d4.webp', 'Brunei': 'img/sugar-rush/map-country-brunei-25e77a89.webp', 'Yemen': 'img/sugar-rush/map-country-yemen-420a2fc0.webp', 'Turkmenistan': 'img/sugar-rush/map-country-turkmenistan-a4cefe83.webp', 'Tajikistan': 'img/sugar-rush/map-country-tajikistan-483af1b9.webp', 'Maldives': 'img/sugar-rush/map-country-maldives-cd99487f.webp', 'Timor-Leste': 'img/sugar-rush/map-country-timor-leste-cba538e5.webp', 'New Zealand': 'img/sugar-rush/map-country-new-zealand-bbd7f1bf.webp', 'Cook Islands': 'img/sugar-rush/map-country-cook-islands-d22579a3.webp', 'Tonga': 'img/sugar-rush/map-country-tonga-5920da2d.webp', 'Samoa': 'img/sugar-rush/map-country-samoa-4add5c60.webp', 'Australia': 'img/sugar-rush/map-country-australia-4ffc2b0d.webp', 'Papua New Guinea': 'img/sugar-rush/map-country-papua-new-guinea-2b994ec5.webp', 'Solomon Islands': 'img/sugar-rush/map-country-solomon-islands-e30bb5c7.webp', 'Vanuatu': 'img/sugar-rush/map-country-vanuatu-e48b4899.webp', 'Fiji': 'img/sugar-rush/map-country-fiji-89f48a51.webp', 'New Caledonia': 'img/sugar-rush/map-country-new-caledonia-7a41da38.webp', 'Indonesia': 'img/sugar-rush/map-country-indonesia-6fa1d175.webp', 'Vietnam': 'img/sugar-rush/map-country-vietnam-e1239fb4.webp', 'Malaysia': 'img/sugar-rush/map-country-malaysia-01ff608b.webp', 'Thailand': 'img/sugar-rush/map-country-thailand-78a2e1ef.webp', 'Myanmar': 'img/sugar-rush/map-country-myanmar-945f9b69.webp', 'India': 'img/sugar-rush/map-country-india-28dfc6e9.webp', 'Nepal': 'img/sugar-rush/map-country-nepal-f1e5cf8b.webp', 'Bangladesh': 'img/sugar-rush/map-country-bangladesh-aede34b5.webp', 'Sri Lanka': 'img/sugar-rush/map-country-sri-lanka-b013111f.webp', 'Singapore': 'img/sugar-rush/map-country-singapore-018b678e.webp', 'Cambodia': 'img/sugar-rush/map-country-cambodia-f4bfd910.webp', 'Philippines': 'img/sugar-rush/map-country-philippines-15c06d3e.webp', 'Laos': 'img/sugar-rush/map-country-laos-53513e6e.webp', 'Bhutan': 'img/sugar-rush/map-country-bhutan-934ca547.webp', 'Pakistan': 'img/sugar-rush/map-country-pakistan-1bfd30e7.webp', 'Afghanistan': 'img/sugar-rush/map-country-afghanistan-2d19c4c9.webp', 'Iran': 'img/sugar-rush/map-country-iran-d16e09c8.webp', 'Uzbekistan': 'img/sugar-rush/map-country-uzbekistan-7c31442c.webp', 'Kazakhstan': 'img/sugar-rush/map-country-kazakhstan-94218edc.webp', 'China': 'img/sugar-rush/map-country-china-0ab6ae4f.webp', 'Taiwan': 'img/sugar-rush/map-country-taiwan-9947af74.webp', 'Japan': 'img/sugar-rush/map-country-japan-9b3cd7c2.webp', 'South Korea': 'img/sugar-rush/map-country-south-korea-c9b558ca.webp', 'Palau': 'img/sugar-rush/map-country-palau-6600e00c.webp', 'Federated States of Micronesia': 'img/sugar-rush/map-country-micronesia-73a30162.webp', 'Marshall Islands': 'img/sugar-rush/map-country-marshall-islands-db66de32.webp', 'Nauru': 'img/sugar-rush/map-country-nauru-726e7672.webp', 'Kiribati': 'img/sugar-rush/map-country-kiribati-63073332.webp', 'Russia': 'img/sugar-rush/map-country-russia-024ea7fb.webp', 'Mongolia': 'img/sugar-rush/map-country-mongolia-0489bb8c.webp', 'Kyrgyzstan': 'img/sugar-rush/map-country-kyrgyzstan-4656056b.webp', 'Oman': 'img/sugar-rush/map-country-oman-43f921ca.webp', 'United Arab Emirates': 'img/sugar-rush/map-country-uae-f0c902cc.webp', 'Saudi Arabia': 'img/sugar-rush/map-country-saudi-arabia-4c81c702.webp' };
  var SG_STAR_ON = 'img/sugar-rush/star-on-6aee8781.webp', SG_STAR_OFF = 'img/sugar-rush/star-off-bc2bdceb.webp', SG_MAP_PIN = 'img/sugar-rush/map-pin-c91a3960.webp', SG_MAP_LOCK = 'img/sugar-rush/map-lock-2c811f1f.webp';
  function sgRoadArt(country, themeKey) {
    return SG_COUNTRY_ART[country] || SG_THEME_ART[themeKey] || 'img/sugar-rush/map-road-dbf17294.webp';
  }

  /* 1.9.499 Bold 3D road: a thick raised fruit road with kerbs, side walls and a drop shadow. Over each Krea hill it widens
     near the foot, narrows to a thin line at the crest, drops out of sight behind the hill and reappears small on the far side. */
  var SG_HILLS = { meadow: [] }, SG_HILL_OF = { meadow: 'meadow', jungle: 'meadow', reef: 'desert', outback: 'outback', spice: 'outback', desert: 'desert', snow: 'snow', blossom: 'blossom' };
  var SG_PAL = { done: { surf: '#ff9a14', band: '#ffe14a', wall: '#8a4a16', edge: '#6d3910' }, ahead: { surf: '#f0d089', band: '#1f9e3a', wall: '#7a4e24', edge: '#5c3a18' } };
  var SG_PROPS = {meadow:[['img/sugar-rush/sg-prop-meadow-0-69b93592.webp',278,360],['img/sugar-rush/sg-prop-meadow-1-d2a005fb.webp',239,360],['img/sugar-rush/sg-prop-meadow-2-4e972319.webp',144,360],['img/sugar-rush/sg-prop-meadow-3-7acb07d7.webp',320,360],['img/sugar-rush/sg-prop-meadow-4-599288d6.webp',375,360],['img/sugar-rush/sg-prop-meadow-5-a3779137.webp',311,360],['img/sugar-rush/sg-prop-meadow-6-e1415fe8.webp',412,360],['img/sugar-rush/sg-prop-meadow-7-28f072d6.webp',281,360]],outback:[['img/sugar-rush/sg-prop-outback-0-2d2b371f.webp',315,360],['img/sugar-rush/sg-prop-outback-1-5b0f2da6.webp',224,360],['img/sugar-rush/sg-prop-outback-2-12b5aefa.webp',360,360],['img/sugar-rush/sg-prop-outback-3-4fd0892c.webp',250,360],['img/sugar-rush/sg-prop-outback-4-7512d8a5.webp',287,360],['img/sugar-rush/sg-prop-outback-5-918a6337.webp',287,360],['img/sugar-rush/sg-prop-outback-6-53d9e58a.webp',382,360],['img/sugar-rush/sg-prop-outback-7-4390abf8.webp',295,360]],blossom:[['img/sugar-rush/sg-prop-blossom-0-c7af3215.webp',367,360],['img/sugar-rush/sg-prop-blossom-1-a6460708.webp',184,360],['img/sugar-rush/sg-prop-blossom-2-72c2e7ec.webp',287,360],['img/sugar-rush/sg-prop-blossom-3-5420a1cf.webp',416,360],['img/sugar-rush/sg-prop-blossom-4-87562256.webp',384,360],['img/sugar-rush/sg-prop-blossom-5-5737778c.webp',241,360],['img/sugar-rush/sg-prop-blossom-6-f74601bd.webp',376,360],['img/sugar-rush/sg-prop-blossom-7-8bb8e7c3.webp',391,360]],snow:[['img/sugar-rush/sg-prop-snow-0-bc7ef013.webp',272,360],['img/sugar-rush/sg-prop-snow-1-1d297f0b.webp',217,360],['img/sugar-rush/sg-prop-snow-2-250deb1d.webp',281,360],['img/sugar-rush/sg-prop-snow-3-1c8920a4.webp',345,360],['img/sugar-rush/sg-prop-snow-4-12d0b320.webp',507,360],['img/sugar-rush/sg-prop-snow-5-d8c08c0d.webp',348,360],['img/sugar-rush/sg-prop-snow-6-c802186b.webp',325,360],['img/sugar-rush/sg-prop-snow-7-50939f3c.webp',345,360]],desert:[['img/sugar-rush/sg-prop-desert-0-8552e889.webp',283,360],['img/sugar-rush/sg-prop-desert-1-23e0cfc6.webp',290,360],['img/sugar-rush/sg-prop-desert-2-11b0b5d5.webp',265,360],['img/sugar-rush/sg-prop-desert-3-80538a82.webp',380,360],['img/sugar-rush/sg-prop-desert-4-86d6d345.webp',187,360],['img/sugar-rush/sg-prop-desert-5-250930ae.webp',226,360],['img/sugar-rush/sg-prop-desert-6-7a205946.webp',303,360],['img/sugar-rush/sg-prop-desert-7-0bb55f0a.webp',310,360]],jungle:[['img/sugar-rush/sg-prop-jungle-0-fb577d06.webp',314,360],['img/sugar-rush/sg-prop-jungle-1-5e94f909.webp',392,360],['img/sugar-rush/sg-prop-jungle-2-c631ef11.webp',273,360],['img/sugar-rush/sg-prop-jungle-3-07efa294.webp',287,360],['img/sugar-rush/sg-prop-jungle-4-396d5df4.webp',349,360],['img/sugar-rush/sg-prop-jungle-5-a5bb5bc5.webp',249,360],['img/sugar-rush/sg-prop-jungle-6-1db63ad9.webp',293,360],['img/sugar-rush/sg-prop-jungle-7-6ae654c8.webp',392,360]],spice:[['img/sugar-rush/sg-prop-spice-0-f7adcd53.webp',193,360],['img/sugar-rush/sg-prop-spice-1-82eff4c2.webp',285,360],['img/sugar-rush/sg-prop-spice-2-cb20bbb0.webp',286,360],['img/sugar-rush/sg-prop-spice-3-ccad5821.webp',220,360],['img/sugar-rush/sg-prop-spice-4-d535ff2f.webp',267,360],['img/sugar-rush/sg-prop-spice-5-b61a1778.webp',310,360],['img/sugar-rush/sg-prop-spice-6-5091698e.webp',440,360],['img/sugar-rush/sg-prop-spice-7-55c35591.webp',358,360]],reef:[['img/sugar-rush/sg-prop-reef-0-bffd156a.webp',269,360],['img/sugar-rush/sg-prop-reef-1-6ed1e42c.webp',360,360],['img/sugar-rush/sg-prop-reef-2-9a8e688e.webp',377,360],['img/sugar-rush/sg-prop-reef-3-d7766041.webp',349,360],['img/sugar-rush/sg-prop-reef-4-b55d69b5.webp',409,360],['img/sugar-rush/sg-prop-reef-5-a69174a5.webp',155,360],['img/sugar-rush/sg-prop-reef-6-bc5ca952.webp',303,360],['img/sugar-rush/sg-prop-reef-7-18126dbb.webp',217,360]]}, SG_BRIDGE = 'img/sugar-rush/sg-bridge-207cab4e.webp', SG_HORIZON = 'img/sugar-rush/sg-horizon-da0b3093.webp', SG_TEX = { a: 'img/sugar-rush/sg-tex-cream-0994935f.webp', d: 'img/sugar-rush/sg-tex-pink-06e0c037.webp' };
  /* 1.9.499 Tilted map: the road plane leans back in 3D so it recedes toward the horizon. Bubbles, banners and props
     are stretched upright again each scroll frame (billboards) so they stay round and readable, and taps still land. */
  var SG_TILT = 15, SG_PERSP = 1000, SG_BB = 1.16, SG_LIFT = [.58, .82]; // SG_LIFT: screen direction a raised deck is drawn toward
  function sgBill() {
    var box = document.getElementById('sr-saga');
    if (!box || !box.classList.contains('sg-tilt')) return;
    var H = box.clientHeight, st = box.scrollTop, c = Math.cos(SG_TILT * Math.PI / 180), sn = Math.sin(SG_TILT * Math.PI / 180), els = box.querySelectorAll('.sg-lv,.sg-banner,.sg-prop'), todo = [];
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el._py == null) { var seg = el.closest('.sg-seg'); el._py = el.offsetTop + el.offsetHeight * (el.classList.contains('sg-prop') ? 1 : .5) + (seg ? parseFloat(seg.style.top) || 0 : 0); }
      var d = H - (el._py - st);
      if (d < -300 || d > H + 300) continue;
      var sc = SG_PERSP / (SG_PERSP + Math.max(0, d) * sn), k = Math.round(clamp(1 / (c * sc), 1, 2.6) * 20) / 20;
      if (el._k !== k) todo.push([el, k]);
    }
    todo.forEach(function (t) { t[0]._k = t[1]; var b = t[0].classList.contains('sg-lv') ? SG_BB : 1; t[0].style.scale = b + ' ' + f1(b * t[1]); });
  }
  function sg3d(s, P, a0, a1, doneTo, key, W, y0, h) {
    a0 = Math.max(0, a0); a1 = Math.min(P.length - 1, a1);
    var S = [], u = 0, j, i, HW = 33;
    for (i = a0; i < a1; i++) {
      var b = sgBez(P, i), n = Math.max(8, Math.round(Math.hypot(b[3].x - b[0].x, b[3].y - b[0].y) / 9 * (b.L ? 2.6 : 1)));
      for (var t = 0; t < n; t++) { var q = sgAt(b, t / n); S.push({ x: q.x, y: q.y, i: i, u: 0, t: t / n, L: b.L }); }
    }
    S.push({ x: P[a1].x, y: P[a1].y, i: a1, u: 0 });
    if (S.length < 3) return { road: '', hills: '', cover: '' };
    for (j = 1; j < S.length; j++) { u += Math.hypot(S[j].x - S[j - 1].x, S[j].y - S[j - 1].y); S[j].u = u; }
    var crests = [], set = SG_HILLS[SG_HILL_OF[key]] || SG_HILLS.meadow;
    for (var k = Math.max(a0, s.lv[0]); k < Math.min(a1, s.lv[s.lv.length - 1] + 1); k++) {
      if (!P[k].hill || !P[k + 1]) continue;
      var best = -1, ty = P[k].y - 95;
      for (j = 0; j < S.length; j++) if (S[j].i === k && (best < 0 || Math.abs(S[j].y - ty) < Math.abs(S[best].y - ty))) best = j;
      if (best < 0) continue;
      var sp = set[k % set.length], hh = 250, ww = hh * sp[1] / sp[2];
      if (ww > 480) { ww = 480; hh = ww * sp[2] / sp[1]; }
      crests.push({ x: S[best].x, y: S[best].y, u: S[best].u, sp: sp, w: ww, h: hh, top: S[best].y - 58 });
    }
    S.forEach(function (q, j) {
      var a = S[Math.max(0, j - 1)], c = S[Math.min(S.length - 1, j + 1)], tx = c.x - a.x, ty = c.y - a.y, tl = Math.hypot(tx, ty) || 1, sc = 1, li = 0;
      crests.forEach(function (cr) {
        var d = q.u - cr.u;
        if (d < 0) { sc += .32 * Math.exp(-Math.pow((d + 125) / 55, 2)) - .66 * Math.exp(-Math.pow(d / 70, 2)); li += Math.exp(-Math.pow((d + 55) / 55, 2)); }
        else { sc -= .58 * Math.exp(-Math.pow(d / 115, 2)); li -= .7 * Math.exp(-Math.pow(d / 90, 2)); }
      });
      q.sc = clamp(sc, .3, 1.4); q.li = clamp(li, -1, 1); q.nx = ty / tl; q.ny = -tx / tl;
    });
    // r4: lift the road off the ground on arch gaps and where a loop passes over itself
    S.forEach(function (q) { q.e = 0; });
    for (i = a0; i < a1; i++) {
      if (!P[i].arch && !P[i].loop) continue;
      var js = -1, je = -1, jb2 = -1;
      for (j = 0; j < S.length; j++) if (S[j].i === i) { if (js < 0) js = j; je = j; if (S[j].L && (jb2 < 0 || Math.abs(S[j].t - S[j].L.t2) < Math.abs(S[jb2].t - S[jb2].L.t2))) jb2 = j; }
      if (js < 0) continue;
      var ua = S[js].u + 46, ub = (S[je + 1] || S[je]).u - 46;
      for (j = js; j <= je; j++) {
        if (P[i].loop) { var dl = (S[j].u - S[jb2].u) / 130; if (Math.abs(dl) < 1) S[j].e = 54 * Math.pow(Math.cos(Math.PI / 2 * dl), 2); }
        else { var fa = (S[j].u - ua) / (ub - ua); if (fa > 0 && fa < 1) S[j].e = 50 * Math.pow(Math.sin(Math.PI * fa), 1.4); }
      }
    }
    S.forEach(function (q) { q.sc *= 1 + q.e / 160; });
    var ph = 0, pd = 0;
    S.forEach(function (q, j) { if (j) { var ds = q.u - S[j - 1].u; ph += ds / (17 * Math.pow(q.sc, 1.4)); pd += ds / (12 * Math.pow(q.sc, 1.4)); } q.band = Math.floor(ph); q.dash = Math.floor(pd); });
    var jd = 0; while (jd < S.length - 1 && S[jd].i < doneTo) jd++;
    function strip(ja, jb, fa, fb, ox, oy, m) { // ribbon between fractions fa..fb of the half width; m = shadow on the ground, else lifted by q.e
      var d = 'M', jj;
      function pt(jj, f) { var q = S[jj], w = HW * q.sc, sx = m ? ox + q.e * .55 : (ox || 0) - q.e * SG_LIFT[0] / q.sc, sy = m ? oy + q.e * .3 : (oy || 0) - q.e * SG_LIFT[1] / q.sc + (oy ? Math.min(q.e, 14) * .4 : 0); return f1(q.x + q.nx * w * f + sx * q.sc) + ' ' + f1(q.y + q.ny * w * f + sy * q.sc); }
      for (jj = ja; jj <= jb; jj++) d += (jj > ja ? 'L' : '') + pt(jj, fa);
      for (jj = jb; jj >= ja; jj--) d += 'L' + pt(jj, fb);
      return d + 'Z';
    }
    function runs(ja, jb, key2, fa, fb) { var d = '', r0 = ja; for (var jj = ja + 1; jj <= jb + 1; jj++) if (jj > jb || S[jj][key2] !== S[r0][key2]) { if (S[r0][key2] % 2) d += strip(r0, Math.min(jb, jj), fa, fb); r0 = jj; } return d; }
    var last = S.length - 1;
    function fruitPat(id, bg, a, b) {
      return '<pattern id="' + id + s.i + '" patternUnits="userSpaceOnUse" width="28" height="28"><rect width="28" height="28" fill="' + bg + '"/>' +
        '<circle cx="8" cy="8" r="3.1" fill="' + a + '"/><circle cx="20" cy="19" r="2.6" fill="' + b + '"/>' +
        '<ellipse cx="18" cy="7" rx="2" ry="2.8" fill="' + a + '" opacity=".7"/><circle cx="6" cy="20" r="1.8" fill="' + b + '" opacity=".75"/></pattern>';
    }
    var R = '<g id="sgR' + s.i + '"><defs>' + fruitPat('sgTa', '#f0d089', '#c9894a', '#2aa83a') + fruitPat('sgTd', '#ff9a14', '#e8360e', '#2aa83a') + '</defs>';
    function layers(ja, jb) {
      var o = '';
      [[0, jd, SG_PAL.done, 1, 'sgTd'], [jd, last, SG_PAL.ahead, 0, 'sgTa']].forEach(function (rg) {
        var a = Math.max(ja, rg[0]), b = Math.min(jb, rg[1]), pal = rg[2], sp = strip(a, b, -1, 1);
        if (b <= a) return;
        o += '<path d="' + strip(a, b, -1, 1, 5, 11) + '" fill="' + pal.wall + '" stroke="' + pal.wall + '" stroke-width="1.5" stroke-linejoin="round"/>' +
          '<path d="' + sp + '" fill="url(#' + rg[4] + s.i + ')" stroke="' + pal.edge + '" stroke-width="1.6" stroke-linejoin="round"/>' +
          '<path d="' + (rg[3] ? runs(a, b, 'band', -.84, .84) : runs(a, b, 'dash', -.09, .09)) + '" fill="' + pal.band + '" opacity="' + (rg[3] ? '.45' : '.9') + '"/>' +
          '<path d="' + strip(a, b, -1, -.84) + strip(a, b, .84, 1) + '" fill="#fff" opacity=".95"/>' +
          '<path d="' + strip(a, b, -.72, -.3) + '" fill="#fff" opacity=".18"/>';
      });
      return o;
    }
    function spans(up) { var out = [], j0 = -1; for (var jj = 0; jj <= last + 1; jj++) { var on = jj <= last && (S[jj].e > .5) === up; if (on && j0 < 0) j0 = jj; if (!on && j0 >= 0) { out.push([Math.max(0, j0 - 1), Math.min(last, jj)]); j0 = -1; } } return out; }
    var GR = spans(false), UP = spans(true);
    GR.forEach(function (g) { R += '<path d="' + strip(g[0], g[1], -1.18, 1.18, 13, 21, 1) + '" fill="rgba(70,25,70,.26)"/>'; });
    GR.forEach(function (g) { R += layers(g[0], g[1]); });
    UP.forEach(function (g) { // raised deck: shadow on whatever is below (ground or the lower road), candy pillars, then the deck
      var pil = '', side = '', nu = -1e9, LX = SG_LIFT[0], LY = SG_LIFT[1];
      [-1, 1].forEach(function (f) { // the bridge's side walls, from deck edge down to its footprint
        var a = '', b = '';
        for (var jj = g[0]; jj <= g[1]; jj++) { var q = S[jj], w = HW * q.sc, gx = q.x + q.nx * w * f, gy = q.y + q.ny * w * f; a += (a ? 'L' : 'M') + f1(gx - q.e * LX) + ' ' + f1(gy - q.e * LY); b = 'L' + f1(gx) + ' ' + f1(gy) + b; }
        side += '<path d="' + a + b + 'Z" fill="#c9894a" stroke="#8a5520" stroke-width="1.6" stroke-linejoin="round"/>';
      });
      for (var jj = g[0]; jj <= g[1]; jj++) { var q = S[jj]; if (q.e > 14 && q.u - nu > 30) { nu = q.u; [-1, 1].forEach(function (f) { var w = HW * q.sc, gx = q.x + q.nx * w * f, gy = q.y + q.ny * w * f, pl = 'M' + f1(gx - q.e * LX * .92) + ' ' + f1(gy - q.e * LY * .92) + ' L' + f1(gx) + ' ' + f1(gy); pil += '<path d="' + pl + '" stroke="#fff4d0" stroke-width="6" stroke-linecap="round" opacity=".9"/><path d="' + pl + '" stroke="#8a5520" stroke-width="6" stroke-dasharray="3 4"/>'; }); } }
      pil = side + pil;
      R += '<path d="' + strip(g[0], g[1], -1.1, 1.1, 13, 21, 1) + '" fill="rgba(70,25,70,.32)"/>' + pil + layers(g[0], g[1]);
    });
    R += '</g>';
    var hills = '', clips = '';
    crests.forEach(function (c) {
      var x = c.x - c.w / 2;
      hills += '<ellipse cx="' + f1(c.x + 26) + '" cy="' + f1(c.top + c.h - 10) + '" rx="' + f1(c.w * .52) + '" ry="22" fill="rgba(60,25,60,.24)"/>' +
        '<image href="' + c.sp[0] + '" x="' + f1(x) + '" y="' + f1(c.top) + '" width="' + f1(c.w) + '" height="' + f1(c.h) + '"/>';
      clips += '<rect x="-80" y="' + f1(c.y) + '" width="' + (W + 160) + '" height="' + f1(c.h) + '"/>';
    });
    return { road: (clips ? '<defs><clipPath id="sgC' + s.i + '">' + clips + '</clipPath></defs>' : '') + R, hills: hills, cover: clips ? '<use href="#sgR' + s.i + '" clip-path="url(#sgC' + s.i + ')"/>' : '' };
  }
  /* r6: the whole map is painted by Krea as one continuous illustration (road, bridges, flyovers, scenery); bubbles sit on the painted road.
     Tiles are 480x853 css, b = distance of tile bottom from map bottom, f0/f1 = soft blend into the tile below. Falls back to the drawn map if the level layout ever changes. */
  var SG_PT = [['img/sugar-rush/sg-paint-new-zealand-0-dcd1c0af.webp',0.0,0,0],['img/sugar-rush/sg-paint-new-zealand-1-293f019c.webp',589.2,30,190],['img/sugar-rush/sg-paint-new-zealand-2-b17b1cf0.webp',1178.5,30,190],['img/sugar-rush/sg-paint-new-zealand-3-38e807f6.webp',1767.8,30,190],['img/sugar-rush/sg-paint-new-zealand-4-13cb0168.webp',2357.0,30,190],['img/sugar-rush/sg-paint-g1-0-47f33b12.webp',3010.0,30,190],['img/sugar-rush/sg-paint-g1-1-d6c3fdd2.webp',3412.0,30,190],['img/sugar-rush/sg-paint-australia-0-7b59c76a.webp',4065.0,30,190],['img/sugar-rush/sg-paint-australia-1-7630ce05.webp',4412.0,30,190],['img/sugar-rush/sg-paint-g2-0-4b46a9f9.webp',5065.0,30,190],['img/sugar-rush/sg-paint-g2-1-7326dd76.webp',5683.8,30,190],['img/sugar-rush/sg-paint-g2-2-0f2c9757.webp',6302.6,30,190],['img/sugar-rush/sg-paint-g2-3-4c7aab11.webp',6921.5,30,190],['img/sugar-rush/sg-paint-g2-4-48e3527d.webp',7540.3,30,190],['img/sugar-rush/sg-paint-g2-5-ed100778.webp',8159.1,30,190],['img/sugar-rush/sg-paint-g2-6-3dabfdb2.webp',8777.9,30,190],['img/sugar-rush/sg-paint-g2-7-2531d6a3.webp',9396.7,30,190],['img/sugar-rush/sg-paint-g2-8-1b19061d.webp',10015.5,30,190],['img/sugar-rush/sg-paint-g2-9-f49775a4.webp',10634.4,30,190],['img/sugar-rush/sg-paint-g2-10-f8c87906.webp',11253.2,30,190],['img/sugar-rush/sg-paint-g2-11-240d2565.webp',11872.0,30,190],['img/sugar-rush/sg-paint-china-0-411ff2ed.webp',12525.0,100,220],['img/sugar-rush/sg-paint-china-1-ba3ec20c.webp',13120.7,30,190],['img/sugar-rush/sg-paint-china-2-3f5eb92a.webp',13716.3,30,190],['img/sugar-rush/sg-paint-china-3-b374485d.webp',14312.0,30,190],['img/sugar-rush/sg-paint-g3-0-ddc352fe.webp',14965.0,30,190],['img/sugar-rush/sg-paint-g3-1-7835785c.webp',15602.7,30,190],['img/sugar-rush/sg-paint-g3-2-0d69f285.webp',16240.3,30,190],['img/sugar-rush/sg-paint-g3-3-0136d8bb.webp',16878.0,30,190],['img/sugar-rush/sg-paint-g3-4-ffe01693.webp',17515.7,30,190],['img/sugar-rush/sg-paint-g3-5-d59aa22b.webp',18153.3,30,190],['img/sugar-rush/sg-paint-g3-6-912b430e.webp',18791.0,30,190],['img/sugar-rush/sg-paint-g3-7-553765b5.webp',19428.7,30,190],['img/sugar-rush/sg-paint-g3-8-a5e6fc7d.webp',20066.3,30,190],['img/sugar-rush/sg-paint-g3-9-4b2c4208.webp',20704.0,30,190],['img/sugar-rush/sg-paint-g3-10-57ca01d1.webp',21341.7,30,190],['img/sugar-rush/sg-paint-g3-11-0979ce6c.webp',21979.3,30,190],['img/sugar-rush/sg-paint-g3-12-3c0d71e6.webp',22617.0,30,190]], SG_PSIG = [[0,3210],[3210,3495],[3495,3780],[3780,4065],[4065,5265],[5265,5550],[5550,5835],[5835,6120],[6120,6405],[6405,6690],[6690,6975],[6975,7395],[7395,7680],[7680,7965],[7965,8250],[8250,8535],[8535,8820],[8820,9105],[9105,9390],[9390,9675],[9675,9960],[9960,10245],[10245,10530],[10530,10815],[10815,11100],[11100,11385],[11385,11670],[11670,11955],[11955,12240],[12240,12525],[12525,15165],[15165,15450],[15450,15960],[15960,16245],[16245,16530],[16530,16815],[16815,17100],[17100,17385],[17385,17670],[17670,17955],[17955,18975],[18975,19995],[19995,20640],[20640,21285],[21285,21930],[21930,22575],[22575,23470]], SG_PH = 23470;
  function sgPaintOk() {
    return false; /* 1.9.543: drawn 2D fruit road, not the old candy paint tiles */
    if (SG._pok != null) return SG._pok;
    var ok = SG.H === SG_PH && SG.segs.length === SG_PSIG.length;
    if (ok) SG.segs.forEach(function (q, n) { if (Math.round(q.bot) !== SG_PSIG[n][0] || Math.round(q.top) !== SG_PSIG[n][1]) ok = false; });
    return (SG._pok = ok);
  }
  function sgPaintHtml(s) {
    var W = SG.W, P = SG.pts, y0 = s.y0, x0 = f1((W - 480) / 2), html = '<div class="sg-pw"><div class="sg-pbg"></div>';
    SG_PT.forEach(function (t) {
      if (t[1] >= s.top || t[1] + 853 <= s.bot) return;
      var m = t[3] > 0 ? ' style="-webkit-mask-image:linear-gradient(to top,transparent ' + t[2] + 'px,#000 ' + t[3] + 'px);mask-image:linear-gradient(to top,transparent ' + t[2] + 'px,#000 ' + t[3] + 'px);' : ' style="';
      html += '<img class="sg-paint" alt="" decoding="async" src="' + t[0] + '"' + m + 'left:' + x0 + 'px;top:' + f1(SG.H - t[1] - 853 - y0) + 'px;width:480px;height:853px">';
    });
    html += '</div>';
    for (var k = s.lv[0]; k <= s.lv[s.lv.length - 1]; k++) html += sgBubble(P[k], y0);
    SG.side.forEach(function (q) { if (q.s === s.i) html += sgSideBubble(q, y0); });
    var c = s.country, by = s.bannerY;
    return html + '<div class="sg-banner" style="top:' + f1(by - y0) + 'px"><div class="sg-ribbon"><i class="sg-flag" aria-hidden="true">' + sgFlag(c) + '</i><b>' + esc(SHORT[c.toLowerCase()] || c) + '</b></div><small>' + (s.i === 0 ? 'Start · ' : '') + 'Level' + (s.last !== s.first ? 's ' + s.first + '–' + s.last : ' ' + s.first) + '</small></div>';
  }
  function sgSegHtml(s) {
    if (SG_PM) return sgPmHtml(s);
    if (sgPaintOk()) return sgPaintHtml(s);
    var W = SG.W, P = SG.pts, T = sgTheme(s.country), r = v2rng(sgHash(s.country + ':' + s.i)), y0 = s.y0, h = s.y1 - s.y0;
    var prevT = s.i > 0 ? sgTheme(SG.segs[s.i - 1].country) : T;
    var blocks = []; // [x, y, r] no-go circles for scenery
    var i0 = s.lv[0], i1 = s.lv[s.lv.length - 1];
    SG.samples.forEach(function (p) { if (p.y > y0 - 40 && p.y < y0 + h + 40) blocks.push([p.x, p.y, 26]); });
    for (var k = i0; k <= i1; k++) { var p = P[k], lr = p.x < W / 2 ? 1 : -1; blocks.push([p.x, p.y, 46]); blocks.push([p.x + lr * 62, p.y + 4, 34]); blocks.push([p.x, p.y - 46, 26]); }
    SG.side.forEach(function (q) { if (q.s === s.i) { blocks.push([q.x, q.y, 48]); for (var t = 0; t <= 1; t += .25) blocks.push([q.par.x + (q.x - q.par.x) * t, q.par.y + (q.y - q.par.y) * t, 18]); } });
    var by = s.bannerY; blocks.push([W / 2, by, 70]); blocks.push([W / 2 - 100, by, 56]); blocks.push([W / 2 + 100, by, 56]);
    function free(x, y, rad) { for (var i = 0; i < blocks.length; i++) { var b = blocks[i]; var dx = b[0] - x, dy = b[1] - y; if (dx * dx + dy * dy < (b[2] + rad) * (b[2] + rad)) return false; } return true; }
    var back = '', mid = [], front = '', under = '', key = SG_THEME_OF[s.country] || 'reef', reef = key === 'reef';
    if (SG_COAST[s.country] && !reef) back += sgCoast(s, T, r, W, y0, h, blocks);
    if (reef) for (var ik = i0; ik <= i1; ik++) back += sgIslet(P[ik].x, P[ik].y + 12, 50, 26);
    // ground speckles
    for (var g = 0; g < h / 22; g++) { var gx = r() * W, gy = y0 + r() * h; back += '<circle cx="' + f1(gx) + '" cy="' + f1(gy) + '" r="' + f1(1.6 + r() * 2.2) + '" fill="' + T.dot + '" opacity=".7"/>'; }
    // a river (or a lagoon channel) across taller areas, with a bridge where the road crosses it
    var kk = i0 + Math.max(0, Math.floor((i1 - i0) / 2));
    for (var ka = i0; ka < i1; ka++) if (P[ka].arch) { kk = ka; break; }
    if (h > 420 && r() < 0.8 && !P[kk].loop && !P[kk].hill && !(P[kk - 1] && P[kk - 1].hill)) {
      var ry = P[kk + 1] ? (P[kk].y + P[kk + 1].y) / 2 : P[kk].y - SG_SP / 2, amp = 14 + r() * 10;
      var rd = 'M-20 ' + f1(ry + amp) + ' C' + f1(W * .25) + ' ' + f1(ry - amp * 2) + ' ' + f1(W * .55) + ' ' + f1(ry + amp * 2) + ' ' + f1(W + 20) + ' ' + f1(ry - amp);
      back += '<path d="' + rd + '" fill="none" stroke="#6fb8d6" stroke-width="30" stroke-linecap="round" opacity=".55"/><path class="sg-river594" d="' + rd + '" fill="none" stroke="' + T.water + '" stroke-width="24" stroke-linecap="round"/>' +
        '<path class="sg-flow" d="' + rd + '" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="10 26" opacity=".75"/>';
      if (kk + 1 < P.length) {
        var bz = sgBez(P, kk), bp = sgAt(bz, .5), bp2 = sgAt(bz, .55), ang = Math.atan2(bp2.y - bp.y, bp2.x - bp.x) * 180 / Math.PI;
        under += '<g transform="translate(' + f1(bp.x) + ' ' + f1(bp.y) + ') rotate(' + f1(ang) + ')"><rect x="-26" y="-27" width="52" height="54" rx="6" fill="#c98f63" stroke="' + SG_OL + '" stroke-width="1.6"/>' +
          '<path d="M-26 -22 L26 -22 M-26 22 L26 22" stroke="#fff3e6" stroke-width="3" stroke-linecap="round"/></g>';
      }
      for (var xx = 0; xx < W; xx += 14) blocks.push([xx, ry + amp * Math.sin(xx / W * 6.28), 18]);
    }
    // landmarks: the art for every stop that has one, plus the country's own beside its banner
    var lms = [];
    for (var k2 = i0; k2 <= i1; k2++) { var id = LM_AT[P[k2].d.n]; if (id && LM_ART[id]) lms.push({ id: id, p: P[k2] }); }
    if (!lms.length && LM_COUNTRY[s.country]) lms.push({ id: LM_COUNTRY[s.country], p: P[i0] });
    lms.forEach(function (L, j) {
      var sz = 1.55, w = 56 * sz, hh = 72 * sz, p = L.p, side = p.x < W / 2 ? 1 : -1, tries = [[side, -6], [side, -40], [side, 30], [-side, -6], [-side, 30], [side, -70]];
      for (var t = 0; t < tries.length; t++) {
        var cx = clamp(p.x + tries[t][0] * (W * 0.36), w / 2 + 2, W - w / 2 - 2), cy = p.y + tries[t][1];
        if (free(cx, cy - hh * .35, 40)) {
          mid.push({ y: cy + hh * .45, s: '<svg class="sg-lm" x="' + f1(cx - w / 2) + '" y="' + f1(cy - hh * .55) + '" width="' + f1(w) + '" height="' + f1(hh) + '" viewBox="0 0 56 72" overflow="visible">' + LM_ART[L.id]() + '</svg>' });
          blocks.push([cx, cy - hh * .35 + 8, 42]); blocks.push([cx, cy + 12, 30]);
          break;
        }
      }
    });
    for (var hk = i0; hk < i1; hk++) if (P[hk].hill && P[hk + 1]) { var hx = P[hk].x + (P[hk + 1].x - P[hk].x) * .43, hy = P[hk].y - 95; blocks.push([hx, hy + 20, 95], [hx, hy + 110, 120], [hx - 120, hy + 140, 60], [hx + 120, hy + 140, 60]); } // 1.9.499 keep scenery off the hills
    // scenery: trees, houses, lamps, characters... on whatever space the road leaves
    var want = Math.round(h / 42), placed = 0, bears = 0;
    for (var tr = 0; tr < want * 7 && placed < want; tr++) {
      var kind = T.kinds[r() * T.kinds.length | 0];
      if (kind === 'bear' && bears >= 1) continue;
      if (kind === 'pond' && reef) continue;
      var sz2 = SG_SIZE[kind], sc = 0.85 + r() * 0.4, rad = sz2[0] * sc + 4;
      var x = 8 + r() * (W - 16), y = y0 + 30 + r() * (h - 40);
      if (!free(x, y - sz2[1] * sc * .4, rad * .9)) continue;
      blocks.push([x, y - sz2[1] * sc * .4, rad * .8]);
      if (kind === 'bear') bears++;
      var artUrl = null;
      var flip = r() < .5 ? -1 : 1, cls = (kind === 'tree' || kind === 'cotton' || kind === 'palm') ? ' class="sg-sway" style="animation-delay:-' + f1(r() * 4) + 's"' : '';
      var body = SG_ART[kind](T, r);
      mid.push({ y: y, s: (reef ? sgIslet(x, y - 2, 26 * sc + 6, 11 * sc + 3) : '') + '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + f1(sc * flip) + ' ' + f1(sc) + ')"><g' + cls + '>' + body + '</g></g>' });
      placed++;
    }
    mid.sort(function (a, b) { return a.y - b.y; });
    // country join: a sea crossing with a wooden bridge, so ferries still link the countries
    var fence = '', bridge = '';
    if (s.i > 0) {
      var fy = by + 40, seaH = Math.max(56, Math.min(90, (s.i > 0 ? 72 : 56)));
      var tro = key === 'reef' || key === 'jungle' || (SG_THEME_OF[SG.segs[s.i - 1].country] === 'reef');
      var seaC = tro ? '#1f8fd4' : '#2a9ad4', seaD = tro ? '#0e6eaa' : '#156fa8';
      fence = '<rect x="0" y="' + f1(fy - seaH / 2) + '" width="' + W + '" height="' + f1(seaH) + '" fill="' + seaD + '"/>' +
        '<rect x="0" y="' + f1(fy - seaH / 2) + '" width="' + W + '" height="' + f1(seaH) + '" fill="' + seaC + '" opacity=".7"/>' +
        '<path class="sg-flow" d="M-10 ' + f1(fy - 8) + ' Q' + f1(W * .25) + ' ' + f1(fy - 16) + ' ' + f1(W * .5) + ' ' + f1(fy - 6) + ' T' + f1(W + 10) + ' ' + f1(fy - 10) + '" fill="none" stroke="#fff" stroke-width="2.4" opacity=".55"/>' +
        '<path class="sg-flow" d="M-10 ' + f1(fy + 10) + ' Q' + f1(W * .3) + ' ' + f1(fy + 2) + ' ' + f1(W * .55) + ' ' + f1(fy + 12) + ' T' + f1(W + 10) + ' ' + f1(fy + 8) + '" fill="none" stroke="#bfe9ff" stroke-width="2" opacity=".7"/>' +
        '<path d="M0 ' + f1(fy - seaH / 2) + ' L' + W + ' ' + f1(fy - seaH / 2) + '" stroke="#fff" stroke-width="5" opacity=".8"/>' +
        '<path d="M0 ' + f1(fy + seaH / 2) + ' L' + W + ' ' + f1(fy + seaH / 2) + '" stroke="#fff" stroke-width="5" opacity=".8"/>';
      var bq = null; SG.samples.forEach(function (q, n) { if (!bq || Math.abs(q.y - fy) < Math.abs(bq.q.y - fy)) bq = { q: q, n: n }; });
      if (bq) { var qa = SG.samples[Math.max(0, bq.n - 1)], qb = SG.samples[Math.min(SG.samples.length - 1, bq.n + 1)], ba = Math.atan2(qb.y - qa.y, qb.x - qa.x) * 180 / Math.PI + 90;
        var fx = bq.q.x < W / 2 ? bq.q.x + 54 : bq.q.x - 54;
        bridge = '<g transform="translate(' + f1(bq.q.x) + ' ' + f1(fy) + ') rotate(' + f1(ba) + ')"><ellipse cx="6" cy="10" rx="50" ry="62" fill="rgba(20,40,70,.25)"/><image href="' + SG_BRIDGE + '" x="-48" y="-62" width="96" height="' + f1(96 * 1.38) + '"/></g>' +
          '<g class="sg-ferry" transform="translate(' + f1(fx) + ' ' + f1(fy + 6) + ')"><ellipse cx="0" cy="8" rx="22" ry="5" fill="rgba(15,40,70,.25)"/><path d="M-20 4 L20 4 L16 10 L-16 10 Z" fill="#fff8e8" stroke="#5c3a18" stroke-width="1.4"/><path d="M-8 4 L-6 -8 L6 -8 L8 4 Z" fill="#ff8c1a" stroke="#5c3a18" stroke-width="1.3"/><rect x="-3" y="-14" width="3" height="8" fill="#5c3a18"/><path d="M0 -14 L12 -10 L0 -10 Z" fill="#2aa83a"/></g>'; }
    }
    front += sgGate(s, T, W, by);
    var hereK = -1; P.forEach(function (p) { if (p.d.here) hereK = p.k; });
    var doneTo = hereK >= 0 ? hereK : (P.length && P[P.length - 1].d.done ? P.length - 1 : 0);
    var a0 = i0 - 2, a1 = i1 + 2;
    var dDone = sgRoad(P, a0, Math.min(a1, doneTo)), dAhead = sgRoad(P, Math.max(a0, doneTo), a1);
    var R3 = sg3d(s, P, a0, a1, doneTo, key, W, y0, h), road = R3.road;
    void dDone;
    SG.side.forEach(function (q) { if (q.s === s.i) road += '<path d="M' + f1(q.par.x) + ' ' + f1(q.par.y) + ' Q' + f1((q.par.x + q.x) / 2) + ' ' + f1(q.y + 30) + ' ' + f1(q.x) + ' ' + f1(q.y) + '" fill="none" stroke="' + (q.d.open ? '#ffb0cf' : '#e7d9e0') + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + (q.d.open ? '0' : '2 10') + '"/>'; });
    var grad = 'sgG' + s.i, vig = 'sgV' + s.i, edge = sgMix(T.g[1], '#6b3f7a', .3);
    var bg = '<svg class="sg-svg sg-bg" viewBox="0 ' + f1(y0) + ' ' + W + ' ' + f1(h) + '" width="' + W + '" height="' + f1(h) + '" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="' + grad + '" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="' + prevT.g[1] + '"/><stop offset="' + f1(Math.min(.9, SG_GAP / h)) + '" stop-color="' + T.g[1] + '"/><stop offset="1" stop-color="' + T.g[0] + '"/></linearGradient>' +
      '<linearGradient id="' + vig + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + edge + '" stop-opacity=".2"/><stop offset=".2" stop-color="' + edge + '" stop-opacity="0"/><stop offset=".8" stop-color="' + edge + '" stop-opacity="0"/><stop offset="1" stop-color="' + edge + '" stop-opacity=".2"/></linearGradient></defs>' +
      '<linearGradient id="sgF' + s.i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="' + f1(Math.min(.4, 70 / h)) + '" stop-color="#fff"/><stop offset="' + f1(1 - Math.min(.4, 70 / h)) + '" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<mask id="sgK' + s.i + '" maskContentUnits="userSpaceOnUse"><rect x="0" y="' + f1(y0) + '" width="' + W + '" height="' + f1(h) + '" fill="url(#sgF' + s.i + ')"/></mask>' +
      '<rect x="0" y="' + f1(y0) + '" width="' + W + '" height="' + f1(h + 1) + '" fill="' + sgMix(T.g[0], T.g[1], .5) + '"/>' +
      '<image mask="url(#sgK' + s.i + ')" class="sg-road-art" href="' + sgRoadArt(s.country, key) + '" x="0" y="' + f1(y0) + '" width="' + W + '" height="' + f1(h) + '" preserveAspectRatio="xMidYMid slice"></image>' +
      '<rect x="0" y="' + f1(y0) + '" width="' + W + '" height="' + f1(h + 1) + '" fill="url(#' + grad + ')" opacity=".28"/><rect x="0" y="' + f1(y0) + '" width="' + W + '" height="' + f1(h + 1) + '" fill="url(#' + vig + ')"/></svg>';
    var svg = bg + sgFar(s, key, T, r, W, h) + '<svg class="sg-svg" viewBox="0 ' + f1(y0) + ' ' + W + ' ' + f1(h) + '" width="' + W + '" height="' + f1(h) + '" aria-hidden="true" focusable="false">' +
      back + fence + under + road + R3.hills + R3.cover + bridge + front +
      mid.map(function (m) { return m.s; }).join('') + '</svg>';
    // bubbles + labels + banner (real buttons, so they stay tappable and readable)
    var html = svg;
    var pr = v2rng(sgHash(s.country + ':props'));
    var FR = [
      function () { return '<ellipse cx="50" cy="114" rx="28" ry="7" fill="rgba(40,20,10,.22)"/><circle cx="50" cy="70" r="32" fill="#e8360e" stroke="#5c3a18" stroke-width="2.4"/><ellipse cx="38" cy="58" rx="10" ry="6" fill="#fff" opacity=".35"/><path d="M50 40 q8 -18 18 -6" fill="none" stroke="#2aa83a" stroke-width="4" stroke-linecap="round"/><rect x="47" y="36" width="5" height="12" rx="1.5" fill="#6d3910"/>'; },
      function () { return '<ellipse cx="50" cy="114" rx="28" ry="7" fill="rgba(40,20,10,.22)"/><circle cx="50" cy="70" r="32" fill="#ff8c1a" stroke="#5c3a18" stroke-width="2.4"/><ellipse cx="38" cy="58" rx="10" ry="6" fill="#fff" opacity=".35"/><path d="M50 70 l14 14 M50 70 l-14 14 M50 70 l14 -14 M50 70 l-14 -14" stroke="#e86a00" stroke-width="1.6" opacity=".55"/><path d="M50 40 q8 -18 18 -6" fill="none" stroke="#2aa83a" stroke-width="4" stroke-linecap="round"/>'; },
      function () { return '<ellipse cx="52" cy="114" rx="30" ry="7" fill="rgba(40,20,10,.22)"/><path d="M18 86 Q28 40 70 36 Q92 54 86 88 Q60 108 28 96 Z" fill="#ffe14a" stroke="#5c3a18" stroke-width="2.4"/><path d="M70 36 Q78 30 86 40" fill="none" stroke="#5c3a18" stroke-width="2.2"/><ellipse cx="48" cy="62" rx="10" ry="5" fill="#fff" opacity=".35"/>'; },
      function () { return '<ellipse cx="50" cy="114" rx="30" ry="7" fill="rgba(40,20,10,.22)"/><path d="M16 86 A36 36 0 0 1 84 86 L76 94 A26 26 0 0 0 24 94 Z" fill="#2aa83a" stroke="#5c3a18" stroke-width="2"/><path d="M22 84 A30 30 0 0 1 78 84 L70 90 A20 20 0 0 0 30 90 Z" fill="#e8360e"/><circle cx="40" cy="70" r="2.2" fill="#1a1208"/><circle cx="56" cy="74" r="2.2" fill="#1a1208"/><circle cx="48" cy="80" r="2" fill="#1a1208"/>'; },
      function () { return '<ellipse cx="50" cy="114" rx="26" ry="7" fill="rgba(40,20,10,.22)"/><circle cx="38" cy="78" r="14" fill="#7b2fd0" stroke="#5c3a18" stroke-width="1.6"/><circle cx="54" cy="78" r="14" fill="#6a21c4" stroke="#5c3a18" stroke-width="1.6"/><circle cx="46" cy="64" r="13" fill="#8b3de0" stroke="#5c3a18" stroke-width="1.6"/><circle cx="62" cy="66" r="11" fill="#7b2fd0" stroke="#5c3a18" stroke-width="1.6"/><path d="M46 50 q10 -16 22 -4" fill="none" stroke="#2aa83a" stroke-width="3.5" stroke-linecap="round"/>'; },
      function () { return '<ellipse cx="50" cy="114" rx="26" ry="7" fill="rgba(40,20,10,.22)"/><ellipse cx="50" cy="78" rx="22" ry="28" fill="#ffd000" stroke="#5c3a18" stroke-width="2.2"/><path d="M38 64 L62 92 M62 64 L38 92 M50 52 L50 104" stroke="#e8a800" stroke-width="1.5"/><path d="M36 50 L50 18 L64 50" fill="#2aa83a" stroke="#5c3a18" stroke-width="1.6"/><path d="M42 50 L50 28 L58 50" fill="#1f9e3a"/>'; }
    ];
    var pn = pr() * FR.length | 0; function prop(x, y, hgt, sd) { hgt = Math.min(hgt, 120); var w = hgt * 0.85; if (sd) x += sd * (70 + w / 2); x = clamp(x, w / 2 + 18, W - w / 2 - 18); for (var b = Math.max(0, i0 - 1); b <= Math.min(P.length - 1, i1 + 1); b++) if (Math.abs(P[b].x - x) < w / 2 + 40 && P[b].y > y - hgt - 40 && P[b].y < y + 36) return ''; for (b = 0; b < SG.samples.length; b++) { var sq = SG.samples[b]; if (sq.y > y - hgt * .85 && sq.y < y + 30 && Math.abs(sq.x - x) < w * .4 + 34) return ''; } var body = FR[(pn += 1) % FR.length](); return '<span class="sg-prop" aria-hidden="true" style="left:' + f1(x - w / 2) + 'px;top:' + f1(y - hgt - y0) + 'px;width:' + f1(w) + 'px;height:' + f1(hgt) + 'px"><svg viewBox="0 0 100 120" width="100%" height="100%" overflow="visible">' + body + '</svg></span>'; }
    for (var k4 = i0; k4 <= i1; k4++) {
      var pp = P[k4], sd = pp.x < W / 2 ? -1 : 1;
      html += prop(pp.x, pp.y + 18, 112 + pr() * 34, sd);
      if (k4 < i1) html += prop(W / 2 - sd * (W * .36), (pp.y + P[k4 + 1].y) / 2 + 40, 122 + pr() * 40, 0);
    }
    // 1.9.599 A small sparkle on each finished stretch of road, up to the current level.
    var still599 = sgReduce(), sparked599 = 0;
    for (var k6 = Math.max(0, i0); k6 < Math.min(P.length - 1, i1 + 1) && sparked599 < 8; k6++) {
      var A6 = P[k6], B6 = P[k6 + 1];
      if (!A6 || !B6 || !A6.d || !B6.d || !A6.d.done || !(B6.d.done || B6.d.here)) continue;
      var mx6 = (A6.x + B6.x) / 2, my6 = (A6.y + B6.y) / 2;
      if (my6 < y0 + 8 || my6 > y0 + h - 8) continue;
      html += '<i class="sg-spk sg-spk-done" style="left:' + f1(mx6) + 'px;top:' + f1(my6 - y0) + 'px;animation-delay:-' + f1((sparked599 * 0.4) % 3) + 's' + (still599 ? ';animation:none;opacity:.9' : '') + '"></i>';
      sparked599++;
    }
    for (var k3 = i0; k3 <= i1; k3++) html += sgBubble(P[k3], y0);
    SG.side.forEach(function (q) { if (q.s === s.i) html += sgSideBubble(q, y0); });
    var c = s.country, firstN = s.first, lastN = s.last;
    html += '<div class="sg-banner" style="top:' + f1(by - y0) + 'px"><div class="sg-ribbon"><i class="sg-flag" aria-hidden="true">' + sgFlag(c) + '</i><b>' + esc(SHORT[c.toLowerCase()] || c) + '</b></div>' +
      '<small>' + (s.i === 0 ? 'Start · ' : '') + 'Level' + (lastN !== firstN ? 's ' : ' ') + firstN + (lastN !== firstN ? '–' + lastN : '') + '</small></div>';
    if (s.i === SG.segs.length - 1) html += '<div class="sg-soon" style="top:' + f1(SG_TOP * .45) + 'px"><b>🚧 More countries coming soon</b><span>Keep collecting stars!</span></div>';
    return html;
  }
  var SG_STAR = 'M12 2.2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.8l1.4-6.8L2.2 9.3l6.9-.8z';
  function sgStars(n, onlyOn) {
    return '<span class="sg-st" aria-hidden="true">' + [0, 1, 2].map(function (i) {
      if (onlyOn && i >= n) return '';
      return '<i class="' + (i < n ? 'on' : '') + '"><img src="' + (i < n ? SG_STAR_ON : SG_STAR_OFF) + '" alt=""></i>';
    }).join('') + '</span>';
  }
  var SG_LOCK = '<em class="sg-lock" aria-hidden="true"><img src="' + SG_MAP_LOCK + '" alt=""></em>';
  function sgBubble(p, y0) {
    var d = p.d, W = SG.W, lr = p.x < W / 2 ? 'r' : 'l';
    var cls = 'sg-lv ' + (d.here ? 'here' : d.done ? 'done' : d.open ? 'open' : 'locked') + (d.hard ? ' hard' : '') + (d.sarah ? ' sarah' : '') + ' c' + (d.n % 5) + (d.done && d.stars >= 3 ? ' s3' : '');
    return '<button type="button" class="' + cls + '" data-n="' + d.n + '" style="left:' + Math.round(p.x) + 'px;top:' + Math.round(p.y - y0) + 'px" aria-label="' + esc(d.aria) + '">' +
      '<span class="sg-ball"><b>' + d.n + '</b>' + (d.hard ? '<em class="sg-hard" aria-hidden="true">🔥</em>' : '') + (!d.open ? SG_LOCK : '') + '</span>' +
      (d.done ? sgStars(d.stars) : '') + (d.badge ? '<span class="sg-badge" aria-hidden="true">' + d.badge + '</span>' : '') +
      '<span class="sg-name ' + lr + '" aria-hidden="true">' + esc(d.place) + '</span></button>';
  }
  function sgSideBubble(q, y0) {
    var d = q.d;
    return '<button type="button" class="sg-lv sg-side ' + (d.done ? 'done' : d.open ? 'open' : 'locked') + (d.here ? ' here-side' : '') + (q.s568 && d.done ? ' s568-done' : '') + '" data-n="' + esc(d.n) + '" style="left:' + f1(q.x) + 'px;top:' + f1(q.y - y0) + 'px" aria-label="' + esc(d.aria) + '">' +
      '<span class="sg-ball"><b>' + esc(d.icon) + '</b></span>' + (d.done ? sgStars(1, true) : '') + '<span class="sg-name ' + (q.s568 && !q.below ? 's568-above ' : '') + (q.x < SG.W / 2 ? 'r' : 'l') + '" aria-hidden="true">' + esc(d.name) + '</span></button>';
  }

  /* ---- shell, styles, lazy rendering ---- */
  function sgStyle() {
    if (document.getElementById('sr-saga-style')) return;
    var st = document.createElement('style');
    st.id = 'sr-saga-style';
    st.textContent = [
      '#sr-saga{position:absolute;inset:0;z-index:6;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;background:#d4f5b5;display:none;scroll-padding-top:calc(env(safe-area-inset-top,0px) + 88px)}',
      '#map.sr-saga-on #sr-saga{display:block}',
      '#sr-saga.sg-tilt{top:auto;bottom:0;left:-6%;right:-6%;height:116%;transform-origin:50% 100%;transform:perspective(' + SG_PERSP + 'px) rotateX(' + SG_TILT + 'deg);scrollbar-width:none;-webkit-mask-image:linear-gradient(transparent 0,#000 7%);mask-image:linear-gradient(transparent 0,#000 7%)}',
      '#sr-saga.sg-tilt::-webkit-scrollbar{display:none}',
      '#sr-saga-sky,#sr-saga-haze{position:absolute;left:0;right:0;top:0;pointer-events:none;display:none}',
      '#sr-saga-sky{z-index:5;height:19%;background:#bfe6ff center bottom/auto 100% no-repeat}',
      '#sr-saga-haze{z-index:6;top:7%;height:9%;background:linear-gradient(rgba(236,250,255,0),rgba(236,250,255,.45) 40%,rgba(236,250,255,0))}',
      '#map.sr-saga-on #sr-saga-sky,#map.sr-saga-on #sr-saga-haze{display:block}',
      '.sg-prop{position:absolute;z-index:1;pointer-events:none;transform-origin:50% 100%;filter:drop-shadow(0 6px 3px rgba(23, 39, 78,.22))}',
      '.sg-lv,.sg-banner{transform-origin:50% 50%}','.sg-lv{scale:' + SG_BB + '}','.sg-pw{position:absolute;inset:0;overflow:hidden;pointer-events:none}','.sg-paint{position:absolute;pointer-events:none;user-select:none;max-width:none}','.sg-pbg{position:absolute;inset:0;background:#f6e7d8}',
      '.sg-spk{position:absolute;z-index:1;width:14px;height:14px;margin:-7px 0 0 -7px;pointer-events:none;background:#fff;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);opacity:0;animation:sgSpk 3s ease-in-out infinite}',
      '.sg-spk-done{width:12px;height:12px;margin:-6px 0 0 -6px;background:#fff4b0;filter:drop-shadow(0 0 3px #ffd45c);z-index:2}',
      '@keyframes sgSpk{0%,100%{opacity:0;transform:scale(.3)}45%{opacity:1;transform:scale(1.1) rotate(45deg)}60%{opacity:.8;transform:scale(.8) rotate(60deg)}}',
      '#map.sr-saga-on #mapview,#map.sr-saga-on #sr-country-card,#map.sr-saga-on #sr-level-chip,#map.sr-saga-on #sr-nav,#map.sr-saga-on #sr-world-btn,#map.sr-saga-on #sr-findme-btn,#map.sr-saga-on #sr-focus,#map.sr-saga-on .sr-v2-clouds,#map.sr-saga-on .sr-hint{visibility:hidden!important;pointer-events:none!important}',
      '#map.sr-saga-on #srtvReplay.fl{display:none}',
      '.sg-track{position:relative;width:100%}',
      '.sg-seg{position:absolute;left:0;right:0}',
      '.sg-svg{position:absolute;left:0;top:0;display:block}',
      '.sg-lv{position:absolute;width:66px;height:66px;margin:-33px 0 0 -33px;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;z-index:2;font:inherit}',
      '.sg-ball{position:absolute;inset:0;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 34% 28%,#fff 0 9%,#d1e9fe 10%,#7fbbff 48%,#4692e9 100%);border:3px solid #fff;box-shadow:0 4px 0 #3778c2,0 7px 12px rgba(29, 51, 101,.28);transition:transform .15s}',
      '.sg-lv.c1 .sg-ball{background:radial-gradient(circle at 34% 28%,#fff 0 9%,#d1ecff 10%,#5fb4ff 48%,#2f7fe0 100%);box-shadow:0 4px 0 #2a64b5,0 7px 12px rgba(30,60,110,.28)}',
      '.sg-lv.c2 .sg-ball{background:radial-gradient(circle at 34% 28%,#fff 0 9%,#fff0c4 10%,#ffc53d 48%,#f09a18 100%);box-shadow:0 4px 0 #c27512,0 7px 12px rgba(120,70,10,.28)}',
      '.sg-lv.c3 .sg-ball{background:radial-gradient(circle at 34% 28%,#fff 0 9%,#d7f7d0 10%,#5fd17a 48%,#2ea957 100%);box-shadow:0 4px 0 #23864a,0 7px 12px rgba(20,90,40,.28)}',
      '.sg-lv.c4 .sg-ball{background:radial-gradient(circle at 34% 28%,#fff 0 9%,#eadcff 10%,#a982ff 48%,#7a52e0 100%);box-shadow:0 4px 0 #5d3cb5,0 7px 12px rgba(60,30,110,.28)}',
      '.sg-lv.locked .sg-ball{background:radial-gradient(circle at 34% 28%,#fff 0 9%,#f1eef2 10%,#d6d0da 50%,#b9b1bf 100%);box-shadow:0 4px 0 #988e9f,0 6px 10px rgba(60,50,70,.18)}',
      '.sg-ball b{font:900 25px/1 system-ui,-apple-system,"Segoe UI",sans-serif;color:#fff;-webkit-text-stroke:1.2px rgba(30, 54, 110,.55);text-shadow:0 2px 0 rgba(27, 47, 93,.35);letter-spacing:-.5px}',
      '.sg-lv.locked .sg-ball b{color:#f8f6f9;-webkit-text-stroke:1.2px rgba(90,80,100,.45);text-shadow:0 2px 0 rgba(90,80,100,.25)}',
      '.sg-hard{position:absolute;left:-6px;top:-6px;font-size:17px;font-style:normal}',
      '.sg-badge{position:absolute;right:-12px;top:-10px;font-size:18px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.2))}',
      '.sg-lv:active .sg-ball{transform:scale(.93)}',
      '.sg-st{position:absolute;left:50%;top:-17px;transform:translateX(-50%);display:flex;gap:0;white-space:nowrap}',
      '.sg-name{position:absolute;top:50%;transform:translateY(-50%);max-width:112px;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,.88);color:#345780;font:700 11.5px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 2px 0 rgba(82, 122, 168,.18);pointer-events:none}',
      '.sg-name.r{left:72px}.sg-name.l{right:72px}',
      '.sg-lv.locked .sg-name{color:#8d8094;background:rgba(255,255,255,.7)}',
      '.sg-lv.here{width:80px;height:80px;margin:-40px 0 0 -40px;z-index:3}',
      '.sg-lv.here .sg-ball{border-width:4px;box-shadow:0 5px 0 #3778c2,0 0 0 6px rgba(255,255,255,.75),0 0 22px 8px rgba(120, 183, 255,.55)}',
      '.sg-lv.here .sg-ball b{font-size:30px}',
      '.sg-lv.here .sg-name{left:86px;right:auto;font-size:12.5px;background:#fff;color:#1976e1}',
      '.sg-lv.here .sg-name.l{left:auto;right:86px}',
      '.sg-ring{position:absolute;inset:-10px;border-radius:50%;border:4px solid rgba(140, 194, 255,.75);pointer-events:none;opacity:0}',
      '.sg-me{position:absolute;left:50%;top:-58px;width:46px;height:46px;margin-left:-23px;border-radius:50% 50% 50% 50%;background:var(--ic,#fff);border:3px solid #fff;box-shadow:0 3px 8px rgba(29, 51, 101,.35);display:flex;align-items:center;justify-content:center;font-size:25px;line-height:1;z-index:4;pointer-events:none}',
      '.sg-me:after{content:"";position:absolute;left:50%;bottom:-9px;margin-left:-7px;border:7px solid transparent;border-top-color:#fff;border-bottom:0}',
      '.sg-lv.here .sg-st{display:none}',
      '.sg-pals{position:absolute;top:50%;transform:translateY(-50%);display:flex;gap:2px;pointer-events:none}',
      '.sg-pals.r{left:-40px}.sg-pals.l{right:-40px}',
      '.sg-pals i{width:26px;height:26px;border-radius:50%;background:var(--ic,#fff);border:2px solid #fff;box-shadow:0 2px 4px rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center;font-size:14px;font-style:normal}',
      // 1.9.485 Named family-avatar markers on the road, opposite the city label, stacked when several share a stop.
      // 1.9.491 Friends (non-family) also appear on the road, but only for Shane (isShaneOnly / PRIVATE_OK + IBScores.isShane).
      '.sg-whos{position:absolute;top:50%;display:flex;flex-direction:column;align-items:center;gap:6px;z-index:5;pointer-events:none;transform:translateY(-50%)}',
      '.sg-whos.r{left:78px}.sg-whos.l{right:78px}',
      '.sg-lv.here .sg-whos.r{left:92px}.sg-lv.here .sg-whos.l{right:92px}',
      '.sg-who{display:flex;flex-direction:column;align-items:center;max-width:76px}',
      '.sg-who .sg-av{width:36px;height:36px;border-radius:50%;border:2.5px solid #fff;box-shadow:0 2px 6px rgba(29, 51, 101,.28);display:flex;align-items:center;justify-content:center;overflow:hidden;font:800 12px/1 ui-rounded,system-ui,sans-serif;color:#fff;letter-spacing:.02em}',
      '.sg-who .sg-av img{width:100%;height:100%;object-fit:cover;display:block}',
      '.sg-who em{margin-top:2px;font:800 10px/1.2 ui-rounded,system-ui,sans-serif;font-style:normal;color:#12285a;background:rgba(255,255,255,.94);border-radius:8px;padding:1px 6px;max-width:76px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;box-shadow:0 1px 0 rgba(82, 122, 168,.18)}',
      '.sg-who.me .sg-av{width:42px;height:42px;border-color:#ffe566;box-shadow:0 0 0 3px #ff9c2a,0 3px 8px rgba(180,80,0,.28);font-size:13px}',
      '.sg-who.me em{background:#3d98ff;color:#fff}',
      '.sg-side{width:58px;height:58px;margin:-29px 0 0 -29px}',
      '.sg-side .sg-ball{background:radial-gradient(circle at 34% 28%,#fff 0 9%,#fff4d6 10%,#ffd36e 50%,#ff9a3c 100%);box-shadow:0 4px 0 #c46a1c,0 6px 10px rgba(120,60,20,.25)}',
      '.sg-side.locked .sg-ball{filter:grayscale(.85) brightness(1.08)}',
      '.sg-side .sg-name{top:auto;bottom:-24px;left:50%;right:auto;transform:translateX(-50%);max-width:120px}',
      '.sg-side .sg-ball b{font-size:26px;-webkit-text-stroke:0;text-shadow:none}',
      '.sg-side.here-side .sg-ball{box-shadow:0 4px 0 #c46a1c,0 0 0 5px rgba(255,255,255,.75),0 0 18px 6px rgba(255,190,90,.6)}',
      '.sg-banner{position:absolute;left:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;z-index:1;pointer-events:none;width:280px}',
      '.sg-ribbon{position:relative;display:flex;align-items:center;gap:8px;padding:6px 20px 7px;min-width:140px;justify-content:center;background:linear-gradient(#8fc3ff,#58a3f8);color:#fff;border-radius:6px;box-shadow:0 4px 0 #397dcb,0 8px 14px rgba(36, 62, 124,.25);font:900 17px/1.1 system-ui,-apple-system,"Segoe UI",sans-serif;text-shadow:0 2px 0 rgba(23, 85, 158,.45);white-space:nowrap}',
      '.sg-ribbon:before,.sg-ribbon:after{content:"";position:absolute;top:9px;width:22px;height:100%;background:#468fe2;z-index:-1;box-shadow:0 4px 0 #3171ba}',
      '.sg-ribbon:before{left:-16px;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,9px 50%)}',
      '.sg-ribbon:after{right:-16px;clip-path:polygon(0 0,100% 0,calc(100% - 9px) 50%,100% 100%,0 100%)}',
      '.sg-flag{font-style:normal;font-size:22px;line-height:1;filter:drop-shadow(0 1px 1px rgba(0,0,0,.25))}',
      '.sg-banner small{margin-top:9px;padding:3px 10px;border-radius:999px;background:rgba(255,255,255,.85);color:#436791;font:700 11px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 2px 0 rgba(82, 122, 168,.15);white-space:nowrap}',
      '.sg-soon{position:absolute;left:50%;transform:translate(-50%,-50%);text-align:center;padding:10px 16px;border-radius:18px;background:rgba(255,255,255,.9);box-shadow:0 4px 0 rgba(82, 122, 168,.2);color:#436791;font:12px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif;pointer-events:none}',
      '.sg-soon b{display:block;font-size:14px;color:#1976e1}',
      '#sr-saga-ui{position:absolute;left:0;right:0;bottom:calc(var(--sg-foot,110px) + 10px);z-index:21;display:none;pointer-events:none;padding:0 12px;justify-content:space-between;align-items:flex-end}',
      '#map.sr-saga-on #sr-saga-ui{display:flex}',
      'body:not(.onmap) #sr-saga-ui,body:not(.onmap) #sr-saga-area{display:none!important}',
      '#sr-saga-ui button{pointer-events:auto;flex:none;width:auto;min-width:0;max-width:none;margin:0;white-space:nowrap;border:2px solid #fff;border-radius:999px;background:#fff;color:#1976e1;font:800 14px/1 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 3px 0 #9bc7f9,0 6px 12px rgba(36, 62, 124,.18);height:46px;padding:0 15px;cursor:pointer}',
      '#sr-saga-ui .sg-right{display:flex;gap:8px}',
      '#sr-saga-ui .sg-clip{width:46px;padding:0;font-size:19px}',
      '#sr-saga-ui .sg-find i{font-style:normal;display:inline-block;margin-right:4px;transition:transform .2s}',
      '#sr-saga-area{position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 86px);transform:translateX(-50%);z-index:21;height:30px;padding:0 12px;display:none;align-items:center;gap:6px;font-size:13px;color:#436791;white-space:nowrap;pointer-events:none}',
      '#sr-saga-area i{font-style:normal;font-size:16px}',
      '#sr-world-back{position:absolute;left:12px;bottom:calc(var(--sg-foot,110px) + 70px);z-index:22;display:none;border:2px solid #fff;border-radius:999px;background:linear-gradient(#8fc3ff,#58a3f8);color:#fff;font:800 14px/1 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 3px 0 #397dcb,0 6px 12px rgba(36, 62, 124,.2);height:46px;padding:0 16px;cursor:pointer}',
      '#map.sr-saga-off #sr-world-back{display:block}',
      'body:not(.onmap) #sr-world-back{display:none!important}',
      '.sg-seg{contain:style}',
      '.sg-ball{overflow:visible;-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision}',
      '.sg-ball:after{content:"";position:absolute;inset:0;border-radius:50%;pointer-events:none;background:radial-gradient(ellipse 60% 22% at 38% 17%,rgba(255,255,255,.7),rgba(255,255,255,0)),radial-gradient(ellipse 80% 40% at 50% 104%,rgba(20, 38, 80,.2),rgba(20, 38, 80,0))}',
      '.sg-lv.s3 .sg-ball{border-color:#ffe9a3;box-shadow:0 4px 0 #3778c2,0 0 0 3px #ffc938,0 7px 12px rgba(29, 51, 101,.28)}',
      '.sg-lv.s3.c1 .sg-ball{box-shadow:0 4px 0 #2a64b5,0 0 0 3px #ffc938,0 7px 12px rgba(30,60,110,.28)}',
      '.sg-lv.s3.c2 .sg-ball{box-shadow:0 4px 0 #c27512,0 0 0 3px #ffc938,0 7px 12px rgba(120,70,10,.28)}',
      '.sg-lv.s3.c3 .sg-ball{box-shadow:0 4px 0 #23864a,0 0 0 3px #ffc938,0 7px 12px rgba(20,90,40,.28)}',
      '.sg-lv.s3.c4 .sg-ball{box-shadow:0 4px 0 #5d3cb5,0 0 0 3px #ffc938,0 7px 12px rgba(60,30,110,.28)}',
      '.sg-lock{position:absolute;right:-5px;bottom:-5px;width:24px;height:24px;border-radius:50%;background:linear-gradient(#fdfcfe,#dcd5e2);border:2px solid #fff;box-shadow:0 2px 0 #9a90a3,0 3px 5px rgba(60,40,80,.25);display:flex;align-items:center;justify-content:center;z-index:2}',
      '.sg-lock svg{width:14px;height:14px;display:block;fill:#8d7f99;stroke:#6f6379;stroke-width:1.4;stroke-linejoin:round}',
      '.sg-lock svg .sh{fill:none;stroke:#6f6379;stroke-width:2.2;stroke-linecap:round}',
      '.sg-lv.locked .sg-ball{opacity:.96}',
      '.sg-lv.locked .sg-ball:after{background:radial-gradient(ellipse 60% 22% at 38% 17%,rgba(255,255,255,.8),rgba(255,255,255,0)),repeating-linear-gradient(135deg,rgba(255,255,255,.22) 0 5px,rgba(255,255,255,0) 5px 10px)}',
      '.sg-st i{display:block;width:21px;height:21px;margin:0 -1px;font-style:normal;filter:drop-shadow(0 1.5px 0 rgba(120,70,20,.35))}',
      '.sg-st i img{display:block;width:100%;height:100%;object-fit:contain;pointer-events:none}',
      '.sg-st i:not(.on) img{opacity:.55}',
      '.sg-lock img{display:block;width:16px;height:16px;object-fit:contain}',
      '.sg-me{background-color:transparent;background-image:url(img/sugar-rush/map-pin-c91a3960.webp);background-repeat:no-repeat;background-position:center top;background-size:contain;border:0;border-radius:0;width:40px;height:56px;margin-left:-20px;top:-70px;box-shadow:none;font-size:20px}',
      '.sg-me:after{content:none;border:0}',
      '.sg-st i:nth-child(2){transform:translateY(-6px);width:25px;height:25px}',
      '.sg-st svg{display:block;width:100%;height:100%;fill:#dfe5ea;stroke:#bdaebb;stroke-width:1.5;stroke-linejoin:round;overflow:visible}',
      '.sg-st svg .sh{fill:none;stroke:rgba(255,255,255,.75);stroke-width:1.6;stroke-linecap:round}',
      '.sg-st i.on svg{fill:#ffd23f;stroke:#d58a10}',
      '.sg-st i.on svg .sh{stroke:#fff8c8}',
      '.sg-st{top:-21px}',
      '.sg-halo{position:absolute;left:50%;top:50%;width:132px;height:132px;margin:-66px 0 0 -66px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,255,255,.95) 0 34%,rgba(215, 236, 254,.75) 46%,rgba(150, 199, 255,.0) 70%);opacity:.9;z-index:-1}',
      '.sg-halo:before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,rgba(255,255,255,0),rgba(255,236,150,.85),rgba(255,255,255,0) 25%,rgba(150, 199, 255,.8) 50%,rgba(255,255,255,0) 75%,rgba(255,236,150,.85),rgba(255,255,255,0));-webkit-mask:radial-gradient(circle,transparent 0 40%,#000 44% 62%,transparent 68%);mask:radial-gradient(circle,transparent 0 40%,#000 44% 62%,transparent 68%)}',
      '.sg-ring2{inset:-20px;border-color:rgba(255,206,120,.65)}',
      '.sg-lv.here{z-index:4}',
      '.sg-ribbon{background-image:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,0) 52%),linear-gradient(#8fc3ff,#58a3f8)}',
      '.sg-ribbon .sg-flag{display:flex;align-items:center;justify-content:center;width:34px;height:34px;margin:-8px 0 -8px -14px;border-radius:50%;background:#fff;box-shadow:0 0 0 2.5px #9ccaff,0 3px 0 #397dcb;font-size:20px;filter:none;overflow:hidden}',
      '.sg-ribbon b{letter-spacing:.2px}',
      '.sg-banner small{background:linear-gradient(#fff,#ebf5fe);border:1.5px solid #fff}',
      '.sg-bg{z-index:0}',
      '.sg-farwrap{position:absolute;inset:0;overflow:hidden;pointer-events:none}',
      '.sg-far{position:absolute;left:0;display:block;will-change:transform}',
      '#sr-saga-air{position:sticky;top:0;height:0;z-index:5000;pointer-events:none;overflow:visible}',
      '#sr-saga-air i{position:absolute;top:-30px;display:block;width:10px;height:10px;opacity:0;transform:scale(var(--s,1))}',
      '#sr-saga-air[data-t=petal] i{width:11px;height:7px;border-radius:80% 0 80% 0;background:#b7d9ff}',
      '#sr-saga-air[data-t=snow] i{width:8px;height:8px;border-radius:50%;background:#fff;box-shadow:0 0 4px rgba(255,255,255,.9)}',
      '#sr-saga-air[data-t=spark] i{width:12px;height:12px;background:#fff7b8;clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%)}',
      '#sr-saga-air[data-t=leaf] i{width:11px;height:7px;border-radius:0 100% 0 100%;background:#6fd08a}',
      '@media (prefers-reduced-motion:reduce){#sr-saga-air{display:none}.sg-drift{animation:none}}',
      '@media (prefers-reduced-motion:no-preference){',
      ' .sg-sway{transform-box:fill-box;transform-origin:50% 100%;animation:sgSway 4.5s ease-in-out infinite alternate}',
      ' .sg-bob{animation:sgBob 2.4s ease-in-out infinite alternate}',
      ' .sg-glow{animation:sgGlow 3s ease-in-out infinite alternate}',
      ' .sg-flow{animation:sgFlow 6s linear infinite}',
      ' #sr-saga .sg-lv.here{animation:sr599floatNode 2.6s ease-in-out infinite}',
      ' .sg-lv.here .sg-ring{animation:sgRing 1.8s ease-out infinite}',
      ' .sg-lv.here .sg-ball{animation:sgPulse 1.8s ease-in-out infinite}',
      ' .sg-me{animation:sgMe 1.6s ease-in-out infinite alternate}',
      ' .sg-lv.sg-pop .sg-ball{animation:sgPop .7s cubic-bezier(.3,1.6,.5,1)}',
      ' .sg-drift{animation:sgDrift 50s ease-in-out infinite alternate}',
      ' .sg-twinkle{animation:sgTwinkle 5s linear infinite}',
      ' .sg-halo:before{animation:sgSpin 9s linear infinite}',
      ' .sg-lv.here .sg-ring2{animation:sgRing 1.8s ease-out .9s infinite}',
      ' .sg-ribbon{animation:sgSheen 1.6s ease-out .3s 1;background-size:100% 100%,100% 100%}',
      ' #sr-saga-air i{animation:sgFall var(--d,14s) linear var(--dl,0s) infinite}',
      ' #map:not(.sr-saga-on) #sr-saga-air i,body:not(.onmap) #sr-saga-air i{animation-play-state:paused}',
      '}',
      '@keyframes sgDrift{from{transform:translateX(-40px)}to{transform:translateX(60px)}}',
      '@keyframes sgTwinkle{to{stroke-dashoffset:-82}}',
      '@keyframes sgSpin{to{transform:rotate(360deg)}}',
      '@keyframes sgSheen{0%{filter:brightness(1.35)}100%{filter:brightness(1)}}',
      '@keyframes sgFall{0%{opacity:0;transform:translate3d(0,0,0) rotate(0) scale(var(--s,1))}12%{opacity:.85}88%{opacity:.85}100%{opacity:0;transform:translate3d(var(--sw,20px),var(--fall,860px),0) rotate(260deg) scale(var(--s,1))}}',
      '@keyframes sgSway{from{transform:rotate(-2.5deg)}to{transform:rotate(2.5deg)}}',
      '@keyframes sr599floatNode{0%,100%{translate:0 0}50%{translate:0 -6px}}',
      '@keyframes sgBob{from{transform:translateY(0)}to{transform:translateY(-3px)}}',
      '@keyframes sgGlow{from{opacity:.25}to{opacity:.7}}',
      '@keyframes sgFlow{to{stroke-dashoffset:-144}}',
      '@keyframes sgRing{0%{transform:scale(.85);opacity:.9}100%{transform:scale(1.35);opacity:0}}',
      '@keyframes sgPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}',
      '@keyframes sgMe{from{transform:translateY(0)}to{transform:translateY(-5px)}}',
      '@keyframes sgPop{0%{transform:scale(.4)}100%{transform:scale(1)}}',
      /* Spinning candy globe: equirectangular texture in a circular mask, no 3D library. */
      '#sr-globe{position:fixed;inset:0;width:100%;height:100%;height:100dvh;z-index:80;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 16px 28px;pointer-events:auto;box-sizing:border-box}',
      '#sr-globe[hidden]{display:none!important}',
      'body:not(.onmap) #sr-globe,body.ingame #sr-globe{display:none!important}',
      '.sr-globe-sky{position:absolute;inset:0;background:radial-gradient(circle at 50% 38%,#fff6e8 0 18%,#b8ecf4 48%,#7ed0e6 100%);}',
      '.sr-globe-stage{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;width:100%;max-width:380px}',
      '.sr-globe-ball{position:relative;width:min(78vw,320px);aspect-ratio:1;border-radius:50%;overflow:hidden;background:#5ec4c0;box-shadow:inset 0 0 0 3px rgba(255,255,255,.9),0 10px 28px rgba(30,70,100,.32);transform:scale(1);opacity:1;will-change:transform,opacity}',
      '.sr-globe-ball.zoom{transform:scale(2.55);opacity:0;transition:transform .7s cubic-bezier(.2,.85,.2,1),opacity .5s ease}',
      '.sr-globe-spin{position:absolute;top:0;left:0;height:100%;display:flex;flex-direction:row;transform:translate3d(var(--gx,0px),0,0)}',
      '.sr-globe-spin img{display:block;height:100%;width:auto;max-width:none;flex:0 0 auto;pointer-events:none;-webkit-user-drag:none}',
      '.sr-globe-spin.idle{animation:srGlobeSpin 28s linear infinite}',
      '@keyframes srGlobeSpin{from{transform:translate3d(var(--gx,0px),0,0)}to{transform:translate3d(calc(var(--gx,0px) - 50%),0,0)}}',
      '.sr-globe-shade{position:absolute;inset:0;border-radius:50%;pointer-events:none;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.5) 0 14%,transparent 42%),radial-gradient(circle at 50% 55%,transparent 46%,rgba(16,48,72,.32) 100%),linear-gradient(155deg,transparent 42%,rgba(12,36,64,.28) 100%)}',
      '.sr-globe-country{position:absolute;inset:0;z-index:0;background-position:center;background-size:cover;background-repeat:no-repeat;opacity:0;pointer-events:none}',
      '.sr-globe-country.on{opacity:1;transition:opacity .55s ease}',
      '.sr-globe-label{position:relative;z-index:2;margin:18px 0 0;padding:8px 16px;border-radius:999px;background:#fff;color:#1976e1;font:800 16px/1.1 ui-rounded,system-ui,sans-serif;box-shadow:0 3px 0 #9bc7f9;max-width:90%;text-align:center}',
      '.sr-globe-label[hidden]{display:none!important}',
      '.sr-globe-hint{position:relative;z-index:2;margin:14px 0 0;color:#2a6a88;font:700 13px/1.2 ui-rounded,system-ui,sans-serif;text-shadow:0 1px 0 rgba(255,255,255,.7)}',
      '.sr-globe-skip{position:absolute;z-index:3;top:max(12px,env(safe-area-inset-top,0px));right:max(12px,env(safe-area-inset-right,0px));min-height:44px;min-width:72px;padding:8px 16px;border:0;border-radius:22px;background:rgba(255,255,255,.94);color:#1f3a7a;font:800 15px/1 ui-rounded,system-ui,sans-serif;box-shadow:0 2px 0 #9bc7f9;cursor:pointer}',
      '.sr-globe-menu{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:10px;width:min(92vw,340px);margin-top:16px}',
      '.sr-globe-menu[hidden]{display:none!important}',
      '.sr-globe-resume{width:100%;min-height:54px;border:0;border-radius:27px;background:#2681ea;color:#fff;font:900 22px/1 ui-rounded,system-ui,sans-serif;box-shadow:0 4px 0 #0e67cc;cursor:pointer}',
      '.sr-globe-resume small{display:block;margin-top:5px;font:700 12px/1 ui-rounded,system-ui,sans-serif;color:#e5f2fe}',
      '.sr-globe-actions{display:flex;gap:8px;width:100%}',
      '.sr-globe-actions button{flex:1 1 0;min-height:44px;border:2px solid #b3d6ff;border-radius:18px;background:#fff;color:#0e67cc;font:800 14px/1.1 ui-rounded,system-ui,sans-serif;box-shadow:0 2px 0 #9bc7f9;cursor:pointer}',
      '#sr-globe.menu-on .sr-globe-hint,#sr-globe.menu-on .sr-globe-skip{display:none!important}',
      '#sr-globe.menu-on .sr-globe-ball{width:min(64vw,250px);transition:width .35s ease}',
      '@media (prefers-reduced-motion:reduce){.sr-globe-spin.idle{animation:none}.sr-globe-ball.zoom,.sr-globe-country.on,#sr-globe.menu-on .sr-globe-ball{transition:none!important}}'

    ].join('\n');
    document.head.appendChild(st);
  }

  function sgQuiet(fn) {
    try { obs.disconnect(); } catch (e) {}
    try { fn(); } finally {
      if (!busy) { var root = document.getElementById('map'); if (root) obs.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); }
    }
  }
  function sgShell() {
    var map = document.getElementById('map'), wrap = map && map.querySelector('.mapwrap');
    if (!wrap) return null;
    var box = document.getElementById('sr-saga');
    if (box) return box;
    sgStyle();
    box = document.createElement('div');
    box.id = 'sr-saga';
    if (SG_PM) { sgPmStyle(); box.classList.add('sg-pm'); map.classList.add('sg-pm-map'); }
    box.setAttribute('aria-label', 'Level road');
    box.innerHTML = '<div class="sg-track"></div>';
    var mv = document.getElementById('mapview');
    if (mv && mv.nextSibling) wrap.insertBefore(box, mv.nextSibling); else wrap.appendChild(box);
    box.addEventListener('scroll', function () { if (!SG.raf) SG.raf = requestAnimationFrame(function () { SG.raf = 0; sgQuiet(sgVisible); sgArea(); sgFindDir(); sgPar(); sgClipPlayers(); sgBill(); }); }, { passive: true });
    box.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.sg-lv') : null;
      if (!b) { if (placeOpen) hidePlace(); return; }
      var orig = document.querySelector('#path .lv[data-n="' + b.dataset.n + '"]');
      if (!orig) return;
      orig.click();
      setTimeout(function () { sgClearCard(b); }, 30);
    });
    var ui = document.createElement('div');
    ui.id = 'sr-saga-ui';
    ui.innerHTML = '<button type="button" class="sg-find" aria-label="Find my level"><i aria-hidden="true">◎</i><span>Me</span></button>' +
      '<span class="sg-right"><button type="button" class="sg-clip" aria-label="Replay the travel clip" title="Replay trip">🎬</button></span>';
    ui.querySelector('.sg-find').addEventListener('click', function () { sgFind(true); });
    ui.querySelector('.sg-clip').addEventListener('click', function () { try { if (window.SugarRushTravel) window.SugarRushTravel.replay(); } catch (e) {} });
    map.appendChild(ui);
    var area = document.createElement('div');
    area.id = 'sr-saga-area';
    area.setAttribute('aria-live', 'polite');
    map.appendChild(area);
    window.addEventListener('resize', function () { SG.sig = ''; });
    return box;
  }
  function sgVisible() {
    var box = document.getElementById('sr-saga');
    if (!box || !SG.segs.length) return;
    var track = box.firstChild, top = box.scrollTop - 700, bot = box.scrollTop + (box.clientHeight || 800) + 700;
    SG.segs.forEach(function (s) {
      var near = s.y1 > top && s.y0 < bot;
      var el = s.el;
      if (!el) {
        el = s.el = document.createElement('div');
        el.className = 'sg-seg';
        el.dataset.seg = String(s.i);
        el.style.top = f1(s.y0) + 'px';
        el.style.height = f1(s.y1 - s.y0) + 'px';
        el.style.zIndex = String(SG_PM ? 1000 + s.i : 2000 - s.i); // lower areas on top, so a star or face poking over a border still shows
        var T = sgTheme(s.country);
        el.style.background = 'linear-gradient(' + T.g[0] + ',' + T.g[1] + ')';
        track.appendChild(el);
      }
      if (near && !s.drawn) { el.innerHTML = sgSegHtml(s); s.drawn = true; s.far = null; sgDecorateHere(el); }
      else if (!near && s.drawn && (s.y1 < top - 1400 || s.y0 > bot + 1400)) { el.innerHTML = ''; s.drawn = false; }
    });
    sgBill();
  }
  var FAMILY_AV_COL = ['#2A6F6F', '#8B2E2E', '#3F6E55', '#2E5270', '#A97820', '#6B3A8A'];
  function sgAvLetters(name) {
    var parts = String(name || '?').trim().split(/\s+/);
    return ((parts[0] || '?')[0] + (parts[1] ? parts[1][0] : (parts[0] || '  ')[1] || '')).toUpperCase();
  }
  function sgFamilyFace(name, i) {
    if (window.SugarRush && typeof window.SugarRush.familyFaceHtml === 'function') {
      return window.SugarRush.familyFaceHtml(name, i).replace(/class="face av"/g, 'class="sg-av"').replace(/class="face av /g, 'class="sg-av ');
    }
    var nm = String(name || '').trim(), first = nm.split(/\s+/)[0] || '';
    if (/^Pippa$/i.test(first)) return '<span class="sg-av"><img src="img/friends/pippa.webp" alt=""></span>';
    var col = FAMILY_AV_COL[(nm.charCodeAt(0) + (i || 0)) % FAMILY_AV_COL.length];
    return '<span class="sg-av" style="background:' + col + '">' + esc(sgAvLetters(nm)) + '</span>';
  }
  function sgDecorateHere(root) {
    if (!root) return;
    Array.prototype.forEach.call(root.querySelectorAll('.sg-me, .sg-pals, .sg-whos'), function (el) { el.parentNode && el.parentNode.removeChild(el); });
    var here = root.querySelector('.sg-lv.here');
    if (here && !here.querySelector('.sg-halo')) {
      var ring = document.createElement('span'), halo = document.createElement('span'), ring2 = document.createElement('span');
      ring.className = 'sg-ring'; ring2.className = 'sg-ring sg-ring2'; halo.className = 'sg-halo';
      halo.setAttribute('aria-hidden', 'true');
      here.insertBefore(ring2, here.firstChild); here.insertBefore(ring, here.firstChild); here.insertBefore(halo, here.firstChild);
    }
    var by = {};
    var people = null;
    try {
      if (window.SugarRush && typeof window.SugarRush.roadPlayers === 'function') people = window.SugarRush.roadPlayers();
    } catch (e) { people = null; }
    if (people && people.length) {
      people.forEach(function (r) {
        var n = String(r.stop || '');
        if (!n) return;
        (by[n] = by[n] || []).push(r);
      });
    } else {
      Array.prototype.forEach.call(document.querySelectorAll('#racers .racer'), function (r) {
        var n = r.dataset.stop;
        if (!n) return;
        (by[n] = by[n] || []).push({ name: r.dataset.name, stop: n, mine: r.classList.contains('me') });
      });
    }
    Object.keys(by).forEach(function (n) {
      var lv = root.querySelector('.sg-lv[data-n="' + n + '"]');
      if (!lv) return;
      var name = lv.querySelector('.sg-name'), side = name && name.classList.contains('r') ? 'l' : 'r';
      var group = by[n].slice().sort(function (a, b) { return ((b.mine || (b.classList && b.classList.contains('me'))) ? 1 : 0) - ((a.mine || (a.classList && a.classList.contains('me'))) ? 1 : 0); });
      var cluster = document.createElement('span');
      cluster.className = 'sg-whos ' + side;
      group.forEach(function (r, i) {
        var nm = r.name || (r.dataset && r.dataset.name) || 'Player';
        if (window.SugarRush && typeof window.SugarRush.racerFirst === 'function') nm = window.SugarRush.racerFirst(nm);
        else nm = String(nm || 'Player').trim().split(/\s+/)[0] || 'Player';
        var isMe = !!(r.mine || (r.classList && r.classList.contains('me')));
        var who = document.createElement('span');
        who.className = 'sg-who' + (isMe ? ' me' : '') + (r.friend ? ' friend' : '');
        who.innerHTML = sgFamilyFace(nm, i) + '<em>' + esc(nm) + '</em>';
        who.setAttribute('aria-label', nm + (isMe ? ' (you)' : '') + ' is at this stop');
        cluster.appendChild(who);
      });
      lv.appendChild(cluster);
    });
    sgClipPlayers();
  }
  function sgClipPlayers() {
    var box = document.getElementById('sr-saga');
    if (!box) return;
    var hud = sgHudInset(box);
    var boxTop = box.getBoundingClientRect().top;
    var foot = document.getElementById('sr-playbar');
    var footTop = (foot && !foot.hidden) ? foot.getBoundingClientRect().top : (boxTop + box.clientHeight);
    Array.prototype.forEach.call(box.querySelectorAll('.sg-who'), function (el) {
      var b = el.getBoundingClientRect();
      var hide = b.top < boxTop + hud - 4 || b.bottom > footTop + 2;
      el.style.opacity = hide ? '0' : '';
      el.style.visibility = hide ? 'hidden' : '';
    });
  }
  function sgRefreshPlayers() {
    var box = document.getElementById('sr-saga');
    if (box) sgDecorateHere(box);
    sgClipPlayers();
  }
  function sgArea() {
    var box = document.getElementById('sr-saga'), area = document.getElementById('sr-saga-area');
    if (!box || !area || !SG.segs.length) return;
    var mid = box.scrollTop + box.clientHeight * 0.55, cur = SG.segs[0];
    SG.segs.forEach(function (s) { if (mid >= s.y0 && mid < s.y1) cur = s; });
    var html = '<i aria-hidden="true">' + sgFlag(cur.country) + '</i><span>' + esc(SHORT[cur.country.toLowerCase()] || cur.country) + '</span>';
    if (area.dataset.k !== html) { area.dataset.k = html; area.innerHTML = html; }
    var air = document.getElementById('sr-saga-air'), pt = SG_PARTICLE[SG_THEME_OF[cur.country] || 'reef'] || 'spark';
    if (air && air.dataset.t !== pt) { air.dataset.t = pt; air.style.setProperty('--fall', ((box.clientHeight || 800) + 40) + 'px'); }
  }
  function sgHereY() { var p = SG.pts[SG.here - 1]; return p ? p.y : null; }
  function sgFindDir() {
    var box = document.getElementById('sr-saga'), ui = document.getElementById('sr-saga-ui');
    if (!box || !ui) return;
    var y = sgHereY(), i = ui.querySelector('.sg-find i'), sp = ui.querySelector('.sg-find span');
    if (y == null || !i) return;
    var rel = y - box.scrollTop, off = rel < 90 ? 'up' : rel > box.clientHeight - 150 ? 'down' : '';
    var t = off === 'up' ? '▲' : off === 'down' ? '▼' : '◎';
    if (i.textContent !== t) i.textContent = t;
    var lab = 'Level ' + SG.here;
    if (sp.textContent !== lab) sp.textContent = lab;
  }
  /* 1.9.414 own eased glide (ease in-out, longer for longer trips); a touch or wheel stops it, reduced motion jumps */
  function sgGlide(box, top) {
    var from = box.scrollTop, dist = top - from;
    if (Math.abs(dist) < 2) { box.scrollTop = top; return; }
    var dur = clamp(380 + Math.abs(dist) * 0.32, 420, 1300), t0 = 0, id = ++SG.glide;
    function stop() { SG.glide++; }
    ['touchstart', 'wheel', 'pointerdown'].forEach(function (ev) { box.addEventListener(ev, stop, { once: true, passive: true }); });
    function step(ts) {
      if (id !== SG.glide) return;
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      box.scrollTop = from + dist * e;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function sgHudInset(box) {
    var bar = document.getElementById('mapbar');
    if (!bar || !box) return 88;
    var gap = bar.getBoundingClientRect().bottom - box.getBoundingClientRect().top;
    return Math.max(72, Math.ceil(gap + 12));
  }
  function sgPlayFoot() {
    var foot = document.getElementById('sr-playbar');
    if (!foot || foot.hidden) return 120;
    return Math.max(96, foot.offsetHeight || 0);
  }
  function sgScrollTo(y, smooth) {
    var box = document.getElementById('sr-saga');
    if (!box || y == null) return;
    var hud = sgHudInset(box);
    var foot = sgPlayFoot();
    var usable = Math.max(120, box.clientHeight - hud - foot);
    // Keep the current stop, and the country flag under it, above the Play button.
    var top = clamp(y - hud - Math.min(usable * 0.36, 200), 0, Math.max(0, box.scrollHeight - box.clientHeight));
    if (smooth && !sgReduce()) sgGlide(box, top); else { SG.glide++; box.scrollTop = top; }
    sgLiftFlags(box);
    sgQuiet(sgVisible); sgArea(); sgFindDir(); sgPar(); sgClipPlayers();
  }
  function sgLiftFlags(box) {
    if (!box) return;
    var edge = box.getBoundingClientRect().bottom - 16;
    for (var pass = 0; pass < 4; pass++) {
      var bump = 0;
      Array.prototype.forEach.call(box.querySelectorAll('.sg-banner'), function (el) {
        var r = el.getBoundingClientRect();
        if (r.height > 4 && r.bottom > edge && r.top < edge + r.height + 8) bump = Math.max(bump, r.bottom - edge);
      });
      if (bump < 2) break;
      var max = Math.max(0, box.scrollHeight - box.clientHeight);
      var next = Math.min(max, box.scrollTop + bump);
      if (next <= box.scrollTop + 0.5) break;
      box.scrollTop = next;
    }
  }
  /* far terrain drifts slower than the road; ambient petals / snow / sparkles / leaves follow the area you are in */
  function sgPar() {
    var box = document.getElementById('sr-saga');
    if (!box || !SG.segs.length || sgReduce()) return;
    var mid = box.scrollTop + (box.clientHeight || 800) / 2;
    SG.segs.forEach(function (s) {
      if (!s.drawn || !s.el) return;
      var f = s.far || (s.far = s.el.querySelector('.sg-far'));
      if (!f) return;
      var off = clamp((mid - (s.y0 + s.y1) / 2) * -0.14, -150, 150);
      f.style.transform = 'translate3d(0,' + Math.round(off) + 'px,0)';
    });
  }
  function sgAir(track) {
    var air = document.getElementById('sr-saga-air');
    if (air && air.parentNode === track) return air;
    air = document.createElement('div');
    air.id = 'sr-saga-air';
    air.setAttribute('aria-hidden', 'true');
    var h = '';
    for (var i = 0; i < 14; i++) h += '<i style="left:' + ((i * 37 + 11) % 97) + '%;--s:' + (0.7 + (i * 13 % 7) / 10).toFixed(2) + ';--d:' + (11 + (i * 7) % 9) + 's;--dl:-' + ((i * 5) % 13) + 's;--sw:' + (((i % 3) - 1) * 36) + 'px"></i>';
    air.innerHTML = h;
    track.insertBefore(air, track.firstChild);
    return air;
  }
  function sgFind(smooth) {
    if (SG.carBusy) return;
    hidePlace();
    var y = sgHereY();
    if (y == null) return;
    sgScrollTo(y, smooth);
    var b = document.querySelector('#sr-saga .sg-lv.here');
    if (b && !sgReduce()) { b.classList.remove('sg-pop'); void b.offsetWidth; b.classList.add('sg-pop'); }
  }
  function sgClearCard(b) {
    var card = document.getElementById('sr-place-card'), box = document.getElementById('sr-saga');
    if (!card || card.hidden || !box || !b) return;
    var cr = card.getBoundingClientRect(), br = b.getBoundingClientRect(), bx = box.getBoundingClientRect();
    var foot = parseFloat(getComputedStyle(document.getElementById('map')).getPropertyValue('--sg-foot')) || 110;
    var zoneTop = cr.bottom + 30, zoneBot = bx.bottom - foot - 70;
    if (zoneBot < zoneTop) zoneTop = zoneBot;
    var cy = br.top + br.height / 2;
    if (cy >= zoneTop && cy <= zoneBot + 20) return;
    var want = (zoneTop + zoneBot) / 2;
    box.scrollTop = clamp(box.scrollTop + (cy - want), 0, Math.max(0, SG.H - box.clientHeight));
  }
  function sgOpen(country) {
    SG.on = true;
    var stage = document.getElementById('mapstage');
    picked = currentCountry() || picked;
    if (stage) stage.dataset.framed = '';
    sgSync(true);
    if (country && country !== currentCountry()) {
      var s = SG.segs.filter(function (x) { return x.country === country; })[0];
      if (s) { sgScrollTo(SG.pts[s.lv[0]].y - 60, false); return; }
    }
    sgFind(false);
  }

  var GLOBE_TEX = 'img/sugar-rush/map-globe-tex-58844eee.webp';
  var GLOBE_LON = {
    'New Zealand': 174, 'Cook Islands': -159.8, Tonga: -175.2, Samoa: -172,
    Australia: 134, 'Papua New Guinea': 147, 'Solomon Islands': 160, Vanuatu: 167,
    Fiji: 178, 'New Caledonia': 165.5, Indonesia: 118, Vietnam: 108,
    Malaysia: 102, Thailand: 101, Myanmar: 96, India: 79, Nepal: 84,
    Bangladesh: 90, 'Sri Lanka': 81, Singapore: 104, Cambodia: 105,
    Philippines: 122, Laos: 103, Bhutan: 90.5, Pakistan: 69,
    Afghanistan: 66, Iran: 53, Uzbekistan: 64, Kazakhstan: 66.5,
    China: 104, Taiwan: 121, Japan: 138, 'South Korea': 128,
    Palau: 134.5, 'Federated States of Micronesia': 158, 'Marshall Islands': 171,
    Nauru: 166.9, Kiribati: 173, Russia: 105, Mongolia: 103,
    Kyrgyzstan: 75, Oman: 57, 'United Arab Emirates': 54, 'Saudi Arabia': 45, Iraq: 44, Yemen: 45, Turkmenistan: 59, Tajikistan: 70, Maldives: 73.5, 'Timor-Leste': 126, Qatar: 51.2, Kuwait: 47.9, Bahrain: 50.5, Jordan: 36.5, Brunei: 114.7
  };
  function globeLon(c) { return GLOBE_LON[c] != null ? GLOBE_LON[c] : 174; }
  function globeFrac(lon) { return (((lon % 360) + 360) % 360) / 360; }
  var globeVoyage = null;
  function globeEase(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function globeEaseOut(t) { return 1 - Math.pow(1 - t, 4); }
  function globeBallW() {
    var b = document.getElementById('sr-globe-ball');
    return (b && b.clientWidth) || Math.min(320, (window.innerWidth || 360) * .78);
  }
  function globeXForLon(lon) {
    var D = globeBallW();
    return D / 2 - globeFrac(lon) * (D * 2);
  }
  function globeWrapX(x, texW) {
    if (!texW) return x;
    x = ((x % texW) + texW) % texW;
    if (x > 0) x -= texW;
    return x;
  }
  function globeSetX(x) {
    var spin = document.getElementById('sr-globe-spin');
    if (!spin) return;
    var wrapped = globeWrapX(x, globeBallW() * 2);
    spin.style.setProperty('--gx', wrapped.toFixed(2) + 'px');
    spin.style.transform = 'translate3d(' + wrapped.toFixed(2) + 'px,0,0)';
    if (globeVoyage) { globeVoyage.x = wrapped; globeVoyage.xRaw = x; }
  }
  function globeReduce() {
    return typeof sgReduce === 'function' ? sgReduce() : (typeof reduceMotion === 'function' && reduceMotion());
  }
  function ensureGlobe() {
    var map = document.getElementById('map');
    if (!map) return null;
    var el = document.getElementById('sr-globe');
    if (el && !document.getElementById('sr-globe-menu')) { try { el.remove(); } catch (e) {} el = null; }
    if (el) return el;
    el = document.createElement('div');
    el.id = 'sr-globe';
    el.hidden = true;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'World globe');
    el.innerHTML = '<div class="sr-globe-sky" aria-hidden="true"></div>' +
      '<div class="sr-globe-country" id="sr-globe-country" hidden></div>' +
      '<div class="sr-globe-stage">' +
      '<div class="sr-globe-ball" id="sr-globe-ball">' +
      '<div class="sr-globe-spin" id="sr-globe-spin">' +
      '<img alt="" draggable="false" src="' + GLOBE_TEX + '">' +
      '<img alt="" draggable="false" src="' + GLOBE_TEX + '">' +
      '</div><div class="sr-globe-shade" aria-hidden="true"></div></div>' +
      '<p class="sr-globe-label" id="sr-globe-label" hidden></p>' +
      '<p class="sr-globe-hint" id="sr-globe-hint">Tap to skip</p>' +
      '<div class="sr-globe-menu" id="sr-globe-menu" hidden>' +
      '<button type="button" class="sr-globe-resume" id="sr-globe-resume">Resume</button>' +
      '<div class="sr-globe-actions">' +
      '<button type="button" id="sr-globe-atlas">World map</button>' +
      '<button type="button" id="sr-globe-settings">Settings</button>' +
      '</div></div></div>' +
      '<button type="button" class="sr-globe-skip" id="sr-globe-skip">Skip</button>';
    (document.body || map).appendChild(el);
    el.addEventListener('click', function (e) {
      var t = e.target;
      if (t && (t.id === 'sr-globe-skip' || t.id === 'sr-globe-resume' || t.id === 'sr-globe-atlas' || t.id === 'sr-globe-settings' || (t.closest && t.closest('.sr-globe-menu')))) return;
      globeAdvance();
    });
    el.querySelector('#sr-globe-skip').addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      globeAdvance();
    });
    el.querySelector('#sr-globe-resume').addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      globeResume();
    });
    el.querySelector('#sr-globe-atlas').addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      globeShowAtlas();
    });
    el.querySelector('#sr-globe-settings').addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof setStartMenu === 'function') setStartMenu(true);
    });
    return el;
  }
  function globeClearTimers() {
    if (!globeVoyage) return;
    if (globeVoyage.raf) { try { cancelAnimationFrame(globeVoyage.raf); } catch (e) {} globeVoyage.raf = 0; }
    if (globeVoyage.to) { try { clearTimeout(globeVoyage.to); } catch (e) {} globeVoyage.to = 0; }
  }
  function globeHide() {
    globeClearTimers();
    var el = document.getElementById('sr-globe');
    var spin = document.getElementById('sr-globe-spin');
    var ball = document.getElementById('sr-globe-ball');
    var cimg = document.getElementById('sr-globe-country');
    var menu = document.getElementById('sr-globe-menu');
    if (spin) spin.classList.remove('idle');
    if (ball) { ball.classList.remove('zoom'); ball.style.transform = ''; ball.style.opacity = ''; }
    if (cimg) { cimg.classList.remove('on'); cimg.hidden = true; }
    if (menu) menu.hidden = true;
    if (el) { el.hidden = true; el.classList.remove('on'); el.classList.remove('menu-on'); }
    globeVoyage = null;
  }
  function globeFinish() {
    var country = (globeVoyage && globeVoyage.country) || currentCountry() || 'New Zealand';
    globeHide();
    if (typeof sgOpen === 'function') sgOpen(country);
  }
  function globeShowAtlas() {
    globeHide();
    try { hidePlace(); } catch (e) {}
    if (typeof sgOpen === 'function') sgOpen('');
  }
  function globeFillResume() {
    var btn = document.getElementById('sr-globe-resume');
    if (!btn) return;
    var country = (globeVoyage && globeVoyage.country) || currentCountry() || 'New Zealand';
    var h = typeof hereInfo === 'function' ? hereInfo() : null;
    var sub = '';
    if (h) sub = 'Level ' + h.n + (h.place || h.country ? ' · ' + (h.place || h.country) : '');
    else if (country) sub = country;
    btn.innerHTML = 'Resume' + (sub ? '<small>' + sub + '</small>' : '');
  }
  function globeShowMenu() {
    if (!globeVoyage) return;
    globeVoyage.stage = 'menu';
    var el = document.getElementById('sr-globe');
    var menu = document.getElementById('sr-globe-menu');
    var label = document.getElementById('sr-globe-label');
    var hint = document.getElementById('sr-globe-hint');
    var spin = document.getElementById('sr-globe-spin');
    if (spin) spin.classList.remove('idle');
    globeSetX(globeXForLon(globeLon(globeVoyage.country)));
    if (label) { label.textContent = globeVoyage.country; label.hidden = false; }
    if (hint) hint.hidden = true;
    globeFillResume();
    if (menu) menu.hidden = false;
    if (el) {
      el.classList.add('menu-on');
      el.setAttribute('aria-label', (window.SR_GAME_NAME || 'Tutti Fruity Tour') + ' menu');
    }
  }
  function globeSling(done) {
    if (!globeVoyage) return;
    var country = globeVoyage.country;
    var spin = document.getElementById('sr-globe-spin');
    if (spin) spin.classList.remove('idle');
    var dest = globeXForLon(globeLon(country));
    var texW = globeBallW() * 2;
    var start = dest + 2 * texW;
    globeVoyage.stage = 'sling';
    globeVoyage.destX = dest;
    globeSetX(start);
    var t0 = performance.now(), dur = 1200;
    function tick(now) {
      if (!globeVoyage || globeVoyage.stage !== 'sling') return;
      var t = Math.min(1, (now - t0) / dur);
      globeSetX(start + (dest - start) * globeEaseOut(t));
      if (t < 1) { globeVoyage.raf = requestAnimationFrame(tick); return; }
      globeVoyage.raf = 0;
      globeSetX(dest);
      if (typeof done === 'function') done();
    }
    globeVoyage.raf = requestAnimationFrame(tick);
  }
  function globeZoomOut() {
    if (!globeVoyage) return;
    globeVoyage.stage = 'zoom';
    var el = document.getElementById('sr-globe');
    var menu = document.getElementById('sr-globe-menu');
    var country = globeVoyage.country;
    var ball = document.getElementById('sr-globe-ball');
    var cimg = document.getElementById('sr-globe-country');
    if (el) el.classList.remove('menu-on');
    if (menu) menu.hidden = true;
    var art = (typeof SG_COUNTRY_ART !== 'undefined' && SG_COUNTRY_ART[country]) || '';
    if (cimg && art) {
      cimg.style.backgroundImage = 'url(' + art + ')';
      cimg.hidden = false;
      requestAnimationFrame(function () { if (cimg) cimg.classList.add('on'); });
    }
    if (ball) ball.classList.add('zoom');
    globeVoyage.to = setTimeout(function () {
      if (!globeVoyage) return;
      globeFinish();
    }, 780);
  }
  function globeResume() {
    if (!globeVoyage) return;
    globeClearTimers();
    if (globeReduce()) { globeFinish(); return; }
    globeSetX(globeXForLon(globeLon(globeVoyage.country)));
    globeZoomOut();
  }
  function globeAdvance() {
    if (!globeVoyage) return;
    if (globeVoyage.stage === 'menu' || globeVoyage.stage === 'zoom') return;
    if (globeVoyage.stage === 'sling' || globeVoyage.stage === 'spin') {
      globeClearTimers();
      globeSetX(globeXForLon(globeLon(globeVoyage.country)));
      if (globeVoyage.mode === 'menu') globeShowMenu();
      else globeZoomOut();
    }
  }
  function globeResetChrome(country) {
    var el = document.getElementById('sr-globe');
    var label = document.getElementById('sr-globe-label');
    var cimg = document.getElementById('sr-globe-country');
    var ball = document.getElementById('sr-globe-ball');
    var spin = document.getElementById('sr-globe-spin');
    var menu = document.getElementById('sr-globe-menu');
    var hint = document.getElementById('sr-globe-hint');
    if (label) { label.textContent = country; label.hidden = true; }
    if (cimg) { cimg.hidden = true; cimg.classList.remove('on'); cimg.style.backgroundImage = ''; }
    if (ball) { ball.classList.remove('zoom'); ball.style.transform = ''; ball.style.opacity = ''; }
    if (spin) spin.classList.remove('idle');
    if (menu) menu.hidden = true;
    if (hint) { hint.hidden = false; hint.textContent = 'Tap to skip'; }
    if (el) {
      el.hidden = false;
      el.classList.add('on');
      el.classList.remove('menu-on');
    }
  }
  function globeWhenReady(fn) {
    var imgs = document.querySelectorAll('#sr-globe-spin img');
    var left = imgs.length, done = false;
    function go() {
      if (done) return;
      done = true;
      requestAnimationFrame(function () { requestAnimationFrame(fn); });
    }
    if (!left) { go(); return; }
    var n = 0;
    function one() { n++; if (n >= left) go(); }
    Array.prototype.forEach.call(imgs, function (img) {
      if (img.complete && img.naturalWidth) one();
      else {
        img.addEventListener('load', one, { once: true });
        img.addEventListener('error', one, { once: true });
      }
    });
    setTimeout(go, 800);
  }
  var WORLD_MAP_OFF_563 = true; // 1.9.563 no world map / globe anywhere
  function playGlobeWorld(country) {
    if (typeof sgOpen === 'function') { sgOpen(country || ''); return; }
    country = country || currentCountry() || (countryList()[0] || 'New Zealand');
    setStartMenu(false);
    var el = ensureGlobe();
    if (!el) { globeShowAtlas(); return; }
    if (globeVoyage && globeVoyage.busy) {
      if (globeVoyage.stage === 'menu') return;
      globeVoyage.country = country;
      return;
    }
    try { hidePlace(); } catch (e) {}
    globeVoyage = { busy: true, country: country, mode: 'menu', stage: 'sling', raf: 0, to: 0, x: 0 };
    globeResetChrome(country);
    el.setAttribute('aria-label', 'World globe');
    globeWhenReady(function () {
      if (!globeVoyage || globeVoyage.mode !== 'menu') return;
      if (globeReduce()) {
        globeSetX(globeXForLon(globeLon(country)));
        if (document.getElementById('sr-globe-label')) document.getElementById('sr-globe-label').hidden = false;
        globeShowMenu();
        return;
      }
      globeSling(globeShowMenu);
    });
  }
  function playGlobeVoyage(country) {
    if (WORLD_MAP_OFF_563) { if (typeof sgOpen === 'function') sgOpen(country || ''); return; } // 1.9.563
    country = country || currentCountry() || (countryList()[0] || 'New Zealand');
    setStartMenu(false);
    var el = ensureGlobe();
    if (!el) { if (typeof sgOpen === 'function') sgOpen(country); return; }
    if (globeVoyage && globeVoyage.busy) {
      globeVoyage.country = country;
      return;
    }
    try { hidePlace(); } catch (e) {}
    globeVoyage = { busy: true, country: country, mode: 'road', stage: 'sling', raf: 0, to: 0, x: 0 };
    globeResetChrome(country);
    el.setAttribute('aria-label', 'Traveling to ' + country);
    globeWhenReady(function () {
      if (!globeVoyage || globeVoyage.mode !== 'road') return;
      var dest = globeXForLon(globeLon(country));
      if (globeReduce()) {
        globeSetX(dest);
        var label = document.getElementById('sr-globe-label');
        if (label) { label.textContent = country; label.hidden = false; }
        globeVoyage.to = setTimeout(globeFinish, 240);
        return;
      }
      globeSling(function () {
        var label = document.getElementById('sr-globe-label');
        if (label) { label.textContent = country; label.hidden = false; }
        globeVoyage.to = setTimeout(globeZoomOut, 220);
      });
    });
  }

  function sgWorld() {
    playGlobeWorld(currentCountry() || countryList()[0] || 'New Zealand');
  }

  /* Called on every map tick: decide saga vs world map, rebuild when progress changes, follow the current stop. */
  function sgSync(force) {
    var map = document.getElementById('map');
    if (!map) return;
    var box = sgShell();
    if (!box) return;
    var onmap = document.body.classList.contains('onmap') && !map.hidden;
    if (!onmap) closeMapMenus();
    if (onmap && picked === WORLD) picked = currentCountry() || countryList()[0] || '';
    if (onmap && !SG.shown) SG.on = true; // every visit opens on the road
    if (onmap && !SG.flying) SG.on = true; // VERSION: no world-map view
    var stage = document.getElementById('mapstage');
    var travel = !!(stage && stage.classList.contains('travel-shot'));
    var data = sgRead(), hereD = data.lv.filter(function (d) { return d.here; })[0];
    var hereN = hereD ? hereD.n : 0;
    if (hereD && SG.hereCountry && hereD.n !== SG.here) SG.moved = { cross: hereD.country !== SG.hereCountry, t: Date.now() };
    SG.flying = false; // 1.9.590-preview never drop to the old world-map stage for the plane-over-the-world shot
    var landed = false;
    if (!travel && SG.flying) { SG.flying = false; SG.moved = null; landed = true; }
    if (!SG.on && picked && picked !== WORLD) SG.on = true;
    var showing = onmap && SG.on && !SG.flying;
    map.classList.toggle('sr-saga-on', showing);
    map.classList.toggle('sr-saga-off', onmap && !SG.on);
    var foot = map.querySelector('.mapfoot');
    if (foot && foot.offsetHeight) { var fv = foot.offsetHeight + 'px'; if (map.style.getPropertyValue('--sg-foot') !== fv) map.style.setProperty('--sg-foot', fv); }
    var clip = document.querySelector('#sr-saga-ui .sg-clip');
    if (clip) clip.hidden = !window.SugarRushTravel;
    if (!showing) { if (!onmap) SG.shown = false; return; }
    var W = box.clientWidth || window.innerWidth || 390;
    var sig = sgSig(data, W);
    var firstShow = !SG.shown;
    var prevHere = SG.here;
    if (force || sig !== SG.sig || !SG.segs.length) {
      var keep = box.scrollTop, oldH = SG.H;
      var L = sgLayout(data, W);
      SG.W = W; SG.H = L.H; SG.segs = L.segs; SG.pts = L.pts; SG.side = L.side; SG.samples = L.samples; SG.sig = sig;
      var track = box.firstChild;
      track.innerHTML = '';
      track.style.height = f1(L.H) + 'px';
      track.style.paddingBottom = (sgPlayFoot() + 80) + 'px';
      track.style.boxSizing = 'content-box';
      sgAir(track);
      if (oldH && !firstShow) box.scrollTop = keep + (L.H - oldH); // the road grows at the top, so stay on the same spot
      SG.here = hereN;
      SG.hereCountry = hereD ? hereD.country : '';
      sgVisible();
    }
    SG.here = hereN;
    if (hereD) SG.hereCountry = hereD.country;
    SG.shown = true;
    sgCar();
    if (landed && !firstShow) { sgFind(false); }
    if (firstShow) {
      var py = prevHere && hereN > prevHere ? (SG.pts[prevHere - 1] || {}).y : null;
      if (py != null && !sgReduce()) { sgScrollTo(py, false); setTimeout(function () { sgFind(true); }, 450); } // glide from the stop you just cleared
      else sgFind(false);
    }
    else if (prevHere && hereN && hereN !== prevHere) {
      // a new stop opened: glide up to it and pop its bubble
      if (!SG.carBusy) sgScrollTo(sgHereY(), true);
      var b = box.querySelector('.sg-lv.here');
      if (b && !sgReduce()) { b.classList.remove('sg-pop'); void b.offsetWidth; b.classList.add('sg-pop'); }
    }
    sgArea(); sgFindDir();
  }


  /* sr-start-clean-js */
  var START_ART = {
    find: "img/sugar-rush/ui2-ic-find-7c57ce7f.webp",
    film: "img/sugar-rush/ui2-ic-film-aae27800.webp",
    world: "img/sugar-rush/map-globe-1c8ac944.webp",
    road: "img/sugar-rush/ui2-ic-road-93b39404.webp",
    badges: "img/sugar-rush/ui2-ic-badges-52b8098e.webp",
    postcard: "img/sugar-rush/ui2-ic-postcard-a9ca99a3.webp",
    howto: "img/sugar-rush/ui2-ic-howto-ccfcd979.webp",
    minimise: "img/sugar-rush/ui2-ic-minimise-92dab25d.webp",
    menu: "img/sugar-rush/ui2-ic-menu-2fcf21fc.webp"
  };
  var startChromeReady = false;
  function startIco(src) { return '<img class="sr-ico" alt="" src="' + src + '">'; }
  function setStartMenu(on) {
    var menu = document.getElementById('srmenu');
    var btn = document.getElementById('srmenu-btn');
    if (!menu) return;
    if (on) {
      globeHide();
      try { syncStartChrome(); } catch (e) {}
    }
    menu.hidden = !on;
    if (btn) btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on) {
      var sheet = menu.querySelector('.srmenu-sheet');
      var body = menu.querySelector('.srmenu-body');
      if (sheet) sheet.scrollTop = 0;
      if (body) body.scrollTop = 0;
    }
  }
  function closeMapMenus() {
    setStartMenu(false);
    globeHide();
  }
  function installStartChrome() {
    var map = document.getElementById('map');
    if (!map) return;
    map.classList.add('sr-start-clean');
    var menuRoot = document.getElementById('srmenu');
    if (menuRoot && menuRoot.parentNode !== document.body) document.body.appendChild(menuRoot);
    // Layout: the badge shelf is a fixed overlay, but inside #map it sits under the
    // map bar (z 30) and play bar (z 32). Lift it to the body, like the menu, so
    // Exit, the menu button and Play cannot cover the card.
    var badgeOv = document.getElementById('badgeov');
    if (badgeOv && badgeOv.parentNode !== document.body) document.body.appendChild(badgeOv);
    var bar = document.getElementById('mapbar');
    var menuBtn = document.getElementById('srmenu-btn');
    if (bar && menuBtn && menuBtn.parentNode !== bar) bar.appendChild(menuBtn);
    var hearts = document.getElementById('maphearts');
    var chip = document.getElementById('racechip');
    if (bar && hearts && hearts.parentNode !== bar) {
      var exit = document.getElementById('mapexit');
      bar.insertBefore(hearts, exit && exit.nextSibling ? exit.nextSibling : bar.firstChild);
    }
    if (bar && chip && menuBtn && chip.parentNode !== bar) bar.insertBefore(chip, menuBtn);
    var playbar = document.getElementById('sr-playbar');
    if (playbar) playbar.hidden = false;
    var actions = document.getElementById('srmenu-actions');
    var settings = document.getElementById('srmenu-settings');
    var extras = document.getElementById('srmenu-extras');
    if (actions) {
      ['shopfoot', 'marketfoot', 'racefoot', 'badgebtn', 'postcardbtn', 'spinbtn', 'dailybtn', 'howtobtn'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.parentNode !== actions) actions.appendChild(el);
      });
    }
    if (settings) {
      ['mapsound', 'mapmusic', 'pickicon', 'mapmin'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.parentNode !== settings) settings.appendChild(el);
      });
    }
    var menuMin = document.getElementById('mapmin'); // 1.9.563 Minimise joins the picture-tile grid
    if (actions && menuMin && menuMin.parentNode !== actions) actions.appendChild(menuMin);
    if (extras && !document.getElementById('srmenu-find')) {
      extras.innerHTML =
        '<button type="button" class="srmenu-item" id="srmenu-find">' + startIco(START_ART.find) + '<span>Find me</span></button>' +
        '<button type="button" class="srmenu-item" id="srmenu-clip">' + startIco(START_ART.film) + '<span>Travel clip</span></button>';
      extras.querySelector('#srmenu-find').addEventListener('click', function () { setStartMenu(false); startFind(); });
      extras.querySelector('#srmenu-clip').addEventListener('click', function () { setStartMenu(false); startReplayClip(); });
    }
    if (!startChromeReady) {
      startChromeReady = true;
      var play = document.getElementById('sr-play-cta');
      if (play) play.addEventListener('click', startPlay);
      var findBtn = document.getElementById('sr-find-cta');
      if (findBtn) findBtn.addEventListener('click', startFind);
      var modeBtn = document.getElementById('sr-mode-cta');
      if (modeBtn) modeBtn.addEventListener('click', startToggleMode);
      var clipBtn = document.getElementById('sr-clip-cta');
      if (clipBtn) clipBtn.addEventListener('click', startReplayClip);
      if (menuBtn) menuBtn.addEventListener('click', function (e) { e.preventDefault(); setStartMenu(true); });
      var close = document.getElementById('srmenu-close');
      if (close) close.addEventListener('click', function () { setStartMenu(false); });
      var menu = document.getElementById('srmenu');
      if (menu) menu.addEventListener('click', function (e) { if (e.target === menu) setStartMenu(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setStartMenu(false); });
      // Close the sheet when a Play action opens its own screen, so the menu
      // (z 90) cannot sit on top of the badge shelf, spin, postcards or help.
      if (actions) actions.addEventListener('click', function (e) {
        if (e.target && e.target.closest('button')) setStartMenu(false);
      });
      // decorate existing menu buttons with krea icons where we have a match
      var iconMap = {
        badgebtn: START_ART.badges,
        postcardbtn: START_ART.postcard,
        howtobtn: START_ART.howto,
        mapmin: START_ART.minimise
      };
      Object.keys(iconMap).forEach(function (id) {
        var el = document.getElementById(id);
        if (!el || el.querySelector('img.sr-start-ico')) return;
        var img = document.createElement('img');
        img.className = 'sr-ico sr-start-ico';
        img.alt = '';
        img.src = iconMap[id];
        el.insertBefore(img, el.firstChild);
      });
    }
    syncStartChrome();
  }
  function startFind() {
    if (document.getElementById('map') && document.getElementById('map').classList.contains('sr-saga-on')) sgFind(true);
    else findMe();
  }
  function startToggleMode() {
    if (typeof sgOpen === 'function') sgOpen('');
  }
  function startReplayClip() {
    try { if (window.SugarRushTravel) window.SugarRushTravel.replay(); } catch (e) {}
  }
  function startPlay() {
    closeMapMenus();
    var h = hereInfo(), ui = window.SugarRush && window.SugarRush.ui;
    if (!h || !ui || !ui.openLevel) return;
    try { if (ui.unlockAudio) ui.unlockAudio(); } catch (e) {}
    ui.openLevel(h.n);
  }
  function syncStartChrome() {
    var map = document.getElementById('map');
    if (!map) return;
    map.classList.add('sr-start-clean');
    var onmap = document.body.classList.contains('onmap');
    var playbar = document.getElementById('sr-playbar');
    if (playbar) playbar.hidden = !onmap;
    var h = hereInfo();
    var sub = document.getElementById('sr-play-sub');
    var play = document.getElementById('sr-play-cta');
    if (sub && h) {
      var place = h.place || h.country || '';
      var line = 'Level ' + h.n + (place ? '<br>' + esc(place) : '');
      if (sub.innerHTML !== line) sub.innerHTML = line;
    }
    if (play && h) play.setAttribute('aria-label', 'Play level ' + h.n + (h.place ? ', ' + h.place : ''));
    var modeBtn = document.getElementById('sr-mode-cta');
    if (modeBtn) modeBtn.hidden = true;
    var menuMode = document.getElementById('srmenu-mode');
    if (menuMode) menuMode.hidden = true;
    var hasTravel = !!window.SugarRushTravel;
    var clip = document.getElementById('sr-clip-cta');
    if (clip) clip.hidden = !hasTravel;
    var menuClip = document.getElementById('srmenu-clip');
    if (menuClip) menuClip.hidden = !hasTravel;
    var stats = document.getElementById('srmenu-stats');
    if (stats) {
      var nCountries = countryList().length;
      var nStops = document.querySelectorAll('.stops .lv').length;
      var nCleared = document.querySelectorAll('.stops .lv.done').length;
      var line = nCountries + ' countries · ' + nStops + ' stops · ' + nCleared + ' cleared';
      if (stats.textContent !== line) stats.textContent = line;
    }
    var sagaBox = document.getElementById('sr-saga');
    if (sagaBox && typeof sgDecorateHere === 'function') {
      try { sgRefreshPlayers(); } catch (e) {}
    }
    var foot = document.getElementById('sr-playbar');
    if (foot && foot.offsetHeight) {
      var fv = foot.offsetHeight + 'px';
      if (map.style.getPropertyValue('--sg-foot') !== fv) map.style.setProperty('--sg-foot', fv);
    }
  }
  /* sr-start-clean-js-end */

  window.SugarRushMap = { gotoCountry: function (c) { gotoCountry(c || currentCountry() || ''); }, findMe: findMe, WORLD: WORLD, showPlace: showPlace, hidePlace: hidePlace, placeFacts: placeFacts, PLACES: PLACES, closeMenus: closeMapMenus };
  window.SugarRushMap.saga = { open: function (c) { sgOpen(c || ''); }, world: function () { sgOpen(''); }, find: function () { sgFind(false); }, tripPrep: sgTripPrep, trip: sgTrip, scrollToLevel: function (n) { var p = SG.pts[n - 1]; if (p) sgScrollTo(p.y, false); }, refreshPlayers: sgRefreshPlayers, state: function () { return { on: SG.on, here: SG.here, segs: SG.segs.length, drawn: SG.segs.filter(function (x) { return x.drawn; }).length, H: SG.H, flying: SG.flying }; } }; // 1.9.374; VERSION world() stays on the road
  window.SugarRushMap.landmarkFor = function (country, id) { return lmSvg(id || LM_COUNTRY[country]); }; // 1.9.367 travel clip
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && placeOpen) hidePlace(); });

  var obs = new MutationObserver(function () { tick(); });
  function arm() {
    var root = document.getElementById('map') || document.body;
    if (!root) return;
    obs.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    installStartChrome();
    tick();
  }

  /* 1.9.593: region scenery beside the road + gentle map life (birds, butterflies, boats, fruit carts). Road map only. */
  var SC591_PAC = { 'New Zealand': 1, Australia: 1, Fiji: 1, Samoa: 1, Tonga: 1, 'Cook Islands': 1, Kiribati: 1, 'Marshall Islands': 1, Micronesia: 1, 'Federated States of Micronesia': 1, Nauru: 1, Palau: 1, 'Solomon Islands': 1, Tuvalu: 1, Vanuatu: 1, 'New Caledonia': 1, 'Papua New Guinea': 1, 'French Polynesia': 1, Niue: 1, Tokelau: 1, Hawaii: 1, Guam: 1 };
  var SC591_ASIA = { Indonesia: 1, Vietnam: 1, Malaysia: 1, Thailand: 1, Myanmar: 1, Cambodia: 1, Laos: 1, Philippines: 1, Singapore: 1, Bangladesh: 1, 'Sri Lanka': 1, India: 1, Nepal: 1, Bhutan: 1, Maldives: 1, 'Timor-Leste': 1, Brunei: 1, China: 1, Taiwan: 1, Japan: 1, 'South Korea': 1, 'Hong Kong': 1, Macau: 1, Uzbekistan: 1, Pakistan: 1 };
  var SC591_EUR = { Italy: 1, France: 1, Spain: 1, Portugal: 1, Greece: 1, Cyprus: 1, Georgia: 1, Armenia: 1, Turkey: 1, Germany: 1, Austria: 1, Hungary: 1, Croatia: 1, Slovenia: 1, 'United Kingdom': 1, England: 1, Ireland: 1, Netherlands: 1, Belgium: 1, Luxembourg: 1, Romania: 1, Bulgaria: 1, Serbia: 1, Moldova: 1, 'Czech Republic': 1, Czechia: 1, Slovakia: 1, Poland: 1, Malta: 1, Albania: 1, Montenegro: 1, 'North Macedonia': 1, Denmark: 1 };
  var SC591_COLD = { Canada: 1, Alaska: 1, Iceland: 1, Greenland: 1, Norway: 1, Sweden: 1, Finland: 1, Russia: 1, Antarctica: 1, Switzerland: 1, Mongolia: 1, Kazakhstan: 1, Kyrgyzstan: 1, Tajikistan: 1, Bolivia: 1, Estonia: 1, Latvia: 1, Lithuania: 1 };
  function sgRegion591(c) {
    if (SC591_COLD[c] || SG_THEME_OF[c] === 'snow') return 'cold';
    if (SC591_PAC[c]) return 'pac';
    if (SC591_ASIA[c]) return 'asia';
    if (SC591_EUR[c]) return 'eur';
    return '';
  }
  var SC591_ART = {
    palm: [46, 66, '<ellipse cx="25" cy="64" rx="15" ry="3.5" fill="rgba(40,20,10,.25)"/><path d="M25 64 Q22 44 29 22" fill="none" stroke="#5c3310" stroke-width="7.5" stroke-linecap="round"/><path d="M25 64 Q22 44 29 22" fill="none" stroke="#a8601f" stroke-width="5" stroke-linecap="round"/><path d="M29 22 Q14 12 2 22 Q14 16 29 24Z M29 22 Q44 10 56 20 Q42 16 29 24Z M29 22 Q22 4 10 2 Q24 8 29 22Z M29 22 Q38 2 50 4 Q36 8 29 22Z M29 22 Q30 8 28 0 Q33 10 29 22Z" fill="#14b83c" stroke="#0a6a22" stroke-width="1.6" stroke-linejoin="round"/><circle cx="26" cy="25" r="3.4" fill="#6b3a12"/><circle cx="32" cy="26" r="3.4" fill="#7c4416"/>'],
    beach: [70, 34, '<path d="M2 30 Q8 14 35 13 Q62 14 68 30Z" fill="#ffd21f" stroke="#c98d00" stroke-width="1.6"/><path d="M2 30 Q35 22 68 30" fill="none" stroke="#11c4e8" stroke-width="4" stroke-linecap="round"/><path d="M40 26 L46 4" stroke="#5c3310" stroke-width="2.2" stroke-linecap="round"/><path d="M30 8 Q46 -6 62 8Z" fill="#e8202a" stroke="#8c0d14" stroke-width="1.4"/><path d="M40 1.8 Q42 4 41 8 L51 8 Q50 4 46 1.2Z" fill="#fff"/><circle cx="20" cy="22" r="2.6" fill="#fff" stroke="#e85a1e" stroke-width="1.2"/>'],
    lantern: [36, 64, '<ellipse cx="12" cy="62" rx="10" ry="3" fill="rgba(40,20,10,.25)"/><rect x="9" y="8" width="5" height="54" rx="2" fill="#5c3310"/><rect x="9" y="8" width="22" height="4" rx="2" fill="#5c3310"/><path d="M27 12 V18" stroke="#3a1f08" stroke-width="1.6"/><rect x="18" y="18" width="18" height="24" rx="7" fill="#e8202a" stroke="#7a0c12" stroke-width="1.6"/><path d="M22 20 V40 M27 19 V41 M32 20 V40" stroke="#ff5a4a" stroke-width="1.4" opacity=".8"/><rect x="20" y="16" width="14" height="4" rx="1.5" fill="#ffc400" stroke="#8a6200" stroke-width="1"/><rect x="20" y="40" width="14" height="4" rx="1.5" fill="#ffc400" stroke="#8a6200" stroke-width="1"/><path d="M27 44 V52" stroke="#ffc400" stroke-width="2.2" stroke-linecap="round"/>'],
    lanterns: [84, 52, '<rect x="2" y="6" width="4.5" height="46" rx="2" fill="#5c3310"/><rect x="77" y="6" width="4.5" height="46" rx="2" fill="#5c3310"/><path d="M4 8 Q42 26 80 8" fill="none" stroke="#3a1f08" stroke-width="1.6"/>' +
      [[22, 15, '#e8202a'], [42, 19, '#ffc400'], [62, 15, '#e8202a']].map(function (l) { return '<rect x="' + (l[0] - 7) + '" y="' + l[1] + '" width="14" height="17" rx="5" fill="' + l[2] + '" stroke="#7a3a08" stroke-width="1.3"/><rect x="' + (l[0] - 5) + '" y="' + (l[1] - 2) + '" width="10" height="3" rx="1" fill="#3a1f08"/><path d="M' + l[0] + ' ' + (l[1] + 17) + ' v5" stroke="#3a1f08" stroke-width="1.6"/>'; }).join('')],
    vines: [80, 46, '<path d="M2 40 L78 40 L74 6 L6 6Z" fill="#8bd13a" opacity=".55"/>' +
      [10, 20, 30].map(function (y) { return '<path d="M4 ' + (y + 6) + ' L76 ' + (y + 2) + '" stroke="#5c3310" stroke-width="1.4"/><rect x="5" y="' + (y - 2) + '" width="70" height="9" rx="4.5" fill="#1f9e3a" stroke="#0a5a22" stroke-width="1.4"/>' + [14, 30, 46, 62].map(function (x, i) { return '<circle cx="' + (x + (y % 20 ? 6 : 0)) + '" cy="' + (y + 6) + '" r="2.3" fill="#6a1fb8"/>'; }).join(''); }).join('') +
      [8, 40, 72].map(function (x) { return '<rect x="' + x + '" y="4" width="3" height="40" rx="1.2" fill="#7a4416"/>'; }).join(''), .8],
    barrel: [30, 32, '<ellipse cx="15" cy="30" rx="12" ry="2.6" fill="rgba(40,20,10,.25)"/><rect x="4" y="4" width="22" height="26" rx="6" fill="#a8601f" stroke="#4a2808" stroke-width="1.6"/><rect x="3" y="9" width="24" height="3" fill="#3a3a44"/><rect x="3" y="22" width="24" height="3" fill="#3a3a44"/>'],
    pine: [40, 60, '<ellipse cx="20" cy="58" rx="13" ry="3" fill="rgba(20,40,80,.25)"/><rect x="17" y="46" width="6" height="12" fill="#5c3310"/><path d="M20 2 L34 22 L28 22 L38 36 L30 36 L40 50 L0 50 L10 36 L2 36 L12 22 L6 22Z" fill="#0d7a36" stroke="#063d1b" stroke-width="1.6" stroke-linejoin="round"/><path d="M20 2 L27 12 L23 11 L20 14 L16 11 L13 12Z M12 22 L28 22 L24 25 L20 23 L16 25Z M10 36 L30 36 L25 39 L20 37 L15 39Z" fill="#fff"/><path d="M0 50 L40 50 L36 52 L4 52Z" fill="#fff"/>'],
    drift: [64, 22, '<path d="M2 20 Q8 4 24 8 Q32 0 44 6 Q58 4 62 20Z" fill="#ffffff" stroke="#7fb8e8" stroke-width="1.6"/><path d="M10 18 Q20 12 30 16" fill="none" stroke="#a9d4f5" stroke-width="2" stroke-linecap="round"/>'],
    snowman: [32, 46, '<ellipse cx="16" cy="44" rx="11" ry="2.6" fill="rgba(20,40,80,.25)"/><circle cx="16" cy="33" r="11" fill="#fff" stroke="#7fb8e8" stroke-width="1.6"/><circle cx="16" cy="15" r="8" fill="#fff" stroke="#7fb8e8" stroke-width="1.6"/><rect x="9" y="2" width="14" height="7" rx="1.5" fill="#1d3a8a"/><rect x="6" y="8" width="20" height="2.6" rx="1" fill="#1d3a8a"/><circle cx="13" cy="14" r="1.3" fill="#1a1208"/><circle cx="19" cy="14" r="1.3" fill="#1a1208"/><path d="M16 16.5 L22 18 L16 19Z" fill="#ff7a00"/><rect x="8" y="22" width="16" height="3" rx="1.5" fill="#e8202a"/>']
  };
  var SC591_SET = { pac: ['palm', 'palm', 'beach'], asia: ['lantern', 'lanterns', 'lantern'], eur: ['vines', 'vines', 'vines', 'vines', 'barrel'], cold: ['pine', 'drift', 'pine', 'snowman'] };
  function sgScen591Item(k, x, yBot) {
    var a = SC591_ART[k], z = a[3] || 1, dw = a[0] * z, dh = a[1] * z;
    return '<span class="sg-scen591 sc-' + k + '" aria-hidden="true" style="left:' + f1(x - dw / 2) + 'px;top:' + f1(yBot - dh) + 'px;width:' + f1(dw) + 'px;height:' + f1(dh) + 'px"><svg viewBox="0 0 ' + a[0] + ' ' + a[1] + '" width="100%" height="100%" overflow="visible">' + a[2] + '</svg></span>';
  }
  var BIRD591 = '<svg viewBox="0 0 24 12" width="100%" height="100%" overflow="visible"><g class="w591"><path d="M1 3 Q6 -1 12 6 Q18 -1 23 3 Q18 2 12 9 Q6 2 1 3Z" fill="#1d2f6b"/></g></svg>';
  var BFLY_COL591 = [['#ffcc00', '#7a4a00'], ['#8a2be2', '#3a0a6a'], ['#00a6ff', '#003a7a'], ['#22c55e', '#0a5a22']];
  function sgBfly591(c) { return '<svg viewBox="0 0 20 16" width="100%" height="100%" overflow="visible"><g class="w591b"><path d="M10 8 Q2 -2 1 5 Q1 11 10 9Z M10 8 Q18 -2 19 5 Q19 11 10 9Z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1"/><path d="M10 9 Q4 16 6 12 Q8 9 10 9Z M10 9 Q16 16 14 12 Q12 9 10 9Z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1"/></g><rect x="9.2" y="4" width="1.6" height="8" rx=".8" fill="#1a1208"/></svg>'; }
  var CART591 = '<svg viewBox="0 0 34 28" width="100%" height="100%" overflow="visible"><ellipse cx="17" cy="27" rx="14" ry="2" fill="rgba(40,20,10,.3)"/><circle cx="10" cy="10" r="5" fill="#e8202a" stroke="#6a0a0a" stroke-width="1"/><circle cx="19" cy="9" r="5" fill="#ff8c1a" stroke="#7a3a00" stroke-width="1"/><circle cx="27" cy="11" r="4.4" fill="#2aa83a" stroke="#0a5a22" stroke-width="1"/><rect x="3" y="12" width="28" height="9" rx="2" fill="#a8601f" stroke="#4a2808" stroke-width="1.4"/><path d="M31 14 L34 10" stroke="#4a2808" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="22" r="4" fill="#3a2a1a" stroke="#fff" stroke-width="1"/><circle cx="25" cy="22" r="4" fill="#3a2a1a" stroke="#fff" stroke-width="1"/></svg>';
  var BOAT591 = '<svg viewBox="0 0 30 26" width="100%" height="100%" overflow="visible"><path d="M14 2 L14 17" stroke="#4a2808" stroke-width="1.6"/><path d="M15 3 L26 15 L15 15Z" fill="#fff" stroke="#1d3a8a" stroke-width="1.2"/><path d="M13 5 L5 15 L13 15Z" fill="#ffcc00" stroke="#7a4a00" stroke-width="1.2"/><path d="M2 17 L28 17 L24 24 L6 24Z" fill="#e8202a" stroke="#6a0a0a" stroke-width="1.4"/><path d="M4 26 Q9 23 15 26 Q21 23 26 26" fill="none" stroke="#fff" stroke-width="1.4" opacity=".8"/></svg>';
  function sgExtras591(s, html) {
    var W = SG.W, P = SG.pts, y0 = s.y0, y1 = s.y1, h = y1 - y0, r = v2rng(sgHash(s.country + ':591:' + s.i));
    var i0 = s.lv[0], i1 = s.lv[s.lv.length - 1], blocks = [], m, k;
    SG.samples.forEach(function (p) { if (p.y > y0 - 60 && p.y < y1 + 60) blocks.push([p.x, p.y, 30]); });
    for (k = Math.max(0, i0 - 1); k <= Math.min(P.length - 1, i1 + 1); k++) { var p = P[k], lr = p.x < W / 2 ? 1 : -1; blocks.push([p.x, p.y, 50]); blocks.push([p.x - lr * 78, p.y + 4, 40]); blocks.push([p.x + lr * 62, p.y + 4, 34]); blocks.push([p.x, p.y - 48, 28]); }
    SG.side.forEach(function (q) { if (q.s === s.i) { blocks.push([q.x, q.y, 52]); blocks.push([q.x + (q.x < W / 2 ? 70 : -70), q.y, 40]); for (var t = 0; t <= 1; t += .25) blocks.push([q.par.x + (q.x - q.par.x) * t, q.par.y + (q.y - q.par.y) * t, 20]); } });
    var by = s.bannerY; if (by != null) { blocks.push([W / 2, by, 74]); blocks.push([W / 2 - 104, by, 58]); blocks.push([W / 2 + 104, by, 58]); }
    var re = /class="sg-prop" aria-hidden="true" style="left:(-?[\d.]+)px;top:(-?[\d.]+)px;width:([\d.]+)px;height:([\d.]+)px/g;
    while ((m = re.exec(html))) { var pw = +m[3], ph = +m[4]; blocks.push([+m[1] + pw / 2, +m[2] + y0 + ph * .6, Math.max(pw, ph) * .42]); }
    var riv = /class="sg-flow" d="M(-?[\d.]+) (-?[\d.]+) C(-?[\d.]+) (-?[\d.]+) (-?[\d.]+) (-?[\d.]+) (-?[\d.]+) (-?[\d.]+)"/.exec(html), rv = null;
    if (riv) { rv = riv.slice(1).map(Number); for (var xx = 0; xx <= W; xx += 30) blocks.push([xx, (rv[1] + rv[7]) / 2, 0]); }
    function free(x, y, rad) { for (var i = 0; i < blocks.length; i++) { var b = blocks[i], dx = b[0] - x, dy = b[1] - y; if (dx * dx + dy * dy < (b[2] + rad) * (b[2] + rad)) return false; } if (rv && Math.abs(y - (rv[1] + rv[7]) / 2) < 64 + rad) return false; return true; }
    var out = '', reg = sgRegion591(s.country), key = SG_THEME_OF[s.country] || 'reef';
    if (reg) {
      var set = SC591_SET[reg], want = clamp(Math.round(h / 110), 2, 14), got = 0;
      for (var tr = 0; tr < want * 14 && got < want; tr++) {
        var nm = set[(r() * set.length) | 0], a0 = SC591_ART[nm], zz = a0[3] || 1, a = [a0[0] * zz, a0[1] * zz], x = a[0] / 2 + 8 + r() * (W - a[0] - 16), yb = y0 + a[1] + 20 + r() * (h - a[1] - 30), rad = Math.max(a[0], a[1]) * .46;
        if (s.i === 0 && yb > SG.H - 320) continue; // leave the start of the trip as it is
        if (!free(x, yb - a[1] / 2, rad)) continue;
        out += sgScen591Item(nm, x, yb - y0); blocks.push([x, yb - a[1] / 2, rad]); got++;
      }
    }
    if (reduceMotion()) return out;
    var life = '';
    // birds: a pair gliding across, in their own lane
    for (var bi = 0; bi < 2; bi++) {
      var byy = y0 + 40 + r() * Math.max(40, h - 80), rtl = r() < .5, dur = 22 + r() * 12;
      life += '<i class="bd591' + (rtl ? ' rtl' : '') + '" style="top:' + f1(byy - y0) + 'px;--d:' + f1(dur) + 's;--dl:-' + f1(r() * dur) + 's;--bob:' + f1(6 + r() * 8) + 'px">' + BIRD591 + '</i>';
    }
    // butterflies near a free patch of grass
    for (var fi = 0, ft = 0; fi < 2 && ft < 30; ft++) {
      var fx = 30 + r() * (W - 60), fy = y0 + 30 + r() * (h - 60);
      if (!free(fx, fy, 24)) continue;
      life += '<i class="bf591" style="left:' + f1(fx) + 'px;top:' + f1(fy - y0) + 'px;--d:' + f1(6 + r() * 4) + 's;--dl:-' + f1(r() * 6) + 's">' + sgBfly591(BFLY_COL591[(r() * 4) | 0]) + '</i>'; fi++;
    }
    // a fruit cart trundling along the road between two stops (kept clear of the stops)
    if (i1 > i0) {
      var ka = i0 + ((r() * (i1 - i0)) | 0), A = P[ka], B = P[ka + 1], pts = [];
      SG.samples.forEach(function (q) { var ya = Math.max(A.y, B.y), yb2 = Math.min(A.y, B.y); if (q.y < ya && q.y > yb2 && Math.hypot(q.x - A.x, q.y - A.y) > 62 && Math.hypot(q.x - B.x, q.y - B.y) > 62) pts.push(q); });
      if (pts.length > 3) {
        pts.sort(function (u, v) { return v.y - u.y; });
        var d = 'M' + pts.map(function (q) { return f1(q.x) + ' ' + f1(q.y - y0 - 6); }).join(' L');
        life += '<i class="ct591" style="offset-path:path(\'' + d + '\');-webkit-offset-path:path(\'' + d + '\');--d:' + f1(16 + r() * 8) + 's;--dl:-' + f1(r() * 10) + 's"><b>' + CART591 + '</b></i>';
      }
    }
    // boats: along the river, bobbing on the coast, or drifting round the reef
    if (rv) {
      var rd = 'M' + rv[0] + ' ' + f1(rv[1] - y0 - 8) + ' C' + rv[2] + ' ' + f1(rv[3] - y0 - 8) + ' ' + rv[4] + ' ' + f1(rv[5] - y0 - 8) + ' ' + rv[6] + ' ' + f1(rv[7] - y0 - 8);
      life += '<i class="bt591 riv" style="offset-path:path(\'' + rd + '\');-webkit-offset-path:path(\'' + rd + '\');--d:' + f1(34 + r() * 12) + 's;--dl:-' + f1(r() * 30) + 's"><b>' + BOAT591 + '</b></i>';
    } else if (SG_COAST[s.country] && key !== 'reef') {
      var leftC = (sgHash(s.country) & 1) === 0, cyy = y0 + 60 + r() * Math.max(20, h - 200);
      life += '<i class="bt591 cst" style="' + (leftC ? 'left:4px' : 'left:' + (W - 30) + 'px') + ';top:' + f1(cyy - y0) + 'px;--d:' + f1(14 + r() * 6) + 's;--dl:-' + f1(r() * 10) + 's"><b>' + BOAT591 + '</b></i>';
    } else if (key === 'reef') {
      for (var rt = 0; rt < 30; rt++) { var bx = 40 + r() * (W - 80), byr = y0 + 40 + r() * (h - 80); if (!free(bx, byr, 40)) continue; life += '<i class="bt591 reef" style="left:' + f1(bx - 15) + 'px;top:' + f1(byr - y0) + 'px;--d:' + f1(12 + r() * 6) + 's;--dl:-' + f1(r() * 8) + 's"><b>' + BOAT591 + '</b></i>'; break; }
    }
    // 1.9.594-preview: gentle drifting clouds over the road map
    var clouds = '';
    if (!reduceMotion()) {
      var CL = '<svg viewBox="0 0 64 30" width="100%" height="100%"><path d="M8 26 Q0 26 2 18 Q3 11 11 12 Q13 3 24 5 Q31 -1 39 5 Q49 3 51 12 Q62 11 62 19 Q62 26 54 26Z" fill="#ffffff" stroke="#cfe6fb" stroke-width="1.2"/></svg>';
      var nc = h > 700 ? 2 : 1;
      for (var ci = 0; ci < nc; ci++) {
        var cd = 70 + r() * 40, cw2 = 54 + r() * 30;
        clouds += '<i class="cl594' + (ci % 2 ? ' rtl' : '') + '" style="top:' + f1(30 + r() * Math.max(20, h - 80)) + 'px;width:' + f1(cw2) + 'px;height:' + f1(cw2 * .47) + 'px;--d:' + f1(cd) + 's;--dl:-' + f1(r() * cd) + 's">' + CL + '</i>';
      }
    }
    if (clouds) clouds = '<div class="sg-cloud594" aria-hidden="true">' + clouds + '</div>';
    return out + clouds + (life ? '<div class="sg-life591" aria-hidden="true">' + life + '</div>' : '');
  }
  function sgStyle591() {
    if (document.getElementById('sr-saga-591-style')) return;
    var st = document.createElement('style');
    st.id = 'sr-saga-591-style';
    st.textContent = [
      '#sr-saga .sg-scen591{position:absolute;z-index:1;pointer-events:none;transform-origin:50% 100%;filter:drop-shadow(0 3px 2px rgba(23,39,78,.22))}',
      '#sr-saga .sg-life591{position:absolute;left:0;top:0;right:0;bottom:0;z-index:1;pointer-events:none;overflow:hidden}',
      '#sr-saga .sg-life591 i{position:absolute;display:block;pointer-events:none}',
      '#sr-saga .sg-life591:not(.on) i,#sr-saga .sg-life591:not(.on) i *{animation-play-state:paused!important}',
      '#sr-saga .bd591{left:0;width:20px;height:10px;opacity:.9;animation:bd591 var(--d) linear infinite;animation-delay:var(--dl);will-change:transform}',
      '#sr-saga .bd591.rtl{animation-name:bd591r}',
      '#sr-saga .bd591 .w591{transform-origin:12px 6px;animation:w591 .9s ease-in-out infinite alternate}',
      '@keyframes bd591{0%{transform:translate3d(-40px,0,0)}25%{transform:translate3d(' + f1(SG.W * .25 || 100) + 'px,calc(var(--bob) * -1),0)}50%{transform:translate3d(' + f1(SG.W * .5 || 200) + 'px,0,0)}75%{transform:translate3d(' + f1(SG.W * .75 || 300) + 'px,var(--bob),0)}100%{transform:translate3d(' + f1((SG.W || 412) + 40) + 'px,0,0)}}',
      '@keyframes bd591r{0%{transform:translate3d(' + f1((SG.W || 412) + 40) + 'px,0,0) scaleX(-1)}50%{transform:translate3d(' + f1(SG.W * .5 || 200) + 'px,calc(var(--bob) * -1),0) scaleX(-1)}100%{transform:translate3d(-40px,0,0) scaleX(-1)}}',
      '@keyframes w591{from{transform:scaleY(1)}to{transform:scaleY(.45)}}',
      '#sr-saga .bf591{width:18px;height:15px;margin:-7px 0 0 -9px;animation:bf591 var(--d) ease-in-out infinite;animation-delay:var(--dl);will-change:transform}',
      '#sr-saga .bf591 .w591b{transform-origin:10px 8px;animation:wb591 .35s ease-in-out infinite alternate}',
      '@keyframes bf591{0%,100%{transform:translate3d(0,0,0)}25%{transform:translate3d(16px,-12px,0)}50%{transform:translate3d(28px,2px,0)}75%{transform:translate3d(10px,10px,0)}}',
      '@keyframes wb591{from{transform:scaleX(1)}to{transform:scaleX(.35)}}',
      '#sr-saga .ct591{left:0;top:0;width:30px;height:25px;offset-rotate:0deg;offset-anchor:50% 100%;animation:ct591 var(--d) ease-in-out infinite alternate;animation-delay:var(--dl)}',
      '#sr-saga .ct591 b,#sr-saga .bt591 b{display:block;width:100%;height:100%}',
      '#sr-saga .ct591 b{animation:ctb591 1.1s ease-in-out infinite alternate}',
      '@keyframes ct591{from{offset-distance:0%}to{offset-distance:100%}}',
      '@keyframes ctb591{from{transform:translateY(0)}to{transform:translateY(-1.5px)}}',
      '#sr-saga .bt591{width:28px;height:24px}',
      '#sr-saga .bt591 b{animation:rock591 3.2s ease-in-out infinite alternate}',
      '@keyframes rock591{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}',
      '#sr-saga .bt591.riv{left:0;top:0;offset-rotate:0deg;offset-anchor:50% 80%;animation:riv591 var(--d) linear infinite;animation-delay:var(--dl)}',
      '@keyframes riv591{0%{offset-distance:0%;opacity:0}6%{opacity:1}94%{opacity:1}100%{offset-distance:100%;opacity:0}}',
      '#sr-saga .bt591.cst{animation:cst591 var(--d) ease-in-out infinite alternate;animation-delay:var(--dl)}',
      '@keyframes cst591{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,90px,0)}}',
      '#sr-saga .bt591.reef{animation:reef591 var(--d) ease-in-out infinite alternate;animation-delay:var(--dl)}',
      '@keyframes reef591{from{transform:translate3d(-18px,0,0)}to{transform:translate3d(18px,4px,0)}}',
      '@media (prefers-reduced-motion:reduce){#sr-saga .sg-life591{display:none}}'
    ].join('\n');
    document.head.appendChild(st);
  }
  var IO591 = null;
  function sgWatch591(el) {
    if (!el || !window.IntersectionObserver) { if (el) el.classList.add('on'); return; }
    if (!IO591) IO591 = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('on', e.isIntersecting); }); }, { root: null, rootMargin: '120px 0px' });
    IO591.observe(el);
  }
  sgSegHtml = (function (orig) {
    return function (s) {
      var html = orig(s);
      if (SG_PM) return html;
      try {
        sgStyle591();
        var add = sgExtras591(s, html);
        if (add) {
          var at = html.indexOf('<button');
          html = at < 0 ? html + add : html.slice(0, at) + add + html.slice(at);
          setTimeout(function () { var el = s.el && s.el.querySelector('.sg-life591'); if (el) sgWatch591(el); }, 0);
        }
      } catch (e) { /* scenery is only decoration */ }
      return html;
    };
  })(sgSegHtml);
  window.SugarRush = window.SugarRush || {};
  window.SugarRush.map591 = { region: sgRegion591 };

  /* 1.9.593-map-preview-map-preview: Shane's storybook road map concept (Krea) on the opening stretch of the NZ road map. Preview only. */
  (function () {
    var Y0 = 2200, PH = 1010, BW = 412;
    function sgStoryStyle() {
      if (document.getElementById('sg-story-style')) return;
      var st = document.createElement('style'); st.id = 'sg-story-style';
      st.textContent = '#sr-saga .sg-story594{position:absolute;left:0;width:100%;z-index:1;pointer-events:none;display:block;user-select:none}';
      document.head.appendChild(st);
    }
    sgSegHtml = (function (orig) {
      return function (s) {
        var html = orig(s);
        try {
          if (!s || s.i !== 0 || SG_PM) return html;
          var h = s.y1 - s.y0; if (!(h > PH)) return html;
          sgStoryStyle();
          var k = (SG.W || BW) / BW;
          var img = '<img class="sg-story594" alt="" decoding="async" src="img/sugar-rush/story-nz-start.webp" style="top:' + f1(h - PH * k) + 'px;height:' + f1(PH * k) + 'px">';
          var at = html.indexOf('<div class="sg-life591"');
          if (at < 0) at = html.indexOf('<button');
          html = at < 0 ? html + img : html.slice(0, at) + img + html.slice(at);
        } catch (e) { /* decoration only */ }
        return html;
      };
    })(sgSegHtml);
  })();

  /* 1.9.594-preview: forward pull on the road map - warm pulsing halo on the current stop, golden completed
     stops, softer muted stops ahead, drifting clouds and water shimmer. CSS only. */
  (function () {
    if (document.getElementById('sg-style594')) return;
    var st = document.createElement('style'); st.id = 'sg-style594';
    st.textContent = [
      '#sr-saga .sg-lv.here .sg-halo{background:radial-gradient(circle,rgba(255,244,200,.95) 0 32%,rgba(255,214,110,.7) 46%,rgba(255,190,60,0) 72%)!important}',
      '#sr-saga .sg-lv.here .sg-ring{border-color:rgba(255,206,80,.9)}',
      '#sr-saga .sg-lv.here .sg-ring2{border-color:rgba(255,176,40,.75)}',
      '#sr-saga .sg-lv.here .sg-ball{box-shadow:0 5px 0 #c98a10,0 0 0 5px #fff6d0,0 0 22px 8px rgba(255,196,60,.75)}',
      '#sr-saga .sg-lv.here:before{content:"";position:absolute;inset:-26px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,214,90,.55) 0 40%,rgba(255,190,50,0) 72%);z-index:-1}',
      '#sr-saga .sg-lv.done .sg-ball{background:radial-gradient(circle at 34% 28%,#fffbe6 0 9%,#ffe98a 12%,#ffc21a 50%,#f09a08 100%)!important;border-color:#fff4c2!important;box-shadow:0 4px 0 #b8741a,0 0 0 2px rgba(255,214,90,.6),0 7px 12px rgba(120,70,10,.3)!important}',
      '#sr-saga .sg-lv.done .sg-ball b{color:#fff;-webkit-text-stroke:1.2px rgba(140,80,0,.6);text-shadow:0 2px 0 rgba(140,80,0,.4)}',
      '#sr-saga .sg-lv.open:not(.here):not(.done) .sg-ball{filter:saturate(.8) brightness(1.02)}',
      '#sr-saga .sg-lv.locked .sg-ball{opacity:.78;filter:saturate(.35) brightness(1.06)}',
      '#sr-saga .sg-lv.locked .sg-name{opacity:.75}',
      '#sr-saga .sg-cloud594{position:absolute;left:0;top:0;right:0;bottom:0;z-index:1;pointer-events:none;overflow:hidden}',
      '#sr-saga .cl594{position:absolute;left:0;display:block;opacity:.78;animation:cl594 var(--d) linear infinite;animation-delay:var(--dl);will-change:transform}',
      '#sr-saga .cl594.rtl{animation-name:cl594r}',
      '@keyframes cl594{from{transform:translate3d(-120px,0,0)}to{transform:translate3d(540px,0,0)}}',
      '@keyframes cl594r{from{transform:translate3d(540px,0,0)}to{transform:translate3d(-120px,0,0)}}',
      '#sr-saga .sg-coast594{animation:water594 3.6s ease-in-out infinite alternate}',
      '#sr-saga .sg-river594{animation:water594 3.2s ease-in-out infinite alternate}',
      '#sr-saga .sg-flow{animation-duration:6s}',
      '@keyframes water594{from{filter:brightness(1) saturate(1)}to{filter:brightness(1.18) saturate(1.15)}}',
      '@keyframes halo594{0%,100%{transform:scale(1);opacity:.7}50%{transform:scale(1.16);opacity:1}}',
      '@media (prefers-reduced-motion:no-preference){#sr-saga .sg-lv.here:before{animation:halo594 2.2s ease-in-out infinite}}',
      '@media (prefers-reduced-motion:reduce){#sr-saga .sg-cloud594{display:none}#sr-saga .sg-coast594,#sr-saga .sg-river594{animation:none}#sr-saga .sg-lv.here:before{opacity:.85}}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  })();


  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arm);
  else arm();
  setInterval(function () { tick(); if (typeof syncStartChrome === 'function') syncStartChrome(); }, 1500);
})();
