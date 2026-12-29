/*
 * HSPA-vaate kaardistus: millise näidikulaua tabeliga mõni HSPA indikaator kaetud on. Kaardistus on kontrollimata.
 *
 * Ülesehitus: strateegiline eesmärk → komponent → alakomponent → indikaator.
 * Üks rida HSPA-vaates = üks indikaator. `table` + `state` = millise näidikulaua tabeli ja filtri valikuga rida
 * avaneb; `table` puudub → rida on hall ja ei avane (staatus näha).
 *
 * Väljad:
 *   code, title   — HSPA kood ja nimi
 *   src           — andmeallikas (TAI / Tervisekassa / SoM / Terviseamet)
 *   rta           — indikaator on rahvastiku tervise arengukavas
 *   table, state  — näidikulaua tabel ja filtri olek (TAI.getTable koodiga sama)
 *   via           — kui näidikulaua andmed on muust allikast kui `src` (nt OECD või Eurostat)
 *   strategic     — strateegiliste eesmärkide põhimõõdik
 *   data.status   — andmete olemasolu: "open" = avaandmetes olemas, "partial" = osaliselt (nt mõni aasta või muu
 *                   lõige), "request" = avaandmetes pole (vaja pärida), "file" = failist (veel lisamata)
 */
(function (TAI) {
  "use strict";

  // i(kood, nimi, allikas, rta, lisad)
  function i(code, title, src, rta, extra) {
    var o = { code: code, title: title, src: src, rta: !!rta };
    Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; });
    return o;
  }

  TAI.HSPA = {
    goals: [
      { id: "01", title: "Ohutum tervishoid", subtitle: "Välditav kahju tervishoius väheneb" },
      { id: "02", title: "Ühtlasem kvaliteet ja kättesaadavus", subtitle: "Põhjendamatud erinevused ravi kvaliteedis ja kättesaadavuses vähenevad" },
      { id: "03", title: "Inimene keskmes", subtitle: "Inimese kogemus ja patsiendi teekonna järjepidevus paranevad" }
    ],

    // Järjekord = HSPA raamistiku järjekord. Iga sektsioon = üks alakomponent (või komponent, kui alakomponenti pole).
    sections: [
      {
        goal: "01", component: "Strateegilised põhimõõdikud", sub: null,
        componentUnknown: true,   // komponent täpsustamata
        items: [
          i("2-20", "Raviga välditav suremus 100 000 kohta", "HSPA", true,
            { table: "EUROSTAT-TRT", state: {}, via: "Eurostat (hlth_cd_apr)", strategic: true })
        ]
      },
      {
        goal: "01", component: "Patsiendiohutus ja teenuste kvaliteet", sub: "Patsiendiohutus",
        items: [
          i("2-86", "Elanike hinnangud patsiendiohutusele", "SoM", false,
            { strategic: true }),
          i("2-87", "Puusa- või põlveliigese vahetamise järgse kopsuemboolia esinemissagedus", "TAI", true,
            { data: { status: "request" } }),
          i("2-88", "Kõhuõõne operatsioonijärgse sepsise esinemissagedus", "TAI", true,
            { data: { status: "request" } }),
          i("2-89", "Sünnitusega seotud massiivse verekaotuse osakaal", "Tervisekassa", false),
          i("2-90", "Sünnitusaegse lahkliharebendi osakaal vaginaalsetest sünnitustest", "TAI", false),
          i("2-91", "Enesetappude arv haiglaravis", "TAI", true,
            { data: { status: "request" } }),
          i("2-92", "Haiglanakkuste levimus (% hospitaliseeritutest/hospitaliseerimistest)", "Terviseamet", false),
          i("2-93", "Haiglaraviga seotud lamatiste levimus hospitaliseeritute hulgas", "SoM", false),
          i("2-94", "Kukkumiste levimus haiglas (% hospitaliseeritutest)", "SoM", false)
        ]
      },
      {
        goal: "02", component: "Patsiendiohutus ja teenuste kvaliteet", sub: "Kliiniline tõhusus",
        items: [
          i("2-95", "Välditavad hospitaliseerimised astma tõttu", "TAI", true, { table: "OECD-PC", state: { MEASURE: "ADMRASTH" }, via: "OECD (Primary Care)" }),
          i("2-96", "Välditavad hospitaliseerimised diabeedi tõttu", "TAI", true, { table: "OECD-PC", state: { MEASURE: "ADMRDBUC" }, via: "OECD (Primary Care)" }),
          i("2-97", "Välditavad hospitaliseerimised kõrgvererõhktõve tõttu", "TAI", true,
            { data: { status: "request" } }),
          i("2-98", "Välditavad hospitaliseerimised kroonilise obstruktiivse kopsuhaiguse tõttu", "TAI", false, { table: "OECD-PC", state: { MEASURE: "ADMRCOPD" }, via: "OECD (Primary Care)" }),
          i("2-99", "Välditavad hospitaliseerimised südamepuudulikkuse tõttu", "TAI", false, { table: "OECD-PC", state: { MEASURE: "ADMRCHFL" }, via: "OECD (Primary Care)" }),
          i("2-100", "Operatsioonijärgselt 30 päeva jooksul erakorralised rehospitaliseerimised – valitud protseduuride/operatsioonide kaupa", "Tervisekassa", false, { strategic: true }),
          i("2-101", "Riskirühma kuuluvate patsientide sõeluuring kroonilise neeruhaiguse suhtes", "Tervisekassa", false),
          i("2-102", "Ägeda müokardiinfarkti tõttu hospitaliseeritute kolmekümne päeva järgne suremus", "TAI", true, { table: "OECD-AMI", state: {}, via: "OECD (Acute Care)" }),
          i("2-103", "Isheemilise insuldi tõttu hospitaliseeritute kolmekümne päeva järgne suremus", "TAI", true, { table: "OECD-STROKE", state: {}, via: "OECD (Acute Care)" }),
          i("2-104", "Hemorraagilise insuldi tõttu hospitaliseeritute kolmekümne päeva järgne suremus", "TAI", false, { data: { status: "open" } }),
          i("2-105", "Operatsioonijärgne 30-päevane suremus – valitud protseduuride/operatsioonide kaupa", "Tervisekassa", false),
          i("2-106", "Standarditud intensiivravi suremuskordaja", "Tervisekassa", false),
          i("2-107", "Keisrilõigete osakaal esmassünnitajate üksiksünnituse korral", "Tervisekassa", true,
            { data: { status: "partial" } }),
          i("2-108", "Antidepressantide tarvitamine täiskasvanute hulgas", "Tervisekassa", false),
          i("2-109", "Bensodiasepiinide ja bensodiasepiinisarnaste ainete esmane välja kirjutamine vanemaealistele", "Tervisekassa", false),
          i("2-110", "Bensodiasepiinide ja bensodiasepiinisarnaste ainete esmane pikaajaline tarvitamine", "Tervisekassa", false),
          i("2-111", "Diabeediga inimeste alajäsemete amputatsioonid 100 000 elaniku kohta", "TAI", false),
          i("2-112", "Diabeediga inimeste osakaal, kellele viimase aasta jooksul välja kirjutatud esimese rea ravimid vastavalt ravijuhendile", "Tervisekassa", false),
          i("2-113", "Vähipatsientide viie aasta suhteline elumus", "TAI", true,
            { data: { status: "request" } }),
          i("2-114", "Kopsuvähi patsientide viie aasta suhteline elumus", "TAI", true,
            { data: { status: "request" } }),
          i("2-115", "Jämesoolevähi patsientide viie aasta suhteline elumus", "TAI", false),
          i("2-116", "Emakakaelavähi patsientide viie aasta suhteline elumus", "TAI", false),
          i("2-117", "Rinnavähi patsientide viie aasta suhteline elumus", "TAI", false),
          i("2-118", "Eesnäärmevähi patsientide viie aasta suhteline elumus", "TAI", false),
          i("2-119", "Vähihaigete multidistsiplinaarsed konsiiliumid", "TAI", false),
          i("2-120", "Antibiootikumide kasutamine elanikkonnas", "Tervisekassa", false),
          i("2-121", "Polümedikatsioon 75-aastaste ja vanemate elanike hulgas", "Tervisekassa", false)
        ]
      },
      {
        goal: "02", component: "Teenuste kättesaadavus", sub: "Ooteajad",
        items: [
          i("2-67", "Katmata tervishoiuteenuste vajadus pikkade ooteaegade tõttu", "TAI", true,
            { table: "EUROSTAT-SILC", state: { reason: "WLIST", quant_inc: "TOTAL" }, via: "Eurostat EU-SILC (hlth_silc_08)" }),
          i("2-68", "Ooteaeg digisaatekirja väljastamisest toimunud vastuvõtuni", "Tervisekassa", false, { strategic: true }),
          i("2-69", "Aegunud digisaatekirjade osakaal kõigist digisaatekirjadest", "Tervisekassa", false)
        ]
      },
      {
        goal: "02", component: "Teenuste kättesaadavus", sub: "Õigeaegsus",
        items: [
          i("2-70", "Elanike rahulolu perearstiabi kättesaadavusega", "Tervisekassa", true,
            { data: { status: "request" } }),
          i("2-71", "Elanike hinnang perearsti kättesaadavusele väljaspool tööaega", "Tervisekassa", false),
          i("2-72", "Aeg esmasest vähikahtlusest vähikeskusesse või vähispetsialisti vastuvõtuni – Rinnavähk", "TAI", false),
          i("2-73", "Aeg esmasest vähikahtlusest vähikeskusesse või vähispetsialisti vastuvõtuni – Emakakaelavähk", "TAI", false),
          i("2-74", "Aeg esmasest vähikahtlusest vähikeskusesse või vähispetsialisti vastuvõtuni – Jämesoolevähk", "TAI", false),
          i("2-75", "Aeg esmasest vähikahtlusest vähikeskusesse või vähispetsialisti vastuvõtuni – Kopsuvähk", "TAI", false),
          i("2-76", "Aeg esmasest vähikahtlusest vähikeskusesse või vähispetsialisti vastuvõtuni – Eesnäärmevähk", "TAI", false),
          i("2-77", "Isheemilise insuldi juhtude ja patsiente arv, kellele on tehtud revaskularisatsiooni protseduur", "Tervisekassa", false),
          i("2-78", "ST segmendi elevatsioonita müokardiinfarkti (NSTEMI) haigete osakaal, kellele tehti koronaarangiograafia 24 tunni jooksul esmasest hospitaliseerimisest", "Tervisekassa", false),
          i("2-79", "Reperfusioonravi osakaal ST-segmendi elevatsiooniga müokardiinfarkti (STEMI) haigetel, kellel on tekkinud haiglaeelne viivitus <12 tunni (sümptomite algusest hospitaliseerimiseni)", "Tervisekassa", false),
          i("2-80", "Ooteaeg spetsialisti hindamisest kuni puusaliigese vahetuse operatsioonini", "Tervisekassa", false),
          i("2-81", "Ooteaeg spetsialisti hindamisest kuni põlveliigese vahetuse operatsioonini", "Tervisekassa", false),
          i("2-82", "Ooteaeg spetsialisti hindamisest kuni katarakti operatsioonini", "Tervisekassa", false)
        ]
      },
      {
        goal: "02", component: "Teenuste kättesaadavus", sub: "Taskukohasus",
        items: [
          i("2-83", "Rahalistel põhjustel katmata tervishoiuteenuste vajadus", "TAI", true,
            { table: "EUROSTAT-SILC", state: { reason: "TXP", quant_inc: "TOTAL" }, via: "Eurostat EU-SILC (hlth_silc_08)" }),
          i("2-84", "Rahalistel põhjustel katmata hambaravi vajadus", "TAI", true,
            { table: "EUROSTAT-SILC-DENT", state: { reason: "TXP", quant_inc: "TOTAL" }, via: "Eurostat EU-SILC (hlth_silc_09)",
              data: { status: "open" } }),
          i("2-85", "Välja ostetud retseptiravimite osakaal kõigist välja kirjutatud retseptidest", "Tervisekassa", false)
        ]
      },
      {
        goal: "02", component: "Võrdsus", sub: "Geograafiline piirkond",
        items: [
          i("5-1", "Tervena elada jäänud aastad maakondades", "TAI", true,
            { table: "TE753", state: {}, data: { status: "open" } }),
          i("5-2", "Oodatav eluiga maakondades", "TAI", true,
            { table: "OE0452", state: {}, data: { status: "open" } }),
          i("5-3", "Oma tervist heaks hindavate täiskasvanute osakaal maakondades", "TAI", true,
            { data: { status: "partial" } })
        ]
      },
      {
        goal: "02", component: "Võrdsus", sub: "Sissetulek",
        items: [
          i("5-4", "Ravikindlustusega kaetus", "Tervisekassa", true,
            { table: "RA02", state: {}, via: "TAI (andmeallikas Tervisekassa)", data: { status: "open" } }),
          i("5-5", "Pikaajalise terviseprobleemiga elanike osakaal sissetuleku järgi", "TAI", false),
          i("5-6", "Katmata tervishoiuteenuste vajadusega elanike osakaal sissetuleku järgi", "TAI", true,
            // quant_inc teadlikult mitte: kvintiili valimisel peab 5-6 rida aktiivseks jääma (see ongi mõõdiku sisu)
            { table: "EUROSTAT-SILC", state: { reason: "TXP_TFAR_WLIST" }, via: "Eurostat EU-SILC (hlth_silc_08), kvintiilide tulp + vahe kokkuvõttes", strategic: true }),
          i("5-7", "Oma tervist heaks hindavate täiskasvanute osakaal sissetuleku järgi", "TAI", true,
            { table: "EUROSTAT-HEALTH-INC", state: {}, via: "Eurostat EU-SILC (hlth_silc_10)", data: { status: "open" } }),
          i("5-8", "Katastroofiliste tervishoiukulutustega leibkondade osakaal", "TAI", false),
          i("5-9", "Ravimite eest tasumise raskustega leibkondade osakaal", "TAI", false)
        ]
      },
      {
        goal: "02", component: "Võrdsus", sub: "Haridus",
        items: [
          i("5-10", "Tervena elada jäänud aastad haridustaseme järgi", "TAI", true,
            { table: "TE754", state: {}, data: { status: "open" } }),
          i("5-11", "Oodatav eluiga haridustaseme järgi", "TAI", true,
            { table: "OE0454", state: {}, data: { status: "open" } }),
          i("5-12", "Oma tervist heaks hindavate täiskasvanute osakaal haridustaseme järgi", "TAI", true,
            { table: "TKU02", state: {}, data: { status: "open" } })
        ]
      },
      {
        goal: "03", component: "Inimkesksus", sub: "Patsiendi teenusekogemus (PREM)",
        items: [
          i("3-18", "Arst pühendab patsiendile piisavalt aega", "Tervisekassa", false, { table: "OECD-PE", state: { MEASURE: "HPRTIPAT" }, via: "OECD (Patient Experience)" }),
          i("3-19", "Arst jagab kergesti mõistetavaid selgitusi", "Tervisekassa", false, { table: "OECD-PE", state: { MEASURE: "HPREXCLA" }, via: "OECD (Patient Experience)" }),
          i("3-20", "Arst kaasab patsienti hooldust ja ravi puudutavate otsuste tegemisse", "Tervisekassa", false, { table: "OECD-PE", state: { MEASURE: "HPRIPDEC" }, via: "OECD (Patient Experience)" }),
          i("3-21", "Arst annab võimaluse esitada küsimusi või tõstatada muresid", "Tervisekassa", false, { table: "OECD-PE", state: { MEASURE: "HPRGOASK" }, via: "OECD (Patient Experience)" })
        ]
      },
      {
        goal: "03", component: "Inimkesksus", sub: "Patsiendi hinnang tervisetulemile (PROM)",
        items: []
      },
      {
        goal: "03", component: "Teenuste integreeritus", sub: null,
        items: [
          i("3-22", "Välditavad spetsialistide vastuvõtud kõrgvererõhktõve tõttu", "Tervisekassa", false),
          i("3-23", "Välditavad spetsialistide vastuvõtud diabeedi tõttu", "Tervisekassa", false),
          i("3-24", "Perearsti vastuvõtt 30 päeva jooksul pärast hospitaliseerimist ägeda müokardiinfarkti tõttu", "Tervisekassa", true,
            { strategic: true,
              data: { status: "request" } }),
          i("3-25", "Perearsti vastuvõtt 30 päeva jooksul pärast hospitaliseerimist insuldi tõttu", "Tervisekassa", true,
            { strategic: true,
              data: { status: "request" } }),
          i("3-26", "Perearsti vastuvõtt 30 päeva jooksul pärast hospitaliseerimist reieluukaela murru tõttu", "Tervisekassa", false),
          i("3-27", "Suremus või rehospitaliseerimine isheemilise insuldi tõttu", "TAI", false),
          i("3-28", "Suremus või rehospitaliseerimine südamepuudulikkuse tõttu", "TAI", false),
          i("3-29", "Psüühika- ja käitumishäirete tõttu hospitaliseeritute 30 päeva jooksul haiglaravile naasmine", "TAI", false),
          i("3-30", "Vastsündinutele tehtud koduvisiidid", "TAI", false),
          i("3-31", "Ägeda müokardiinfarkti puhul statiinide välja kirjutamine haiglast lahkumisel", "Tervisekassa", false),
          i("3-32", "Insuldiga patsientide taastusravile suunatute osakaal", "Tervisekassa", false),
          i("3-33", "Tööhõives jätkamise ja tööhõivesse naasmise osakaal – valitud krooniliste haiguste puhul", "SoM", false)
        ]
      }
    ],

    /* Strateegiliste eesmärkide põhimõõdikud ilma HSPA koodita */
    strategicWithoutCode: [
      { goal: "02", title: "Elanike osakaal, kes peavad kvaliteetset arstiabi võrdselt kättesaadavaks", src: "SoM", data: { status: "file" } },
      { goal: "03", title: "Ravi selgituste arusaadavus ja selged edasised juhised", src: "SoM", data: { status: "file" } },
      { goal: "03", title: "Patsiendi kaasamine raviotsustesse", src: "SoM", data: { status: "file" } }
    ],

    /* Kvaliteediploki koodita tabelid → HSPA-vaate lõppu. Tabel, mida ei ole ei
       ülal ega siin, lisatakse vaates automaatselt rühma „Muud", et uus tabel ei kaoks. */
    other: [
      { label: "Tervisetulemid", tables: ["EUROSTAT-PRVT"] },
      { label: "Kättesaadavus ja taskukohasus (seotud, HSPA koodita)", tables: ["OECD-COST"] },
      { label: "Struktuur: tööjõud", tables: ["THT001", "THT014", "THT022"] },
      { label: "Struktuur: taristu", tables: ["TTO10"] },
      { label: "Varasemad uuringud (kuni 2016)", tables: ["PT01", "PT05", "PT06", "PT07"] }
    ]
  };
})(window.TAI);
