import { readFileSync } from "node:fs";
import mysql from "mysql2/promise";

function loadEnvFile(filePath) {
  const content = readFileSync(filePath, "utf8");

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const separatorIndex = trimmed.indexOf("=");

    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim();

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(".env.local");

const products = [
  {
    title: "Siemens SITRANS Probe LU240",
    description:
      "Transmetteur de niveau ultrasonique compact et economique pour la mesure de niveau, de volume et de debit volumique dans l'eau et les eaux usees, les cuves chimiques et les petites trémies. Sa technologie Process Intelligence, son encapsulation complete et son boitier IP68 assurent une mesure fiable avec tres peu de maintenance.",
    imageUrl: "/products/ultrason.jfif",
    displayOrder: 1,
    isActive: true,
    sourceUrl: "https://www.siemens.com/en-us/products/sitrans/probe-lu240/",
  },
  {
    title: "Siemens SITRANS P320/P420",
    description:
      "Famille de transmetteurs de pression de securite a haute precision pour la mesure de pression relative, absolue ou differentielle. Elle combine une reponse rapide, des diagnostics avances et l'acces a distance aux fonctions critiques pour reduire les interventions terrain, les temps d'arret et les couts de maintenance.",
    imageUrl: "/products/product2.jpg",
    displayOrder: 2,
    isActive: true,
    sourceUrl: "https://www.siemens.com/us/en/products/automation/process-instrumentation/pressure-measurement/sitrans-p320-420.html",
  },
  {
    title: "Siemens SITRANS F VA250",
    description:
      "Debitmetre a section variable concu pour la mesure fiable des liquides et des gaz en tuyauteries fermees. Sa construction robuste tout metal supporte les environnements industriels exigeants, avec hautes pressions, temperatures elevees et fluides corrosifs, tout en offrant une indication visuelle simple et une maintenance reduite.",
    imageUrl: "/products/product4.jfif",
    displayOrder: 3,
    isActive: true,
    sourceUrl: "https://www.siemens.com/global/en/products/automation/process-instrumentation/flow-measurement/variable-area-flowmeters-sitrans-f-va-250.html",
  },
  {
    title: "Crowcon Xgard Bright",
    description:
      "Detecteur fixe polyvalent pour la detection des gaz inflammables et toxiques ainsi que la surveillance de l'oxygene. Il integre un grand ecran OLED, des sorties 4-20 mA et RS-485 Modbus, et des options capteurs longue duree pour limiter les remplacements frequents et reduire les couts d'installation.",
    imageUrl: "/products/product3.webp",
    displayOrder: 4,
    isActive: true,
    sourceUrl: "https://www.crowcon.com/products/xgard-bright/",
  },
  {
    title: "DURAG D-LX 101/701",
    description:
      "Controleur de flamme optique compact pour la surveillance des flammes de bruleurs gaz, fioul ou charbon. Cette gamme est pensee pour les applications a vue directe sur un seul bruleur, avec plusieurs variantes de detection UV ou IR et une mise en service simple pour s'adapter aux besoins des installations thermiques.",
    imageUrl: "/products/ANALYSEFDA.webp",
    displayOrder: 5,
    isActive: true,
    sourceUrl: "https://www.durag.com/en/product-filter-837.htm?productID=D-LX+101%2F701",
  },
  {
    title: "PST Michell XTP601",
    description:
      "Analyseur d'oxygene robuste, lineaire et stable pour la mesure dans des gaz comme l'hydrogene, l'azote, le methane, le biogaz ou le dioxyde de carbone. Il propose un boitier IP66, des certifications zone sure ou dangereuse et un faible cout de possession grace a une maintenance minimale et l'absence de pieces consommables.",
    imageUrl: "/products/product6.jfif",
    displayOrder: 6,
    isActive: true,
    sourceUrl: "https://www.processsensing.com/en-us/products/oxygen-analyzer-for-safe-or-hazardous-areas.htm",
  },
  {
    title: "Crowcon T4x",
    description:
      "Detecteur portable multigaz Zone 0 concu pour la protection individuelle contre les quatre risques gaz les plus courants. Son utilisation simple, sa batterie longue duree et ses differentes technologies de capteurs permettent de surveiller facilement les gaz inflammables, l'oxygene, le CO et le H2S sur le terrain.",
    imageUrl: "/products/product5.jfif",
    displayOrder: 7,
    isActive: true,
    sourceUrl: "https://www.crowcon.com/products/t4x",
  },
  {
    title: "Siemens SITRANS TH400",
    description:
      "Transmetteur de temperature compact pour montage en tete, compatible avec les capteurs RTD, thermocouples, resistances et signaux millivolts. Sa petite taille facilite l'installation dans des boites DIN B et sa configuration via outils de parametrage simplifie la mise en service sur reseaux de terrain.",
    imageUrl: "/products/temp.jfif",
    displayOrder: 8,
    isActive: true,
    sourceUrl: "https://www.siemens.com/cn/zh/products/automation/process-instrumentation/temperature-measurement/sitrans-th400.html",
  },
  {
    title: "Siemens SITRANS LR100",
    description:
      "Capteur radar compact 80 GHz pour la mesure de niveau des liquides et des solides. Sa sensibilite elevee, sa zone de mesure sans distance morte et son faisceau etroit facilitent la mise en service et permettent des mesures stables meme dans des conditions difficiles de condensation ou d'encrassement.",
    imageUrl: "/products/radar.jfif",
    displayOrder: 9,
    isActive: true,
    sourceUrl: "https://www.siemens.com/en-us/products/sitrans/lr100/",
  },
  {
    title: "Siemens Pointek CLS200",
    description:
      "Detecteur de niveau ponctuel capacitif polyvalent pour liquides, solides, boues, mousses et interfaces. Il utilise la variation de frequence d'oscillation pour detecter le niveau, avec des options de tige ou de cable, des sorties configurables et la capacite d'ajuster la sensibilite selon l'application.",
    imageUrl: "/products/product8.jfif",
    displayOrder: 10,
    isActive: true,
    sourceUrl: "https://mall.industry.siemens.com/mall/en/us/Catalog/Product/7ML56300AA000FA0",
  },
  {
    title: "Siemens SITRANS FM MAG 5100 W",
    description:
      "Capteur electromagnetique dedie aux applications eau, avec une meilleure precision a faible debit pour aider a la detection des fuites et une calibration validee pour garantir des mesures precises. La technologie SensorProm facilite la mise en service en transmettant automatiquement les donnees critiques au transmetteur.",
    imageUrl: "/products/product1.jpg",
    displayOrder: 11,
    isActive: true,
    sourceUrl: "https://www.siemens.com/global/en/products/automation/process-instrumentation/flow-measurement/electromagnetic/sitrans-f-m-mag-5100-w-for-water-applications.html",
  },
];

const connection = await mysql.createConnection({
  host: process.env.MYSQL_HOST,
  port: Number(process.env.MYSQL_PORT ?? 3306),
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD ?? "",
  database: process.env.MYSQL_DATABASE,
});

try {
  for (const product of products) {
    const [rows] = await connection.execute(
      "SELECT id FROM products WHERE image_url = ? LIMIT 1",
      [product.imageUrl],
    );

    if (rows.length > 0) {
      await connection.execute(
        `
          UPDATE products
          SET title = ?, description = ?, display_order = ?, is_active = ?
          WHERE image_url = ?
        `,
        [
          product.title,
          product.description,
          product.displayOrder,
          product.isActive ? 1 : 0,
          product.imageUrl,
        ],
      );
    } else {
      await connection.execute(
        `
          INSERT INTO products (title, description, image_url, display_order, is_active)
          VALUES (?, ?, ?, ?, ?)
        `,
        [
          product.title,
          product.description,
          product.imageUrl,
          product.displayOrder,
          product.isActive ? 1 : 0,
        ],
      );
    }

    console.log(`Imported: ${product.title}`);
    console.log(`Source: ${product.sourceUrl}`);
  }
} finally {
  await connection.end();
}
