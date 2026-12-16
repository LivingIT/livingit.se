import type { SupportedLanguage } from '../types/api';

interface IconItem {
  icon: string;
  title: string;
  text: string;
}

interface Step {
  title: string;
  text: string;
}

interface Stat {
  value: string;
  label: string;
}

const sv = {
  title: 'Agentic Studio',
  metaDescription:
    'Egna, skräddarsydda system utan en egen utvecklingsavdelning. Ni beskriver behoven på vanliga möten, och våra AI-agenter bygger lösningen under mänsklig kontroll.',
  hero: {
    tagline: 'Från samtal till fungerande lösningar – på dagar, inte månader',
    text: 'Tänk om era vanliga verksamhetsmöten kunde bli nya digitala lösningar direkt. Utan kravspecifikationer, utan egen utvecklingsavdelning och utan långa IT-projekt. Det är Agentic Studio.',
    cta: 'Boka ett första möte',
  },
  problems: {
    heading: 'Ni vet vad som behöver lösas',
    intro:
      'Många företag har få eller inga egna utvecklare. Därför anpassar sig verksamheten efter systemen, i stället för tvärtom. Vi tror att ni känner igen något av det här:',
    items: [
      { icon: 'Puzzle', title: 'Affärssystem som skaver', text: 'Att anpassa dem kostar mycket, så arbetssättet får ge vika.' },
      { icon: 'FileSpreadsheet', title: 'Excel och manuella moment', text: 'Information skrivs av för hand mellan system och mejl.' },
      { icon: 'Hourglass', title: 'Förbättringar som aldrig blir av', text: 'Behovet är för litet för ett IT-projekt, även när nyttan är tydlig.' },
      { icon: 'Link2', title: 'Beroende av leverantörer', text: 'Varje ändring kräver en offert och en plats i någon annans kö.' },
    ] as IconItem[],
    outro:
      'När kod nästan blir gratis är det inte längre utvecklingskostnaden som avgör vad som är värt att bygga. Det som avgör är kunskapen om verksamheten. Och den har ni redan.',
  },
  how: {
    heading: 'Ni beskriver behovet. Agenterna gör hantverket.',
    intro:
      'Agentic Workflow är vår metod och Agentic Studio är plattformen. Specialiserade AI-agenter tar var sin avgränsad uppgift, och det är alltid människor som fattar besluten.',
    steps: [
      { title: 'Ni berättar', text: 'VD, ekonomichef eller medarbetare beskriver sina behov på ett vanligt möte. Ingen IT-kunskap behövs.' },
      { title: 'Studion fångar upp', text: 'Mötet transkriberas och blir initiativ, krav och arbetspaket. Det som syns för användarna ritas först som ett klickbart förslag.' },
      { title: 'Agenterna bygger', text: 'De ställer följdfrågor, tar fram lösningen och testar varje förändring.' },
      { title: 'Ni godkänner', text: 'Ni följer allt i er egen portal och testar i en testmiljö. Inget går live utan ert ja.' },
    ] as Step[],
    outro:
      'En Agentic Lead från Living IT stöttar er i dialogen, och en av våra ingenjörer ansvarar för kvalitet och drift.',
  },
  trust: {
    heading: 'Tryggt, öppet och ert',
    items: [
      { icon: 'KeyRound', title: 'Ni äger miljön', text: 'Den är er egen, och ni bestämmer över säkerhet och behörigheter.' },
      { icon: 'FileCode2', title: 'Ni äger resultatet', text: 'Kod och dokumentation tillhör er. Ni blir aldrig låsta till oss eller någon annan.' },
      { icon: 'SlidersHorizontal', title: 'Ni styr informationen', text: 'Ni bestämmer hur mycket systemet får ta del av.' },
      { icon: 'Plug', title: 'Det bygger vidare på det ni har', text: 'Vi kopplar ihop lösningarna med ert affärssystem och bygger det som saknas runt det.' },
      { icon: 'ShieldCheck', title: 'IT behåller kontrollen', text: 'Verksamheten driver behoven och IT sätter ramarna, med full insyn.' },
      { icon: 'BrainCircuit', title: 'Kunskapen växer', text: 'Alla möten sparas, och systemet förstår er bättre för varje samtal.' },
    ] as IconItem[],
  },
  impact: {
    heading: 'Effekt hos våra kunder',
    text: 'En ingenjör tillsammans med Agentic Studio gör i praktiken det arbete som annars kräver en mindre utvecklingsavdelning. Utvecklingen går 5–20 gånger snabbare än traditionell mjukvaruutveckling.',
    stats: [
      { value: '1 vecka', label: 'från start tills den första användaren arbetar i miljön' },
      { value: '10 min', label: 'från ett nytt önskemål till följdfrågor eller en färdig implementation' },
      { value: '2 500', label: 'integrationer, ändringar och nya verktyg hos en kund på sex månader' },
      { value: '250 000', label: 'rader kod på fem veckor från en person och miljön, varje förändring granskad och testad' },
    ] as Stat[],
  },
  caseStudy: {
    heading: 'Tre system blev ett, på fem veckor',
    text: 'Ett servicebolag som installerar och servar vitvaror i fyra regioner hade två inköpta affärssystem och ett separat ekonomisystem. Med Agentic Studio fick de ett eget system för hela flödet, från inkommande beställning till faktura. Det infördes en region i taget, med all historik kvar.',
    stats: [
      { value: '5 veckor', label: 'från start till system i drift' },
      { value: '30+', label: 'moduler, från planering till faktura' },
      { value: '4,5 timmar', label: 'i median från önskemål till färdig förändring' },
      { value: '2 gånger/dag', label: 'kommer nya förbättringar att testa' },
    ] as Stat[],
    anecdote:
      'Under ett halvtimmesmöte upptäckte kunden ett fel i planeringen. Samma dag fanns beslut, uppgifter och ett designförslag, och rättningen gick redan att testa.',
    note: '(Kunden är anonymiserad.)',
  },
  possibilities: {
    heading: 'Ersätt det som skaver. Bygg det som saknas.',
    paragraphs: [
      'När utvecklingen går så här fort öppnas nya möjligheter. Dyra och klumpiga standardsystem kan bytas mot något som formas efter er. Små verktyg som aldrig prioriterades blir plötsligt värda att bygga.',
      'Våra kunder skapar värde inom planering, leverans, ekonomi, inköp, sälj och ledning. Det kan vara smartare planering av råvaror, uppföljning av leveranssäkerhet eller färre manuella steg i administrationen.',
    ],
  },
  faq: {
    heading: 'Vanliga frågor',
    items: [
      { q: 'Vem äger systemet?', a: 'Ni. Allt finns hos er och är dokumenterat, så att ett internt team eller en annan leverantör kan ta över.' },
      { q: 'Blir kvaliteten lidande när det går fort?', a: 'Nej. Varje förändring granskas och testas, och inget går live utan ert godkännande.' },
      { q: 'Behöver vi teknisk kompetens?', a: 'Nej. Ni bidrar med kunskapen om er verksamhet. Det tekniska sköter agenterna under ledning av Living IT.' },
      { q: 'Fattar AI:n beslut åt oss?', a: 'Nej. Agenterna utför arbetsuppgifter. Vad som ska byggas och vad som ska gå live bestämmer människor.' },
      { q: 'Vad behöver vi bidra med?', a: 'En person som känner verksamheten och äger prioriteringen, och några korta avstämningar i veckan. Resten tar vi hand om.' },
    ],
  },
  start: {
    heading: 'Så kommer ni igång',
    intro: 'Vi börjar gärna smått, med ett konkret problem ni vill lösa.',
    steps: [
      { title: 'Vi träffas', text: 'En timme om era utmaningar och vad ni vill lösa först. Kostnadsfritt.' },
      { title: 'Demo inom 48 timmar', text: 'Vi visar en första fungerande lösning utifrån det ni berättat. Kostnadsfritt.' },
      { title: 'Pilot i 30 dagar', text: 'Ni provar arbetssättet med era verkliga flöden, till en låg och förutbestämd kostnad.' },
      { title: 'Ni bestämmer', text: 'När ni sett värdet väljer ni själva om ni vill fortsätta.' },
    ] as Step[],
  },
  closing: {
    heading: 'Vilket problem vill ni lösa först?',
    text: 'Ge oss en timme och berätta om ett initiativ. Vi visar hur det kan se ut.',
    cta: 'Kontakta oss',
  },
};

const en: typeof sv = {
  title: 'Agentic Studio',
  metaDescription:
    'Your own tailor-made systems, without an in-house development team. You describe your needs in ordinary meetings, and our AI agents build the solution under human control.',
  hero: {
    tagline: 'From conversation to working solution – in days, not months',
    text: 'What if your everyday business meetings could turn straight into new digital solutions? No requirement specs, no in-house development team and no lengthy IT projects. That is Agentic Studio.',
    cta: 'Book a first meeting',
  },
  problems: {
    heading: 'You know what needs solving',
    intro:
      'Many companies have few or no developers of their own. So the business adapts to its systems, instead of the other way around. We think you will recognize some of this:',
    items: [
      { icon: 'Puzzle', title: 'Business systems that chafe', text: 'Customizing them is expensive, so your way of working has to give.' },
      { icon: 'FileSpreadsheet', title: 'Excel and manual steps', text: 'Information is copied by hand between systems and emails.' },
      { icon: 'Hourglass', title: 'Improvements that never happen', text: 'The need is too small for an IT project, even when the benefit is clear.' },
      { icon: 'Link2', title: 'Dependence on vendors', text: 'Every change requires a quote and a spot in someone else’s queue.' },
    ],
    outro:
      'When code becomes almost free, development cost no longer decides what is worth building. What decides is knowledge of the business. And you already have that.',
  },
  how: {
    heading: 'You describe the need. The agents do the craft.',
    intro:
      'Agentic Workflow is our method and Agentic Studio is the platform. Specialized AI agents each take on a well-defined task, and people always make the decisions.',
    steps: [
      { title: 'You talk', text: 'The CEO, CFO or other staff describe their needs in an ordinary meeting. No IT knowledge required.' },
      { title: 'The studio captures it', text: 'The meeting is transcribed and turned into initiatives, requirements and work packages. Anything users will see is first sketched as a clickable prototype.' },
      { title: 'The agents build', text: 'They ask follow-up questions, build the solution and test every change.' },
      { title: 'You approve', text: 'You follow everything in your own portal and test it in a test environment. Nothing goes live without your yes.' },
    ],
    outro:
      'An Agentic Lead from Living IT supports you in the dialogue, and one of our engineers is responsible for quality and operations.',
  },
  trust: {
    heading: 'Safe, open and yours',
    items: [
      { icon: 'KeyRound', title: 'You own the environment', text: 'It is your own, and you decide on security and permissions.' },
      { icon: 'FileCode2', title: 'You own the result', text: 'Code and documentation belong to you. You are never locked in to us or anyone else.' },
      { icon: 'SlidersHorizontal', title: 'You control the information', text: 'You decide how much the system gets access to.' },
      { icon: 'Plug', title: 'It builds on what you have', text: 'We connect the solutions to your business system and build what is missing around it.' },
      { icon: 'ShieldCheck', title: 'IT stays in control', text: 'The business drives the needs and IT sets the boundaries, with full transparency.' },
      { icon: 'BrainCircuit', title: 'Knowledge grows', text: 'Every meeting is saved, and the system understands you better with every conversation.' },
    ],
  },
  impact: {
    heading: 'Impact for our clients',
    text: 'One engineer together with Agentic Studio in practice does the work that would otherwise take a small development department. Development is 5–20 times faster than traditional software development.',
    stats: [
      { value: '1 week', label: 'from start until the first user is working in the environment' },
      { value: '10 min', label: 'from a new request to follow-up questions or a finished implementation' },
      { value: '2,500', label: 'integrations, changes and new tools at one client in six months' },
      { value: '250,000', label: 'lines of code in five weeks from one person and the environment, every change reviewed and tested' },
    ],
  },
  caseStudy: {
    heading: 'Three systems became one, in five weeks',
    text: 'A service company that installs and services home appliances in four regions had two off-the-shelf business systems and a separate finance system. With Agentic Studio they got their own system for the entire flow, from incoming order to invoice. It was rolled out one region at a time, with all history kept.',
    stats: [
      { value: '5 weeks', label: 'from start to system in production' },
      { value: '30+', label: 'modules, from planning to invoicing' },
      { value: '4.5 hours', label: 'median from request to finished change' },
      { value: '2 times/day', label: 'new improvements arrive for testing' },
    ],
    anecdote:
      'During a half-hour meeting, the client spotted an error in the planning. The same day there were decisions, tasks and a design proposal, and the fix was already ready to test.',
    note: '(The client is anonymized.)',
  },
  possibilities: {
    heading: 'Replace what chafes. Build what’s missing.',
    paragraphs: [
      'When development moves this fast, new possibilities open up. Expensive, clunky off-the-shelf systems can be replaced with something shaped around you. Small tools that were never prioritized suddenly become worth building.',
      'Our clients create value in planning, delivery, finance, purchasing, sales and management. It might be smarter planning of raw materials, tracking delivery reliability or fewer manual steps in administration.',
    ],
  },
  faq: {
    heading: 'Frequently asked questions',
    items: [
      { q: 'Who owns the system?', a: 'You do. Everything lives with you and is documented, so an internal team or another vendor can take over.' },
      { q: 'Does quality suffer when things move fast?', a: 'No. Every change is reviewed and tested, and nothing goes live without your approval.' },
      { q: 'Do we need technical skills?', a: 'No. You contribute knowledge of your business. The agents handle the technical side, led by Living IT.' },
      { q: 'Does the AI make decisions for us?', a: 'No. The agents carry out tasks. People decide what gets built and what goes live.' },
      { q: 'What do we need to contribute?', a: 'One person who knows the business and owns the priorities, plus a few short check-ins a week. We take care of the rest.' },
    ],
  },
  start: {
    heading: 'How to get started',
    intro: 'We like to start small, with a concrete problem you want to solve.',
    steps: [
      { title: 'We meet', text: 'One hour about your challenges and what you want to solve first. Free of charge.' },
      { title: 'Demo within 48 hours', text: 'We show a first working solution based on what you told us. Free of charge.' },
      { title: '30-day pilot', text: 'You try the way of working with your real workflows, at a low, fixed cost.' },
      { title: 'You decide', text: 'Once you have seen the value, you choose whether to continue.' },
    ],
  },
  closing: {
    heading: 'Which problem do you want to solve first?',
    text: 'Give us an hour and tell us about an initiative. We will show you what it could look like.',
    cta: 'Contact us',
  },
};

const content = { sv, en };

export function getAgenticStudioContent(lang: SupportedLanguage) {
  return content[lang];
}
