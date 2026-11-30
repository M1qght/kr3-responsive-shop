const shopProducts = [
  {
    "id": "demon",
    "name": "Schecter Demon-6 Satin Black",
    "category": "guitars",
    "kind": "Электрогитары",
    "price": 74900,
    "compatibility": "electric",
    "featured": true,
    "description": "Матовый корпус, фиксированный бридж и два активных хамбакера для плотных риффов.",
    "specs": {
      "Струны": "6",
      "Звукосниматели": "Два активных хамбакера",
      "Мензура": "648 мм"
    },
    "source": "https://www.thomann.de/de/schecter_demon_6_satin_black.htm"
  },
  {
    "id": "strat",
    "name": "Fender Player II Stratocaster HSS Black",
    "category": "guitars",
    "kind": "Электрогитары",
    "price": 109900,
    "compatibility": "electric",
    "description": "Чёрный Stratocaster с хамбакером у бриджа и двумя синглами.",
    "specs": {
      "Конфигурация": "HSS",
      "Накладка": "Клён",
      "Мензура": "648 мм"
    },
    "source": "https://www.thomann.de/de/fender_player_ii_strat_hss_mn_blk.htm"
  },
  {
    "id": "flying",
    "name": "Gibson 70s Flying V Classic White",
    "category": "guitars",
    "kind": "Электрогитары",
    "price": 269900,
    "compatibility": "electric",
    "featured": true,
    "description": "Белый корпус формы V, хромированная фурнитура и пара ’70s Tribute.",
    "specs": {
      "Корпус": "Красное дерево",
      "Звукосниматели": "Два ’70s Tribute Humbucker",
      "Лады": "22"
    },
    "source": "https://www.thomann.de/de/gibson_70s_flying_v_cw.htm"
  },
  {
    "id": "jackson",
    "name": "Jackson X Series Soloist SLXDX HT Gloss Black",
    "category": "guitars",
    "kind": "Электрогитары",
    "price": 102900,
    "compatibility": "electric",
    "description": "Чёрный Soloist со сквозным грифом и фиксированным бриджем.",
    "specs": {
      "Гриф": "Сквозной",
      "Струны": "6",
      "Бридж": "Фиксированный"
    },
    "source": "https://www.thomann.de/de/jackson_x_series_slxdx_ht_gloss_blk.htm"
  },
  {
    "id": "ibanez",
    "name": "Ibanez RG421EX Black Flat",
    "category": "guitars",
    "kind": "Электрогитары",
    "price": 57900,
    "compatibility": "electric",
    "description": "Матовая RG с тонким грифом Wizard III и двумя хамбакерами Quantum.",
    "specs": {
      "Гриф": "Wizard III",
      "Звукосниматели": "Quantum HH",
      "Лады": "24"
    },
    "source": "https://www.thomann.de/de/ibanez_rg421ex_bkf.htm"
  },
  {
    "id": "ltd",
    "name": "ESP LTD EC-256 Black",
    "category": "guitars",
    "kind": "Электрогитары",
    "price": 77900,
    "compatibility": "electric",
    "description": "Чёрная электрогитара с одним вырезом и двумя хамбакерами.",
    "specs": {
      "Лады": "22",
      "Звукосниматели": "HH",
      "Мензура": "628 мм"
    },
    "source": "https://www.thomann.de/de/esp_ltd_ec256_blk.htm"
  },
  {
    "id": "classical",
    "name": "Yamaha C40 BL",
    "category": "guitars",
    "kind": "Классические гитары",
    "price": 21900,
    "compatibility": "classical",
    "description": "Чёрная классика Yamaha с нейлоновыми струнами.",
    "specs": {
      "Размер": "4/4",
      "Струны": "Нейлон",
      "Мензура": "650 мм"
    },
    "source": "https://www.thomann.de/de/yamaha_c40_bl.htm"
  },
  {
    "id": "acoustic",
    "name": "Yamaha F310P Natural",
    "category": "guitars",
    "kind": "Акустические гитары",
    "price": 27900,
    "compatibility": "acoustic",
    "description": "Акустический комплект Yamaha F310 с гитарой в натуральном цвете.",
    "specs": {
      "Формат": "Акустический комплект F310P",
      "Струны": "Стальные"
    },
    "source": "https://www.thomann.de/de/yamaha_f310p_na_westerngitarre.htm"
  },
  {
    "id": "marshall",
    "name": "Marshall DSL5CR",
    "category": "gear",
    "kind": "Комбоусилители",
    "price": 47900,
    "featured": true,
    "description": "Ламповый комбо для электрогитары с двумя каналами и 10-дюймовым динамиком.",
    "specs": {
      "Мощность": "5 Вт",
      "Динамик": "10 дюймов",
      "Каналы": "2"
    },
    "source": "https://www.thomann.de/de/marshall_dsl5cr.htm"
  },
  {
    "id": "orange",
    "name": "Orange Micro Dark",
    "category": "gear",
    "kind": "Усилители",
    "price": 25900,
    "description": "Компактная гибридная голова для электрогитары, рассчитанная на отдельный кабинет.",
    "specs": {
      "Мощность": "20 Вт",
      "Выход на кабинет": "8–16 Ом"
    },
    "source": "https://www.thomann.de/de/orange_micro_dark.htm"
  },
  {
    "id": "cab",
    "name": "Orange PPC108 Black",
    "category": "gear",
    "kind": "Кабинеты",
    "price": 14900,
    "description": "Чёрный кабинет с одним 8-дюймовым динамиком. Подбирай усилитель по параметрам кабинета.",
    "specs": {
      "Импеданс": "8 Ом",
      "Мощность": "20 Вт",
      "Динамик": "1 × 8 дюймов"
    },
    "source": "https://www.thomann.de/de/orange_ppc108_black.htm"
  },
  {
    "id": "boss",
    "name": "Boss DS-1 Distortion",
    "category": "gear",
    "kind": "Педали эффектов",
    "price": 9900,
    "description": "Дисторшн для электрогитары с отдельной настройкой уровня, тона и степени перегруза.",
    "specs": {
      "Тип": "Дисторшн",
      "Регуляторы": "Tone, Level, Distortion"
    },
    "source": "https://www.thomann.de/de/boss_ds1_distortion.htm"
  },
  {
    "id": "line6",
    "name": "Line 6 POD Go",
    "category": "gear",
    "kind": "Гитарные процессоры",
    "price": 64900,
    "description": "Напольный процессор с моделями усилителей, кабинетов и эффектов.",
    "specs": {
      "Формат": "Напольный",
      "Управление": "Ножные переключатели и педаль экспрессии"
    },
    "source": "https://www.thomann.de/de/line6_pod_go.htm"
  },
  {
    "id": "blackstar",
    "name": "Blackstar FLY 3 Bluetooth Black",
    "category": "gear",
    "kind": "Комбоусилители",
    "price": 11900,
    "description": "Мини-комбо для домашней практики. Bluetooth служит для воспроизведения фонограммы.",
    "specs": {
      "Мощность": "3 Вт",
      "Каналы": "Clean и Overdrive"
    },
    "source": "https://www.thomann.de/de/blackstar_fly_3_bluetooth_mini_amp_bk.htm"
  },
  {
    "id": "fenderamp",
    "name": "Fender Mustang LT25",
    "category": "gear",
    "kind": "Комбоусилители",
    "price": 25900,
    "description": "Моделирующий комбо для электрогитары с пресетами и встроенными эффектами.",
    "specs": {
      "Мощность": "25 Вт",
      "Динамик": "8 дюймов"
    },
    "source": "https://www.thomann.de/de/fender_mustang_lt25.htm"
  },
  {
    "id": "ernie",
    "name": "Ernie Ball Regular Slinky 2221",
    "category": "accessories",
    "kind": "Струны",
    "price": 1090,
    "compatibility": ["electric"],
    "description": "Никелированные струны для шестиструнной электрогитары.",
    "specs": {
      "Калибр": ".010–.046",
      "Назначение": "Электрогитара"
    },
    "source": "https://www.thomann.de/de/ernie_ball_2221_regular_slinky.htm"
  },
  {
    "id": "nylon",
    "name": "D’Addario Pro-Arté EJ45",
    "category": "accessories",
    "kind": "Струны",
    "price": 1690,
    "compatibility": ["classical"],
    "description": "Нейлоновый комплект нормального натяжения для классической гитары.",
    "specs": {
      "Натяжение": "Normal Tension",
      "Назначение": "Классическая гитара"
    },
    "source": "https://www.thomann.de/de/daddario_ej45.htm"
  },
  {
    "id": "elixir",
    "name": "Elixir Nanoweb Phosphor Bronze Light",
    "category": "accessories",
    "kind": "Струны",
    "price": 2390,
    "compatibility": ["acoustic"],
    "description": "Фосфорно-бронзовый комплект с покрытием для стальной акустики.",
    "specs": {
      "Калибр": ".012–.053",
      "Назначение": "Акустическая гитара со стальными струнами"
    },
    "source": "https://www.thomann.de/de/elixir_nanoweb_light_phosphor_bronze.htm"
  },
  {
    "id": "pick",
    "name": "Dunlop Tortex Standard 0.88",
    "category": "accessories",
    "kind": "Медиаторы",
    "price": 690,
    "compatibility": ["electric", "acoustic", "classical"],
    "description": "Медиаторы стандартной формы с толщиной 0,88 мм.",
    "specs": {
      "Толщина": "0,88 мм",
      "Серия": "Tortex Standard"
    },
    "source": "https://www.thomann.de/de/dunlop_plektren_tortex_std_088.htm"
  },
  {
    "id": "strap",
    "name": "D’Addario PWS100 Black",
    "category": "accessories",
    "kind": "Ремни",
    "price": 1290,
    "description": "Чёрный ремень для инструмента с двумя креплениями под ремень.",
    "specs": {
      "Цвет": "Чёрный",
      "Совместимость": "Инструменты с двумя креплениями"
    },
    "source": "https://www.thomann.de/de/planet_waves_pws100_gitarrengurt.htm"
  },
  {
    "id": "cable",
    "name": "Ernie Ball Instrument Cable Black",
    "category": "accessories",
    "kind": "Кабели",
    "price": 2890,
    "compatibility": ["electric"],
    "description": "Инструментальный кабель с разъёмами 6,35 мм. Подходит для входа усилителя или педали.",
    "specs": {
      "Тип": "Инструментальный",
      "Разъёмы": "Два штекера 6,35 мм"
    },
    "source": "https://www.thomann.de/de/ernie_ball_instrument_cable_black.htm"
  },
  {
    "id": "tuner",
    "name": "D’Addario Micro Headstock Tuner PW-CT-12",
    "category": "accessories",
    "kind": "Тюнеры",
    "price": 2490,
    "compatibility": ["electric", "acoustic", "classical"],
    "description": "Компактный тюнер, который крепится на головку грифа.",
    "specs": {
      "Тип": "Прищепка",
      "Назначение": "Настройка по вибрации"
    },
    "source": "https://www.thomann.de/de/daddario_pw_ct_12_micro_headstock_tuner.htm"
  },
  {
    "id": "capo",
    "name": "D’Addario NS Capo PW-CP-02",
    "category": "accessories",
    "kind": "Каподастры",
    "price": 2990,
    "compatibility": ["electric", "acoustic"],
    "description": "Каподастр с регулируемым прижимом для грифов с радиусом.",
    "specs": {
      "Совместимость": "Электрогитары и стальная акустика с радиусной накладкой"
    },
    "source": "https://www.thomann.de/de/planet_waves_kapodaster_cp02ns.htm"
  },
  {
    "id": "bag",
    "name": "Thomann E-Guitar Gigbag BK",
    "category": "accessories",
    "kind": "Чехлы",
    "price": 3990,
    "description": "Мягкий чехол для электрогитары стандартной формы. Перед покупкой сверь размеры корпуса.",
    "specs": {
      "Размеры внутри": "Около 105 × 35 × 8 см",
      "Подкладка": "20 мм"
    },
    "source": "https://www.thomann.de/de/thomann_gigbag1_egit.htm"
  },
  {
    "id": "case",
    "name": "Gator GC-Electric-A",
    "category": "accessories",
    "kind": "Кейсы",
    "price": 11900,
    "description": "Жёсткий ABS-кейс для электрогитар типа Strat и Tele. Для Flying V нужна отдельная форма.",
    "specs": {
      "Материал": "ABS",
      "Совместимость": "Инструменты типа Strat и Tele"
    },
    "source": "https://www.thomann.de/de/gator_gc_electric_a_guitar_abs_case.htm"
  },
  {
    "id": "stand",
    "name": "Hercules GS414B Plus",
    "category": "accessories",
    "kind": "Стойки",
    "price": 5990,
    "description": "Напольная стойка с захватом грифа. Перед установкой проверь посадку инструмента.",
    "specs": {
      "Тип": "Напольная стойка",
      "Крепление": "Автоматический захват грифа"
    },
    "source": "https://www.thomann.de/de/hercules_stands_hcgs_414b_guitar_stand.htm"
  }
];
