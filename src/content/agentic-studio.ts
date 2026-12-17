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
    text: 'Era vanliga verksamhetsmöten blir nya digitala lösningar direkt. Utan kravspecifikationer, utan egen utvecklingsavdelning och utan långa IT-projekt.',
    cta: 'Boka ett första möte',
  },
  problems: {
    heading: 'Ni vet vad som behöver lösas',
    intro: 'Utan egna utvecklare får verksamheten anpassa sig efter systemen, i stället för tvärtom. Känner ni igen något av det här?',
    items: [
      { icon: 'Puzzle', title: 'Affärssystem som skaver', text: 'Att anpassa dem kostar för mycket, så arbetssättet får ge vika.' },
      { icon: 'FileSpreadsheet', title: 'Excel och manuella moment', text: 'Information skrivs av för hand mellan system och mejl.' },
      { icon: 'Hourglass', title: 'Förbättringar som aldrig blir av', text: 'Behovet är för litet för ett IT-projekt, även när nyttan är tydlig.' },
      { icon: 'Link2', title: 'Beroende av leverantörer', text: 'Varje ändring kräver en offert och en plats i någon annans kö.' },
    ] as IconItem[],
    outro: 'När kod nästan blir gratis är det kunskapen om verksamheten som avgör vad som är värt att bygga. Och den har ni redan.',
  },
  how: {
    heading: 'Ni beskriver behovet. Agenterna gör hantverket.',
    steps: [
      { title: 'Ni berättar', text: 'Ni beskriver era behov på ett vanligt möte. Ingen IT-kunskap behövs.' },
      { title: 'Studion fångar upp', text: 'Mötet blir krav och arbetspaket, och det som syns för användarna ritas först som ett klickbart förslag.' },
      { title: 'Agenterna bygger', text: 'Specialiserade AI-agenter ställer följdfrågor, bygger lösningen och testar varje förändring.' },
      { title: 'Ni godkänner', text: 'Ni testar i en egen testmiljö. Inget går live utan ert ja.' },
    ] as Step[],
    outro: 'En Agentic Lead från Living IT stöttar er i dialogen, och en av våra ingenjörer ansvarar för kvalitet och drift.',
  },
  trust: {
    heading: 'Tryggt, öppet och ert',
    items: [
      { icon: 'KeyRound', title: 'Ni äger allt', text: 'Miljö, kod och dokumentation är er. Ni blir aldrig låsta till oss eller någon annan.' },
      { icon: 'SlidersHorizontal', title: 'Ni styr informationen', text: 'Ni bestämmer hur mycket systemet får ta del av.' },
      { icon: 'Plug', title: 'Bygger på det ni har', text: 'Vi kopplar ihop lösningarna med ert affärssystem och bygger det som saknas runt det.' },
      { icon: 'ShieldCheck', title: 'IT behåller kontrollen', text: 'Verksamheten driver behoven och IT sätter ramarna, med full insyn.' },
    ] as IconItem[],
  },
  impact: {
    heading: 'Tre system blev ett, på fem veckor',
    text: 'Ett servicebolag i fyra regioner ersatte två affärssystem och ett ekonomisystem med ett eget system för hela flödet, från beställning till faktura. Utvecklingen går 5–20 gånger snabbare än traditionell mjukvaruutveckling.',
    stats: [
      { value: '5 veckor', label: 'från start till system i drift' },
      { value: '30+', label: 'moduler, från planering till faktura' },
      { value: '4,5 timmar', label: 'i median från önskemål till färdig förändring' },
      { value: '250 000', label: 'rader kod på fem veckor, varje förändring granskad och testad' },
    ] as Stat[],
    note: 'Kunden är anonymiserad.',
  },
  start: {
    heading: 'Så kommer ni igång',
    intro: 'Det enda ni behöver är en person som känner verksamheten och några korta avstämningar i veckan.',
    steps: [
      { title: 'Vi träffas', text: 'En timme om vad ni vill lösa först. Kostnadsfritt.' },
      { title: 'Demo inom 48 timmar', text: 'En första fungerande lösning. Kostnadsfritt.' },
      { title: 'Pilot i 30 dagar', text: 'Med era verkliga flöden, till en låg och förutbestämd kostnad.' },
      { title: 'Ni bestämmer', text: 'När ni sett värdet väljer ni om ni vill fortsätta.' },
    ] as Step[],
  },
  closing: {
    heading: 'Vilket problem vill ni lösa först?',
    cta: 'Kontakta oss',
  },
};

const en: typeof sv = {
  title: 'Agentic Studio',
  metaDescription:
    'Your own tailor-made systems, without an in-house development team. You describe your needs in ordinary meetings, and our AI agents build the solution under human control.',
  hero: {
    tagline: 'From conversation to working solution – in days, not months',
    text: 'Your everyday business meetings turn straight into new digital solutions. No requirement specs, no in-house development team and no lengthy IT projects.',
    cta: 'Book a first meeting',
  },
  problems: {
    heading: 'You know what needs solving',
    intro: 'Without developers of your own, the business has to adapt to its systems instead of the other way around. Sound familiar?',
    items: [
      { icon: 'Puzzle', title: 'Business systems that chafe', text: 'Customizing them costs too much, so your way of working has to give.' },
      { icon: 'FileSpreadsheet', title: 'Excel and manual steps', text: 'Information is copied by hand between systems and emails.' },
      { icon: 'Hourglass', title: 'Improvements that never happen', text: 'The need is too small for an IT project, even when the benefit is clear.' },
      { icon: 'Link2', title: 'Dependence on vendors', text: 'Every change requires a quote and a spot in someone else’s queue.' },
    ],
    outro: 'When code becomes almost free, knowledge of the business decides what is worth building. And you already have that.',
  },
  how: {
    heading: 'You describe the need. The agents do the craft.',
    steps: [
      { title: 'You talk', text: 'You describe your needs in an ordinary meeting. No IT knowledge required.' },
      { title: 'The studio captures it', text: 'The meeting becomes requirements and work packages, and anything users will see is first sketched as a clickable prototype.' },
      { title: 'The agents build', text: 'Specialized AI agents ask follow-up questions, build the solution and test every change.' },
      { title: 'You approve', text: 'You test in your own test environment. Nothing goes live without your yes.' },
    ],
    outro: 'An Agentic Lead from Living IT supports you in the dialogue, and one of our engineers is responsible for quality and operations.',
  },
  trust: {
    heading: 'Safe, open and yours',
    items: [
      { icon: 'KeyRound', title: 'You own everything', text: 'Environment, code and documentation are yours. You are never locked in to us or anyone else.' },
      { icon: 'SlidersHorizontal', title: 'You control the information', text: 'You decide how much the system gets access to.' },
      { icon: 'Plug', title: 'Builds on what you have', text: 'We connect the solutions to your business system and build what is missing around it.' },
      { icon: 'ShieldCheck', title: 'IT stays in control', text: 'The business drives the needs and IT sets the boundaries, with full transparency.' },
    ],
  },
  impact: {
    heading: 'Three systems became one, in five weeks',
    text: 'A service company in four regions replaced two business systems and a finance system with its own system for the entire flow, from order to invoice. Development is 5–20 times faster than traditional software development.',
    stats: [
      { value: '5 weeks', label: 'from start to system in production' },
      { value: '30+', label: 'modules, from planning to invoicing' },
      { value: '4.5 hours', label: 'median from request to finished change' },
      { value: '250,000', label: 'lines of code in five weeks, every change reviewed and tested' },
    ],
    note: 'The client is anonymized.',
  },
  start: {
    heading: 'How to get started',
    intro: 'All you need is one person who knows the business and a few short check-ins a week.',
    steps: [
      { title: 'We meet', text: 'One hour about what you want to solve first. Free of charge.' },
      { title: 'Demo within 48 hours', text: 'A first working solution. Free of charge.' },
      { title: '30-day pilot', text: 'With your real workflows, at a low, fixed cost.' },
      { title: 'You decide', text: 'Once you have seen the value, you choose whether to continue.' },
    ],
  },
  closing: {
    heading: 'Which problem do you want to solve first?',
    cta: 'Contact us',
  },
};

const content = { sv, en };

export function getAgenticStudioContent(lang: SupportedLanguage) {
  return content[lang];
}
