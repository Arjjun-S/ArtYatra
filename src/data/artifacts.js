const base = import.meta.env.BASE_URL || "/";
const getAssetPath = (path) => `${base}${path.replace(/^\//, "")}`;

export const artifacts = [
  {
    id: "dancingGirl",
    number: "01",
    index: "01",
    totalArtifacts: "10",
    period: "Indus Valley Civilization",
    subPeriod: "Mature Harappan Phase",
    name: "Dancing Girl",
    title: "Dancing Girl",
    date: "c. 2300–1750 BCE",
    type: "Sculpture",
    location: "Mohenjo-daro",
    material: "Lost-wax cast bronze",
    dimensions: "Approx. 10.5 cm",
    description:
      "A small bronze figure discovered at Mohenjo-daro, the Dancing Girl is one of the most recognizable sculptural works of the Indus Valley Civilization.",
    technicalDetails: [
      { label: "Location", value: "Mohenjo-daro" },
      { label: "Medium", value: "Lost-wax cast bronze" },
      { label: "Dimensions", value: "Approx. 10.5 cm" }
    ],
    curatorialNotes: [
      {
        title: "Contrapposto Stance",
        text: "Standing in a naturalistic pose with right hand on hip and head tilted back in quiet confidence."
      },
      {
        title: "Metallurgical Mastery",
        text: "Cast using the cire perdue (lost-wax) technique, demonstrating advanced metallurgical knowledge over 4,000 years ago."
      }
    ],
    mediaType: "turntable",
    mediaPath: getAssetPath("artifacts/dancing-girl/"),
    framePath: getAssetPath("artifacts/dancing-girl/"),
    framePrefix: "frame-",
    frameExtension: ".png",
    totalFrames: 100,
    backgroundColor: "#ece6cf",
    isPlaceholder: false
  },
  {
    id: "priestKing",
    number: "02",
    index: "02",
    totalArtifacts: "10",
    period: "Indus Valley Civilization",
    subPeriod: "Late Mature Harappan Phase",
    name: "Priest-King",
    title: "Priest-King",
    date: "c. 2000–1900 BCE",
    type: "Sculpture",
    location: "Mohenjo-daro",
    material: "Steatite / soapstone",
    dimensions: "Approx. 17.5 cm",
    description:
      "A carved steatite figure from Mohenjo-daro, the Priest-King is one of the most recognizable sculptural works associated with the Indus Valley Civilization.",
    technicalDetails: [
      { label: "Location", value: "Mohenjo-daro" },
      { label: "Medium", value: "Steatite / soapstone" },
      { label: "Dimensions", value: "Approx. 17.5 cm" }
    ],
    curatorialNotes: [
      {
        title: "Modern Designation",
        text: "The conventional designation 'Priest-King' is an early 20th-century archaeological hypothesis; the figure's definitive historical authority remains unknown."
      },
      {
        title: "Trefoil Mantle",
        text: "Draped in a cloak with carved trefoil motifs that were originally inlaid with colored paste."
      }
    ],
    mediaType: "turntable",
    mediaPath: getAssetPath("artifacts/priest-king/"),
    framePath: getAssetPath("artifacts/priest-king/"),
    framePrefix: "frame-",
    frameExtension: ".png",
    totalFrames: 100,
    backgroundColor: "#e7e4ce",
    isPlaceholder: false
  },
  {
    id: "padmapani",
    number: "03",
    index: "03",
    totalArtifacts: "10",
    period: "Ajanta Caves",
    subPeriod: "Vakataka Dynasty",
    name: "Bodhisattva Padmapani",
    title: "Bodhisattva Padmapani",
    date: "5th Century CE",
    type: "Mural Painting",
    location: "Ajanta, Maharashtra",
    material: "Natural pigments on rock",
    dimensions: "Approx. 2.1 m × 1.3 m",
    description:
      "A celebrated Ajanta mural depicting Bodhisattva Padmapani, holding a lotus and embodying an idealized expression of compassion in early Buddhist art.",
    technicalDetails: [
      { label: "Location", value: "Ajanta, Maharashtra" },
      { label: "Medium", value: "Natural pigments on rock" },
      { label: "Epoch", value: "c. 460–500 CE" }
    ],
    curatorialNotes: [
      {
        title: "The Lotus Bearer",
        text: "Padmapani holds the blue lotus (padma) in his right hand, symbolic of spiritual awakening and purity arising from mud."
      },
      {
        title: "Classical Fresco Technique",
        text: "Created using natural mineral pigments bound with plant resin upon a plaster layer composed of clay, cow dung, and rice husks."
      }
    ],
    mediaType: "painting",
    mediaPath: getAssetPath("artifacts/padmapani/"),
    framePath: getAssetPath("artifacts/padmapani/"),
    framePrefix: "frame-",
    frameExtension: ".jpg",
    totalFrames: 100,
    backgroundColor: "#f2eedc",
    isPlaceholder: false
  },
  {
    id: "ajantaCave",
    number: "04",
    index: "04",
    totalArtifacts: "10",
    period: "Ajanta Caves",
    subPeriod: "Rock-Cut Monumental Architecture",
    name: "Ajanta Cave",
    title: "Ajanta Cave",
    date: "5th century CE",
    type: "Rock-cut Architecture",
    location: "Ajanta, Maharashtra",
    material: "Basalt / rock-cut architecture",
    dimensions: "Complex of 30 Monolithic Caves",
    description:
      "A rock-cut Buddhist architectural complex known for its monumental caves, sculpture and painted interiors.",
    technicalDetails: [
      { label: "Location", value: "Ajanta, Maharashtra" },
      { label: "Type", value: "Rock-cut Architecture" },
      { label: "Epoch", value: "c. 460–500 CE" }
    ],
    curatorialNotes: [
      {
        title: "Monolithic Excavation",
        text: "Entire chaitya-grihas (prayer halls) and viharas (monasteries) carved directly out of the crescent-shaped gorge above the Waghur River."
      }
    ],
    mediaType: "architecture",
    mediaPath: getAssetPath("artifacts/ajanta-cave/"),
    framePath: getAssetPath("artifacts/ajanta-cave/"),
    framePrefix: "frame-",
    frameExtension: ".jpg",
    totalFrames: 100,
    backgroundColor: "#f2eedc",
    isPlaceholder: false
  },
  {
    id: "nataraja",
    number: "05",
    index: "05",
    totalArtifacts: "10",
    period: "Chola Empire",
    subPeriod: "High Chola Bronze Casting",
    name: "Shiva Nataraja",
    title: "Shiva Nataraja",
    date: "c. 10th–11th Century CE",
    type: "Sculpture",
    location: "Tamil Nadu",
    material: "Copper-alloy / bronze",
    dimensions: "Approx. 96 cm × 82 cm",
    description:
      "A Chola bronze portraying Shiva as Nataraja, the cosmic dancer, and one of the defining images of South Indian bronze sculpture.",
    technicalDetails: [
      { label: "Location", value: "Tamil Nadu" },
      { label: "Medium", value: "Copper-alloy / bronze" },
      { label: "Period", value: "Chola Period" }
    ],
    curatorialNotes: [
      {
        title: "The Cosmic Dance",
        text: "The Ananda Tandava represents the perpetual cosmic cycle of creation, preservation, destruction, illusion, and liberation."
      },
      {
        title: "Aureole of Flame",
        text: "Encircled by the prabhamandala (ring of fire) symbolizing the manifest universe, stepping upon the dwarf Apasmara (ignorance)."
      }
    ],
    mediaType: "turntable",
    mediaPath: getAssetPath("artifacts/nataraja/"),
    framePath: getAssetPath("artifacts/nataraja/"),
    framePrefix: "frame-",
    frameExtension: ".jpg",
    totalFrames: 100,
    backgroundColor: "#eae5d1",
    isPlaceholder: false
  },
  {
    id: "brihadeeswara",
    number: "06",
    index: "06",
    totalArtifacts: "10",
    period: "Chola Empire",
    subPeriod: "Rajaraja I Architectural Zenith",
    name: "Brihadeeswarar Temple",
    title: "Brihadeeswarar Temple",
    date: "1003–1010 CE",
    type: "Architecture",
    location: "Thanjavur, Tamil Nadu",
    material: "Granite",
    dimensions: "Vimana height: 66 m",
    description:
      "The monumental granite temple at Thanjavur, built under Raja Raja Chola I and celebrated for its towering vimana and Chola architecture.",
    technicalDetails: [
      { label: "Location", value: "Thanjavur, Tamil Nadu" },
      { label: "Medium", value: "Granite" },
      { label: "Patron", value: "Raja Raja Chola I" }
    ],
    curatorialNotes: [
      {
        title: "Vimana Engineering",
        text: "One of the tallest temple towers in South India, crowned by an octagonal monolithic granite sikhara weighing an estimated 80 tons."
      }
    ],
    mediaType: "architecture",
    mediaPath: getAssetPath("artifacts/brihadeeswara/"),
    framePath: getAssetPath("artifacts/brihadeeswara/"),
    framePrefix: "frame-",
    frameExtension: ".jpg",
    totalFrames: 74,
    backgroundColor: "#f2eedc",
    isPlaceholder: false
  },
  {
    id: "tajMahal",
    number: "07",
    index: "07",
    totalArtifacts: "10",
    period: "Mughal Empire",
    subPeriod: "Shah Jahan Reign",
    name: "Taj Mahal",
    title: "Taj Mahal",
    date: "1632–1653 CE",
    type: "Mausoleum Architecture",
    location: "Agra, Uttar Pradesh",
    material: "White marble",
    dimensions: "Complex height: 73 m",
    description:
      "A white marble mausoleum in Agra commissioned by Shah Jahan, renowned for its symmetrical composition, dome and intricate inlay work.",
    technicalDetails: [
      { label: "Location", value: "Agra, Uttar Pradesh" },
      { label: "Medium", value: "White marble" },
      { label: "Period", value: "Mughal Period" }
    ],
    curatorialNotes: [
      {
        title: "Symmetry & Proportion",
        text: "An architectural masterpiece grounded in bilateral symmetry, set upon an elevated marble plinth with four flanking minarets."
      },
      {
        title: "Pietra Dura Inlay",
        text: "Exterior and interior surfaces adorned with fine parchin kari inlay using lapis lazuli, jade, crystal, turquoise, and carnelian."
      }
    ],
    mediaType: "architecture",
    mediaPath: getAssetPath("artifacts/taj-mahal/"),
    framePath: getAssetPath("artifacts/taj-mahal/"),
    framePrefix: "frame-",
    frameExtension: ".jpg",
    totalFrames: 100,
    backgroundColor: "#ece7d4",
    isPlaceholder: false
  },
  {
    id: "jahangirSufi",
    number: "08",
    index: "08",
    totalArtifacts: "10",
    period: "Mughal Empire",
    subPeriod: "Reign of Emperor Jahangir",
    name: "Jahangir Preferring a Sufi Saint",
    title: "Jahangir Preferring a Sufi Saint",
    date: "c. 1615–1618",
    type: "Miniature Painting",
    location: "Mughal Court",
    material: "Opaque watercolour on paper",
    dimensions: "48.8 cm × 33 cm",
    description:
      "A Mughal miniature by Bichitr depicting Emperor Jahangir in a symbolic courtly scene, reflecting the refined Persianate visual culture of the Mughal court.",
    technicalDetails: [
      { label: "Location", value: "Mughal Court" },
      { label: "Medium", value: "Opaque watercolour on paper" },
      { label: "Epoch", value: "c. 1615–1618" }
    ],
    curatorialNotes: [
      {
        title: "Spiritual Over Temporal",
        text: "Jahangir seats himself upon an hourglass throne and turns to the Sufi Shaikh Husain, giving spiritual wisdom precedence over worldly monarchs."
      },
      {
        title: "Allegorical Integration",
        text: "Features portraits of King James I of England and the Ottoman Sultan, along with Bichitr’s self-portrait in humility."
      }
    ],
    mediaType: "painting",
    mediaPath: getAssetPath("artifacts/jahangir-sufi/"),
    framePath: getAssetPath("artifacts/jahangir-sufi/"),
    framePrefix: "frame-",
    frameExtension: ".jpg",
    totalFrames: 100,
    backgroundColor: "#f0ebd9",
    isPlaceholder: false
  },
  {
    id: "madhubani",
    number: "09",
    index: "09",
    totalArtifacts: "10",
    period: "Folk — Mithila",
    subPeriod: "Mithila Painting Heritage",
    name: "Madhubani",
    title: "Madhubani",
    date: "20th Century",
    type: "Folk Painting",
    location: "Mithila, Bihar",
    material: "Natural pigments",
    dimensions: "Variable canvas / handmade paper",
    description:
      "A vibrant folk painting tradition from Mithila, recognized for intricate patterns, symbolic figures, natural pigments and dense decorative compositions.",
    technicalDetails: [
      { label: "Location", value: "Mithila, Bihar" },
      { label: "Medium", value: "Folk painting" },
      { label: "Colors", value: "Natural pigments" }
    ],
    curatorialNotes: [
      {
        title: "Two-Dimensional Lineage",
        text: "Practiced traditionally by women on freshly plastered mud walls using twigs, brushes, and matchsticks with natural dyes."
      },
      {
        title: "Sacred Iconography",
        text: "Filled with depictions of nature, marriage ceremonies, peacocks, fish (fertility symbols), the sun, and divine deities."
      }
    ],
    mediaType: "painting",
    mediaPath: getAssetPath("artifacts/madhubani/"),
    framePath: getAssetPath("artifacts/madhubani/"),
    framePrefix: "frame-",
    frameExtension: ".jpg",
    totalFrames: 100,
    backgroundColor: "#f2eedc",
    isPlaceholder: false
  },
  {
    id: "warli",
    number: "10",
    index: "10",
    totalArtifacts: "10",
    period: "Folk — Warli",
    subPeriod: "Indigenous Tribal Heritage",
    name: "Warli Art",
    title: "Warli Art",
    date: "20th century",
    type: "Folk Painting",
    location: "Maharashtra",
    material: "Natural pigment / rice-paste painting",
    dimensions: "Mud walls / paper canvas",
    description:
      "A traditional painting practice from Maharashtra known for geometric human figures, ritual scenes and depictions of everyday life.",
    technicalDetails: [
      { label: "Location", value: "Maharashtra" },
      { label: "Medium", value: "Natural pigment / rice-paste painting" },
      { label: "Tradition", value: "Warli Tradition" }
    ],
    curatorialNotes: [
      {
        title: "Elemental Geometry",
        text: "Expresses life through primary shapes: circle (sun and moon), triangle (mountains and trees), and square (sacred enclosure)."
      }
    ],
    mediaType: "painting",
    mediaPath: getAssetPath("artifacts/warli/"),
    framePath: getAssetPath("artifacts/warli/"),
    framePrefix: "frame-",
    frameExtension: ".jpg",
    totalFrames: 70,
    backgroundColor: "#f2eedc",
    isPlaceholder: false
  }
];
