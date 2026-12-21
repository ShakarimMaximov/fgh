/* ==========================================================================
   INDUSTRY 4.0 IN VIETNAM -> KAZAKHSTAN APPLICABILITY
   Interactive Bilingual Engine (RU / EN), History Explorer, GDP Chart & Simulator
   ========================================================================== */

(function () {
  'use strict';

  let currentLang = 'ru';
  let selectedEra = 0;
  let selectedHotspot = 0;
  let show2045Vision = false;
  let simSector = 'allur';
  let simMode = 'pilot';
  let simVolumeTier = 2;

  /* ------------------------------------------------------------------------
     1. BILINGUAL UI DICTIONARY (RU & EN)
     ------------------------------------------------------------------------ */
  const i18n = {
    ru: {
      nav_research: 'Методология',
      nav_history: 'История 1.0–4.0',
      nav_vn50: 'Вьетнам 5.0',
      nav_gdp: 'Цифровой ВВП',
      nav_cases: 'Кейсы',
      nav_kz: 'Казахстан',
      nav_sim: 'Симулятор',
      nav_defense: 'Тезисы защиты',

      hero_badge_1: 'Индустриальное исследование',
      hero_badge_2: 'Вьетнам → Казахстан',
      hero_title: 'Индустрия 4.0 во Вьетнаме: <span class="highlight">от сборочного цеха к умным заводам</span>',
      hero_lead: 'Путешествие через все промышленные революции (от пара 1.0 до авторского прогноза Вьетнама 5.0), разбор флагманов VinFast и Vinamilk и реалистичная модель трансфера технологий для Казахстана.',
      hero_cta_history: 'История: от 1.0 до 5.0 ↓',
      hero_cta_sim: 'Открыть симулятор для РК',
      author_name: 'Максимов Шакарим (Maximov Shakarim)',
      author_group: 'Группа ST-2402 • Сравнительный анализ промышленной модернизации',
      hero_img_caption: 'Национальный переход от трудоёмкой сборки к киберфизическим производствам',

      kpi_1: 'Промышленных роботов ABB в кузовном и сварочном цехах VinFast (Хайфон)',
      kpi_2_unit: 'мес.',
      kpi_2: 'Мировой рекорд возведения автозавода с нуля благодаря цифровому двойнику Siemens',
      kpi_3_unit: 'М / день',
      kpi_3: 'Упаковок молока в сутки при 95% автоматизации контроля на мега-заводе Vinamilk',
      kpi_4: 'Целевая доля цифровой экономики в ВВП Вьетнама к 2030 году (Decision 749 & Resolution 57)',

      res_kicker: 'Дизайн исследования',
      res_title: 'Исследовательский вопрос и логика выбора кейсов',
      res_subtitle: 'Вместо абстрактных обзоров исследование сопоставляет реальные производственные архитектуры Вьетнама с конкретными отраслевыми условиями и задачами модернизации промышленности Казахстана.',
      rq_label: 'Ключевой вопрос исследования',
      rq_text: '«Как Вьетнам внедрил технологии Индустрии 4.0 на предприятиях VinFast и Vinamilk, и какие из этих практик способны эффективно работать в Казахстане?»',
      corridor_vn: 'VinFast • Vinamilk',
      corridor_filter_title: 'ФИЛЬТР АДАПТАЦИИ',
      corridor_filter_sub: 'Масштаб рынка • CAPEX • ERP',
      corridor_kz: 'Allur • Молочный сектор',

      pillar_1_title: 'Почему Вьетнам',
      pillar_1_desc: 'Одна из самых быстрорастущих индустриальных экономик Азии с последовательной вертикалью государственных цифровых программ — от налоговых преференций и 5G до специальных экономических зон.',
      pillar_2_title: 'Почему именно два кейса',
      pillar_2_desc: 'Автомобилестроение (VinFast) и переработка молока (Vinamilk) зеркально отражают приоритеты несырьевой индустриализации Казахстана: машиностроение (Allur) и агропромышленную продовольственную безопасность.',
      pillar_3_title: 'Многоуровневая база источников',
      pillar_3_desc: 'Сочетание официальных государственных программ (Decision 749, Resolution 57), академических исследований (FTU, 2023) и технических отчётов мировых поставщиков автоматизации (ABB, Siemens, Tetra Pak).',

      hist_kicker: 'Четыре промышленные революции',
      hist_title: 'От пара до киберфизики: история Индустрии 1.0 → 4.0',
      hist_subtitle: 'Каждая революция меняла источник энергии, устройство фабрики и роль человека. Выберите эпоху на шкале, изучите ключевые изобретения и посмотрите, что в это же время происходило во Вьетнаме.',
      era_future_node: 'Вьетнам будущего →',
      era_inventions: 'Ключевые изобретения и переломные вехи',
      era_human: 'Роль человека: ',
      era_vn: 'А что в это время во Вьетнаме?',
      era_prev: 'Предыдущая эпоха',
      era_next: 'Следующая эпоха',
      era_to_50: 'Смотреть Вьетнам 5.0',
      matrix_title: 'Эволюция всех промышленных эпох в одной таблице',
      matrix_note: '1.0–4.0 история · 5.0 прогноз',

      vn50_kicker: 'Наша версия будущего',
      vn50_title: 'Индустрия 5.0 во Вьетнаме: <span class="vn50-accent">человек, природа и машина — одна команда</span>',
      vn50_subtitle: 'Если Индустрия 4.0 ставит в центр эффективность алгоритмов и роботов, то 5.0 возвращает в центр человека и живую экосистему. Еврокомиссия (2021) описала Индустрию 5.0 тремя словами: человекоцентричная, устойчивая, жизнестойкая (в развитие японской идеи «Общество 5.0»). Ниже — наш авторский сценарий того, как будут выглядеть заводы и поля Вьетнама к 2040-м годам.',
      vn50_disclaimer: 'Концепт-сценарий автора (2035–2050) · на базе климатических и технологических целей Вьетнама',
      vn50_img_caption: 'Концепт: биофильный «зелёный» завод электроники на побережье Вьетнама. Нажмите на точки 1–5 на фото, чтобы узнать детали.',
      vn50_quote: 'Индустрия 4.0 спрашивает: <em>«Как сделать быстрее и умнее?»</em><br />Индустрия 5.0 спрашивает: <em>«Зачем — и для кого?»</em>',
      pr_vn_label: 'Во Вьетнаме',
      pr1_title: 'Человекоцентричность',
      pr1_desc: 'Роботы не вытесняют людей, а забирают тяжёлую и опасную рутину. Инженер в лёгких AR-очках с ИИ-ассистентом работает бок о бок с коботом, а рабочее место подстраивается под человека: эргономика, безопасность и обучение прямо в процессе.',
      pr1_vn: 'Молодое население страны (средний возраст ≈ 33 года) — шанс перейти от дешёвой сборки к инженерному творчеству.',
      pr2_title: 'Устойчивость и чистая энергия',
      pr2_desc: 'Заводы работают от солнечных крыш и офшорных ветропарков, возвращают воду в замкнутый цикл и перерабатывают батареи электромобилей. Углеродный след изделия считается так же точно, как его себестоимость.',
      pr2_vn: 'Обязательство Вьетнама выйти на Net Zero к 2050 году (COP26) и углеродный механизм ЕС (CBAM) делают «зелёные» фабрики главным экспортным преимуществом.',
      pr3_title: 'Жизнестойкость (Resilience)',
      pr3_desc: 'Гибкие модульные микрофабрики, распределённые поставки и ИИ-прогнозирование климатических рисков защищают индустрию от тайфунов, пандемий и сбоев глобальной логистики.',
      pr3_vn: 'Статус ключевого хаба «Китай + 1» усиливается госпрограммой подготовки 50 000 собственных инженеров микроэлектроники к 2030 году.',
      mekong_tag: 'Сценарий 5.0 · Агроиндустрия и климат',
      mekong_title: 'Дельта Меконга 5.0: высокий агротех против изменения климата',
      mekong_desc: 'Дельта Меконга — главная «рисовая чаша» Вьетнама — страдает от засоления почв и подъёма уровня моря. В нашем сценарии 5.0 поля покрывает сеть солнечных IoT-станций, рои агродронов питают посевы точечно, а ИИ подсказывает фермеру, когда сеять и открывать шлюзы. Фундамент уже заложен госпрограммой «1 миллион гектаров высококачественного низкоэмиссионного риса».',
      mekong_li1: 'Солнечные IoT-датчики солёности и влажности в каждом оросительном канале',
      mekong_li2: 'Дроны точного земледелия: меньше удобрений, воды и выбросов метана',
      mekong_li3: 'Голосовой ИИ-советник фермера на вьетнамском языке в планшете',
      mekong_li4: 'Прибрежные ветропарки (по примеру Бакльеу) питают переработку и холодовую цепь',
      flag_vf: 'Сборка электромобилей с коботами рядом с людьми без клеток; 100% замкнутый цикл переработки батарей и цифровой углеродный паспорт каждой машины.',
      flag_vm: 'Углеродно-нейтральные фермы и молочные комплексы к Net Zero 2050: биогаз, солнечные крыши, биоразлагаемая упаковка и QR-прослеживаемость «от луга до стакана».',
      road_title: 'Дорожная карта Вьетнама на пути к Индустрии 5.0',
      tag_official: 'Официальная цель',
      tag_forecast: 'Наш прогноз 5.0',
      road_2030: '30% цифровой экономики в ВВП, 50 000 инженеров микроэлектроники и 1 млн га низкоэмиссионного риса.',
      road_2035: 'Коботы и ИИ-ассистенты на большинстве линий электроники; первые технопарки на 100% чистой энергии в Бакнине и Хайфоне.',
      road_2045: 'Статус страны с высоким доходом; цифровая экономика — 50% ВВП; собственные R&D вместо сборки чужих технологий.',
      road_2050: 'Нулевые нетто-выбросы (Net Zero 2050). Человекоцентричная Индустрия 5.0 становится повседневной нормой.',
      vn50_kz_title: 'Что это значит для Казахстана',
      vn50_kz_desc: 'Казахстану не обязательно повторять дорогостоящую тотальную роботизацию эпохи 4.0: модульные пилоты на Allur и молочных заводах РК можно сразу проектировать по принципам 5.0 — гибкие коботы в помощь локальным специалистам, энергоэффективность и учёт углеродного следа.',

      gdp_kicker: 'Национальный макроконтекст',
      gdp_title: 'Государственные цели против реального цифрового ВВП',
      gdp_subtitle: 'Решение № 749 (2020) и Резолюция № 57 (2024) стимулируют развёртывание 5G, налоговые каникулы и приток прямых иностранных инвестиций (FDI), однако малый и средний бизнес по-прежнему отстаёт от национальных чемпионов (VnEconomy, 2026).',
      gdp_chart_title: 'Доля цифровой экономики в ВВП Вьетнама (%)',
      gdp_toggle_2045: '+ Показать горизонт 2045 (Рез. № 57)',
      gdp_toggle_2045_active: '✓ Горизонт 2045 включён (масштаб 50%)',
      gdp_row_1: '2020 Факт',
      gdp_row_2: '2025 Факт',
      gdp_row_3: '2025 Цель',
      gdp_row_4: '2030 Цель',
      gdp_row_5: '2045 Видение',
      gdp_gap_explain: 'Разрыв в 2025 году между планом (20%) и фактом (14%) показывает барьер цифровизации МСБ.',
      gdp_gap_badge: 'РАЗРЫВ 2025: −6.0 п.п.',
      gdp_ins_1_title: 'Феномен «двухскоростной экономики»',
      gdp_ins_1_desc: 'Крупные холдинги (Vingroup, Vinamilk) и заводы глобальных корпораций работают по стандартам Индустрии 4.0, тогда как малые и средние предприятия (около 97% компаний страны) испытывают дефицит капитала и ИТ-интеграторов.',
      gdp_ins_2_title: 'Главный урок для Казахстана',
      gdp_ins_2_desc: 'Государственные программы и налоговые стимулы создают инфраструктуру (5G, технопарки), но реальная окупаемость автоматизации зависит от масштаба сбыта и поэтапной модульной интеграции, а не от лозунгов.',

      cases_kicker: 'Полевые индустриальные кейсы',
      cases_title: 'Флагманы автоматизации: VinFast и Vinamilk',
      cases_subtitle: 'Детальный разбор технологического стека, производственной архитектуры и ключевых операционных результатов каждого флагманского предприятия.',
      tab_vinfast: 'VinFast Hai Phong (Автопром / EV)',
      tab_vinamilk: 'Vinamilk Binh Duong (Молочная индустрия)',

      label_problem: 'Производственная задача',
      label_driver: 'Ключевой драйвер',

      vf_sector: 'КЕЙС 1: АВТОМОБИЛЕСТРОЕНИЕ И ЭЛЕКТРОМОБИЛИ',
      vf_name: 'Умный завод VinFast в Хайфоне',
      vf_problem: 'Необходимость сверхбыстрого запуска серийного выпуска электромобилей (EV) со строгим соблюдением мировых стандартов пассивной и активной безопасности.',
      vf_label_robotics: 'Робототехника',
      vf_robotics: 'Свыше 1 200 промышленных роботов ABB выполняют полностью автоматизированную сварку и сборку кузовов (ABB, 2018).',
      vf_label_digital: 'Цифровая интеграция',
      vf_digital: 'Цифровые двойники (Digital Twins) от Siemens связывают R&D-проектирование, виртуальную пусконаладку и физические конвейерные линии (MES/PLM).',
      vf_driver: 'Масштабный частный капитал конгломерата Vingroup в сочетании с государственными налоговыми льготами экономической зоны Dinh Vu – Cat Hai.',
      vf_out_1: 'Промышленных роботов ABB установлено в кузовном и сварочном цехах.',
      vf_out_2_val: '21 мес.',
      vf_out_2: 'Срок постройки завода с нуля (сентябрь 2017 — июнь 2019) за счёт цифровой симуляции Siemens.',
      vf_out_3_val: '335 га',
      vf_out_3: 'Площадь интегрированного смарт-комплекса полного цикла со сквозным управлением Siemens PLM/MES.',

      vm_sector: 'КЕЙС 2: ПИЩЕВАЯ И МОЛОЧНАЯ ПРОМЫШЛЕННОСТЬ',
      vm_name: 'Мега-завод Vinamilk в провинции Биньзыонг',
      vm_problem: 'Стремительный рост внутреннего спроса на молочную продукцию в условиях тропического климата и жёстких санитарно-гигиенических норм.',
      vm_label_lines: 'Замкнутые линии (Closed-Loop)',
      vm_lines: 'Сквозная автоматизация Tetra Pak контролирует поток молока в герметичном контуре от приёмки сырья до асептической упаковки без контакта с человеком.',
      vm_label_warehouse: 'Умный склад и логистика',
      vm_warehouse: 'Интеграция ERP, складской системы WAMAS (SSI Schäfer), высотных автоматизированных стеллажей AS-RS и беспилотных тележек LGV (FTU, 2023).',
      vm_driver: 'Огромная ёмкость внутреннего рынка Вьетнама (~100 млн потребителей) и долгосрочные технологические партнёрства с мировыми поставщиками.',
      vm_out_1_val: '5 млн / день',
      vm_out_1: 'Упаковок молока ежедневно при 95% автоматизированного контроля процессов (Tetra Pak, n.d.).',
      vm_out_2_val: '400–800М л',
      vm_out_2: 'Годовая мощность в литрах и 100% прослеживаемость каждой партии от фермы до паллеты (Vinamilk, 2022).',
      vm_out_3_val: '95% Авто',
      vm_out_3: 'Управление потоками через централизованную SCADA/ERP и беспилотный флот LGV.',

      kz_kicker: 'Бенчмаркинг для Казахстана',
      kz_title: 'Применимость практик Вьетнама на предприятиях РК',
      kz_subtitle: 'Прямое копирование мега-фабрик приведёт к избыточным капитальным затратам из-за меньшей ёмкости внутреннего рынка Казахстана. Ниже — пофакторная матрица адаптации для двух сопоставимых секторов РК.',
      kz_tab1_kicker: 'ТРЕК А • АВТОМОБИЛЕСТРОЕНИЕ',
      kz_tab1_title: 'VinFast Robotics → Allur',
      kz_tab1_sub: 'Крупнейший автозавод РК: CKD-сварка, окраска и сборка Kia, Chevrolet, Jetour',
      kz_tab2_kicker: 'ТРЕК Б • МОЛОЧНАЯ ПРОМЫШЛЕННОСТЬ',
      kz_tab2_title: 'Vinamilk Automation → Молочный сектор РК (FoodMaster и др.)',
      kz_tab2_sub: 'Крупная переработка молока, контроль холодовой цепи и снижение потерь сырья',

      kz_allur_tag: 'Локальный аналог в Казахстане',
      kz_allur_name: 'Allur',
      kz_match_role_label: 'Соответствие флагману Вьетнама',
      kz_process_label: 'Схожесть техпроцесса',
      kz_base_label: 'Текущая цифровая база',
      kz_need_label: 'Схожесть вызовов',
      kz_allur_match: 'Крупнейшее автомобилестроительное предприятие Казахстана, флагман отрасли.',
      kz_allur_process: 'Мелкоузловая сборка полного цикла (CKD): сварка кузова, окраска и финальный монтаж.',
      kz_allur_base: 'Уже эксплуатируется связка 1C / Siemens ERP более чем на 100 автоматизированных рабочих местах.',
      verdict_label: 'Итоговый вердикт применимости',
      kz_allur_verdict: 'Применимо с адаптацией: модульные роботизированные сварочные ячейки вместо тотальной автоматизации всего завода.',

      mat_op_need: '1. Операционная потребность',
      mat_tech_ready: '2. Техническая готовность',
      mat_org_ready: '3. Организационная готовность',
      mat_local_adapt: '4. Локальная адаптация к рынку РК',
      score_high: 'ВЫСОКАЯ',
      score_medium: 'СРЕДНЯЯ',
      score_capex: 'ИНВЕСТИЦИИ + КАДРЫ',
      score_modular: 'МОДУЛЬНЫЙ МАСШТАБ',
      score_partial: 'ЧАСТИЧНАЯ',
      score_cost_barrier: 'БАРЬЕР CAPEX',
      score_phased: 'ПОЭТАПНЫЙ ROI',

      allur_mat_1: 'Расширение линейки CKD-моделей (Kia, Chevrolet, Jetour) требует высокой скорости и стабильной геометрии сварного шва.',
      allur_mat_2: 'Контур Siemens / 1C ERP уже внедрён, но для полноценного цифрового двойника необходимы промышленные датчики и интеграция MES-уровня.',
      allur_mat_3: 'Требуются целевые капитальные вложения и подготовка локальных инженеров-наладчиков для обслуживания робототехники на месте.',
      allur_mat_4: 'Меньший объём внутреннего рынка по сравнению с глобальной программой VinFast делает точечные роботизированные ячейки экономически выгоднее парка из 1 200 роботов.',

      kz_dairy_tag: 'Отраслевой сегмент в Казахстане',
      kz_dairy_name: 'Крупный молочный сегмент РК (напр., FoodMaster)',
      kz_dairy_match: 'Крупнотоннажная переработка молока, фасовка и дистрибуция в непрерывной холодовой цепи.',
      kz_dairy_process: 'Жёсткие требования к санитарной гигиене, прослеживаемости партий и снижению потерь от порчи продукции.',
      kz_dairy_base: 'Современные автоматизированные линии розлива и асептической упаковки в связке с региональными складами холодовой цепи.',
      kz_dairy_verdict: 'Применимо с адаптацией: приоритет IIoT-датчикам качества и цифровой WMS перед строительством дорогих роботизированных складов AS-RS.',

      dairy_mat_1: 'Острая потребность в автоматическом контроле микробиологической гигиены и непрерывном мониторинге температуры холодовой цепи на больших расстояниях РК.',
      dairy_mat_2: 'Современные упаковочные линии (включая Tetra Pak) на крупных заводах РК уже работают, но высотные склады-автоматы AS-RS остаются редкостью.',
      dairy_mat_3: 'Высокая стартовая стоимость бесшовной интеграции ERP и промышленной WMS сдерживает одномоментную модернизацию складов.',
      dairy_mat_4: 'Меньшая плотность населения (~20 млн в РК против ~100 млн во Вьетнаме) удлиняет окупаемость мега-завода — выгоднее начинать с IIoT и цифровой WMS.',

      sim_kicker: 'Выводы, KPI и интерактивная модель',
      sim_title: 'Симулятор реалистичного пилота Индустрии 4.0 в Казахстане',
      sim_subtitle: 'Протестируйте два сценария: рекомендованный в исследовании модульный пилот и попытку прямого копирования вьетнамского мега-масштаба. Оцените архитектуру, риски CAPEX и целевые KPI.',
      sim_lbl_sector: '1. Выберите отрасль Казахстана',
      sim_btn_allur: 'Allur (Автопром)',
      sim_btn_dairy: 'Молочный завод РК',
      sim_lbl_strategy: '2. Стратегия внедрения технологий',
      sim_btn_pilot: 'Модульный пилот (Шаг 1)',
      sim_btn_mega: 'Полный масштаб VN',
      sim_lbl_volume: '3. Годовой объём выпуска завода',

      src_kicker: 'Источниковая база',
      src_title: 'Ключевые нормативные акты, исследования и отчёты',
      src_cat_policy: 'Государственная политика Вьетнама',
      src_cat_macro: 'Макроэкономическая аналитика',
      src_cat_vendor: 'Индустриальный отчёт',
      src_cat_academic: 'Университетские и корпоративные данные',
      src_cat_history: 'История промышленных революций',
      src_cat_future: 'Концепция Индустрии 5.0',
      src_cat_vn_future: 'Будущие ориентиры Вьетнама',
      src_2_desc: 'Национальная программа цифровой трансформации (5G, налоговые льготы) и резолюция о прорыве в науке, R&D и ИИ.',
      src_3_desc: 'Оценка фактической доли цифровой экономики (12.7% в 2020 г. → 14.0% в 2025 г. при цели 20%) и анализ отставания сектора МСБ.',
      src_4_desc: 'Документация поставки 1 200+ сварочных роботов ABB и развёртывания цифрового двойника сборочного комплекса VinFast Hai Phong за 21 месяц.',
      src_5_desc: 'Исследование архитектуры умного склада Vinamilk (ERP, WAMAS, высотные стеллажи AS-RS, LGV) и годовой мощности 400–800 млн литров.',
      src_6_desc: 'Технические параметры замкнутых линий (5 млн упаковок/сутки, 95% автоматизации) и сопоставление с базой 1C/Siemens ERP на заводе Allur.',
      src_7_desc: '«Четвёртая промышленная революция» (ВЭФ) и рекомендации рабочей группы Industrie 4.0 — классическая периодизация эпох 1.0–4.0.',
      src_8_desc: 'Доклад Еврокомиссии «Towards a sustainable, human-centric and resilient industry» и японская концепция «Society 5.0».',
      src_9_desc: 'Официальные цели Вьетнама, на которых построен наш сценарий «Вьетнам 5.0»: Net Zero 2050, 50 000 инженеров чипов и низкоэмиссионный рис.',

      footer_title: 'Industry 4.0 in Vietnam • Cases: VinFast & Vinamilk • Applicability to Kazakhstan',
      footer_author: 'Автор исследования: Максимов Шакарим (Maximov Shakarim) • Группа ST-2402',
      footer_thanks: 'Thank you for your attention to this matter! • Спасибо за внимание!',
      footer_top: 'Наверх ↑',

      modal_kicker: 'Краткий гид докладчика • ST-2402',
      modal_title: 'Ключевые тезисы для ответов на вопросы комиссии'
    },

    en: {
      nav_research: 'Research Design',
      nav_history: 'History 1.0–4.0',
      nav_vn50: 'Vietnam 5.0',
      nav_gdp: 'Digital GDP',
      nav_cases: 'Cases',
      nav_kz: 'Kazakhstan',
      nav_sim: 'Simulator',
      nav_defense: 'Defense Brief',

      hero_badge_1: 'Comparative Industrial Study',
      hero_badge_2: 'Vietnam → Kazakhstan',
      hero_title: 'Industry 4.0 in Vietnam: <span class="highlight">From Assembly Hub to Smart Factories</span>',
      hero_lead: 'Tracing all industrial revolutions from 1.0 steam mechanization to our custom Vietnam 5.0 vision, alongside empirical case studies of VinFast and Vinamilk and an adaptation roadmap for Kazakhstan.',
      hero_cta_history: 'Explore Eras 1.0 → 5.0 ↓',
      hero_cta_sim: 'Launch KZ Pilot Simulator',
      author_name: 'Maximov Shakarim',
      author_group: 'Group ST-2402 • Industrial Digitalization & Technology Transfer',
      hero_img_caption: 'National transition from low-cost labor assembly to cyber-physical manufacturing',

      kpi_1: 'ABB industrial robots deployed in VinFast Hai Phong body and welding shops',
      kpi_2_unit: 'Mos',
      kpi_2: 'Record greenfield car plant build enabled by Siemens digital twin simulation',
      kpi_3_unit: 'M / Day',
      kpi_3: 'Milk cartons produced daily under 95% automated process control at Vinamilk',
      kpi_4: 'Target share of the digital economy in Vietnam’s GDP by 2030 (Decision 749 & Resolution 57)',

      res_kicker: 'Research Design',
      res_title: 'Research Question & Case Selection Logic',
      res_subtitle: 'Rather than abstract surveys, this study benchmarks Vietnam’s real smart-factory architectures against concrete industrial modernization priorities in Kazakhstan.',
      rq_label: 'Core Research Question',
      rq_text: '“How did Vietnam adopt Industry 4.0 in VinFast and Vinamilk, and which practices can work in Kazakhstan?”',
      corridor_vn: 'VinFast • Vinamilk',
      corridor_filter_title: 'ADAPTATION FILTER',
      corridor_filter_sub: 'Market Scale • CAPEX • ERP',
      corridor_kz: 'Allur • Dairy Segment',

      pillar_1_title: 'Why Vietnam',
      pillar_1_desc: 'A fast-growing Asian industrial economy guided by explicit national digital transformation policies, 5G rollout, tax incentives, and FDI industrial zones.',
      pillar_2_title: 'Why Two Cases',
      pillar_2_desc: 'Automotive manufacturing (VinFast) and high-volume dairy processing (Vinamilk) directly mirror priority non-extractive sectors in Kazakhstan (Allur and domestic food security).',
      pillar_3_title: 'Multi-Source Research Foundation',
      pillar_3_desc: 'Combines official national digital decrees (Decision 749, Resolution 57), university research (FTU, 2023), and technical engineering deployments (ABB, Siemens, Tetra Pak).',

      hist_kicker: 'Four Industrial Revolutions',
      hist_title: 'From Steam to Cyber-Physics: Industry 1.0 → 4.0',
      hist_subtitle: 'Every industrial revolution reshaped energy, production, and the human worker. Select an era on the timeline to inspect key inventions alongside what was happening in Vietnam.',
      era_future_node: 'Future Vision →',
      era_inventions: 'Key Inventions & Turning Points',
      era_human: 'Human Role: ',
      era_vn: 'Meanwhile in Vietnam',
      era_prev: 'Previous Era',
      era_next: 'Next Era',
      era_to_50: 'Explore Vietnam 5.0',
      matrix_title: 'Evolution Across All Industrial Eras in One Table',
      matrix_note: '1.0–4.0 history · 5.0 forecast',

      vn50_kicker: 'Our Vision of the Future',
      vn50_title: 'Industry 5.0 in Vietnam: <span class="vn50-accent">Humans, Nature & Machines as One Team</span>',
      vn50_subtitle: 'While Industry 4.0 centers on machine efficiency, Industry 5.0 puts human ingenuity and planetary health back at the core. Defined by the European Commission (2021) as human-centric, sustainable, and resilient — echoing Japan’s Society 5.0 — here is our scenario of how Vietnam’s industry could look by the 2040s.',
      vn50_disclaimer: 'Author’s Concept Scenario (2035–2050) · anchored in Vietnam’s climate & tech targets',
      vn50_img_caption: 'Concept: Biophilic green electronics factory in coastal Vietnam. Click hotspots 1–5 on the photo to explore.',
      vn50_quote: 'Industry 4.0 asks: <em>“How do we make it faster and smarter?”</em><br />Industry 5.0 asks: <em>“Why — and for whom?”</em>',
      pr_vn_label: 'In Vietnam',
      pr1_title: 'Human-Centricity',
      pr1_desc: 'Robots do not displace people — they absorb hazardous and repetitive tasks. A technician with light AR glasses and an AI copilot works side by side with a cobot in an ergonomic, learning-oriented space.',
      pr1_vn: 'A young population (median age ≈ 33) creates a historic window to move from cheap labor to skilled engineering.',
      pr2_title: 'Sustainability & Net Zero',
      pr2_desc: 'Plants run on rooftop solar and offshore wind, recycle water in closed loops, and remanufacture EV batteries. Product carbon footprints are tracked as rigorously as unit cost.',
      pr2_vn: 'Vietnam’s COP26 Net Zero 2050 commitment and the EU’s CBAM carbon mechanism make green factories vital for exports.',
      pr3_title: 'Systemic Resilience',
      pr3_desc: 'Distributed supply chains, modular micro-factories, and AI risk forecasting — from pandemics to typhoons — ensure production keeps running when single links fail.',
      pr3_vn: 'Vietnam strengthens its “China + 1” position with a national program to train 50,000 semiconductor engineers by 2030.',
      mekong_tag: '5.0 Scenario · Smart Agriculture',
      mekong_title: 'Mekong Delta 5.0: AgTech Against Climate Change',
      mekong_desc: 'The Mekong Delta — Vietnam’s rice bowl — faces saltwater intrusion and rising seas. In our 5.0 vision, solar IoT sensors monitor every paddy, drone fleets apply nutrients with pinpoint accuracy, and an AI advisor guides farmers on sowing and sluice gates — building on Vietnam’s real 1-million-hectare low-emission rice program.',
      mekong_li1: 'Solar IoT salinity and moisture poles across every paddy canal',
      mekong_li2: 'Precision agriculture drones cutting water, fertilizer, and methane emissions',
      mekong_li3: 'Vietnamese-language AI agronomy advisor on the farmer’s tablet',
      mekong_li4: 'Coastal wind farms (like Bạc Liêu) powering local crop processing',
      flag_vf: 'Cage-free human–cobot EV assembly, closed-loop battery recycling, and a digital carbon passport for every vehicle.',
      flag_vm: 'Green farms and dairies on the road to Net Zero 2050: biogas from waste, solar roofs, circular cartons, and QR traceability from cow to glass.',
      road_title: 'Roadmap: From Today’s Targets to the 5.0 Scenario',
      tag_official: 'Official Target',
      tag_forecast: 'Our 5.0 Forecast',
      road_2030: '30% Digital GDP, 50,000 microelectronics engineers, and 1M hectares of low-emission rice.',
      road_2035: 'Cobots on most electronics lines; first 100%-renewable industrial zones in Bắc Ninh and Hải Phòng.',
      road_2045: 'High-income economy; digital economy reaches 50% of GDP; domestic R&D replaces pure assembly.',
      road_2050: 'Net Zero emissions achieved. Human-centric Industry 5.0 becomes the everyday manufacturing standard.',
      vn50_kz_title: 'What This Means for Kazakhstan',
      vn50_kz_desc: 'Kazakhstan does not need to repeat rigid, capital-heavy 4.0 mega-automation to the end: modular pilots at Allur and local dairies can adopt 5.0 principles right away — cobots alongside people, workforce upskilling, and carbon accounting for EU exports.',

      gdp_kicker: 'National Context',
      gdp_title: 'Vietnam Policy vs. Real Digital GDP',
      gdp_subtitle: 'Decision 749 (2020) and Resolution 57 (2024) drive 5G infrastructure, tax breaks, and high-tech FDI, yet domestic SMEs still lag behind flagship conglomerates (VnEconomy, 2026).',
      gdp_chart_title: 'Digital Economy Share of Vietnam’s GDP (%)',
      gdp_toggle_2045: '+ Show 2045 Vision (Res. 57)',
      gdp_toggle_2045_active: '✓ 2045 Vision Shown (50% Scale)',
      gdp_row_1: '2020 Actual',
      gdp_row_2: '2025 Actual',
      gdp_row_3: '2025 Target',
      gdp_row_4: '2030 Target',
      gdp_row_5: '2045 Vision',
      gdp_gap_explain: 'The 6.0 percentage-point shortfall in 2025 reflects capital and integration barriers among SMEs.',
      gdp_gap_badge: '2025 GAP: −6.0 pp',
      gdp_ins_1_title: 'The Dual-Speed Economy Phenomenon',
      gdp_ins_1_desc: 'National champions (Vingroup, Vinamilk) and multinational FDI plants operate at full Industry 4.0 maturity, while roughly 97% of domestic SMEs struggle with upfront CapEx and legacy tooling.',
      gdp_ins_2_title: 'Key Takeaway for Kazakhstan',
      gdp_ins_2_desc: 'Top-down decrees build vital digital infrastructure, but factory-floor payback depends on domestic volume and modular, step-by-step integration.',

      cases_kicker: 'Flagship Case Studies',
      cases_title: 'Smart Manufacturing Deep Dive: VinFast & Vinamilk',
      cases_subtitle: 'Examining production architecture, automation technology stacks, and documented operational outcomes across both Vietnamese flagship facilities.',
      tab_vinfast: 'VinFast Hai Phong (Automotive / EV)',
      tab_vinamilk: 'Vinamilk Binh Duong (Food & Dairy)',

      label_problem: 'Operational Problem',
      label_driver: 'Key Driver',

      vf_sector: 'CASE STUDY 1: AUTOMOTIVE & EV MANUFACTURING',
      vf_name: 'VinFast Hai Phong Smart Factory',
      vf_problem: 'Needed ultra-fast EV production scale-up while meeting strict global crash-safety and build-quality standards.',
      vf_label_robotics: 'Robotics',
      vf_robotics: 'Over 1,200 ABB industrial robots handle automated body welding and precision assembly (ABB, 2018).',
      vf_label_digital: 'Digital Integration',
      vf_digital: 'Siemens digital twins connect product design and virtual commissioning directly to physical assembly lines (PLM/MES).',
      vf_driver: 'High private capital from Vingroup paired with government tax incentives in the Dinh Vu – Cat Hai Economic Zone.',
      vf_out_1: 'ABB industrial robots installed across body and welding shops.',
      vf_out_2_val: '21 Mos',
      vf_out_2: 'Fast greenfield plant build (Sept 2017 – June 2019) enabled by Siemens digital simulation.',
      vf_out_3_val: '335 ha',
      vf_out_3: 'Integrated full-cycle smart automotive complex orchestrated via Siemens PLM/MES.',

      vm_sector: 'CASE STUDY 2: FOOD & DAIRY PROCESSING',
      vm_name: 'Vinamilk Binh Duong Mega Dairy',
      vm_problem: 'Rising national milk demand coupled with strict food hygiene and cold-chain preservation requirements.',
      vm_label_lines: 'Closed-Loop Lines',
      vm_lines: 'End-to-end Tetra Pak automation controls liquid milk flow in sealed pipes from raw inlet to aseptic carton packaging.',
      vm_label_warehouse: 'Smart Warehouse',
      vm_warehouse: 'Integrated ERP, WAMAS warehouse software, high-bay AS-RS racks, and driverless LGV robots (FTU, 2023).',
      vm_driver: 'Strong domestic market scale (~100M population) and long-term global technology supplier partnerships.',
      vm_out_1_val: '5M / Day',
      vm_out_1: 'Milk cartons produced daily with 95% automated process control (Tetra Pak, n.d.).',
      vm_out_2_val: '400–800M L',
      vm_out_2: 'Annual capacity in liters with full farm-to-carton batch traceability (Vinamilk, 2022).',
      vm_out_3_val: '95% Auto',
      vm_out_3: 'Centralized SCADA/ERP orchestration paired with autonomous laser-guided vehicles.',

      kz_kicker: 'Kazakhstan Benchmarking',
      kz_title: 'Applicability Analysis for Comparable Local Cases',
      kz_subtitle: 'Replicating Vietnamese mega-plants 1:1 would create severe CapEx overcapacity in Kazakhstan’s smaller market. Below is the four-factor adaptation assessment for Allur and Kazakhstan’s large dairy sector.',
      kz_tab1_kicker: 'TRACK A • AUTOMOTIVE SECTOR',
      kz_tab1_title: 'VinFast Robotics → Allur',
      kz_tab1_sub: 'Largest car plant in Kazakhstan: full-cycle CKD welding, painting & assembly',
      kz_tab2_kicker: 'TRACK B • FOOD & DAIRY SECTOR',
      kz_tab2_title: 'Vinamilk Automation → Kazakhstan Large Dairy (e.g., FoodMaster)',
      kz_tab2_sub: 'High-volume milk processing, cold-chain tracking, and spoilage waste reduction',

      kz_allur_tag: 'Comparable Kazakhstan Plant',
      kz_allur_name: 'Allur',
      kz_match_role_label: 'Match for Vietnam Flagship',
      kz_process_label: 'Similar Process',
      kz_base_label: 'Current Digital Base',
      kz_need_label: 'Similar Operational Need',
      kz_allur_match: 'Largest automotive manufacturing facility in Kazakhstan.',
      kz_allur_process: 'Full-cycle CKD welding, body painting, and multi-brand assembly.',
      kz_allur_base: 'Already operates 1C / Siemens ERP across 100+ computerized workplaces.',
      verdict_label: 'Applicability Verdict',
      kz_allur_verdict: 'Adoptable with Adaptations: deploy modular robotic welding cells instead of full-plant automation.',

      mat_op_need: '1. Operational Need',
      mat_tech_ready: '2. Technical Readiness',
      mat_org_ready: '3. Organizational Readiness',
      mat_local_adapt: '4. Local Adaptation to KZ Scale',
      score_high: 'HIGH',
      score_medium: 'MEDIUM',
      score_capex: 'CAPEX + TRAINING',
      score_modular: 'MODULAR FIT',
      score_partial: 'PARTIAL',
      score_cost_barrier: 'HIGH UPFRONT COST',
      score_phased: 'PHASED PAYBACK',

      allur_mat_1: 'Expanding CKD model lineup (Kia, Chevrolet, Jetour) requires faster cycle times and consistent weld quality.',
      allur_mat_2: 'Siemens / 1C ERP backbone exists, but a full digital twin requires shop-floor IIoT sensors and MES integration.',
      allur_mat_3: 'Requires targeted capital investment and local robotics maintenance training for plant technicians.',
      allur_mat_4: 'Smaller domestic sales volume than VinFast means partial modular robotic cells fit far better than 1,200 robots.',

      kz_dairy_tag: 'Comparable Kazakhstan Segment',
      kz_dairy_name: 'Large Dairy Segment (e.g., FoodMaster)',
      kz_dairy_match: 'High-volume milk processing, aseptic/chilled packaging, and cold-chain distribution.',
      kz_dairy_process: 'Strict hygiene compliance, batch traceability, and lower spoilage waste across long transport routes.',
      kz_dairy_base: 'Modern automated processing and aseptic packaging lines paired with regional cold-chain storage hubs.',
      kz_dairy_verdict: 'Adoptable with Adaptations: prioritize IIoT quality sensors and digital WMS before full AS-RS robotic warehouses.',

      dairy_mat_1: 'High operational need for automated hygiene monitoring and end-to-end cold-chain temperature tracking.',
      dairy_mat_2: 'Modern packaging lines already exist in major KZ dairies, whereas high-bay AS-RS robotic warehouses are rare.',
      dairy_mat_3: 'High upfront integration cost for full ERP-WMS-AS/RS automation slows immediate turnkey adoption.',
      dairy_mat_4: 'Smaller domestic market (~20M vs ~100M in Vietnam) limits mega-factory payback speed; phased IIoT + WMS wins.',

      sim_kicker: 'Conclusions, Next Steps & KPIs',
      sim_title: 'Kazakhstan Industry 4.0 Pilot Configurator',
      sim_subtitle: 'Compare the research-recommended Step 1 Modular Pilot against a full-scale Vietnamese mega-plant replication across output tiers, CapEx exposure, and required KPIs.',
      sim_lbl_sector: '1. Select Kazakhstan Target Sector',
      sim_btn_allur: 'Allur (Automotive)',
      sim_btn_dairy: 'KZ Dairy Segment',
      sim_lbl_strategy: '2. Automation Deployment Strategy',
      sim_btn_pilot: 'Modular Pilot (Step 1)',
      sim_btn_mega: 'Full VN Mega-Scale',
      sim_lbl_volume: '3. Annual Plant Output Scale',

      src_kicker: 'References & Primary Sources',
      src_title: 'Official Decrees, Academic Papers & Vendor Reports',
      src_cat_policy: 'Vietnam National Policy',
      src_cat_macro: 'Macroeconomic Data',
      src_cat_vendor: 'Vendor Case Deployment',
      src_cat_academic: 'University & Corporate Studies',
      src_cat_history: 'History of Industrial Revolutions',
      src_cat_future: 'Industry 5.0 Concept',
      src_cat_vn_future: 'Vietnam’s Future Commitments',
      src_2_desc: 'National Digital Transformation Program (5G, tax breaks, FDI) and the 2024 sovereign science & innovation resolution.',
      src_3_desc: 'Empirical digital GDP tracking (12.7% in 2020 → 14.0% in 2025 vs. 20% target) highlighting persistent SME adoption gaps.',
      src_4_desc: 'Deployment records for 1,200+ ABB welding robots and Siemens digital twin simulation enabling a 21-month plant build.',
      src_5_desc: 'Analysis of Vinamilk Binh Duong’s ERP, WAMAS software, AS-RS high-bay warehouse, LGVs, and 400–800M L/year output.',
      src_6_desc: 'Closed-loop dairy automation specs (5M cartons/day, 95% automated control) benchmarked against Allur’s 1C/Siemens ERP base.',
      src_7_desc: 'WEF “The Fourth Industrial Revolution” and acatech Industrie 4.0 recommendations establishing the 1.0–4.0 framework.',
      src_8_desc: 'European Commission “Industry 5.0: Towards a sustainable, human-centric and resilient industry” and Japan’s “Society 5.0”.',
      src_9_desc: 'Official anchors behind our Vietnam 5.0 scenario: COP26 Net Zero 2050, 50,000 semiconductor engineers, and 1M ha low-emission rice.',

      footer_title: 'Industry 4.0 in Vietnam • Cases: VinFast & Vinamilk • Applicability to Kazakhstan',
      footer_author: 'Research by Maximov Shakarim • Group ST-2402',
      footer_thanks: 'Thank you for your attention to this matter!',
      footer_top: 'Back to Top ↑',

      modal_kicker: 'Presenter Quick-Reference • ST-2402',
      modal_title: 'Key Defense Answers & Executive Takeaways'
    }
  };

  /* ------------------------------------------------------------------------
     2. FOUR INDUSTRIAL REVOLUTIONS (1.0 -> 4.0) + VIETNAM CONTEXT
     ------------------------------------------------------------------------ */
  const eras = [
    {
      num: '1.0',
      img: 'assets/era-1.jpg',
      ru: {
        years: '1760–1840',
        label: 'Механизация',
        energy: 'Пар · вода · уголь',
        title: 'Индустрия 1.0 — эпоха пара и механизации',
        desc: 'В Великобритании машины впервые заменяют ручной труд ремесленника. Прядильные станки, водяные колёса и усовершенствованная Джеймсом Уаттом паровая машина собирают работников под одной крышей — так рождается фабрика. Города растут вокруг угольных шахт и мельниц, а паровозы впервые связывают их железными дорогами.',
        inventions: [
          ['1712', 'Паровой насос Ньюкомена для шахт'],
          ['1764', 'Прялка «Дженни» Харгривса'],
          ['1769', 'Паровая машина Уатта с отдельным конденсатором'],
          ['1771', 'Фабрика Кромфорд — первая гидравлическая прядильня'],
          ['1785', 'Механический ткацкий станок Картрайта'],
          ['1830', 'Железная дорога Ливерпуль — Манчестер']
        ],
        m1Val: '1769', m1Lbl: 'Патент Уатта — символ эпохи',
        m2Val: 'Фабрика', m2Lbl: 'Новая форма организации труда',
        human: 'Из ремесленника — в фабричного рабочего: 12–14-часовой день, детский труд и рождение рабочего движения.',
        vietnam: 'В 1802 году основана династия Нгуен. Страна остаётся аграрной: рисоводство и ремесленные деревни — керамика Батчанг, шёлк Ванфук. Паровые машины до Вьетнама ещё не дошли.'
      },
      en: {
        years: '1760–1840',
        label: 'Mechanisation',
        energy: 'Steam · water · coal',
        title: 'Industry 1.0 — The Age of Steam & Mechanisation',
        desc: 'In Britain, machines replace the hand of the craftsman for the first time. Spinning frames, water wheels and James Watt’s improved steam engine gather workers under one roof — the factory is born. Cities grow around coal mines and mills, and steam locomotives begin to link them by rail.',
        inventions: [
          ['1712', 'Newcomen’s atmospheric engine pumps mines'],
          ['1764', 'Hargreaves’ Spinning Jenny'],
          ['1769', 'Watt’s steam engine with separate condenser'],
          ['1771', 'Cromford Mill — first water-powered spinning mill'],
          ['1785', 'Cartwright’s power loom'],
          ['1830', 'Liverpool & Manchester Railway opens']
        ],
        m1Val: '1769', m1Lbl: 'Watt’s patent — icon of the era',
        m2Val: 'Factory', m2Lbl: 'A new way to organise labour',
        human: 'From craftsman to factory hand: 12–14-hour days, child labour and the birth of the labour movement.',
        vietnam: 'The Nguyễn dynasty is founded in 1802. Vietnam remains agrarian — rice farming and craft villages such as Bát Tràng ceramics and Vạn Phúc silk. Steam power has not yet arrived.'
      }
    },
    {
      num: '2.0',
      img: 'assets/era-2.jpg',
      ru: {
        years: '1870–1914',
        label: 'Электрификация и конвейер',
        energy: 'Электричество · нефть · сталь',
        title: 'Индустрия 2.0 — электричество и массовое производство',
        desc: 'Электричество, дешёвая сталь и двигатель внутреннего сгорания превращают фабрику в конвейер. Электростанции дают цехам свет и энергию, научная организация труда Тейлора дробит работу на простые операции, а движущийся конвейер Форда делает автомобиль доступным миллионам.',
        inventions: [
          ['1856', 'Бессемеровский процесс — дешёвая сталь'],
          ['1876', 'Телефон Белла'],
          ['1882', 'Электростанция Эдисона на Пёрл-стрит'],
          ['1886', 'Автомобиль Бенца'],
          ['1911', '«Принципы научного управления» Тейлора'],
          ['1913', 'Движущийся сборочный конвейер Форда']
        ],
        m1Val: '12,5 ч → 1,5 ч', m1Lbl: 'Время сборки Model T после внедрения конвейера',
        m2Val: '$5 / день', m2Lbl: 'Зарплата рабочего Форда в 1914 году',
        human: 'Рабочий становится звеном конвейера: узкая специализация и повторяющиеся операции, но и рост зарплат и появление среднего класса.',
        vietnam: 'Колониальный Французский Индокитай. В 1885 году открыта первая железная дорога Сайгон — Митхо, в 1902-м — мост Лонгбьен в Ханое, идёт добыча угля в Хонгае. Но промышленность работает на метрополию, а не на развитие страны.'
      },
      en: {
        years: '1870–1914',
        label: 'Electrification & the Line',
        energy: 'Electricity · oil · steel',
        title: 'Industry 2.0 — Electricity & Mass Production',
        desc: 'Electricity, cheap steel and the internal combustion engine turn the factory into an assembly line. Power stations light and drive the workshops, Taylor’s scientific management breaks work into simple steps, and Ford’s moving assembly line puts the automobile within reach of millions.',
        inventions: [
          ['1856', 'Bessemer process — cheap mass steel'],
          ['1876', 'Bell’s telephone'],
          ['1882', 'Edison’s Pearl Street power station'],
          ['1886', 'Benz Patent-Motorwagen'],
          ['1911', 'Taylor’s “Principles of Scientific Management”'],
          ['1913', 'Ford’s moving assembly line']
        ],
        m1Val: '12.5 h → 1.5 h', m1Lbl: 'Model T assembly time after the moving line',
        m2Val: '$5 / day', m2Lbl: 'Ford’s famous 1914 wage',
        human: 'The worker becomes a link in the line: narrow, repetitive tasks — but also rising wages and a new middle class.',
        vietnam: 'Colonial French Indochina. The first railway, Saigon – Mỹ Tho, opens in 1885 and Hanoi’s Long Biên Bridge in 1902; coal is mined at Hòn Gai. Yet industry serves the metropole rather than Vietnam’s own development.'
      }
    },
    {
      num: '3.0',
      img: 'assets/era-3.jpg',
      ru: {
        years: '1969–2000-е',
        label: 'Автоматизация и электроника',
        energy: 'Электроника · атом · ИТ',
        title: 'Индустрия 3.0 — компьютеры, роботы и автоматизация',
        desc: 'Электроника берёт на себя управление машинами. Программируемый логический контроллер (ПЛК) заменяет шкафы реле, промышленные роботы сваривают кузова, станки с ЧПУ работают по программе. Toyota доводит до совершенства бережливое производство, а интернет связывает заводы в глобальные цепочки поставок.',
        inventions: [
          ['1961', 'Unimate — первый промышленный робот на заводе GM'],
          ['1969', 'Modicon 084 — первый ПЛК'],
          ['1971', 'Микропроцессор Intel 4004'],
          ['1970-е', 'Производственная система Toyota (lean)'],
          ['1981', 'Персональный компьютер IBM PC'],
          ['1991', 'Всемирная паутина (WWW) открывается миру']
        ],
        m1Val: '1969', m1Lbl: 'Первый ПЛК — «мозг» автоматической линии',
        m2Val: 'Глобализация', m2Lbl: 'Производство расходится по мировым цепочкам',
        human: 'Рабочий становится оператором и наладчиком: следит за машинами, программирует их и постоянно повышает квалификацию.',
        vietnam: 'После объединения страны и открытия экономики внешнему миру Вьетнам снимает торговые барьеры, вступает в ВТО (2007) и привлекает глобальных гигантов электроники — Samsung в Бакнине (2009), Intel в Хошимине (2010), превращаясь в крупный центр сборки ИТ-оборудования.'
      },
      en: {
        years: '1969–2000s',
        label: 'Automation & Electronics',
        energy: 'Electronics · nuclear · IT',
        title: 'Industry 3.0 — Computers, Robots & Automation',
        desc: 'Electronics take control of machines. The programmable logic controller (PLC) replaces cabinets of relays, industrial robots weld car bodies and CNC machine tools follow programs. Toyota perfects lean production, and the internet ties factories into global supply chains.',
        inventions: [
          ['1961', 'Unimate — first industrial robot at GM'],
          ['1969', 'Modicon 084 — the first PLC'],
          ['1971', 'Intel 4004 microprocessor'],
          ['1970s', 'Toyota Production System (lean)'],
          ['1981', 'IBM Personal Computer'],
          ['1991', 'World Wide Web goes public']
        ],
        m1Val: '1969', m1Lbl: 'First PLC — the brain of the automated line',
        m2Val: 'Globalisation', m2Lbl: 'Production spreads along world supply chains',
        human: 'The worker becomes an operator and technician: supervising, programming and constantly re-skilling.',
        vietnam: 'Reunified Vietnam opens its economy to global trade, joins the WTO (2007), and attracts major electronics investments — Samsung in Bắc Ninh (2009) and Intel in Ho Chi Minh City (2010) — becoming a vital assembly floor for global tech.'
      }
    },
    {
      num: '4.0',
      img: 'assets/era-4.jpg',
      ru: {
        years: '2010-е — сегодня',
        label: 'Киберфизические системы',
        energy: 'Данные · ВИЭ · облака',
        title: 'Индустрия 4.0 — умные заводы и цифровые двойники',
        desc: 'Физические станки, датчики и алгоритмы сливаются в единые киберфизические системы (CPS). Промышленный интернет вещей (IIoT) собирает телеметрию в реальном времени, цифровой двойник позволяет испытать конвейер в виртуальной среде ещё до строительства цеха, а ИИ и сети 5G превращают фабрику в самообучающийся организм.',
        inventions: [
          ['2010-е', 'Киберфизические системы (CPS) и умные сенсоры IIoT'],
          ['2013', 'Облачные MES/PLM-платформы и аналитика Big Data'],
          ['2015', 'Сквозные цифровые двойники (Digital Twins) заводов'],
          ['2017', 'Автономные мобильные роботы (AMR / LGV) в логистике'],
          ['2019', 'Промышленные частные сети 5G с низкой задержкой'],
          ['2020-е', 'Предиктивный и генеративный ИИ на производстве']
        ],
        m1Val: 'CPS + IIoT', m1Lbl: 'Слияние физического цеха и цифрового мира',
        m2Val: 'Digital Twin', m2Lbl: 'Виртуальная симуляция завода до постройки',
        human: 'Человек — аналитик и архитектор систем: работает с потоками данных, координирует роботов и принимает решения вместе с ИИ.',
        vietnam: 'Вьетнам совершает технологический прыжок в 4.0 через налоговые стимулы, развитие 5G и строительство флагманских умных заводов — таких как автомобильный комплекс VinFast и мега-завод Vinamilk.'
      },
      en: {
        years: '2010s — today',
        label: 'Cyber-Physical Systems',
        energy: 'Data · renewables · cloud',
        title: 'Industry 4.0 — Smart Factories & Digital Twins',
        desc: 'Physical machinery, sensors, and algorithms merge into Cyber-Physical Systems (CPS). Industrial IoT streams real-time shop-floor telemetry, digital twins simulate entire assembly lines before concrete is poured, and AI over 5G networks enables factories to self-optimize.',
        inventions: [
          ['2010s', 'Cyber-Physical Systems (CPS) & smart IIoT sensors'],
          ['2013', 'Cloud MES/PLM platforms & industrial Big Data'],
          ['2015', 'End-to-end factory Digital Twins & virtual commissioning'],
          ['2017', 'Autonomous Mobile Robots (AMRs & LGVs) in intralogistics'],
          ['2019', 'Private low-latency industrial 5G networks'],
          ['2020s', 'Predictive & generative AI on the shop floor']
        ],
        m1Val: 'CPS + IIoT', m1Lbl: 'Physical and digital worlds merge',
        m2Val: 'Digital Twin', m2Lbl: 'The plant is simulated in software first',
        human: 'People become analysts and system architects — working with data streams, supervising robot fleets, and deciding alongside AI.',
        vietnam: 'Vietnam leapfrogs into 4.0 through 5G rollout, high-tech FDI zones, and domestic smart-factory champions showcased below: VinFast in Hai Phong and Vinamilk in Binh Duong.'
      }
    }
  ];

  const eraMatrix = {
    ru: {
      head: ['', '1.0', '2.0', '3.0', '4.0', '5.0'],
      rows: [
        ['Период', '1760–1840', '1870–1914', '1969–2000-е', '2011—сегодня', '2030+ (прогноз)'],
        ['Энергия', 'Пар, уголь, вода', 'Электричество, нефть', 'Электроника, атом', 'Данные, ВИЭ', 'Зелёная энергия, водород'],
        ['Ключевая технология', 'Паровая машина', 'Конвейер', 'ПЛК, роботы, ПК', 'IIoT, ИИ, цифровой двойник', 'Коботы, ИИ-ассистенты, биотех'],
        ['Модель производства', 'Фабрика', 'Массовое производство', 'Автоматизация, lean', 'Умный завод, кастомизация', 'Персонализация, замкнутый цикл'],
        ['Роль человека', 'Рабочий у станка', 'Звено конвейера', 'Оператор', 'Аналитик данных', 'Творец и партнёр машины'],
        ['Главный вопрос', 'Как сделать машиной?', 'Как сделать больше и дешевле?', 'Как сделать точнее?', 'Как сделать умнее?', 'Как сделать лучше для людей и планеты?']
      ]
    },
    en: {
      head: ['', '1.0', '2.0', '3.0', '4.0', '5.0'],
      rows: [
        ['Period', '1760–1840', '1870–1914', '1969–2000s', '2011—today', '2030+ (forecast)'],
        ['Energy', 'Steam, coal, water', 'Electricity, oil', 'Electronics, nuclear', 'Data, renewables', 'Green power, hydrogen'],
        ['Key technology', 'Steam engine', 'Assembly line', 'PLC, robots, PC', 'IIoT, AI, digital twin', 'Cobots, AI copilots, biotech'],
        ['Production model', 'Factory', 'Mass production', 'Automation, lean', 'Smart factory, customisation', 'Personalisation, circular'],
        ['Human role', 'Machine hand', 'Link in the line', 'Operator', 'Data analyst', 'Creator & machine partner'],
        ['Core question', 'How can a machine do it?', 'How to make more, cheaper?', 'How to make it precise?', 'How to make it smarter?', 'How to make it better for people & planet?']
      ]
    }
  };

  /* Hotspots on the Vietnam 5.0 concept image (x / y in % of image) */
  const hotspots = [
    {
      x: 44.5, y: 38,
      ru: { t: 'AR-очки и ИИ-ассистент', d: 'Инструкции, схемы платы и подсказки ИИ выводятся прямо в поле зрения. Новичок осваивает сложную операцию за дни, а не за месяцы.' },
      en: { t: 'AR glasses & AI copilot', d: 'Instructions, board schematics and AI hints appear right in the field of view. A newcomer masters a complex task in days instead of months.' }
    },
    {
      x: 65, y: 46,
      ru: { t: 'Кобот — коллега, а не замена', d: 'Коллаборативный робот работает рядом с человеком без защитной клетки: берёт на себя точные и монотонные операции, а при касании мгновенно останавливается.' },
      en: { t: 'Cobot — a colleague, not a replacement', d: 'The collaborative robot works next to people without a safety cage, taking over precise and repetitive steps and stopping instantly on contact.' }
    },
    {
      x: 53, y: 79,
      ru: { t: 'Полупроводники «Made in Vietnam»', d: 'Вместо простой сборки чужих смартфонов — тестирование и корпусирование собственных чипов. Это и есть подъём Вьетнама по цепочке добавленной стоимости.' },
      en: { t: 'Semiconductors “Made in Vietnam”', d: 'Instead of just assembling foreign smartphones — testing and packaging home-grown chips. This is Vietnam climbing the value chain.' }
    },
    {
      x: 88, y: 42,
      ru: { t: 'Ветер и солнце за окном', d: 'Офшорные ветропарки и солнечные панели дают заводу чистую энергию — так продукция проходит углеродный контроль ЕС (CBAM) и остаётся конкурентоспособной.' },
      en: { t: 'Wind and sun outside the window', d: 'Offshore wind farms and solar panels supply clean power, so products pass the EU carbon border check (CBAM) and stay competitive.' }
    },
    {
      x: 7, y: 40,
      ru: { t: 'Биофильный дизайн', d: 'Живые растения, бамбук и дневной свет снижают стресс и улучшают микроклимат. Завод 5.0 проектируется как место, где людям хорошо работать.' },
      en: { t: 'Biophilic design', d: 'Living plants, bamboo and daylight reduce stress and improve the indoor climate. A 5.0 factory is designed as a place where people enjoy working.' }
    }
  ];

  /* ------------------------------------------------------------------------
     3. SIMULATOR CONFIGURATIONS (SLIDE 11 + SCALING LOGIC)
     ------------------------------------------------------------------------ */
  const volumeLabels = {
    allur: {
      ru: ['45 000 авто/год (Текущий сегмент)', '90 000 авто/год (Базовый рост CKD)', '150 000 авто/год (Экспортный хаб ЕАЭС)'],
      en: ['45,000 cars/yr (Focused CKD Scale)', '90,000 cars/yr (Baseline CKD Growth)', '150,000 cars/yr (Regional Export Scale)']
    },
    dairy: {
      ru: ['60 млн л/год (Региональный завод)', '140 млн л/год (Крупный завод РК)', '300 млн л/год (Национальный кластер)'],
      en: ['60M L/yr (Regional Dairy Plant)', '140M L/yr (Large KZ Dairy Plant)', '300M L/yr (National Dairy Cluster)']
    }
  };

  function getSimulatorData(sector, mode, tier, lang) {
    const isRu = lang === 'ru';

    if (sector === 'allur' && mode === 'pilot') {
      const cells = tier === 1 ? '1 ячейка' : tier === 2 ? '1–2 ячейки' : '3–4 ячейки';
      const cellsEn = tier === 1 ? '1 Welding Cell' : tier === 2 ? '1–2 Welding Cells' : '3–4 Modular Cells';
      return {
        recommended: true,
        badge: isRu ? '✓ РЕКОМЕНДОВАННЫЙ ПЕРВЫЙ ШАГ (SLIDE 11)' : '✓ RECOMMENDED REALISTIC STEP 1 (SLIDE 11)',
        title: isRu
          ? `Пилот Allur: Модульная роботизированная сварочная ячейка (${cells})`
          : `Allur Pilot: Modular Robotic Welding Cell (${cellsEn})`,
        desc: isRu
          ? 'Интеграция пилотной роботизированной ячейки сварки на самом узком участке CKD-кузовов (Kia / Chevrolet / Jetour) с подключением датчиков к уже работающей на заводе базе 1C / Siemens ERP и обучением локальных инженеров.'
          : 'Deploy a targeted robotic welding cell on the highest-bottleneck CKD body line (Kia / Chevrolet / Jetour), linking shop-floor telemetry to Allur’s existing 1C / Siemens ERP backbone while training local technicians.',
        m1Label: isRu ? 'Нагрузка CAPEX' : 'CAPEX Exposure',
        m1Val: isRu ? 'Умеренная / Модульная' : 'Controlled / Modular',
        m2Label: isRu ? 'Реализм окупаемости' : 'Payback Realism',
        m2Val: tier >= 2 ? (isRu ? 'Высокий (2.5–4 года)' : 'High (2.5–4 yrs)') : (isRu ? 'Средний (3.5–5 лет)' : 'Moderate (3.5–5 yrs)'),
        m3Label: isRu ? 'ИТ-совместимость' : 'IT Compatibility',
        m3Val: '1C / Siemens ERP + MES',
        kpiHeading: isRu ? 'Обязательные KPI пилотного замера (6–12 мес.):' : 'Mandatory Pilot KPIs to Track (6–12 Months):',
        kpis: isRu
          ? ['Процент дефектов сварного шва (Weld Defect Rate)', 'Время простоев линии (Line Downtime)', 'Стабильность такта CKD-сборки', 'Срок окупаемости пилотной ячейки (Payback Period)']
          : ['Weld Defect Rate (%)', 'Unplanned Line Downtime (hrs)', 'CKD Cycle-Time Consistency', 'Pilot Cell Payback Horizon']
      };
    }

    if (sector === 'allur' && mode === 'mega') {
      return {
        recommended: false,
        badge: isRu ? '⚠ РИСК ИЗБЫТОЧНОГО CAPEX ДЛЯ РЫНКА РК' : '⚠ OVER-SCALED CAPEX WARNING FOR KZ VOLUME',
        title: isRu
          ? 'Прямое копирование VinFast: 1 200+ роботов и полный Digital Twin с нуля'
          : 'Full VinFast Replication: 1,200+ Robots & Turnkey Mega-Plant',
        desc: isRu
          ? 'Тотальная автоматизация кузовного цеха по образцу Хайфона рассчитана на сотни тысяч глобальных электромобилей. При внутреннем объёме рынка Казахстана неполная загрузка роботов приведёт к заморозке капитала и дефициту сервисных инженеров.'
          : 'Hai Phong’s 1,200-robot architecture was engineered for global EV export volumes backed by massive conglomerate capital. At Kazakhstan’s domestic CKD volumes, underutilized robotics create severe payback drag.',
        m1Label: isRu ? 'Нагрузка CAPEX' : 'CAPEX Exposure',
        m1Val: isRu ? 'Экстремальная' : 'Extreme / Heavy',
        m2Label: isRu ? 'Риск недозагрузки' : 'Underutilization Risk',
        m2Val: tier < 3 ? (isRu ? 'Критический (>60%)' : 'Critical (>60%)') : (isRu ? 'Высокий (~40%)' : 'High (~40%)'),
        m3Label: isRu ? 'Кадровый дефицит' : 'Talent Bottleneck',
        m3Val: isRu ? 'Острый (наладка ABB/MES)' : 'Severe (Robotics & MES)',
        kpiHeading: isRu ? 'Почему необходим переход к модульному Шагу 1:' : 'Why Adaptation to Modular Step 1 Is Essential:',
        kpis: isRu
          ? ['Избыточная мощность для внутреннего рынка РК', 'Малый объём серии на одну модель CKD', 'Высокие затраты на переналадку оснастки', 'Рекомендация: начать с 1 пилотной ячейки']
          : ['Excess capacity relative to domestic KZ demand', 'Multi-brand CKD batch fragmentation', 'High re-tooling cost across models', 'Verdict: scale back to 1 modular welding cell']
      };
    }

    if (sector === 'dairy' && mode === 'pilot') {
      return {
        recommended: true,
        badge: isRu ? '✓ РЕКОМЕНДОВАННЫЙ ПЕРВЫЙ ШАГ (SLIDE 11)' : '✓ RECOMMENDED REALISTIC STEP 1 (SLIDE 11)',
        title: isRu
          ? 'Пилот для молочного завода РК: IIoT-датчики качества и цифровая WMS'
          : 'Kazakhstan Dairy Pilot: IIoT Quality Sensors & Digital WMS',
        desc: isRu
          ? 'Оснащение существующих упаковочных линий поточными IIoT-датчиками температуры, гигиены и CIP-мойки в связке с цифровой системой управления складом (WMS) и трекингом холодовой цепи — без преждевременных затрат на высотных роботов AS-RS.'
          : 'Instrument existing dairy processing and Tetra Pak packaging lines with inline IIoT hygiene/temperature sensors and deploy a digital Warehouse Management System (WMS) before committing to capital-heavy AS-RS robotics.',
        m1Label: isRu ? 'Нагрузка CAPEX' : 'CAPEX Exposure',
        m1Val: isRu ? 'Низкая / Быстрый старт' : 'Low–Medium / Agile',
        m2Label: isRu ? 'Эффект на потери' : 'Spoilage Reduction',
        m2Val: isRu ? 'Прямой (холодовая цепь)' : 'Immediate (Cold-Chain)',
        m3Label: isRu ? 'Готовность линий РК' : 'Existing Line Fit',
        m3Val: isRu ? 'Высокая (совместимо)' : 'High (Retrofit-Ready)',
        kpiHeading: isRu ? 'Обязательные KPI пилотного замера (Slide 11):' : 'Mandatory Pilot KPIs to Track (Slide 11):',
        kpis: isRu
          ? ['Потери и порча молока (Milk Spoilage %)', 'Удельное энергопотребление (Energy Use / 1 000 л)', 'Общая эффективность оборудования (OEE %)', 'Скорость и точность партионной прослеживаемости']
          : ['Milk Spoilage & Cold-Chain Waste (%)', 'Specific Energy Use per 1,000 L', 'Overall Equipment Effectiveness (OEE %)', 'End-to-End Batch Traceability Speed']
      };
    }

    // dairy + mega
    return {
      recommended: false,
      badge: isRu ? '⚠ ДОЛГАЯ ОКУПАЕМОСТЬ НА МАСШТАБЕ РЫНКА РК' : '⚠ EXTENDED PAYBACK RISK AT KZ MARKET SIZE',
      title: isRu
        ? 'Мега-завод масштаба Vinamilk (400–800М л/год + высотный склад AS-RS и LGV)'
        : 'Full Vinamilk Mega-Dairy Replication (AS-RS High-Bay + LGV Fleet)',
      desc: isRu
        ? 'Мега-фабрика в Биньзыонге ($110 млн) опирается на 100-миллионное компактное население Вьетнама. В Казахстане при ~20 млн жителей и огромных логистических плечах между регионами единый мега-склад AS-RS окупается слишком долго.'
        : 'Binh Duong’s $110M mega-warehouse thrives on Vietnam’s dense 100M consumer base. Across Kazakhstan’s 20M population and vast inter-city distances, full ERP-WAMAS-AS/RS robotics face high upfront cost barriers.',
      m1Label: isRu ? 'Нагрузка CAPEX' : 'CAPEX Exposure',
      m1Val: isRu ? 'Очень высокая ($80–110M+)' : 'Very High ($80–110M+)',
      m2Label: isRu ? 'Логистический фактор РК' : 'KZ Geography Constraint',
      m2Val: isRu ? 'Длинные плечи доставки' : 'Long Regional Distances',
      m3Label: isRu ? 'Горизонт окупаемости' : 'Payback Horizon',
      m3Val: isRu ? 'Растянутый (7–10+ лет)' : 'Extended (7–10+ yrs)',
      kpiHeading: isRu ? 'Почему выгоднее двухэтапная стратегия:' : 'Why Phased IIoT + WMS Comes First:',
      kpis: isRu
        ? ['Высокий стартовый барьер ERP + AS-RS интеграции', 'Меньшая плотность оборота для централизованного AS-RS', 'Шаг 1: IIoT-контроль гигиены + цифровая WMS', 'Шаг 2: Роботизация склада по мере роста объёма']
        : ['High upfront ERP–WMS–AS/RS integration cost', 'Lower turnover density for centralized high-bay AS-RS', 'Phase 1: IIoT sensors + digital WMS tracking', 'Phase 2: Selective AS-RS scaling as volume grows']
    };
  }

  /* ------------------------------------------------------------------------
     4. DEFENSE CHEAT-SHEET Q&A DATA
     ------------------------------------------------------------------------ */
  const defenseQA = {
    ru: [
      {
        q: '1. Почему Вьетнам не достиг цели 20% цифрового ВВП к 2025 году (факт — 14.0%)?',
        a: 'Возникла «двухскоростная экономика»: национальные чемпионы (VinFast, Vinamilk) и FDI-корпорации внедрили Индустрию 4.0 благодаря капиталу и льготам Решения № 749, тогда как 97% малых и средних предприятий (МСБ) отстают из-за дефицита инвестиций и кадров (VnEconomy, 2026).'
      },
      {
        q: '2. Почему для сравнения с Казахстаном выбраны именно VinFast и Vinamilk?',
        a: 'Эти два флагмана охватывают оба базовых типа современной промышленности: дискретное машиностроение (1 200+ роботов ABB и цифровой двойник Siemens на VinFast) и непрерывное пищевое производство (замкнутые линии Tetra Pak и умный склад WAMAS/AS-RS на Vinamilk). Они напрямую совпадают с приоритетами несырьевой индустриализации РК — автопромом (Allur) и переработкой молока.'
      },
      {
        q: '3. Почему заводу Allur не стоит сразу ставить 1 200 роботов, как у VinFast?',
        a: 'Из-за разницы масштаба рынка и мультибрендовой CKD-сборки (Kia, Chevrolet, Jetour). Реалистичный вердикт: модульная адаптация — запуск одной пилотной роботизированной сварочной ячейки, интегрированной с уже существующей на Allur системой 1C / Siemens ERP.'
      },
      {
        q: '4. Что должен внедрить молочный сектор Казахстана (например, FoodMaster) в первую очередь?',
        a: 'Упаковочные линии на крупных заводах РК уже современные, а высотные склады-автоматы AS-RS слишком дороги на старте для рынка в 20 млн человек. Приоритет Шага 1 — поточные IIoT-датчики контроля качества/гигиены и цифровая складская система WMS с мониторингом холодовой цепи.'
      },
      {
        q: '5. Чем Индустрия 5.0 отличается от 4.0 и как она будет выглядеть во Вьетнаме?',
        a: 'Если 1.0–4.0 шли от пара и конвейера к полной автоматизации и алгоритмам, то Индустрия 5.0 (Еврокомиссия, 2021) возвращает в центр человека, экологию и жизнестойкость: коботы и AR-очки вместо вытеснения людей, чистая ветровая/солнечная энергия под курс Вьетнама Net Zero 2050, свои чипы и умный агротех в дельте Меконга.'
      }
    ],
    en: [
      {
        q: '1. Why did Vietnam reach 14.0% Digital GDP in 2025 instead of its 20.0% policy target?',
        a: 'Vietnam exhibits a dual-speed transition: flagship conglomerates (VinFast, Vinamilk) and FDI exporters leaped ahead via tax incentives and 5G policies (Decision 749), while domestic SMEs (~97% of firms) still lag due to capital and integration bottlenecks (VnEconomy, 2026).'
      },
      {
        q: '2. Why were VinFast and Vinamilk specifically chosen as benchmarks for Kazakhstan?',
        a: 'Together they represent both core archetypes of modern manufacturing: discrete assembly (1,200+ ABB welding robots and Siemens digital twins at VinFast) and continuous process industry (Tetra Pak closed-loop lines and WAMAS/AS-RS smart warehousing at Vinamilk) — directly matching Kazakhstan’s priority non-extractive sectors: automotive (Allur) and dairy processing.'
      },
      {
        q: '3. Why shouldn’t Allur copy VinFast’s full 1,200-robot layout?',
        a: 'Kazakhstan’s smaller domestic automotive volume and multi-model CKD assembly (Kia, Chevrolet, Jetour) would leave full-plant automation underutilized. Modular robotic welding cells connected to Allur’s existing 1C / Siemens ERP deliver far safer ROI.'
      },
      {
        q: '4. What is the realistic first step for Kazakhstan’s large dairy producers (e.g., FoodMaster)?',
        a: 'Prioritize inline IIoT hygiene/temperature sensors and digital WMS cold-chain tracking before investing in capital-intensive AS-RS high-bay robotic warehouses. Track milk spoilage, energy use, and OEE first.'
      },
      {
        q: '5. How does Industry 5.0 differ from 4.0, and what will it look like in Vietnam?',
        a: 'While eras 1.0–4.0 progressed from steam and assembly lines to cyber-physical automation, Industry 5.0 (European Commission, 2021) centers on human collaboration, sustainability, and resilience: cage-free cobots with AR copilots, offshore wind & solar factories targeting Net Zero 2050, domestic semiconductors, and AI-guided Mekong Delta rice farming.'
      }
    ]
  };

  /* ------------------------------------------------------------------------
     5. RENDER FUNCTIONS
     ------------------------------------------------------------------------ */
  function applyTranslations() {
    const dict = i18n[currentLang];
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    // Update 2045 button label according to state
    const btn2045 = document.getElementById('toggle2045Btn');
    if (btn2045) {
      btn2045.textContent = show2045Vision ? dict.gdp_toggle_2045_active : dict.gdp_toggle_2045;
    }

    renderEras();
    renderHotspots();
    renderSimulator();
    renderDefenseModal();
  }

  function renderEras() {
    const track = document.getElementById('eraTrack');
    const stage = document.getElementById('eraStage');
    const matrix = document.getElementById('eraMatrix');
    if (!track || !stage) return;
    const L = currentLang;
    const t = i18n[L];

    track.innerHTML =
      eras
        .map(
          (e, i) => `
        <button type="button" class="era-node ${i === selectedEra ? 'active' : ''} ${i < selectedEra ? 'passed' : ''}"
          data-era="${i}" role="tab" aria-selected="${i === selectedEra}">
          <span class="era-node-num">${e.num}</span>
          <span class="era-node-years">${e[L].years}</span>
          <span class="era-node-label">${e[L].label}</span>
        </button>`
        )
        .join('') +
      `
        <a href="#vietnam50" class="era-node future">
          <span class="era-node-num">5.0</span>
          <span class="era-node-years">2030+</span>
          <span class="era-node-label">${t.era_future_node}</span>
        </a>`;

    const e = eras[selectedEra];
    const c = e[L];
    const isLast = selectedEra === eras.length - 1;
    stage.innerHTML = `
      <div class="era-media">
        <img src="${e.img}" alt="${c.title}" />
        <div class="era-num-overlay">${e.num}</div>
        <div class="era-energy-chip">⚡ ${c.energy}</div>
      </div>
      <div class="era-content">
        <div class="era-years">${c.years} · ${c.label}</div>
        <h3 class="era-title">${c.title}</h3>
        <p class="era-desc">${c.desc}</p>

        <h4 class="era-subhead">${t.era_inventions}</h4>
        <ul class="invention-list">
          ${c.inventions.map(([y, txt]) => `<li><span>${y}</span>${txt}</li>`).join('')}
        </ul>

        <div class="era-metrics">
          <div class="spot-metric"><strong>${c.m1Val}</strong><span>${c.m1Lbl}</span></div>
          <div class="spot-metric"><strong>${c.m2Val}</strong><span>${c.m2Lbl}</span></div>
        </div>

        <div class="era-human"><strong>${t.era_human}</strong>${c.human}</div>

        <div class="era-vn">
          <div class="era-vn-head"><span class="vn-flag" aria-hidden="true">★</span>${t.era_vn}</div>
          <p>${c.vietnam}</p>
        </div>

        <div class="era-nav">
          <button type="button" class="era-nav-btn" data-era-step="-1" ${selectedEra === 0 ? 'disabled' : ''}>← ${t.era_prev}</button>
          <span class="era-count">${selectedEra + 1} / ${eras.length}</span>
          ${
            isLast
              ? `<a href="#vietnam50" class="era-nav-btn primary">${t.era_to_50} →</a>`
              : `<button type="button" class="era-nav-btn primary" data-era-step="1">${t.era_next} →</button>`
          }
        </div>
      </div>
    `;

    if (matrix) {
      const m = eraMatrix[L];
      matrix.innerHTML = `
        <thead><tr>${m.head
          .map((h, i) => `<th class="${i === 5 ? 'col-future' : ''} ${i === selectedEra + 1 ? 'col-active' : ''}">${h}</th>`)
          .join('')}</tr></thead>
        <tbody>${m.rows
          .map(
            (r) =>
              `<tr>${r
                .map((cell, i) =>
                  i === 0
                    ? `<th scope="row">${cell}</th>`
                    : `<td class="${i === 5 ? 'col-future' : ''} ${i === selectedEra + 1 ? 'col-active' : ''}">${cell}</td>`
                )
                .join('')}</tr>`
          )
          .join('')}</tbody>`;
    }
  }

  function renderHotspots() {
    const wrap = document.getElementById('vn50Hotspots');
    const info = document.getElementById('hotspotInfo');
    if (!wrap || !info) return;
    wrap.querySelectorAll('.hotspot').forEach((n) => n.remove());
    hotspots.forEach((h, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'hotspot' + (i === selectedHotspot ? ' active' : '');
      b.style.left = h.x + '%';
      b.style.top = h.y + '%';
      b.textContent = String(i + 1);
      b.setAttribute('data-hotspot', String(i));
      b.setAttribute('aria-label', h[currentLang].t);
      wrap.appendChild(b);
    });
    const h = hotspots[selectedHotspot][currentLang];
    info.innerHTML = `
      <span class="hotspot-info-num">${selectedHotspot + 1}</span>
      <div><strong>${h.t}</strong><p>${h.d}</p></div>
    `;
  }

  function updateGdpBars() {
    const row2045 = document.getElementById('row2045');
    if (row2045) {
      row2045.classList.toggle('hidden-row', !show2045Vision);
    }
    document.querySelectorAll('#gdpBars .bar-fill').forEach((bar) => {
      const targetWidth = show2045Vision
        ? bar.getAttribute('data-width-2045')
        : bar.getAttribute('data-width');
      bar.style.width = `${targetWidth}%`;
    });
  }

  function renderSimulator() {
    const readout = document.getElementById('volumeReadout');
    const output = document.getElementById('simOutput');
    if (!readout || !output) return;

    readout.textContent = volumeLabels[simSector][currentLang][simVolumeTier - 1];

    const data = getSimulatorData(simSector, simMode, simVolumeTier, currentLang);
    output.innerHTML = `
      <div>
        <span class="sim-verdict-tag ${data.recommended ? 'recommended' : 'warning'}">
          ${data.badge}
        </span>
        <h3>${data.title}</h3>
        <p class="sim-output-desc">${data.desc}</p>
      </div>

      <div class="sim-metrics-grid">
        <div class="sim-metric-box">
          <span>${data.m1Label}</span>
          <strong>${data.m1Val}</strong>
        </div>
        <div class="sim-metric-box">
          <span>${data.m2Label}</span>
          <strong>${data.m2Val}</strong>
        </div>
        <div class="sim-metric-box">
          <span>${data.m3Label}</span>
          <strong>${data.m3Val}</strong>
        </div>
      </div>

      <div class="sim-kpi-box">
        <h4>${data.kpiHeading}</h4>
        <div class="sim-kpi-tags">
          ${data.kpis.map((k) => `<span class="kpi-chip">${k}</span>`).join('')}
        </div>
      </div>
    `;
  }

  function renderDefenseModal() {
    const list = document.getElementById('modalQaList');
    if (!list) return;
    list.innerHTML = defenseQA[currentLang]
      .map(
        (item) => `
        <div class="qa-item">
          <strong>${item.q}</strong>
          <p>${item.a}</p>
        </div>
      `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     6. EVENT LISTENERS & ANIMATIONS
     ------------------------------------------------------------------------ */
  function initInteractions() {
    // Language Switcher
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentLang = btn.getAttribute('data-lang');
        document.querySelectorAll('.lang-btn').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        applyTranslations();
      });
    });

    // Industrial eras (event delegation)
    const eraTrack = document.getElementById('eraTrack');
    const eraStage = document.getElementById('eraStage');
    if (eraTrack) {
      eraTrack.addEventListener('click', (ev) => {
        const node = ev.target.closest('[data-era]');
        if (!node) return;
        selectedEra = parseInt(node.getAttribute('data-era'), 10);
        renderEras();
      });
      eraTrack.addEventListener('keydown', (ev) => {
        if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
        const step = ev.key === 'ArrowRight' ? 1 : -1;
        selectedEra = Math.max(0, Math.min(eras.length - 1, selectedEra + step));
        renderEras();
        const active = eraTrack.querySelector('.era-node.active');
        if (active) active.focus();
      });
    }
    if (eraStage) {
      eraStage.addEventListener('click', (ev) => {
        const btn = ev.target.closest('[data-era-step]');
        if (!btn) return;
        const step = parseInt(btn.getAttribute('data-era-step'), 10);
        selectedEra = Math.max(0, Math.min(eras.length - 1, selectedEra + step));
        renderEras();
        document.getElementById('history').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Vietnam 5.0 hotspots
    const hsWrap = document.getElementById('vn50Hotspots');
    if (hsWrap) {
      hsWrap.addEventListener('click', (ev) => {
        const dot = ev.target.closest('[data-hotspot]');
        if (!dot) return;
        selectedHotspot = parseInt(dot.getAttribute('data-hotspot'), 10);
        renderHotspots();
      });
    }

    // 2045 Vision Toggle
    const btn2045 = document.getElementById('toggle2045Btn');
    if (btn2045) {
      btn2045.addEventListener('click', () => {
        show2045Vision = !show2045Vision;
        btn2045.classList.toggle('active', show2045Vision);
        btn2045.textContent = show2045Vision
          ? i18n[currentLang].gdp_toggle_2045_active
          : i18n[currentLang].gdp_toggle_2045;
        updateGdpBars();
      });
    }

    // Case Study Tabs
    document.querySelectorAll('[data-case-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-case-tab');
        document.querySelectorAll('[data-case-tab]').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        document.querySelectorAll('.case-panel').forEach((panel) =>
          panel.classList.toggle('active', panel.id === `case-${target}`)
        );
      });
    });

    // Kazakhstan Benchmark Switcher
    document.querySelectorAll('[data-kz-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-kz-tab');
        document.querySelectorAll('[data-kz-tab]').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        document.querySelectorAll('.benchmark-panel').forEach((panel) =>
          panel.classList.toggle('active', panel.id === `kz-${target}`)
        );
      });
    });

    // Simulator Controls
    document.querySelectorAll('[data-sim-sector]').forEach((btn) => {
      btn.addEventListener('click', () => {
        simSector = btn.getAttribute('data-sim-sector');
        document.querySelectorAll('[data-sim-sector]').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        renderSimulator();
      });
    });

    document.querySelectorAll('[data-sim-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        simMode = btn.getAttribute('data-sim-mode');
        document.querySelectorAll('[data-sim-mode]').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        renderSimulator();
      });
    });

    const slider = document.getElementById('volumeSlider');
    if (slider) {
      slider.addEventListener('input', () => {
        simVolumeTier = parseInt(slider.value, 10);
        renderSimulator();
      });
    }

    // Defense Cheat-Sheet Modal
    const modal = document.getElementById('defenseModal');
    const openBtn = document.getElementById('openDefenseModal');
    const closeBtn = document.getElementById('closeDefenseModal');

    if (openBtn && modal && closeBtn) {
      openBtn.addEventListener('click', () => modal.classList.add('open'));
      closeBtn.addEventListener('click', () => modal.classList.remove('open'));
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') modal.classList.remove('open');
      });
    }

    // Scroll Progress & Active Section Highlighting
    const progressEl = document.getElementById('scrollProgress');
    const sections = ['research', 'history', 'vietnam50', 'gdp', 'cases', 'kazakhstan', 'simulator'];
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl && docHeight > 0) {
        progressEl.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
      }

      let currentSection = '';
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && scrollTop >= el.offsetTop - 160) {
          currentSection = id;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
      });
    });

    // IntersectionObserver for GDP Bars
    const gdpSection = document.getElementById('gdp');
    if ('IntersectionObserver' in window && gdpSection) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              updateGdpBars();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(gdpSection);
    } else {
      updateGdpBars();
    }

    // KPI Counter Animation
    document.querySelectorAll('.counter').forEach((counterEl) => {
      const target = parseInt(counterEl.getAttribute('data-target'), 10);
      const duration = 1100;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(eased * target);
        counterEl.textContent = val >= 1000 ? val.toLocaleString('en-US') : String(val);
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTranslations();
    initInteractions();
  });
})();
