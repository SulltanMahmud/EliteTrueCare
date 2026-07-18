export type ProductCategory = 'health' | 'personal' | 'upcoming';

export interface ProductItem {
  name: string;
  desc: string;
  badge: string;
  fullDesc: string;
  benefits: string[];
  img: string;
}

export const PRODUCT_TABS: Array<{ key: ProductCategory; label: string }> = [
  { key: 'health', label: 'Health Care' },
  { key: 'personal', label: 'Personal Care' },
  { key: 'upcoming', label: 'Upcoming Products' },
];

export const PRODUCT_CATALOG: Record<ProductCategory, ProductItem[]> = {
  health: [
    {
      name: "Safe Life Antioxidant Juice",
      desc: "Rich in antioxidants to fight free radicals and boost immunity naturally.",
      badge: "Immunity Booster",
      fullDesc:
        "Safe Life Antioxidant Juice is a powerful blend of natural antioxidant-rich ingredients designed to combat oxidative stress, strengthen the immune system, and promote overall vitality. Regular consumption helps detoxify the body and support healthy cellular function.",
      benefits: [
        "Boosts Immunity",
        "Detoxifying",
        "Rich in Antioxidants",
        "Natural Formula",
      ],
      img: "/assets/products/Save_Life_Juice-removebg-preview.png",
    },
    {
      name: "Mix Berry Juice",
      desc: "A refreshing blend of mixed berries packed with vitamins and minerals.",
      badge: "Vitamin Rich",
      fullDesc:
        "Mix Berry Juice combines the goodness of multiple berry varieties including strawberries, blueberries, and raspberries. Loaded with vitamins C and E, antioxidants, and natural phytonutrients that support brain health, skin glow, and heart wellness.",
      benefits: ["Vitamin C & E", "Heart Health", "Skin Glow", "Brain Support"],
      img: "/assets/products/Mix berry Png.png",
    },
    {
      name: "JPR Capsule",
      desc: "Formulated to support joint health and relieve discomfort naturally.",
      badge: "Joint Support",
      fullDesc:
        "JPR Capsule is a scientifically formulated herbal supplement designed to support joint mobility, reduce inflammation, and relieve joint discomfort. Made with potent herbs known for anti-inflammatory properties, it helps maintain healthy cartilage and bone strength.",
      benefits: [
        "Joint Mobility",
        "Anti-Inflammatory",
        "Bone Strength",
        "Pain Relief",
      ],
      img: "/assets/products/JPR_Capsuls-removebg-preview.png",
    },
    {
      name: "Stemcell Capsule",
      desc: "Advanced formulation to support cellular regeneration and vitality.",
      badge: "Cell Regeneration",
      fullDesc:
        "Stemcell Capsule is an advanced herbal supplement that supports natural cellular regeneration processes. It contains a blend of potent botanicals that nourish stem cell activity, enhance tissue repair, and promote overall longevity and energy levels.",
      benefits: [
        "Cell Regeneration",
        "Anti-Aging",
        "Energy Boost",
        "Tissue Repair",
      ],
      img: "/assets/products/Double_Steam_Cell-removebg-preview.png",
    },
    {
      name: "Flaxseed Capsules",
      desc: "Pure cold-pressed flaxseed oil rich in Omega-3 fatty acids.",
      badge: "Omega-3 Rich",
      fullDesc:
        "Flaxseed Capsules provide a concentrated dose of Omega-3 fatty acids, lignans, and dietary fiber. These capsules support heart health, reduce cholesterol levels, improve digestive function, and help maintain healthy skin and hair.",
      benefits: [
        "Omega-3 Fatty Acids",
        "Heart Health",
        "Digestive Support",
        "Skin & Hair",
      ],
      img: "/assets/products/Flax_Seed_Capsules-removebg-preview.png",
    },
    {
      name: "21Thyba Care Juice",
      desc: "Specially crafted herbal juice for thyroid health and hormonal balance.",
      badge: "Thyroid Support",
      fullDesc:
        "21Thyba Care Juice is a unique herbal formulation crafted to support healthy thyroid function and hormonal balance. It contains carefully selected herbs that regulate thyroid hormone production, boost metabolism, and promote overall endocrine health.",
      benefits: [
        "Thyroid Health",
        "Hormonal Balance",
        "Metabolism Boost",
        "Energy Levels",
      ],
      img: "/assets/products/Dybocare__rishikul-BOX_MOCKUP-removebg-preview.png",
    },
    {
      name: "Noni Gold Juice",
      desc: "Premium Noni fruit juice enriched with gold-standard herbal extracts.",
      badge: "Premium Wellness",
      fullDesc:
        "Noni Gold Juice combines the legendary health benefits of Noni fruit with premium herbal extracts. This powerful tonic boosts immunity, improves energy levels, supports digestive health, and provides comprehensive wellness benefits backed by Ayurvedic wisdom.",
      benefits: [
        "Immunity Boost",
        "Energy Tonic",
        "Digestive Health",
        "Ayurvedic Formula",
      ],
      img: "/assets/products/Noni_Gold_Juice-removebg-preview.png",
    },
    {
      name: "Aloevera Juice",
      desc: "Pure Aloe Vera juice for skin health, digestion, and detoxification.",
      badge: "Skin & Gut",
      fullDesc:
        "Pure Aloevera Juice is extracted from fresh Aloe Vera leaves and carefully processed to preserve its natural goodness. It soothes the digestive tract, promotes skin hydration, detoxifies the body, balances pH levels, and supports overall metabolic health.",
      benefits: ["Skin Hydration", "Gut Health", "Detox", "pH Balance"],
      img: "/assets/products/Alovera_rishikul-BOX_MOCKUP-removebg-preview.png",
    },
    {
      name: "Sea Buckthorn Juice",
      desc: "Super-berry juice loaded with Vitamin C and rare Omega-7 fatty acids.",
      badge: "Super Berry",
      fullDesc:
        "Sea Buckthorn Juice is derived from the vibrant orange berries of the Sea Buckthorn plant. It is one of nature's richest sources of Vitamin C, Omega-7 fatty acids, and over 190 bioactive compounds supporting skin health and immune function.",
      benefits: [
        "Vitamin C Powerhouse",
        "Omega-7",
        "Skin Health",
        "Heart Wellness",
      ],
      img: "/assets/products/SEA_MOCKUP_-_Copy-removebg-preview.png",
    },
    {
      name: "Panch Tulsi Drop",
      desc: "Five varieties of holy basil combined for respiratory and immune support.",
      badge: "Respiratory Care",
      fullDesc:
        "Panch Tulsi Drop brings together five sacred varieties of Tulsi in a concentrated liquid form. It provides powerful support for respiratory health, strengthens immunity, acts as a natural adaptogen to combat stress, and offers antibacterial and antiviral protection.",
      benefits: [
        "Respiratory Health",
        "Stress Relief",
        "Antibacterial",
        "5 Tulsi Varieties",
      ],
      img: "/assets/products/Pancha_Tulasi-removebg-preview.png",
    },
    {
      name: "Digestive Juice",
      desc: "Herbal blend to improve digestion, reduce bloating, and gut wellness.",
      badge: "Gut Wellness",
      fullDesc:
        "Digestive Juice is a carefully crafted herbal formulation that promotes healthy digestion, relieves bloating and acidity, and supports gut microbiome balance. It contains digestive herbs that stimulate enzyme production and improve nutrient absorption.",
      benefits: [
        "Improved Digestion",
        "Reduces Bloating",
        "Gut Microbiome",
        "Enzyme Support",
      ],
      img: "/assets/products/DIGESTIVE_JUICE_MOCKUP-removebg-preview.png",
    },
    {
      name: "Astamangal Drop",
      desc: "Ancient 8-herb formula for holistic health and wellness support.",
      badge: "Ayurvedic Blend",
      fullDesc:
        "Astamangal Drop is an ancient Ayurvedic formulation comprising eight sacred herbs revered for their holistic health benefits. This potent herbal blend supports immunity, mental clarity, physical stamina, and overall systemic balance.",
      benefits: [
        "8 Sacred Herbs",
        "Mental Clarity",
        "Physical Stamina",
        "Holistic Balance",
      ],
      img: "/assets/products/Ghee_Drop_Mockup_final-removebg-preview.png",
    },
    {
      name: "Pendant Juice",
      desc: "Herbal juice designed for hormonal balance and women's health.",
      badge: "Women's Health",
      fullDesc:
        "Pendant Juice is a specialized herbal formulation designed to support women's hormonal health and reproductive wellness. It contains herbs traditionally used to regulate menstrual cycles, reduce PMS symptoms, and promote overall hormonal equilibrium.",
      benefits: [
        "Hormonal Balance",
        "PMS Relief",
        "Reproductive Health",
        "Natural Herbs",
      ],
      img: "/assets/products/Peedaant_Syrup-removebg-preview.png",
    },
    {
      name: "Pumpkin Seed Capsule",
      desc: "Cold-pressed pumpkin seed extract rich in Zinc and essential nutrients.",
      badge: "Prostate & Bladder",
      fullDesc:
        "Pumpkin Seed Capsule harnesses the nutritional power of cold-pressed pumpkin seeds, rich in Zinc, Magnesium, and essential fatty acids. These capsules support prostate health, bladder function, improve sleep quality, and provide anti-inflammatory benefits.",
      benefits: [
        "Zinc Rich",
        "Prostate Health",
        "Bladder Support",
        "Better Sleep",
      ],
      img: "/assets/products/Pumpkin_seed_oil-removebg-preview.png",
    },
    {
      name: "32Mplus Juice",
      desc: "32-herb powerhouse juice for complete nutritional and health support.",
      badge: "32-Herb Formula",
      fullDesc:
        "32Mplus Juice is an extraordinary blend of 32 carefully selected herbs and botanicals that work synergistically to provide comprehensive health support. This premium tonic enhances vitality, supports all major body systems, and delivers complete nutritional supplementation.",
      benefits: [
        "32 Herbs Blend",
        "Complete Nutrition",
        "Full Body Tonic",
        "Enhanced Vitality",
      ],
      img: "/assets/products/32_Mpluse-removebg-preview.png",
    },
  ],
  personal: [
    // Add your personal care products here. Example placeholders:
    {
      name: "Face Scrub",
      desc: "Gentle herbal face wash that cleanses and refreshes your skin naturally.",
      badge: "Skin Care",
      fullDesc:
        "Our Herbal Face Wash is formulated with natural botanical extracts that gently remove impurities, excess oil, and dirt while maintaining the skin's natural moisture balance. Suitable for all skin types.",
      benefits: [
        "Deep Cleansing",
        "Natural Extracts",
        "All Skin Types",
        "Moisture Balance",
      ],
      img: "/assets/beauty/Face Scrub.png",
    },
    {
      name: "Neem Aloe Moisturizer",
      desc: "Lightweight daily moisturizer with neem and aloe vera for healthy skin.",
      badge: "Moisturizer",
      fullDesc:
        "Neem Aloe Moisturizer combines the antibacterial power of neem with the soothing properties of aloe vera to provide daily hydration, control blemishes, and leave skin feeling soft and refreshed.",
      benefits: [
        "Daily Hydration",
        "Antibacterial",
        "Non-Greasy",
        "Blemish Control",
      ],
      img: "/assets/beauty/Ubtan Face Pack.png",
    },
    {
      name: "Herbal Hair Oil",
      desc: "Strengthening herbal hair oil with Brahmi, Amla and Bhringraj.",
      badge: "Hair Care",
      fullDesc:
        "Our Herbal Hair Oil is enriched with traditional Ayurvedic herbs including Brahmi, Amla, and Bhringraj that nourish the scalp, strengthen hair roots, reduce hair fall, and promote thick, lustrous hair growth.",
      benefits: [
        "Reduces Hair Fall",
        "Scalp Nourishment",
        "Strengthens Roots",
        "Promotes Growth",
      ],
      img: "/assets/beauty/Multi Purpose Cream.png",
    },
    {
      name: "Activated Charcoal Soap",
      desc: "Deep cleansing charcoal soap to detox skin and unclog pores.",
      badge: "Body Care",
      fullDesc:
        "Activated Charcoal Soap uses the powerful adsorption properties of activated charcoal to draw out toxins, unclog pores, and deeply cleanse the skin. Enriched with essential oils for a refreshing and moisturizing bathing experience.",
      benefits: ["Deep Detox", "Unclogs Pores", "Essential Oils", "Refreshing"],
      img: "/assets/beauty/Face Tonner.png",
    },
  ],

  upcoming: [
    {
      name: "Mustard Powder",
      desc: "Pure mustard powder with bold flavour for everyday cooking and marinades.",
      badge: "Spice",
      fullDesc:
        "Our Mustard Powder is made from premium quality mustard seeds, finely ground to deliver a pungent, bold flavour. Perfect for marinades, sauces, pickles, and everyday cooking. Free from artificial colours and preservatives.",
      benefits: [
        "Pure & Natural",
        "Bold Flavour",
        "No Additives",
        "Versatile Use",
      ],
      img: "/assets/images/risi-pro/Black_Mustared_Powder_Mockup (1).png",
    },
    {
      name: "Garam Masala",
      desc: "Aromatic whole-spice blend for rich and flavourful Indian cooking.",
      badge: "Spice Blend",
      fullDesc:
        "Our Garam Masala is a carefully balanced blend of whole aromatic spices ground to perfection. It adds warmth, depth, and authentic flavour to curries, gravies, and rice dishes. Made with no artificial fillers.",
      benefits: [
        "Aromatic Blend",
        "Authentic Flavour",
        "No Fillers",
        "Premium Spices",
      ],
      img: "/assets/images/risi-pro/Black_Mustared_Powder_Mockup (2).png",
    },
    {
      name: "Black Pepper Powder",
      desc: "Freshly ground black pepper with sharp, pungent flavour and aroma.",
      badge: "Spice",
      fullDesc:
        "Our Black Pepper Powder is sourced from the finest peppercorns and ground fresh to preserve its natural oils and sharp, pungent flavour. It enhances the taste of any dish and is rich in piperine with antioxidant properties.",
      benefits: [
        "Rich in Piperine",
        "Antioxidant",
        "Freshly Ground",
        "Premium Quality",
      ],
      img: "/assets/images/risi-pro/Black_Paper_Mockup (1).png",
    },
    {
      name: "Turmeric Powder",
      desc: "Pure turmeric powder with high curcumin content for cooking and wellness.",
      badge: "Spice",
      fullDesc:
        "Our Turmeric Powder is sourced from high-quality turmeric rhizomes and processed to retain maximum curcumin content. It offers anti-inflammatory and antioxidant benefits while adding beautiful colour and earthy flavour to your dishes.",
      benefits: [
        "High Curcumin",
        "Anti-Inflammatory",
        "Antioxidant",
        "Natural Colour",
      ],
      img: "/assets/images/risi-pro/Black_Mustared_Powder_Mockup (2).png",
    },
    {
      name: "Chaat Masala",
      desc: "Tangy and spicy chaat masala to elevate snacks, fruits, and salads.",
      badge: "Spice Blend",
      fullDesc:
        "Our Chaat Masala is a vibrant blend of tangy amchur, black salt, cumin, and spices that instantly elevates the flavour of chaat, fruits, salads, and street-style snacks. Perfectly balanced sweet, sour, and spicy notes.",
      benefits: [
        "Tangy & Spicy",
        "Street-Style Flavour",
        "Versatile",
        "Natural Spices",
      ],
      img: "/assets/images/risi-pro/Chaat_Masala___Chunky__Mockup22 (1).png",
    },
    {
      name: "Chhach Masala",
      desc: "Special spice blend crafted for refreshing buttermilk and lassi drinks.",
      badge: "Spice Blend",
      fullDesc:
        "Chhach Masala is a unique blend of roasted cumin, black salt, dried mint, and select spices specifically crafted to enhance the flavour of buttermilk, lassi, and refreshing summer drinks.",
      benefits: [
        "Buttermilk Special",
        "Roasted Cumin",
        "Mint Infused",
        "Refreshing Taste",
      ],
      img: "/assets/images/risi-pro/Chaat_Masala___Chunky__Mockup22 (2).png",
    },
    {
      name: "Chhole Masala",
      desc: "Robust spice blend for authentic, restaurant-style chhole and curries.",
      badge: "Spice Blend",
      fullDesc:
        "Our Chhole Masala is a robust, aromatic blend of whole spices ground to bring out the authentic flavour of traditional chhole. Delivers the perfect balance of heat, tang, and warmth for restaurant-quality results at home.",
      benefits: [
        "Authentic Taste",
        "Aromatic Blend",
        "Restaurant Style",
        "Rich Flavour",
      ],
      img: "/assets/images/risi-pro/Chaat_Masala___Chunky__Mockup22 (3).png",
    },
    {
      name: "Chowmein Masala",
      desc: "Perfectly balanced masala for Indo-Chinese style chowmein noodles.",
      badge: "Spice Blend",
      fullDesc:
        "Chowmein Masala is specially crafted for Indo-Chinese cooking, delivering the perfect balance of savoury, spicy, and umami flavours. Just a sprinkle transforms simple noodles into a restaurant-style chowmein experience.",
      benefits: [
        "Indo-Chinese Blend",
        "Savoury & Spicy",
        "Easy to Use",
        "Restaurant Style",
      ],
      img: "/assets/images/risi-pro/Chaat_Masala___Chunky__Mockup22 (4).png",
    },
    {
      name: "Kashmiri Chilli",
      desc: "Vibrant Kashmiri chilli powder for rich colour and mild heat in dishes.",
      badge: "Spice",
      fullDesc:
        "Our Kashmiri Chilli Powder is made from authentic Kashmiri red chillies, known for their vibrant deep-red colour and mild, fruity heat. Ideal for tikkas, gravies, and marinades where colour is as important as flavour.",
      benefits: [
        "Vibrant Colour",
        "Mild Heat",
        "Authentic Kashmiri",
        "Flavour Enhancer",
      ],
      img: "/assets/images/risi-pro/Chaat_Masala___Chunky__Mockup22 (5).png",
    },
    {
      name: "Meat Masala",
      desc: "Bold and aromatic spice blend for rich, tender meat and chicken dishes.",
      badge: "Spice Blend",
      fullDesc:
        "Our Meat Masala is a powerfully aromatic blend of whole spices designed to tenderise and infuse rich flavour into mutton, chicken, and other meat preparations. Delivers restaurant-quality depth and heat to every dish.",
      benefits: [
        "Rich & Bold",
        "Tenderising Spices",
        "Aromatic Blend",
        "Meat Specialist",
      ],
      img: "/assets/images/risi-pro/Chaat_Masala___Chunky__Mockup22 (6).png",
    },
    {
      name: "Cumin (Jeera) Powder",
      desc: "Earthy and aromatic cumin powder for curries, dals and spice rubs.",
      badge: "Spice",
      fullDesc:
        "Our Cumin Powder is made from premium quality jeera seeds, roasted and ground to preserve their natural oils and earthy aroma. A kitchen staple that adds depth and warmth to curries, dals, rice, and spice rubs.",
      benefits: [
        "Earthy Aroma",
        "Premium Jeera",
        "Digestive Aid",
        "Versatile Spice",
      ],
      img: "/assets/images/risi-pro/Garam_Masala__Box_Mockup22 (5).png",
    },
    {
      name: "Dry Mango Powder",
      desc: "Tangy amchur powder from sun-dried raw mangoes for souring dishes.",
      badge: "Spice",
      fullDesc:
        "Our Dry Mango Powder (Amchur) is made from carefully sun-dried raw mangoes ground into a fine, tangy powder. Used as a natural souring agent in chutneys, marinades, curries, and snacks.",
      benefits: [
        "Natural Souring Agent",
        "Sun-Dried",
        "Fruity Tang",
        "Chutney Special",
      ],
      img: "/assets/images/risi-pro/Garam_Masala__Box_Mockup22 (7).png",
    },
    {
      name: "Momos Masala",
      desc: "Special spice blend for authentic flavourful momos and dim sum filling.",
      badge: "Spice Blend",
      fullDesc:
        "Momos Masala is a specially crafted blend of spices and herbs designed to give momos and dim sum fillings an authentic, irresistible flavour. Balances savoury, garlicky, and mildly spicy notes for the perfect momo experience.",
      benefits: [
        "Momo Specialist",
        "Authentic Flavour",
        "Herbal Blend",
        "Easy to Use",
      ],
      img: "/assets/images/risi-pro/Momos_Masala_Box_Mockup2 (1).png",
    },
    {
      name: "Red Chilli Powder",
      desc: "Fiery red chilli powder for heat and vibrant colour in all dishes.",
      badge: "Spice",
      fullDesc:
        "Our Red Chilli Powder is made from carefully selected dried red chillies, delivering fiery heat and a vibrant red colour to your dishes. An essential spice for curries, marinades, and everyday Indian cooking.",
      benefits: [
        "Fiery Heat",
        "Vibrant Colour",
        "Premium Chillies",
        "Essential Spice",
      ],
      img: "/assets/images/risi-pro/Momos_Masala_Box_Mockup2 (2).png",
    },
    {
      name: "Kitchenking Masala",
      desc: "All-in-one master spice blend for vegetables, dals and everyday cooking.",
      badge: "Spice Blend",
      fullDesc:
        "Kitchenking Masala is the ultimate all-purpose spice blend that enhances the flavour of vegetables, dals, paneer dishes, and everyday cooking. A single sprinkle delivers complex, balanced flavour that makes every meal special.",
      benefits: [
        "All-Purpose Blend",
        "Balanced Flavour",
        "Everyday Essential",
        "Premium Spices",
      ],
      img: "/assets/images/risi-pro/Momos_Masala_Box_Mockup2 (3).png",
    },
  ],
};
