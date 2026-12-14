// Wikimedia Commons images resized to WebP. Each record includes source and license.
const places = {
  "Seoul": {
    "zh": "首尔的两种尺度，在光化门和汉江边最容易看清。光化门是景福宫的正门，门楼后方能看到北岳山的轮廓。往南走到汉江，视野一下子打开，桥梁把两岸的高楼连在一起，远处还有起伏的山脊。",
    "en": "Gwanghwamun, the main gate of Gyeongbokgung Palace, frames the slopes of Bugaksan behind its tiled roofs. Farther south, the Han River opens up a different view of Seoul. Bridges span a broad strip of water, with the city’s towers rising against the ridgelines.",
    "photos": [
      {
        "zh": "首尔夜景",
        "en": "Seoul at dusk",
        "author": "Joon Kyu Park",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Seoul_(175734251)_(cropped).jpg"
      },
      {
        "zh": "光化门",
        "en": "Gwanghwamun Gate",
        "author": "*Youngjin",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Gwanghwamun_20240413.jpg"
      },
      {
        "zh": "乐天世界塔",
        "en": "Lotte World Tower",
        "author": "kallerna",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Lotte_World_day_view_2.jpg"
      },
      {
        "zh": "汉江两岸",
        "en": "Han River at night",
        "author": "travel oriented",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Seoul_at_night_(cropped).jpg"
      }
    ]
  },
  "Singapore": {
    "zh": "滨海湾一带把花园和城市天际线放在了同一个画面里。金沙酒店的三座塔楼由空中花园相连，旁边的花穹和云雾林则贴着水岸展开。另一座值得对照的花园是新加坡植物园，那里以热带树木和兰花闻名。",
    "en": "At Marina Bay, a rooftop park connects the three towers of Marina Bay Sands. The curved glass roofs of the Flower Dome and Cloud Forest sit close to the water. Across town, the Singapore Botanic Gardens offer a different view of the tropics, with mature trees and orchids.",
    "photos": [
      {
        "zh": "滨海湾金沙",
        "en": "Marina Bay Sands",
        "author": "DvTor8303",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Marina_Bay_Sands_20250903_(1).jpg"
      },
      {
        "zh": "新加坡植物园",
        "en": "Singapore Botanic Gardens",
        "author": "Sheba_Also 43,000 photos",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Walk_through_Singapore_Botanic_Gardens-03_(15960226189).jpg"
      },
      {
        "zh": "花穹与云雾林",
        "en": "Flower Dome and Cloud Forest",
        "author": "dronepicr",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Flower_Dome_and_Cloud_Forest_Singapore_(36712606096).jpg"
      },
      {
        "zh": "国会大厦与最高法院",
        "en": "Parliament House and Supreme Court",
        "author": "ZKang123",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Singapore_Parliament_House_and_Supreme_Court_20220222_182616.jpg"
      }
    ]
  },
  "Madrid": {
    "zh": "从太阳门广场到马约尔广场，老城的街道不断收窄，又在拱门后突然打开。向北是格兰大道，沿街建筑的转角、穹顶和招牌格外醒目。再往北，伯纳乌球场把这座城市和我喜欢的皇马联系在一起。",
    "en": "Narrow streets between Puerta del Sol and Plaza Mayor open into a square ringed by arcades. Farther north, Gran Vía is a study in domes, signs and elaborate corner buildings. Beyond it lies the Bernabéu, the place that connects Madrid with my love of Real Madrid.",
    "photos": [
      {
        "zh": "马德里天际线",
        "en": "Madrid skyline",
        "author": "Zarateman",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Madrid_-_Sky_Bar_360%C2%BA_(Hotel_Riu_Plaza_Espa%C3%B1a),_vistas_19.jpg"
      },
      {
        "zh": "阿尔卡拉门",
        "en": "Puerta de Alcalá",
        "author": "Diego Delso",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Puerta_de_Alcal%C3%A1,_Madrid,_Espa%C3%B1a,_2017-05-18,_DD_14.jpg"
      },
      {
        "zh": "马约尔广场",
        "en": "Plaza Mayor",
        "author": "Francisco Anzola",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Plaza_Mayor_De_Madrid_(215862629)_edited.jpeg"
      },
      {
        "zh": "格兰大道",
        "en": "Gran Vía",
        "author": "Felipe Gabaldón",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Gran_V%C3%ADa_(Madrid)_1.jpg"
      }
    ]
  },
  "Toledo": {
    "zh": "塔霍河绕过岩石高地，几乎把托莱多老城围成一座岛。隔河看，城堡方正的四角塔楼和大教堂的尖塔很容易辨认。走进城墙，街道顺着坡地折转，石墙、砖拱和小广场交替出现。",
    "en": "The Tagus bends so tightly around Toledo’s rocky hill that the old city looks almost like an island. The four towers of the Alcázar and the cathedral spire stand out across the river. Inside the walls, steep lanes turn past brick arches and small squares.",
    "photos": [
      {
        "zh": "塔霍河与古城",
        "en": "Tagus and the old city",
        "author": "Dmitry Dzhus from London",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Toledo_(37737041515).jpg"
      },
      {
        "zh": "托莱多大教堂",
        "en": "Toledo Cathedral",
        "author": "Nikthestunned",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Toledo_Cathedral,_from_Plaza_del_Ayuntamiento.jpg"
      },
      {
        "zh": "托莱多城堡",
        "en": "Alcázar of Toledo",
        "author": "Ввласенко",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Alc%C3%A1zar_of_Toledo,_Spain._May,_morning.jpg"
      },
      {
        "zh": "阿拉伯浴室遗迹",
        "en": "Arab bath ruins",
        "author": "Antonio.velez",
        "license": "CC BY-SA 3.0 es",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/es/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Espa%C3%B1a_-_Toledo_-_Ba%C3%B1o_%C3%81rabe_001.JPG"
      }
    ]
  },
  "Mallorca": {
    "zh": "马略卡岛的西北岸是特拉蒙塔纳山脉，石灰岩山坡一直落到海里。换到东南岸，海水沿岩缝深入陆地，形成一个个被松树和岩壁包围的小海湾。帕尔马老城里的阿拉伯浴室则保留着岛上另一段历史。",
    "en": "The Serra de Tramuntana falls sharply into the sea along Mallorca’s northwest coast. In the southeast, narrow inlets cut into the limestone, forming coves edged by pines. In Palma, the surviving Arab baths tell a quieter story of the island’s past.",
    "photos": [
      {
        "zh": "略姆巴尔兹湾",
        "en": "Cala Llombards",
        "author": "Olaf Tausch",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Cala_Llombards_04.jpg"
      },
      {
        "zh": "特拉蒙塔纳海岸",
        "en": "Tramuntana coast",
        "author": "Vicenç Salvador Torres Guerola",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:0.5._Mar_Mediterr%C3%A0nia_-_Serra_de_Tramuntana._Torrent_de_Pareis._(Escorca,_Mallorca).jpg"
      },
      {
        "zh": "马略卡岛卫星影像",
        "en": "Mallorca from space",
        "author": "Pierre Markuse from Hamm, Germany",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Mallorca,_Spain_-_23_December_2022_(52589667794).jpg"
      },
      {
        "zh": "帕尔马阿拉伯浴室",
        "en": "Arab baths of Palma",
        "author": "Pep marfran",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Arab_baths_in_palma_de_mallorca.jpg"
      }
    ]
  },
  "Porto": {
    "zh": "杜罗河把波尔图老城和加亚新城隔开，路易一世大桥的两层桥面恰好对应河岸和坡顶的高度。里贝拉区的房子顺坡层层叠起，沿台阶向上，牧师塔又成了辨认老城方位的标志。",
    "en": "The two decks of the Dom Luís I Bridge connect Porto and Vila Nova de Gaia at river level and high above it. Houses in Ribeira climb the steep bank in rows. At the top of the hill, the Clérigos Tower is a useful landmark among the tiled roofs.",
    "photos": [
      {
        "zh": "路易一世大桥",
        "en": "Dom Luís I Bridge",
        "author": "Diego Delso",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Puente_Don_Luis_I,_Oporto,_Portugal,_2012-05-09,_DD_13.JPG"
      },
      {
        "zh": "音乐之家",
        "en": "Casa da Música",
        "author": "Kent Wang",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:General_views_of_Casa_da_M%C3%BAsica_64.jpg"
      },
      {
        "zh": "牧师塔",
        "en": "Clérigos Tower",
        "author": "Diego Delso",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Torre_de_los_Cl%C3%A9rigos,_Oporto,_Portugal,_2012-05-09,_DD_04.JPG"
      },
      {
        "zh": "蓝白瓷砖教堂",
        "en": "Azulejo church façade",
        "author": "Kent Wang",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Main_facade_of_the_Igreja_de_Santo_Ildefonso_47.jpg"
      }
    ]
  },
  "Coimbra": {
    "zh": "科英布拉的地形像一座朝向蒙德古河的看台。大学老校区占据坡顶，白色钟楼和开阔的宫殿庭院是它的标志。沿窄巷往下，学生区逐渐过渡到商铺、教堂和河边的街道。",
    "en": "Coimbra rises like an amphitheater above the Mondego. The university’s historic buildings crown the hill, with a white clock tower above a broad palace courtyard. Steep lanes connect the upper academic quarter to shops, churches and streets by the river.",
    "photos": [
      {
        "zh": "蒙德古河畔",
        "en": "Mondego riverfront",
        "author": "Leandro Neumann Ciuffo",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Coimbra_e_o_rio_Mondego_(6167200429)_(cropped).jpg"
      },
      {
        "zh": "商业广场",
        "en": "Praça do Comércio",
        "author": "Diego Delso",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Plaza_del_Comercio,_Co%C3%ADmbra,_Portugal,_2012-05-10,_DD_01.JPG"
      },
      {
        "zh": "大学庭院",
        "en": "University courtyard",
        "author": "Kent Wang",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Courtyard_of_Pa%C3%A7os_da_Universidade_88.jpg"
      },
      {
        "zh": "修道院外墙",
        "en": "Monastery façade",
        "author": "Kent Wang",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Exterior_of_Mosteiro_de_Santa_Cruz_23.jpg"
      }
    ]
  },
  "Lisbon": {
    "zh": "里斯本的下城区沿着规整的街道通向商业广场，穿过奥古斯塔街凯旋门，尽头就是宽阔的特茹河。沿河向西到贝伦，石塔立在水边，河口也逐渐向大西洋敞开。",
    "en": "In the Baixa district, a grid of streets leads through the Rua Augusta Arch to Praça do Comércio and the broad Tagus. Follow the waterfront west to Belém, where a stone tower stands at the water’s edge as the estuary opens toward the Atlantic.",
    "photos": [
      {
        "zh": "里斯本日落",
        "en": "Lisbon at sunset",
        "author": "Deensel",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Lisbon_(36831596786)_(cropped).jpg"
      },
      {
        "zh": "贝伦塔",
        "en": "Belém Tower",
        "author": "Shadowgate from Novara, ITALY",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Belem_Tower_(33641421694)_(cropped).jpg"
      },
      {
        "zh": "奥古斯塔街凯旋门",
        "en": "Rua Augusta Arch",
        "author": "Kent Wang",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Arco_Triunfal_da_Rua_Augusta_from_Pra%C3%A7a_do_Com%C3%A9rcio_41.jpg"
      },
      {
        "zh": "里斯本主教座堂",
        "en": "Lisbon Cathedral",
        "author": "Diego Delso",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:West_facade_of_Lisbon_Cathedral_(retouched).jpg"
      }
    ]
  },
  "Doha": {
    "zh": "多哈湾的弧线把传统木船港和西湾的玻璃高楼放在对岸。离开海滨大道，瓦其夫市场的窄巷里是香料、织物和咖啡馆。再往北，珍珠岛的游艇码头沿着人工岛的弧形岸线展开。",
    "en": "Traditional wooden dhows sit across the bay from West Bay’s glass towers. A short distance inland from the Corniche, the lanes of Souq Waqif are lined with spices, textiles and cafés. Farther north, marinas follow the curved shoreline of The Pearl.",
    "photos": [
      {
        "zh": "木船港与西湾",
        "en": "Dhow harbor and West Bay",
        "author": "Zairon",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Doha_Dhow_Harbour_Skyline_View_01.jpg"
      },
      {
        "zh": "珍珠岛码头",
        "en": "The Pearl marina",
        "author": "Alex Sergeev (www.asergeev.com)",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "source": "https://commons.wikimedia.org/wiki/File:The_Pearl_Marina_in_Nov_2013.jpg"
      },
      {
        "zh": "瓦其夫市场",
        "en": "Souq Waqif",
        "author": "Diego Delso",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Souq_Waqif,_Doha,_Catar,_2013-08-05,_DD_84.JPG"
      },
      {
        "zh": "卡塔拉文化村",
        "en": "Katara Cultural Village",
        "author": "Zairon",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Doha_Katara_Cultural_Village_Multi_Purpose_Hall_Interior_08.jpg"
      }
    ]
  },
  "Abu Dhabi": {
    "zh": "阿布扎比的市中心建在岛上，海滨大道沿着西北岸延伸，远处能看到防波堤和近海小岛。海岸一端是酋长宫的穹顶，向东到亚斯岛，则能一眼认出法拉利世界铺展开的红色屋顶。",
    "en": "Abu Dhabi’s center occupies an island. The Corniche follows its northwest shore, facing a breakwater and smaller islands. The domes of Emirates Palace mark one end of the waterfront, while the sweeping red roof of Ferrari World stands out on Yas Island to the east.",
    "photos": [
      {
        "zh": "海滨天际线",
        "en": "Waterfront skyline",
        "author": "Wadiia",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Abu_dhabi_skylines_2014.jpg"
      },
      {
        "zh": "酋长宫",
        "en": "Emirates Palace",
        "author": "Photograph by Chris Down",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Emirates_Palace.jpg"
      },
      {
        "zh": "法拉利世界",
        "en": "Ferrari World",
        "author": "Floness",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ferrariworld_by_Flo_Ness.jpg"
      },
      {
        "zh": "阿布扎比卫星影像",
        "en": "Abu Dhabi from space",
        "author": "European Space Agency",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Abu_Dhabi._27_January_2019._European_Space_Agency._Copernicus._Sentinel-2.jpg"
      }
    ]
  },
  "Vienna": {
    "zh": "圣斯蒂芬大教堂的彩瓦屋顶从维也纳老城中升起，环城大道则沿着旧城墙的位置绕过歌剧院和市政厅。到市区西南的美泉宫，建筑与花园沿一条长轴排列，和老城狭窄的街巷形成鲜明对照。",
    "en": "The patterned roof of St Stephen’s Cathedral rises over the old town. The Ringstrasse follows the former fortifications past the opera house and city hall. Southwest of the center, Schönbrunn Palace and its gardens unfold along a long, formal axis.",
    "photos": [
      {
        "zh": "施瓦岑贝格宫",
        "en": "Schwarzenberg Palace",
        "author": "Kasa Fue",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Palais_Schwarzenberg_Wien_Sept_2020_1.jpg"
      },
      {
        "zh": "美泉宫",
        "en": "Schönbrunn Palace",
        "author": "Thomas Wolf, www.foto-tw.de",
        "license": "CC BY-SA 3.0 de",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Schloss_Sch%C3%B6nbrunn_Wien_2014_(Zuschnitt_2).jpg"
      },
      {
        "zh": "圣斯蒂芬大教堂",
        "en": "St Stephen’s Cathedral",
        "author": "Falk2",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:L02_829e_Stephansdom.jpg"
      },
      {
        "zh": "维也纳国家歌剧院",
        "en": "Vienna State Opera",
        "author": "Dennis G. Jarvis",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Austria-03415_-_Vienna_State_Opera_House_(32121994723).jpg"
      }
    ]
  },
  "Salzburg": {
    "zh": "萨尔察赫河穿过萨尔茨堡，河的一侧是米拉贝尔花园，另一侧是教堂、广场和山顶的萨尔茨堡要塞。老城的粮食胡同以一排伸向街心的铁艺招牌闻名，莫扎特的出生地也在这条街上。",
    "en": "The Salzach separates Mirabell Gardens from the domes and squares of the old town. Hohensalzburg Fortress overlooks them from a rocky hill. Below it, wrought-iron signs hang above Getreidegasse, the narrow street where Mozart was born.",
    "photos": [
      {
        "zh": "萨尔察赫河畔",
        "en": "Salzach riverfront",
        "author": "Jorge Franganillo",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Salzburg_(48489551981).jpg"
      },
      {
        "zh": "萨尔茨堡要塞",
        "en": "Hohensalzburg Fortress",
        "author": "Andreas Stiasny",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Festung_Hohensalzburg_von_Nordost.jpg"
      },
      {
        "zh": "萨尔茨堡大教堂",
        "en": "Salzburg Cathedral",
        "author": "Rafa Esteve",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Salzburg_-_Salzburger_Dom_02_-_2018-08-20.jpg"
      },
      {
        "zh": "老城庭院",
        "en": "Old town courtyard",
        "author": "Jorge Franganillo",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Salzburg_courtyard_view.jpg"
      }
    ]
  },
  "Berchtesgaden": {
    "zh": "贝希特斯加登位于德国东南角，背靠瓦茨曼山。镇中心的宫殿广场被拱廊和教堂围住，屋顶之间常能望见山峰。向南，国王湖夹在陡峭的岩壁之间，湖面沿山谷伸向阿尔卑斯山深处。",
    "en": "Berchtesgaden sits below the Watzmann massif in Germany’s southeast. Arcades and churches frame Schlossplatz, with peaks visible between the roofs. To the south, Königssee stretches deep into the Alps between steep rock walls.",
    "photos": [
      {
        "zh": "瓦茨曼山",
        "en": "Watzmann massif",
        "author": "Wikiuser100",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:The_Watzman_8-15-2010.jpg"
      },
      {
        "zh": "宫殿广场",
        "en": "Schlossplatz",
        "author": "Rosephantom",
        "license": "Public domain",
        "licenseUrl": "",
        "source": "https://commons.wikimedia.org/wiki/File:Schlossplatz_180_Grad-Tag.jpg"
      },
      {
        "zh": "山谷里的小镇",
        "en": "Town in the valley",
        "author": "",
        "license": "Public domain",
        "licenseUrl": "",
        "source": "https://commons.wikimedia.org/wiki/File:Berchtesgaden.jpg"
      },
      {
        "zh": "通往国王湖的方向",
        "en": "Looking toward Königssee",
        "author": "Wikiuser100",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Berchtesgaden_towards_the_K%C3%B6nigssee.jpg"
      }
    ]
  },
  "Munich": {
    "zh": "玛利亚广场上的新市政厅有一座繁复的钟楼，附近圣母教堂的两座圆顶塔楼则勾勒出慕尼黑的轮廓。离开老城向西，宁芬堡宫的水渠、花园和长长的宫殿正面，把视野从街巷拉向远处。",
    "en": "The ornate tower of the New Town Hall overlooks Marienplatz, close to the twin domed towers of the Frauenkirche. West of the old town, the long façade, canals and formal gardens of Nymphenburg Palace open up an entirely different perspective.",
    "photos": [
      {
        "zh": "圣母教堂与新市政厅",
        "en": "Frauenkirche and New Town Hall",
        "author": "Martin Falbisoner",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Frauenkirche_and_Neues_Rathaus_Munich_March_2013.JPG"
      },
      {
        "zh": "马克西米利安宫",
        "en": "Maximilianeum",
        "author": "Guido Radig",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Maximilianeum_(Bayerischer_Landtag).JPG"
      },
      {
        "zh": "宁芬堡宫",
        "en": "Nymphenburg Palace",
        "author": "Pixelteufel",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Schloss_Nymphenburg_M%C3%BCnich.jpg"
      },
      {
        "zh": "慕尼黑室内剧院",
        "en": "Münchner Kammerspiele",
        "author": "Christian Wolf ( www.c-w-design.de )",
        "license": "CC BY-SA 3.0 de",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:M%C3%BCnchner_Kammerspiele.jpg"
      }
    ]
  },
  "Heidelberg": {
    "zh": "内卡河在海德堡穿过两山之间的谷地。红砂岩城堡坐落在老城上方，山脚下是大学、教堂和步行街。老桥横跨河面，从对岸看，桥、屋顶和城堡恰好叠成三个层次。",
    "en": "The Neckar runs through a narrow valley at Heidelberg. A red sandstone castle overlooks the university, churches and pedestrian streets below. From the opposite bank, the Old Bridge, the tiled roofs and the castle line up in three distinct layers.",
    "photos": [
      {
        "zh": "内卡河谷",
        "en": "Neckar valley",
        "author": "Jörg Braukmann",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:K%C3%B6nigstuhl,_Heidelberg,_U-17.jpg"
      },
      {
        "zh": "海德堡城堡",
        "en": "Heidelberg Castle",
        "author": "Dr.Xos",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Schloss_Heidelberg_vom_Karlsplatz_gesehen.jpg"
      },
      {
        "zh": "从王座山俯瞰",
        "en": "View from the Königstuhl",
        "author": "Wikiuser100",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Heidelberg_from_the_K%C3%B6nigstuhl.jpg"
      },
      {
        "zh": "老城屋顶",
        "en": "Old town rooftops",
        "author": "Reinhard Wolf, Talstraße 13, 63128 Dietzenbach.",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Altstadt_Heidelberg.jpg"
      }
    ]
  },
  "Frankfurt": {
    "zh": "法兰克福的天际线沿美因河展开，金融区的玻璃塔楼和老城的教堂尖顶同时入画。罗马广场周围是阶梯形山墙，穿过铁桥到南岸，沿河则分布着一连串博物馆。",
    "en": "Frankfurt’s skyline brings glass towers and church spires together above the Main. Stepped gables frame Römerberg square in the old center. Across the Eiserner Steg footbridge, a string of museums follows the river’s southern bank.",
    "photos": [
      {
        "zh": "金融区",
        "en": "Financial district",
        "author": "Dr. Thomas Liptak",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Frankfurt_am_Main,_Central_business_district_(2024).jpg"
      },
      {
        "zh": "法兰克福大教堂",
        "en": "Frankfurt Cathedral",
        "author": "rupp.de",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Frankfurter_Dom_Eiserner_Steg.jpg"
      },
      {
        "zh": "展览塔",
        "en": "Messeturm",
        "author": "Gizmo23",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Messeturm-25.jpg"
      },
      {
        "zh": "圣保罗教堂",
        "en": "St Paul’s Church",
        "author": "DXR",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Paulskirche,_Frankfurt,_South_view_20200419_1.jpg"
      }
    ]
  },
  "Dortmund": {
    "zh": "在多特蒙德，老工业区和足球场是认识城市的两条线索。联合啤酒厂楼顶的巨大字母 U 至今仍是地标，厂房里如今是艺术展厅。往城南走，威斯特法伦球场的黄色支架隔着很远就能认出来。",
    "en": "Two landmarks tell Dortmund’s story. A giant U still crowns the former Union brewery, now home to art galleries. South of the center, the yellow pylons of the Westfalenstadion stand out above the trees on the way to Borussia Dortmund’s ground.",
    "photos": [
      {
        "zh": "德国统一广场",
        "en": "Platz der Deutschen Einheit",
        "author": "Lucas Kaufmann",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Platz_der_Deutschen_Einheit.jpg"
      },
      {
        "zh": "多特蒙德 U 塔",
        "en": "Dortmunder U",
        "author": "Dominik Wesche",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Union-Brauerei_Dortmund.jpg"
      },
      {
        "zh": "圣雷诺教堂",
        "en": "St Reinold’s Church",
        "author": "H.Helmlechner",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Reinoldikirche_Dortmund_01.jpg"
      },
      {
        "zh": "多特蒙德歌剧院",
        "en": "Dortmund Opera",
        "author": "Lucas Kaufmann",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Dortmund_Oper_Kaufmann.jpg"
      }
    ]
  },
  "Cologne": {
    "zh": "科隆大教堂的双塔紧挨着中央车站，向东几步就是莱茵河和霍亨索伦桥。顺着西岸向南走，老城区的教堂塔楼逐渐让位于旧港区，起重机楼的悬挑造型还保留着码头的影子。",
    "en": "Cologne Cathedral’s towers stand beside the central station, a short walk from the Rhine and the Hohenzollern Bridge. Follow the west bank south and the old town gives way to the former port, where the overhanging Kranhäuser echo the shapes of dockside cranes.",
    "photos": [
      {
        "zh": "莱茵河畔起重机楼",
        "en": "Kranhäuser on the Rhine",
        "author": "Martin Falbisoner",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kranh%C3%A4user_Cologne,_April_2018_-01.jpg"
      },
      {
        "zh": "圣库尼贝特教堂",
        "en": "St Kunibert",
        "author": "Rolf Heinrich, Köln",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:St._Kunibert_(K%C3%B6ln)_20130605.JPG"
      },
      {
        "zh": "圣格里安教堂",
        "en": "St Gereon",
        "author": "© Raimond Spekking / CC BY-SA 4.0 (via Wikimedia Commons)",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:St._Gereon_K%C3%B6ln_-_Ostseite_(2520).jpg"
      },
      {
        "zh": "大圣马丁教堂",
        "en": "Great St Martin",
        "author": "W. Bulach",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:00_7373_Gro%C3%9F-St-Martin-Kirche_in_K%C3%B6ln.jpg"
      }
    ]
  },
  "Aachen": {
    "zh": "亚琛紧邻德国、比利时和荷兰的交界处。老城里，大教堂以八角形核心和穹顶马赛克闻名，隔着广场就是市政厅。附近的埃利森泉廊让人想起这座城市作为温泉城的另一面。",
    "en": "Aachen sits near the meeting point of Germany, Belgium and the Netherlands. The cathedral’s octagonal core and mosaic dome face the town hall across a square. Nearby, the Elisenbrunnen pavilion recalls the city’s long history as a spa town.",
    "photos": [
      {
        "zh": "亚琛老城",
        "en": "Aachen old town",
        "author": "Sascha Faber",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Blick_auf_das_Rathaus_und_den_Dom_Aachens_aufgenommen_von_St_Jakob.jpg"
      },
      {
        "zh": "夜幕中的大教堂",
        "en": "Cathedral at night",
        "author": "Arnoldius",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Aachen_Cathedral_night.jpg"
      },
      {
        "zh": "穹顶与吊灯",
        "en": "Dome and chandelier",
        "author": "Christian Rünker",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Aachener_Dom_Kuppel_und_Barbarossaleuchter.jpg"
      },
      {
        "zh": "埃利森泉廊",
        "en": "Elisenbrunnen",
        "author": "Sascha Faber",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Elisenbrunnen_Aachen_zur_blauen_Stunde.jpg"
      }
    ]
  },
  "Amsterdam": {
    "zh": "阿姆斯特丹的运河像半圈年轮，沿老城向外展开。狭窄的临水房屋各有不同的山墙，屋顶伸出的吊钩曾用来把货物送上楼。穿过运河带往南，博物馆广场把国立博物馆和音乐厅连在一起。",
    "en": "Amsterdam’s canals spread out in half rings around the old center. Narrow houses have distinctive gables and projecting beams once used to hoist goods upstairs. South of the canal belt, Museumplein stretches between the Rijksmuseum and the Concertgebouw.",
    "photos": [
      {
        "zh": "阿姆斯特丹街景",
        "en": "Amsterdam streetscape",
        "author": "calflier001",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:AMSTERDAM_HOLLAND_APRIL_2013_(8711705082).jpg"
      },
      {
        "zh": "皇家音乐厅",
        "en": "Concertgebouw",
        "author": "C messier",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Concertgebouw_from_Museumplein_2539.jpg"
      },
      {
        "zh": "国立博物馆",
        "en": "Rijksmuseum",
        "author": "Trougnouf (Benoit Brummer)",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:South_facade_of_the_Rijksmuseum_Amsterdam_(DSCF0528).jpg"
      },
      {
        "zh": "老城建筑",
        "en": "Old town architecture",
        "author": "jimmyweee",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Amsterdam_(6578772447).jpg"
      }
    ]
  },
  "Brussels": {
    "zh": "布鲁塞尔大广场的行会建筑把钟塔围在一圈金色装饰之间。周围小巷通往拱廊和漫画墙，往北到海瑟尔高地，原子球塔巨大的金属球体则是 1958 年世博会留下的城市标志。",
    "en": "Ornate guild houses surround the tall town hall spire on the Grand Place. Side streets lead to covered galleries and comic murals. North of the center, the Atomium’s linked metal spheres recall the 1958 World’s Fair on the Heysel plateau.",
    "photos": [
      {
        "zh": "布鲁塞尔大广场",
        "en": "Grand Place",
        "author": "Francisco Conde Sánchez",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Grand_Place_Bruselas_2.jpg"
      },
      {
        "zh": "原子球塔",
        "en": "Atomium",
        "author": "Trougnouf (Benoit Brummer)",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:The_Atomium_during_civil_twilight_(DSCF1135).jpg"
      },
      {
        "zh": "圣米歇尔与圣古都勒大教堂",
        "en": "Cathedral of St Michael and St Gudula",
        "author": "Giorgio Galeotti",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Cathedrale_des_Saints_Michel_et_Gudule_-_Bruxelles,_Belgium_-_October_31,_2010_-_panoramio.jpg"
      },
      {
        "zh": "布鲁塞尔王宫",
        "en": "Royal Palace",
        "author": "Suicasmo",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Exterior_of_the_Royal_Palace,_Brussels_20180629.jpg"
      }
    ]
  },
  "London": {
    "zh": "泰晤士河在威斯敏斯特转弯，议会大厦和伦敦眼隔水相望。沿南岸向东，千禧桥把视线引向圣保罗大教堂的穹顶。再往下游，塔桥的两座桥塔标出了老港区的入口。",
    "en": "The Thames bends at Westminster, where Parliament faces the London Eye across the water. Farther east along the South Bank, the Millennium Bridge frames the dome of St Paul’s. Downstream, Tower Bridge marks the approach to the old docks.",
    "photos": [
      {
        "zh": "泰晤士河暮色",
        "en": "Thames at dusk",
        "author": "Ilya Grigorik",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:London_Skyline_(125508655).jpeg"
      },
      {
        "zh": "伦敦眼",
        "en": "London Eye",
        "author": "Bob Collowan",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:London_Eye_at_sunset_2013-07-19.jpg"
      },
      {
        "zh": "威斯敏斯特教堂",
        "en": "Westminster Abbey",
        "author": "Σπάρτακος (changes by Rabanus Flavus )",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Westminster_Abbey_St_Peter.jpg"
      },
      {
        "zh": "圣保罗大教堂",
        "en": "St Paul’s Cathedral",
        "author": "Colin",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:St_Paul%27s_Cathedral_Dome_from_One_New_Change_-_Vertical_Crop.jpg"
      }
    ]
  },
  "Rome": {
    "zh": "从斗兽场沿古罗马广场走向市中心，残存的石柱和拱门记录着古城的轮廓。再往北，街巷在特雷维喷泉前突然打开。喷泉紧贴宫殿正面，石雕、岩石和水池几乎占满整座广场。",
    "en": "Between the Colosseum and the Roman Forum, columns and arches trace the outlines of the ancient city. Farther north, tight lanes open abruptly onto the Trevi Fountain. Its sculptures, rocks and pools fill much of the square against a palace façade.",
    "photos": [
      {
        "zh": "罗马全景",
        "en": "Rome skyline",
        "author": "Nicholas Hartmann",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Rome_skyline_panorama.jpg"
      },
      {
        "zh": "斗兽场",
        "en": "Colosseum",
        "author": "FeaturedPics",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg"
      },
      {
        "zh": "特雷维喷泉",
        "en": "Trevi Fountain",
        "author": "Diliff",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Trevi_Fountain,_Rome,_Italy_2_-_May_2007.jpg"
      },
      {
        "zh": "西班牙台阶与破船喷泉",
        "en": "Spanish Steps and Barcaccia",
        "author": "WikiRomaWiki",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Barcaccia_e_scalinata.jpg"
      }
    ]
  },
  "Florence": {
    "zh": "在阿尔诺河南岸的米开朗琪罗广场，圣母百花大教堂的红色穹顶越过一片瓦屋顶，旁边是旧宫细长的塔楼。回到北岸，领主广场的露天雕塑和乌菲齐的长廊把城市与美术馆连在一起。",
    "en": "From Piazzale Michelangelo south of the Arno, the cathedral’s red dome rises beside the slender tower of Palazzo Vecchio. On the north bank, the open-air sculptures of Piazza della Signoria lead into the long courtyard of the Uffizi.",
    "photos": [
      {
        "zh": "米开朗琪罗广场远眺",
        "en": "View from Piazzale Michelangelo",
        "author": "Giorgio Galeotti",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Firenze_-_Piazzale_Michelangelo,_Firenze,_Italy_-_April_6,_2015_02.jpg"
      },
      {
        "zh": "旧宫",
        "en": "Palazzo Vecchio",
        "author": "JoJan",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Firenze_Palazzo_della_Signoria,_better_known_as_the_Palazzo_Vecchio.jpg"
      },
      {
        "zh": "圣母百花大教堂穹顶",
        "en": "Cathedral dome",
        "author": "Livioandronico2013",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Dome_of_Cattedrale_di_Santa_Maria_del_Fiore_(Florence).jpg"
      },
      {
        "zh": "佣兵凉廊",
        "en": "Loggia dei Lanzi",
        "author": "Francesco Bini",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Firenze,_loggia_dei_lanzi_(2020)_03.jpg"
      }
    ]
  },
  "Venice": {
    "zh": "大运河在威尼斯主岛间蜿蜒成一个反写的 S。里亚托桥跨在河道中段，两岸曾是商贸集中的地方。靠近运河出口，安康圣母教堂的穹顶隔水望向圣马可一带的钟楼。",
    "en": "The Grand Canal traces a reversed S through Venice. The Rialto Bridge spans its historic trading district, where market stalls still gather near the water. At the canal’s mouth, the domes of Santa Maria della Salute face the bell tower of San Marco.",
    "photos": [
      {
        "zh": "潟湖鸟瞰",
        "en": "Lagoon from above",
        "author": "kallerna",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Venezia_aerial_view.jpg"
      },
      {
        "zh": "里亚托桥畔",
        "en": "Rialto",
        "author": "Abxbay",
        "license": "Public domain",
        "licenseUrl": "",
        "source": "https://commons.wikimedia.org/wiki/File:Rialto_vista_dietra-camerlenghi.JPG"
      },
      {
        "zh": "圣马可钟楼",
        "en": "St Mark’s Campanile",
        "author": "Orlando Paride",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Campanile_of_St._Mark%27s_Basilica_-_remote_view.jpg"
      },
      {
        "zh": "安康圣母教堂",
        "en": "Santa Maria della Salute",
        "author": "kallerna",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Basilica_Santa_Maria_della_Salute_Venice_1.jpg"
      }
    ]
  },
  "Milan": {
    "zh": "米兰大教堂的屋顶布满尖塔，旁边的埃马努埃莱二世长廊则用玻璃和钢铁围出一条室内街道。从广场穿过长廊，另一端便是斯卡拉歌剧院。再往北，新城区的玻璃塔楼改变了天际线。",
    "en": "Marble spires crowd the roof of Milan’s Duomo. Next door, glass and iron form a covered street through the Galleria Vittorio Emanuele II. Walk through from the cathedral square to reach La Scala, with a newer skyline of glass towers farther north.",
    "photos": [
      {
        "zh": "米兰天际线",
        "en": "Milan skyline",
        "author": "https://www.pexels.com/u/ghostpresenter/",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Milan_skyline_skyscrapers_of_Porta_Nuova_business_district_(cropped).jpg"
      },
      {
        "zh": "米兰大教堂",
        "en": "Milan Cathedral",
        "author": "Jiuguang Wang",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Milan_Cathedral_from_Piazza_del_Duomo.jpg"
      },
      {
        "zh": "斯卡拉歌剧院",
        "en": "La Scala",
        "author": "Jean-Christophe BENOIST",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Milan_-_Scala_-_Facade.jpg"
      },
      {
        "zh": "埃马努埃莱二世长廊",
        "en": "Galleria Vittorio Emanuele II",
        "author": "Dennis Hipp ( Zepto )",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Inside_Arcade_Galleria_Vittorio_EmanueleII_Milan.jpg"
      }
    ]
  },
  "Bern": {
    "zh": "阿勒河绕着伯尔尼老城拐了一个大弯。街道沿半岛的长轴铺开，连续的拱廊串起商铺和喷泉。站在钟楼下往街道尽头看，红瓦屋顶和砂岩立面让这座城市有了统一的色调。",
    "en": "The Aare makes a long loop around Bern’s old town. Streets follow the ridge of the peninsula, with covered arcades linking shops and fountains. From the clock tower, the view along Kramgasse is a study in red tiles and sandstone façades.",
    "photos": [
      {
        "zh": "玫瑰园远眺",
        "en": "View from the Rose Garden",
        "author": "Daniel Kraft",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Bern_Panorama_von_Rosengarten_20211007.jpg"
      },
      {
        "zh": "克拉姆街",
        "en": "Kramgasse",
        "author": "JoachimKohler-HB",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kramgasse_mit_Z%C3%A4hringerbrunnen_und_Zytgloggeturm_in_Bern_(2014).jpg"
      },
      {
        "zh": "联邦宫",
        "en": "Federal Palace",
        "author": "Flooffy",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Bundeshaus_Bern_2009,_Flooffy.jpg"
      },
      {
        "zh": "保罗·克利中心",
        "en": "Zentrum Paul Klee",
        "author": "Krol:k",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Bern_Zentrum_Paul_Klee_DSC06133.jpg"
      }
    ]
  },
  "Lucerne": {
    "zh": "卢塞恩湖的水从市中心流入罗伊斯河，卡佩尔廊桥斜跨河面，桥边立着八角水塔。离开湖岸往北，穆塞格城墙的塔楼沿山坡排开，城外还有皮拉图斯山的轮廓。",
    "en": "Lake Lucerne drains into the Reuss at the center of town. Chapel Bridge crosses the river diagonally beside its octagonal Water Tower. North of the waterfront, the towers of the Musegg Wall follow the hill, with Mount Pilatus beyond the city.",
    "photos": [
      {
        "zh": "卡佩尔廊桥",
        "en": "Chapel Bridge",
        "author": "Ermell",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Luzern_Kapellbr%C3%BCcke_1180623.jpg"
      },
      {
        "zh": "狮子纪念碑",
        "en": "Lion Monument",
        "author": "Валерий Дед",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:L%C3%B6wendenkmal_-_panoramio.jpg"
      },
      {
        "zh": "古奇城堡",
        "en": "Château Gütsch",
        "author": "Alexandre Prevot",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_G%C3%BCtsch_-_54847907489.jpg"
      },
      {
        "zh": "穆塞格城墙",
        "en": "Musegg Wall",
        "author": "JoachimKohler-HB",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Luzern_-_Museggmauer_mit_Zeitturm_und_Wachturm.jpg"
      }
    ]
  },
  "Spiez": {
    "zh": "士必士坐落在图恩湖南岸的一处小海湾。城堡和教堂占据伸向湖面的岬角，一侧是游艇港，另一侧是葡萄园。隔着湖水，远处的山坡和近岸的屋顶构成层层相叠的景色。",
    "en": "Spiez curves around a small bay on the southern shore of Lake Thun. A castle and church stand on a headland between a marina and hillside vineyards. Across the water, the far slopes rise in layers behind the roofs along the shore.",
    "photos": [
      {
        "zh": "图恩湖畔",
        "en": "Lake Thun",
        "author": "Yesuitus2001 at de.wikipedia",
        "license": "CC BY-SA 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Spiez.JPG"
      },
      {
        "zh": "士必士城堡",
        "en": "Spiez Castle",
        "author": "Yesuitus2001 at de.wikipedia",
        "license": "CC BY-SA 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Schloss_Spiez_von_oben.JPG"
      },
      {
        "zh": "湖湾鸟瞰",
        "en": "Aerial view of the bay",
        "author": "Luxo",
        "license": "CC BY-SA 2.5 ch",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/ch/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Spiez_Luftaufnahme_2.jpg"
      },
      {
        "zh": "港口与山峦",
        "en": "Harbor and mountains",
        "author": "Cooper",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Spiez_BE_2006.jpg"
      }
    ]
  },
  "Interlaken": {
    "zh": "因特拉肯坐落在图恩湖和布里恩茨湖之间的平地上，阿勒河穿城而过。镇中心的何维克大道旁留着一大片草地，朝南的视线顺着两山之间的缺口，一直通到少女峰的雪线。",
    "en": "Interlaken occupies a flat strip between Lakes Thun and Brienz, crossed by the Aare. Beside the central promenade, the open meadow of Höhematte preserves a view south through a gap in the mountains toward the snowy Jungfrau.",
    "photos": [
      {
        "zh": "两湖之间",
        "en": "Between the lakes",
        "author": "Michael Walz ( Jaberocky at de.wikipedia )",
        "license": "Public domain",
        "licenseUrl": "",
        "source": "https://commons.wikimedia.org/wiki/File:Interlaken_aer.jpg"
      },
      {
        "zh": "戈尔茨维尔高架桥",
        "en": "Goldswil Viaduct",
        "author": "Rectilinium",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Goldswil-Viadukt_Panorama_mit_Interlaken_im_Hintergrund_2.jpg"
      },
      {
        "zh": "山脚草地",
        "en": "Meadow beneath the mountains",
        "author": "Dietrich Michael Weidmann",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:2011-07-21-Interlaken_(Foto_Dietrich_Michael_Weidmann)_050.JPG"
      },
      {
        "zh": "小镇街景",
        "en": "Town street",
        "author": "Harry Pears",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Interlaken_Street.jpg"
      }
    ]
  },
  "Geneva": {
    "zh": "日内瓦位于湖泊收窄、罗讷河重新流出的地方。湖上的大喷泉从远处就能看见，旧城则沿着南岸山坡升向圣彼得大教堂。往下游走，阿尔沃河和罗讷河在交汇处常呈现两种不同的水色。",
    "en": "Geneva stands where the lake narrows into the Rhône. The Jet d’Eau rises over the harbor, while the old town climbs toward St Pierre Cathedral. Downstream, the waters of the Arve and Rhône often meet in two distinct colors.",
    "photos": [
      {
        "zh": "日内瓦湖畔",
        "en": "Geneva waterfront",
        "author": "fr:Utilisateur:Stéphane_Pecorini",
        "license": "CC BY-SA 2.0 fr",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Geneve_2005_001_Ork.ch.jpg"
      },
      {
        "zh": "大喷泉",
        "en": "Jet d’Eau",
        "author": "MadGeographer",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Jet_d%27eau.jpg"
      },
      {
        "zh": "日内瓦鸟瞰",
        "en": "Geneva from above",
        "author": "Sdnegel",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Gen%C3%A8ve_vue_a%C3%A9rienne.jpg"
      },
      {
        "zh": "罗讷河与阿尔沃河交汇处",
        "en": "Rhône and Arve confluence",
        "author": "Schnäggli",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Confluence_Rh%C3%B4ne_et_Arve.JPG"
      }
    ]
  },
  "Paris": {
    "zh": "巴黎圣母院位于塞纳河中的西岱岛上。沿河向西，卢浮宫的庭院连接杜乐丽花园，远处是埃菲尔铁塔。向北看，蒙马特高地的圣心堂以白色穹顶标出了城市的另一处高点。",
    "en": "Notre-Dame stands on the Île de la Cité in the Seine. West along the river, the courtyards of the Louvre lead to the Tuileries, with the Eiffel Tower farther on. To the north, the white domes of Sacré-Cœur crown Montmartre.",
    "photos": [
      {
        "zh": "埃菲尔铁塔",
        "en": "Eiffel Tower",
        "author": "Yann Caradec from Paris, France",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques,_Paris_ao%C3%BBt_2014_(2).jpg"
      },
      {
        "zh": "巴黎圣母院",
        "en": "Notre-Dame",
        "author": "Peter Haas",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Notre-Dame_de_Paris_2013-07-24.jpg"
      },
      {
        "zh": "圣心堂",
        "en": "Sacré-Cœur",
        "author": "Daniel Vorndran / DXR",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Basilique_du_Sacr%C3%A9-C%C5%93ur_de_Montmartre,_Paris_18e_140223_2.jpg"
      },
      {
        "zh": "卢浮宫庭院",
        "en": "Louvre courtyard",
        "author": "Benh LIEU SONG ( Flickr )",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Louvre_Courtyard,_Looking_West.jpg"
      }
    ]
  },
  "Taipei": {
    "zh": "台北盆地四周环山，台北 101 在东侧的信义区格外显眼。往西到艋舺，龙山寺的屋脊、雕刻和庭院呈现出另一种建筑尺度。北面的阳明山则把城市边缘带入火山地貌和草坡。",
    "en": "Taipei 101 rises above Xinyi on the eastern side of the basin. Across town in Wanhua, the carved roofs and courtyards of Longshan Temple bring the view down to street level. To the north, the city gives way to the volcanic hills of Yangmingshan.",
    "photos": [
      {
        "zh": "台北天际线",
        "en": "Taipei skyline",
        "author": "毛貓大少爺",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Taipei_Skyline_2022.06.29.jpg"
      },
      {
        "zh": "艋舺龙山寺",
        "en": "Lungshan Temple",
        "author": "Supanut Arunoprayote",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Bangka_Lungshan_Temple_07.23.jpg"
      },
      {
        "zh": "阳明山",
        "en": "Yangmingshan",
        "author": "JIAJING5",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Yangmingshan_National_Park_LI,JIA-JING_2.jpg"
      },
      {
        "zh": "台北故宫博物院",
        "en": "National Palace Museum",
        "author": "Peellden",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:NationalPalace_MuseumFrontView.jpg"
      }
    ]
  },
  "Tokyo": {
    "zh": "新宿的高楼群和涩谷的交叉路口，分别适合从高处和街面观察东京。往东，晴空塔从低矮屋顶之间升起；再往南，彩虹大桥把港区与台场连起来，城市的边界从街道变成海湾。",
    "en": "Shinjuku’s towers and Shibuya’s scramble crossing show Tokyo from above and at street level. In the east, the Skytree rises over lower rooftops. To the south, Rainbow Bridge links the waterfront to Odaiba, where the city opens onto Tokyo Bay.",
    "photos": [
      {
        "zh": "新宿高楼群",
        "en": "Shinjuku skyline",
        "author": "Morio",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Skyscrapers_of_Shinjuku_2009_January.jpg"
      },
      {
        "zh": "彩虹大桥",
        "en": "Rainbow Bridge",
        "author": "Sergey Galyonkin",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:2019-09-05_Rainbow_bridge,_view_from_Daibo_park,_Tokyo.jpg"
      },
      {
        "zh": "涩谷交叉路口",
        "en": "Shibuya Crossing",
        "author": "Benh LIEU SONG ( Flickr )",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Tokyo_Shibuya_Scramble_Crossing_2018-10-09.jpg"
      },
      {
        "zh": "夜间晴空塔",
        "en": "Tokyo Skytree at night",
        "author": "Kakidai",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Tokyo_Skytree_at_night_(Iki)_(cropped).jpg"
      }
    ]
  },
  "Hong Kong": {
    "zh": "从九龙尖沙咀的星光大道望去，维多利亚港对面的高楼沿香港岛北岸密密排开，背后就是山脊。过海之后，双层电车沿着港岛东西穿行。从车窗看，招牌、人行天桥和住宅立面几乎触手可及。",
    "en": "From the Avenue of Stars in Kowloon, Hong Kong Island’s towers line the opposite shore beneath a steep ridge. Across Victoria Harbour, double-decker trams run east to west. From the upper deck, signs, footbridges and apartment façades pass close to the windows.",
    "photos": [
      {
        "zh": "太平山俯瞰",
        "en": "View from Victoria Peak",
        "author": "Simeon W from Wellington, New Zealand",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Hong_Kong_Skyline_view_from_the_peak_2017.jpg"
      },
      {
        "zh": "星光大道夜景",
        "en": "Avenue of Stars at night",
        "author": "yeowatzup",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Avenue_of_Stars,_Hong_Kong_(2052819038).jpg"
      },
      {
        "zh": "港岛电车",
        "en": "Hong Kong tram",
        "author": "LN9267",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Hong_Kong_Tramways_103(Z05)_Shau_Kei_Wan_to_Happy_Valley_06-07-2020.jpg"
      },
      {
        "zh": "益昌大厦",
        "en": "Yick Cheong Building",
        "author": "Jonathan Leung",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Yick_Cheong_Building_View_2015.jpg"
      }
    ]
  },
  "Ho Chi Minh City": {
    "zh": "胡志明市中心的阮惠步行街，一头是黄白相间的市政厅，另一头通向西贡河。往西走，滨城市场入口的钟楼从街口就能看见。沿着河湾向东北望去，地标塔 81 则立在一片高楼之间。",
    "en": "Nguyen Hue Walking Street runs from the cream-colored City Hall to the Saigon River. A few blocks west, a clock tower marks the entrance to Ben Thanh Market. Farther northeast, Landmark 81 rises above a bend in the river.",
    "photos": [
      {
        "zh": "胡志明市政厅",
        "en": "Ho Chi Minh City Hall",
        "author": "© Steffen Schmitz ( Carschten ) / Wikimedia Commons / CC BY-SA 4.0",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_City,_City_Hall,_2020-01_CN-03.jpg"
      },
      {
        "zh": "暮色中的地标塔 81",
        "en": "Landmark 81 at dusk",
        "author": "Lê Minh Phát",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_City_panorama_2019_(cropped).jpg"
      },
      {
        "zh": "西贡圣母大教堂",
        "en": "Notre-Dame Cathedral of Saigon",
        "author": "Kevin1243",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Notre_dame_saigon.jpg"
      },
      {
        "zh": "滨城市场钟楼",
        "en": "Ben Thanh Market clock tower",
        "author": "Chelsea Marie Hicks from Nashville, USA",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ben_Thanh_Market_(5461278547).jpg"
      }
    ]
  },
  "Nha Trang": {
    "zh": "芽庄的陈富路沿着海湾弯出一道长弧，棕榈树和沙滩一直延伸到远处的山脚。隔海望去，几座小岛把海平线分成了几段。往城里走，石教堂的钟楼立在小丘上，再向北就是以圆形大厅闻名的谭市场。",
    "en": "Tran Phu Street follows the curve of Nha Trang Bay, with palms and sand stretching toward the hills. Offshore islands break up the horizon. Inland, the stone cathedral’s clock tower rises above a small hill. Farther north is Dam Market, known for its circular hall.",
    "photos": [
      {
        "zh": "芽庄湾与滨海沙滩",
        "en": "Nha Trang Bay and beach",
        "author": "Kaz Ish",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Nha_Trang_,_Vietnam_-_panoramio_(35).jpg"
      },
      {
        "zh": "芽庄港",
        "en": "Nha Trang port",
        "author": "Ilya Plekhanov",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Nha_Trang_port_-_panoramio.jpg"
      },
      {
        "zh": "芽庄石教堂",
        "en": "Nha Trang Cathedral",
        "author": "Dinh Ngoc Binh",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Nh%C3%A0_Th%E1%BB%9D_%C4%90%C3%A1_Nha_Trang_-_panoramio.jpg"
      },
      {
        "zh": "谭市场",
        "en": "Dam Market",
        "author": "The Erica Chang",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Nha_Trang_Ch%E1%BB%A3_%C4%90%E1%BA%A7m_market_-_panoramio.jpg"
      }
    ]
  },
  "Phuket": {
    "zh": "普吉岛西侧面向安达曼海，小卡塔海滩藏在两座岬角之间。沿海岸往南，神仙半岛的棕榈树和岩岸一直伸向海里。往岛内走，查龙寺的金色屋脊从绿树间露了出来。",
    "en": "On Phuket’s Andaman coast, Kata Noi Beach sits between two headlands. Farther south, palms line the rocky spine of Promthep Cape. Inland, the gold rooflines of Wat Chalong rise above the trees.",
    "photos": [
      {
        "zh": "小卡塔海滩",
        "en": "Kata Noi Beach",
        "author": "",
        "license": "Public domain",
        "licenseUrl": "",
        "source": "https://commons.wikimedia.org/wiki/File:KataNoiBeach.jpg"
      },
      {
        "zh": "查龙寺",
        "en": "Wat Chalong",
        "author": "Valeria Bolotova",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Wat_Chalong_-_Phuket.jpg"
      },
      {
        "zh": "神仙半岛",
        "en": "Promthep Cape",
        "author": "ADwarf",
        "license": "Public domain",
        "licenseUrl": "",
        "source": "https://commons.wikimedia.org/wiki/File:Promthep_Cape_04.jpg"
      },
      {
        "zh": "奈扬海滩日落",
        "en": "Sunset at Nai Yang Beach",
        "author": "Sunynights",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Sunset_NaiYang.jpg"
      }
    ]
  },
  "Bintan": {
    "zh": "从新加坡隔海向东南望去，民丹岛就在廖内群岛北部。北岸的沙滩被花岗岩巨石分成一段段小海湾，东岸则是绵延的特里科拉海滩。岛的西南侧，船只在丹戎槟榔的港口进出。",
    "en": "Southeast of Singapore, Bintan lies in the northern Riau Islands. Granite boulders divide its northern shore into small bays, while Trikora Beach stretches along the east coast. Boats come and go from Tanjungpinang on the southwest side.",
    "photos": [
      {
        "zh": "民丹岛海岸",
        "en": "Bintan coast",
        "author": "yummiec00kies",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Bintancoast.jpg"
      },
      {
        "zh": "松帕海岸",
        "en": "Sumpat",
        "author": "Bintan info",
        "license": "Public domain",
        "licenseUrl": "",
        "source": "https://commons.wikimedia.org/wiki/File:Sumpat,_Bintan.JPG"
      },
      {
        "zh": "渡轮码头",
        "en": "Ferry terminal",
        "author": "Slleong",
        "license": "CC BY-SA 1.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/1.0",
        "source": "https://commons.wikimedia.org/wiki/File:Bintan_ferry_terminal.jpg"
      },
      {
        "zh": "海边度假区",
        "en": "Seaside resort",
        "author": "Jpatokal",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Bintan_Agro_Resort.jpg"
      }
    ]
  },
  "Osaka": {
    "zh": "大阪城的天守阁立在层层石墙与护城河之上。往南到道顿堀，戎桥两侧的招牌在水面上投下彩色倒影。再往南走，通天阁从新世界的街巷上方探出来。",
    "en": "Osaka Castle rises above stone walls and moats. South in Dotonbori, the signs around Ebisu Bridge cast bright reflections on the canal. Farther south, Tsutenkaku Tower marks the streets of Shinsekai.",
    "photos": [
      {
        "zh": "大阪城",
        "en": "Osaka Castle",
        "author": "663highland",
        "license": "CC BY 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Osaka_Castle_03bs3200.jpg"
      },
      {
        "zh": "道顿堀戎桥",
        "en": "Ebisu Bridge in Dotonbori",
        "author": "Type specimen",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Osaka_Dotonbori_Ebisu_Bridge.jpg"
      },
      {
        "zh": "新世界与通天阁",
        "en": "Shinsekai and Tsutenkaku",
        "author": "Sakai Yayoi",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Shinsekai_and_Tsutenkaku_Tower.jpg"
      },
      {
        "zh": "御堂筋秋色",
        "en": "Autumn on Midosuji",
        "author": "663highland",
        "license": "CC BY 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Autumn_in_Mido-suji_Osaka02n.jpg"
      }
    ]
  },
  "Kaohsiung": {
    "zh": "高雄的城市轮廓沿港湾展开。爱河流到海边，白色的高雄流行音乐中心就坐落在水岸。往北到莲池潭，湖畔的龙虎塔和曲折的引桥又是另一幅水边景象。",
    "en": "At the mouth of the Love River, the white forms of Kaohsiung Music Center trace the harbor. Farther north, a zigzag bridge leads across Lotus Pond to the Dragon and Tiger Pagodas.",
    "photos": [
      {
        "zh": "莲池潭龙虎塔",
        "en": "Dragon and Tiger Pagodas",
        "author": "Linguixperiments",
        "license": "CC BY-SA 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Dragon_and_Tiger_Pagodas_on_Lotus_Lake_(cropped).jpg"
      },
      {
        "zh": "高雄流行音乐中心",
        "en": "Kaohsiung Music Center",
        "author": "Tiouraren (Y.-C. Tsai)",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Kaohsiung_Music_Center_and_Great_Tiger_Bridge_during_2022_Taiwan_Lantern_Festival.jpg"
      },
      {
        "zh": "世运主场馆",
        "en": "National Stadium",
        "author": "Peellden",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:World_Game_2009_Stadium_completed.jpg"
      },
      {
        "zh": "高雄市立历史博物馆",
        "en": "Kaohsiung Museum of History",
        "author": "Taiwan Junior",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Kaohsiung_Museum_of_History_face_20070106_(cropped).jpg"
      }
    ]
  },
  "Kenting": {
    "zh": "恒春半岛南端的海岸在短短一段路里变了几次模样。猫鼻头是突出的珊瑚礁岩，白沙湾是一弯浅色沙滩。绕过鹅銮鼻灯塔，东岸的佳乐水迎着太平洋的浪。",
    "en": "At the southern end of the Hengchun Peninsula, the coral rock of Maobitou gives way to pale sand at Baishawan. Beyond Eluanbi Lighthouse, the east coast faces the Pacific surf at Jialeshui.",
    "photos": [
      {
        "zh": "猫鼻头",
        "en": "Maobitou Cape",
        "author": "Bernard Gagnon",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Maobitou_Cape_01.jpg"
      },
      {
        "zh": "鹅銮鼻灯塔",
        "en": "Eluanbi Lighthouse",
        "author": "Sgroey",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Eluanbi_lighthouse_2.jpg"
      },
      {
        "zh": "白沙湾",
        "en": "Baishawan Beach",
        "author": "Taiwanmag",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Baishawan.jpg"
      },
      {
        "zh": "佳乐水海浪",
        "en": "Surf at Jialeshui",
        "author": "Taiwanmag",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Jialeshui-surf.jpg"
      }
    ]
  },
  "San Francisco": {
    "zh": "从贝克海滩看，金门大桥的橙红色桥塔跨过海峡，另一端接着马林岬角。回到市区，街道随着山坡起伏，阿拉莫广场旁一排彩色的维多利亚式住宅也跟着坡度逐级落下。",
    "en": "From Baker Beach, the orange towers of the Golden Gate Bridge lead across the strait to the Marin Headlands. In town, the Victorian houses beside Alamo Square step down the hill with the street.",
    "photos": [
      {
        "zh": "金门大桥",
        "en": "Golden Gate Bridge",
        "author": "Christian Mehlführer, User:Chmehl",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:GoldenGateBridge_BakerBeach_MC.jpg"
      },
      {
        "zh": "市场街与市中心",
        "en": "Market Street and downtown",
        "author": "Podstawko",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:San_Francisco_centered_around_Market_St.jpg"
      },
      {
        "zh": "唐人街",
        "en": "Chinatown",
        "author": "Ligocsicnarf89",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Chinatown,_SF_(2025)-1.jpg"
      },
      {
        "zh": "彩绘女士住宅群",
        "en": "Painted Ladies",
        "author": "King of Hearts / Wikimedia Commons / CC-BY-SA-3.0",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Painted_Ladies_San_Francisco_January_2013_panorama_2.jpg"
      }
    ]
  },
  "Los Angeles": {
    "zh": "格里菲斯天文台坐落在好莱坞山坡上，一边能看到山脊上的白色字母，另一边是铺向远处的街道和市中心高楼。沿城市向西到威尼斯海滩，街道的尽头就是太平洋。",
    "en": "Griffith Observatory looks across the hills toward the Hollywood sign and out over the street grid surrounding downtown. To the west, the city meets the Pacific along the boardwalk at Venice Beach.",
    "photos": [
      {
        "zh": "洛杉矶天际线",
        "en": "Los Angeles skyline",
        "author": "Alek Leckszas",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Los_Angeles_with_Mount_Baldy.jpg"
      },
      {
        "zh": "好莱坞标志",
        "en": "Hollywood sign",
        "author": "Gnaphron",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Hollywood_sign_(8485145044).jpg"
      },
      {
        "zh": "格里菲斯天文台",
        "en": "Griffith Observatory",
        "author": "Matthew Field",
        "license": "CC BY 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Griffith_observatory_2006.jpg"
      },
      {
        "zh": "威尼斯海滩",
        "en": "Venice Beach",
        "author": "Blake Everett",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Venice_Beach,_Los_Angeles,_CA_01_(cropped2).jpg"
      }
    ]
  },
  "San Diego": {
    "zh": "圣地亚哥市中心紧靠海湾，海面上能看到帆船和远处的高楼。向北到拉霍亚，海岸转为岩壁和沙滩。离开水边，巴尔博亚公园里的拱廊、庭院和花园串起一座座博物馆。",
    "en": "Sailboats cross the bay in front of downtown San Diego. North in La Jolla, cliffs alternate with sandy beaches. Inland, arcades and garden courtyards connect the museums of Balboa Park.",
    "photos": [
      {
        "zh": "圣地亚哥湾",
        "en": "San Diego Bay",
        "author": "Boatguy619",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:San_Diego_skyline_18_(cropped).jpg"
      },
      {
        "zh": "拉霍亚海滩",
        "en": "La Jolla Shores",
        "author": "Dirk Hansen",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:La_Jolla_Shores_view_(cropped).jpg"
      },
      {
        "zh": "巴尔博亚公园",
        "en": "Balboa Park",
        "author": "Antoine Taveneaux",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Balboa_Park6_(cropped3).jpg"
      },
      {
        "zh": "圣地亚哥传教站",
        "en": "Mission San Diego",
        "author": "Flickr user: Rennett Stowe https://www.flickr.com/photos/tomsaint/",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Mission_San_Diego_(cropped2).jpg"
      }
    ]
  },
  "Stanford": {
    "zh": "棕榈大道通向斯坦福大学的椭圆草坪，正前方就是主四方院。砂岩拱廊围着庭院，尽头是纪念教堂的彩色马赛克立面。往东看，胡佛塔高出周围的红瓦屋顶。",
    "en": "Palm Drive leads to the Oval at Stanford University. Beyond it, sandstone arcades frame the Main Quad and the mosaic façade of Memorial Church. Hoover Tower stands above the red roofs to the east.",
    "photos": [
      {
        "zh": "斯坦福校园",
        "en": "Stanford campus",
        "author": "Gunther Hagleitner",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:View_Stanford.jpg"
      },
      {
        "zh": "椭圆草坪",
        "en": "The Oval",
        "author": "King of Hearts / Wikimedia Commons / CC-BY-SA-3.0",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Stanford_Oval_May_2011_panorama.jpg"
      },
      {
        "zh": "纪念教堂内部",
        "en": "Inside Memorial Church",
        "author": "rosarion94",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Stanford_Memorial_Church_Interior_2.jpg"
      },
      {
        "zh": "胡佛塔",
        "en": "Hoover Tower",
        "author": "Jawed Karim",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "source": "https://commons.wikimedia.org/wiki/File:Stanford_University_Hoover_Tower.JPG"
      }
    ]
  },
  "Santa Barbara": {
    "zh": "圣巴巴拉夹在圣伊内斯山脉和太平洋之间，市中心常见白墙和红瓦。县法院的钟楼俯瞰街区，山脚下的老传教站则有一对对称的塔楼。",
    "en": "Santa Barbara sits between the Santa Ynez Mountains and the Pacific. The courthouse clock tower overlooks white walls and red roofs downtown. Near the foothills, twin towers frame the old mission.",
    "photos": [
      {
        "zh": "市中心",
        "en": "Downtown Santa Barbara",
        "author": "Pierre André",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Santa_Barbara_Downtown_(may_2012)_(2)_(cropped).jpg"
      },
      {
        "zh": "圣巴巴拉传教站",
        "en": "Old Mission Santa Barbara",
        "author": "brewbooks from near Seattle, USA",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Mission_Santa_Barbara_-_Flickr_-_brewbooks_(cropped).jpg"
      },
      {
        "zh": "县法院",
        "en": "County Courthouse",
        "author": "Taken by Antandrus",
        "license": "Public domain",
        "licenseUrl": "",
        "source": "https://commons.wikimedia.org/wiki/File:SB_courthouse.jpg"
      },
      {
        "zh": "海岸鸟瞰",
        "en": "Coastline from above",
        "author": "John Wiley User:Jw4nvc - Santa Barbara, California",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Aerial-SantaBarbaraCA10-28-08_(cropped).jpg"
      }
    ]
  },
  "Lauterbrunnen": {
    "zh": "劳特布伦嫩村坐落在冰川切出的 U 形谷底。施陶巴赫瀑布从村边的高崖直落下来，水流在空中散成细雾。沿谷底向里，草地、木屋和教堂尖顶衬出两侧岩壁的高度。",
    "en": "Lauterbrunnen lies on the floor of a glacial U-shaped valley. Beside the village, Staubbach Falls spills over a cliff and breaks into mist. Meadows, chalets and a church spire give a sense of the scale of the rock walls.",
    "photos": [
      {
        "zh": "从温根俯瞰山谷",
        "en": "View from Wengen",
        "author": "Chensiyuan",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:1_lauterbrunnen_valley_wengen_2022.jpg"
      },
      {
        "zh": "山谷航拍",
        "en": "Valley from above",
        "author": "Bob Tan",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:DJI_0267-Lauterbrunnen_Valley_110622.jpg"
      },
      {
        "zh": "村庄教堂",
        "en": "Village church",
        "author": "Roland Zumbuehl",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:B-Lauterbrunnen-Kirche.jpg"
      },
      {
        "zh": "劳特布伦嫩谷地",
        "en": "Lauterbrunnen Valley",
        "author": "Weasel707",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:LauterbrunnenValley.jpg"
      }
    ]
  },
  "Hastings": {
    "zh": "黑斯廷斯老城沿两座山丘之间的谷地通向海岸。海滩上能看到渔船和高而窄的黑色渔网棚，西山上的城堡遗迹则俯瞰着老城屋顶和英吉利海峡。",
    "en": "The old town of Hastings slopes down to the Channel between two hills. Fishing boats share the shingle beach with tall black net huts. The castle ruins on West Hill look out over the rooftops and sea.",
    "photos": [
      {
        "zh": "黑斯廷斯老城",
        "en": "Hastings Old Town",
        "author": "Magiko at English Wikipedia",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Hastoldtown.jpg"
      },
      {
        "zh": "城堡遗迹",
        "en": "Hastings Castle",
        "author": "Kreepin Deth",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Hastings_Castle_2012-07-28.jpg"
      },
      {
        "zh": "海滨玻璃长廊",
        "en": "Bottle Alley",
        "author": "Oast House Archive",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Bottle_Alley_Hastings.jpg"
      },
      {
        "zh": "海滩全景",
        "en": "Hastings beach",
        "author": "kallerna",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Hastings_beach_panorama_2.jpg"
      }
    ]
  },
  "Brighton": {
    "zh": "布莱顿的卵石滩旁，宫殿码头从海滨大道一直伸向海面。往内陆走几条街，皇家穹顶宫的洋葱形穹顶和细长尖塔从花园里升起。",
    "en": "Brighton Palace Pier runs out over the sea from the promenade beside the pebble beach. A few streets inland, the Royal Pavilion’s onion domes and slender towers rise above its gardens.",
    "photos": [
      {
        "zh": "布莱顿海岸",
        "en": "Brighton seafront",
        "author": "Photograph by Mike Peel ( www.mikepeel.net ).",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:At_Brighton,_East_Sussex_2024_019.jpg"
      },
      {
        "zh": "皇家穹顶宫",
        "en": "Royal Pavilion",
        "author": "Qmin",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Brighton_royal_pavilion_Qmin.jpg"
      },
      {
        "zh": "宫殿码头",
        "en": "Palace Pier",
        "author": "Hassocks5489",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Palace_Pier,_Brighton_(NHLE_Code_1381700)_(September_2018).JPG"
      },
      {
        "zh": "海滨观景塔",
        "en": "Brighton i360",
        "author": "Hassocks5489",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Brighton_i360_during_Full_Ascent_(January_2017)_(5).JPG"
      }
    ]
  },
  "Oxford": {
    "zh": "拉德克利夫广场中央的圆形阅览室有一座醒目的穹顶。穿过博德利图书馆附近的小巷，可以看到连接赫特福德学院两栋楼的叹息桥，再往前就是谢尔登剧院。",
    "en": "The dome of the Radcliffe Camera fills the middle of Radcliffe Square. Near the Bodleian Library, the Bridge of Sighs links two parts of Hertford College across a narrow lane close to the Sheldonian Theatre.",
    "photos": [
      {
        "zh": "拉德克利夫阅览室",
        "en": "Radcliffe Camera",
        "author": "Diliff",
        "license": "CC BY 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Radcliffe_Camera,_Oxford_-_Oct_2006.jpg"
      },
      {
        "zh": "叹息桥",
        "en": "Bridge of Sighs",
        "author": "Jps3",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Bridge_of_Sighs_with_Lampost,_Oxford,_July_25,_2023.jpg"
      },
      {
        "zh": "基督堂座堂",
        "en": "Christ Church Cathedral",
        "author": "Newton2 at en.wikipedia .",
        "license": "CC BY 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
        "source": "https://commons.wikimedia.org/wiki/File:Cathedral_oxford.jpg"
      },
      {
        "zh": "谢尔登剧院",
        "en": "Sheldonian Theatre",
        "author": "Julian Herzog ( Website )",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Sheldonian_Theatre_Oxford_2023_03.jpg"
      }
    ]
  },
  "Cambridge": {
    "zh": "康河沿着学院后面的草坪蜿蜒而过，平底撑船从一座座桥下穿行。国王学院礼拜堂的高窗朝向草地，隔着学院建筑，另一侧是三一街的书店和商铺。",
    "en": "The River Cam winds past the college lawns along the Backs. Punts glide under bridges below the tall windows of King’s College Chapel. Beyond the courts, Trinity Street is lined with bookshops and storefronts.",
    "photos": [
      {
        "zh": "国王学院",
        "en": "King’s College",
        "author": "Jean-Christophe BENOIST",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Cambridge_-_Kings_College_vue_des_backs.jpg"
      },
      {
        "zh": "康河撑船",
        "en": "Punts on the Cam",
        "author": "Punts, River Cam by N Chadwick",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Punts,_River_Cam_-_geograph.org.uk_-_5936313.jpg"
      },
      {
        "zh": "圣玛丽大教堂",
        "en": "Great St Mary’s",
        "author": "Church of St Mary the Great by N Chadwick",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Church_of_St_Mary_the_Great_-_geograph.org.uk_-_5897670.jpg"
      },
      {
        "zh": "三一街",
        "en": "Trinity Street",
        "author": "Christopher Hilton",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Trinity_Street,_Cambridge_(geograph_7688455).jpg"
      }
    ]
  },
  "Barcelona": {
    "zh": "从高处看，巴塞罗那扩展区的街块像一张切去四角的方格纸，圣家堂的尖塔从街区中升起。回到格拉西亚大道，米拉之家的石质立面又像波浪一样沿街角展开。",
    "en": "From above, Barcelona’s Eixample forms a grid of blocks with clipped corners. The towers of the Sagrada Família rise through the grid, while Casa Milà’s stone façade curves around a corner on Passeig de Gràcia.",
    "photos": [
      {
        "zh": "巴塞罗那暮色",
        "en": "Barcelona at dusk",
        "author": "M McBey",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Evening_light_over_Barcelona.jpg"
      },
      {
        "zh": "圣家堂",
        "en": "Sagrada Família",
        "author": "ほっきー",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:View_of_Sagrada_Familia_2026_corrected.jpg"
      },
      {
        "zh": "凯旋门",
        "en": "Arc de Triomf",
        "author": "Magnificus",
        "license": "CC BY-SA 3.0 es",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/es/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Arc_de_Triomf,_domingo_de_Ramos.jpg"
      },
      {
        "zh": "米拉之家",
        "en": "Casa Milà",
        "author": "Thomas Ledl",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Casa_Mil%C3%A0,_general_view.jpg"
      }
    ]
  },
  "Valencia": {
    "zh": "图里亚河的旧河床如今是一条穿城而过的绿带。从塞拉诺斯塔附近沿花园向东南走，艺术科学城的白色建筑和浅蓝水池逐渐出现。再往海边，就是马尔瓦罗萨沙滩。",
    "en": "The old bed of the Turia is now a long park. Follow it southeast from the Serranos Towers to the white structures and shallow pools of the City of Arts and Sciences. Malvarrosa Beach lies beyond, on the Mediterranean.",
    "photos": [
      {
        "zh": "艺术科学城",
        "en": "City of Arts and Sciences",
        "author": "William Warby",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ciutat_de_les_Arts_i_les_Ci%C3%A8ncies_at_night,_May_2017.jpg"
      },
      {
        "zh": "塞拉诺斯塔",
        "en": "Serranos Towers",
        "author": "Diego Delso",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Puerta_de_los_Serranos,_Valencia,_Espa%C3%B1a,_2014-06-30,_DD_86.JPG"
      },
      {
        "zh": "马尔瓦罗萨海滩",
        "en": "Malvarrosa Beach",
        "author": "Boris  Dzhingarov",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Malvarrosa_Beach,_Valencia,_Spain_(29812271043).jpg"
      },
      {
        "zh": "丝绸交易厅",
        "en": "Silk Exchange",
        "author": "Francesco Bini",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Valencia,_loggia_della_seta,_interno,_sala_delle_contrattazioni,_01,0.jpg"
      }
    ]
  },
  "Granada": {
    "zh": "达罗河把阿尔拜辛区和阿尔罕布拉宫所在的山丘分开。从对岸看去，宫殿的红墙沿着山脊延伸。帕塔尔宫前的长方形水池映出拱廊，山下则是大教堂周围的窄街。",
    "en": "The Darro separates the Albaicín from the hill of the Alhambra. Its red walls follow the ridge above the river. A long pool reflects the arches of the Partal Palace, while narrow streets gather around the cathedral below.",
    "photos": [
      {
        "zh": "阿尔罕布拉宫暮色",
        "en": "Alhambra at dusk",
        "author": "Slaunger",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "source": "https://commons.wikimedia.org/wiki/File:Alhambra_evening_panorama_Mirador_San_Nicolas_sRGB-1_(cropped).jpg"
      },
      {
        "zh": "帕塔尔宫",
        "en": "Partal Palace",
        "author": "Tesla Delacroix",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Alhambra_El_Partal_(cropped)_(cropped).jpg"
      },
      {
        "zh": "格拉纳达大教堂",
        "en": "Granada Cathedral",
        "author": "Ingo Mehling",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Granada_-_Cathedral_Front.jpg"
      },
      {
        "zh": "格拉纳达城景",
        "en": "Granada cityscape",
        "author": "Brett Hodnett",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Granada_(25987961022).jpg"
      }
    ]
  },
  "Seville": {
    "zh": "西班牙广场的半圆形长廊环抱着水道，彩色瓷砖长椅沿墙排开。回到老城，大教堂和王宫只隔着一座广场。再往河边走，黄金塔就立在瓜达尔基维尔河畔。",
    "en": "A semicircle of tiled benches follows the canal at Plaza de España. In the old town, the cathedral and the Alcázar face a shared square. The Torre del Oro stands a short walk away beside the Guadalquivir.",
    "photos": [
      {
        "zh": "西班牙广场",
        "en": "Plaza de España",
        "author": "Francisco Colinet",
        "license": "CC BY-SA 3.0 es",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/es/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Monumental_Plaza_de_Espa%C3%B1a_de_Sevilla_retouched.jpg"
      },
      {
        "zh": "塞维利亚大教堂",
        "en": "Seville Cathedral",
        "author": "Ingo Mehling",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Sevilla_Cathedral_-_Southeast.jpg"
      },
      {
        "zh": "黄金塔",
        "en": "Torre del Oro",
        "author": "JaimePF55",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "source": "https://commons.wikimedia.org/wiki/File:Gold_Tower_Guadalquivir_Seville_Tower_Arabic.jpg"
      },
      {
        "zh": "王宫少女庭院",
        "en": "Courtyard of the Maidens",
        "author": "Cat from Sevilla, Spain",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "source": "https://commons.wikimedia.org/wiki/File:Patio_de_las_doncellas_edited.jpg"
      }
    ]
  },
  "Ronda": {
    "zh": "瓜达莱温河切出一道深峡谷，把龙达的两片城区分隔开来。新桥的石拱横跨峡谷，两端的白色房屋一直延伸到崖边。沿小路下到谷底附近，还能看到保存下来的阿拉伯浴室。",
    "en": "The Guadalevín cuts a deep gorge through Ronda. The stone arches of the Puente Nuevo link the two sides, where white houses reach the cliff edge. A path descends toward the old Arab baths near the bottom of the valley.",
    "photos": [
      {
        "zh": "龙达鸟瞰",
        "en": "Ronda from above",
        "author": "kallerna",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ronda_aerial.jpg"
      },
      {
        "zh": "山城全景",
        "en": "Town panorama",
        "author": "Tesla Delacroix",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Panorama_of_Ronda.jpg"
      },
      {
        "zh": "龙达日落",
        "en": "Sunset over Ronda",
        "author": "Yeonu0407",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Sunset_in_Ronda_yeonu.jpg"
      },
      {
        "zh": "阿拉伯浴室",
        "en": "Arab baths",
        "author": "Geertchaos",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "source": "https://commons.wikimedia.org/wiki/File:Ba%C3%B1os_Arabe_-_Ronda.jpg"
      }
    ]
  }
};
