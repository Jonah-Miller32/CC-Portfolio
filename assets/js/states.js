/* Southeast States research — content drawn only from Jonah Miller's eight state memos (Fall 2026). */
window.STATES = {
  KY: {
    photo: {"src": "assets/img/ky.jpg", "cap": "Surface mine land in Pike County, eastern Kentucky.", "by": "iLoveMountains.org · CC BY 2.0", "url": "https://commons.wikimedia.org/wiki/File:Mountaintop_removal_mine_in_Pike_County,_Kentucky.jpg"},
    name: "Kentucky",
    pdf: "assets/memos/kentucky-memo.pdf",
    tagline: "Coal country, where the law slows retirements, so the clean projects go onto old mine land.",
    facts: [
      ["70%+", "of in-state electricity comes from coal"],
      ["−20%", "change in greenhouse gas emissions, 1990–2022"],
      ["106.9 Mt", "CO₂ emitted in 2024, 13th most in the U.S."]
    ],
    policy: "Kentucky has no renewable standard or greenhouse gas target, and state policy remains hostile to a renewable transition. After the 2023 outages, Senate Bill 4 required utilities to prove that fossil-fuel retirements won't compromise grid reliability. SB 349 (2024) then required 180-day notice and barred retiring a coal or fossil plant until a replacement is fully built and running. Mitigation is local and private: a $112 million Carbon Reduction Program for on-road transportation, the EPA-funded Central Kentucky Climate Action Plan (2025) across six counties, and House Bill 677, the state's first framework for Class VI carbon-storage wells.",
    themes: ["mine", "corporate", "methane", "storage"],
    cases: [
      {
        t: "Martin County 'mine-land' solar, with Toyota as the buyer",
        tags: ["111 MW solar", "Former coal mine", "Online Jan. 2025"],
        body: "Savion, a Shell subsidiary, built a 111 MW solar plant across about 850 acres of a coal mine that closed in the 1990s. Two virtual PPAs back it: 100 MW for Toyota and 11 MW for Shell. Over 40 years it is expected to generate enough for roughly 18,500 homes a year, and a payment in lieu of taxes ($1,500 per MW) sends about $166,500 a year to the county and school district.",
        caveat: "The virtual deals cut Toyota's and Shell's footprints through renewable energy certificates; neither buyer receives the actual electricity. Other mine-land projects, like the 800 MW Starfire proposal (210 MW approved so far), have stalled in siting."
      },
      {
        t: "Jim Beam's Booker Noe distillery and its stillage-to-gas plant",
        tags: ["Renewable natural gas", "Bourbon industry", "$400M expansion"],
        body: "As part of a $400 million expansion of the Booker Noe distillery, 3 Rivers Energy Partners built an anaerobic digester (Bluegrass Renewable Fuels) that breaks down up to 648,000 gallons of stillage a day into biogas. The gas is cleaned to pipeline quality and piped back to the distillery, and the leftover solids become fertilizer. The plan is to replace 65% of the distillery's gas and cut its emissions by about 50%.",
        caveat: "The plant is built and commissioned, but as of August 2025 there was little data on how much stillage is reused or how much CO₂e is avoided. A 2016 stillage digester in Louisville was withdrawn after community opposition."
      },
      {
        t: "Lewis Ridge pumped storage on a former coal mine",
        tags: ["266 MW × 8 hours", "Long-duration storage", "Proposed"],
        body: "Rye Development's proposed closed-loop 'water battery' would pump water uphill when power is cheap and release it through turbines when it's needed. At about $1.3 billion, it would be Kentucky's first pumped storage project and the first new one built in the U.S. in more than 30 years. DOE cost-share funding is reported at $81 million. Construction could start in 2027, with operation in 2031, about 2,300 construction jobs and roughly $1.65 million a year in local tax revenue.",
        caveat: "Nothing is built yet. The final FERC license application is under review, and LG&E and KU are evaluating the project, while the PSC approved two new 645 MW gas units for the same utilities in October 2025."
      }
    ]
  },

  AL: {
    photo: {"src": "assets/img/al.jpg", "cap": "The Tennessee River at Decatur, home of Ascend’s cogeneration plant.", "by": "AlabamaGuy2007 · Public domain", "url": "https://commons.wikimedia.org/wiki/File:Decatur_Alabama_-_Tennessee_River_view.jpg"},
    name: "Alabama",
    pdf: "assets/memos/alabama-memo.pdf",
    tagline: "One utility controls nearly everything, so corporate demand and efficiency do the pushing.",
    facts: [
      ["−27%", "change in greenhouse gas emissions, 1990–2022"],
      ["9%", "of in-state electricity from renewables (2024)"],
      ["Last", "among states in small-scale solar capacity"]
    ],
    policy: "Alabama has no clean-energy mandate and no net metering legislation. Alabama Power, the investor-owned monopoly the legislature assigned to about two-thirds of the state, charges steep fees on residential rooftop solar. Industry uses about two-fifths of the state's energy, and Alabama consumes 69% more energy than it produces. Its renewables are mostly hydro (65%) and biomass (25%), with solar at 10%. Even so, the state encourages energy savings and efficiency, and that has opened room for market-driven projects.",
    themes: ["corporate", "methane", "industry"],
    cases: [
      {
        t: "Corporate solar for data centers and factories: Meta and Toyota",
        tags: ["~460 MW for Meta", "30 MW for Toyota", "PSC-approved"],
        body: "Meta's Montgomery AI data center ($1.5 billion) is to be matched with two PSC-approved solar packages: Clearview Ranch (200 MW plus a two-hour battery, owned by Alabama Power) and Stockton I and II (260 MWac, built by Silicon Ranch), due in 2028–2029. Toyota's 30 MW array in Huntsville, under a $49 million PPA with city-owned Huntsville Utilities, covers about 70% of Toyota Alabama's energy: roughly 62,000 MWh a year and an estimated 22,000 metric tons of CO₂ avoided.",
        caveat: "Alabama Power also bought the 895 MW Lindsay Hill gas plant in 2025. Meta's claim rests on certificates (RECs), and no source says whether matching is annual or hourly. The data center is new demand, so this is clean supply for added load, not a cut in current emissions."
      },
      {
        t: "Landfill methane captured as renewable natural gas",
        tags: ["Methane", "750,000 MMBtu/yr", "Private plants"],
        body: "WM opened a $50 million RNG facility at the Salem Landfill in Opelika, expected to produce about 750,000 MMBtu a year and prevent more than 40,000 tons of greenhouse gas emissions annually. Viridi Energy's plant at the Magnolia Landfill in Baldwin County produces about 160,000 MMBtu a year and pipes it to Riviera Utilities, enough to heat 2,500+ homes. The EPA counts 43 landfills in the state, with 4 operating projects and 15 candidates.",
        caveat: "Many figures are company projections with no third-party confirmation, and some industry experts warn that the RNG market is nearing saturation."
      },
      {
        t: "Ascend Performance Materials' coal-to-gas cogeneration in Decatur",
        tags: ["Industrial efficiency", "−40% GHG (claimed)", "4–5 yr payback"],
        body: "In 2021 Ascend replaced the 1950s plant's coal-fired steam boilers with three natural-gas cogeneration units that capture waste heat for steam. That raises overall efficiency from about 36% to 65–80%. Ascend reports a 40% cut in greenhouse gas emissions and an 80% cut in permitted NOx and VOCs, with savings of up to $20 million a year. In management's words, “the quickest path to sustainability is one that also makes business sense.”",
        caveat: "The figures are company-reported, and I found no EPA report on the facility. Natural gas is still a fossil fuel, though far more efficient here than the old coal boilers."
      }
    ]
  },

  OK: {
    photo: {"src": "assets/img/oklahoma-wind.jpg", "cap": "Wind turbines over Oklahoma farmland.", "by": "USDA · CC BY 2.0", "url": "https://commons.wikimedia.org/wiki/File:Wind_turbines,_Oklahoma,_August_13,_2009.jpg"},
    name: "Oklahoma",
    pdf: "assets/memos/oklahoma-memo.pdf",
    tagline: "No climate policy at all, yet the second-largest wind producer in the country.",
    facts: [
      ["0 → 39%", "wind's share of in-state capacity, 2000 to 2024"],
      ["44%", "renewable share of generation in 2023 (U.S.: 21%)"],
      ["#2", "U.S. wind producer, behind Texas"]
    ],
    policy: "Oklahoma has no climate policy, so nearly every mitigation story is driven by economics, federal tax credits or corporate buyers. Wind now makes up 95% of the state's renewable generation, helped by a strong resource, federal incentives and a state tax credit that lasted until 2017. Current politics are pro-gas and wary of renewables. In 2025 the House passed several bills that make wind and solar harder to site and permit, and the 'Megabill' phases out incentives, which experts say could effectively stop new renewable development.",
    themes: ["corporate", "industry"],
    cases: [
      {
        t: "Oklahoma's wind buildout and the North Central Energy Facilities",
        tags: ["1,484 MW wind", "531 turbines", "Online 2021–22"],
        body: "Invenergy built three wind farms with GE turbines, and the utilities PSO and SWEPCO bought and operate them. Together they can power about 440,000 homes. The Oklahoma Sustainability Network estimated $138 million a year in public health benefits and 1.2 million pounds of NOx avoided each year. The project was built to save customers money, an estimated $3 billion over 30 years, with climate benefits second.",
        caveat: "The savings are company projections, and there are no public figures on actual impact yet. The Megabill's incentive phase-outs may stall future projects."
      },
      {
        t: "Leeward Renewable Energy's solar projects and Google's PPAs",
        tags: ["724 MW solar", "$1.5B", "Pollinator habitat & sheep"],
        body: "Google signed long-term PPAs with LRE for solar farms meant to serve its nearby data centers: Salt Branch, Huckleberry, Mayes and Twelvemile, with Twelvemile III (200 MW) under construction. The Mayes County portfolio alone is expected to avoid over 3.7 million metric tons of CO₂ over the PPA terms. The projects include 7,712 acres of pollinator-friendly habitat and sheep grazing, plus 2,000+ construction jobs and about $148.8 million in state and local tax revenue.",
        caveat: "The Mayes County projects were already under way when the PPAs were announced, so it is unclear how much exists because of Google. Annual matching does little to cut grid-wide emissions, though Google's goal is hourly."
      },
      {
        t: "CF Industries' Verdigris nitric acid abatement",
        tags: ["N₂O capture", "600,000+ t CO₂e/yr", "Carbon credits"],
        body: "In late 2025, CF Industries completed a project that captures nitrous oxide released during fertilizer production. It worked with 3Degrees and under guidance from the Low Carbon Fertilizer Alliance. CF expects to cut more than 600,000 metric tons of CO₂e a year, and since October 2025 the project has reduced emissions by up to 80%. That makes it a U.S. proof of concept for a technology that is rarely used here.",
        caveat: "All figures are forward-looking. If CF sells the credits, the same reductions generally can't count toward its own goals. On-farm fertilizer use is unaffected."
      }
    ]
  },

  LA: {
    photo: {"src": "assets/img/la.jpg", "cap": "Bald cypress at Lake Martin, Louisiana.", "by": "Pierre5018 · CC BY-SA 4.0", "url": "https://commons.wikimedia.org/wiki/File:Lake_Martin_LA_USA_cypress_1.JPG"},
    name: "Louisiana",
    pdf: "assets/memos/louisiana-memo.pdf",
    tagline: "A net-zero plan without the force of law, and an industrial coast that moves on its own.",
    facts: [
      ["~187 Mt", "CO₂ in 2024, 5th most in the U.S."],
      ["50th", "in its share of electricity from renewables"],
      ["~72%", "of electricity from natural gas (2023)"]
    ],
    policy: "More than half of Louisiana's emissions are industrial, and the state ranks fourth in total energy use and second per capita. The 2022 Climate Action Plan sets net zero by 2050 and 100% clean electricity by 2035, but it has no force of law and faces pushback from the current administration. Louisiana gained Class VI well primacy in late 2023, and the Hackberry project won the first state-issued permit. A recent executive order, though, halted review of applications filed after October 2025. The state has no binding renewable portfolio standard despite more than 1,000 GW of wind and solar potential.",
    themes: ["ccs", "corporate", "industry"],
    cases: [
      {
        t: "CF Industries' carbon capture and low-carbon ammonia",
        tags: ["Up to 2.5 Mt/yr", "$4B Blue Point One", "Carbon storage"],
        body: "CF's $200 million Donaldsonville project captures CO₂ from ammonia production, and ExxonMobil transports and stores up to 2 million metric tons a year. The company expects reductions of up to 2.5 million metric tons a year, about like taking 600,000 cars off the road. Blue Point One, a planned $4 billion plant in Modeste, would be the world's largest low-carbon ammonia plant, sending about 2.3 million tons of CO₂ a year to 1PointFive's Pelican hub starting in 2029.",
        caveat: "Critics question carbon capture's track record and say it mainly lets big emitters keep growing. Residents of Ascension Parish cite respiratory illness and groundwater contamination."
      },
      {
        t: "Strategic Biofuels' Louisiana Green Fuels, Caldwell Parish",
        tags: ["Wood-fired power + CCS", "1 Mt+ CO₂/yr", "3 Class VI wells"],
        body: "This planned plant at the Port of Columbia would burn about 1.3 million tons of forestry waste a year to make power. It would capture more than 1 million tons of CO₂ and store it about a mile beneath the site, with no long-distance pipeline. The state's final order approving three Class VI wells took effect in June. Caldwell Parish passed three unanimous resolutions of support, and the project is an early test of the state's permitting system.",
        caveat: "The plant's size is not settled, and the numbers are company-reported for a facility not expected to run fully until the end of 2029."
      },
      {
        t: "Treaty Oak's solar for Meta",
        tags: ["385 MW solar", "Online 2027", "Next to a gas buildout"],
        body: "Treaty Oak is building Beekman (185 MW, Morehouse Parish) and Hollis Creek (200 MW, Sabine Parish), with financing closed and construction started. Meta signed environmental attribute purchase agreements: it buys the certificates while the power goes to the local grid. Meta and Entergy say at least ~1,500 MW of new renewables will cover the company's 2 GW 'Hyperion' data center campus.",
        caveat: "Hyperion is expected to run mainly on natural gas. The LPSC has approved three new gas plants with seven more proposed, and Meta has dropped out of RE100. The deal adds renewables but far more fossil generation."
      },
      {
        t: "Project Cypress, the Louisiana direct air capture hub",
        tags: ["Direct air capture", "1 Mt/yr goal", "Up to $600M federal"],
        body: "Climeworks (solid sorbent) and Heirloom (limestone-based) plan DAC plants that pull CO₂ straight from the air for underground storage. Battelle leads the hub, which got the green light in April 2026 for up to $600 million in DOE funding. At full scale it is designed to remove 1 million metric tons a year, with about 1,800 construction jobs and 220 permanent jobs across the two sites.",
        caveat: "This case is largely government-driven, since private development depends on federal funding and approval. All numbers are projections, and operation isn't expected until 2029."
      }
    ]
  },

  AR: {
    photo: {"src": "assets/img/ar.jpg", "cap": "A rice field in Clay County, Arkansas.", "by": "Brandonrush · CC0", "url": "https://commons.wikimedia.org/wiki/File:Rice_field_in_Clay_County,_Arkansas.jpg"},
    name: "Arkansas",
    pdf: "assets/memos/arkansas-memo.pdf",
    tagline: "A de facto wind ban and cuts to net metering, and still more than two gigawatts of solar.",
    facts: [
      ["+110%", "change in net emissions, 1990–2022"],
      ["2,251 MW", "Entergy solar in service or in development in AR"],
      ["49.3%", "of all U.S. rice was grown in Arkansas (2024)"]
    ],
    policy: "Arkansas has no clean-energy mandate, and the politics around wind and distributed solar are increasingly hostile. Act 278 cut net metering rates and ended a financing model that had funded dozens of solar projects. The Arkansas Wind Energy Development Act (April 2025) imposed siting restrictions widely seen as a de facto ban, and the PSC chose case-by-case review over a standard exemption. Electricity is the largest emitting sector, with coal and gas supplying more than half of generation. Net emissions rose 110% since 1990, partly because the land absorbs 38% less carbon.",
    themes: ["corporate", "land", "industry", "methane"],
    cases: [
      {
        t: "Entergy Arkansas's solar buildout",
        tags: ["2,251 MW across 10 projects", "No state mandate", "2018 → 2029"],
        body: "Entergy Arkansas went from almost no utility solar to more than a gigawatt in under a decade, from Stuttgart Solar (81 MW, 2018) to the planned Arkansas Cypress (600 MW plus 350 MW of storage, 2029). Large customers such as Google, Big River Steel and Meta drive the demand, and developers like NextEra, Lightsource bp and Invenergy build the projects. The 250 MW Driver Solar farm alone created 350–400 jobs and pays about $1.2 million a year in property tax.",
        caveat: "Savings and emission reductions are Entergy's own projections, with few public figures to cross-check. Solar was 3.6% of Entergy's 2025 customer mix."
      },
      {
        t: "AgriCapture's rice methane credits",
        tags: ["Methane", "177,607 t CO₂e", "51.1B gal water saved"],
        body: "AgriCapture, a Nashville-based company with an office in Little Rock, pays rice farmers to dry their fields at times (alternate wetting and drying) or to grow on furrows, which cuts methane. The reductions are issued as credits through the Climate Action Reserve and rated 'A' by BeZero. In total the company reports 177,607 tons from 3,128 fields in five states, with credits bought by RBC, Terraset and others.",
        caveat: "Nearly every number comes from AgriCapture. The methane cuts are estimates, and the sources don't describe how they are measured."
      },
      {
        t: "Riceland Foods' Carbon Ready program",
        tags: ["Farmer co-op", "~$8.5M paid to farmers", "Supply-chain funded"],
        body: "Riceland, a co-op of about 5,500 farmer members, works with Arva Intelligence to track irrigation, tillage and fertilizer practices and pays members to improve them. Six consumer-goods buyers fund it, including Nestlé Purina ($1.5M+ over four years) and Hill's Pet Nutrition, and count the cuts toward their Scope 3 goals. Riceland reports 282,000 tons of carbon reductions and 250 billion gallons of water saved since the program started.",
        caveat: "All figures come from Riceland or its partners, and corporate claims to supply-chain reductions are heavily debated."
      },
      {
        t: "Big River Steel's low-emissions mill in Osceola",
        tags: ["Electric arc furnace", "~70% lower emissions", "verdeX steel for GM"],
        body: "Big River Steel melts mostly recycled scrap (up to 90%) in electric arc furnaces instead of coal-fired blast furnaces, with about 6 million tons of capacity. Its environmental product declaration lists 1.17 t CO₂e per ton of hot-rolled coil, against about 2.2 for blast furnaces. Emissions from purchased electricity per ton fell 34.7% from 2021. Power from the neighboring Driver Solar farm supports its verdeX steel, which is sold to General Motors.",
        caveat: "This is still a large-emitting facility in a heavy industry, and I could not find specific emissions data."
      }
    ]
  },

  MS: {
    photo: {"src": "assets/img/ms.jpg", "cap": "Longleaf pine savanna on the Mississippi Gulf Coast.", "by": "Bill Lea · Public domain", "url": "https://commons.wikimedia.org/wiki/File:Longleaf_pine_savannah_msscnwr.jpg"},
    name: "Mississippi",
    pdf: "assets/memos/mississippi-memo.pdf",
    tagline: "More hands-off than hostile, with a forest sink doing a lot of quiet work.",
    facts: [
      ["+31%", "change in gross emissions, 1990–2020"],
      ["~¾", "of electricity generated from natural gas"],
      ["89%", "of the state's 19.2M forest acres are privately owned"]
    ],
    policy: "Mississippi has no renewable portfolio standard and no emissions target. Its 2024 climate plan lists priorities like more solar but sets no numbers. The PSC softened net metering in 2022 (effective January 2023), then suspended solar incentive programs in 2024 and lifted the suspension about a year later. Gross emissions rose from 58.7 to 76.8 Mt CO₂e, while the forest sink shrank slightly, moving net emissions from about 21 Mt below zero to roughly zero. Electric power and transportation are the largest sources.",
    themes: ["corporate", "land", "industry", "ccs"],
    cases: [
      {
        t: "Steel Dynamics' Columbus steel and biocarbon complex",
        tags: ["EAF steel", "0.85 t CO₂e/t", "$2.5B project"],
        body: "SDI's Columbus mill (~3.4 Mt/yr) melts recycled scrap in electric arc furnaces. Two new projects share the campus: a 228,000 t/yr biocarbon plant (a joint venture with Aymium) that replaces anthracite coal with a wood-based product, and a 650,000 t recycled-aluminum mill. The mill's GSCC certificate shows 0.85 t CO₂e per ton of steel, against about 2.66 for blast-furnace steel. The state approved about $246.7 million in incentives.",
        caveat: "SDI reports almost all the figures, and critics call its GSCC standard industry-backed. Its numbers sit near the world average for scrap mills. Only 11% of its mill electricity was renewable, and the aluminum mill lost $26 million in Q3 2026."
      },
      {
        t: "GreenTrees' Mississippi Alluvial Valley reforestation",
        tags: ["Reforestation", "135,000+ acres", "7.79 Mt CO₂e removed"],
        body: "GreenTrees pays landowners to replant cleared, flood-prone farmland in the Delta-centered Lower Mississippi Alluvial Valley under binding commitments of at least 40 years. It has planted more than 50 million trees on 715 tracts. The American Carbon Registry lists 7,792,791 t CO₂e of verified removals from 2008 to 2022, bought by firms including Norfolk Southern, Mars, Microsoft and Duke Energy.",
        caveat: "ACR's case study is promotional and was co-written with GreenTrees, the landowner counts conflict, and I found no Mississippi-only share of the numbers."
      },
      {
        t: "Amazon-linked and Entergy Mississippi clean power",
        tags: ["284.5 MW", "First utility-scale wind farm", "Data-center demand"],
        body: "Amazon is the buyer for Ragsdale Solar (100 MW, EDP Renewables, a 15-year deal) and Delta Wind (184.5 MW, AES), the state's first utility-scale wind farm. Entergy Mississippi separately owns the 100 MW Sunflower Solar. Solar has grown from under 1% of Entergy Mississippi's generation in 2021 to 4.30% of state electricity.",
        caveat: "Entergy pre-certified about 2,262 MW of gas against about 270 MW of solar for the same data-center growth. A 2024 law (SB 2001) made the Entergy–Amazon contract confidential, which makes cost claims hard to check."
      },
      {
        t: "Green Diamond's Meridian forest carbon project",
        tags: ["Improved forest management", "~22,000 acres", "~100,000 credits/yr"],
        body: "Since 2023, Green Diamond, a family-owned forest company, has delayed harvests on about 22,000–23,000 acres in Attala, Choctaw, Oktibbeha and Winston counties. Older trees hold more carbon, and the project is registered with ACR. It shows one way to pay the private owners who decide how most of the state's forest is managed.",
        caveat: "Every figure is a projection, with no issued credits found. Forest-management credits have been criticized for over-counting carbon."
      },
      {
        t: "The Cranfield carbon dioxide storage test",
        tags: ["CO₂ storage research", "5.37 Mt monitored", "2008–2015"],
        body: "At Denbury's Cranfield oil field near Natchez, researchers tracked injected CO₂ for years to see whether it would stay put. DOE paid $65 million of the $94 million cost, SSEB managed the program, and UT Austin led the science. They found no leakage and no triggered earthquakes, and the monitoring methods were later used at Port Arthur and Petra Nova.",
        caveat: "Not privately led, but highly influential. The CO₂ was natural rather than captured, and storing it during oil recovery does not by itself cut emissions."
      }
    ]
  },

  TX: {
    photo: {"src": "assets/img/tx.jpg", "cap": "East Blackland Solar Project, Travis County, Texas.", "by": "Larry D. Moore · CC BY 4.0", "url": "https://commons.wikimedia.org/wiki/File:East_Blackland_Solar_Project_Travis_County_Texas_2025.jpg"},
    name: "Texas",
    pdf: "assets/memos/texas-memo.pdf",
    tagline: "Private action enabled by market design rather than driven by climate policy.",
    facts: [
      ["13.9 GW", "of batteries on ERCOT entering 2026 (7.8 GW a year earlier)"],
      ["438 GW", "of large-load requests, ~89% from data centers"],
      ["~4.5 GW", "of corporate solar and wind deals for data centers"]
    ],
    policy: "Texas has no statewide climate mandates such as carbon pricing or emissions caps. Four policy pieces recur across its cases. ERCOT's energy-only market lets prices spike when supply is tight, and that signal draws investment. Siting is light, mostly on leased private land and left to local governments, and the Railroad Commission became the primary regulator of CO₂ wells in December 2025. Federal credits carry deadlines: wind and solar had to begin construction by July 4, 2026, while 45Q runs to 2033. Finally, demand is surging, with 438,000 MW of large-load requests and state loans flowing to new gas plants.",
    themes: ["corporate", "ccs", "storage"],
    cases: [
      {
        t: "The ERCOT solar and battery boom",
        tags: ["Batteries", "Solar", "Market-driven"],
        body: "Private developers built record solar and storage because the market paid for it: batteries charge on cheap midday solar and discharge into the evening peak. About 6 GW of batteries came online in 2025, ERCOT's biggest year, and capacity reached about 15 GW by Q1 2026. Solar and storage supplied virtually all new capacity in 2025. In July 2026, ERCOT set a demand record of about 91.1 GW without emergency conditions.",
        caveat: "New battery applications to the queue fell by about half, and with the July 4, 2026 tax-credit deadline passed, new projects will cost more."
      },
      {
        t: "Corporate clean-power deals for data centers",
        tags: ["Long-term PPAs", "Google · Meta · Oracle", "New capacity"],
        body: "Tech companies sign 10–15 year PPAs that let developers finance new projects. Examples include Google with TotalEnergies (1 GW) and Linea (500 MW), Meta with Enbridge, RWE, Origis and Zelestra, and Oracle with more than 1.7 GW of wind for its Abilene data center. Together that is about 4.5 GW of announced Texas solar and wind, and because it is new capacity, the clean energy is additional.",
        caveat: "Annual matching doesn't guarantee clean power every hour. Google's 100% annual match in 2019 was 61% hourly. These deals are also small next to 438,000 MW of large-load requests."
      },
      {
        t: "Base Power: home batteries as grid infrastructure",
        tags: ["Virtual power plant", "500+ MWh fleet", "$13B valuation"],
        body: "Base Power, an Austin company founded in 2023, installs 25–50 kWh batteries in homes, keeps ownership and links them into a fleet that bids into ERCOT markets. It charges on cheap power and discharges into price spikes, which can displace gas peakers in the evening hours when solar fades. Base has raised more than $2.5 billion and builds its batteries in Austin.",
        caveat: "Base optimizes for price, not emissions, and has published no emissions data. The climate benefit is plausible but unmeasured, and the imported cells carry life-cycle emissions."
      },
      {
        t: "Occidental's Stratos direct air capture plant",
        tags: ["Direct air capture", "Up to 500,000 t/yr", "First DAC Class VI permits"],
        body: "In Ector County, Stratos is designed to be the world's largest DAC plant, about 14 times the largest one operating today, storing CO₂ in deep saline formations. BlackRock invested $550 million, and buyers like Microsoft (500,000 t over six years), Amazon and Airbus are paying for removals no regulation requires. It received the first Class VI well permits in Texas, and Phase 1 now targets the end of 2026.",
        caveat: "Its projected $400–500 per ton cost is far above the ~$100 often seen as viable, and the project depends on the 45Q credit. Critics also note its energy source isn't publicly tied to renewables."
      },
      {
        t: "ExxonMobil's Rose carbon storage project",
        tags: ["Industrial CO₂ storage", "53 Mt over 13 yrs", "Approved 2–1"],
        body: "In Jefferson County, Rose would store CO₂ captured at industrial plants in rock formations 3,400–7,500 feet down. On September 15, 2026, the Railroad Commission approved three Class VI wells by a 2–1 vote. It was the first new carbon capture approval under state permitting and a template for a Gulf Coast storage hub, with about 900 miles of CO₂ pipelines planned.",
        caveat: "Approval is not operation. The sources don't say which emitters will supply CO₂, and the dissenting commissioner questioned long-term safety and the subsidies involved."
      }
    ]
  },

  TN: {
    photo: {"src": "assets/img/tn.jpg", "cap": "Tennessee Valley countryside near a TVA dam site, 1940s.", "by": "Alfred T. Palmer · Public domain", "url": "https://commons.wikimedia.org/wiki/File:The_countryside_near_the_Tennessee_Valley_Authority_dam_site_1a35257v.jpg"},
    name: "Tennessee",
    pdf: "assets/memos/tennessee-memo.pdf",
    tagline: "One federal utility makes the big calls, so private projects work with TVA or around it.",
    facts: [
      ["~40%", "of the state's generation comes from nuclear"],
      ["1.9%", "of Tennessee's electricity comes from solar"],
      ["44.2 Mt", "from transportation, the largest source (2019)"]
    ],
    policy: "The federally owned Tennessee Valley Authority generates and transmits nearly all of the state's power, so decisions like retiring coal or adding solar, nuclear or gas run through TVA's board rather than the legislature. In February 2026 the board kept the Kingston and Cumberland coal plants open past their planned retirements while adding 1.4 GW of gas at each site. Its draft long-term plan suspends wind and expects only 5 GW of solar, and the 2050 net-zero goal 'probably has to be reevaluated.' The state itself has no climate mandates. Its main clean-energy effort is a $70 million Nuclear Energy Fund, and corporate solar goes through TVA's Green Invest program.",
    themes: ["corporate", "methane", "land", "nuclear"],
    cases: [
      {
        t: "Silicon Ranch solar for Meta through TVA Green Invest",
        tags: ["160 MW in TN", "Sheep grazing", "Green Invest"],
        body: "Private companies can't simply build solar and sell the power in Tennessee. Instead, TVA arranges long-term deals between a business and a developer. In 2022, Nashville-based Silicon Ranch and Meta announced 720 MW of solar, 160 MW of it across four Tennessee sites, including the 70 MW McKellar farm in Madison County. Silicon Ranch reports about 1,000 MW across 78 Tennessee projects and roughly 1,500 sheep grazing among the panels.",
        caveat: "Meta's load is new data-center demand, so this is clean supply for added load. All figures are company-reported, and no source calculates the emissions avoided."
      },
      {
        t: "Landfill methane captured as renewable natural gas",
        tags: ["Methane", "Four landfills", "25,822 t CO₂/yr (Meadow Branch)"],
        body: "Four Tennessee landfills have turned, or plan to turn, their gas into RNG. Meadow Branch in Athens, run by Southern Company Gas since 2011, made more than 486,000 MMBtu in 2025, enough for about 8,800 homes, and avoids an estimated 25,822 t of CO₂ a year. The others are South Shelby near Memphis (2020), Carter Valley in Church Hill, which fuels 80+ trucks a day, and Middle Point in Murfreesboro (~$70M, broke ground 2024).",
        caveat: "Every figure is company-reported, and it's unclear which plants are operating versus under construction."
      },
      {
        t: "Kairos Power's Hermes reactors and the TVA–Google deal",
        tags: ["Advanced nuclear", "50 MW to TVA", "Target 2030"],
        body: "Kairos is building two demonstration reactors at Oak Ridge. Hermes 2 would deliver up to 50 MW to TVA, which would pass the clean attributes to Google's data centers. Billed as the first U.S. utility purchase from a Gen IV reactor, the deal was announced in August 2025, and Hermes 2 broke ground in April 2026. DOE agreed to pay up to $303 million toward the Hermes demonstration.",
        caveat: "Nothing is operating yet, and the schedule has already slipped (Hermes 1's deadline moved to April 2029). Price and financing terms aren't public, and the load is new demand."
      },
      {
        t: "Windrock Land Company's forest carbon project",
        tags: ["Improved forest management", "$4.125M credit sale", "73,000 acres"],
        body: "Windrock, which owns about 73,000 acres in East Tennessee, sold improved-forest-management credits for $4,125,000 in May 2026 through developer Finite Carbon. An earlier Finite Carbon project, Little Brimstone (4,861 acres in Scott County), was Tennessee's first registered forest offset in 2015. Forests and other land offset about 29% of the state's gross emissions.",
        caveat: "Windrock gave no credit volume, buyer, registry or acreage, and I couldn't find the registry records."
      }
    ]
  }
};

window.THEMES = {
  corporate: { label: "Corporate buyers & data centers", note: "Large buyers like Meta, Google, Amazon, Toyota and Oracle pull new solar, wind and nuclear onto grids where no mandate requires it. These are often clean supply for new load rather than a cut." },
  methane:   { label: "Methane & RNG", note: "Landfill gas is captured, cleaned and sold as renewable natural gas, financed by gas sales and federal fuel credits." },
  ccs:       { label: "Carbon capture & storage", note: "Carbon capture, direct air capture and Class VI storage wells, which lean heavily on the federal 45Q credit and state permitting." },
  industry:  { label: "Industrial efficiency", note: "Heavy industry cutting emissions where it also cuts cost: cogeneration, N₂O abatement, and scrap-based electric arc steel." },
  land:      { label: "Forests, farms & land", note: "Farmers and forest owners paid to change practices or let trees stand, through carbon credits or supply-chain buyers." },
  mine:      { label: "Mine land reuse", note: "Former coal mines repurposed for solar and pumped storage, on land with few other uses and less local resistance." },
  storage:   { label: "Batteries & storage", note: "Storage that shifts cheap midday solar into evening peaks, from grid-scale batteries to home fleets." },
  nuclear:   { label: "Advanced nuclear", note: "Firm, carbon-free supply from new reactor designs, backed by utility and corporate contracts." }
};
