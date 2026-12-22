/**
 * Berättande text per valpkort: vad som händer fysiskt och psykiskt, och vad man kan förvänta sig
 * just nu. Texterna är allmän vägledning och beskriver typiska förlopp – varje valp utvecklas i sin
 * egen takt, och rasen och storleken påverkar tidpunkterna. {name} ersätts med hundens namn.
 *
 * Fakta bygger på samma källor som valpguiden (SKK, Purdue, AKC, Royal Canin). Siffror som varierar
 * mycket mellan individer är formulerade med "ofta", "ungefär" eller "många".
 */

export interface StorySection {
  heading: string;
  text: string;
}

export interface Story {
  /** Inledande stycke utan rubrik. */
  lead: string;
  sections: StorySection[];
}

export const STORIES: Record<string, Story> = {
  before: {
    lead: '{name} är fortfarande hos uppfödaren, och det är precis där en liten valp ska vara. De första veckorna är en av de viktigaste delarna av hela hundlivet, även om du inte är med.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Valpar föds döva och blinda. Ögonen öppnas efter ungefär två veckor och hörseln kommer ungefär samtidigt. Därefter går det fort: de börjar gå, leka och börja äta fast föda vid ungefär 4–5 veckor, medan mamman gradvis minskar digivningen.',
      },
      {
        heading: 'Hjärnan',
        text: 'Från ungefär tre veckor börjar socialiseringsperioden. Då lär sig valpen vad som är normalt: människor, ljud, underlag och olika sorters hantering. Syskonen och mamman lär den också att leka och att inte bita för hårt – det kallas bitinhibition.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'En seriös uppfödare låter valparna möta vardagsljud och många olika människor, och hanterar dem varje dag. När {name} flyttar till dig, tidigast vid 8 veckor, tar du över det arbetet – och då är det en fördel om grunden redan är lagd.',
      },
    ],
  },

  w8: {
    lead: 'Idag är {name} 8 veckor, och allt är nytt: ny doft, nya ljud, nya människor – och inga syskon att ligga bredvid. Det är helt normalt om första tiden känns både härlig och lite omtumlande.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'En åtta veckor gammal valp har små reserver. Blåsan rymmer lite, så {name} behöver ut ofta – efter sömn, efter måltider och efter lek. Valpen sover ofta 18–20 timmar per dygn, och sömnen är inte lyx utan en förutsättning för att kroppen och hjärnan ska utvecklas.',
      },
      {
        heading: 'Hjärnan',
        text: 'Valpar går ungefär nu in i en period då de är extra känsliga för skrämmande upplevelser. En enda stor och obehaglig händelse kan sätta sig. Därför spelar lugna, positiva intryck stor roll, utan att forcera något.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Räkna med olyckor inomhus, gnäll första nätterna och att valpen följer dig överallt. Det är inte olydnad – {name} saknar syskonen och är helt inställd på att hålla sig nära trygghet. Korta pass av vila, lek och rastning, och förutsägbara rutiner, är det som hjälper mest.',
      },
    ],
  },

  w9: {
    lead: 'Nu har {name} bott hos dig i någon vecka, och mycket börjar sätta sig. Valpen vet var vattenskålen står, känner igen din röst och kanske sin första lilla rutin.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Motoriken blir stadigare och valpen springer, studsar och trillar lite mindre. Aptiten är oftast god. Mjölktänderna, 28 stycken, är på plats och är vassa – de känner du av när {name} leker.',
      },
      {
        heading: 'Hjärnan',
        text: 'Hjärnan tar in nya saker snabbt, både bra och dåligt. Valpen börjar koppla ihop saker: matskålen betyder mat, ytterdörren betyder ofta promenad. Därför blir rutiner, som samma tider och samma ord, ett stort stöd.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Många valpar sover bättre nu, men kan fortfarande vara pigga och spralliga i korta pass, ofta på kvällen. Det är vanligt att valpen blir överdrivet vild när den är trött – hjälp {name} att varva ned i stället för att leka vidare.',
      },
    ],
  },

  w10: {
    lead: 'Vid 10 veckor har {name} blivit en liten upptäcktsresande. Det är en tid då mycket går fort, och du kanske märker att nyfikenheten blandas med småskygga stunder.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Valpen växer snabbt och kan se ut att ha vuxit över en helg. Kroppen och benen följer inte alltid samma takt, så {name} kan se lite klumpig ut. Blåsan och tarmen fungerar bättre och bättre, men valpen behöver fortfarande ut ofta.',
      },
      {
        heading: 'Hjärnan',
        text: 'Den första känsliga rädsleperioden infaller ofta ungefär vid 8–10 veckor. Om {name} plötsligt backar för något som var okej igår är det vanligt. Ta det lugnt, låt valpen titta på avstånd och belöna nyfikenheten, utan att pressa.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Valpen börjar upptäcka sin omvärld med både nos och mun. Det betyder att skor, kablar och sladdar är intressanta. Förbered hemmet, och byt ut det som inte får tuggas mot något som får det.',
      },
    ],
  },

  w11: {
    lead: 'Nu märker du att {name} har blivit mer kraftfull i leken. Munnen används till allt – och det är en del av hur en valp utforskar och lär sig.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Valpen är starkare och snabbare än för några veckor sedan. Tuggbehovet ökar, eftersom mjölktänderna snart ska bytas. Det är normalt att {name} sablar i sig allt som går att få tag i.',
      },
      {
        heading: 'Hjärnan',
        text: 'Valpar lär sig lek och gränser av varandra. Hemma är det din uppgift att visa vad som är okej. Avbryt leken lugnt när det blir för hårt, ge något annat att tugga på och återuppta när valpen lugnat sig.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Nafsande händer, fötter och kläder är det vanligaste klagomålet vid den här åldern, och det går över med tålamod och konsekvens. Tänk att {name} inte är dum – den är liten och undersöker världen med munnen.',
      },
    ],
  },

  w12: {
    lead: '12 veckor är en milstolpe. {name} är inte längre en nyfödd bebis utan en liten hund med personlighet, och många börjar nu se hur den vuxna hunden kan komma att bli.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Många valpar börjar tappa de första mjölktänderna någon gång mellan 12 och 16 veckor, ofta framtänderna först. Du kan hitta små tänder på golvet, eller inte alls, eftersom valpen ofta sväljer dem. Det är helt ofarligt.',
      },
      {
        heading: 'Hjärnan',
        text: 'Den allra känsligaste socialiseringsperioden går mot sitt slut, ungefär vid 12–14 veckor. Det som {name} har mött hittills präglar hur trygg valpen blir. Fortsätt möta nya miljöer, människor och ljud i lugn takt, och avsluta alltid medan det är roligt.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Andra vaccinationen ges enligt SKK vid ungefär 12 veckor, och efter det kan valpen i regel möta fler platser och hundar – fråga veterinären vad som gäller för just din valp.',
      },
    ],
  },

  w13: {
    lead: 'Vid 13 veckor är {name} en kvick liten person som vill vara med på allt. Världen har blivit större, och med den kommer nya intryck, vilket är både spännande och ibland lite mycket.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Tandbytet pågår hos många nu. Tandköttet kan vara ömt och valpen kan vilja tugga ännu mer än vanligt. Kalla tuggsaker kan kännas skönt. Kroppen växer, och valpen kan vara ganska knotig.',
      },
      {
        heading: 'Hjärnan',
        text: 'Valpen är nu bättre på att koncentrera sig några minuter i taget. Korta, glada träningspass fungerar fint. {name} börjar också förstå mer av ditt kroppsspråk och dina rutiner.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Det är vanligt att sinnena blir skarpare och valpen reagerar på ljud som den tidigare inte brydde sig om. Bemöt det lugnt och belöna nyfikenhet. Fortsätt träffa nya människor och lugna hundar.',
      },
    ],
  },

  w14: {
    lead: 'Nu har {name} blivit mer självgående, och det är en bra tid att öva på att vara ensam några minuter åt gången – innan det blir ett problem.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Valpen kan hålla sig längre mellan rastningarna. En vanlig tumregel är att en valp klarar ungefär en timme per levnadsmånad, men det varierar. Nattsömnen blir ofta mer sammanhängande hos många valpar.',
      },
      {
        heading: 'Hjärnan',
        text: 'Hunden är ett flockdjur och att vara ensam är något som måste läras. Börja med några sekunder och bygg upp gradvis, så att {name} får uppleva att du alltid kommer tillbaka. Gör avsked och hemkomst odramatiska.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Gnäll när du går är vanligt i början. Det går över med övning. Se till att {name} har fått rastning, mat och motion innan du går – en trött och mätt valp har lättare att slappna av.',
      },
    ],
  },

  w15: {
    lead: 'Vid 15 veckor ger du {name} fler vuxna färdigheter: att gå i koppel, vara nära dig och sätta pris på att titta på dig ute.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Kroppen växer fortfarande snabbt, och valpen blir starkare i nacke och rygg. Det är därför bra med en sele som sitter bra, och lugna promenader som inte belastar lederna för mycket.',
      },
      {
        heading: 'Hjärnan',
        text: 'Valpen kan nu hålla fokus längre och lär sig snabbare. Ögonkontakt, namn och att gå nära är lätta att träna in när du belönar rätt sak i rätt ögonblick. Stressa inte – korta, roliga pass räcker långt.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Det är vanligt att valpen drar i kopplet eller stannar mitt i promenaden. Det är normalt. Gör promenaden till ett äventyr: byt riktning, belöna när {name} är nära dig, och låt valpen nosa.',
      },
    ],
  },

  w16: {
    lead: '16 veckor – fyra månader! Valpen har kommit långt, och nu börjar det hända mer i munnen. Tandbytet är i full gång hos många.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Hörntänderna byts ofta ungefär mellan 16 och 20 veckor, därefter kommer kindtänderna. Tandköttet kan vara ömt och andedräkten kan förändras tillfälligt. Valpen kan också dregla mer och tugga på allt.',
      },
      {
        heading: 'Hjärnan',
        text: 'Mycket av det {name} gör nu handlar om att testa. Valpen börjar bli lite mer självsäker, och ibland lite vågad. Det är en del av att växa upp, inte ett tecken på att något är fel.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Ge tuggsaker som är gjorda för valpar och byt ut det som är fel mot något som är rätt. Försäkringen bör vara tecknad innan valpen har fyllt fyra månader enligt SKK, så kolla upp den nu om du inte redan gjort det.',
      },
    ],
  },

  w17: {
    lead: '{name} är nu 17 veckor och går ofta in i en växtperiod. Kroppen och benen växer inte alltid i samma takt, så valpen kan se lite lång och klumpig ut. Samtidigt blir {name} säkrare på sig själv och vill se sig omkring mer.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Skelettet växer snabbt medan musklerna och koordinationen hänger efter, och därför kan {name} snubbla över sina egna tassar. Tandbytet pågår hos många nu, och valpen vill gärna tugga och gnaga. Håll promenaderna lugna och undvik många hopp och trappor medan kroppen växer.',
      },
      {
        heading: 'Hjärnan',
        text: 'Valpen blir modigare och går längre bort från dig för att undersöka saker. Samtidigt kan det som fungerade igår kännas lite valfritt idag: inkallningen blir långsammare och ett "sitt" kan följas av en paus. Det betyder oftast inte att {name} har glömt, utan att hjärnan prioriterar om bland alla nya intryck.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Räkna med en valp som både vill utforska och behöver mycket vila. Är {name} plötsligt vild eller svår att nå beror det ofta på trötthet. Fortsätt träna kort, lekfullt och med mycket belöning, och ge tuggsaker och enkla nos- och problemlösningsleksaker.',
      },
    ],
  },

  w18: {
    lead: 'Nu är {name} 18 veckor. Valpen är starkare, mer kroppssäker och mer samarbetsvillig – en bra tid att öva på vardagens vård.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Muskler och balans utvecklas, och valpen orkar mer. Tandbytet fortsätter, så tuggsaker är fortfarande en bra investering. Kroppen behöver ändå mycket vila för att växa, så korta aktivitetspass varvas med riktig sömn.',
      },
      {
        heading: 'Hjärnan',
        text: 'Valpen är nu bättre på att ta emot hantering när den är van, och det är lättare att träna in saker som kloklippning, borstning och undersökning av öron och mun. Gör det i korta stunder och belöna ofta.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Det är normalt att {name} protesterar mot något nytt vid hantering. Ta det i små steg och avbryt innan valpen blir stressad. Att öva vård nu gör livet enklare hos veterinär och hos trimmaren senare.',
      },
    ],
  },

  w19: {
    lead: 'Vid 19 veckor ser du kanske glimtar av vad som kommer: en lite mer självständig unghund som testar gränser. Det är början på tonårstiden, och den är lättare att ta med tålamod.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Kroppen växer ofta i skov. En period kan valpen verka lång och smal, nästa period fyller den ut. Tandbytet pågår fortfarande. Håll koll på vikten och på att {name} inte blir för rund av träningsgodis.',
      },
      {
        heading: 'Hjärnan',
        text: 'Hjärnan förändras mycket under de kommande månaderna. Valpen kan bli distraherad, glömma inövade saker och ibland bete sig som att den aldrig hört ordet "sitt". Det är inte olydnad, utan hjärnan som omorganiserar sig.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Gå tillbaka till enklare nivåer vid behov, belöna det du vill se mer av och var tydlig och lugn. Fortsätt med korta pass och lek – det är nu grunden läggs för vuxenlivet.',
      },
    ],
  },

  w20: {
    lead: 'Fem månader snart! {name} har blivit duktig på mycket, och nu är det dags att göra inkallningen riktigt pålitlig, innan den blir svårare med åldern.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Valpen är mer uthållig och rör sig säkrare. De flesta har nu börjat byta kindtänder. Det är fortfarande viktigt med återhämtning – en valp som sover bra mår bra.',
      },
      {
        heading: 'Hjärnan',
        text: 'Valpen börjar utforska längre bort och är mindre rädd för att lämna dig ur sikte. Det betyder att inkallningen betyder mer: träna på många platser, belöna stort och kalla inte på {name} när du vet att valpen inte kommer.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Använd gärna lång lina utomhus tills inkallningen sitter, även om det går bra. Då kan valpen inte lära sig att ignorera dig. Se varje lyckad inkallning som något att fira.',
      },
    ],
  },

  w21: {
    lead: 'Det här är veckan för impulskontroll: att vänta, att inte rusa, att ta det lugnt. {name} är nu mogen nog att börja lära sig det på riktigt.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Valpen är starkare och kan dra mer i kopplet. Därför är det bra att träna lugn vid dörrar, bilen och matskålen medan hunden fortfarande är hanterbar i storlek och styrka.',
      },
      {
        heading: 'Hjärnan',
        text: 'Impulskontroll är något som mognar med tiden. Valpen kan klara korta stunder av att vänta nu, men behöver hjälp och belöning. Inget går fort, men små framsteg varje vecka räknas.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Det är vanligt att valpen testar dig, ibland med tydlig glimt i ögat. Var konsekvent. Belöna lugn, vänta in {name} och undvik att skälla ut – en trött och frustrerad valp lär sig inte bäst.',
      },
    ],
  },

  w22: {
    lead: 'Mitt i all energi behöver {name} återhämtning. Veckan handlar om vila, lugn och att inte göra för mycket.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Tillväxten fortsätter och kroppen behöver tid att bygga muskler och skelett. Sömn är då inte bortkastad tid. Valpar behöver fortfarande mycket sömn även vid fem månader, ofta mer än man tror.',
      },
      {
        heading: 'Hjärnan',
        text: 'En trött valp kan se ut som en uppvarvad valp. Den blir vild, nafsig och svår att nå. Det ser ut som att valpen vill ha mer, men oftast behöver den lugn och en plats att slappna av på.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Lägg in regelbundna vilopauser, gärna i en lugn vrå eller box. Hjälp {name} att varva ned genom att minska aktiviteten, ge något att tugga på och dämpa ljuset. Det blir lättare för hela familjen.',
      },
    ],
  },

  w23: {
    lead: 'Vid 23 veckor har {name} blivit en riktig vardagshund. Nu är det dags att träna det vanliga livet: caféer, stan, kollektivtrafik och besök.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Valpen är mer samlad och orkar fler timmar av en aktiv dag. Fortfarande gäller att motion ska byggas upp gradvis och att långa, hårda pass hör hemma i vuxenlivet.',
      },
      {
        heading: 'Hjärnan',
        text: 'Valpen är bättre på att hantera nya miljöer och har ofta lättare att ta saker med ro. Du kan fortfarande se tillfälliga rädslor för något ovant – bemöt dem lugnt, ge valpen tid och belöna modet.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Träna {name} i lugn och ro bland folk, på olika underlag och med olika distraktioner. Korta, positiva exempel är mer värda än långa utflykter som blir för mycket.',
      },
    ],
  },

  w24: {
    lead: 'Valpen kan nu tänka mer själv och löser små problem, vilket gör det här till en perfekt tid för hjärngymnastik. Nästan ett halvår – tiden går fort!',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Kroppen fortsätter förändras. Många har nu bytt de flesta tänder, och tuggbehovet minskar lite. Hos många raser fylls kroppen ut, men tillväxttakten varierar stort mellan raser och individer.',
      },
      {
        heading: 'Hjärnan',
        text: 'Valpen kan lösa enkla uppgifter, som att hitta godis, öppna en lucka eller lära sig ett nytt trick. Mental aktivering tröttar ofta mer än fysisk motion. Det passar utmärkt när kroppen ännu inte ska belastas för mycket.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Prova nosarbete, gömma godis, söklekar och enkla tricks. {name} får stöta på små framgångar, vilket stärker självförtroendet. Avsluta passen medan valpen fortfarande är glad.',
      },
    ],
  },

  w25: {
    lead: '{name} närmar sig ett halvår. Det som började som en liten kulle har blivit en egen individ, och nu närmar sig tonårstiden på riktigt.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Tandbytet är oftast i stort sett klart vid ungefär sex månader, och en vuxen hund har 42 tänder. Tikar kan få sitt första löp i den här åldern eller senare – det varierar mycket mellan raser och individer. Hormoner börjar spela en roll.',
      },
      {
        heading: 'Hjärnan',
        text: 'Valpen kan bli mer självständig och mer intresserad av omgivningen än av dig. Det kallas ibland "tonårsdöva" – hunden hör, men väljer att prioritera annat. Det är en normal fas.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Håll fast vid rutiner och regler, och var tålmodig. Fortsätt träna och belöna det du vill ha. Efter halvåret får du ofta en period då {name} både är mer kapabel och mer utmanande – båda delarna hör ihop.',
      },
    ],
  },

  m6: {
    lead: 'Sex månader! {name} är inte längre en liten valp men inte heller vuxen. Välkommen till unghundstiden, som kan vara både härlig och utmanande.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Tänderna är oftast klara. Kroppen växer fortfarande, men takten varierar: små raser närmar sig sin fulla storlek, medan större fortsätter länge. Många tikar får sitt första löp mellan 6 och 12 månader, ibland senare. Hanar börjar ofta lyfta benet och kan få mer intresse för dofter.',
      },
      {
        heading: 'Hjärnan',
        text: 'Hormoner och hjärnans omstrukturering påverkar humöret. Du kan se en hund som är mer rädd, mer envis eller mer distraherad. Många hundar går också igenom en andra känslig period någon gång mellan ungefär 6 och 14 månader.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Det är inte ovanligt att allt som du tyckte att {name} kunde "försvinner" ibland. Fortsätt med träning på enklare nivå, tydliga regler och mycket tålamod. Det går över.',
      },
    ],
  },

  m7: {
    lead: '7 månader är tonårstid på riktigt. {name} testar, utforskar och är ibland lite för självsäker, men det är ofta så det ser ut när en hund växer upp.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Kroppen ser ofta mer vuxen ut, men skelettet och musklerna är fortfarande under utveckling. Därför är det bra att bygga upp motionen gradvis och undvika hårda, upprepade belastningar.',
      },
      {
        heading: 'Hjärnan',
        text: 'Impulserna är starkare än självkontrollen. Det betyder att {name} kan veta vad du menar men ändå göra något annat. Det är en del av att vara tonåring – hjärnan är fortfarande under mognad.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Håll rutinerna, träna det viktiga om och om igen och var uthållig. Belöna goda val, och se till att {name} får tillräckligt med vila och lugn mellan aktiviteterna.',
      },
    ],
  },

  m8: {
    lead: 'Vid åtta månader är hormonerna ofta tydliga, och {name} vill gärna visa vem den är. Du kanske märker mer självständighet, och ibland mer envishet.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Könsmognaden kommer för många vid den här åldern. Hos tikar kan löpet komma och gå, och hos hanar kan markeringsbeteendet öka. Kroppen blir mer proportionerlig, men många raser växer fortfarande.',
      },
      {
        heading: 'Hjärnan',
        text: 'Valpen kan vara mer intresserad av dofter och andra hundar än av dig. Det betyder att inkallning och uppmärksamhet kan behöva övas om och bli ännu viktigare. Frågor om kastrering är något att diskutera med veterinären – inget du behöver bestämma nu.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Se tonårstiden som en fas. Fortsätt belöna lugn och samarbete, och undvik att tappa tålamodet. Hunden kommer ur den här perioden, och då har du lagt en bra grund.',
      },
    ],
  },

  m9: {
    lead: 'Nu börjar {name} växa in i sin kropp. Hunden är fortfarande ung, men det som såg klumpigt ut för några månader sedan blir mer harmoniskt.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Hos små och medelstora raser är mycket av tillväxten klar. Större raser fortsätter att fylla ut och bygga muskler. Det är därför viktigt att anpassa motion och foder efter rasens storlek och att inte öka belastningen för snabbt.',
      },
      {
        heading: 'Hjärnan',
        text: 'Många hundar blir mer stabila och förutsägbara. Koncentrationen räcker längre och det går att träna mer avancerade moment. Rädslor kan ändå dyka upp helt plötsligt, och det är normalt.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Nu kan det vara dags att utmana {name} lite mer: nya platser, nya aktiviteter och ny träning. Bygg på det som fungerar och fortsätt belöna ofta.',
      },
    ],
  },

  m10: {
    lead: 'Tio månader. {name} är en ung hund som ofta börjar bli mer stabil, även om det fortfarande kommer dagar då allt går bakåt.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Kroppen är nästan färdigväxt hos många raser, men musklerna fortsätter byggas upp. Det är en bra tid för jämn motion och för att hålla vikten på en lagom nivå.',
      },
      {
        heading: 'Hjärnan',
        text: 'Hunden kan hantera mer, men självkontrollen är fortfarande under utveckling. Den kan vara lite i obalans, till exempel överdrivet glad eller överdrivet försiktig. Fortsätt träna lugn, och låt {name} få vila.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Träna på olika miljöer så att det som fungerar hemma också fungerar ute. Att generalisera, alltså att göra samma sak på nya platser, är något hundar behöver öva på mycket.',
      },
    ],
  },

  m11: {
    lead: 'Snart ett år! Det är en bra tid att se tillbaka på hur långt {name} har kommit sedan första dagen hemma.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Hos många raser är kroppen i det närmaste färdigutvecklad, men större raser växer ofta längre. Vid ungefär ett års ålder rekommenderar SKK en ny vaccination – fråga veterinären.',
      },
      {
        heading: 'Hjärnan',
        text: 'Många hundar visar nu en större mognad, men hjärnan fortsätter att utvecklas flera år. Förvänta dig inte att en ettåring ska vara färdig. Fortsätt vara tydlig, positiv och tålmodig.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Det är en bra tid att fundera på vad du och {name} vill göra tillsammans: kurser, aktiviteter eller hundsport. Hunden har gott om energi och mycket att ge.',
      },
    ],
  },

  m12: {
    lead: 'Grattis, {name} fyller ett år! Det första hundåret är ett av de mest händelserika, och nu går du från att ha en valp till att ha en ung vuxen hund.',
    sections: [
      {
        heading: 'Kroppen',
        text: 'Små och medelstora raser är oftast fullvuxna. Större raser växer ofta i ytterligare några månader, jättestora upp till ungefär två år. Fråga veterinären om rätt foder och när det är dags att byta till vuxenfoder.',
      },
      {
        heading: 'Hjärnan',
        text: 'Hunden kan fortfarande ha tonårsdagar, men de blir oftast färre. Mognaden fortsätter under hela andra levnadsåret, och många blir tydligt lugnare vid två till tre års ålder.',
      },
      {
        heading: 'Det här kan du förvänta dig',
        text: 'Du har lagt grunden, och det du övat på nu bär i många år. Fortsätt med träning, aktivering och trygga rutiner – och fira att ni klarat valptiden tillsammans.',
      },
    ],
  },
};
