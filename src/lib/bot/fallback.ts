import { site } from "@/lib/site";

const somaliMarkers = [
  "salaam",
  "salam",
  "iska warran",
  "waa",
  "maxay",
  "imisa",
  "qiimo",
  "qiime",
  "albaab",
  "daaqad",
  "guri",
  "ma jiraa",
  "waan",
  "fadlan",
  "mahadsanid",
];

export function detectLanguage(text: string): "en" | "so" {
  const lower = text.toLowerCase();
  return somaliMarkers.some((marker) => lower.includes(marker)) ? "so" : "en";
}

type Reply = { en: string; so: string };

const replies: { test: RegExp; reply: Reply }[] = [
  {
    test: /price|cost|qiim|imisa|lacag/i,
    reply: {
      en: `Windows begin around USD 480 per set and sliding partitions from USD 1,250, though the final specification is priced after our complimentary survey. Shall I arrange a site visit?`,
      so: `Daaqadaha waxay ka bilaabmaan USD 480 halkii set, qeybaha simbiriirixan (sliding) waxay ka bilaabmaan USD 1,250 — qiimaha rasmiga ah waxaa lagu go'aamiyaa ka dib booqasho lab-lab ah. Ma rabtaa inaan booqasho goob u diyaariyo?`,
    },
  },
  {
    test: /lead time|how long|muddo|imisa maalmood|waqti/i,
    reply: {
      en: `Fabrication runs four to nine weeks depending on the system, with installation scheduled around your programme. May I take your name and number so the studio can confirm dates?`,
      so: `Samaynta waxay qaadataa afar ilaa sagaal toddobaad iyadoo ku xiran nooca nidaamka, rakibitaanka waxaa lagu qorsheeyaa jadwalkaaga. Ma i siin kartaa magacaaga iyo lambarkaaga si istuudiyaha u xaqiijiyo taariikhaha?`,
    },
  },
  {
    test: /consult|site visit|booqasho|kulan|survey/i,
    reply: {
      en: `Our design and on-site consultation is complimentary. Share your name, number and location and the studio will call to agree a time — or reach us on ${site.phone}.`,
      so: `Latalinta naqshadeynta iyo booqashada goobta waa lacag la'aan. Noo sheeg magacaaga, lambarkaaga iyo goobtaada, istuudiyaha ayaa ku soo wacaya — ama nagala soo xiriir ${site.phone}.`,
    },
  },
  {
    test: /window|daaqad/i,
    reply: {
      en: `Our thermally broken window systems hold slim sightlines and cope well with coastal glare and heat. Which openings are you glazing?`,
      so: `Nidaamyadeena daaqadaha ee kulaylka celiya waxay leeyihiin xariiq nadiif ah, waxayna u adkaystaan qorraxda iyo kulaylka xeebta. Waa kuwee furitaanada aad rabto?`,
    },
  },
  {
    test: /door|albaab|pivot|stacking/i,
    reply: {
      en: `From monolith pivot entrances to six-metre stacking systems, every leaf is balanced on the bench before it leaves the workshop. What width are you working with?`,
      so: `Laga bilaabo albaabada pivot-ka waaweyn ilaa nidaamyada stacking-ga lix mitir, mid kasta waxaa lagu miisaamaa bencka ka hor inta uusan warshadda ka bixin. Ballaca intee le'eg baad haysataa?`,
    },
  },
  {
    test: /furniture|alaab|credenza|wardrobe|kursi/i,
    reply: {
      en: `Bespoke joinery is dimensioned to your room — fluted oak, patinated aluminium, push-latch hardware. Tell me the piece you have in mind.`,
      so: `Alaabta gaarka ah waxaa lagu qiyaasaa qolkaaga — oak fluted, aluminium patinated, iyo qalab push-latch. Ii sheeg alaabta aad maskaxda ku haysato.`,
    },
  },
];

const greeting: Reply = {
  en: `Welcome to ${site.name}. I can talk you through our aluminium systems, bespoke furniture and lead times — or arrange a complimentary site visit. How may I help?`,
  so: `Ku soo dhawoow ${site.name}. Waan kaala hadli karaa nidaamyada aluminium, alaabta gaarka ah iyo waqtiga samaynta — ama waan u diyaarin karaa booqasho goob lacag la'aan. Sidee kaan caawin karaa?`,
};

const fallback: Reply = {
  en: `I can help with specifications, finishes, lead times and pricing. If it is easier, share your name and number with the button below and the studio will call you on ${site.phone}.`,
  so: `Waan ka caawin karaa qeexitaanka, dhameystirka, waqtiga samaynta iyo qiimaha. Haddii ay ka fudud tahay, magacaaga iyo lambarkaaga ku dir badhanka hoose, istuudiyaha ayaa kugu soo wacaya ${site.phone}.`,
};

/**
 * Deterministic bilingual replies used when OPENAI_API_KEY is absent so the
 * widget still demonstrates the concierge experience.
 */
export function scriptedReply(userMessage: string): {
  content: string;
  language: "en" | "so";
} {
  const language = detectLanguage(userMessage);
  const trimmed = userMessage.trim();

  if (trimmed.length === 0) {
    return { content: greeting[language], language };
  }

  const match = replies.find(({ test }) => test.test(trimmed));
  const reply = match?.reply ?? fallback;
  return { content: reply[language], language };
}

export function greetingFor(language: "en" | "so" = "en"): string {
  return greeting[language];
}
