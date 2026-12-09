# Dizajnová príručka — U mazanej labky

Táto príručka určuje vizuálny štýl webu mačacej kaviarne U mazanej labky v Martine. Obsah a funkcie vychádzajú zo zadania webu, rozloženie a texty z prototypu Axure. Farby, typografia a vzhľad prvkov sa riadia touto príručkou, nie vizuálom prototypu.

## Vizuálny dojem

Web má pôsobiť útulne, hrejivo, prirodzene a elegantne. Atmosféru kaviarne vystihujú teplé zemité farby, prírodné drevo, olivové tóny a fotografie mačiek. Jemné motívy labiek dodávajú dizajnu hravosť bez narušenia jeho pokojného a čistého vzhľadu.

## Farebná paleta

Dominantnou farbou pozadia je krémová `#FAF6EF`. Piesková béžová `#E8D1A7` sa používa na striedané sekcie a jemné okraje. Hlavička a rozbalená navigácia majú nepriehľadné svetlobéžové pozadie `#F3E8D4`, zladené s výsledným odtieňom béžovej výplne informačných kariet `rgba(232, 209, 167, 0.38)` na krémovom pozadí. Informačné karty a hover sekundárnych tlačidiel používajú túto polopriehľadnú béžovú výplň. Tlmená olivová `#9D9167` slúži na dekorácie a drobné akcenty. Hrdzavohnedá `#743014` je farbou primárnych tlačidiel a sloganu, karamelová hnedá `#84592B` farbou hover efektov, odkazov a interaktívnych okrajov. Tmavá čokoládová `#442D1C` sa používa na nadpisy, hlavný text, navigáciu a pätu. Karty a formulárové polia majú slonovinové pozadie `#FFFCF5`, sekundárny text farbu `#6B5543`. Na chyby sa používa `#A12C28`, na úspešné stavy a zelené označenia `#3F6544`. Farby definuj pomocou CSS premenných a dodrž čitateľný kontrast.

## Písmo a typografia

Nadpisy a názov kaviarne používajú elegantné serifové písmo Georgia s váhou 600–700. Názov v hero sekcii je dominantný, slogan jemnejší, kurzívny a hrdzavohnedý. Bežný text, navigácia a formuláre používajú Arial alebo Helvetica, s prirodzeným zalamovaním a vzdušným riadkovaním. Lokalizačné označenie je menšie, písané veľkými písmenami s väčšími rozostupmi.

## Tlačidlá a odkazy

Primárne tlačidlo má v stave Default hrdzavohnedú výplň `#743014` a svetlý text `#FFFCF5`. Pri Hover sa výplň zmení na karamelovú hnedú `#84592B`, pri stlačení (MouseDown) na tmavú čokoládovú `#442D1C`. Sekundárne tlačidlo má transparentné pozadie, karamelový text a okraj; pri Hover získa jemnú béžovú výplň `rgba(232, 209, 167, 0.38)` zhodnú s informačnými kartami a tmavohnedý text. Tlačidlá majú mierne zaoblené rohy (8–12 px), pohodlné odsadenie a minimálnu výšku 44 px, nie oválny tvar. Odkazy a vybrané prvky musia mať rozpoznateľný stav Selected, Focused aj pri ovládaní klávesnicou.

## Karty, obrázky a formuláre

Svetlé karty majú zaoblenie 12–16 px, jemný okraj alebo mäkký tieň. Portrétové fotografie v sekciách Domov a O nás majú zaoblenie 16–20 px, bez hrubých rámov a pootočenia. Používaj pripravené lokálne obrázky z `img/`, zachovaj ich proporcie, pridaj alternatívne texty a mimo úvodného zobrazenia použi lazy loading. Formuláre majú viditeľné popisy polí, svetlé pozadie, karamelové okraje a rohy 8 px. Chyby aj úspešné stavy dopĺňaj textovou správou. Jemné dekoratívne motívy mačacích labiek používaj striedmo, v tlmených olivových odtieňoch a s nízkym kontrastom; umiestňuj ich do voľného priestoru tak, aby neprekrývali ani nerušili obsah.

Sekcia Pravidlá kaviarne používa dve svetlobéžové karty vedľa seba na desktope a pod sebou na mobile. Nadpisy používajú Georgia, bežný text pravidiel Arial. Pravidlá sú čitateľne oddelené olivovými ikonami labiek a vekové obmedzenie od 12 rokov je výrazne zvýraznené.

Sekcia Rezervácia používa na desktope dvojstĺpcové rozloženie s informačným textom vľavo a svetlobéžovou rezervačnou kartou vpravo. Nadpis a texty karty dodržiavajú Georgia pre nadpisy a Arial pre bežný text; tlačidlo Rezervácia používa rovnaký hrdzavohnedý primárny štýl a stavy ako ostatné primárne tlačidlá.

Sekcia Kontakt používa dvojstĺpcové rozloženie na väčších obrazovkách a pod sebou na mobile. Kontaktné údaje, otváracie hodiny a mapa používajú existujúcu krémovú, čokoládovú, hrdzavohnedú a béžovú paletu. Päta hlavnej stránky a profilových podstránok má spoločné rozloženie, svetlobéžové kruhové pozadie loga, jemný kurzívny slogan a sociálne ikony; rýchle odkazy sa podčiarkujú iba pri hover alebo keyboard focus.

## Rozloženie

Pripnutá hlavička s nepriehľadným svetlobéžovým pozadím `#F3E8D4` obsahuje kruhové logo vľavo, navigáciu uprostred a tlačidlo Rezervácia vpravo; pod hlavičkou je jemný spodný tieň. Rozbalená mobilná navigácia má rovnaké nepriehľadné pozadie, aby obsah stránky cez ňu nepresvital. Navigačné odkazy na sekcie používajú plynulé rolovanie a jednotné globálne `scroll-padding-top`, nastavené na skutočnú výšku pripnutej hlavičky plus približne 24 px: 124 px na desktope (hlavička 100 px) a 106 px na tablete a mobile (hlavička 82 px). Nepoužívaj súčasne lokálne `scroll-margin-top`, aby sa odsadenia nesčítavali. Posledná sekcia musí mať dostatočný priestor na konci dokumentu, aby sa jej začiatok dal zobraziť pod hlavičkou aj pri rolovaní na koniec. Úvodná sekcia má text bez rámu vľavo a fotografiu vpravo. Obsah je vycentrovaný v kontajneri so šírkou najviac 1200 px, s vyváženými rozostupmi. Na mobile sa dvojstĺpcové sekcie ukladajú pod seba a navigáciu nahrádza hamburger menu. Päta má tmavohnedé pozadie a krémový text.

## Pravidlá konzistentnosti

Zachovaj rovnaký vizuálny štýl na všetkých stránkach, používaj skutočné texty a fotografie. Nepreberaj modré tlačidlá, sivé placeholdery ani pomocné rámiky z Axure. Dodrž prístupnosť, viditeľný focus, kontrast textu a responzivitu bez vodorovného rolovania. Web vytváraj postupne v čistom HTML, CSS a JavaScripte bez externých frameworkov a knižníc. Po každom kroku počkaj na kontrolu.
