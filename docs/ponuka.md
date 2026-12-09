# U mazanej labky — ponuka

## Pokyny pre implementáciu (interné, nezobrazovať na webe)

- Rozloženie podľa `docs/prototyp/ponuka.png`, vizuál podľa aktuálneho `docs/style-guide.md` a existujúceho webu. Použi písmo Georgia pre nadpisy a Arial pre bežné texty.
- Podstránka `ponuka.html`, spoločná hlavička a päta, odkaz Späť na `index.html`. Použi existujúce `styles.css` a `script.js`, bez externých knižníc.
- Poradie prepínačov kategórií zodpovedá poradiu kategórií nižšie. Pri otvorení zobraz Sezónnu ponuku. Prepnutie kategórie aktualizuje jeden veľký obrázok, nadpis a položky bez opätovného načítania stránky. Prepínače musia byť ovládateľné klávesnicou a zrozumiteľne označovať aktívnu kategóriu.
- Každá kategória má iba jednu tematickú fotografiu (mapovanie nižšie); nezobrazuj fotografie pri jednotlivých položkách. Na desktope obrázok vľavo a zoznam vpravo, na menších obrazovkách pod sebou. Fotografie zachovaj na výšku, s jemným zaoblením, bez deformácie a bez rámčeka. Použi alt texty z tabuľky.
- Zobraz všetky názvy, objemy, gramáže, ceny a uvedené opisy. Objem alebo gramáž zobraz v zátvorke hneď vedľa názvu položky na tom istom riadku, menším a jemnejším písmom (napr. Espresso (30 ml)); nikdy ich neumiestňuj na samostatný riadok. Na úzkom displeji umožni prirodzené zalomenie pri nedostatku miesta. Každý opis zobraz na samostatnom riadku priamo pod názvom príslušnej položky, menším a jemnejším písmom; nikdy ako samostatný stĺpec. To isté platí pri opakovaných položkách vo viacerých kategóriách. Ceny zarovnaj vpravo a formátuj s desatinnou čiarkou. Na začiatku stránky zobraz iba nadpis „Ponuka“, prepínače kategórií a legendu; nepridávaj všeobecný úvodný text ani slogan. Doplnky bez objemu alebo gramáže nechaj bez týchto údajov. Nevymýšľaj ďalšie položky, ceny ani alergény.
- 🐾 označuje mačaciu špecialitu, 🌿 vegánsku položku. Použi malé konzistentné ikonky labky a lístka bez externých knižníc a textovú legendu; význam musí byť zrozumiteľný aj pre čítačky obrazovky. V kategórii Vegánska ponuka sú všetky položky vegánske, zachovaj označenie mačacích špecialít.
- Pre položky opakované vo viacerých kategóriách používaj jeden zdroj dát, aby sa cena a opis nemenili nezávisle. Zimné alkoholické špeciality zobraz aj v sezónnej ponuke a päť nových vegánskych položiek aj v príslušných bežných kategóriách. Rastlinné varianty káv majú vlastné ceny vrátane príplatku. Zachovaj znenie názvu Škoricové latte aj pri mačke, ktorá sa na webe volá Ginger.
- Nevracaj skôr vyradené položky. Zachovaj upozornenie 18+ pri alkohole, aj pri jeho zobrazení v sezónnej ponuke. Ostatné časti webu neupravuj, okrem prepojenia odkazov Ponuka na `ponuka.html`.

## Fotografie (interné mapovanie)

| Kategória | Cesta v repozitári | Alternatívny text |
|---|---|---|
| Sezónna ponuka | `img/ponuka/sezonna.webp` | Perníkové latte, vianočný punč, škoricové pečivo a sušienky na drevenom stole. |
| Káva a teplé nápoje | `img/ponuka/kava.webp` | Šálky kávy, horúca čokoláda a čaj v útulnej kaviarni. |
| Nealkoholické nápoje | `img/ponuka/nealko.webp` | Farebné ovocné limonády a ľadové matcha latte. |
| Alkoholické nápoje | `img/ponuka/alkohol.webp` | Poháre s miešanými nápojmi, červeným vínom a proseccom. |
| Dezerty a snacky | `img/ponuka/dezerty.webp` | Cheesecake, Pavlova, čokoládové brownie a zapekané panini. |
| Vegánska ponuka | `img/ponuka/vegan.webp` | Avokádový a hummusový toast, malinový cheesecake a rastlinné latte. |


## Legenda

🐾 Mačacia špecialita · 🌿 Vegánska položka


## 1. Sezónna ponuka

#### Zimné mačacie pokušenia

*Keď vonku mrzne, u nás hreje káva a mačacie pradenie.*

December – február

- **Perníkové latte** (300 ml) — 4,20 €  
  Espresso, jemná mliečna pena, perníkový sirup a voňavá škorica.
- **Vianočné cappuccino** (200 ml) — 3,90 €  
  Cappuccino s vanilkou, škoricou a štipkou kakaa.
- **Karamelová horúca čokoláda** (250 ml) — 4,50 €  
  Mliečna čokoláda so slaným karamelom a šľahačkou.
- **Horúce jablko 🌿** (300 ml) — 3,80 €  
  Teplý jablkový nápoj so škoricou, klinčekmi a pomarančom.
- **Vianočný nealkoholický punč 🌿** (300 ml) — 3,90 €  
  Ovocná šťava, pomaranč, jablko a voňavé vianočné korenie.
- **Perníkový cheesecake** (130 g) — 4,90 €  
  Krémový cheesecake s perníkovým základom a škoricou.
- **Škoricové hniezdo** (110 g) — 3,80 €  
  Nadýchané kysnuté pečivo so škoricovou náplňou a vanilkovou polevou.
- **Vianočné mačacie labky** (80 g) — 3,20 €  
  Maslové sušienky v tvare mačacích labiek, zdobené čokoládou.
- **Jablkovo-škoricový crumble 🌿** (150 g) — 4,40 €  
  Teplé pečené jablká s chrumkavou ovsenou posýpkou.


## 2. Káva a teplé nápoje

*Šálka pohody v spoločnosti mačacích labiek.*

#### Kávová klasika

- **Espresso 🌿** (30 ml) — 2,00 €
- **Espresso doppio 🌿** (60 ml) — 3,00 €
- **Espresso lungo 🌿** (90 ml) — 2,20 €
- **Americano 🌿** (150 ml) — 2,30 €
- **Cappuccino** (180 ml) — 2,80 €
- **Caffè latte** (250 ml) — 3,20 €
- **Latte macchiato** (300 ml) — 3,40 €
- **Espresso macchiato** (50 ml) — 2,40 €

#### Naše mačacie špeciality

- **🐾 Oliverov Flat White** (180 ml) — 3,60 €  
  Dvojité espresso s jemnou mliečnou mikropenou.
- **🐾 Cleo Cappuccino** (200 ml) — 3,40 €  
  Elegantné cappuccino s nadýchanou penou a štipkou kakaa.
- **🐾 Škoricové latte** (300 ml) — 3,90 €  
  Jemné latte so škoricovým sirupom a voňavou škoricou.
- **🐾 Lunino čokoládové pokušenie 🌿** (250 ml) — 4,20 €  
  Intenzívna horká čokoláda s ovseným mliekom.
- **🐾 Kasperova snehová čokoláda** (250 ml) — 4,20 €  
  Biela horúca čokoláda so šľahačkou a marshmallow.
- **🐾 Bertov Earl Grey 🌿** (400 ml) — 3,20 €  
  Britský čierny čaj s jemnou vôňou bergamotu.

#### Ostatné teplé nápoje

- **Horúca mliečna čokoláda** (250 ml) — 3,60 €
- **Matcha latte** (250 ml) — 4,10 €
- **Chai latte** (250 ml) — 3,80 €
- **Sypaný čaj 🌿** (400 ml) — 2,90 €
- **Čerstvý mätový čaj 🌿** (400 ml) — 3,20 €
- **Čerstvý zázvorový čaj 🌿** (400 ml) — 3,20 €

#### Doplnky

- **Rastlinné mlieko – ovsené alebo sójové** — 0,40 €
- **Šľahačka** — 0,50 €
- **Med** — 0,30 €


## 3. Nealkoholické nápoje

*Malé osvieženie pre veľké chvíle pohody.*

#### Domáce limonády

- **Malinová limonáda 🌿** (500 ml) — 3,90 €  
  Maliny, citrón a mäta.
- **Bazová limonáda 🌿** (500 ml) — 3,70 €  
  Bazový sirup, citrón a mäta.
- **Citrónovo-mätová limonáda 🌿** (500 ml) — 3,70 €  
  Čerstvý citrón, limetka a mäta.
- **🐾 Miina trojfarebná limonáda 🌿** (500 ml) — 4,50 €  
  Hravá kombinácia jahôd, pomaranča a čučoriedok. Pestrá a osviežujúca, presne ako naša Mia.

#### Ľadové nápoje

- **Ľadová káva** (300 ml) — 3,80 €
- **Ľadové matcha latte** (300 ml) — 4,30 €
- **Domáci ľadový čaj 🌿** (500 ml) — 3,50 €
- **Čokoládový milkshake** (300 ml) — 4,20 €
- **Vanilkový milkshake** (300 ml) — 4,20 €

#### Ostatné nealkoholické nápoje

- **Minerálna voda – perlivá/neperlivá** (330 ml) — 1,70 €
- **Džús – pomaranč, jablko, multivitamín** (200 ml) — 2,30 €
- **Čerstvá pomarančová šťava 🌿** (250 ml) — 3,90 €
- **Coca-Cola / Coca-Cola Zero** (330 ml) — 2,50 €
- **Tonic** (250 ml) — 2,50 €
- **Džbán vody s citrónom a mätou** (1 000 ml) — 2,00 €


## 4. Alkoholické nápoje

*Na príjemné stretnutia a výnimočné chvíle.*

#### Víno a prosecco

- **Biele víno – Pinot Grigio** (150 ml) — 3,50 €
- **Červené víno – Merlot** (150 ml) — 3,50 €
- **Ružové víno – Rosé** (150 ml) — 3,50 €
- **Prosecco** (150 ml) — 4,20 €

#### Miešané nápoje

- **Aperol Spritz** (250 ml) — 6,50 €  
  Aperol, prosecco, sóda a pomaranč.
- **Hugo Spritz** (250 ml) — 6,20 €  
  Prosecco, bazový sirup, sóda, limetka a mäta.
- **Gin & Tonic** (250 ml) — 5,90 €  
  Gin, tonic a limetka.

#### Pivo a cider

- **Svetlý ležiak – fľaškový** (330 ml) — 2,80 €
- **Jablkový cider** (330 ml) — 3,40 €

#### Zimné špeciality

- **Varené červené víno** (200 ml) — 4,20 €  
  Červené víno, pomaranč, škorica a klinčeky.
- **Vianočný punč** (300 ml) — 4,90 €  
  Červené víno, rum, ovocie a vianočné korenie.
- **Írska káva** (200 ml) — 5,50 €  
  Káva, írska whiskey, trstinový cukor a šľahačka.

Alkoholické nápoje podávame iba osobám, ktoré dovŕšili 18 rokov.


## 5. Dezerty a snacky

*Malé pokušenia, ktorým sa nedá odolať.*

#### Naše mačacie špeciality

- **🐾 Oreov cheesecake** (130 g) — 4,90 €  
  Jemný krémový cheesecake s chrumkavým základom z kakaových sušienok.
- **🐾 Bellin obláčik** (100 g) — 4,80 €  
  Nadýchaná mini Pavlova so šľahačkou, čučoriedkami a jemným ovocným prelivom.
- **🐾 Toffee Brownie 🌿** (110 g) — 4,60 €  
  Lahodné vegánske čokoládové brownie so slaným karamelom a pekanovými orechmi.

#### Sladká klasika

- **Tiramisu** (130 g) — 4,50 €
- **Malinový cheesecake** (130 g) — 4,50 €
- **Mrkvová torta** (120 g) — 4,20 €
- **Čokoládová torta** (120 g) — 4,40 €
- **Jablková štrúdľa** (120 g) — 3,50 €
- **Banánový chlebík 🌿** (100 g) — 3,40 €
- **Čokoládové cookies** (60 g) — 2,30 €

#### Slané dobroty

- **Zapekaný toast so šunkou a syrom** (150 g) — 4,50 €
- **Caprese panini** (180 g) — 5,20 €  
  Mozzarella, paradajky a bazalkové pesto.
- **Hummus toast 🌿** (160 g) — 4,90 €  
  Kváskový chlieb, hummus a čerstvá zelenina.
- **Avokádový toast 🌿** (160 g) — 5,40 €  
  Kváskový chlieb, avokádo, cherry paradajky a sezam.
- **Mix orechov 🌿** (80 g) — 2,90 €
- **Slané tyčinky 🌿** (80 g) — 2,00 €


## 6. Vegánska ponuka

#### Rastlinné pokušenia

*S láskou k prírode, zvieratám a dobrému jedlu.*

Aj bez živočíšnych surovín si u nás môžete vychutnať šálku pohody a niečo chutné pod zub.

#### Káva a teplé nápoje

- **Espresso** (30 ml) — 2,00 €
- **Espresso doppio** (60 ml) — 3,00 €
- **Espresso lungo** (90 ml) — 2,20 €
- **Americano** (150 ml) — 2,30 €
- **Cappuccino s rastlinným mliekom** (180 ml) — 3,20 €
- **Caffè latte s rastlinným mliekom** (250 ml) — 3,60 €
- **Matcha latte s rastlinným mliekom** (250 ml) — 4,50 €
- **🐾 Lunino čokoládové pokušenie** (250 ml) — 4,20 €
- **🐾 Bertov Earl Grey** (400 ml) — 3,20 €
- **Sypaný čaj** (400 ml) — 2,90 €
- **Čerstvý mätový čaj** (400 ml) — 3,20 €
- **Čerstvý zázvorový čaj** (400 ml) — 3,20 €

Na výber máte ovsené alebo sójové mlieko. Príplatok 0,40 € je v uvedených cenách rastlinných káv už zahrnutý.

#### Osviežujúce nápoje

- **Malinová limonáda** (500 ml) — 3,90 €
- **Bazová limonáda** (500 ml) — 3,70 €
- **Citrónovo-mätová limonáda** (500 ml) — 3,70 €
- **🐾 Miina trojfarebná limonáda** (500 ml) — 4,50 €
- **Domáci ľadový čaj** (500 ml) — 3,50 €
- **Čerstvá pomarančová šťava** (250 ml) — 3,90 €
- **Banánovo-kakaové smoothie** (300 ml) — 4,50 €  
  Banán, kakao a ovsené mlieko.
- **Lesné smoothie** (300 ml) — 4,70 €  
  Čučoriedky, maliny, banán a rastlinné mlieko.

#### Sladké dobroty

- **🐾 Toffee Brownie** (110 g) — 4,60 €
- **Banánový chlebík** (100 g) — 3,40 €
- **Vegánsky malinový cheesecake** (130 g) — 4,90 €  
  Jemný kešu krém, orechový základ a malinový preliv.
- **Kokosovo-čokoládové guľôčky** (60 g) — 2,90 €  
  Datle, kokos a horká čokoláda.

#### Slané dobroty

- **Hummus toast** (160 g) — 4,90 €
- **Avokádový toast** (160 g) — 5,40 €
- **Vegánske panini** (180 g) — 5,50 €  
  Grilovaná zelenina, hummus a bazalkové pesto bez syra.
- **Mix orechov** (80 g) — 2,90 €
- **Slané tyčinky** (80 g) — 2,00 €

#### Zimná ponuka

- **Horúce jablko** (300 ml) — 3,80 €
- **Vianočný nealkoholický punč** (300 ml) — 3,90 €
- **Jablkovo-škoricový crumble** (150 g) — 4,40 €

Všetky položky v tejto kategórii pripravujeme bez živočíšnych surovín.
