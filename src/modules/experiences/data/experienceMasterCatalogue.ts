export interface CategoryMenuNode {
  id: string;
  label: string;
  categorySlug: string;
  searchTerm?: string;
  level: 1 | 2 | 3;
  children?: CategoryMenuNode[];
}

type RawSubcategory = [label: string, items: string[]];

function buildSubcategories(
  categorySlug: string,
  rows: RawSubcategory[]
): CategoryMenuNode[] {
  return rows.map(([subLabel, items], subIdx) => {
    const subId = `${categorySlug}-sub-${subIdx}-${subLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    const children: CategoryMenuNode[] = items.map((itemLabel, itemIdx) => ({
      id: `${subId}-item-${itemIdx}`,
      label: itemLabel,
      categorySlug,
      searchTerm: itemLabel,
      level: 3,
    }));
    return {
      id: subId,
      label: subLabel,
      categorySlug,
      searchTerm: subLabel,
      level: 2,
      children: children.length > 0 ? children : undefined,
    };
  });
}

/**
 * Complete 3-level Kerala Experience Master Catalogue from Experience flow.pdf:
 * Level 1: 15 Main Categories
 * Level 2: Subcategories
 * Level 3: Specific experiences or activities
 */
export const MASTER_CATEGORY_MENU_TREE: CategoryMenuNode[] = [
  {
    id: 'water',
    label: 'Water Experiences',
    categorySlug: 'water',
    level: 1,
    children: buildSubcategories('water', [
      ['Houseboat', ['Houseboat stay', 'Houseboat day cruise', 'Houseboat sunset cruise', 'Houseboat village cruise', 'Houseboat dining cruise']],
      ['Shikkara boat', ['Shikkara boat ride', 'Sunrise ride', 'Sunset ride', 'Backwater ride', 'Village canal ride']],
      ['Country boat', ['Canoe ride', 'Traditional rowing', 'Village canal ride', 'Local Vallam ride']],
      ['Kayaking', ['Kayaking - Lake', 'Kayaking - River', 'Mangrove kayaking', 'Night kayaking']],
      ['Paddle boat', ['Paddle boat - Lake', 'Paddle boat - River', 'Recreational paddling']],
      ['Motorboat', ['Speedboat - Lake', 'Speedboat - River', 'Speedboat - Sea', 'Flying fish experience']],
      ['Backwaters cruise', ['Backwater circuit', 'Canal cruise', 'Water-Metro experience', 'Village-waterway exploration']],
      ['Traditional fishing', ['Experience with local fishermen', 'Net fishing', 'Cast-net fishing', 'Rod fishing', 'Bow and arrow fishing']],
      ['Chinese fishing-net', ['Demonstration', 'Guided participation', 'Family owned Chinese net']],
      ['Shellfish collection', ['Clam collection', 'Mussel collection', 'Oyster collection', 'Shell fish processing']],
      ['Crab & Prawn', ['Crab catching', 'Prawn catching', 'Shrimp farm experience']],
      ['Sea experience', ['Sea fishing', 'Coastal boat ride', 'Beach fishing']],
      ['Water sports', ['Surfing', 'Wind surfing', 'Sailing', 'Jet skiing', 'Para sailing']],
      ['Underwater experience', ['Scuba diving', 'Snorkeling', 'Marine-life observation']],
      ['River adventure', ['Bamboo rafting', 'River rafting', 'Floating bridge', 'River exploration']],
      ['Water skills experience', ['Swimming instruction', 'Traditional boat racing', 'Local boat building', 'Motor boat building']],
    ]),
  },
  {
    id: 'farm',
    label: 'Farm & Village Life',
    categorySlug: 'farm',
    level: 1,
    children: buildSubcategories('farm', [
      ['Paddy farming', ['Paddy field walk', 'Paddy ploughing', 'Paddy planting', 'Paddy harvesting', 'Traditional rice processing']],
      ['Coconut farming', ['Coconut farm visit', 'Coconut climbing', 'Coconut drying', 'Coconut oil', 'Coconut husking']],
      ['Banana farming', ['Banana plantation visit', 'Banana harvesting', 'Banana chips making']],
      ['Arecanut farming', ['Arecanut plantation visit', 'Arecanut climbing', 'Arecanut processing']],
      ['Spice plantation', ['Spice plantation tour', 'Cardamom', 'Clove', 'Cardamom drying', 'Nutmeg', 'Pepper']],
      ['Tea & coffee', ['Plantation tour', 'Tea plucking', 'Coffee harvesting', 'Tea factory visit', 'Coffee processing']],
      ['Rubber plantation', ['Rubber plantation tour', 'Rubber tapping experience', 'Rubber sheet processing']],
      ['Vegetable farming', ['Organic farming', 'Kitchen garden experience', 'Vegetable harvest']],
      ['Fruit farm', ['Fruit farm visit', 'Mango farm visit', 'Pineapple farm visit', 'Jackfruit processing', 'Rambutan cultivation', 'Passionfruit experience']],
      ['Dairy farming', ['Cow farm', 'Goat farm', 'Cattle care', 'Dairy processing', 'Traditional curd / ghee processing']],
      ['Animal husbandry', ['Sheep farm', 'Rabbit farming', 'Poultry', 'Duck farming', 'Piggery']],
      ['Fisheries & Aquaculture', ['Shrimp farming', 'Ornamental fish farm', 'Kallummakaya cultivation', 'Mussel cultivation', 'Fresh water fish farming', 'Flying fish experience']],
      ['Bee keeping', ['Bee hive visit', 'Honey harvesting', 'Honey processing']],
      ['Toddy (traditional beverage)', ['Toddy tapping', 'Traditional Toddy Shop experience', 'Toddy Shop curry experience']],
      ['Farm to table', ['Harvest and cook', 'Traditional farm meals', 'Seasonal food experience']],
      ['Traditional livelihoods', ['Coir making', 'Coir spinning', 'Coconut leaf weaving', 'Screw pine weaving', 'Mat making', 'Rural livelihood']],
      ['Village walking', []],
      ['Coir', ['Coir rope making', 'Coir fiber processing', 'Coir product making']],
      ['Traditional agricultural', ['Agricultural tools', 'Seed preservation', 'Irrigation methods', 'Traditional agricultural practices', 'Organic farming']],
    ]),
  },
  {
    id: 'adventure',
    label: 'Adventure & Outdoor',
    categorySlug: 'adventure',
    level: 1,
    children: buildSubcategories('adventure', [
      ['Trekking', ['Mountain trekking', 'Hill trekking', 'Forest rest trekking', 'Waterfall trekking', 'Sunrise trekking']],
      ['Hiking & walking', ['Hill walk', 'Nature trail', 'Village trail', 'Long distance walk']],
      ['Cycling', ['Village cycling', 'Mountain biking', 'Plantation cycling']],
      ['Biking', ['Mountain biking', 'Village biking', 'Cycling tour']],
      ['Jeep adventure', ['Mountain jeep safari', 'Forest edge jeep tour', 'Hidden gems jeep tour', 'Off-road village journey']],
      ['ATV ride', ['Mountain ATV', 'Beach ATV', 'Village ATV', 'Off-road ATV']],
      ['Climbing', ['Rock climbing', 'Artificial wall climbing', 'Bouldering']],
      ['Rope activities', ['Rappelling', 'Abseiling', 'Zip lining', 'High rope course']],
      ['Aerial adventure', ['Paragliding', 'Paramotoring', 'Aerial adventure']],
      ['River adventure', ['Whitewater rafting', 'Bamboo rafting', 'River crossing']],
      ['Outdoor challenge', ['Orienteering', 'Obstacle course', 'Survival skills', 'Outdoor team challenge']],
      ['Adventure camping', ['Hill walk', 'Rock climbing', 'Rappelling']],
      ['Beach adventure', ['Beach trekking', 'Beach sports', 'Beach cycling', 'Beach activities']],
      ['Nature adventure', ['Night trail', 'Monsoon trail', 'Rain dance', 'Cave exploration']],
    ]),
  },
  {
    id: 'spiritual',
    label: 'Spiritual & Heritage',
    categorySlug: 'spiritual',
    level: 1,
    children: buildSubcategories('spiritual', [
      ['Temple heritage', ['Guided Temple visit', 'Temple history walk']],
      ['Church heritage', ['Church visit', 'Christian heritage walk']],
      ['Mosque heritage', ['Mosque history walk']],
      ['Pilgrimage', ['Sabarimala visit with Guru Swami', 'Malayattoor church with guide']],
      ['Hindu Rituals', ['Theyyam / Thira', 'Padayani', 'Kummatti', 'Mudiyettu', 'Pitru tharpanam']],
      ['Temple rituals', ['Muttirakkal', 'Choroonu', 'Thulabharam']],
      ['Temple arts', ['Thiyyattu', 'Kooth', 'Koodiyattam', 'Kathakali', 'Kalam pattu']],
      ['Traditional martial arts', ['Kalaripayattu demonstration', 'Kalaripayattu training', 'Traditional weapon demonstration', 'Traditional kalari visit', 'Kalari marma demonstration']],
      ['Spiritual learning', ['Veda class', 'Upanishads', 'Bhagavad Gita', 'Puranas storytelling', 'Vedic Astrology']],
      ['Traditional ceremony', ['Pitru tharpanam', 'Shivarathri', 'Sarppam thullal', 'Pongala', 'Kettukazhcha']],
      ['Traditional Astrology', ['Vedic Astrology', 'Horoscope writing', 'Palmistry', 'Naadi jyotsyam', 'Mashi nottam']],
      ['Traditional Vastu (architecture)', ['Traditional architecture', 'Vastu consultation', 'Vastu learning']],
      ['Heritage architecture', ['Heritage site visit', 'Nalukettu house', 'Ettukettu house', 'Palace visit', 'Ancestral home visit']],
      ['Historical trails', ['Palace visit', 'Forts', 'Local history walk', 'Ancient port', 'Historical sculpture']],
      ['Religious learning', ['Hindu', 'Christian', 'Islamic', 'Buddhist', 'Jain']],
    ]),
  },
  {
    id: 'food-trails',
    label: 'Food Trails',
    categorySlug: 'food-trails',
    level: 1,
    children: buildSubcategories('food-trails', [
      ['Vegetarian Breakfast at a local home', ['Idli / Dosha', 'Appam ishtu', 'Idiyappam', 'Upma']],
      ['NonVeg. Breakfast at a local home', ['Pathri kozhi', 'Appam fish curry', 'Kappa irachi', 'Ellum kappayum']],
      ['Vegetarian Lunch at a local home', ['Veg ordinary meals', 'Veg Sadhya with payasam', 'Kanji pickle']],
      ['NonVeg. Lunch at a local home', ['Meals with fish curry / fry', 'Chicken biryani', 'Meals with beef curry / fry', 'Meals with pork curry / fry']],
      ['Vegetarian Dinner at a local home', ['Veg meals', 'Veg pulao', 'Veg biryani', 'Chapathi kuruma', 'Dosha']],
      ['NonVeg. Dinner at a local home', ['Meals with Mutton curry', 'Chapathi chicken fry', 'Pathri fish curry', 'Pidi kozhi', 'Ellum kappayum']],
      ['Ethnic food serves', ['Jain food', 'Gujarati food', 'Marwari', 'Punjabi', 'Arabic']],
    ]),
  },
  {
    id: 'cooking',
    label: 'Cooking Experiences',
    categorySlug: 'cooking',
    level: 1,
    children: buildSubcategories('cooking', [
      ['Cooking classes', ['Kerala home cooking', 'Seafood cooking', 'Vegetarian cooking', 'Traditional NonVeg cooking']],
      ['Traditional food preservation', ['Pickle making', 'Fish drying', 'Mango drying', 'Papadum making']],
      ['Traditional sweets making class', ['Ada pradaman', 'Pal Payasam', 'Parippu payasam', 'Halwa making']],
      ['Traditional snacks making class', ['Pazhampori', 'Unniyappam', 'Achappam', 'Uzhunnu Vada']],
      ['Special food preparation class', ['Biryani', 'Mandi', 'Istu', 'Pathri']],
      ['Regional cuisine', ['Malabar cuisine', 'Travancore cuisine', 'Syrian Christian', 'Coastal Kerala']],
    ]),
  },
  {
    id: 'art',
    label: 'Art, Culture & Traditional Crafts',
    categorySlug: 'art',
    level: 1,
    children: buildSubcategories('art', [
      ['Classical dance', ['Mohiniyattam', 'Bharatanatyam', 'Kuchipudi']],
      ['Folk dance', ['Thiruvathirakali', 'Oppana', 'Margam kali', 'Duff muttu']],
      ['Traditional theatre', ['Kathakali', 'Koodiyattam', 'Chakyar koothu', 'Ottamthullal']],
      ['Folk performance', ['Padayani', 'Theyyam', 'Kummatti', 'Kaavadi']],
      ['Classical music', ['Carnatic music', 'Vocal lessons', 'Hindustani', 'Thyagaraja']],
      ['Folk music', ['Traditional folk songs', 'Valla pattu (Boat song)', 'Koithu pattu (harvest song)', 'Sarppam pattu']],
      ['Percussion', ['Chenda melam', 'Pancha vadyam', 'Nadaswaram', 'Pachari melam']],
      ['Traditional music instrument', ['Flute music', 'Nadaswaram', 'Veena']],
      ['Traditional painting', ['Mural painting', 'Herbs for colours']],
      ['Sculpture', ['Wood sculpture', 'Stone carving', 'Clay crafting']],
      ['Pottery', ['Traditional pottery', 'Wheel pottery', 'Clay modelling', 'Terracotta']],
      ['Metal craft', ['Bell metal casting', 'Bronze work', 'Aranmula mirror', 'Brass work']],
      ['Wood craft', ['Wood carving', 'Traditional boat making', 'Furniture making']],
      ['Coir craft', ['Coir spinning', 'Rope making', 'Mat making', 'Coir processing']],
      ['Weaving', ['Handloom weaving', 'Kasavu sari making', 'Powerloom weaving']],
      ['Textile craft', ['Embroidery', 'Textile printing', 'Garment making']],
      ['Jewellery making', ['Traditional jewellery making', 'Beads work', 'Jewellery designing']],
    ]),
  },
  {
    id: 'camping',
    label: 'Camping & Retreats',
    categorySlug: 'camping',
    level: 1,
    children: buildSubcategories('camping', [
      ['Adventure Camping', ['Hilltop camping', 'Riverside camping', 'Lakeside camping', 'Forest-edge camping']],
      ['Nature camping', []],
      ['Family camping', ['Family outdoor camping', 'Children nature camping']],
      ['Group camping', ['Youth camp', 'Strangers camping', 'Group outdoor challenge']],
      ['Night experience', ['Stargazing', 'Campfire experience', 'Night sky observation', 'Astronomy session']],
      ['Wellness retreat', ['Yoga', 'Meditation', 'Digital detox', 'Mindfulness']],
      ['Educational camps', ['Nature learning', 'Astronomy', 'Wildlife awareness', 'Global warming awareness']],
    ]),
  },
  {
    id: 'wildlife',
    label: 'Wildlife & Nature',
    categorySlug: 'wildlife',
    level: 1,
    children: buildSubcategories('wildlife', [
      ['Bird watching', ['Waterland birds watching', 'Forest birds watching with guide', 'Migratory birds', 'Bats watching']],
      ['Butterfly experience', ['Butterfly watching', 'Butterfly garden', 'Butterfly identification with guide']],
      ['Nature walk', ['Forest-edge walk with guide', 'Village nature trail with guide', 'Plantation walk with guide']],
      ['Forest experience', ['Guided forest trails', 'Forest ecology learning', 'Nature interpretation']],
      ['Plant life', ['Tree identification', 'Medicinal plant', 'Herbal garden visit']],
      ['Wildlife Conservation', ['Biodiversity learning', 'Nature conservation workshop', 'Habitat restoration activities']],
      ['Sacred ecology', ['Sacred groves', 'Local conservation traditions', 'Traditional ecological knowledge', 'Local rituals for nature conservation']],
      ['Eco-tourism', ['Community-led eco-trails', 'Responsible nature experience']],
      ['Waterfall experiences', ['Guided waterfall visit', 'Waterfall trails']],
    ]),
  },
  {
    id: 'wellness',
    label: 'Wellness & Rejuvenation',
    categorySlug: 'wellness',
    level: 1,
    children: buildSubcategories('wellness', [
      ['Ayurveda', ['Ayurveda wellness consultation', 'Abhyanga: Full body oil massage', 'Udwartana: using powder', 'Shirodhara']],
      ['Yoga practice', ['Yoga for beginners', 'Meditation sessions', 'Pranayama sessions', 'Kriya yoga']],
      ['Kalari-wellness', ['Marma therapy', 'Kalaripayattu demo', 'Kalari movement', 'Kalari visit']],
      ['Sound and relaxation', ['Traditional music relaxation', 'Music therapy', 'Sound meditation']],
    ]),
  },
  {
    id: 'family-functions',
    label: 'Kerala Family Functions',
    categorySlug: 'family-functions',
    level: 1,
    children: buildSubcategories('family-functions', [
      ['Marriage', ['Hindu wedding', 'Christian wedding', 'Muslim wedding']],
      ['Pre-wedding ceremony', ['Engagement', 'Mehandi', 'Haldi']],
      ['Birth and childhood', ['Naming ceremony', 'Traditional cradle ceremony', 'First birthday celebration']],
      ['Religious milestones', ['Baptism', 'Upanayanam']],
      ['Family occasions', ['Birthday', 'Anniversary', 'House warming']],
    ]),
  },
  {
    id: 'social-events',
    label: 'Social Events & Celebration Experiences',
    categorySlug: 'social-events',
    level: 1,
    children: buildSubcategories('social-events', [
      ['Traditional Kerala family celebration', ['Onam / Vishu', 'Christmas']],
      ['Onam festival', ['Pookalam making', 'Onam Sadhya with local family', 'Onam celebration with local family']],
      ['Vishu festival', ['Vishu Kani preparation', 'Vishu Sadhya with local family', 'Vishu celebration with local family']],
      ['Christmas', ['Crib making with local family', 'Carol singing with local family', 'Christmas feast with local family', 'Christmas celebration with local family']],
      ['Easter', ['Traditional Easter food with local family', 'Easter celebration with local family']],
      ['Ramadan and Eid', ['Iftar feast with local host family', 'Eid celebration with host family']],
      ['Popular Kerala events', ['Thrissur Pooram with guide', 'Attukal Pongala with host family', 'Aranmula Uthrittathi celebration with local host']],
      ['Popular snake boat racing', ['Nehru Trophy boat race (Vallamkali) with guide', 'Champions Boat League with guide', 'Aranmula boat racing with guide', 'Champakulam boat race with guide']],
      ['Marathon events calendar', []],
      ['Long distance road cycling calendar', []],
      ['Regional festivals with guide', []],
      ['Village events with host / guide', ['Maramadi / Pothadi with local guide']],
    ]),
  },
  {
    id: 'home-life',
    label: 'Home Life & Local Community Experiences',
    categorySlug: 'home-life',
    level: 1,
    children: buildSubcategories('home-life', [
      ['Day with a local family', ['Traditional Christian family', 'Traditional Hindu family', 'Traditional Muslim family']],
      ['Traditional home visit', ['Nalukettu house visit', 'Ancestral home visit', 'Traditional household architecture', 'Brahmin illam visit']],
    ]),
  },
  {
    id: 'beauty',
    label: 'Beauty Make-up Experience',
    categorySlug: 'beauty',
    level: 1,
    children: buildSubcategories('beauty', [
      ['Hair Care', ['Hair styling', 'Hair colouring', 'Hair cleaning', 'Hair straightening']],
      ['Skin Care', ['Face facial', 'Pedicure', 'Manicure']],
      ['Beauty make-up', ['Eyebrow shaping', 'Sari wearing', 'Party make-up']],
    ]),
  },
  {
    id: 'traditional-knowledge',
    label: 'Traditional Knowledge & Occupation',
    categorySlug: 'traditional-knowledge',
    level: 1,
    children: buildSubcategories('traditional-knowledge', [
      ['Knowledge & Storytelling', ['Palm-leaf reading', 'Traditional scripts', 'Manuscript preservation', 'Oral history telling', 'Folklore', 'Storytelling session']],
      ['Trades & occupation', ['Blacksmith workshop visit', 'Goldsmith workshop visit', 'Carpentry workshop visit', 'Stone work workshop visit']],
    ]),
  },
];
