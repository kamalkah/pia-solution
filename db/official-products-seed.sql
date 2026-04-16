DELETE FROM products
WHERE image_url IN (
  '/products/ultrason.jfif',
  '/products/product2.jpg',
  '/products/product4.jfif',
  '/products/product3.webp',
  '/products/ANALYSEFDA.webp',
  '/products/product6.jfif',
  '/products/product5.jfif',
  '/products/temp.jfif',
  '/products/radar.jfif',
  '/products/product8.jfif',
  '/products/product1.jpg'
);

INSERT INTO products (title, description, image_url, display_order, is_active) VALUES
(
  'Siemens SITRANS Probe LU240',
  'Transmetteur de niveau ultrasonique compact et economique pour la mesure de niveau, de volume et de debit volumique dans l eau et les eaux usees, les cuves chimiques et les petites tremies. Sa technologie Process Intelligence, son encapsulation complete et son boitier IP68 assurent une mesure fiable avec tres peu de maintenance.',
  '/products/ultrason.jfif',
  1,
  1
),
(
  'Siemens SITRANS P320/P420',
  'Famille de transmetteurs de pression de securite a haute precision pour la mesure de pression relative, absolue ou differentielle. Elle combine une reponse rapide, des diagnostics avances et l acces a distance aux fonctions critiques pour reduire les interventions terrain, les temps d arret et les couts de maintenance.',
  '/products/product2.jpg',
  2,
  1
),
(
  'Siemens SITRANS F VA250',
  'Debitmetre a section variable concu pour la mesure fiable des liquides et des gaz en tuyauteries fermees. Sa construction robuste tout metal supporte les environnements industriels exigeants, avec hautes pressions, temperatures elevees et fluides corrosifs, tout en offrant une indication visuelle simple et une maintenance reduite.',
  '/products/product4.jfif',
  3,
  1
),
(
  'Crowcon Xgard Bright',
  'Detecteur fixe polyvalent pour la detection des gaz inflammables et toxiques ainsi que la surveillance de l oxygene. Il integre un grand ecran OLED, des sorties 4-20 mA et RS-485 Modbus, et des options capteurs longue duree pour limiter les remplacements frequents et reduire les couts d installation.',
  '/products/product3.webp',
  4,
  1
),
(
  'DURAG D-LX 101/701',
  'Controleur de flamme optique compact pour la surveillance des flammes de bruleurs gaz, fioul ou charbon. Cette gamme est pensee pour les applications a vue directe sur un seul bruleur, avec plusieurs variantes de detection UV ou IR et une mise en service simple pour s adapter aux besoins des installations thermiques.',
  '/products/ANALYSEFDA.webp',
  5,
  1
),
(
  'PST Michell XTP601',
  'Analyseur d oxygene robuste, lineaire et stable pour la mesure dans des gaz comme l hydrogene, l azote, le methane, le biogaz ou le dioxyde de carbone. Il propose un boitier IP66, des certifications zone sure ou dangereuse et un faible cout de possession grace a une maintenance minimale et l absence de pieces consommables.',
  '/products/product6.jfif',
  6,
  1
),
(
  'Crowcon T4x',
  'Detecteur portable multigaz Zone 0 concu pour la protection individuelle contre les quatre risques gaz les plus courants. Son utilisation simple, sa batterie longue duree et ses differentes technologies de capteurs permettent de surveiller facilement les gaz inflammables, l oxygene, le CO et le H2S sur le terrain.',
  '/products/product5.jfif',
  7,
  1
),
(
  'Siemens SITRANS TH400',
  'Transmetteur de temperature compact pour montage en tete, compatible avec les capteurs RTD, thermocouples, resistances et signaux millivolts. Sa petite taille facilite l installation dans des boites DIN B et sa configuration via outils de parametrage simplifie la mise en service sur reseaux de terrain.',
  '/products/temp.jfif',
  8,
  1
),
(
  'Siemens SITRANS LR100',
  'Capteur radar compact 80 GHz pour la mesure de niveau des liquides et des solides. Sa sensibilite elevee, sa zone de mesure sans distance morte et son faisceau etroit facilitent la mise en service et permettent des mesures stables meme dans des conditions difficiles de condensation ou d encrassement.',
  '/products/radar.jfif',
  9,
  1
),
(
  'Siemens Pointek CLS200',
  'Detecteur de niveau ponctuel capacitif polyvalent pour liquides, solides, boues, mousses et interfaces. Il utilise la variation de frequence d oscillation pour detecter le niveau, avec des options de tige ou de cable, des sorties configurables et la capacite d ajuster la sensibilite selon l application.',
  '/products/product8.jfif',
  10,
  1
),
(
  'Siemens SITRANS FM MAG 5100 W',
  'Capteur electromagnetique dedie aux applications eau, avec une meilleure precision a faible debit pour aider a la detection des fuites et une calibration validee pour garantir des mesures precises. La technologie SensorProm facilite la mise en service en transmettant automatiquement les donnees critiques au transmetteur.',
  '/products/product1.jpg',
  11,
  1
);
