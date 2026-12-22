import type { GuidePhase } from '../utils/dogAge';
import type { BreedGroup, SizeGroup } from '../types/dog';

/**
 * Valpguidens innehåll. Texterna är allmän vägledning, inte veterinärråd.
 * {name} ersätts med hundens namn.
 *
 * Underlag (se SOURCES längst ned): SKK "Välkommen valp", Purdue Canine Welfare Science Center,
 * AKC, Royal Canin Sverige. Det som varierar mellan individer är formulerat med "ofta" / "ungefär".
 */

export interface GuideCard {
  id: string;
  /** Kort tidsetikett i listan, t.ex. "Vecka 9". */
  period: string;
  theme: string;
  intro: string;
  development: Item[];
  think: Item[];
  health: Item[];
  training: Item[];
}

/** En punkt som bara gäller vissa storleksgrupper. Vanliga strängar gäller alla hundar. */
export type Item = string | { text: string; sizes: SizeGroup[] };

/** Markerar en punkt som bara ska visas för vissa storleksgrupper. */
export function sized(sizes: SizeGroup[], text: string): Item {
  return { text, sizes };
}

/** Behåller de punkter som gäller för storleksgruppen, som vanlig text. */
export function itemsForSize(items: Item[], size: SizeGroup): string[] {
  const out: string[] = [];
  for (const item of items) {
    if (typeof item === 'string') out.push(item);
    else if (item.sizes.includes(size)) out.push(item.text);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Kort
// ---------------------------------------------------------------------------

const BEFORE: GuideCard = {
  id: 'before',
  period: 'Före 8 veckor',
  theme: 'Hemma hos uppfödaren',
  intro:
    '{name} är fortfarande liten och bor troligen kvar hos uppfödaren. En valp får inte lämna uppfödaren förrän den har fyllt 8 veckor – tills dess lär den sig mycket av mamman och syskonen.',
  development: [
    'Socialiseringsperioden pågår från ungefär 3 veckors ålder. Det uppfödaren låter valpen uppleva nu spelar stor roll för hur trygg hunden blir.',
  ],
  think: [
    'Valpen ska vara id-märkt (chip) när du hämtar hem den. Fråga uppfödaren om märkning, vaccinationsbevis och foderlista.',
    'Förbered hemmet: valpgrind, sovplats nära din säng, tuggleksaker och sådant som går sönder undanflyttat.',
    'Fråga vilket foder valpen är van vid – byt inte i onödan.',
  ],
  health: [
    'Grundvaccinationen ges oftast av uppfödaren vid cirka 8 veckor. Be om vaccinationsbeviset.',
    'Välj försäkring i förväg – SKK rekommenderar att teckna den helst samma dag som valpen kommer hem.',
  ],
  training: ['Inget behöver tränas än – gör hemkomsten lugn och trygg.'],
};

const WEEKLY: GuideCard[] = [
  {
    id: 'w8',
    period: 'Vecka 8',
    theme: 'Välkommen hem',
    intro:
      '{name} är nu 8 veckor och har just flyttat hemifrån. Allt är nytt – dofter, ljud, människor. Utvecklingen sker i full fart, men det viktigaste nu är trygghet och mycket vila.',
    development: [
      'Socialiseringsperioden pågår (från ungefär 3 veckor till 12–16 veckor). Det {name} upplever nu och de närmaste veckorna formar hur trygg hunden blir som vuxen.',
      'Runt 8 veckor kan en känslig period börja, då valpen lättare blir rädd. Hur tydligt det syns varierar mellan valpar – håll upplevelserna lugna och positiva.',
    ],
    think: [
      'Valpen ska vara id-märkt när du hämtar hem den. Gör ägaranmälan hos SKK (mittskk.se, mobilt BankID) och kontrollera att hunden är registrerad i Jordbruksverkets hundregister.',
      'Teckna försäkring helst samma dag som valpen kommer hem.',
      'Låt {name} vänja sig vid familjen innan fler personer får hälsa.',
      'Låt valpen sova nära din säng så att du märker när den behöver ut. Väck aldrig en sovande valp.',
      'Följ uppfödarens foderlista och byt inte foder i onödan. Fyra måltider per dag är vanligt vid den här åldern.',
    ],
    health: [
      'Första vaccinationen ges oftast av uppfödaren vid cirka 8 veckor. Nästa dos är vid 12 veckor.',
      'Det är vanligt att boka en första kontroll hos veterinär. Normal kroppstemperatur hos hund är 38–39 grader.',
    ],
    training: [
      'Rumsrenhet: ta ut valpen direkt efter sömn, mat och lek. Beröm när det går rätt – straffa aldrig olyckor inomhus.',
      'Låt {name} lära sig sitt namn med godis och en vänlig röst.',
    ],
  },
  {
    id: 'w9',
    period: 'Vecka 9',
    theme: 'Trygghet och rutiner',
    intro:
      '{name} är nu 9 veckor och börjar känna sig hemma. Nu byggs rutinerna som ger trygghet: mat, sömn och rastning på ungefär samma tider.',
    development: [
      'Valpar sover mycket – ofta större delen av dygnet – och behöver vila mellan de aktiva stunderna.',
      'Hjärnan lär sig snabbt av allt som händer, både bra och dåligt. Därför spelar lugna, positiva upplevelser stor roll.',
    ],
    think: [
      'Försök hålla ungefär samma tider för mat, rastning och sömn. Under fliken Mönster ser du hur {name}s dygn faktiskt ser ut.',
      'Korta stunder är bättre än långa. Avsluta när valpen blir trött eller okoncentrerad.',
      'Följ foderlistan och ändra inte foder i onödan – valpmagen är känslig.',
    ],
    health: [
      'Kontrollera regelbundet vikt, tänder, öron och tassar. Kontakta veterinär om magen är lös i flera dagar eller valpen verkar slö, kräks eller inte vill äta.',
    ],
    training: [
      'Träna kort (1–3 minuter): namn, ögonkontakt och sitt med godis.',
      'Vänj {name} vid hantering – titta på tassar, öron och tänder och ta på kroppen försiktigt.',
    ],
  },
  {
    id: 'w10',
    period: 'Vecka 10',
    theme: 'Utforska världen',
    intro:
      '{name} är nu 10 veckor och nyfiken på det mesta. Mitt i socialiseringsperioden är det nu rätt tid att visa världen – i valpens egen takt.',
    development: [
      'Många korta, positiva upplevelser under socialiseringsperioden ger oftast en tryggare vuxen hund.',
      'Valpar undersöker med nos och mun. Att allt ska smakas på är normalt.',
    ],
    think: [
      'Låt {name} möta olika miljöer: trappor, hiss, bil, buss, tåg, trafik och stadsmiljö (SKK). Låt valpen titta och nosa i sin egen takt.',
      'Blir valpen rädd: gå lugnt därifrån och försök igen senare med större avstånd.',
      'Variera människorna valpen möter – barn, äldre, människor med hatt, paraply eller kryckor – men lugnt och en i taget.',
    ],
    health: [
      'Fråga veterinären hur ni gör med promenader och möten med okända hundar innan vaccinationerna är klara. Många bär valpen eller håller sig till platser med få hundar.',
    ],
    training: [
      'Lär {name} att ta godis mjukt och att byta en tuggsak mot något bättre.',
      'Håll sällskapsträningen kort och rolig.',
    ],
  },
  {
    id: 'w11',
    period: 'Vecka 11',
    theme: 'Munnen och nafsandet',
    intro:
      '{name} är nu 11 veckor och använder munnen till allt: lek, utforskande och kommunikation. Nafsandet är normalt – nu är det dags att lära vad som är okej.',
    development: [
      'Valpar lär sig hur hårt de får nafsa genom lek. Nafsande är inget tecken på att valpen är dåligt uppfostrad.',
    ],
    think: [
      'Byt ut det {name} får tugga på: ha tuggleksaker nära när händer eller kläder blir mål.',
      'Avsluta leken lugnt när den blir för hård – res dig upp eller ge en tuggsak i stället för att skrika.',
      'En övertrött valp blir ofta mer nafsig. Ge vila.',
    ],
    health: [
      'Håll farliga saker utom räckhåll: elkablar, rengöringsmedel, choklad, druvor och russin, xylitol (sötningsmedel), mediciner och råttgift. Vid råttgift ska du direkt till veterinär och inte framkalla kräkning själv (SKK).',
    ],
    training: [
      'Lär ”ge” och ”släpp” genom byten.',
      'Leka med leksaker – inte med händerna.',
    ],
  },
  {
    id: 'w12',
    period: 'Vecka 12',
    theme: 'Andra vaccinationen',
    intro:
      '{name} är nu 12 veckor. Ofta är det nu det är dags för nästa vaccination. Valpen blir mer självgående och har mer energi, men sover fortfarande mycket.',
    development: [
      'Koordinationen blir bättre – mer spring och lek, men fortfarande mycket sömn.',
    ],
    think: [
      'SKK rekommenderar valpkurs eller kurs i vardagslydnad. Kolla kursens krav på vaccination.',
      'Fortsätt med korta, trevliga möten med människor och miljöer.',
    ],
    health: [
      'Andra vaccinationen ges enligt SKK vid cirka 12 veckor (valpsjuka, hepatit och parvovirus, ofta även kennelhosta). Därefter vaccineras hunden igen vid cirka ett år.',
      'Fråga veterinären när {name} kan träffa okända hundar och besöka hundtäta platser.',
    ],
    training: [
      'Börja träna inkallning redan nu (SKK). Gör det till en fest, och kalla aldrig på valpen för att göra något tråkigt.',
    ],
  },
  {
    id: 'w13',
    period: 'Vecka 13',
    theme: 'Nya miljöer',
    intro:
      '{name} är nu 13 veckor. Socialiseringsperioden börjar närma sig sitt slut (den tar slut någonstans mellan 12 och 16 veckor), så nu är det extra värdefullt att möta världen.',
    development: [
      'Efter socialiseringsperioden blir många valpar mer försiktiga inför nya saker. Det {name} vant sig vid nu blir oftast lättare att acceptera senare.',
    ],
    think: [
      'Gör en lista över vad {name} ännu inte mött – cyklar, barnvagnar, paraplyer, höga ljud, olika underlag – och bocka av under veckan.',
      'Hellre tre lugna möten än ett som överväldigar.',
    ],
    health: [
      'Kontrollera vikten. Håll valpen slank – du ska kunna känna revbenen under lite hull. Övervikt som valp kan ge problem med leder senare.',
    ],
    training: [
      'Öva att vänta, sitta och komma när du kallar – både inomhus och på nya platser.',
    ],
  },
  {
    id: 'w14',
    period: 'Vecka 14',
    theme: 'Att vara ensam',
    intro:
      '{name} är nu 14 veckor. Valpen har mer uthållighet, men behöver också lära sig att vara ensam – lite i taget.',
    development: [
      'Mer energi och koncentration, men sömnbehovet är fortfarande stort.',
    ],
    think: [
      'Träna ensamvaro i små steg: börja med några sekunder i ett annat rum och öka gradvis. Gör avsked och hemkomst odramatiska.',
      'Ge något att sysselsätta sig med, till exempel ett tuggben eller en matleksak, och se till att valpen är rastad och trött.',
    ],
    health: [
      'Börja vänja {name} vid tandborstning (SKK rekommenderar regelbunden tandborstning). Använd tandkräm för hund – aldrig för människor.',
    ],
    training: [
      'Rumsrenhet: många valpar klarar ett par timmar mellan rastningar nu. Öka tiden gradvis och belöna utomhus.',
    ],
  },
  {
    id: 'w15',
    period: 'Vecka 15',
    theme: 'Koppel och kontakt',
    intro:
      '{name} är nu 15 veckor och blir allt mer självgående. Nu är det en bra tid att lära sig gå i koppel och hålla kontakten ute.',
    development: [
      'Valpen testar mer och blir lättare distraherad av omgivningen.',
    ],
    think: [
      'Vänj {name} vid sele och koppel inomhus först. Börja sedan med korta, lugna promenader.',
      'Dra inte i kopplet: stanna eller byt riktning, och belöna när kopplet är slakt.',
    ],
    health: [
      'Sök igenom valpen efter fästingar dagligen under fästingsäsong och ta bort dem snabbt (SKK).',
    ],
    training: [
      'Kontaktövning: belöna varje gång {name} tittar upp på dig, först hemma och sedan ute.',
    ],
  },
  {
    id: 'w16',
    period: 'Vecka 16',
    theme: 'Tandbytet börjar',
    intro:
      '{name} är nu 16 veckor, ungefär 4 månader. Valpar börjar ofta byta tänder runt den här åldern – det betyder tuggbehov och ibland ömt tandkött.',
    development: [
      'Mjölktänderna byts ut mot de permanenta tänderna under de kommande månaderna. Det är oftast klart vid ungefär 6–7 månaders ålder.',
      'Tandköttet kan svullna och blöda lite när en tand lossnar (SKK).',
    ],
    think: [
      'Ge extra tuggleksaker som är lämpliga för valpar – tuggbehovet ökar nu.',
      'Försäkringen bör vara tecknad innan valpen fyllt 4 månader (SKK).',
    ],
    health: [
      'Om en ny tand växer fram bredvid en mjölktand som sitter kvar, kontakta veterinären – det är särskilt vanligt hos små raser.',
    ],
    training: [
      'Lär {name} vad som får tuggas på, och byt ut det som är fel mot något som är rätt.',
    ],
  },
  {
    id: 'w17',
    period: 'Vecka 17',
    theme: 'Växtspurt',
    intro:
      '{name} är nu 17 veckor och växer ofta i skov. Valpen kan se lite klumpig ut – benen och kroppen växer inte alltid i samma takt.',
    development: [
      'Skelettet växer snabbt. Muskler och koordination hänger inte alltid med.',
    ],
    think: [
      'Anpassa foderportionen efter vikt och form enligt foderförpackningen eller veterinären. Håll valpen slank.',
      'Håll promenaderna lugna. Undvik upprepade hopp och trappor medan valpen växer – vänta med trappor tills koordinationen är bättre.',
    ],
    health: [
      sized(['large', 'giant'], 'Stora raser behöver valpfoder för stora raser. Det är anpassat efter deras tillväxt, särskilt mängden kalcium.'),
      sized(['small', 'medium'], 'Välj ett fullvärdigt valpfoder och mät portionerna – extra kalorier och godis gör att valpen lätt blir för rund, vilket belastar lederna.'),
    ],
    training: [
      'Fortsätt med korta pass. Lek är träning – och de första månaderna bör mest vara lek (SKK).',
    ],
  },
  {
    id: 'w18',
    period: 'Vecka 18',
    theme: 'Hantering och vård',
    intro:
      '{name} är nu 18 veckor och mer kroppssäker. Det är en bra tid att öva på det som kommer att hända hela livet: borsta, klippa klor och undersöka.',
    development: [
      'Valpen är starkare och orkar mer, men behöver fortfarande mycket vila för att växa.',
    ],
    think: [
      'Öva kloklippning, borstning och att titta i öron och mun – korta stunder med belöning.',
      'Vänj {name} vid att bli torkad, kramad och lyft – lugnt och utan att tvinga.',
    ],
    health: [
      'Avmaskning ska göras enligt rekommendation – rådgör med veterinären (SKK).',
    ],
    training: [
      'Fortsätt med inkallning och kontakt, nu på fler platser och med fler distraktioner.',
    ],
  },
  {
    id: 'w19',
    period: 'Vecka 19',
    theme: 'Tonårstiden närmar sig',
    intro:
      '{name} är nu 19 veckor. Många valpar börjar visa första tecknen på ”tonårsbeteende”: lyssnar sämre, testar gränser och glömmer det som redan satt.',
    development: [
      'Det är ofta en normal del av utvecklingen när valpen blir mer självständig – inte att du gjort något fel.',
    ],
    think: [
      'Var tydlig och konsekvent. Belöna det du vill se och gå tillbaka ett steg i träningen när det behövs.',
      'Tålamod nu betalar sig under hela tonårstiden.',
    ],
    health: [
      'Tuggbehovet är fortfarande stort när tänderna byts. Se till att lämpliga tuggsaker finns tillgängliga.',
    ],
    training: [
      'Träna inkallning och ”stanna” på lång lina på nya platser.',
    ],
  },
  {
    id: 'w20',
    period: 'Vecka 20',
    theme: 'Inkallning på riktigt',
    intro:
      '{name} är nu 20 veckor, snart 5 månader. Nu kan inkallningen börja sitta, men den behöver byggas upp med många upprepningar och bra belöningar.',
    development: [
      'Valpen blir mer intresserad av dofter och omgivning – det är då inkallningen sätts på prov.',
    ],
    think: [
      'Släpp bara {name} lös på säkra, avgränsade platser tills inkallningen är pålitlig. Kolla lokala regler om koppeltvång.',
      'Kalla inte på valpen för att avsluta något roligt utan att ibland släppa ut den igen.',
    ],
    health: [
      'Kontrollera tänder och tandkött: nya tänder, ömhet och eventuellt kvarsittande mjölktänder.',
    ],
    training: [
      'Inkallning på lång lina med riktigt bra belöningar – kött, ost eller leksak.',
    ],
  },
  {
    id: 'w21',
    period: 'Vecka 21',
    theme: 'Impulskontroll',
    intro:
      '{name} är nu 21 veckor. Nu kan valpen lära sig att vänta – en av de mest värdefulla sakerna en hund kan.',
    development: [
      'Valpar tar nu till sig mer avancerade övningar, men koncentrationen räcker fortfarande bara en kort stund.',
    ],
    think: [
      'Lek med regler: sitt före leksaken, vänta på maten och vänta vid dörren.',
      'Ge också lugna stunder – impulskontroll är lättare när valpen är utvilad.',
    ],
    health: [
      'Håll koll på vikten. Räkna med att träningsgodis ska dras av från dagsportionen.',
    ],
    training: [
      'Träna ”vänta” vid dörr, bil och matskål. ”Lämna” som signal för saker som inte får tas.',
    ],
  },
  {
    id: 'w22',
    period: 'Vecka 22',
    theme: 'Vila och återhämtning',
    intro:
      '{name} är nu 22 veckor. Det är lätt att fylla dagarna med aktiviteter, men en växande valp behöver framför allt vila för att kunna växa.',
    development: [
      'För mycket eller olämplig motion kan belasta leder och skelett som inte är färdigutvecklade. Lek korta stunder och planera in vila.',
    ],
    think: [
      'Se till att {name} får sova ostört. En övertrött valp är ofta mer bitig, tjatig och svår att nå.',
      'Cykla inte med valpen och undvik löprundor medan den växer.',
    ],
    health: [
      sized(['large', 'giant'], 'Undvik hård motion direkt före eller efter måltid – det kan öka risken för uppsvälldhet (magvridning) hos stora raser.'),
    ],
    training: [
      'Träna kort och lugnt – nosarbete är bra aktivering som inte belastar kroppen.',
    ],
  },
  {
    id: 'w23',
    period: 'Vecka 23',
    theme: 'Vardagsliv ute',
    intro:
      '{name} är nu 23 veckor. Fortsätt att visa världen – butiker, caféer och olika djur – och belöna lugn.',
    development: [
      'Även om socialiseringsperioden är över fortsätter hunden att lära sig av nya, positiva upplevelser.',
    ],
    think: [
      'Öva att ligga lugnt på en filt när du sitter ute eller på kafé.',
      'Möt andra hundar i lugn takt. Alla hundmöten behöver inte vara lek.',
    ],
    health: [
      'Fortsätt att kontrollera tassar, öron och päls efter promenader.',
    ],
    training: [
      'Generalisera det {name} kan: sitt, ligg och stanna på nya platser med fler störningar.',
    ],
  },
  {
    id: 'w24',
    period: 'Vecka 24',
    theme: 'Mentala utmaningar',
    intro:
      '{name} är nu 24 veckor, nästan 6 månader. Nu kan hjärnan få lite mer att arbeta med.',
    development: [
      'Valpen kan tänka mer själv och löser små problem – bra tid för enkla sökövningar.',
    ],
    think: [
      'Göm godis eller leksaker för att aktivera nosen. Det är trötthetsframkallande på ett skonsamt sätt.',
      'Variera aktiviteterna så att valpen inte blir för ensidigt tränad.',
    ],
    health: [
      'Planera in veterinärkontroll i god tid före halvårsdagen om det finns frågor om tänder, vikt eller foder.',
    ],
    training: [
      'Enkla tricks, sökövningar och mer krävande inkallning.',
    ],
  },
  {
    id: 'w25',
    period: 'Vecka 25',
    theme: 'Nästan ett halvår',
    intro:
      '{name} är nu 25 veckor, strax före halvårsdagen. Rumsrenheten brukar sitta bättre nu, och de flesta tänder är på plats.',
    development: [
      'Valpar blir oftast rumsrena vid cirka 6 månaders ålder, men det varierar (SKK).',
      'Tandbytet är oftast i slutskedet.',
    ],
    think: [
      'Ta det som en bra tidpunkt att se tillbaka: vad har {name} lärt sig? Använd Tassas historik för att se hur rutinerna har förändrats.',
      'Inför tonårstiden: förbered dig på att träningen kan kännas som ett steg tillbaka ibland.',
    ],
    health: [
      sized(['small', 'medium'], '{name} närmar sig sin fulla storlek.'),
      sized(['large', 'giant'], 'Stora raser växer fortfarande länge.'),
    ],
    training: [
      'Fortsätt träna ofta, korta pass med fokus på det som är viktigt i vardagen.',
    ],
  },
];

const MONTHLY: GuideCard[] = [
  {
    id: 'm6',
    period: '6 månader',
    theme: 'Halvåret',
    intro:
      '{name} är nu 6 månader. Valpen har kommit långt, och en ny fas börjar: tonåren. De flesta tänder är nu på plats och rumsrenheten sitter oftast bättre.',
    development: [
      sized(['small'], '{name} är nu nära sin fulla storlek.'),
      sized(['medium'], '{name} har ungefär halva växtperioden kvar.'),
      sized(['large', 'giant'], 'Stora och jättestora raser har lång tid kvar att växa.'),
      'Tonårstiden kan börja: mer självständighet, ibland sämre lyssnande.',
    ],
    think: [
      'Fortsätt träna – tonåringar behöver tydlighet och tålamod, inte strängare tag.',
      sized(['small', 'medium'], 'Valpfoder ges oftast tills hunden är fullvuxen.'),
      sized(['large', 'giant'], 'Valpfoder för stora raser ges tills hunden vuxit klart.'),
    ],
    health: [
      'Prata med veterinären om du funderar på kastration eller sterilisering – vilken tidpunkt som är lämplig beror på ras, storlek och kön.',
    ],
    training: [
      'Håll rutinerna och grunderna levande. Öva inkallning varje dag.',
    ],
  },
  {
    id: 'm7',
    period: '7 månader',
    theme: 'Tonårstid',
    intro:
      '{name} är nu 7 månader. Många hundar går just nu in i tonårstiden: mer självständiga, lättare distraherade och ibland ”döva”.',
    development: [
      'Hormonerna börjar påverka både beteende och kropp. Det är en normal fas.',
      'Många hundar går genom en period av större skygghet i tonåren. Det är vanligt och går över – möt det lugnt och utan att pressa.',
    ],
    think: [
      'Fortsätt med lång lina på nya platser och sänk kraven när det är mycket störningar.',
      'Fortsätt träna miljöer i lugn takt. Det som är nytt kan kännas läskigare nu än det gjorde som valp.',
    ],
    health: [
      'Tikar kan få sitt första löp i den här åldern eller senare – det varierar mycket mellan raser och individer.',
    ],
    training: [
      'Träna det {name} redan kan på nya ställen. Gå tillbaka ett steg om det går dåligt.',
    ],
  },
  {
    id: 'm8',
    period: '8 månader',
    theme: 'Hormoner och självständighet',
    intro:
      '{name} är nu 8 månader. Hormonerna är aktiva och hunden kan testa mer än förut. Lugn och konsekvens är det som funkar bäst.',
    development: [
      'Hanhundar kan bli mer intresserade av doft och andra hundar. Tikar kan få sitt första löp.',
    ],
    think: [
      'Under löp: koppla, håll koll på hanhundar och undvik hundtäta platser.',
      'Håll motion varierad: promenader, nosarbete och lek utan upprepade hopp.',
    ],
    health: [
      sized(['small'], 'Små raser närmar sig full storlek. Fråga veterinären om foderbyte och portioner.'),
      sized(['medium'], 'Medelstora raser närmar sig full storlek. Fråga veterinären om foderbyte och portioner.'),
    ],
    training: [
      'Fortsätt belöna när {name} gör rätt. Kortare pass men fler gånger per dag fungerar ofta bra.',
    ],
  },
  {
    id: 'm9',
    period: '9 månader',
    theme: 'Växer in i kroppen',
    intro:
      '{name} är nu 9 månader. Kroppen är nästan vuxen, men huvudet är fortfarande en tonåring.',
    development: [
      'Mentalt mognar hundar långsammare än fysiskt. Många blir riktigt stabila först vid 2–3 års ålder.',
    ],
    think: [
      sized(['large', 'giant'], 'Bygg upp motionen gradvis. Stora raser bör vänta med löpning, cykling och hoppande tills tillväxtzonerna slutit sig (ungefär 14–18 månader, enligt AKC).'),
      'Kort och bra är bättre än långt och slitigt.',
    ],
    health: [
      'Kolla vikten regelbundet. Håll hunden i god, slank hull.',
    ],
    training: [
      'Fortsätt med vardagslydnad. Lägg till nya aktiviteter – sök, spår eller tricks.',
    ],
  },
  {
    id: 'm10',
    period: '10 månader',
    theme: 'Stabilare tonåring',
    intro:
      '{name} är nu 10 månader. Många hundar blir nu lite stabilare igen, men det kan komma bakslag.',
    development: [
      sized(['small'], 'Små raser är nu oftast fullvuxna eller nästan fullvuxna (ca 6–10 månader).'),
      sized(['medium'], 'Medelstora raser växer färdigt vid cirka 12 månader.'),
      sized(['large', 'giant'], 'Stora raser växer fortfarande – ofta till 15–18 månader, jättestora till ungefär 24.'),
    ],
    think: [
      'Behåll rutinerna. Stabilitet gör tonårstiden lättare för både dig och hunden.',
      'Fortsätt belöna – belöningar fungerar även för vuxna hundar.',
    ],
    health: [
      sized(['small'], 'Fråga veterinären när det är dags att byta till vuxenfoder. Man byter när hunden är fullvuxen (Royal Canin).'),
    ],
    training: [
      'Prova nya saker som kan ge både nytta och glädje – hundkurser eller aktiviteter som passar rasen.',
    ],
  },
  {
    id: 'm11',
    period: '11 månader',
    theme: 'Inför ettårsdagen',
    intro:
      '{name} är nu 11 månader. Det är snart ett år, och en bra tid att sammanfatta året och planera framåt.',
    development: [
      sized(['small', 'medium'], 'Det mesta av tillväxten är klar.'),
      sized(['large', 'giant'], 'Större raser växer fortfarande.'),
    ],
    think: [
      'Planera in veterinärbesöket runt ettårsdagen – det blir vaccination (SKK) och en kontroll av vikt, tänder och leder.',
      'Titta tillbaka på Tassas statistik: hur har rutinerna ändrats sedan valpåret började?',
    ],
    health: [
      'SKK: hunden vaccineras igen vid ungefär ett års ålder.',
    ],
    training: [
      'Fortsätt med grunderna och bygg vidare på det hunden gillar.',
    ],
  },
  {
    id: 'm12',
    period: '12 månader+',
    theme: 'Ett år!',
    intro:
      '{name} har fyllt ett år! Valptiden är över, men mognaden pågår – många hundar blir mentalt vuxna först vid 2–3 års ålder.',
    development: [
      sized(['small', 'medium'], 'Små och medelstora raser är oftast fullvuxna.'),
      sized(['large', 'giant'], 'Stora raser växer ofta till 15–18 månader, ibland längre, och jättestora raser upp till ungefär 24 månader.'),
    ],
    think: [
      sized(['small', 'medium'], 'Byt till vuxenfoder när hunden är fullvuxen.'),
      sized(['large', 'giant'], 'Stora raser behåller valpfoder för stora raser tills de vuxit klart.'),
      'Hunden behöver fortfarande aktivering och träning – nu på en mer vuxen nivå.',
    ],
    health: [
      'SKK: återvaccination vid cirka ett års ålder. Fråga veterinären om intervall framöver.',
      'Prata med veterinären om vikt och eventuell kastration om du inte redan gjort det.',
    ],
    training: [
      'Fortsätt belöna. Vardagslydnad och inkallning är en färskvara som behöver underhållas.',
    ],
  },
];

export const GUIDE_CARDS: GuideCard[] = [BEFORE, ...WEEKLY, ...MONTHLY];

export function findCard(id: string): GuideCard | undefined {
  return GUIDE_CARDS.find((card) => card.id === id);
}

// ---------------------------------------------------------------------------
// Anpassning efter storlek och rasgrupp
// ---------------------------------------------------------------------------

export const SIZE_NOTES: Record<SizeGroup, Record<GuidePhase, string>> = {
  small: {
    early:
      'Små valpar kyls lättare ned och kan få lågt blodsocker om de hoppar över måltider – ge regelbundna måltider och skydda mot hopp från soffor och trappor.',
    mid: 'Hos små raser blir mjölktänder oftare kvar när de nya växer fram – be veterinären kolla om en mjölktand sitter kvar bredvid en ny.',
    late: 'Små raser är ofta fullvuxna vid ungefär 6–10 månader. Fråga veterinären om foderbyte till vuxenfoder.',
  },
  medium: {
    early:
      'Medelstora raser växer oftast färdigt vid ungefär 12 månader. Valpfoder och regelbundna måltider är grunden.',
    mid: 'Anpassa promenaderna efter valpens ålder snarare än rasens energi – många medelstora raser vill mer än kroppen klarar.',
    late: 'Medelstora raser är ofta nästan fullvuxna nu – fråga veterinären om foderbyte.',
  },
  large: {
    early:
      'Stora raser växer länge. Välj valpfoder för stora raser, håll valpen slank och undvik hårda, upprepade hopp och trappor.',
    mid: 'Stora raser kan få uppsvälldhet (magvridning). Undvik hård motion direkt före eller efter måltid, och undvik löpning och cykling tills hunden är fullvuxen (ungefär 14–18 månader).',
    late: 'Stora raser växer ofta till 15–18 månader, ibland längre. Fortsätt med valpfoder för stora raser, och håll motionen skonsam.',
  },
  giant: {
    early:
      'Jättestora raser växer snabbt och länge. Valpfoder för stora raser, slank kropp och mjuka underlag är extra viktigt. Undvik trappor och hopp.',
    mid: 'Jättestora raser tål mindre belastning än de ser ut att göra. Korta, lugna promenader på mjuka underlag. Undvik löpning och cykling tills tillväxten är klar.',
    late: 'Jättestora raser kan växa till ungefär 24 månader. Håll dem slanka och motionen skonsam.',
  },
};

export type GroupKey = Exclude<BreedGroup, 'other'>;

export const GROUP_NOTES: Record<GroupKey, Record<GuidePhase, string>> = {
  herding: {
    early:
      'Vallhundar är ofta känsliga för rörelse och kan nafsa hälar eller ”valla” barn och cyklar. Ge i stället något annat att göra – tuggsak, kontaktövning eller en bolleksak.',
    mid: 'Många vallhundar har hög arbetsvilja. Ge mental aktivering – nosarbete, tricks, enkla uppgifter – inte bara fysisk motion.',
    late: 'Vallhundar kan bli ljudkänsliga eller fixerade vid rörelser. Träna lugn vid cyklar, bilar och springande barn.',
  },
  retriever: {
    early:
      'Retrievers är ofta sociala och matglada och bär gärna saker. Lär ”ge” och ”släpp” tidigt – och håll koll på vikten (särskilt labrador).',
    mid: 'Under tandbytet tuggar många retrievers extra mycket. Ha lämpliga tuggsaker tillgängliga.',
    late: 'Retrievers kan bli överviktiga lätt – och övervikt belastar lederna. Mät portionerna.',
  },
  gundog: {
    early:
      'Fågel- och stående hundar har ofta stark nos och jaktlust. Nosarbete är en bra och trevlig aktivering.',
    mid: 'Börja inkallningsträningen i tid – jaktlusten tar över lätt när valpen blir äldre.',
    late: 'Många fågelhundar behöver mer rörelse än andra raser när de är vuxna – men bygg upp den gradvis.',
  },
  spitz: {
    early:
      'Nordiska raser är ofta självständiga och kan vara envisa. Korta, positiva träningspass och mycket tålamod fungerar bäst.',
    mid: 'Många har stark jaktlust (älghundar, hundar för drev) eller rymningsbenägenhet (husky). Använd lång lina och inhägnade platser tills inkallningen sitter.',
    late: 'Tät päls betyder att värme kan vara jobbigt – anpassa motionen på varma dagar.',
  },
  hound: {
    early:
      'Drivande hundar följer ofta nosen och är sena att kalla in. Börja inkallningsträningen i lugna miljöer och belöna bra.',
    mid: 'Raser med lång rygg (till exempel tax och basset) bör undvika hopp från soffor och långa trappor.',
    late: 'Många drivande hundar är lätt ljudliga. Lär dem vara ensamma i små steg.',
  },
  terrier: {
    early:
      'Terrier är ofta energiska och envisa, och gräver gärna. Ge dem lämpliga utlopp och lär impulskontroll tidigt.',
    mid: 'Möt andra hundar i lugn takt – många terrier är tuffa i leken och kan bli för intensiva.',
    late: 'Terrier behöver mental aktivering. Nosarbete och tricks passar bra.',
  },
  toy: {
    early:
      'Små sällskapshundar blir ibland överbeskyddade. Låt dem möta världen på riktigt och bär dem inte hela tiden – men lyft undan från risker.',
    mid: 'Dvärgraser kan få problem med tänderna. Börja tidigt med tandborstning och kolla av med veterinären under tandbytet.',
    late: 'Små raser kan lätt bli överviktiga – mät portionerna.',
  },
  flatface: {
    early:
      'Kortnosade raser kan ha andningsbesvär (BOAS) och överhettas lätt. Undvik ansträngning i värme och prata med veterinären om du ser tung andning, snarkningar eller hosta.',
    mid: 'Håll promenaderna lugna och korta, särskilt när det är varmt. Använd sele i stället för halsband.',
    late: 'Kortnosade raser har ofta svårt att kyla sig. Se till att alltid ha tillgång till svalka och vatten.',
  },
  guardian: {
    early:
      'Vakt- och brukshundsraser behöver noggrann socialisering från början – många olika miljöer och människor, på lugnt vis.',
    mid: 'Stora, kraftfulla hundar måste lära sig koppel och impulskontroll tidigt – det är svårt att korrigera när de är stora.',
    late: 'Tydlighet, konsekvens och positiv träning är extra viktigt för kraftfulla raser. Överväg kurs med en kunnig tränare.',
  },
  sighthound: {
    early:
      'Vinthundar är ofta känsliga och mjuka i sättet – använd en lugn, positiv metod. De fryser ofta lätt på grund av tunn päls och lite fett.',
    mid: 'Springlusten är stark – träna inkallning, och låt dem springa fritt bara i inhägnade områden.',
    late: 'Vinthundar kan skada sig vid vilda lekar och hopp. Skona dem under tillväxten.',
  },
  poodle: {
    early:
      'Pudlar är ofta intelligenta och lärvilliga. Vänj dem tidigt vid borstning, trimning och kloklippning.',
    mid: 'Pälsen kräver regelbunden skötsel – börja i tid så att {name} vänjer sig vid hanteringen.',
    late: 'Pudlar behöver mental aktivering – annars hittar de på egna sysslor.',
  },
};

// ---------------------------------------------------------------------------
// Källor och förbehåll
// ---------------------------------------------------------------------------

export interface Source {
  title: string;
  publisher: string;
  url: string;
}

export const SOURCES: Source[] = [
  {
    title: 'Välkommen valp',
    publisher: 'Svenska Kennelklubben (SKK)',
    url: 'https://www.skk.se/globalassets/globala-filer/broschyrer/valkommen-valp-m54.pdf',
  },
  {
    title: 'Developmental Stages (socialiseringsperiod, rädslofas)',
    publisher: 'Purdue University, Canine Welfare Science Center',
    url: 'https://caninewelfare.centers.purdue.edu/behavior/puppy-development/developmental-stages',
  },
  {
    title: 'When Does My Puppy Finish Growing?',
    publisher: 'American Kennel Club (AKC)',
    url: 'https://www.akc.org/expert-advice/health/when-does-my-puppy-finish-growing/',
  },
  {
    title: 'Hur ofta ska man mata en valp?',
    publisher: 'Royal Canin Sverige',
    url: 'https://www.royalcanin.com/se/dogs/puppy/how-often-to-feed-a-puppy',
  },
  {
    title: 'Hur ska jag motionera min valp?',
    publisher: 'Royal Canin Sverige',
    url: 'https://www.royalcanin.com/se/dogs/health-and-wellbeing/hur-ska-jag-motionera-min-valp',
  },
];

export const DISCLAIMER =
  'Detta är allmän vägledning, inte veterinärråd. Valpar och raser varierar. Kontakta veterinär om du är osäker eller oroad, särskilt vid kräkningar, diarré, slöhet, hälta eller om valpen slutar äta.';
