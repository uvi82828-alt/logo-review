import { LogoCase } from './types';

// Tech Industry Cases (示例数据)
export const techCases: LogoCase[] = [
  {
    id: 'spotify-logo-analysis',
    brandName: 'Spotify',
    industry: 'tech',
    styles: ['modern', 'minimalist'],
    colors: ['green', 'black'],
    imageUrl: '/images/inspiration/tech/spotify/spotify-logo-hero.svg',
    designConcept: `Spotify turns audio streaming into a visible signal: three white arcs radiate from the left edge of a green circle and read instantly as sound in motion. The arcs tilt slightly off horizontal, suggesting an equalizer mid-playback rather than a static icon. No notes, no instruments, no headphones — the logo visualizes the act of listening, then removes every element that is not the idea.`,
    styleAnalysis: `The identity is modern and minimalist by construction. Fifteen years of redesigns removed the square badge, the decorative borders, the wordmark container and the licensed typeface until only one circle, three arcs and one colour remained. Because icon and wordmark are separate assets, the system stays legible from a 16-pixel favicon to a festival stage while each touchpoint deploys the right element without fragmenting the brand.`,
    colorPalette: [
      { color: '#1DB954', name: 'Signal Green' },
      { color: '#191414', name: 'Stage Black' },
      { color: '#FFFFFF', name: 'Arc White' }
    ],
    fontRecommendation: {
      primary: 'Spotify Mix-inspired Variable Sans',
      secondary: 'Circular / geometric sans-serif',
      reason: 'A rounded geometric sans-serif echoes the curves of the sound-wave arcs and stays approachable at interface sizes. Spotify moved from the licensed Circular to its own variable font, Spotify Mix, in 2024 — the same shift from borrowed to owned typography that lets a mature identity tune every weight and width to its own content.'
    },
    industryAnalysis: `Spotify is the clearest case in tech of a brand that won by choosing the colour its category had abandoned. While the sector consolidated around blue, Spotify claimed green and made it work as a logo on its own — a colour association most companies spend decades chasing. The sound-wave metaphor also survives the removal of the wordmark, which is why the mark carries an app icon, a podcast badge or a stage backdrop without a single caption.`,
    sourceUrl: 'https://newsroom.spotify.com/2024-05-22/introducing-spotify-mix-our-new-and-exclusive-font/',
    publishedAt: '2026-09-19'
  },
  {
    id: 'slack-logo-design',
    brandName: 'Slack',
    industry: 'tech',
    styles: ['modern', 'geometric'],
    colors: ['multi-color', 'purple', 'red', 'yellow', 'green', 'blue'],
    imageUrl: '/images/inspiration/tech/slack/slack-logo-hero.png',
    designConcept: `Slack's mark is a four-color pinwheel of four droplets and four lozenges — a flower, a cluster of speech bubbles and an abstracted hashtag at the same time. The 2019 Pentagram redesign kept the four diagonal axes of the original 2013 octothorpe, replaced its plaid argyle pattern with two new geometric primitives, and reduced eleven colors to four: red, yellow, green and blue. The deep aubergine sidebar carries the whole system.`,
    styleAnalysis: `The Slack logo is modern and geometric without being cold. Simple, high-contrast shapes give the mark identical reproduction in print, on screen and in embroidery, while the droplet geometry reads unmistakably as conversation. Every element that made the previous identity fragile — the 18-degree rotation, the eleven-color plaid, the rounded wordmark scrawl — was removed. What survived is the structural DNA that made the mark recognizable.`,
    colorPalette: [
      { color: '#4A154B', name: 'Aubergine' },
      { color: '#E01E5A', name: 'Slack Red' },
      { color: '#ECB22E', name: 'Slack Yellow' },
      { color: '#2EB67D', name: 'Slack Green' },
      { color: '#36C5F0', name: 'Slack Blue' }
    ],
    fontRecommendation: {
      primary: 'Lato (Slack custom variant)',
      secondary: 'Open Sans',
      reason: 'A lowercase humanist sans-serif keeps the wordmark informal and approachable while gaining the geometric precision needed to reproduce cleanly from a 16px favicon to a conference wall.'
    },
    industryAnalysis: `Slack is a deliberate departure from enterprise-software convention. Where most collaboration tools default to white, grey and corporate blue, Slack anchors a deep aubergine surface and codifies four logo colors as UI signals — urgency, recognition, presence and exchange. The four-color mark is instantly distinguishable from every competitor, and it is the only major enterprise logo that works equally well as a single-color symbol.`,
    sourceUrl: 'https://slack.com/intl/en-in/blog/news/say-hello-new-logo',
    publishedAt: '2026-09-19'
  },
  {
    id: 'airbnb-logo-design',
    brandName: 'Airbnb',
    industry: 'tech',
    styles: ['modern', 'minimalist'],
    colors: ['red', 'white'],
    imageUrl: '/images/inspiration/tech/airbnb/airbnb-logo-hero@2x.png',
    designConcept: `Airbnb's logo, the "Bélo," is a single continuous stroke that doubles back on itself to read four ways at once: a person with raised arms, a location pin, an upside-down heart, and the lowercase letter A. Unveiled on 16 July 2014, it does not illustrate the product — it describes a feeling. DesignStudio built the mark around a rule attributed to the designer Kurt Wiedemann: a great logo is something you can draw in the sand with your toe. No gradient, no shading, no enclosed shapes — the identity lives entirely in the stroke's proportions and the loop's geometry, so it survives a napkin, a towel or a sixteen-pixel icon.`,
    styleAnalysis: `The Airbnb identity is modern and minimalist by construction. The 2014 rebrand removed the two-tone lettering, the shading and the playful inflation of the earlier wordmarks and kept only a stroke. Because the mark is continuous there are no gaps to misalign and no separate elements to lose; because it is geometric rather than illustrative it can be redrawn, animated or extended without an illustrator; and because it is deliberately ambiguous it never forces the viewer to choose between its four readings. The 2018 Airbnb Cereal typeface — six weights designed with Dalton Maag "from button to billboard" — supplies the clarity the symbol deliberately leaves out.`,
    colorPalette: [
      { color: '#FF5A5F', name: 'Rausch' },
      { color: '#FFFFFF', name: 'White' },
      { color: '#00A699', name: 'Babu' },
      { color: '#FC642D', name: 'Arches' },
      { color: '#484848', name: 'Hof' },
      { color: '#767676', name: 'Foggy' }
    ],
    fontRecommendation: {
      primary: 'Airbnb Cereal',
      secondary: 'Circular',
      reason: 'Airbnb Cereal is a bespoke six-weight family designed with the type foundry Dalton Maag in 2018, engineered for every surface the brand touches with a higher x-height and sturdier bowls that keep small text legible. It replaced a customized cut of Circular, which had given the 2014 wordmark its warm, rounded, lowercase tone.'
    },
    industryAnalysis: `Airbnb's Bélo is a paradigm shift in tech branding — away from generic, product-illustrating marks and toward human-centered design that tells an emotional story. Where competitors defaulted to corporate blue, Airbnb claimed a warm coral red named after its founding street and paired it with white space disciplined enough for a booking platform. The mark works independently of language, which is why the company can invite hosts to reinterpret it as a community asset. The result is a global symbol that proves a tech brand can be warm without being vague.`,
    sourceUrl: 'https://www.design.studio/work/air-bnb',
    publishedAt: '2026-09-19'
  },
  {
    id: 'uber-logo-design',
    brandName: 'Uber',
    industry: 'tech',
    styles: ['minimalist', 'modern'],
    colors: ['black', 'white'],
    imageUrl: '/images/inspiration/tech/uber/uber-logo-hero.png',
    designConcept: `Uber has replaced its identity more often in fifteen years than most global brands manage in fifty, and the marks tell the story of the company learning what it is. A red-and-black "UC" monogram for UberCab (2009-2010) gave way to a silver U in a black square (2012-2016), then to the in-house "bit and atom" circle (February 2016) — a small square held inside a simple ring, shipped with sixty-five country-specific palettes. In September 2018 Wolff Olins, MCKL and Uber's internal team deleted the symbol entirely and returned to the name: "Uber" set in Uber Move, white on black. The 2018 mark is deliberately empty of proposition. A symbol has to mean something, and meanings age; a name carries only itself and ages at the speed of the company. "Seeing Uber and knowing Uber" was the brief, and two words of custom type plus two colours were the whole answer.`,
    styleAnalysis: `The Uber wordmark is modern and minimalist in the strictest sense: the palette is black and white at the highest available contrast, the letterforms are the only ornament, and the design principle was subtraction — "let in the light, embrace the black; invest in a wordmark, not a symbol; bring back the U." Uber Move is geometric and slightly condensed, drawn by Jeremy Mickel of MCKL with Wolff Olins from twentieth-century geometric grotesques refracted through the type of transit systems: airport signage, the New York subway, the London Underground. Subtly rounded terminals soften a mark that could read as severe, and a lowercase "a" borrowed from a grotesque keeps the system from feeling machine-made. It ships in four weights and two optical sizes, Display and Text, so one mark can be tracked tight for a windshield and spaced open for body copy. Because it holds no internal detail, it reproduces identically from a 16-pixel favicon to an airport banner, and the "U" doubles as a composition frame that wraps campaign photography without ever being redrawn.`,
    colorPalette: [
      { color: '#000000', name: 'Uber Black' },
      { color: '#FFFFFF', name: 'White' },
      { color: '#276EF1', name: 'Safety Blue' }
    ],
    fontRecommendation: {
      primary: 'Uber Move',
      secondary: 'Helvetica Neue',
      reason: 'Uber Move was drawn in 2018 by Jeremy Mickel of MCKL with Wolff Olins and Uber\'s internal brand team. It takes the geometric sans-serifs of the early twentieth century — Futura and Neuzeit Grotesk among them — and refracts them through transit-system typography, so it reads as a face people already know how to read quickly. It ships in four weights and two optical sizes: Display, tracked tight for headlines and the wordmark, and Text, spaced generously for body copy. A lowercase "a" borrowed from a grotesque supplies the small human irregularity that keeps the system from feeling machine-made. Helvetica Neue serves as a neutral fallback for third-party contexts.'
    },
    industryAnalysis: `Uber is the tech sector's clearest demonstration that a logo does not have to illustrate the product. Rides, delivery, freight and public transit are four businesses, and the conventional answer would have been an abstract symbol broad enough to cover all of them. Uber went the other way, and made the name itself the mark. The monochrome system is also a globalisation strategy: black and white survive every print process and cultural context, while saturated colour carries meanings that do not always travel across the more than seventy countries Uber operates in. Safety Blue (#276EF1) is rationed on purpose — reserved by the brand guide for "moments of support, assurance and delight" such as contacting a driver, sharing a trip or reaching an emergency control, the moments when a stranger is trusting a stranger. The result is an identity that behaves like infrastructure: legible at a glance in a strange city at night, and identical on a windshield, a restaurant bag and a warehouse wall.`,
    sourceUrl: 'https://www.dezeen.com/2018/09/14/uber-rebrand-wolff-olins-black-white-wordmark-logo-typography',
    publishedAt: '2026-09-19'
  },
  {
    id: 'notion-logo-design',
    brandName: 'Notion',
    industry: 'tech',
    styles: ['minimalist', 'modern'],
    colors: ['black', 'white'],
    imageUrl: '/images/inspiration/tech/notion/notion-logo-hero@2x.png',
    designConcept: `Notion's logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#000000', name: 'Black' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `Notion's visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of tech while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  },
  {
    id: 'zoom-logo-design',
    brandName: 'Zoom',
    industry: 'tech',
    styles: ['modern', 'minimalist'],
    colors: ['blue', 'white'],
    imageUrl: '/images/inspiration/tech/zoom/zoom-logo-hero@2x.png',
    designConcept: `Zoom's logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#2D8CFF', name: 'Zoom Blue' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `Zoom's visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of tech while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  },
  {
    id: 'under-armour-logo-design',
    brandName: 'Under Armour',
    industry: 'tech',
    styles: ['modern', 'geometric'],
    colors: ['black', 'gray', 'white'],
    imageUrl: '/images/inspiration/tech/under-armour-logo-design/under-armour-logo-design-hero.svg',
    designConcept: `Under Armour's logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#000000', name: 'Black' },
      { color: '#7A7A7A', name: 'Performance Gray' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `Under Armour's visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of tech while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  }
,
  {
    id: 'stripe-logo-design',
    brandName: 'Stripe',
    industry: 'tech',
    styles: ['modern', 'gradient'],
    colors: ['purple', 'blue', 'multi-color'],
    imageUrl: '/images/inspiration/tech/stripe/stripe-logo-hero.png',
    designConcept: `Stripe's logo design bridges financial infrastructure and developer-first technology. The identity uses a clean wordmark, vibrant color, and modern digital cues to make complex payment systems feel approachable and elegant.`,
    styleAnalysis: `The design works because it combines restrained typography with a distinctive color system. It feels technical without becoming cold, and polished without relying on unnecessary decoration.`,
    colorPalette: [
      { color: '#635BFF', name: 'Stripe Purple' },
      { color: '#00AAFF', name: 'Stripe Blue' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'FF Stripe',
      secondary: 'Inter',
      reason: "A precise, interface-ready sans-serif supports Stripe's developer platform positioning while keeping the brand readable across dashboards, documentation, and marketing pages."
    },
    industryAnalysis: `Stripe demonstrates how technology brands can use visual clarity to make infrastructure feel trustworthy. The logo supports a product category where credibility, speed, and developer usability all need to be communicated at once.`,
    publishedAt: '2026-08-23'
  }
];

// Food & Beverage Industry Cases
export const foodBeverageCases: LogoCase[] = [
  {
    id: 'starbucks-logo-design',
    brandName: 'Starbucks',
    industry: 'food-beverage',
    styles: ['vintage', 'luxury'],
    colors: ['green', 'white'],
    imageUrl: '/images/inspiration/starbucks-logo.png',
    designConcept: `Starbucks' iconic siren logo draws from maritime mythology, featuring a twin-tailed mermaid encircled by the brand name. The design evokes the seafaring tradition of early coffee traders while creating a sense of mystery and allure. The green color palette connects to freshness and growth, while the detailed illustration style conveys craftsmanship and heritage. The siren represents seduction and temptation—fitting for a brand that invites customers to indulge in coffee culture.`,
    styleAnalysis: `The Starbucks logo exemplifies how vintage design elements can create timeless brand recognition. The circular emblem format recalls classical coinage and maritime badges, establishing heritage and authenticity. Despite the detailed illustration, the design remains scalable through careful simplification over time. The monochromatic green palette creates instant recognition while the symmetrical composition provides visual stability. The evolution from detailed to simplified demonstrates the brand's confidence in its market position.`,
    colorPalette: [
      { color: '#00704A', name: 'Starbucks Green' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Freight Sans',
      secondary: 'Lander Style',
      reason: 'Freight Sans provides a warm, approachable sans-serif that balances modernity with tradition. Its slightly rounded forms complement the organic shapes of the siren illustration while maintaining excellent readability across signage and packaging.'
    },
    industryAnalysis: `Starbucks' logo demonstrates the power of distinctive symbolism in food and beverage branding. While most coffee chains opt for simple wordmarks or generic coffee cup imagery, Starbucks' mythological siren creates a unique brand narrative that transcends product. The logo's success lies in its ability to represent not just coffee, but an entire experience—the "third place" between home and work. The green mermaid has become so iconic that the brand eventually removed the text entirely, confident that the symbol alone carries the brand identity. This level of recognition is rare in the food industry and demonstrates the value of investing in distinctive, meaningful logo design.`,
    publishedAt: '2026-08-04'
  }
,
  {
    id: 'mcdonalds-logo-design',
    brandName: "McDonald's",
    industry: 'food-beverage',
    styles: ['modern', 'geometric'],
    colors: ['yellow', 'gold', 'red'],
    imageUrl: '/images/inspiration/food-beverage/mcdonalds/mcdonalds-logo-hero.svg',
    designConcept: `McDonald's's logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#FFC72C', name: "McDonald's Yellow" },
      { color: '#DA291C', name: "McDonald's Red" },
      { color: '#000000', name: 'Black' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `McDonald's's visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of food beverage while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  },
  {
    id: 'subway-logo-design',
    brandName: 'Subway',
    industry: 'food-beverage',
    styles: ['modern', 'dynamic'],
    colors: ['green', 'yellow'],
    imageUrl: '/images/inspiration/food-beverage/subway/subway-logo-hero.png',
    designConcept: `Subway's logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#008938', name: 'Subway Green' },
      { color: '#FFC72C', name: 'Subway Yellow' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `Subway's visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of food beverage while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  },
  {
    id: 'kfc-logo-design',
    brandName: 'KFC',
    industry: 'food-beverage',
    styles: ['classic', 'modern'],
    colors: ['red', 'white', 'black'],
    imageUrl: '/images/inspiration/food-beverage/kfc/kfc-logo-hero.svg',
    designConcept: `KFC's logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#E4002B', name: 'KFC Red' },
      { color: '#FFFFFF', name: 'White' },
      { color: '#000000', name: 'Black' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `KFC's visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of food beverage while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  },
  {
    id: 'dunkin-logo-design',
    brandName: "Dunkin'",
    industry: 'food-beverage',
    styles: ['playful', 'modern'],
    colors: ['orange', 'pink'],
    imageUrl: '/images/inspiration/food-beverage/dunkin/dunkin-logo-hero.png',
    designConcept: `Dunkin''s logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#FF671F', name: 'Dunkin Orange' },
      { color: '#DA1884', name: 'Dunkin Pink' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `Dunkin''s visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of food beverage while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  },
  {
    id: 'chipotle-logo-design',
    brandName: 'Chipotle',
    industry: 'food-beverage',
    styles: ['vintage', 'modern'],
    colors: ['brown', 'red', 'white'],
    imageUrl: '/images/inspiration/food-beverage/chipotle/chipotle-logo-hero.png',
    designConcept: `Chipotle's logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#451400', name: 'Chipotle Brown' },
      { color: '#A81612', name: 'Chipotle Red' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `Chipotle's visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of food beverage while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  },
  {
    id: 'coca-cola-logo-design',
    brandName: 'Coca-Cola',
    industry: 'food-beverage',
    styles: ['classic', 'script'],
    colors: ['red', 'white'],
    imageUrl: '/images/inspiration/food-beverage/coca-cola/coca-cola-logo-hero@2x.png',
    designConcept: `Coca-Cola's logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#F40009', name: 'Coca-Cola Red' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `Coca-Cola's visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of food beverage while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  }
];

// Fashion Industry Cases
export const fashionCases: LogoCase[] = [
  {
    id: 'nike-logo-design',
    brandName: 'Nike',
    industry: 'fashion',
    styles: ['minimalist', 'modern'],
    colors: ['black', 'white'],
    imageUrl: '/images/inspiration/nike-logo.png',
    designConcept: `Nike's iconic Swoosh represents motion, speed, and the wing of the Greek goddess of victory. The simple curved checkmark suggests forward movement and achievement, perfectly encapsulating the brand's athletic focus. The design's genius lies in its radical simplicity—a single stroke that conveys energy, performance, and aspiration. The Swoosh works because it feels inherently dynamic, creating a sense of action and progress.`,
    styleAnalysis: `The Nike Swoosh is perhaps the ultimate example of minimalist logo design. Created in 1971 for just $35, the design's enduring success proves that simplicity and meaning trump complexity every time. The single curved line achieves remarkable expressiveness through careful proportion and curve quality. The design's versatility allows it to work across every conceivable application—from shoe uppers to stadium signage, from monochromatic to full-color applications. The logo demonstrates that the most powerful designs often contain the fewest elements.`,
    colorPalette: [
      { color: '#000000', name: 'Black' },
      { color: '#FFFFFF', name: 'White' },
      { color: '#FEFEFE', name: 'Nike White' }
    ],
    fontRecommendation: {
      primary: 'Futura Bold',
      secondary: 'Helvetica Neue',
      reason: 'Futura Bold\'s geometric forms and bold weight create immediate impact, perfectly complementing the Swoosh\'s dynamic curve. The font\'s modern aesthetic aligns with Nike\'s forward-thinking brand positioning while maintaining excellent readability across sportswear applications.'
    },
    industryAnalysis: `Nike's Swoosh represents the pinnacle of sports and fashion logo design. The logo's ability to transcend its original context (athletic footwear) to become a global fashion statement demonstrates the power of strong symbolic design. The Swoosh succeeds because it captures an essential truth about motion and achievement that resonates across cultures and demographics. In the fashion industry, where logos often serve as status symbols, the Nike Swoosh achieves the rare feat of being simultaneously ubiquitous and desirable. The design's minimalism allows it to remain fresh and modern despite decades of use, proving that well-conceived simplicity never goes out of style. The logo's evolution from product identifier to cultural icon shows how powerful visual identity can become when it taps into universal human aspirations.`,
    publishedAt: '2026-08-04'
  },
  {
    id: 'adidas-logo-design',
    brandName: 'Adidas',
    industry: 'fashion',
    styles: ['modern', 'geometric'],
    colors: ['black', 'white'],
    imageUrl: '/images/inspiration/fashion/adidas-logo-design/adidas-hero.jpg',
    designConcept: `Adidas three stripes began as functional reinforcement on shoe uppers, evolving into one of the most recognizable patterns in branding. The modern Performance logo encodes performance, experience, and future in three parallel strokes.`,
    styleAnalysis: `The Adidas identity succeeds because it stays simple enough to be everywhere, but distinctive enough to be unmistakable. The three-stroke pattern survives on tiny app icons, massive stadium branding, embroidery, and screenprint—no gradient, no interior detail, just silhouette.`,
    colorPalette: [
      { color: '#000000', name: 'Black' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Adidas Sans',
      secondary: 'Helvetica Neue',
      reason: 'A bold, geometric sans-serif that feels modern without trying to be trendy. Rounded letterforms give the typography a friendly, approachable quality that balances the precision of the three-stripe mark.'
    },
    industryAnalysis: `Adidas turned a structural shoe reinforcement into a global symbol. The three stripes function as logo, product detail, and design pattern simultaneously—on a shoe sidewall, the mark is both brand signature and structural element. This integration is what makes Adidas branding feel natural rather than imposed.`,
    publishedAt: '2026-08-23'
  }
,
  {
    id: 'chanel-logo-design',
    brandName: 'Chanel',
    industry: 'fashion',
    styles: ['luxury', 'classic'],
    colors: ['black', 'white'],
    imageUrl: '/images/inspiration/fashion/chanel/chanel-logo-hero.webp',
    designConcept: `Chanel's logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#000000', name: 'Chanel Black' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `Chanel's visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of fashion while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  },
  {
    id: 'gucci-logo-design',
    brandName: 'Gucci',
    industry: 'fashion',
    styles: ['luxury', 'classic'],
    colors: ['black', 'gold', 'green', 'red'],
    imageUrl: '/images/inspiration/fashion/gucci-logo-design/gucci-hero.jpg',
    designConcept: `Gucci's logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#000000', name: 'Black' },
      { color: '#C19A6B', name: 'Gold' },
      { color: '#006241', name: 'Gucci Green' },
      { color: '#B6002D', name: 'Gucci Red' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `Gucci's visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of fashion while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  },
  {
    id: 'louis-vuitton-logo-design',
    brandName: 'Louis Vuitton',
    industry: 'fashion',
    styles: ['luxury', 'classic'],
    colors: ['brown', 'gold'],
    imageUrl: '/images/inspiration/fashion/louis-vuitton-logo-design/hero-louis-vuitton-brand-scene.jpg',
    designConcept: `Louis Vuitton's logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#3A2416', name: 'Louis Vuitton Brown' },
      { color: '#B08D57', name: 'Gold' },
      { color: '#F5E6C8', name: 'Canvas Beige' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `Louis Vuitton's visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of fashion while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  },
  {
    id: 'prada-logo-design',
    brandName: 'Prada',
    industry: 'fashion',
    styles: ['minimalist', 'luxury'],
    colors: ['black', 'white'],
    imageUrl: '/images/inspiration/fashion/prada-logo-design/prada-logo-design-hero.jpg',
    designConcept: `Prada's logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#000000', name: 'Prada Black' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `Prada's visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of fashion while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  }
];

// Health & Beauty Industry Cases
export const healthBeautyCases: LogoCase[] = [
  {
    id: 'dove-logo-design',
    brandName: 'Dove',
    industry: 'health-beauty',
    styles: ['minimalist', 'modern'],
    colors: ['blue', 'white', 'gold'],
    imageUrl: '/images/inspiration/health-beauty/dove/dove-logo-hero.png',
    designConcept: `The Dove logo leads with a literal symbol of the thing it is named after. A golden dove sits with a custom cursive wordmark in deep blue — one element whispers, the other glows. For a brand built on mildness and the promise that its products will never strip or irritate the skin, the bird is not decoration: it is the whole positioning compressed into a single image. "Dove" is an ordinary English word with several meanings, and the symbol removes the ambiguity instantly, so consumers feel gentleness before they read a word of copy.`,
    styleAnalysis: `The identity is minimalist and modern through restraint rather than reduction. The wordmark is a connected italic script with no sharp terminals — even the "v" is smoothed into a gentle valley — while the bird is stylised and geometric, rendered in a warm gold that gives it dimension. The typography was contrarian for its era: 1950s personal care brands projected industrial efficiency with bold grotesques, and Dove's handwriting-like script said the opposite — this product is personal, not clinical. Both components are separable, so the gold silhouette works alone on caps, packaging seals and app icons where the script would collapse.`,
    colorPalette: [
      { color: '#003E7E', name: 'Dove Blue' },
      { color: '#D5B470', name: 'Dove Gold' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Custom cursive (Ian Brignell)',
      secondary: 'Humanist serif italic',
      reason: 'The wordmark is a bespoke connected cursive by Canadian lettering artist Ian Brignell, whose portfolio includes Smirnoff, Budweiser and Hershey\'s. The capital "D" opens with a curve that echoes the shape of the dove\'s wing, and the linked lowercase letters suggest fluidity and moisture — the product promise expressed as letterform. A humanist serif italic is the closest system fallback where the custom script cannot be licensed.'
    },
    industryAnalysis: `Dove shows how a health and beauty brand can hold clinical credibility and emotional warmth at once. Blue carries the trust, cleanliness and water associations the category demands — the same colour family hospitals and airlines use — while a warm, honey-toned gold humanises the mark so the care reads as tenderness rather than medicine. The brand avoided both the dermatologist's clinical authority and the luxury house's maximalism, occupying the credible middle instead. The bird has now survived four redesigns across nearly seventy years, which is the strongest argument for symbol-led identity in personal care: it gave Dove a modular second mark and an emotional shortcut that pure typography cannot buy, and it was already carrying the meaning the 2004 Campaign for Real Beauty later amplified.`,
    sourceUrl: 'https://www.unilever.com/news/news-search/2023/behind-the-brand-doves-products-purpose-and-commitment-to-care',
    publishedAt: '2026-09-19'
  },
  {
    id: 'loreal-logo-design',
    brandName: "L'Oréal",
    industry: 'health-beauty',
    styles: ['luxury', 'classic'],
    colors: ['black', 'white', 'gold'],
    imageUrl: '/images/inspiration/health-beauty/loreal/loreal-logo-hero.svg',
    designConcept: `L'Oréal's logo analysis explores how a focused visual system can turn brand heritage, product positioning, and market recognition into a memorable identity. The mark works across digital, packaging, retail, and editorial contexts while preserving strong recognizability.`,
    styleAnalysis: `This case demonstrates how typography, symbol geometry, spacing, and color discipline create a durable brand asset. The design keeps enough simplicity for small-scale use while retaining distinctive cues that make the brand recognizable in competitive environments.`,
    colorPalette: [
      { color: '#000000', name: 'Black' },
      { color: '#FFFFFF', name: 'White' },
      { color: '#C8A45D', name: 'Gold' }
    ],
    fontRecommendation: {
      primary: 'Custom Brand Typeface',
      secondary: 'Helvetica Neue',
      reason: 'A clean, high-legibility sans-serif or custom wordmark system supports consistent recognition across signage, packaging, product surfaces, and digital interfaces.'
    },
    industryAnalysis: `L'Oréal's visual identity shows how a logo can act as both brand signature and category signal. Its design choices support the business context of health beauty while remaining flexible enough for modern multi-channel brand systems.`,
    publishedAt: '2026-08-23'
  },
  {
    id: 'nivea-logo-design',
    brandName: 'NIVEA',
    industry: 'health-beauty',
    styles: ['minimalist', 'modern'],
    colors: ['blue', 'white'],
    imageUrl: '/images/inspiration/health-beauty/nivea/nivea-logo-hero@2x.png',
    designConcept: `NIVEA's circular blue logo communicates trust, care, and everyday accessibility. The compact roundel creates a strong packaging signature while the white wordmark delivers clarity and instant recognition.`,
    styleAnalysis: `The NIVEA identity uses a restrained blue-and-white system with high contrast and a dependable geometric container. Its consistency across tins, bottles, retail displays, and digital surfaces makes the logo exceptionally easy to recognize.`,
    colorPalette: [
      { color: '#004A99', name: 'NIVEA Blue' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Helvetica Neue',
      secondary: 'Arial',
      reason: 'A clean, highly legible sans-serif supports the logo’s direct and trustworthy character across packaging and digital interfaces.'
    },
    industryAnalysis: `NIVEA demonstrates how a simple container, disciplined color palette, and long-term consistency can build durable recognition in the personal-care category.`,
    publishedAt: '2026-08-31'
  },
  {
    id: 'maybelline-logo-design',
    brandName: 'Maybelline New York',
    industry: 'health-beauty',
    styles: ['modern', 'dynamic'],
    colors: ['black', 'pink', 'white'],
    imageUrl: '/images/inspiration/health-beauty/maybelline/maybelline-logo-hero@2x.png',
    designConcept: `Maybelline New York pairs a bold wordmark with an urban fashion attitude. The identity connects accessible beauty products with the energy, confidence, and cultural pace of New York City.`,
    styleAnalysis: `The identity relies on strong typographic presence, high contrast, and campaign flexibility. Its direct wordmark remains legible on small cosmetics packaging while supporting expressive fashion photography and retail environments.`,
    colorPalette: [
      { color: '#000000', name: 'Black' },
      { color: '#EC4899', name: 'Hot Pink' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Helvetica Neue Bold',
      secondary: 'Montserrat',
      reason: 'Bold modern sans-serif typography reinforces the brand’s confident, editorial, and urban personality.'
    },
    industryAnalysis: `Maybelline shows how a beauty brand can use typography and campaign energy to bridge mass-market accessibility with fashion credibility.`,
    publishedAt: '2026-08-31'
  },
  {
    id: 'clinique-logo-design',
    brandName: 'Clinique',
    industry: 'health-beauty',
    styles: ['minimalist', 'classic'],
    colors: ['black', 'white', 'green'],
    imageUrl: '/images/inspiration/health-beauty/clinique/clinique-logo-hero.svg',
    designConcept: `Clinique's wordmark balances dermatological precision with beauty elegance. Its restrained typography and signature celadon green communicate clinical credibility without losing warmth.`,
    styleAnalysis: `The identity stays recognizable through disciplined typography, generous white space, and a calm color system. This restraint allows the logo to scale across skincare packaging, retail, editorial, and digital applications.`,
    colorPalette: [
      { color: '#111111', name: 'Black' },
      { color: '#FFFFFF', name: 'White' },
      { color: '#ACE1AF', name: 'Celadon Green' }
    ],
    fontRecommendation: {
      primary: 'Custom Serif',
      secondary: 'Helvetica Neue',
      reason: 'A refined serif paired with a neutral sans-serif balances clinical authority and approachable beauty communication.'
    },
    industryAnalysis: `Clinique demonstrates how consistency and clinical clarity can become a distinctive beauty-brand advantage over decades of changing trends.`,
    publishedAt: '2026-08-31'
  }
];

// Finance Industry Cases
export const financeCases: LogoCase[] = [
  {
    id: 'visa-logo-design',
    brandName: 'Visa',
    industry: 'finance',
    styles: ['modern', 'geometric'],
    colors: ['blue', 'gold'],
    imageUrl: '/images/inspiration/finance/visa/visa-logo-hero.png',
    designConcept: `Visa's logo is a pure wordmark — the name is the logo. Four italic blue letters carry the entire brand identity, eliminating any gap between brand recognition and visual identification. The italic slant suggests motion and speed, while the deep gradient blue signals trust, stability, and institutional reliability. The design proves that in financial branding, clarity is not the enemy of authority.`,
    styleAnalysis: `The Visa identity succeeds through radical simplicity. The custom sans-serif wordmark with its signature italic V delivers readability at every scale — from stadium sponsorship banners to contactless payment chips. The 2014 redesign removed gold entirely, shifting to a pure gradient blue approaching violet. This positioned Visa as a digital payment technology company rather than a legacy banking service, proving that subtraction can be more powerful than addition.`,
    colorPalette: [
      { color: '#1A1F71', name: 'Visa Blue' },
      { color: '#F7B600', name: 'Visa Gold (historical)' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Custom Visa Sans-Serif',
      secondary: 'Inter',
      reason: 'A clean, geometric sans-serif with italic slant engineered for maximum legibility across digital interfaces, card chips, terminal displays, and wearable devices. Inter provides the closest open-source alternative for teams borrowing Visa\'s visual language.'
    },
    industryAnalysis: `Visa demonstrates that a payment logo does not need an emblem to command trust. The wordmark approach ensures instant recognition at the exact moment a purchase decision happens — on a card terminal, a storefront window, or a mobile payment screen. The blue color psychology is precisely calibrated for financial services: blue lowers anxiety and signals dependability. The disciplined six-decade evolution from BankAmericard's striped badge to the modern gradient wordmark shows how strategic simplification builds durable brand equity.`,
    publishedAt: '2026-09-02'
  },
  {
    id: 'stripe-logo-design',
    brandName: 'Stripe',
    industry: 'finance',
    styles: ['modern', 'gradient'],
    colors: ['purple', 'blue'],
    imageUrl: '/images/inspiration/stripe-logo.png',
    designConcept: `Stripe's logo features a clean wordmark paired with a distinctive gradient-colored letter "S" that resembles flowing fabric or payment flows. The design captures the brand's essence: making financial transactions fluid and elegant. The gradient from purple to blue suggests innovation and trust, while the flowing shape implies movement and seamlessness—perfect for a payments platform that removes friction from commerce.`,
    styleAnalysis: `The Stripe logo represents fintech design at its best: friendly, innovative, yet professional. The wordmark uses a custom sans-serif typeface that feels modern without being trendy. The gradient "S" icon adds visual interest while the flowing shape suggests the brand's core promise: smooth, seamless payments. The purple-to-blue gradient distinguishes Stripe from traditional finance brands (typically conservative blue) while maintaining trust signals through the blue anchor color. The design demonstrates how fintech brands can signal innovation while preserving financial credibility.`,
    colorPalette: [
      { color: '#635BFF', name: 'Stripe Purple' },
      { color: '#00AAFF', name: 'Stripe Blue' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'FF Stripe',
      secondary: 'Inter',
      reason: 'FF Stripe is a custom typeface designed for the brand, featuring clean, modern letterforms optimized for digital interfaces. The geometric structure ensures excellent readability in financial applications while the subtle details create distinctiveness. Inter provides an open-source alternative for broader use.'
    },
    industryAnalysis: `Stripe's logo represents the fintech revolution in financial branding. While traditional banks use conservative navy blue, shield motifs, and serif typefaces to convey stability, Stripe embraces vibrant colors and flowing forms to signal innovation and accessibility. The logo's success lies in its ability to make financial infrastructure feel approachable—even beautiful. This represents a fundamental shift in how financial services are branded: from intimidating institutions to user-friendly platforms. The gradient and flowing shapes suggest the brand's technical sophistication while the clean wordmark maintains professional credibility. The logo demonstrates that even B2B financial infrastructure can benefit from thoughtful, modern design.`,
    publishedAt: '2026-08-04'
  },
  {
    id: 'paypal-logo-design',
    brandName: 'PayPal',
    industry: 'finance',
    styles: ['modern', 'minimalist'],
    colors: ['blue', 'white'],
    imageUrl: '/images/inspiration/finance/paypal/paypal-logo-hero.png',
    designConcept: `PayPal's logo is built around an overlapping double-P monogram rendered in two distinct shades of blue. The transparent overlap area creates a third, lighter blue — a visual metaphor for the connection and trust that occurs when two parties transact through the platform. The wordmark uses a clean, geometric sans-serif that prioritizes legibility at every scale, from checkout buttons to billboard sponsorships. The design proves that in digital payments, clarity and symbolic depth are not mutually exclusive.`,
    styleAnalysis: `The PayPal identity succeeds through the interplay of geometric precision and symbolic abstraction. The overlapping Ps communicate partnership without resorting to literal imagery like handshakes or arrows. The two-tone blue palette — Pay Blue (#0070BA) for institutional authority and Pal Blue (#00A8E1) for modern energy — creates a gradient of trust that has remained consistent for over two decades. The transparency effect in the overlap zone adds depth without complexity, demonstrating how a simple geometric operation can encode brand values. The wordmark's custom sans-serif ensures the brand name is instantly readable on small screens, payment terminals, and app icons where pixel space is limited.`,
    colorPalette: [
      { color: '#0070BA', name: 'Pay Blue' },
      { color: '#00A8E1', name: 'Pal Blue' },
      { color: '#80BCE6', name: 'Overlap Blue' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'PayPal Sans',
      secondary: 'Inter',
      reason: 'PayPal Sans is a custom geometric sans-serif engineered for maximum legibility across digital payment interfaces — checkout buttons, mobile apps, and terminal displays. Its rounded letterforms convey approachability while maintaining the precision expected of a financial institution. Inter provides the closest open-source alternative for teams adopting PayPal-inspired visual language.'
    },
    industryAnalysis: `PayPal's logo demonstrates how a digital payments brand can build trust through color conditioning and symbolic abstraction rather than traditional financial iconography (shields, eagles, columns). The consistent use of blue across 25 years has created an automatic association between the hue and the brand's promise of security — when users see PayPal blue on a checkout page, reassurance precedes conscious brand recognition. The overlapping Ps encode the brand's core value proposition — connection between buyer and seller — without depicting money or transactions literally. This approach scales better than literal imagery and remains relevant as the platform expands from peer-to-peer payments to merchant services, credit, and crypto. The 2014 redesign that introduced transparency to the overlap zone marked a strategic shift toward openness, aligning the visual identity with the brand's evolving positioning as an open financial ecosystem rather than a closed payment gateway.`,
    sourceUrl: 'https://www.paypal.com',
    publishedAt: '2026-09-02'
  },
  {
    id: 'mastercard-logo-design',
    brandName: 'Mastercard',
    industry: 'finance',
    styles: ['modern', 'geometric'],
    colors: ['red', 'orange'],
    imageUrl: '/images/inspiration/finance/mastercard/mastercard-logo-hero.png',
    designConcept: `Mastercard's logo is one of the most recognized symbols in global finance: two interlocking circles — one red, one yellow-orange — that represent connection, intersection, and the overlapping interests of buyers and sellers. The 2016 Pentagram redesign removed the wordmark entirely from the primary mark, betting that the geometric symbol alone could carry the brand. That bet paid off. The overlapping circles communicate the brand's core promise — connection — through pure geometry, with no need for text, cultural context, or language.`,
    styleAnalysis: `The Mastercard identity succeeds through geometric minimalism at an extraordinary level of confidence. The two-circle device is built on a simple Venn-diagram logic: the overlap zone creates a third color (a blend of red and yellow), giving the mark inherent depth without gradients or shadows. Pentagram's 2016 redesign refined the proportions, increased the overlap area, and introduced FF Mark as the brand typeface — a geometric sans-serif that harmonizes with the circular motif. The decision to drop the wordmark from the primary lockup in 2019 was validated by recognition studies showing 80%+ unaided identification from the symbol alone. The mark scales flawlessly from stadium sponsorships to contactless payment chips, maintaining its impact at every size.`,
    colorPalette: [
      { color: '#EB001B', name: 'Mastercard Red' },
      { color: '#F79E1B', name: 'Mastercard Orange' },
      { color: '#FF5F00', name: 'Overlap Blend' }
    ],
    fontRecommendation: {
      primary: 'FF Mark',
      secondary: 'Inter',
      reason: `FF Mark is a geometric sans-serif designed by Pentagram for Mastercard's 2016 rebrand, engineered to harmonize with the circular logo geometry. Its clean, modular letterforms ensure maximum legibility across digital payment interfaces, card embossing, and terminal displays. Inter provides the closest open-source alternative for teams adopting Mastercard-inspired visual language.`
    },
    industryAnalysis: `Mastercard demonstrates that a financial logo can achieve universal recognition through geometric symbolism rather than literal financial imagery (coins, shields, columns). The two-circle device encodes the brand's value proposition — connection between parties — in a form that transcends language, culture, and alphabet. This is critical for a brand operating in 210+ countries and territories. The 2016 redesign by Pentagram represented a strategic shift from a wordmark-dependent identity to a symbol-first system, aligning with the transition from physical cards to digital wallets and contactless payments where screen space is limited. The bold use of red and orange — unconventional in conservative financial branding — differentiates Mastercard from competitors like Visa (blue) and American Express (blue/white), while the warm color palette signals energy and accessibility rather than institutional coldness. The text-free evolution proves that decades of consistent color and shape conditioning can build brand equity strong enough to eliminate the need for a name.`,
    sourceUrl: 'https://www.mastercard.com',
    publishedAt: '2026-09-02'
  },
  {
    id: 'chase-logo-design',
    brandName: 'Chase',
    industry: 'finance',
    styles: ['modern', 'minimalist'],
    colors: ['blue', 'white'],
    imageUrl: '/images/inspiration/finance/chase/chase-logo-hero.png',
    designConcept: `The Chase octagon is not a logo that depicts anything — no keys, no columns, no coins, no eagles. Four trapezoidal shapes arrange themselves around a central white square, forming an octagon that communicates through geometry alone. Designed in 1961 by Tom Geismar of Chermayeff & Geismar, it was one of the first abstract corporate logos in American banking history. The board resisted for months, yet within weeks of adoption, executives were wearing it on cufflinks. The mark endured because it embodied banking's essential qualities: structure, stability, balance, and permanence.`,
    styleAnalysis: `The Chase identity achieves something rare: an abstract symbol that has survived 60+ years without a redesign. The four-quadrant octagon represents interconnected divisions within a unified system, while the central negative space communicates transparency. The shift from the original multicolor version (black, brown, green, blue) to monochrome Chase Blue (#117ACA) was a refinement — the brand had become confident enough to communicate with one decisive hue. The geometric form scales flawlessly from a 16-pixel app icon to a branch facade, and the mark survived the JPMorgan Chase merger with Bank One without requiring adjustment. This resilience comes from investing in a symbol that represents values rather than depicting services.`,
    colorPalette: [
      { color: '#117ACA', name: 'Chase Blue' },
      { color: '#FFFFFF', name: 'Negative Space White' },
      { color: '#000000', name: 'Wordmark Black' }
    ],
    fontRecommendation: {
      primary: 'Custom Sans-Serif (Proprietary)',
      secondary: 'Inter',
      reason: `Chase uses a proprietary sans-serif wordmark — slightly condensed, geometric but warm. The letterforms are built for legibility at both small and large scales, preventing the mark from feeling cold. Inter provides the closest open-source alternative with similar geometric precision and human warmth.`
    },
    industryAnalysis: `Chase demonstrates that abstraction can outperform literalism in trust-sensitive industries. The octagon communicates stability without depicting a vault or column. This radical approach — one of the first in American banking — proved that geometric symbols scale better across contexts and resist dating. The octagonal form itself carries institutional memory: it references the cross-section of wooden water pipes laid by The Manhattan Company in 1799, Chase's oldest predecessor. The consistent use of Chase Blue across decades has created automatic associations between the hue and reliability. In an industry where competitors refresh logos every decade, Chase's commitment to its 1961 symbol is a competitive advantage — every year unchanged, it accumulates brand equity that a redesign would reset.`,
    sourceUrl: 'https://www.chase.com',
    publishedAt: '2026-09-03'
  },
  {
    id: 'american-express-logo-design',
    brandName: 'American Express',
    industry: 'finance',
    styles: ['modern', 'geometric'],
    colors: ['blue', 'white'],
    imageUrl: '/images/inspiration/finance/american-express/amex-logo-hero.png',
    designConcept: `American Express operates a dual-identity system: the functional blue box wordmark for speed and recognition, and the heritage centurion symbol for emotion and narrative. The blue box — set in a bespoke geometric sans-serif with tight tracking — was engineered for maximum legibility on payment terminals, card chips, and mobile wallets where pixel space is measured in millimeters. The centurion, retained from the company's 1850 express-mail origins, anchors the brand in history while signaling premium positioning. The 2018 Pentagram refinement changed almost nothing a customer would consciously notice, yet sharpened every element — proving that a logo carrying decades of recognition equity should be refined, not reinvented.`,
    styleAnalysis: `The AmEx identity succeeds through strategic restraint and dual-layer architecture. The blue box wordmark uses a custom geometric sans-serif with tight letter spacing, creating a dense, authoritative block that reads instantly at any scale — from a 16px favicon to a stadium sponsorship banner. The centurion head, rendered as a fine-line etching inside the brand's signature blue, carries the emotional weight that pure typography cannot deliver. By separating the functional mark from the heritage symbol, AmEx allows each to serve its purpose: the wordmark handles speed and recognition at the point of transaction, while the centurion handles storytelling and brand differentiation. The 2018 Pentagram refinement focused on optical adjustments — tightening spacing, rebalancing the box proportions, and deepening the blue from #006FCF toward #004E8C for premium positioning — rather than structural change. This approach respects the equity accumulated over 44+ years while sharpening the mark for digital-first contexts.`,
    colorPalette: [
      { color: '#006FCF', name: 'AmEx Blue' },
      { color: '#004E8C', name: 'Deep Blue (2018)' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Bespoke AmEx Sans-Serif',
      secondary: 'Inter',
      reason: `American Express uses a proprietary geometric sans-serif engineered for the blue box wordmark. Its tight tracking and uniform stroke weight create a dense, confident block that reads instantly on payment terminals and card chips. The 2018 Pentagram refinement sharpened the letterforms for digital screens. Inter provides the closest open-source alternative for teams adopting AmEx-inspired visual language.`
    },
    industryAnalysis: `American Express demonstrates how a financial brand can balance transactional efficiency with heritage storytelling. The blue box wordmark handles the functional requirement — instant recognition at the moment of payment — while the centurion symbol differentiates AmEx from competitors like Visa (pure wordmark) and Mastercard (geometric circles). The consistent use of blue across decades has created automatic associations between the hue and the brand's promise of premium service and reliability. The 2018 refinement, led by Pentagram, represented a strategic shift toward digital-first thinking: the deeper blue (#004E8C) signals premium positioning in an era where card designs appear on mobile wallets and digital payment screens. AmEx's approach proves that heritage brands do not need to choose between tradition and modernity — they can run both in parallel, letting the functional mark handle commerce and the heritage symbol handle emotion.`,
    sourceUrl: 'https://www.americanexpress.com',
    publishedAt: '2026-09-03'
  }
];

// Education Industry Cases
export const educationCases: LogoCase[] = [
  {
    id: 'coursera-logo-design',
    brandName: 'Coursera',
    industry: 'education',
    styles: ['modern', 'minimalist'],
    colors: ['blue', 'white'],
    imageUrl: '/images/inspiration/education/coursera/coursera-logo-hero.png',
    designConcept: `Coursera's mark is a single letter built from overlapping circular arcs: a geometric C that reads at once as the brand's initial, the pages of an open book and the crown of an academic cap seen in the round. Where a university seal closes a circle, the C opens one — a doorway rather than a wall. Two facing curves and one blue compress the entire value proposition: knowledge, achievement and openness.`,
    styleAnalysis: `The identity is modern and minimalist by construction. One letter, one colour and one humanist sans-serif carry it — no mascot, no multi-colour palette, no decorative flourish. The mark holds from a 16px favicon to a full degree certificate because it relies on essential geometry with no internal detail to lose, and the blue-on-white pairing reproduces identically on screen, in print and on merchandise.`,
    colorPalette: [
      { color: '#0056D2', name: 'Coursera Blue' },
      { color: '#FFFFFF', name: 'White' },
      { color: '#000000', name: 'Black' }
    ],
    fontRecommendation: {
      primary: 'Source Sans Pro',
      secondary: 'Noto Sans',
      reason: `Source Sans Pro is the humanist sans-serif Coursera specifies across marketing, web and product. Designed by Paul D. Hunt for Adobe and released in 2012, it stays legible at small sizes on screen, with open letterforms and generous counters that keep the brand academic without being austere. Noto Sans extends the system to the world's major writing systems — an open-source pairing that mirrors the platform's promise of access.`
    },
    industryAnalysis: `Coursera demonstrates how an edtech brand can honour educational tradition while signalling innovation. It avoids both the stuffy conservatism of university crests and serif seals and the overly playful aesthetic of some education startups, finding a middle ground: credible but accessible, structured but modern. In a sector where learners invest real time and money in credentials employers must take seriously, the sobriety of a single blue is not a limitation — it is the credential.`,
    sourceUrl: 'https://www.coursera.org/about/brand-guide',
    publishedAt: '2026-09-19'
  },
  {
    id: 'duolingo-logo-design',
    brandName: 'Duolingo',
    industry: 'education',
    styles: ['playful', 'modern'],
    colors: ['green', 'white'],
    imageUrl: '/images/inspiration/duolingo-logo.png',
    designConcept: `Duolingo's logo is built around Duo the Owl — a bright green, round-bodied mascot that became the emotional engine of a product serving 500M+ users. The mascot-first philosophy inverts traditional logo hierarchy: Duo leads, the wordmark supports. Feather Green (#58CC02) — a saturated lime green — carves out visual territory no major edtech competitor occupies, while secondary colors (Macaw Blue, Cardinal Red, Bee Yellow, Fox Orange) serve specific gamification roles.`,
    styleAnalysis: `The Duolingo identity system demonstrates how a mascot can outperform a symbol. Duo carries emotional bandwidth — happy, sad, disappointed, excited — directly serving gamification mechanics. The 2019 redesign by Johnson Banks introduced Feather Bold, a custom typeface with owl-inspired letterform details, and redesigned Duo into a modular character rig capable of animation. The brand's embrace of meme culture turned Duo into a cultural figure with 16M+ TikTok followers, creating a personality moat that cannot be manufactured overnight.`,
    colorPalette: [
      { color: '#58CC02', name: 'Feather Green' },
      { color: '#FFFFFF', name: 'Snow White' },
      { color: '#1CB0F6', name: 'Macaw Blue' },
      { color: '#FF4B4B', name: 'Cardinal Red' },
      { color: '#FFC800', name: 'Bee Yellow' },
      { color: '#FF9600', name: 'Fox Orange' }
    ],
    fontRecommendation: {
      primary: 'Feather Bold',
      secondary: 'Nunito',
      reason: 'Feather Bold is Duolingo\'s custom typeface created with Johnson Banks and Fontsmith (now Monotype). Its geometric sans-serif forms with chunky rounded strokes and owl-inspired details (the lowercase "g" mimics Duo\'s eyebrows) create a proprietary brand asset. Nunito provides a compatible open-source alternative with similar rounded geometry.'
    },
    industryAnalysis: `Duolingo's mascot-driven identity revolutionized consumer education branding. By leading with a character instead of a symbol, Duolingo made daily language learning feel like a relationship rather than a task. The strategic claim of green — in a sector dominated by institutional blues and purples — created instant visual differentiation. The 2019 comprehensive redesign unified the logo and mascot into a single system, with Feather Bold typing and a redesigned Duo rig built for animation and gamification. The result is a brand that people do not just recognize but genuinely enjoy interacting with — a masterclass in how personality, color territory, and custom typography compound into an identity moat.`,
    sourceUrl: 'https://www.duolingo.com',
    publishedAt: '2026-09-04'
  },
  {
    id: 'udemy-logo-design',
    brandName: 'Udemy',
    industry: 'education',
    styles: ['modern', 'playful'],
    colors: ['purple', 'white'],
    imageUrl: '/images/inspiration/education/udemy/udemy-logo-hero.png',
    designConcept: `Udemy's current logo turns the idea of learning progress into a compact visual gesture. The purple Uptick above the lowercase wordmark suggests upward motion, personal growth, and the confidence of moving toward a new skill. By reducing the identity to a vivid accent and a custom geometric wordmark, Udemy created a system that can represent individual learners, instructors, and enterprise teams without becoming tied to any single subject area.`,
    styleAnalysis: `The Udemy logo combines modern geometric restraint with a playful directional accent. The lowercase wordmark keeps the brand approachable, while the Uptick introduces energy and memorability without relying on a mascot or illustrative icon. Purple gives the platform a distinctive position in an education category dominated by blue, green, and teal. The system is simple enough for product interfaces, app icons, course thumbnails, and enterprise communications, yet expressive enough to feel optimistic and human.`,
    colorPalette: [
      { color: '#A435F0', name: 'Udemy Purple' },
      { color: '#000000', name: 'Ink Black' },
      { color: '#FFFFFF', name: 'Cloud White' }
    ],
    fontRecommendation: {
      primary: 'Custom Geometric Sans',
      secondary: 'Inter',
      reason: `Udemy's lowercase wordmark is custom-drawn, using round counters and precise geometric curves to balance accessibility with platform credibility. Inter is a strong open-source companion for interface and editorial use because it preserves the same digital clarity, neutral rhythm, and excellent screen readability.`
    },
    industryAnalysis: `Udemy's identity shows how a global education marketplace can avoid both institutional stiffness and childish edtech clichés. Instead of a crest, book, owl, or graduation symbol, the brand owns a simple upward mark that speaks to progress across thousands of subjects. The purple color strategy gives Udemy instant distinction from Coursera's academic blue, Duolingo's gamified green, and Khan Academy's nonprofit teal. This balance of modern structure, playful optimism, and category-owning color makes the logo especially effective for online learning at consumer and enterprise scale.`,
    sourceUrl: 'https://www.udemy.com/',
    publishedAt: '2026-09-05'
  },
  {
    id: 'khan-academy-logo-design',
    brandName: 'Khan Academy',
    industry: 'education',
    styles: ['modern', 'minimalist'],
    colors: ['green', 'white'],
    imageUrl: '/images/inspiration/education/khan-academy/khan-academy-logo-hero.png',
    designConcept: `Khan Academy's logo is a masterclass in dual-meaning minimalism. A single green leaf — or is it a student with a raised hand? — sits within a hexagonal frame, communicating growth and learning in one elegant symbol. The 2018 redesign shifted from a vibrant emerald green to a strategic teal (#14BF96), a deliberate move that preserved the brand's association with growth and nature while adding a layer of institutional maturity. The hexagonal container references geometric efficiency — the shape that nature uses for maximum structural integrity — reinforcing the brand's mission of building strong educational foundations. The logo proves that a nonprofit education brand can achieve the visual sophistication of a premium tech company without sacrificing warmth or accessibility.`,
    styleAnalysis: `The Khan Academy identity succeeds through disciplined restraint. The hexagon-and-leaf device works at every scale — from app icons to billboards — because it relies on essential geometry rather than illustrative detail. The shift to teal (#14BF96) was strategically brilliant: it differentiated Khan Academy from the saturated "education green" space (Duolingo, Coursera) while maintaining the growth-and-nature association. The Lato typeface, with its humanist warmth and open letterforms, mirrors the brand's approachability. The negative space within the hexagon — the student figure formed by the leaf's stem — rewards sustained attention, creating a moment of discovery that deepens brand engagement. This is minimalism with purpose: every element earns its place.`,
    colorPalette: [
      { color: '#14BF96', name: 'Strategic Teal' },
      { color: '#1A2332', name: 'Academic Navy' },
      { color: '#FFFFFF', name: 'Negative Space White' }
    ],
    fontRecommendation: {
      primary: 'Lato',
      secondary: 'Open Sans',
      reason: `Lato is Khan Academy's signature typeface — a humanist sans-serif designed by Łukasz Dziadkiewicz that balances warmth with geometric precision. Its open letterforms and slightly rounded terminals communicate approachability without sacrificing professionalism, making it ideal for an education platform serving learners of all ages. Open Sans provides a compatible open-source alternative with similar humanist proportions and excellent screen readability across devices.`
    },
    industryAnalysis: `Khan Academy's logo demonstrates how nonprofit education brands can achieve world-class visual identity without corporate budgets. The dual-meaning leaf/student symbol is a design feat that few commercial education companies have matched — it communicates the brand's mission (growth through learning) in a single mark that works across cultures and languages. The strategic shift from emerald green to teal in 2018 signaled Khan Academy's evolution from a scrappy startup to an institutional pillar of global education, while the hexagonal container provided a flexible design system that extends across product UI, marketing materials, and educational content. The identity proves that accessibility and sophistication are not mutually exclusive — a critical lesson for edtech brands competing for attention in a crowded digital landscape.`,
    sourceUrl: 'https://www.khanacademy.org',
    publishedAt: '2026-09-04'
  },
  {
    id: 'edx-logo-design',
    brandName: 'edX',
    industry: 'education',
    styles: ['modern', 'geometric'],
    colors: ['red', 'black'],
    imageUrl: '/images/inspiration/education/edx/edx-logo-hero.png',
    designConcept: `edX's logo uses a compact lowercase wordmark and a distinctive red X to bridge academic credibility with digital accessibility. The mark avoids traditional education symbols such as crests, books, and graduation caps, relying instead on typography and contrast to communicate a modern online learning experience. The X becomes the visual metaphor for intersection: universities and learners, open-source technology and credentialed programs, rigorous content and career growth.`,
    styleAnalysis: `The edX identity is modern and geometric because it reduces the brand to essential typographic cues. Lowercase lettering keeps the platform approachable, while the decisive X introduces a memorable focal point that works across course cards, certificates, app surfaces, and partner pages. The design succeeds by staying economical: no mascot or separate emblem is required for recognition, and the wordmark remains readable at small digital sizes.`,
    colorPalette: [
      { color: '#D2323E', name: 'edX Red' },
      { color: '#182334', name: 'Deep Navy' },
      { color: '#F8FAFC', name: 'Canvas' }
    ],
    fontRecommendation: {
      primary: 'Geometric Sans',
      secondary: 'Inter',
      reason: 'A clean geometric sans-serif supports the wordmark\'s product-led clarity and keeps the education platform readable across course listings, certificates, marketing pages, and mobile interfaces.'
    },
    industryAnalysis: `edX demonstrates how education brands can feel credible without leaning on institutional clichés. In a category often dominated by calm blues and academic seals, the red X introduces energy and challenge while dark typography preserves trust. The identity communicates open education as active, structured, and global, making the platform feel both university-backed and learner-friendly.`,
    sourceUrl: 'https://www.edx.org',
    publishedAt: '2026-09-05'
  }
];

// Entertainment Industry Cases
export const entertainmentCases: LogoCase[] = [
  {
    id: 'netflix-logo-design',
    brandName: 'Netflix',
    industry: 'entertainment',
    styles: ['modern'],
    colors: ['red', 'black'],
    imageUrl: '/images/inspiration/entertainment/netflix/netflix-logo-hero.png',
    designConcept: `Netflix's N symbol is a red band folded over itself against a black background, built from two tones of red to give it dimension and a pronounced drop shadow. It is not a cropped letter but a three-dimensional object: the curve sits at the bottom, the fold makes it feel peelable, and the black canvas creates the "premium cinematic feel" the brand team describes. In high-awareness markets the symbol does all the work a seven-letter wordmark once did — and it does it at sixteen pixels.`,
    styleAnalysis: `Modern and bold by construction. The symbol refuses flat-design orthodoxy with its drop shadow, keeps a disciplined two-tone red system (#E50914 and #B20710), and relies on a single form rather than ornament. The wordmark remains the primary identifier for low-awareness markets and limited-color reproduction, while the standalone N carries recognition wherever the full name will not fit.`,
    colorPalette: [
      { color: '#E50914', name: 'Netflix Red' },
      { color: '#B20710', name: 'Symbol Dark Red' },
      { color: '#000000', name: 'Black' }
    ],
    fontRecommendation: {
      primary: 'Netflix Sans',
      secondary: 'Gotham / geometric sans-serif',
      reason: 'Netflix Sans is a bespoke typeface developed with Dalton Maag in 2018, replacing the licensed Gotham of the 2014 Gretel refresh. Its uppercase proportions are engineered to feel cinematic while the lowercase stays compact for subtitles and interface metadata, and an arched cut on the lowercase "t" echoes the cinemascopic curve of the wordmark.'
    },
    industryAnalysis: `Netflix shows how a streaming platform can claim a single letter of the alphabet and retire the need for a wordmark in its most important surfaces. Red on black is inherited from a century of cinema and then owned so completely that the pairing now reads as streaming before it reads as anything else. Combined with Gretel's "The Stack" card system, the identity scales from a favicon to a billboard while keeping one color and one form unmistakable.`,
    sourceUrl: 'https://brand.netflix.com/en/assets/logos',
    publishedAt: '2026-09-19'
  },
  {
    id: 'disney-logo-design',
    brandName: 'Disney',
    industry: 'entertainment',
    styles: ['hand-drawn', 'vintage', 'modern'],
    colors: ['blue', 'white', 'gold'],
    imageUrl: '/images/inspiration/entertainment/disney/disney-logo-hero.png',
    designConcept: `Disney's identity pairs a stylized signature with a fairy-tale castle to turn brand recognition into an invitation. The signature contributes authorship and warmth; the castle represents imagination at global scale; the star arc adds a sense of wish fulfillment and motion.`,
    styleAnalysis: `The mark combines hand-drawn personality with vintage heritage and cinematic motion. Its limited palette and simplified silhouette remain legible from a film opening to a small digital surface, while the animated reveal makes the identity feel like a story beginning.`,
    colorPalette: [
      { color: '#102C72', name: 'Deep Story Blue' },
      { color: '#F7F9FF', name: 'Castle White' },
      { color: '#F6D77A', name: 'Wish Gold' }
    ],
    fontRecommendation: {
      primary: 'Custom Signature Lettering',
      secondary: 'Avenir Next',
      reason: 'A proprietary signature-style display treatment preserves authorship, while a clean humanist sans-serif supports accessible editorial and interface text without imitating trademark lettering.'
    },
    industryAnalysis: `Disney demonstrates how an entertainment logo can become a ritual rather than a label. The consistent emotional structure across the 1985 castle, 2006 CGI, and 2022 centennial treatments builds recognition through repetition while allowing technology and craft to evolve.`,
    sourceUrl: 'https://en.wikipedia.org/wiki/Disney_logo',
    publishedAt: '2026-09-06'
  },
  {
    id: 'spotify-logo-music',
    brandName: 'Spotify',
    industry: 'entertainment',
    styles: ['modern', 'minimalist'],
    colors: ['green', 'black'],
    imageUrl: '/images/inspiration/entertainment/spotify/spotify-logo-hero.png',
    designConcept: `Spotify's green circle and three white arcs turn audio streaming into a visible signal. The mark communicates movement, discovery, and connection without relying on literal music symbols, while the separated icon and wordmark keep the identity modular across app icons, playlists, and stages.`,
    styleAnalysis: `The identity is modern and minimalist by design: a compact geometric symbol, lowercase typography, and a disciplined green-and-black palette. Its arcs imply playback even when still, and its simplicity lets artist content remain the visual focus around it.`,
    colorPalette: [
      { color: '#1DB954', name: 'Signal Green' },
      { color: '#191414', name: 'Stage Black' },
      { color: '#F5FAF7', name: 'Arc White' }
    ],
    fontRecommendation: {
      primary: 'Spotify Mix-inspired Variable Sans',
      secondary: 'Circular / geometric sans-serif',
      reason: 'A flexible rounded sans-serif echoes the icon arcs while offering the range needed for interface labels, editorial headlines, and large-scale campaigns.'
    },
    industryAnalysis: `Spotify demonstrates how an entertainment identity can own a category through metaphor and color. The sound-wave gesture works across music, podcasts, and audiobooks, while green creates a recognizable cue in crowded app grids and social feeds.`,
    sourceUrl: 'https://newsroom.spotify.com/2024-05-22/introducing-spotify-mix-our-new-and-exclusive-font/',
    publishedAt: '2026-09-08'
  },
  {
    id: 'youtube-logo-design',
    brandName: 'YouTube',
    industry: 'entertainment',
    styles: ['modern', 'minimalist'],
    colors: ['red', 'black', 'white'],
    imageUrl: '/images/inspiration/entertainment/youtube/youtube-logo-hero.png',
    designConcept: `YouTube turns the play button into a memorable entertainment signal. The red rounded rectangle and white triangle communicate action, access, and video at a glance across apps, screens, and creator touchpoints.`,
    styleAnalysis: `The identity is modern and minimalist: a simple high-contrast symbol paired with a strong wordmark. Its compact geometry remains recognizable from a tiny app icon to a large streaming interface.`,
    colorPalette: [
      { color: '#FF0000', name: 'YouTube Red' },
      { color: '#FFFFFF', name: 'White' },
      { color: '#0F0F0F', name: 'Near Black' }
    ],
    fontRecommendation: {
      primary: 'Alternate Gothic-inspired wordmark',
      secondary: 'Inter',
      reason: 'A compact sans-serif system preserves the direct, screen-native character of the play symbol while supporting clear editorial and product UI text.'
    },
    industryAnalysis: `YouTube demonstrates how an interface control can become a global brand asset. The play gesture creates instant category recognition, while the red-and-white contrast stays legible across devices and content environments.`,
    publishedAt: '2026-09-09'
  },
  {
    id: 'twitch-logo-design',
    brandName: 'Twitch',
    industry: 'entertainment',
    styles: ['modern', 'playful'],
    colors: ['purple', 'white'],
    imageUrl: '/images/inspiration/entertainment/twitch/twitch-logo-hero.png',
    designConcept: `Twitch's Glitch mascot is a speech bubble with eyes: a visual shorthand for the live conversation that makes streaming social. Its pixelated silhouette nods to gaming while its friendly character gives the platform a host that can recede behind creators or become a community icon.`,
    styleAnalysis: `The identity balances modern digital geometry with playful personality. A disciplined purple-and-white palette, modular wordmark, and expressive mascot keep the system recognizable from a favicon to a festival stage without reproducing official trademark artwork in this editorial illustration.`,
    colorPalette: [
      { color: '#9146FF', name: 'Twitch Purple' },
      { color: '#FFFFFF', name: 'White' },
      { color: '#0E0A16', name: 'Stage Black' }
    ],
    fontRecommendation: {
      primary: 'Roobert-inspired geometric sans-serif',
      secondary: 'Inter',
      reason: 'A rounded geometric display face echoes the arcade and synthesizer references of the identity, while Inter keeps interface and editorial text highly legible.'
    },
    industryAnalysis: `Twitch shows how an entertainment platform can own a social behavior rather than depict a product. Purple frames an ever-changing creator ecosystem, and Glitch gives that community a memorable character without competing with the content it hosts.`,
    sourceUrl: 'https://www.theverge.com/2019/9/26/20885219/twitch-redesign-accessible-logo-font-color-glitch-purple-twitchcon',
    publishedAt: '2026-09-10'
  }
];

// Retail Industry Cases
export const retailCases: LogoCase[] = [
  {
    id: 'walmart-logo-design',
    brandName: 'Walmart',
    industry: 'retail',
    styles: ['modern', 'minimalist'],
    colors: ['blue', 'yellow'],
    imageUrl: '/images/inspiration/retail/walmart/walmart-logo-hero.png',
    designConcept: `Walmart's identity reduces a global retail promise to two elements: a calm blue wordmark and a six-point yellow spark. The spark works as more than decoration; it is a beacon for value, access, and the everyday optimism behind the company's "save money, live better" mission. The 2025 refresh preserves recognition while making the spark a stronger standalone asset.`,
    styleAnalysis: `The Walmart mark is engineered for repetition at enormous scale. Rounded Everyday Sans letterforms remain legible on storefronts, app surfaces, receipts, packaging, uniforms, and delivery vehicles, while a disciplined two-color palette reproduces reliably across print, fabric, screen, and signage.`,
    colorPalette: [
      { color: '#0071CE', name: 'True Blue' },
      { color: '#FFC220', name: 'Spark Yellow' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Everyday Sans',
      secondary: 'Arial',
      reason: 'Everyday Sans extends the rounded, humanist character of the refreshed wordmark into headlines, packaging, and digital interfaces. Arial is a practical fallback where the custom face is unavailable.'
    },
    industryAnalysis: `Walmart demonstrates how retail identity can build trust without luxury cues. Blue signals reliability and yellow adds energy and deal-day optimism. Across more than 10,000 stores and a global omnichannel ecosystem, the simple mark stays familiar while the separated spark creates a flexible icon for digital products and physical environments.`,
    publishedAt: '2026-09-12'
  },
  {
    id: 'ikea-logo-design',
    brandName: 'IKEA',
    industry: 'retail',
    styles: ['modern', 'minimalist'],
    colors: ['blue', 'yellow'],
    imageUrl: '/images/inspiration/retail/ikea/ikea-logo-hero.png',
    designConcept: `IKEA's logo turns a short name, a yellow oval, and a blue frame into a durable retail signpost. Its Swedish color reference, bold wordmark, and compact enclosure communicate practical design and recognition at a global scale.`,
    styleAnalysis: `The IKEA identity is modern and minimalist by necessity: limited colors, heavy geometric lettering, and a clear boundary reproduce reliably on store façades, packaging, catalogues, bags, and digital surfaces.`,
    colorPalette: [
      { color: '#0058A3', name: 'IKEA Blue' },
      { color: '#FFDA1A', name: 'IKEA Yellow' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'IKEA Sans',
      secondary: 'Noto Sans',
      reason: 'A sturdy geometric sans-serif echoes the bold wordmark while a broad Unicode family supports global digital communication and accessibility.'
    },
    industryAnalysis: `IKEA demonstrates how retail branding can combine cultural meaning with everyday function. Blue and yellow reference Sweden and create high contrast for wayfinding, while the oval makes the wordmark a flexible badge that can scale from architecture to a phone screen.`,
    sourceUrl: 'https://www.ikea.com/ph/en/this-is-ikea/about-us/the-ikea-logo-history-and-design-pub55d85f50',
    publishedAt: '2026-09-15'
  },
  {
    id: 'amazon-logo-design',
    brandName: 'Amazon',
    industry: 'retail',
    styles: ['modern', 'minimalist'],
    colors: ['orange', 'black'],
    imageUrl: '/images/inspiration/retail/amazon/amazon-logo-hero.png',
    designConcept: `Amazon's identity turns a single curved stroke into a layered promise: the orange arrow points from A to Z, forms a smile, and suggests effortless progress from browsing to delivery. The lowercase wordmark keeps a global retail giant approachable while the restrained two-color system scales from app icon to shipping box.`,
    styleAnalysis: `The Amazon mark demonstrates how minimal geometry can carry multiple meanings without visual noise. A custom lowercase sans-serif wordmark provides clarity, while the arrow's carefully tuned curve creates warmth and movement. The system is designed for omnichannel durability across screens, packaging, labels, vehicles, and warehouse signage.`,
    colorPalette: [
      { color: '#FF9900', name: 'Smile Orange' },
      { color: '#111111', name: 'Amazon Black' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Amazon Ember / Amazon Logo Sans',
      secondary: 'Arial',
      reason: 'A humanist, highly legible sans-serif supports the wordmark’s approachable lowercase character and remains clear across product pages, packaging, and dense commerce interfaces.'
    },
    industryAnalysis: `Amazon's logo is a defining example of retail branding built for scale. The orange smile differentiates the company from more corporate blue competitors and turns delivery into an emotional promise. Its hidden A-to-Z connection rewards attention while the visible smile works instantly for every audience.`,
    sourceUrl: 'https://turnerduckworth.com/work/amazon',
    publishedAt: '2026-09-11'
  },
  {
    id: 'ebay-logo-design',
    brandName: 'eBay',
    industry: 'retail',
    styles: ['modern', 'playful'],
    colors: ['multi-color', 'red', 'blue', 'yellow', 'green'],
    imageUrl: '/images/inspiration/retail/ebay/ebay-logo-hero.png',
    designConcept: `eBay's identity is built around a four-letter wordmark in which each letter wears its own color: red "e", blue "b", yellow "a", green "y". There is no icon, no emblem — just four colored letters doing all the work. The 2012 Lippincott refresh cleaned up the overlapping, staggered-height original into aligned, touching letterforms while preserving every color. The result is the most chromatically complex logo among major e-commerce brands.`,
    styleAnalysis: `The eBay wordmark is modern and playful by design. Four primary colors encode four different energies — excitement, trust, joy, satisfaction — forming a complete emotional arc that mirrors the marketplace experience. The 2012 refresh demonstrated disciplined evolution: remove the overlap and chaos, keep the personality. The lowercase custom sans-serif stays approachable without sacrificing legibility at any scale.`,
    colorPalette: [
      { color: '#E53238', name: 'eBay Red' },
      { color: '#0064D2', name: 'eBay Blue' },
      { color: '#F5AF02', name: 'eBay Yellow' },
      { color: '#86B817', name: 'eBay Green' }
    ],
    fontRecommendation: {
      primary: 'Custom eBay Sans',
      secondary: 'Helvetica Neue',
      reason: 'A custom sans-serif gives eBay full control over letterforms optimized for digital display. The lowercase, touching-but-not-overlapping design signals approachability while maintaining clarity across app icons, favicons, and full-screen headers.'
    },
    industryAnalysis: `eBay is the only major online marketplace whose logo requires four ink wells. While Amazon uses a single orange smile, Walmart uses two colors, and Alibaba relies on one hue, eBay's four-color wordmark is instantly distinguishable from every competitor. Each colored letter functions as a modular unit — the red "e" alone carries enough signal for an app icon. The palette implies a bazaar, not a curated catalog, which is exactly what eBay is.`,
    sourceUrl: 'https://www.ebayinc.com/company/our-history',
    publishedAt: '2026-09-16'
  },
  {
    id: 'target-logo-design',
    brandName: 'Target',
    industry: 'retail',
    styles: ['minimalist', 'geometric'],
    colors: ['red', 'white'],
    imageUrl: '/images/inspiration/retail/target/target-logo-hero.png',
    designConcept: `Target's bullseye is the clearest case of brand-name literalization in modern identity design: the company chose a name that was already a picture — a target is a bullseye — and then simply drew the thing the name described. The 1962 original rendered it literally with three concentric red rings and "TARGET" in black italic across the center. In 1968 Target split the word from the symbol and simplified the graphic to a red outer ring and a red center dot separated by a single white ring. Once the bullseye could stand alone it stopped being an illustration of a word and became visual shorthand: a mark that says "Target" without printing the word at all.`,
    styleAnalysis: `The Target identity is minimalist and geometric by construction. The mark is specified as two rings of equal width with a center circle twice the width of the outer ring, the inner ring intentionally empty so the background shows through, and only three permitted treatments (Target Red, black, or white). That precision buys scalability from a 16-pixel favicon to a building-sized sign, adaptability on photographs and colored surfaces, and ownability — it is a target without crosshairs, never confused with generic archery marks. Target did not add features to stand out; it removed them.`,
    colorPalette: [
      { color: '#CC0000', name: 'Target Red (Pantone 186)' },
      { color: '#FFFFFF', name: 'White' },
      { color: '#000000', name: 'Black (permitted treatment)' }
    ],
    fontRecommendation: {
      primary: 'Target wordmark sans-serif',
      secondary: 'Helvetica Neue',
      reason: 'The wordmark has been progressively retired: what began as a bold black italic arched across the bullseye became a clean all-caps sans-serif beside the symbol in 1968, then a bolder, cleaner face in 1974, and finally a rounded, friendly sans-serif in the current lockup. A neutral geometric sans supports the mark without competing with it.'
    },
    industryAnalysis: `Target is the most disciplined color system in mass retail: a single saturated red against white, with no secondary brand color, gradient, or accent hue. Target Red (#CC0000) works as a surface rather than an accent — carts, uniforms, signage, bags, app icon, store facade — so a field of red identifies the brand from a block away before the bullseye is even legible. Where most retailers redesign every few years, Target has kept essentially the same mark since 1968 and the refined 2004 proportions since then, a continuity that has made a wordless symbol carry the full weight of recognition for a retailer with roughly two thousand stores.`,
    sourceUrl: 'https://en.wikipedia.org/wiki/History_of_Target_Corporation',
    publishedAt: '2026-09-19'
  }
];

// Sports & Fitness Industry Cases
export const sportsFitnessCases: LogoCase[] = [
  {
    id: 'nike-logo-design',
    brandName: 'Nike',
    industry: 'sports-fitness',
    styles: ['minimalist', 'modern'],
    colors: ['black', 'white'],
    imageUrl: '/images/inspiration/nike-logo.png',
    designConcept: `Nike's iconic swoosh represents motion, speed, and the wing of the Greek goddess Nike. The simple curved checkmark shape embodies the essence of athletic achievement and victory. The design's genius lies in its ability to suggest movement and energy with a single, fluid stroke—perfect for a brand built on athletic performance and aspiration.`,
    styleAnalysis: `The Nike swoosh is perhaps the most successful minimalist logo in history. The single curved line creates immediate recognition without any text needed. The design's simplicity allows it to work across all applications—from footwear to apparel to digital platforms. The bold black and white color scheme provides maximum contrast and versatility, while the dynamic curve suggests speed and motion.`,
    colorPalette: [
      { color: '#000000', name: 'Black' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Futura Extra Bold',
      secondary: 'Helvetica Neue',
      reason: 'Futura Extra Bold provides the bold, geometric letterforms that complement the swoosh\'s dynamic curve. The font\'s strength and simplicity match the logo\'s athletic, performance-driven aesthetic.'
    },
    industryAnalysis: `Nike's swoosh demonstrates the ultimate in sports logo design: a symbol so powerful it transcends its original meaning to become a global cultural icon. The logo's success lies in its ability to represent not just athletic footwear, but aspiration, achievement, and the pursuit of excellence. The swoosh works on everything from tiny shoe labels to massive billboards, proving that extreme simplicity can create maximum impact. The design has become so iconic that it often appears without the brand name, confident in its instant recognizability. This level of brand equity is the ultimate goal of sports logo design.`,
    publishedAt: '2026-08-08'
  },
  {
    id: 'adidas-logo-design',
    brandName: 'Adidas',
    industry: 'sports-fitness',
    styles: ['geometric', 'modern'],
    colors: ['black', 'white'],
    imageUrl: '/images/inspiration/adidas-logo.png',
    designConcept: `Adidas' iconic three stripes represent progression, performance, and the brand's commitment to athletic excellence. The parallel lines create a sense of movement and speed, while the geometric simplicity ensures instant recognition. The design works across all brand applications—from footwear to apparel to equipment—creating a consistent visual identity that symbolizes quality and performance.`,
    styleAnalysis: `The Adidas logo exemplifies the power of repetition and geometric simplicity. The three parallel stripes create rhythm and movement, suggesting forward progression and athletic achievement. The design's extreme simplicity makes it infinitely scalable and memorable. The monochromatic black and white palette provides maximum contrast and versatility, while the geometric structure communicates precision and performance.`,
    colorPalette: [
      { color: '#000000', name: 'Black' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Adidas Sans',
      secondary: 'Helvetica Neue',
      reason: 'Adidas Sans is a custom typeface designed to complement the three stripes. The clean, geometric letterforms match the logo\'s precision while maintaining excellent readability across all brand applications.'
    },
    industryAnalysis: `Adidas' three stripes demonstrate how simple geometric elements can become powerful brand identifiers. The logo's success lies in its ability to be both a design element and a brand identifier—the stripes appear as functional design features on products while simultaneously serving as the brand logo. This dual functionality creates incredible brand consistency across thousands of products. The design proves that in sports branding, simplicity and repetition can create stronger recognition than complex symbols. The three stripes have become so iconic that they represent not just the brand, but an entire aesthetic of performance and quality.`,
    publishedAt: '2026-08-08'
  }
];

// Travel & Hospitality Industry Cases
export const travelHospitalityCases: LogoCase[] = [
  {
    id: 'airbnb-logo-analysis',
    brandName: 'Airbnb',
    industry: 'travel-hospitality',
    styles: ['modern', 'geometric'],
    colors: ['red', 'white'],
    imageUrl: '/images/inspiration/airbnb-logo.png',
    designConcept: `Airbnb's logo, known as the \"Bélo,\" represents belonging through a clever combination of symbols: a heart (love), a location pin (place), and the letter A (Airbnb). This multi-layered design tells a complete story about the brand's mission—creating a world where anyone can belong anywhere. The continuous line forming all elements suggests seamless connection between hosts and guests, travel and home.`,
    styleAnalysis: `The Airbnb logo is a masterclass in geometric abstraction and symbolic layering. The design achieves remarkable complexity through simplicity—a single continuous stroke that incorporates multiple meanings. The rounded, organic shapes create warmth and approachability, essential for a hospitality brand. The logo works equally well as a standalone symbol and in combination with the wordmark, demonstrating versatility across applications from app icons to property signage.`,
    colorPalette: [
      { color: '#FF5A5F', name: 'Rausch' },
      { color: '#FFFFFF', name: 'White' },
      { color: '#484848', name: 'Thunder' }
    ],
    fontRecommendation: {
      primary: 'Airbnb Cereal',
      secondary: 'Circular',
      reason: 'Airbnb Cereal is a custom typeface designed specifically for the brand, featuring rounded, friendly letterforms that complement the logo\'s organic shapes. The custom font ensures brand consistency across all touchpoints.'
    },
    industryAnalysis: `Airbnb's logo represents a paradigm shift in hospitality branding—from traditional emblems to human-centered design that tells an emotional story. The brand's choice to create a symbol rich with meaning demonstrates the evolution of travel branding toward emotional connection. The logo's success in creating a recognizable global symbol proves that hospitality logos can transcend functionality to become cultural icons. The bold coral color differentiates Airbnb from traditional hospitality brands while the symbolic richness creates deeper brand engagement.`,
    publishedAt: '2026-08-08'
  },
  {
    id: 'marriott-logo-design',
    brandName: 'Marriott',
    industry: 'travel-hospitality',
    styles: ['luxury', 'classic'],
    colors: ['black', 'red', 'white'],
    imageUrl: '/images/inspiration/marriott-logo.png',
    designConcept: `Marriott's logo features a sophisticated monogram "M" within a circular emblem, conveying heritage, luxury, and global hospitality. The circular shape suggests completeness and worldwide presence, while the bold red accent creates visual impact and energy. The design balances tradition with modernity, appropriate for a brand that spans from luxury resorts to business hotels.`,
    styleAnalysis: `The Marriott logo exemplifies classic hospitality design principles. The circular emblem format creates a sense of wholeness and global reach, while the monogram provides instant brand recognition. The red accent color adds energy and warmth against the sophisticated black and white palette. The design's versatility allows it to work across diverse hospitality contexts—from luxury resorts to budget-friendly properties—while maintaining brand consistency.`,
    colorPalette: [
      { color: '#000000', name: 'Black' },
      { color: '#C8102E', name: 'Marriott Red' },
      { color: '#FFFFFF', name: 'White' }
    ],
    fontRecommendation: {
      primary: 'Proxima Nova',
      secondary: 'Gotham',
      reason: 'Proxima Nova provides a clean, modern sans-serif that balances professionalism with approachability. The font works well across hospitality applications—from signage to digital interfaces—while maintaining brand consistency.'
    },
    industryAnalysis: `Marriott's logo demonstrates how established hospitality brands can maintain heritage while embracing modernity. The circular emblem format recalls traditional hospitality crests while the clean typography feels contemporary. The red accent color creates warmth and energy, essential for a brand built on guest experiences. The logo's success lies in its ability to represent a diverse portfolio of properties—from luxury to budget—while maintaining unified brand identity. The design proves that in hospitality, logos must balance tradition with innovation to appeal to both legacy customers and new generations of travelers.`,
    publishedAt: '2026-08-08'
  }
];

// Automotive Industry Cases
export const automotiveCases: LogoCase[] = [
  {
    id: 'tesla-logo-design',
    brandName: 'Tesla',
    industry: 'automotive',
    styles: ['modern', 'minimalist'],
    colors: ['black', 'white', 'red', 'gray'],
    imageUrl: '/images/inspiration/tesla-logo.png',
    designConcept: `Tesla's logo features a stylized "T" that represents both the brand name and an abstract cross-section of an electric motor. The design cleverly combines letterform with engineering symbol, communicating innovation and electric propulsion. The clean, geometric structure reflects the brand's focus on cutting-edge technology and sustainable transportation.`,
    styleAnalysis: `The Tesla logo exemplifies modern automotive branding in the electric vehicle era. The stylized "T" achieves remarkable distinctiveness through its unique geometric structure—immediately recognizable while communicating the brand's technological focus. The minimalist approach signals innovation and sustainability, differentiating Tesla from traditional automakers' complex emblems. The design works across all applications—from vehicle badges to app icons to charging stations.`,
    colorPalette: [
      { color: '#000000', name: 'Black' },
      { color: '#FFFFFF', name: 'White' },
      { color: '#E31937', name: 'Tesla Red' }
    ],
    fontRecommendation: {
      primary: 'Tesla Font',
      secondary: 'Gotham',
      reason: 'Tesla uses a custom typeface with clean, geometric letterforms that complement the logo\'s minimalist aesthetic. The font reflects the brand\'s focus on innovation and precision while maintaining excellent readability across digital platforms.'
    },
    industryAnalysis: `Tesla's logo represents a paradigm shift in automotive branding—from traditional crests and emblems to minimalist designs that signal innovation. The logo's success lies in its ability to communicate both heritage (through the stylized letter) and future (through the electric motor reference). The design demonstrates how new automotive brands can establish strong identities without relying on the complex symbolism favored by traditional manufacturers. The minimalist approach works perfectly for a digital-first, technology-focused brand, proving that automotive logos can be both simple and meaningful.`,
    publishedAt: '2026-08-08'
  },
  {
    id: 'bmw-logo-design',
    brandName: 'BMW',
    industry: 'automotive',
    styles: ['classic', 'geometric'],
    colors: ['blue', 'white', 'black', 'gray'],
    imageUrl: '/images/inspiration/bmw-logo.png',
    designConcept: `BMW's iconic logo features a circular emblem divided into four quadrants of alternating blue and white, representing a spinning airplane propeller against the sky—a nod to the brand's aviation heritage. The design conveys precision engineering, performance, and German craftsmanship. The circular shape suggests completeness and global reach, while the bold colors create immediate visual impact.`,
    styleAnalysis: `The BMW logo exemplifies classic automotive emblem design. The circular format and quadrant division create visual stability and recognition, while the blue and white color palette communicates trust, precision, and sky/air heritage. The design's simplicity makes it instantly recognizable on vehicle badges, steering wheels, and marketing materials. The logo demonstrates how heritage symbols can evolve while maintaining core brand identity.`,
    colorPalette: [
      { color: '#0066B1', name: 'BMW Blue' },
      { color: '#FFFFFF', name: 'White' },
      { color: '#000000', name: 'Black' }
    ],
    fontRecommendation: {
      primary: 'BMW Type',
      secondary: 'Helvetica Neue',
      reason: 'BMW Type is a custom typeface family designed to complement the logo\'s precision and heritage. The clean, geometric letterforms maintain readability across automotive applications while reflecting German engineering excellence.'
    },
    industryAnalysis: `BMW's logo demonstrates the power of heritage symbolism in automotive branding. The propeller motif connects the brand to its aviation origins while the circular emblem format suggests completeness and global presence. The logo's success lies in its ability to remain relevant across decades while maintaining instant recognition. The blue and white color palette has become so iconic that it represents not just the brand, but an entire category of premium German engineering. The design proves that in automotive branding, heritage symbols can be more powerful than abstract modern marks, creating lasting brand equity that transcends generations.`,
    publishedAt: '2026-08-08'
  }
];

// Export all cases
export const allCases: LogoCase[] = [
  ...techCases,
  ...foodBeverageCases,
  ...fashionCases,
  ...healthBeautyCases,
  ...financeCases,
  ...educationCases,
  ...entertainmentCases,
  ...retailCases,
  ...sportsFitnessCases,
  ...travelHospitalityCases,
  ...automotiveCases
];

// Helper functions
export function getCasesByIndustry(industry: string): LogoCase[] {
  return allCases.filter(c => c.industry === industry);
}

export function getCasesByStyle(style: string): LogoCase[] {
  return allCases.filter(c => c.styles.includes(style));
}

export function getCasesByColor(color: string): LogoCase[] {
  return allCases.filter(c => c.colors.includes(color));
}

export function getCaseBySlug(industry: string, caseSlug: string): LogoCase | undefined {
  return allCases.find(c => c.industry === industry && c.id === caseSlug);
}

export function getRelatedCases(currentCase: LogoCase, limit: number = 6): LogoCase[] {
  // Get cases from same industry
  const sameIndustry = allCases.filter(
    c => c.industry === currentCase.industry && c.id !== currentCase.id
  );
  
  // Get cases with same styles
  const sameStyle = allCases.filter(
    c => c.styles.some(s => currentCase.styles.includes(s)) && c.id !== currentCase.id
  );
  
  // Combine and deduplicate
  const related = [...new Set([...sameIndustry, ...sameStyle])];
  
  return related.slice(0, limit);
}
