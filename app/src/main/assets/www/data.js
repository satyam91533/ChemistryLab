const elements=[["H","Hydrogen",1,1.008,"Nonmetal","Fuel research, ammonia production and water chemistry"],["He","Helium",2,4.0026,"Noble gas","Cryogenic cooling, leak detection and balloons"],["Li","Lithium",3,6.94,"Alkali metal","Rechargeable batteries and specialist glass"],["Be","Beryllium",4,9.0122,"Alkaline earth","Specialist aerospace alloys; hazardous dust"],["B","Boron",5,10.81,"Metalloid","Borosilicate glass, detergents and materials"],["C","Carbon",6,12.011,"Nonmetal","Organic chemistry, fuels, graphite and materials"],["N","Nitrogen",7,14.007,"Nonmetal","Fertilizers and inert atmospheres"],["O","Oxygen",8,15.999,"Nonmetal","Respiration, medicine and combustion science"],["F","Fluorine",9,18.998,"Halogen","Fluoride compounds and specialist materials"],["Ne","Neon",10,20.180,"Noble gas","Lighting and indicator devices"],["Na","Sodium",11,22.990,"Alkali metal","Important biological ion and industrial compounds"],["Mg","Magnesium",12,24.305,"Alkaline earth","Light alloys and biological processes"],["Al","Aluminium",13,26.982,"Post-transition metal","Packaging, transport and construction"],["Si","Silicon",14,28.085,"Metalloid","Semiconductors, glass and ceramics"],["P","Phosphorus",15,30.974,"Nonmetal","Fertilizers, DNA and biological energy"],["S","Sulfur",16,32.06,"Nonmetal","Sulfuric acid industry and vulcanization"],["Cl","Chlorine",17,35.45,"Halogen","Water disinfection and PVC production"],["Ar","Argon",18,39.948,"Noble gas","Welding shield gas and lighting"],["K","Potassium",19,39.098,"Alkali metal","Essential electrolyte and fertilizers"],["Ca","Calcium",20,40.078,"Alkaline earth","Bones, cement and lime"],["Sc","Scandium",21,44.956,"Transition metal","Specialist aluminium alloys"],["Ti","Titanium",22,47.867,"Transition metal","Implants, aerospace and pigments"],["V","Vanadium",23,50.942,"Transition metal","Steel alloys and energy storage"],["Cr","Chromium",24,51.996,"Transition metal","Stainless steel and surface coatings"],["Mn","Manganese",25,54.938,"Transition metal","Steelmaking and batteries"],["Fe","Iron",26,55.845,"Transition metal","Steel and haemoglobin"],["Co","Cobalt",27,58.933,"Transition metal","Battery materials and superalloys"],["Ni","Nickel",28,58.693,"Transition metal","Stainless steel and rechargeable batteries"],["Cu","Copper",29,63.546,"Transition metal","Electrical wiring and plumbing"],["Zn","Zinc",30,65.38,"Transition metal","Galvanizing and biological enzymes"],["Ga","Gallium",31,69.723,"Post-transition metal","Semiconductors and LEDs"],["Ge","Germanium",32,72.630,"Metalloid","Fiber optics and semiconductors"],["As","Arsenic",33,74.922,"Metalloid","Specialist semiconductors; toxic compounds"],["Se","Selenium",34,78.971,"Nonmetal","Glassmaking and trace nutrition"],["Br","Bromine",35,79.904,"Halogen","Specialty chemicals and flame-retardant chemistry"],["Kr","Krypton",36,83.798,"Noble gas","Lighting and scientific lasers"],["Rb","Rubidium",37,85.468,"Alkali metal","Research and atomic clocks"],["Sr","Strontium",38,87.62,"Alkaline earth","Ceramics and specialty glass"],["Y","Yttrium",39,88.906,"Transition metal","Phosphors and advanced ceramics"],["Zr","Zirconium",40,91.224,"Transition metal","Nuclear engineering and ceramics"],["Nb","Niobium",41,92.906,"Transition metal","Superconductors and steel alloys"],["Mo","Molybdenum",42,95.95,"Transition metal","Steel alloys and industrial catalysts"],["Tc","Technetium",43,98,"Transition metal","Medical imaging isotope Tc-99m"],["Ru","Ruthenium",44,101.07,"Transition metal","Electronics and catalysts"],["Rh","Rhodium",45,102.91,"Transition metal","Vehicle catalytic converters"],["Pd","Palladium",46,106.42,"Transition metal","Catalysts and electronics"],["Ag","Silver",47,107.87,"Transition metal","Electronics, mirrors and antimicrobial materials"],["Cd","Cadmium",48,112.41,"Transition metal","Specialist batteries; toxic metal"],["In","Indium",49,114.82,"Post-transition metal","Touchscreens and display coatings"],["Sn","Tin",50,118.71,"Post-transition metal","Solder and protective coatings"],["Sb","Antimony",51,121.76,"Metalloid","Flame-retardant systems and alloys"],["Te","Tellurium",52,127.60,"Metalloid","Solar cells and thermoelectrics"],["I","Iodine",53,126.90,"Halogen","Thyroid hormone production and antiseptics"],["Xe","Xenon",54,131.29,"Noble gas","Special lighting and medical anaesthesia"],["Cs","Caesium",55,132.91,"Alkali metal","Atomic clocks and research"],["Ba","Barium",56,137.33,"Alkaline earth","Medical imaging compounds and drilling fluids"],["La","Lanthanum",57,138.91,"Lanthanide","Optical glass and catalysts"],["Ce","Cerium",58,140.12,"Lanthanide","Glass polishing and catalytic converters"],["Pr","Praseodymium",59,140.91,"Lanthanide","Magnets and specialty glass"],["Nd","Neodymium",60,144.24,"Lanthanide","High-strength permanent magnets"],["Pm","Promethium",61,145,"Lanthanide","Specialized research sources"],["Sm","Samarium",62,150.36,"Lanthanide","Magnets and neutron absorbers"],["Eu","Europium",63,151.96,"Lanthanide","Display phosphors"],["Gd","Gadolinium",64,157.25,"Lanthanide","MRI contrast compounds"],["Tb","Terbium",65,158.93,"Lanthanide","Green phosphors and magnet materials"],["Dy","Dysprosium",66,162.50,"Lanthanide","High-performance magnets"],["Ho","Holmium",67,164.93,"Lanthanide","Lasers and magnetic research"],["Er","Erbium",68,167.26,"Lanthanide","Fiber-optic amplifiers"],["Tm","Thulium",69,168.93,"Lanthanide","Specialist lasers"],["Yb","Ytterbium",70,173.05,"Lanthanide","Atomic clocks and lasers"],["Lu","Lutetium",71,174.97,"Lanthanide","Medical imaging research and catalysts"],["Hf","Hafnium",72,178.49,"Transition metal","Microelectronics and control rods"],["Ta","Tantalum",73,180.95,"Transition metal","Capacitors and medical implants"],["W","Tungsten",74,183.84,"Transition metal","Hard tools and high-temperature parts"],["Re","Rhenium",75,186.21,"Transition metal","Jet-engine superalloys and catalysts"],["Os","Osmium",76,190.23,"Transition metal","Specialist alloys; compounds can be highly toxic"],["Ir","Iridium",77,192.22,"Transition metal","Spark plugs and high-temperature equipment"],["Pt","Platinum",78,195.08,"Transition metal","Catalysts and medical devices"],["Au","Gold",79,196.97,"Transition metal","Electronics, dentistry and jewellery"],["Hg","Mercury",80,200.59,"Transition metal","Historical instruments; toxic, restricted use"],["Tl","Thallium",81,204.38,"Post-transition metal","Specialist electronics; highly toxic"],["Pb","Lead",82,207.2,"Post-transition metal","Radiation shielding in controlled settings; toxic"],["Bi","Bismuth",83,208.98,"Post-transition metal","Medicines and low-melting alloys"],["Po","Polonium",84,209,"Metalloid","Radioactive research; extreme hazard"],["At","Astatine",85,210,"Halogen","Radioisotope research"],["Rn","Radon",86,222,"Noble gas","No beneficial everyday use; radioactive health hazard"],["Fr","Francium",87,223,"Alkali metal","Scientific research only"],["Ra","Radium",88,226,"Alkaline earth","Historical research; radioactive hazard"],["Ac","Actinium",89,227,"Actinide","Nuclear research"],["Th","Thorium",90,232.04,"Actinide","Controlled scientific research"],["Pa","Protactinium",91,231.04,"Actinide","Scientific research"],["U","Uranium",92,238.03,"Actinide","Regulated scientific and energy research"],["Np","Neptunium",93,237,"Actinide","Nuclear research"],["Pu","Plutonium",94,244,"Actinide","Controlled scientific research"],["Am","Americium",95,243,"Actinide","Ionization smoke detectors in sealed sources"],["Cm","Curium",96,247,"Actinide","Scientific research"],["Bk","Berkelium",97,247,"Actinide","Scientific research"],["Cf","Californium",98,251,"Actinide","Controlled scientific research"],["Es","Einsteinium",99,252,"Actinide","Scientific research"],["Fm","Fermium",100,257,"Actinide","Scientific research"],["Md","Mendelevium",101,258,"Actinide","Scientific research"],["No","Nobelium",102,259,"Actinide","Scientific research"],["Lr","Lawrencium",103,266,"Actinide","Scientific research"],["Rf","Rutherfordium",104,267,"Transition metal","Scientific research"],["Db","Dubnium",105,268,"Transition metal","Scientific research"],["Sg","Seaborgium",106,269,"Transition metal","Scientific research"],["Bh","Bohrium",107,270,"Transition metal","Scientific research"],["Hs","Hassium",108,277,"Transition metal","Scientific research"],["Mt","Meitnerium",109,278,"Unknown","Scientific research"],["Ds","Darmstadtium",110,281,"Unknown","Scientific research"],["Rg","Roentgenium",111,282,"Unknown","Scientific research"],["Cn","Copernicium",112,285,"Unknown","Scientific research"],["Nh","Nihonium",113,286,"Unknown","Scientific research"],["Fl","Flerovium",114,289,"Unknown","Scientific research"],["Mc","Moscovium",115,290,"Unknown","Scientific research"],["Lv","Livermorium",116,293,"Unknown","Scientific research"],["Ts","Tennessine",117,294,"Unknown","Scientific research"],["Og","Oganesson",118,294,"Unknown","Scientific research"]];
const chemicals=[["Water","H₂O","Compound","Solvent, biological medium and laboratory reference","Generally low hazard in ordinary use."],["Sodium chloride","NaCl","Salt","Food, saline solutions and chemical analysis","Use clean lab-grade material for experiments."],["Hydrochloric acid","HCl","Acid","pH adjustment and analytical chemistry","Corrosive; professional handling only."],["Sulfuric acid","H₂SO₄","Acid","Battery chemistry and industrial manufacture","Highly corrosive; do not handle outside a supervised lab."],["Acetic acid","CH₃COOH","Organic acid","Vinegar chemistry and synthesis","Concentrated material is corrosive."],["Sodium hydroxide","NaOH","Base","Soap manufacture and neutralization theory","Strongly corrosive."],["Potassium hydroxide","KOH","Base","Electrolytes and soap manufacture","Strongly corrosive."],["Ammonia","NH₃","Inorganic","Fertilizers and cleaning chemistry","Irritating and toxic at elevated exposure."],["Sodium bicarbonate","NaHCO₃","Salt","Baking, buffering and acid-base study","Avoid inhaling dust."],["Calcium carbonate","CaCO₃","Salt","Limestone, chalk and antacid products","Dust may irritate."],["Calcium hydroxide","Ca(OH)₂","Base","Water treatment and mortar","Irritating / caustic."],["Ethanol","C₂H₅OH","Organic","Solvent, fuel and antiseptic formulations","Flammable; harmful if misused."],["Methanol","CH₃OH","Organic","Industrial solvent and feedstock","Toxic; professional handling only."],["Glucose","C₆H₁₂O₆","Organic","Biochemistry and energy metabolism","Use appropriate laboratory hygiene."],["Sucrose","C₁₂H₂₂O₁₁","Organic","Food chemistry and carbohydrate study","Ordinary food-grade handling."],["Hydrogen peroxide","H₂O₂","Oxidizer","Disinfection chemistry and oxidation studies","Concentrated solutions can cause severe injury."],["Sodium carbonate","Na₂CO₃","Salt","Glassmaking and water softening","Dust can irritate."],["Copper sulfate","CuSO₄","Salt","Analytical chemistry and electrochemistry demonstrations","Harmful if swallowed; avoid environmental release."],["Potassium permanganate","KMnO₄","Oxidizer","Redox chemistry and water treatment","Strong oxidizer; incompatible with many materials."],["Silver nitrate","AgNO₃","Salt","Analytical chemistry and silvering","Oxidizer; causes burns and stains."],["Citric acid","C₆H₈O₇","Organic acid","Food chemistry and buffers","May irritate eyes."],["Urea","CH₄N₂O","Organic","Fertilizers and biochemistry","Avoid ingestion of lab material."],["Sodium thiosulfate","Na₂S₂O₃","Salt","Photography and analytical chemistry","Use according to lab safety guidance."],["Calcium chloride","CaCl₂","Salt","Desiccants and de-icing","Dissolving releases heat; avoid eye contact."],["Iodine","I₂","Halogen","Starch testing and antiseptic formulations","Vapour can irritate; use supervised lab controls."]];

const moreCompounds = [
["Fructose","C6H12O6","Carbohydrate","Sugar naturally present in fruits"],
["Galactose","C6H12O6","Carbohydrate","Part of lactose; biochemistry"],
["Maltose","C12H22O11","Carbohydrate","Sugar studied in starch digestion"],
["Lactose","C12H22O11","Carbohydrate","Sugar found in milk"],
["Trehalose","C12H22O11","Carbohydrate","Food science and cell biology"],
["Ribose","C5H10O5","Carbohydrate","Component of RNA"],
["Deoxyribose","C5H10O4","Carbohydrate","Component of DNA"],
["Xylose","C5H10O5","Carbohydrate","Plant carbohydrate research"],
["Arabinose","C5H10O5","Carbohydrate","Plant polysaccharide studies"],
["Mannose","C6H12O6","Carbohydrate","Cell carbohydrate studies"],
["Sorbitol","C6H14O6","Polyol","Food and formulation chemistry"],
["Mannitol","C6H14O6","Polyol","Formulation science"],
["Xylitol","C5H12O5","Polyol","Sweetener chemistry"],
["Erythritol","C4H10O4","Polyol","Food chemistry"],
["Glycerol","C3H8O3","Polyol","Moisture-retaining formulations"],
["Glycine","C2H5NO2","Amino acid","Protein building block"],
["Alanine","C3H7NO2","Amino acid","Protein building block"],
["Valine","C5H11NO2","Amino acid","Protein building block"],
["Leucine","C6H13NO2","Amino acid","Protein building block"],
["Isoleucine","C6H13NO2","Amino acid","Protein building block"],
["Serine","C3H7NO3","Amino acid","Protein building block"],
["Threonine","C4H9NO3","Amino acid","Protein building block"],
["Cysteine","C3H7NO2S","Amino acid","Protein structure studies"],
["Methionine","C5H11NO2S","Amino acid","Protein building block"],
["Aspartic acid","C4H7NO4","Amino acid","Protein building block"],
["Glutamic acid","C5H9NO4","Amino acid","Protein building block"],
["Asparagine","C4H8N2O3","Amino acid","Protein building block"],
["Glutamine","C5H10N2O3","Amino acid","Protein building block"],
["Lysine","C6H14N2O2","Amino acid","Protein building block"],
["Arginine","C6H14N4O2","Amino acid","Protein building block"],
["Histidine","C6H9N3O2","Amino acid","Protein building block"],
["Phenylalanine","C9H11NO2","Amino acid","Protein building block"],
["Tyrosine","C9H11NO3","Amino acid","Protein building block"],
["Tryptophan","C11H12N2O2","Amino acid","Protein building block"],
["Proline","C5H9NO2","Amino acid","Protein structure studies"],
["Ascorbic acid","C6H8O6","Vitamin","Vitamin C; food chemistry"],
["Riboflavin","C17H20N4O6","Vitamin","Vitamin B2; nutrition science"],
["Niacin","C6H5NO2","Vitamin","Vitamin B3; nutrition science"],
["Biotin","C10H16N2O3S","Vitamin","Vitamin B7; nutrition science"],
["Folic acid","C19H19N7O6","Vitamin","Vitamin B9; nutrition science"],
["Cholecalciferol","C27H44O","Vitamin","Vitamin D3; nutrition science"],
["Alpha-tocopherol","C29H50O2","Vitamin","A form of vitamin E"],
["Retinol","C20H30O","Vitamin","Vitamin A; nutrition science"],
["Lactic acid","C3H6O3","Organic acid","Food and biochemistry"],
["Malic acid","C4H6O5","Organic acid","Fruit chemistry"],
["Tartaric acid","C4H6O6","Organic acid","Food and crystal chemistry"],
["Succinic acid","C4H6O4","Organic acid","Metabolism and polymer science"],
["Fumaric acid","C4H4O4","Organic acid","Food and biochemical studies"],
["Gluconic acid","C6H12O7","Organic acid","Food and formulation science"],
["Sodium citrate","Na3C6H5O7","Salt","Food buffering and analytical reference"],
["Potassium citrate","K3C6H5O7","Salt","Buffering formulations"],
["Sodium acetate","CH3COONa","Salt","Buffer chemistry"],
["Potassium chloride","KCl","Salt","Ionic salts and electrolyte studies"],
["Magnesium sulfate","MgSO4","Salt","Crystal and mineral chemistry"],
["Magnesium chloride","MgCl2","Salt","Mineral and electrolyte chemistry"],
["Calcium sulfate","CaSO4","Salt","Plaster and mineral science"],
["Calcium lactate","Ca(C3H5O3)2","Salt","Food chemistry"],
["Calcium acetate","Ca(C2H3O2)2","Salt","Salt formulation reference"],
["Sodium sulfate","Na2SO4","Salt","Materials and detergent chemistry"],
["Potassium sulfate","K2SO4","Salt","Mineral nutrient chemistry"],
["Sodium phosphate (monobasic)","NaH2PO4","Salt","Buffer chemistry"],
["Sodium phosphate (dibasic)","Na2HPO4","Salt","Buffer chemistry"],
["Potassium phosphate (monobasic)","KH2PO4","Salt","Buffer chemistry"],
["Potassium phosphate (dibasic)","K2HPO4","Salt","Buffer chemistry"],
["Silicon dioxide","SiO2","Oxide","Glass and minerals"],
["Aluminium oxide","Al2O3","Oxide","Ceramics and abrasives"],
["Titanium dioxide","TiO2","Oxide","White pigment and materials"],
["Zinc oxide","ZnO","Oxide","Pigments and material science"],
["Iron(III) oxide","Fe2O3","Oxide","Minerals and pigments"],
["Magnetite","Fe3O4","Oxide","Magnetic mineral science"],
["Tin(IV) oxide","SnO2","Oxide","Ceramics and electronic materials"],
["Zirconium dioxide","ZrO2","Oxide","Advanced ceramics"],
["Vanillin","C8H8O3","Organic","Vanilla aroma chemistry"],
["Ethyl vanillin","C9H10O3","Organic","Flavor chemistry"],
["Limonene","C10H16","Organic","Citrus aroma chemistry"],
["Menthol","C10H20O","Organic","Mint aroma chemistry"],
["Carvone","C10H14O","Organic","Aroma and stereochemistry"],
["Linalool","C10H18O","Organic","Fragrance chemistry"],
["Beta-carotene","C40H56","Pigment","Orange plant pigment"],
["Lycopene","C40H56","Pigment","Red plant pigment"],
["Lutein","C40H56O2","Pigment","Yellow plant pigment"],
["Curcumin","C21H20O6","Pigment","Turmeric pigment"],
["Caffeine","C8H10N4O2","Organic","Food chemistry reference"],
["Adenine","C5H5N5","Nucleobase","Structure of nucleic acids"],
["Guanine","C5H5N5O","Nucleobase","Structure of nucleic acids"],
["Cytosine","C4H5N3O","Nucleobase","Structure of nucleic acids"],
["Thymine","C5H6N2O2","Nucleobase","Structure of DNA"],
["Uracil","C4H4N2O2","Nucleobase","Structure of RNA"],
["Cholesterol","C27H46O","Lipid","Cell membrane chemistry"],
["Palmitic acid","C16H32O2","Lipid","Fatty acid structure"],
["Stearic acid","C18H36O2","Lipid","Fatty acid structure"],
["Oleic acid","C18H34O2","Lipid","Unsaturated fatty acid structure"],
["Linoleic acid","C18H32O2","Lipid","Unsaturated fatty acid structure"],
["Beeswax component: myricyl palmitate","C46H92O2","Lipid","Ester and wax structure"],
["Ethyl acetate","C4H8O2","Ester","Aroma and solvent chemistry"],
["Isoamyl acetate","C7H14O2","Ester","Banana aroma chemistry"],
["Methyl salicylate","C8H8O3","Ester","Aroma chemistry reference"],
["Diethyl succinate","C8H14O4","Ester","Ester structure studies"],
["Benzyl acetate","C9H10O2","Ester","Fragrance chemistry"]
];
chemicals.push(...moreCompounds.map(c=>[...c,"Reference only. Do not taste or handle laboratory materials; follow the supplier safety information."]));
const lessons=[
{en:"Dissolving and saturation",hi:"घुलना और संतृप्ति",concept:"Dissolved particles disperse in a solvent; excess solute may remain undissolved.",visual:"solution",stages:["Empty solvent","Particles disperse","Some particles remain when saturated"],why:"Dissolving changes particle distribution, not necessarily chemical identity."},
{en:"Acid–base indicators",hi:"अम्ल-क्षार सूचक",concept:"Indicator molecules can have different colors at different pH values.",visual:"indicator",stages:["Acidic (pH 3)","Neutral (pH 7)","Basic (pH 10)"],why:"A model indicator changes color as its molecular form changes. Real indicators have different color ranges."},
{en:"Chromatography",hi:"वर्णलेखन",concept:"Different components travel different distances through a stationary phase.",visual:"chromatography",stages:["Sample spot","Components move","Separated spots"],why:"Components differ in their attraction to the stationary and mobile phases."},
{en:"Physical states",hi:"पदार्थ की अवस्थाएँ",concept:"Particles behave differently in solids, liquids and gases.",visual:"states",stages:["Solid: ordered particles","Liquid: close, moving particles","Gas: widely spaced particles"],why:"Particle motion and attraction determine the state of matter."},
{en:"Crystal growth",hi:"क्रिस्टल वृद्धि",concept:"Particles can arrange into an ordered lattice.",visual:"crystal",stages:["Dispersed particles","Small ordered cluster","Larger lattice"],why:"An ordered solid forms as particles join the crystal structure."},
{en:"Conservation of atoms",hi:"परमाणुओं का संरक्षण",concept:"Chemical changes rearrange atoms, but do not create or destroy them.",visual:"atoms",stages:["Model molecules before change","Bonds rearrange","Same atoms after change"],why:"Count each colored atom before and after. The total remains constant."}
];
const baseQuestions=[
["What is the SI unit of amount of substance?","पदार्थ की मात्रा की SI इकाई क्या है?",["Mole","Kelvin","Pascal","Newton"],0,"The SI unit is the mole (mol)."],
["What is the pH of neutral water at 25°C?","25°C पर उदासीन जल का pH कितना है?",["0","7","10","14"],1,"At 25°C, neutral water has pH 7."],
["Which particle has a negative charge?","किस कण पर ऋण आवेश होता है?",["Proton","Neutron","Electron","Nucleus"],2,"Electrons have negative charge."],
["Which formula represents table salt?","साधारण नमक का सूत्र क्या है?",["NaCl","KCl","CaCO3","H2O"],0,"Sodium chloride is NaCl."],
["Which change is physical?","कौन सा परिवर्तन भौतिक है?",["Melting ice","Rusting iron","Burning paper","Cooking an egg"],0,"Melting changes state without changing chemical identity."],
["Which describes isotopes?","समस्थानिकों का सही वर्णन क्या है?",["Different proton numbers","Same protons, different neutrons","Different elements","Same mass always"],1,"Isotopes have the same atomic number but different neutron numbers."],
["What is a solute?","विलेय क्या है?",["The substance dissolved","The container","The temperature","The solid filter"],0,"A solute is the substance dissolved in a solvent."],
["Which is a noble gas?","कौन सी उत्कृष्ट गैस है?",["Nitrogen","Argon","Sodium","Carbon"],1,"Argon belongs to group 18."],
["Which is a mixture?","कौन सा मिश्रण है?",["Pure gold","Water molecule","Air","Pure helium"],2,"Air contains several gases."],
["What is conserved in a chemical change?","रासायनिक परिवर्तन में क्या संरक्षित रहता है?",["Color","Shape","Each type of atom","Volume always"],2,"Atoms are rearranged, not created or destroyed."],
["Which unit measures temperature?","तापमान की इकाई कौन सी है?",["Pascal","Newton","Kelvin","Mole"],2,"Kelvin is the SI temperature unit."],
["Which method separates insoluble particles from liquid?","अघुलनशील कणों को द्रव से कौन अलग करता है?",["Filtration","Melting","Freezing","Weighing"],0,"Filtration separates particles with a suitable filter."],
["Which term describes a uniform mixture?","समरूप मिश्रण का नाम क्या है?",["Solution","Element","Isotope","Crystal only"],0,"A solution is a homogeneous mixture."]
];
const bodySystems=[
["Brain","मस्तिष्क","Coordinates sensation, movement and thinking.","Avoid unsafe environments and unknown chemical contact."],
["Lungs","फेफड़े","Exchange oxygen and carbon dioxide.","Use appropriate ventilation in approved learning laboratories."],
["Heart","हृदय","Pumps blood around the body.","Learn general circulation and laboratory safety."],
["Liver","यकृत","Performs many metabolic and processing functions.","Never ingest laboratory chemicals."],
["Kidneys","गुर्दे","Help filter blood and maintain fluid balance.","Keep laboratory materials separate from food and drinking water."],
["Skin","त्वचा","Acts as a protective barrier.","Follow labels and appropriate protective-equipment guidance."],
["Eyes","आँखें","Detect light and support vision.","Wear suitable eye protection during supervised laboratory work."]
];

const reactionConcepts=[
["Rusting iron","Oxidation","A reddish-brown surface layer can appear on exposed iron over time.","Oxidation changes the chemical forms present on a surface."],
["Copper patina","Surface chemistry","A green patina can develop on exposed copper over time.","Weathering involves surface changes; actual compositions vary."],
["Acid–base neutralization","Acid–base","An indicator can show a change in acidity.","A general acid–base reaction involves proton transfer; the result depends on the substances and surroundings."],
["Formation of a precipitate","Precipitation","Under appropriate conditions, an insoluble solid appears in a solution.","A precipitate is a solid phase formed from dissolved species."],
["Reaction and energy","Energy","Some chemical changes exchange heat with their surroundings.","Bond changes and energy transfer are related, but temperature changes alone do not identify a reaction."],
["Color changes","Observation","A change in color can be visible when new chemical species form.","Color alone is not proof of chemical change; compare multiple observations."]
];

// Curated classroom reaction references. These are conceptual records, not mixing instructions.
const reactionRecords = [
 {name:"Acid–base neutralization",namesHi:"अम्ल-क्षार उदासीनीकरण",a:["hydrochloric acid","HCl"],b:["sodium hydroxide","NaOH"],equation:"HCl + NaOH → NaCl + H₂O",type:"Neutralization",observation:"Acidic and basic properties are neutralized; the solution composition changes.",observationHi:"अम्लीय और क्षारीय गुण उदासीन होते हैं तथा विलयन की संरचना बदलती है।",note:"A balanced textbook example. Real outcomes depend on concentration and conditions; this app gives no preparation steps.",noteHi:"संतुलित पाठ्यपुस्तक उदाहरण। वास्तविक परिणाम परिस्थिति पर निर्भर करते हैं; ऐप कोई मिश्रण विधि नहीं देता।"},
 {name:"Vinegar and baking soda (concept)",namesHi:"सिरका और बेकिंग सोडा (सिद्धांत)",a:["acetic acid","vinegar","CH3COOH"],b:["sodium bicarbonate","baking soda","NaHCO3"],equation:"CH₃COOH + NaHCO₃ → CH₃COONa + CO₂ + H₂O",type:"Gas evolution",observation:"Carbon dioxide gas is formed in this acid–carbonate reaction.",observationHi:"इस अम्ल-कार्बोनेट अभिक्रिया में कार्बन डाइऑक्साइड गैस बनती है।",note:"Equation-level learning only. Never seal a gas-producing reaction in a container.",noteHi:"केवल समीकरण का अध्ययन। गैस बनाने वाली अभिक्रिया को बंद पात्र में कभी न रखें।"},
 {name:"Calcium carbonate and acid",namesHi:"कैल्शियम कार्बोनेट और अम्ल",a:["calcium carbonate","limestone","chalk","CaCO3"],b:["hydrochloric acid","HCl"],equation:"CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O",type:"Gas evolution",observation:"A carbonate reacts with an acid to form a salt, water and carbon dioxide.",observationHi:"कार्बोनेट अम्ल से अभिक्रिया कर लवण, जल और कार्बन डाइऑक्साइड बनाता है।",note:"Conceptual equation only; no quantities or handling directions.",noteHi:"केवल सैद्धांतिक समीकरण; मात्रा या संभालने के निर्देश नहीं।"},
 {name:"Iron rusting",namesHi:"लोहे में जंग लगना",a:["iron","Fe"],b:["oxygen","O2","water","H2O"],equation:"Fe + O₂ + H₂O → hydrated iron(III) oxide (rust)",type:"Oxidation",observation:"A reddish-brown hydrated oxide layer can develop over time.",observationHi:"समय के साथ लाल-भूरी जलयोजित ऑक्साइड परत बन सकती है।",note:"Rust composition varies; this is a simplified representation.",noteHi:"जंग की संरचना बदल सकती है; यह सरल निरूपण है।"},
 {name:"Carbon dioxide and limewater",namesHi:"कार्बन डाइऑक्साइड और चूने का पानी",a:["carbon dioxide","CO2"],b:["calcium hydroxide","limewater","Ca(OH)2"],equation:"CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O",type:"Precipitation",observation:"Calcium carbonate can make limewater appear milky.",observationHi:"कैल्शियम कार्बोनेट बनने से चूने का पानी दूधिया दिख सकता है।",note:"Classic qualitative-analysis concept. Calcium hydroxide is caustic; supervised lab safety is essential.",noteHi:"गुणात्मक विश्लेषण का पारंपरिक सिद्धांत। कैल्शियम हाइड्रॉक्साइड क्षारकीय/दाहक है; सुरक्षा आवश्यक है।"},
 {name:"Cellular respiration (overall)",namesHi:"कोशिकीय श्वसन (समग्र)",a:["glucose","C6H12O6"],b:["oxygen","O2"],equation:"C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy",type:"Biochemical oxidation",observation:"Cells transfer energy from nutrients through many enzyme-controlled steps.",observationHi:"कोशिकाएँ अनेक एंजाइम-नियंत्रित चरणों से पोषक पदार्थों की ऊर्जा प्राप्त करती हैं।",note:"Overall biological equation; not a one-step laboratory reaction.",noteHi:"यह समग्र जैविक समीकरण है, एक-चरणीय प्रयोगशाला अभिक्रिया नहीं।"},
 {name:"Photosynthesis (overall)",namesHi:"प्रकाश संश्लेषण (समग्र)",a:["carbon dioxide","CO2"],b:["water","H2O"],equation:"6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂",type:"Photochemical synthesis",observation:"Plants use light energy to build carbohydrates from carbon dioxide and water.",observationHi:"पौधे प्रकाश ऊर्जा से कार्बन डाइऑक्साइड और जल से कार्बोहाइड्रेट बनाते हैं।",note:"Simplified overall equation; actual photosynthesis involves multiple pathways.",noteHi:"सरल समग्र समीकरण; वास्तविक प्रकाश संश्लेषण में कई चरण होते हैं।"},
 {name:"Silver chloride precipitation",namesHi:"सिल्वर क्लोराइड अवक्षेपण",a:["silver nitrate","AgNO3"],b:["sodium chloride","NaCl","chloride"],equation:"AgNO₃ + NaCl → AgCl↓ + NaNO₃",type:"Precipitation",observation:"Silver chloride is a white precipitate.",observationHi:"सिल्वर क्लोराइड का सफेद अवक्षेप बनता है।",note:"Reference only: silver salts require controlled laboratory handling and proper waste disposal.",noteHi:"केवल संदर्भ: सिल्वर लवण को नियंत्रित प्रयोगशाला में संभालना और उचित अपशिष्ट निपटान आवश्यक है।"}
];

// Additional molecular formula references: food chemistry, minerals and biochemistry.
// Dipeptides are structural classroom examples, not preparation, exposure, or medical advice.
const extraReferenceCompounds = [
["Cellobiose","C12H22O11","Carbohydrate","Cellulose structure"],
["Melibiose","C12H22O11","Carbohydrate","Plant carbohydrate chemistry"],
["Isomaltose","C12H22O11","Carbohydrate","Starch carbohydrate reference"],
["Raffinose","C18H32O16","Carbohydrate","Plant oligosaccharide chemistry"],
["Stachyose","C24H42O21","Carbohydrate","Plant oligosaccharide chemistry"],
["Maltotriose","C18H32O16","Carbohydrate","Starch-derived oligosaccharide"],
["N-acetylglucosamine","C8H15NO6","Carbohydrate","Structural carbohydrate research"],
["Glucosamine","C6H13NO5","Carbohydrate","Amino sugar chemistry"],
["Glucuronic acid","C6H10O7","Organic acid","Carbohydrate metabolism reference"],
["Galacturonic acid","C6H10O7","Organic acid","Pectin structure"],
["Myo-inositol","C6H12O6","Polyol","Cyclitol and cell chemistry"],
["Cellulose repeating unit","C6H10O5","Polymer unit","Paper and plant fiber structure"],
["Chitin repeating unit","C8H13NO5","Polymer unit","Structural polysaccharide chemistry"],
["Adenosine","C10H13N5O4","Nucleoside","Nucleic acid building-block chemistry"],
["Guanosine","C10H13N5O5","Nucleoside","Nucleic acid chemistry"],
["Cytidine","C9H13N3O5","Nucleoside","Nucleic acid chemistry"],
["Uridine","C9H12N2O6","Nucleoside","RNA component chemistry"],
["Thymidine","C10H14N2O5","Nucleoside","DNA component chemistry"],
["Pantothenic acid","C9H17NO5","Vitamin","Vitamin B5; nutrient chemistry"],
["Pyridoxine","C8H11NO3","Vitamin","Vitamin B6; nutrient chemistry"],
["Nicotinamide","C6H6N2O","Vitamin","Vitamin B3 form; biochemistry"],
["Phylloquinone","C31H46O2","Vitamin","Vitamin K1; nutrient chemistry"],
["Ergocalciferol","C28H44O","Vitamin","Vitamin D2; nutrient chemistry"],
["Caprylic acid","C8H16O2","Lipid","Fatty acid structure"],
["Capric acid","C10H20O2","Lipid","Fatty acid structure"],
["Lauric acid","C12H24O2","Lipid","Fatty acid structure"],
["Myristic acid","C14H28O2","Lipid","Fatty acid structure"],
["Arachidic acid","C20H40O2","Lipid","Fatty acid structure"],
["Behenic acid","C22H44O2","Lipid","Fatty acid structure"],
["Alpha-linolenic acid","C18H30O2","Lipid","Unsaturated fatty acid structure"],
["Squalene","C30H50","Lipid","Natural lipid chemistry"],
["Ergosterol","C28H44O","Lipid","Fungal sterol chemistry"],
["Beta-sitosterol","C29H50O","Lipid","Plant sterol chemistry"],
["Kaempferol","C15H10O6","Pigment","Plant flavonoid chemistry"],
["Quercetin","C15H10O7","Pigment","Plant flavonoid chemistry"],
["Apigenin","C15H10O5","Pigment","Plant flavonoid chemistry"],
["Naringenin","C15H12O5","Organic","Citrus flavonoid chemistry"],
["Zeaxanthin","C40H56O2","Pigment","Carotenoid chemistry"],
["Astaxanthin","C40H52O4","Pigment","Carotenoid chemistry"],
["Magnesium carbonate","MgCO3","Mineral","Mineral and material science"],
["Dolomite","CaMg(CO3)2","Mineral","Carbonate mineral structure"],
["Fluorite","CaF2","Mineral","Mineral and optical material science"],
["Rutile","TiO2","Mineral","Titanium dioxide crystal structure"],
["Corundum","Al2O3","Mineral","Hard mineral and gemstone structure"],
["Wollastonite","CaSiO3","Mineral","Ceramic and mineral materials"],
["Forsterite","Mg2SiO4","Mineral","Silicate mineral structure"],
["Enstatite","MgSiO3","Mineral","Silicate mineral structure"],
["Zircon","ZrSiO4","Mineral","Mineralogy and ceramics"],
["Spinel","MgAl2O4","Mineral","Crystal structure and ceramics"],
["Hydroxyapatite","Ca5(PO4)3OH","Mineral","Mineral component of bones and teeth"],
["Barium sulfate","BaSO4","Salt","Mineral and materials reference"],
["Calcium phosphate (tribasic)","Ca3(PO4)2","Salt","Phosphate mineral chemistry"],
["Sodium gluconate","C6H11NaO7","Salt","Formulation chemistry"],
["Potassium gluconate","C6H11KO7","Salt","Salt chemistry reference"],
["Calcium gluconate","Ca(C6H11O7)2","Salt","Calcium salt reference"]
];
chemicals.push(...extraReferenceCompounds.map(c=>[...c,"Educational reference only; consult an appropriate safety data sheet."]));
// 20 common amino acid residue choices; each ordered pair is one distinct
// dipeptide structural example (Gly–Ala and Ala–Gly are different sequences).
// Counts describe neutral, unmodified, linear dipeptide formulas.
const aminoFormulaRows=[
["Gly",2,5,1,2,0],["Ala",3,7,1,2,0],["Val",5,11,1,2,0],
["Leu",6,13,1,2,0],["Ile",6,13,1,2,0],["Ser",3,7,1,3,0],
["Thr",4,9,1,3,0],["Cys",3,7,1,2,1],["Met",5,11,1,2,1],
["Asp",4,7,1,4,0],["Glu",5,9,1,4,0],["Asn",4,8,2,3,0],
["Gln",5,10,2,3,0],["Lys",6,14,2,2,0],["Arg",6,14,4,2,0],
["His",6,9,3,2,0],["Phe",9,11,1,2,0],["Tyr",9,11,1,3,0],
["Trp",11,12,2,2,0],["Pro",5,9,1,2,0]
];
for(const a of aminoFormulaRows)for(const b of aminoFormulaRows){
 const counts=a.slice(1).map((n,i)=>n+b[i+1]-(i===1?2:i===3?1:0));
 const formula=counts.map((n,i)=>n===0?"":"CHNOS"[i]+(n===1?"":n)).join("");
 chemicals.push([a[0]+"–"+b[0],formula,"Dipeptide (formula model)",
 "Ordered amino acid pair; explore molecular formula, composition and sequence isomerism.",
 "Structural model only; no production or biological activity is implied."]);
}

// 1,000 deterministic tripeptide sequence formula models for offline molecular-composition learning.
// These are theoretical sequence models, not claims that each peptide is a naturally occurring or experimentally isolated substance.
let tripeptideModelCount=0;
for(const a of aminoFormulaRows)for(const b of aminoFormulaRows)for(const d of aminoFormulaRows){
 if(tripeptideModelCount>=1000)break;
 const counts=a.slice(1).map((n,i)=>n+b[i+1]+d[i+1]-(i===1?4:i===3?2:0));
 const formula=counts.map((n,i)=>n===0?"":"CHNOS"[i]+(n===1?"":n)).join("");
 chemicals.push([a[0]+"–"+b[0]+"–"+d[0],formula,"Tripeptide (formula model)",
 "Ordered three-amino-acid sequence; explore molecular formula, composition and sequence isomerism.",
 "Theoretical structural formula model only; not an experimentally verified compound record or a preparation instruction."]);
 tripeptideModelCount++;
}

const elementNamesHi=["हाइड्रोजन","हीलियम","लिथियम","बेरिलियम","बोरॉन","कार्बन","नाइट्रोजन","ऑक्सीजन","फ्लोरीन","नियॉन","सोडियम","मैग्नीशियम","एल्युमिनियम","सिलिकॉन","फॉस्फोरस","सल्फर","क्लोरीन","आर्गन","पोटैशियम","कैल्शियम","स्कैंडियम","टाइटेनियम","वैनेडियम","क्रोमियम","मैंगनीज","आयरन","कोबाल्ट","निकेल","कॉपर","जिंक","गैलियम","जर्मेनियम","आर्सेनिक","सेलेनियम","ब्रोमीन","क्रिप्टॉन","रुबिडियम","स्ट्रॉन्शियम","इट्रियम","जिरकोनियम","नियोबियम","मोलिब्डेनम","टेक्नीशियम","रूथेनियम","रोडियम","पैलेडियम","सिल्वर","कैडमियम","इंडियम","टिन","एंटीमनी","टेल्यूरियम","आयोडीन","जीनॉन","सीज़ियम","बेरियम","लैंथेनम","सीरियम","प्रासियोडिमियम","नियोडिमियम","प्रोमेथियम","समेरियम","यूरोपियम","गैडोलिनियम","टर्बियम","डिस्प्रोसियम","होल्मियम","अर्बियम","थुलियम","इटर्बियम","ल्यूटेशियम","हैफ्नियम","टैंटलम","टंग्स्टन","रीनियम","ऑस्मियम","इरिडियम","प्लैटिनम","गोल्ड","मरकरी","थैलियम","लेड","बिस्मथ","पोलोनियम","एस्टेटीन","रेडॉन","फ्रांसियम","रेडियम","एक्टिनियम","थोरियम","प्रोटैक्टिनियम","यूरेनियम","नेप्टूनियम","प्लूटोनियम","अमेरिसियम","क्यूरियम","बर्केलियम","कैलिफोर्नियम","आइंस्टीनियम","फर्मियम","मेंडेलीवियम","नोबेलियम","लॉरेन्सियम","रदरफोर्डियम","डब्नियम","सीबोर्गियम","बोहरियम","हैसियम","माइटनरियम","डार्मस्टैडटियम","रॉन्टजेनियम","कोपरनिसियम","निहोनियम","फ्लेरोवियम","मॉस्कोवियम","लिवरमोरियम","टेनेसीन","ओगानेसॉन"];
const elementUsesHi=["ईंधन अनुसंधान और जल रसायन","शीतलन, रिसाव जाँच और गुब्बारे","रिचार्जेबल बैटरियाँ और विशेष काँच","विशेष मिश्रधातु; धूल हानिकारक","बोरोसिलिकेट काँच और सामग्री","कार्बनिक रसायन, ग्रेफाइट और सामग्री","उर्वरक और निष्क्रिय वातावरण","श्वसन एवं चिकित्सा में","फ्लोराइड यौगिक और विशेष सामग्री","प्रकाश उपकरण","महत्वपूर्ण जैविक आयन तथा औद्योगिक यौगिक","हल्की मिश्रधातु और जैविक प्रक्रियाएँ","पैकेजिंग, परिवहन और निर्माण","अर्धचालक, काँच और सिरेमिक","उर्वरक, डीएनए और जैविक ऊर्जा","औद्योगिक रसायन और रबर सामग्री","जल शोधन और पीवीसी उद्योग","वेल्डिंग सुरक्षा गैस और प्रकाश","आवश्यक इलेक्ट्रोलाइट और उर्वरक","हड्डियाँ, सीमेंट और चूना","विशेष एल्युमिनियम मिश्रधातु","प्रत्यारोपण, विमान तथा वर्णक","इस्पात और ऊर्जा भंडारण","स्टेनलेस स्टील और कोटिंग","इस्पात और बैटरी","इस्पात और हीमोग्लोबिन","बैटरी पदार्थ और मिश्रधातु","स्टेनलेस स्टील और बैटरी","बिजली के तार और पाइप","गैल्वनीकरण और जैविक एंजाइम","अर्धचालक और एलईडी","फाइबर ऑप्टिक्स और अर्धचालक","विशेष अर्धचालक; विषैले यौगिक","काँच और सूक्ष्म पोषक तत्व","विशेष रासायनिक सामग्री","प्रकाश और वैज्ञानिक लेज़र","अनुसंधान और परमाणु घड़ियाँ","सिरेमिक और विशेष काँच","दीप्त पदार्थ और सिरेमिक","विशेष इंजीनियरिंग और सिरेमिक","अतिचालक और इस्पात मिश्रधातु","इस्पात और औद्योगिक उत्प्रेरक","चिकित्सकीय इमेजिंग अनुसंधान","इलेक्ट्रॉनिक्स और उत्प्रेरक","वाहनों के उत्प्रेरक","उत्प्रेरक और इलेक्ट्रॉनिक्स","इलेक्ट्रॉनिक्स, दर्पण और सामग्री","विशेष बैटरी; विषैली धातु","टचस्क्रीन और डिस्प्ले","सोल्डर और सुरक्षात्मक कोटिंग","विशेष सामग्री और मिश्रधातु","सौर सेल और तापविद्युत सामग्री","थायरॉइड हार्मोन और औषधीय यौगिक","विशेष प्रकाश और चिकित्सकीय उपयोग","परमाणु घड़ियाँ और अनुसंधान","चिकित्सकीय इमेजिंग यौगिक","ऑप्टिकल काँच और उत्प्रेरक","काँच की पॉलिश और उत्प्रेरक","चुंबक और विशेष काँच","शक्तिशाली स्थायी चुंबक","विशेष वैज्ञानिक अनुसंधान","चुंबकीय सामग्री","डिस्प्ले के दीप्त पदार्थ","एमआरआई कॉन्ट्रास्ट यौगिक","हरे दीप्त पदार्थ और चुंबक","उच्च प्रदर्शन चुंबक","लेज़र और चुंबकीय अनुसंधान","फाइबर ऑप्टिक प्रवर्धक","विशेष लेज़र","परमाणु घड़ी और लेज़र","चिकित्सकीय अनुसंधान और उत्प्रेरक","सूक्ष्म इलेक्ट्रॉनिक्स","कैपेसिटर और प्रत्यारोपण","कठोर औजार और उच्च-ताप सामग्री","विमान इंजन की मिश्रधातु","विशेष मिश्रधातु; कुछ यौगिक अत्यंत विषैले","स्पार्क प्लग और उच्च ताप उपकरण","उत्प्रेरक और चिकित्सा उपकरण","इलेक्ट्रॉनिक्स, आभूषण और दंत चिकित्सा","ऐतिहासिक मापन उपकरण; विषैला","विशेष इलेक्ट्रॉनिक्स; अत्यंत विषैला","नियंत्रित विकिरण सुरक्षा सामग्री; विषैला","औषधीय यौगिक और मिश्रधातु","केवल नियंत्रित अनुसंधान; अत्यंत हानिकारक","रेडियोआइसोटोप अनुसंधान","दैनिक उपयोग नहीं; रेडियोधर्मी खतरा","केवल वैज्ञानिक अनुसंधान","ऐतिहासिक अनुसंधान; रेडियोधर्मी खतरा","नियंत्रित वैज्ञानिक अनुसंधान","नियंत्रित वैज्ञानिक अनुसंधान","वैज्ञानिक अनुसंधान","विनियमित ऊर्जा और वैज्ञानिक अनुसंधान","नियंत्रित वैज्ञानिक अनुसंधान","नियंत्रित वैज्ञानिक अनुसंधान","सीलबंद स्रोतों वाले धुआँ डिटेक्टर","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है","वैज्ञानिक अनुसंधान; सामान्य दैनिक उपयोग स्थापित नहीं है"];

// Safe normal-physiology links, not predictions of chemical exposure.
const bodyChemistry=[
 {en:"Water",hi:"जल",organs:[0,1,2,3,4,5,6],enText:"Water forms the medium for many normal biochemical processes and helps maintain cell and tissue fluid balance.",hiText:"जल अनेक सामान्य जैवरासायनिक प्रक्रियाओं का माध्यम है और कोशिकाओं तथा ऊतकों के द्रव संतुलन में सहायता करता है।"},
 {en:"Oxygen",hi:"ऑक्सीजन",organs:[0,1,2],enText:"The lungs exchange gases; blood carries oxygen to tissues for normal cellular energy metabolism.",hiText:"फेफड़े गैसों का आदान-प्रदान करते हैं। रक्त सामान्य कोशिकीय ऊर्जा चयापचय के लिए ऑक्सीजन ऊतकों तक पहुँचाता है।"},
 {en:"Glucose",hi:"ग्लूकोज़",organs:[0,2,3],enText:"Glucose is a normal energy source for cells. The liver helps regulate glucose availability.",hiText:"ग्लूकोज़ कोशिकाओं के लिए सामान्य ऊर्जा स्रोत है। यकृत ग्लूकोज़ की उपलब्धता बनाए रखने में मदद करता है।"},
 {en:"Iron in haemoglobin",hi:"हीमोग्लोबिन में आयरन",organs:[1,2],enText:"The iron-containing haem group allows haemoglobin to carry oxygen in red blood cells.",hiText:"आयरन युक्त हीम समूह लाल रक्त कोशिकाओं के हीमोग्लोबिन को ऑक्सीजन ले जाने में सहायता करता है।"},
 {en:"Sodium and potassium ions",hi:"सोडियम और पोटैशियम आयन",organs:[0,2,4],enText:"These normal electrolytes participate in nerve and muscle signalling and fluid balance.",hiText:"ये सामान्य इलेक्ट्रोलाइट तंत्रिका तथा मांसपेशी संकेतों और द्रव संतुलन में भाग लेते हैं।"},
 {en:"Carbon dioxide and bicarbonate",hi:"कार्बन डाइऑक्साइड और बाइकार्बोनेट",organs:[1,4],enText:"The lungs and kidneys participate in acid–base balance through linked physiological processes.",hiText:"फेफड़े और गुर्दे संबंधित शारीरिक प्रक्रियाओं से अम्ल-क्षार संतुलन में भाग लेते हैं।"}
 ,
 {en:"Carbon monoxide (harmful exposure concept)",hi:"कार्बन मोनोऑक्साइड (हानिकारक संपर्क)",organs:[1,2,0],enText:"Carbon monoxide binds strongly to haemoglobin and reduces the blood's ability to carry oxygen. Serious exposure can be life-threatening. This is a hazard-awareness lesson, not a diagnosis tool.",hiText:"कार्बन मोनोऑक्साइड हीमोग्लोबिन से मजबूती से जुड़कर रक्त की ऑक्सीजन ले जाने की क्षमता घटाती है। गंभीर संपर्क जानलेवा हो सकता है। यह केवल खतरा-जागरूकता पाठ है, निदान नहीं।"},
 {en:"Lead (harmful exposure concept)",hi:"सीसा (हानिकारक संपर्क)",organs:[0,2,3,4],enText:"Lead can affect the nervous system, blood-forming processes and kidneys. Children are especially vulnerable. Prevent exposure and seek professional medical advice if exposure is suspected.",hiText:"सीसा तंत्रिका तंत्र, रक्त निर्माण और गुर्दों को प्रभावित कर सकता है। बच्चे विशेष रूप से संवेदनशील होते हैं। संपर्क की आशंका पर संपर्क रोकें और चिकित्सकीय सहायता लें।"},
 {en:"Ethanol (body effects concept)",hi:"एथेनॉल (शरीर पर प्रभाव)",organs:[0,2,3],enText:"Ethanol affects brain activity and coordination; the liver metabolizes it. Effects vary by person and context. This entry is educational and does not describe safe consumption.",hiText:"एथेनॉल मस्तिष्क की गतिविधि और समन्वय को प्रभावित करता है; यकृत इसका चयापचय करता है। प्रभाव व्यक्ति और परिस्थिति के अनुसार बदलते हैं। यह सेवन की सुरक्षित मात्रा नहीं बताता।"},
 {en:"Corrosive acids and alkalis (hazard concept)",hi:"संक्षारक अम्ल और क्षार (खतरे का सिद्धांत)",organs:[5,6,1],enText:"Strong corrosive substances can damage skin, eyes and respiratory tissues. Never test chemicals on the body. Follow the product safety label and seek emergency help after suspected exposure.",hiText:"प्रबल संक्षारक पदार्थ त्वचा, आँखों और श्वसन ऊतकों को नुकसान पहुँचा सकते हैं। शरीर पर रसायन कभी न जाँचें। लेबल का पालन करें और संपर्क की आशंका पर आपातकालीन सहायता लें।"}
];
const organHi=[
 ["संवेदना, गति और सोच का समन्वय करता है।","असुरक्षित वातावरण और अज्ञात रसायनों के संपर्क से बचें।"],
 ["ऑक्सीजन और कार्बन डाइऑक्साइड का आदान-प्रदान करते हैं।","अनुमोदित प्रयोगशाला में उचित वेंटिलेशन रखें।"],
 ["रक्त को शरीर में पंप करता है।","सामान्य रक्त संचार और प्रयोगशाला सुरक्षा जानें।"],
 ["कई चयापचय और प्रसंस्करण कार्य करता है।","प्रयोगशाला के रसायन कभी न निगलें।"],
 ["रक्त को छानने और द्रव संतुलन में सहायता करते हैं।","प्रयोगशाला सामग्री को भोजन से अलग रखें।"],
 ["सुरक्षात्मक अवरोध बनाती है।","लेबल और सुरक्षा उपकरण संबंधी निर्देशों का पालन करें।"],
 ["प्रकाश पहचानने और देखने में सहायता करती हैं।","पर्यवेक्षित प्रयोगशाला में उचित नेत्र सुरक्षा पहनें।"]
];
const lessonsHi=[
 ["घुले कण विलायक में फैलते हैं; अतिरिक्त विलेय अघुला रह सकता है।",["खाली विलायक","कण फैलते हैं","संतृप्त होने पर कुछ कण शेष"],"घुलने पर कणों का वितरण बदलता है, जरूरी नहीं कि रासायनिक पहचान बदले।"],
 ["सूचक अणुओं के रंग अलग-अलग pH पर भिन्न हो सकते हैं।",["अम्लीय (pH 3)","उदासीन (pH 7)","क्षारीय (pH 10)"],"सूचक का आणविक रूप बदलने से रंग बदलता है। वास्तविक सूचकों की रंग सीमा अलग होती है।"],
 ["विभिन्न घटक स्थिर प्रावस्था से अलग-अलग दूरी तय करते हैं।",["नमूना बिंदु","घटक चलते हैं","अलग-अलग बिंदु"],"घटकों का स्थिर और गतिशील प्रावस्था से आकर्षण भिन्न होता है।"],
 ["ठोस, द्रव और गैस में कणों का व्यवहार भिन्न होता है।",["ठोस: क्रमबद्ध कण","द्रव: पास-पास गतिशील कण","गैस: दूर-दूर कण"],"कणों की गति और आकर्षण पदार्थ की अवस्था तय करते हैं।"],
 ["कण एक क्रमबद्ध जालक बना सकते हैं।",["बिखरे कण","छोटा क्रमबद्ध समूह","बड़ा जालक"],"कण क्रिस्टल संरचना में जुड़ते हैं।"],
 ["रासायनिक परिवर्तन में परमाणुओं की व्यवस्था बदलती है, वे नष्ट या उत्पन्न नहीं होते।",["पूर्व अवस्था","बंध बदलते हैं","समान परमाणु"],"दोनों अवस्थाओं में हर रंग के परमाणु गिनें। संख्या समान है।"]
];
lessons.push(
 {en:"Filtration concept",hi:"निस्यंदन सिद्धांत",concept:"A barrier can separate suspended particles by size.",visual:"filter",stages:["Suspended particles","Particles held by barrier","Separated phases"],why:"Filtration separates phases without changing chemical identities."},
 {en:"Ionic attraction",hi:"आयनिक आकर्षण",concept:"Oppositely charged particles attract and like charges repel.",visual:"ions",stages:["Separated ions","Attraction","Ordered ionic pattern"],why:"Electrostatic forces help explain ionic solids."},
 {en:"Diffusion model",hi:"विसरण मॉडल",concept:"Random particle motion can spread particles through a region.",visual:"diffusion",stages:["Particles clustered","Particles spread","More uniform distribution"],why:"The model illustrates spreading without a chemical reaction."}
);
lessonsHi.push(
 ["एक अवरोध आकार के आधार पर निलंबित कणों को अलग कर सकता है।",["निलंबित कण","अवरोध पर कण","अलग प्रावस्थाएँ"],"निस्यंदन में रासायनिक पहचान बदले बिना प्रावस्थाएँ अलग होती हैं।"],
 ["विपरीत आवेश वाले कण आकर्षित और समान आवेश वाले प्रतिकर्षित होते हैं।",["अलग आयन","आकर्षण","क्रमबद्ध आयनिक प्रतिरूप"],"स्थिरवैद्युत बल आयनिक ठोस की व्याख्या में सहायक हैं।"],
 ["कणों की अनियमित गति उन्हें किसी क्षेत्र में फैला सकती है।",["समूहित कण","कण फैलते हैं","अधिक समान वितरण"],"यह बिना रासायनिक परिवर्तन के विसरण दर्शाता है।"]
);
