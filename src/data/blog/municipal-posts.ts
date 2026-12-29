import december29Posts from './municipal-dec29.json';
import december27Posts from './municipal-dec27.json';
import december24Posts from './municipal-dec24.json';
import december22Posts from './municipal-dec22.json';
import december20Posts from './municipal-dec20.json';
import december17Posts from './municipal-dec17.json';
import december15Posts from './municipal-dec15.json';
import december13Posts from './municipal-dec13.json';
import december10Posts from './municipal-dec10.json';
import december8Posts from './municipal-dec08.json';
import december6Posts from './municipal-dec06.json';
import december3Posts from './municipal-dec03.json';
import december1Posts from './municipal-dec01.json';
import november29Posts from './municipal-nov29.json';
import november26Posts from './municipal-nov26.json';
import november24Posts from './municipal-nov24.json';
import november22Posts from './municipal-nov22.json';
import november19Posts from './municipal-nov19.json';
import november17Posts from './municipal-nov17.json';
import november15Posts from './municipal-nov15.json';
import november12Posts from './municipal-nov12.json';
import november10Posts from './municipal-nov10.json';
import november8Posts from './municipal-nov08.json';
import { isRenderableBlog } from './publication-selection';
import november5Posts from './municipal-nov05.json';
import november3Posts from './municipal-nov03.json';
import november1Posts from './municipal-nov01.json';
import october29Posts from './municipal-oct29.json';
import october27Posts from './municipal-oct27.json';
import type { BlogPostMeta } from './types';
import additionalPosts from './municipal-oct21-23.json';

const shared = {
  category: 'Webdesign & SEO', publishedAt: '2026-10-19T15:23:13+04:00', updatedAt: '2026-10-19T15:23:13+04:00',
  author: 'Star Local', authorBio: 'Praktische uitleg van Star Local over websites en vindbaarheid.',
  imageWidth: 1200, imageHeight: 900, faqs: [],
};

const municipalCandidates: BlogPostMeta[] = [
  ...(december29Posts as BlogPostMeta[]),
  ...(december27Posts as BlogPostMeta[]),
  ...(december24Posts as BlogPostMeta[]),
  ...(december22Posts as BlogPostMeta[]),
  ...(december20Posts as BlogPostMeta[]),
  ...(december17Posts as BlogPostMeta[]),
  ...(december15Posts as BlogPostMeta[]),
  ...(december13Posts as BlogPostMeta[]),
  ...(december10Posts as BlogPostMeta[]),
  ...(december8Posts as BlogPostMeta[]),
  ...(december6Posts as BlogPostMeta[]),
  ...(december3Posts as BlogPostMeta[]),
  ...(december1Posts as BlogPostMeta[]),
  ...(november29Posts as BlogPostMeta[]),
  ...(november26Posts as BlogPostMeta[]),
  ...(november24Posts as BlogPostMeta[]),
  ...(november22Posts as BlogPostMeta[]),
  ...(november19Posts as BlogPostMeta[]),
  ...(november17Posts as BlogPostMeta[]),
  ...(november15Posts as BlogPostMeta[]),
  ...(november12Posts as BlogPostMeta[]),
  ...november10Posts,
  ...november8Posts,
  ...november5Posts.filter(post => Date.parse(post.publishedAt) <= Date.now()),
  ...november3Posts.filter(post => Date.parse(post.publishedAt) <= Date.now()),
  ...november1Posts.filter(post => Date.parse(post.publishedAt) <= Date.now()),
  ...october29Posts,
  ...october27Posts,
  ...additionalPosts,
  {
    ...shared, municipality: 'Oisterwijk', slug: 'oisterwijk-eigen-website-naast-sociale-media',
    title: 'Ondernemen in Oisterwijk: wat voegt een eigen website toe naast sociale media?',
    h1: 'Een eigen website naast sociale media: een praktische keuze voor ondernemers in Oisterwijk',
    excerpt: 'Uw sociale profiel laat zien wat er vandaag gebeurt. Een eigen website geeft nieuwe klanten een vaste plek voor uw aanbod, werkwijze en contact. Zo verdeelt u die taken zonder dubbel werk.',
    seoTitle: 'Oisterwijk: eigen website naast sociale media | Star Local',
    seoDescription: 'Alleen sociale media of ook een eigen website? Praktische keuzes voor ondernemers in Oisterwijk, met SEO en een gratis, vrijblijvende offerte van Star Local.',
    ogDescription: 'Een vaste plek voor uw aanbod, naast actuele berichten op sociale media.',
    canonicalPath: '/blog/oisterwijk-eigen-website-naast-sociale-media/',
    image: '/images/projects/project-captain-crabbys.webp',
    imageAlt: 'Bestaande Captain Crabby’s restaurantwebsite uit het Star Local-portfolio, met restaurantfotografie en contactknoppen',
    imageSource: 'https://www.starlocal.nl/images/projects/project-captain-crabbys.webp',
    imageCaption: 'Bestaand portfoliobeeld met fotografie: Captain Crabby’s in Dubai. Voorbeeld van aanbod en contact op een eigen website, geen klantcase in Oisterwijk of bewijs van resultaten.',
    bodyHtml: `<p>U deelt nieuws, foto’s en aanbiedingen op sociale media. Toch kan een nieuwe klant nog zoeken naar een eenvoudig antwoord: wat doet dit bedrijf precies en hoe neem ik contact op? Voor een ondernemer in Oisterwijk is dat een nuttig vertrekpunt voor een eigen website. Niet nóg een kanaal dat voortdurend nieuwe berichten nodig heeft, maar een duidelijke basis waar u vanuit uw profiel naartoe verwijst.</p>
<h2>Geef elk kanaal één herkenbare taak</h2><p>Gebruik sociale media voor actuele inkijkjes en gesprekken. Zet blijvende informatie op uw eigen domein: diensten, werkwijze, werkgebied, contact en antwoorden op terugkerende vragen. Een bericht over een nieuwe dienst kan dan verwijzen naar de pagina waar de volledige uitleg staat. U hoeft dezelfde lange toelichting niet telkens opnieuw in een bericht te zetten.</p><p>Dit is ook praktisch wanneer iemand uw bericht doorgestuurd krijgt. Die persoon kent uw bedrijf nog niet en wil mogelijk eerst begrijpen voor wie uw dienst bedoeld is. Een heldere dienstenpagina geeft meer houvast dan een verzameling losse berichten.</p>
<h2>De vijf vragen die uw eerste website moet beantwoorden</h2><ul><li>Wat kan een klant bij u aanvragen, kopen of boeken?</li><li>Voor wie is uw aanbod geschikt, en welke aanvragen passen minder goed?</li><li>Werkt u op een bezoekadres, op afspraak of bij de klant? Vermeld uitsluitend de echte situatie.</li><li>Welke gegevens heeft u nodig om een aanvraag te beoordelen?</li><li>Wat is de eerstvolgende stap: bellen, een formulier invullen of een WhatsApp-gesprek beginnen?</li></ul><p>Begin met die antwoorden. Een zelfstandige dienstverlener hoeft niet direct een uitgebreid nieuwsarchief of ingewikkeld boekingssysteem te laten bouwen. Bepaal eerst of zulke functies daadwerkelijk nodig zijn voor uw klanten en organisatie.</p>
<h2>Maak de route vanaf een mobiel profiel kort</h2><p>Open de link in uw eigen sociale profiel op uw telefoon. Begrijpt u zonder te zoeken wat het bedrijf doet? Is de contactknop leesbaar? Kan iemand een vraag stellen zonder eerst allerlei menu’s te openen? Laat vervolgens iemand die uw bedrijf minder goed kent dezelfde route proberen. Noteer waar uitleg ontbreekt; stuur daarbij geen echte testaanvraag naar medewerkers.</p><p>Een bruikbare eerste indeling is een homepage met een korte introductie, een pagina per duidelijk verschillende hoofddienst en een contactpagina. Echte bedrijfsfoto’s helpen om het aanbod te tonen. Gebruik een algemeen beeld niet als bewijs van een opdracht die u niet heeft uitgevoerd.</p>
<h2>Waar past SEO in dit plan?</h2><p>Een website met SEO begint bij begrijpelijke pagina’s en een structuur die bezoekers en zoekmachines kunnen volgen. Geef een dienst een duidelijke naam, schrijf een eigen paginatitel en verbind relevante pagina’s met beschrijvende links. De <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide">SEO-startgids van Google</a> legt deze basis uit. Een specifieke positie of termijn is daarmee niet gegarandeerd.</p><p>Voor uw bedrijf bepaalt u welke diensten u werkelijk in Oisterwijk aanbiedt. Maak daarvoor inhoud die een klant helpt kiezen, in plaats van lijsten met plaatsnamen. Bekijk onze aanpak voor <a href="/website-laten-maken/oisterwijk/">een website voor ondernemers in Oisterwijk</a> en <a href="/diensten/lokale-seo/">lokale vindbaarheid</a>.</p>
<h2>Wat neemt u mee naar een eerste gesprek?</h2><p>Verzamel uw drie belangrijkste diensten, vijf veelgestelde klantvragen, uw huidige profiel- en domeinlinks en een voorbeeld van een aanvraag die u graag ontvangt. Daarmee kan Star Local een website met SEO voorstellen die op uw werk aansluit. Gaat het vooral om betere aanvragen? Lees dan ook hoe u <a href="/blog/etten-leur-offerteformulier-betere-aanvragen/">een offerteformulier gericht voorbereidt</a>. Vraag daarna een gratis, vrijblijvende offerte aan; we leggen de gewenste inhoud en werkzaamheden vooraf vast.</p>`,
  },
  {
    ...shared, municipality: 'Etten-Leur', slug: 'etten-leur-offerteformulier-betere-aanvragen',
    title: 'Een offerteformulier dat helpt: welke informatie vraagt u aan klanten in Etten-Leur?',
    h1: 'Minder heen-en-weer over een offerte: maak uw websiteformulier duidelijk',
    excerpt: 'Een aanvraag met alleen “wat kost het?” is lastig te beoordelen. Deze voorbereiding helpt ondernemers in Etten-Leur relevante informatie te verzamelen zonder bezoekers een lang formulier voor te zetten.',
    seoTitle: 'Etten-Leur: een bruikbaar offerteformulier | Star Local',
    seoDescription: 'Welke vragen horen in uw offerteformulier? Een praktische checklist voor ondernemers in Etten-Leur. Star Local verzorgt websites met SEO. Vraag vrijblijvend een offerte.',
    ogDescription: 'Kies de juiste vragen voor een offerteformulier dat bezoekers kunnen begrijpen.',
    canonicalPath: '/blog/etten-leur-offerteformulier-betere-aanvragen/',
    image: '/images/projects/project-aurora-salon.webp',
    imageAlt: 'Bestaand portfoliobeeld van de Aurora-salonwebsite met fotografie en een zichtbare afspraakknop',
    imageSource: 'https://www.starlocal.nl/images/projects/project-aurora-salon.webp',
    imageCaption: 'Bestaand portfoliobeeld met fotografie: Aurora in Dubai, met een duidelijke vervolgstap. Geen klantcase in Etten-Leur en geen belofte van meer boekingen.',
    bodyHtml: `<p>Een bezoeker wil een offerte, maar beschrijft zijn vraag in één zin. U moet vervolgens bellen of mailen om de belangrijkste details te achterhalen. Dat is een concreet probleem dat u bij het ontwerpen van een website kunt aanpakken. Voor een bedrijf in Etten-Leur begint het niet bij méér velden, maar bij de informatie die echt nodig is voor een eerste beoordeling.</p>
<h2>Werk terug vanaf uw laatste echte aanvragen</h2><p>Bekijk intern enkele recente aanvragen, zonder namen of contactgegevens openbaar te maken. Welke vraag moest u steeds opnieuw stellen? Ging het om de gewenste dienst, locatie, omvang of het moment waarop iemand geholpen wil worden? Noteer per gegeven wat u ermee doet. Als een antwoord uw eerste reactie niet verandert, kan die vraag waarschijnlijk wachten tot het gesprek.</p><p>Een dienstverlener die op locatie werkt heeft bijvoorbeeld belang bij de plaats van uitvoering. Een ondernemer die producten op maat levert kan eerst willen weten welk type product de klant bedoelt. Dit zijn verschillende aanvraagroutes; één algemeen formulier met alle mogelijke vragen wordt al snel onoverzichtelijk.</p>
<h2>Een compacte opbouw voor een eerste offerteaanvraag</h2><ol><li><strong>Kies de dienst.</strong> Gebruik herkenbare woorden die ook op uw dienstenpagina staan, met een optie voor iemand die twijfelt.</li><li><strong>Beschrijf de opdracht.</strong> Geef één korte aanwijzing bij het tekstvak: welke informatie helpt u om te beginnen?</li><li><strong>Geef de uitvoerplaats door als die relevant is.</strong> Vraag niet standaard om een volledig adres wanneer een plaatsnaam voorlopig voldoende is.</li><li><strong>Vermeld een gewenste periode als voorkeur.</strong> Presenteer een ingestuurde datum niet als bevestigde beschikbaarheid.</li><li><strong>Kies contactgegevens voor de reactie.</strong> Maak duidelijk hoe u contact opneemt en welke velden verplicht zijn.</li></ol><p>Vraag alleen gegevens die nodig zijn voor deze aanvraag. Laat gevoelige informatie achterwege in vrije tekst. Bespreek eventuele aanvullende documenten pas wanneer duidelijk is waarom ze nodig zijn en hoe ze worden aangeleverd.</p>
<h2>Vertel wat er na het invullen gebeurt</h2><p>Een knop met “Vraag een offerte aan” schept een andere verwachting dan “Boek direct”. Als u eerst de opdracht beoordeelt, moet de tekst dat ook zeggen. Een bevestiging kan uitleggen dat de aanvraag ontvangen is en dat u de wensen nog bespreekt. Noem alleen een reactietermijn die uw bedrijf daadwerkelijk hanteert.</p><p>Bied WhatsApp aan als gesprek, met een paar dezelfde kernvragen. Laat bezoekers bewust op de vervolgknop drukken voordat WhatsApp opent. Een formulier en WhatsApp mogen naast elkaar bestaan; ze moeten wel naar dezelfde bevoegde contactbestemming leiden.</p>
<h2>Maak het formulier onderdeel van uw dienstinformatie</h2><p>Een bezoeker moet vóór het invullen kunnen lezen wat u doet en wat hij moet voorbereiden. Plaats een contextuele aanvraagknop bij de betreffende dienst. Verwijs niet iedere bezoeker zonder uitleg naar dezelfde algemene contactpagina. Een duidelijke structuur en beschrijvende links passen ook bij de <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide">SEO-basis die Google beschrijft</a>. Ze vormen geen garantie op aanvragen.</p><p>Star Local kan voor <a href="/website-laten-maken/etten-leur/">ondernemers in Etten-Leur een website met SEO</a> verzorgen waarin aanbod en aanvraagroute op elkaar aansluiten. Welke formulieren, teksten en koppelingen nodig zijn, bespreken we vooraf; extra functies zijn niet automatisch inbegrepen.</p>
<h2>Controleer dit voordat u een offerte vraagt</h2><p>Schrijf uw vijf nuttigste intakevragen op, kies één primaire vervolgstap per dienst en noteer wie de aanvragen ontvangt. Controleer op uw telefoon of velden leesbaar zijn en foutmeldingen begrijpelijk. Stuur bij een controle geen echte aanvraag in. Wilt u eerst bepalen welke informatie op de website zelf hoort? Lees <a href="/blog/oisterwijk-eigen-website-naast-sociale-media/">hoe een eigen website sociale media aanvult</a>. Vraag Star Local daarna om een gratis, vrijblijvende offerte voor een passende website en aanvraagroute.</p>`,
  },
  {
    ...shared, municipality: 'Breda', slug: 'breda-website-vernieuwen-bestaande-links-behouden',
    title: 'Website vernieuwen in Breda: behoud de links waar klanten al op klikken',
    h1: 'Uw website vernieuwen zonder bestaande klantroutes te vergeten',
    excerpt: 'Een nieuw ontwerp is pas bruikbaar als bestaande links, contactmogelijkheden en belangrijke informatie blijven werken. Deze overdrachtschecklist helpt ondernemers in Breda een vernieuwing voorbereiden.',
    seoTitle: 'Website vernieuwen in Breda: overdrachtschecklist | Star Local',
    seoDescription: 'Een nieuwe website in Breda voorbereiden? Controleer bestaande URL’s, contactroutes en SEO. Praktische checklist en een gratis, vrijblijvende offerte van Star Local.',
    ogDescription: 'Bereid uw websitevernieuwing voor met een overzicht van URL’s, inhoud en contactroutes.',
    canonicalPath: '/blog/breda-website-vernieuwen-bestaande-links-behouden/',
    image: '/images/projects/project-dutch-food-dubai.webp',
    imageAlt: 'Bestaande Dutch Food Dubai-webshop uit het Star Local-portfolio met productfotografie en navigatie',
    imageSource: 'https://www.starlocal.nl/images/projects/project-dutch-food-dubai.webp',
    imageCaption: 'Bestaand portfoliobeeld met productfotografie: Dutch Food Dubai. Voorbeeld van meerdere navigatieroutes die bij vernieuwing aandacht verdienen; geen Bredase klantcase. Aanbod in de opname kan inmiddels gewijzigd zijn.',
    bodyHtml: `<p>Uw bedrijf heeft al een website, maar het ontwerp of de inhoud past niet meer. Dan is opnieuw beginnen verleidelijk. Toch kunnen klanten nog binnenkomen via een oude dienstenlink, een opgeslagen favoriet of een verwijzing in een eerdere e-mail. Voor ondernemers in Breda is het daarom verstandig om bij een nieuwe website eerst vast te leggen wat behouden moet blijven.</p>
<h2>Maak een inventaris van pagina’s én contactroutes</h2><p>Begin met uw huidige domeinnaam, belangrijkste dienstenpagina’s, contactpagina en eventuele afspraak- of bestellinks. Verzamel ook de links die u zelf verspreidt via uw Google Bedrijfsprofiel, sociale profielen, offertes en drukwerk. Noteer per URL welk doel de pagina heeft en welke informatie een klant daar verwacht.</p><p>Heeft u toegang tot Search Console of bestaande bezoekersstatistieken, gebruik die dan om pagina’s met vertoningen of bezoek te herkennen. Zonder die data kunt u nog steeds beginnen met het menu, de sitemap en de links die u zelf gebruikt. Verzin geen bezoekerscijfers om een prioriteit te onderbouwen.</p>
<h2>Beslis per pagina: behouden, verbeteren of samenvoegen</h2><p>Een werkende URL hoeft niet te veranderen omdat de vormgeving vernieuwd wordt. Als onderwerp en aanbod gelijk blijven, kan behoud van de bestaande route een eenvoudige keuze zijn. Bij overlappende pagina’s bepaalt u eerst welke inhoud het meest bruikbaar is. Pas daarna besluit u of samenvoegen nodig is.</p><p>Moet een URL veranderen, maak dan een lijst met de oude route en de passende nieuwe bestemming. Verwijs niet zomaar alle vervallen pagina’s naar de homepage: iemand die een specifieke dienst zoekt heeft een inhoudelijk passende vervolgpagina nodig. Google beschrijft in zijn <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes">richtlijnen voor gewijzigde URL’s</a> hoe omleidingen en controle bij een verhuizing worden aangepakt.</p>
<h2>Leg de zakelijke onderdelen van de overdracht vast</h2><ul><li><strong>Domein en beheer:</strong> wie heeft toegang en blijft de domeinnaam hetzelfde?</li><li><strong>E-mail:</strong> welke adressen gebruikt u voor klantcontact en welke instellingen moeten blijven werken?</li><li><strong>Formulieren:</strong> waar komen aanvragen terecht en welke ontvangstbevestiging hoort daarbij?</li><li><strong>WhatsApp en telefoon:</strong> zijn nummer, vragenvenster en doorverwijzing correct?</li><li><strong>Externe koppelingen:</strong> welke boekings- of betaalroute bestaat al, en wie beheert die?</li><li><strong>Inhoud en fotografie:</strong> wat is actueel en welke beelden mag u blijven gebruiken?</li></ul><p>Deel wachtwoorden niet in een openbaar document of een offerteformulier. Spreek met uw bouwer af hoe bevoegde toegang veilig wordt geregeld. Een ontwerpvoorstel is nog geen volledige overdrachtsafspraak.</p>
<h2>Plan een controle vóór en na publicatie</h2><p>Laat vóór publicatie de belangrijkste klantroutes nalopen: vanaf een dienstenpagina naar contact, vanaf een oude link naar de juiste bestemming en vanaf een telefoon naar het vragenvenster. Controleer formulieren zonder ongewenste berichten naar echte ontvangers te versturen. Na publicatie moeten ook de echte openbare pagina’s, afbeeldingen en eventuele omleidingen worden bekeken.</p><p>Een sitemap en passende canonical-verwijzingen horen bij de technische controle. Een bouwer moet daarnaast kunnen uitleggen wat er is veranderd en wat nog aandacht nodig heeft. Een nieuwe website of correct uitgevoerde migratie biedt geen belofte van hogere posities; zoekresultaten kunnen na wijzigingen schommelen.</p>
<h2>Wat kan Star Local voor uw website in Breda doen?</h2><p>Star Local kan <a href="/website-laten-maken/breda/">uw website voor Breda</a> vernieuwen met een SEO-basis en een heldere inhoudsstructuur. Neem uw URL-overzicht, toegangssituatie en gewenste functies mee naar het gesprek. We leggen in de offerte vast welke overdracht, inhoud en koppelingen bij de opdracht horen. Lees ook hoe u <a href="/blog/etten-leur-offerteformulier-betere-aanvragen/">de vragen in een offerteformulier kiest</a> als juist de aanvraagroute verbetering nodig heeft. Vraag een gratis, vrijblijvende offerte aan om uw vernieuwing concreet te bespreken.</p>`,
  },
];

export const municipalPosts: BlogPostMeta[] = municipalCandidates.filter(post => isRenderableBlog(post));
