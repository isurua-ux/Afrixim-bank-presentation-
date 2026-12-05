import type { SlideDefinition, SlideSectionMeta } from './presentationTypes';
import { assetUrl } from '../utils/assetUrl';

export const PRESENTATION_IMAGES = {
  campusAerial: assetUrl('/src/assets/images/campus_aerial_hero_1796290705474.jpg'),
  trainingFactory: assetUrl('/src/assets/images/apparel_training_factory_1796290705476.jpg'),
  digital3dLab: assetUrl('/src/assets/images/qiotaa_digital_lab_v2_1796373174847.jpg'),
  textileTestingLab: assetUrl('/src/assets/images/textile_testing_cad_lab_1796290706776.jpg'),
  africanStudents: assetUrl('/src/assets/images/qiotaa_campus_students_pro_1796372939577.jpg'),
  accommodationQuad: assetUrl('/src/assets/images/campus_accommodation_quad_1796290707952.jpg'),
  practicalIdBriefing: assetUrl('/src/assets/images/qiotaa_id_briefing_hd_1796301571855.jpg'),
  practicalCuttingFloor: assetUrl('/src/assets/images/qiotaa_cutting_floor_hd_1796301573958.jpg'),
  practicalSewingLab: assetUrl('/src/assets/images/qiotaa_sewing_practical_hd_1796301572945.jpg'),
  practicalPatternDrafting: assetUrl('/src/assets/images/qiotaa_pattern_drafting_hd_1796301574885.jpg'),
  practicalGsmTesting: assetUrl('/src/assets/images/qiotaa_gsm_testing_hd_1796301573996.jpg'),
  practicalCohortBriefing: assetUrl('/src/assets/images/qiotaa_cohort_briefing_hd_1796301574805.jpg'),
} as const;

export const SLIDE_SECTIONS: SlideSectionMeta[] = [
  { id: 'vision', label: '01 · Opportunity', startSlide: 1 },
  { id: 'foundation', label: '02 · Foundation', startSlide: 5 },
  { id: 'strategy', label: '03 · 5-Year Plan', startSlide: 9 },
  { id: 'campus', label: '04 · Campus', startSlide: 14 },
  { id: 'impact', label: '05 · Impact & Finance', startSlide: 17 },
  { id: 'partnership', label: '06 · Afreximbank', startSlide: 21 },
];

export const SLIDES: SlideDefinition[] = [
  {
    number: 1,
    section: 'vision',
    kicker: 'Strategic Investment Proposal · African Export-Import Bank',
    headline: "Building Africa's Next Generation of Apparel Industry Leaders",
    centralMessage:
      'Transforming Apparel Education. Empowering Industries. Connecting Africa.',
    theme: 'photo-dark',
    speakerNotes: {
      talkingPoints: [
        'Open by framing QIOTAA not as a standalone vocational school, but as strategic industrial human-capital infrastructure for Africa.',
        'Highlight the geographic anchor: Ha Tetsane, Block 14B, Maseru, Lesotho—positioned inside Southern Africa’s established apparel export ecosystem.',
        'Establish the central thesis immediately: physical factory investment alone cannot scale without trained supervisors, industrial engineers, merchandisers, and digital garment technologists.',
      ],
      assumptionsAndEvidence: [
        'Architectural visual is a proposed campus master-plan concept subject to feasibility and financing.',
        'All QIOTAA institutional details reflect the active Duty Free Sourcing Group ecosystem foundation in Lesotho.',
      ],
      afreximbankRelevance:
        'Directly aligns with Afreximbank’s Intra-African Trade, Industrialisation, and Export Development mandate.',
    },
  },
  {
    number: 2,
    section: 'vision',
    kicker: '02 · The Big Vision',
    headline: "What If Lesotho Became Africa's Centre for Apparel Excellence?",
    centralMessage:
      'Anchoring a continental centre of excellence in Lesotho to develop the technicians, managers, entrepreneurs, and innovators driving Africa’s apparel value chain.',
    theme: 'navy',
    speakerNotes: {
      talkingPoints: [
        'Pose the core strategic question to the Investment Committee: Africa has raw cotton and industrial ambition, yet lacks a flagship continental apparel institute comparable to major Asian manufacturing academies.',
        'Explain why starting in Lesotho is pragmatic: an active formal garment manufacturing base already employs tens of thousands of workers and exports globally.',
        'Trace the outward corridors on the map: from Lesotho across SADC (South Africa, Botswana, Eswatini, Namibia, Zimbabwe, Zambia, Malawi, Mozambique) and into wider AfCFTA textile hubs.',
      ],
      assumptionsAndEvidence: [
        'Regional student recruitment corridors represent a phased 5-year expansion strategy (2026–2030).',
      ],
      afreximbankRelevance:
        'Positions Afreximbank as a founding strategic financing partner in building cross-border human capital infrastructure.',
    },
  },
  {
    number: 3,
    section: 'vision',
    kicker: '03 · The African Opportunity',
    headline: 'Africa Has the Potential. The Industry Needs the Skills.',
    centralMessage:
      'AfCFTA regional value chains, rising intra-African trade, and massive domestic textile demand create an urgent mandate for competitive industrial skills.',
    theme: 'light',
    speakerNotes: {
      talkingPoints: [
        'Walk through the structural paradox documented by Afreximbank and UNIDO/ILO/ITC: Africa produces ~6% of global raw cotton yet holds <2% of global processing capacity and only 1–2% of global textile and apparel exports.',
        'Highlight Afreximbank’s Africa in Figures 2025 finding: intra-African trade grew 5.4% to US$206.6 billion in 2024, supported by 168 harmonized fashion, textile, and leather standards with ARSO by 2025.',
        'Connect to Lesotho’s anchor: US$490M–$500M in annual textile and apparel exports and 30,000–45,000 formal jobs, with national strategy targeting >US$1B by 2033.',
      ],
      assumptionsAndEvidence: [
        'Afreximbank (Africa in Figures 2025 / African Trade Report framework, 2024–2025).',
        'UNIDO / ILO / ITC / WTO (Partnership for Cotton Baseline Study, June 2024): ~500,000 potential direct jobs in cotton-to-clothing processing.',
        'U.S. International Trade Administration & OEC / Lesotho Textiles & Apparel Strategy (2024–2025).',
      ],
      afreximbankRelevance:
        'Capitalising on AfCFTA tariff phase-downs and ARSO standards harmonisation requires factory-ready technical talent.',
    },
  },
  {
    number: 4,
    section: 'vision',
    kicker: '04 · The Industry Challenge',
    headline: 'The Missing Link Between Manufacturing Potential and Industrial Growth.',
    centralMessage:
      'Seven chronic technical and managerial skills bottlenecks limit factory productivity, product quality, lead-time reliability, and export margins.',
    theme: 'navy',
    speakerNotes: {
      talkingPoints: [
        'Contrast machine-level operator availability with acute shortages in middle and senior technical management.',
        'Detail how missing industrial engineering, pattern grading, merchandising, and digital 3D CAD capabilities trap factories in low-margin Cut-Make-Trim (CMT) contracts instead of Free-on-Board (FOB) full-package manufacturing.',
        'Emphasise that capital invested in modern machinery underperforms without supervisors and production planners trained to run lean lines.',
      ],
      assumptionsAndEvidence: [
        'Qualitative industry diagnostic grounded in ITC/ILO enterprise upgrading assessments in Southern African garment value chains.',
      ],
      afreximbankRelevance:
        'De-risks Afreximbank’s broader industrial and export-manufacturing lending by strengthening the operational talent pool.',
    },
  },
  {
    number: 5,
    section: 'foundation',
    kicker: '05 · Introducing QIOTAA',
    headline: 'An Industry-Driven Education Model Built for the Future.',
    centralMessage:
      'Headquartered at Ha Tetsane, Block 14B, Maseru, Lesotho, QIOTAA bridges structured academic learning and live industrial manufacturing requirements.',
    theme: 'light',
    speakerNotes: {
      talkingPoints: [
        'Introduce Quantum Institute of Textile and Apparel (QIOTAA) and its physical base in Maseru’s industrial zone.',
        'Explain its structural advantage: established under the Duty Free Sourcing Group ecosystem, ensuring curricula respond directly to active buyer specifications and factory floor realities.',
        'Note institutional collaboration with relevant Lesotho stakeholders and the Standards, Quality, Accreditation and Metrology / Lesotho training ecosystem including SLITA.',
      ],
      assumptionsAndEvidence: [
        'Location confirmed: Ha Tetsane, Block 14B, Maseru, Lesotho.',
        'SLITA collaboration reflects ongoing institutional engagement in Lesotho.',
      ],
      afreximbankRelevance:
        'Demonstrates credible local institutional roots and private-sector market alignment from day one.',
    },
  },
  {
    number: 6,
    section: 'foundation',
    kicker: '06 · Existing Foundation',
    headline: 'We Are Not Starting With an Idea. We Are Building on an Existing Foundation.',
    centralMessage:
      'QIOTAA already operates industry-aligned certificate and diploma foundations, distinguishing confirmed activities from proposed future developments.',
    theme: 'light',
    speakerNotes: {
      talkingPoints: [
        'Be rigorously transparent with the Afreximbank credit/investment committee: separate what is already active today from what is under discussion or proposed for financing.',
        'Walk through the six core qualifications: Certificate in Apparel Merchandising Management; Certificate in Pattern Making, Grading and Style Development; Certificate in Apparel Sewing and Floor Management; Diploma in Apparel Merchandising Management; Certificate of Quality Assurance; and Certificate of Industrial Engineering.',
        'Highlight active discussions with Browzwear on academic integration of VStitcher, Tech Pack, and Stylezone—clearly framed as proposed/in-discussion rather than finalised.',
      ],
      assumptionsAndEvidence: [
        'Zero fabricated student headcounts or historical graduate claims are presented; actual baseline audit data to be provided during technical due diligence.',
        'Browzwear partnership is explicitly marked as "In Discussion / Proposed Integration".',
      ],
      afreximbankRelevance:
        'Reduces execution risk compared to greenfield startups by scaling an existing academic and industry platform.',
    },
  },
  {
    number: 7,
    section: 'foundation',
    kicker: '07 · Unique Industry Advantage',
    headline: 'Education Connected to Real Manufacturing.',
    centralMessage:
      'Integration with the Duty Free Sourcing manufacturing ecosystem embeds live production standards across ten core industrial disciplines.',
    theme: 'navy',
    speakerNotes: {
      talkingPoints: [
        'Explain why traditional university fashion programmes often fail factory employers: students graduate without line-balancing, costing, QA, or compliance exposure.',
        'Walk around the 10-node Industry-Education Ecosystem connecting QIOTAA classrooms directly to active apparel manufacturing, industrial engineering, merchandising, and supply chain operations.',
        'Show how live factory feedback loops continuously update course modules as buyer sustainability and speed-to-market standards evolve.',
      ],
      assumptionsAndEvidence: [
        'Ecosystem map reflects operational integration opportunities within Duty Free Sourcing Group and partner factories.',
      ],
      afreximbankRelevance:
        'Ensures graduates are immediately productive, supporting higher employment conversion and stronger manufacturing export capacity.',
    },
  },
  {
    number: 8,
    section: 'foundation',
    kicker: '08 · Vision, Mission & Strategic Objectives',
    headline: 'Our Purpose Is Bigger Than Education.',
    centralMessage:
      'Seven strategic pillars align academic excellence, advanced apparel technology, manufacturing competitiveness, and regional destination building.',
    theme: 'light',
    speakerNotes: {
      talkingPoints: [
        'Read the formal Vision and Mission statements clearly to anchor institutional governance.',
        'Present the seven strategic pillars as the operating scorecard against which management, board governance, and financing milestones will be measured.',
        'Emphasise Pillar 4 (African manufacturing competitiveness) and Pillar 7 (establishing Lesotho as a regional apparel education destination).',
      ],
      assumptionsAndEvidence: [
        'Pillar structure aligns institutional mandate with national industrialisation and SADC skills mobility goals.',
      ],
      afreximbankRelevance:
        'Provides clear development-impact covenants that align with development finance institution (DFI) monitoring frameworks.',
    },
  },
  {
    number: 9,
    section: 'strategy',
    kicker: '09 · Education & Career Pathway',
    headline: 'From Classroom to Career. From Student to Industry Leader.',
    centralMessage:
      'A structured four-stage progression converts entry-level learners into factory managers, industrial engineers, and apparel entrepreneurs.',
    theme: 'navy',
    speakerNotes: {
      talkingPoints: [
        'Show how QIOTAA solves both entry-level youth employability and senior African leadership localisation.',
        'Trace the four stages: Foundation (garment construction) → Professional (merchandising, pattern grading, QA, planning) → Advanced (IE, 3D digital, supply chain) → Leadership (factory management & entrepreneurship).',
        'Highlight multiple exit and re-entry points allowing working factory supervisors to upskill via modular executive tracks.',
      ],
      assumptionsAndEvidence: [
        'Builds upon QIOTAA’s existing certificate and diploma offerings into advanced and leadership tiers over 2026–2030.',
      ],
      afreximbankRelevance:
        'Creates upward wage mobility and equips African professionals to lead complex export manufacturing plants.',
    },
  },
  {
    number: 10,
    section: 'strategy',
    kicker: '10 · Future of Apparel Education',
    headline: 'Preparing Africa for the Next Generation of Manufacturing.',
    centralMessage:
      'Modernising African apparel training through 3D virtual prototyping, AI-supported product development, and smart factory production analytics.',
    theme: 'photo-dark',
    speakerNotes: {
      talkingPoints: [
        'Global apparel buyers increasingly mandate 3D digital sampling to cut physical sample iterations, fabric waste, and lead times.',
        'Explain QIOTAA’s planned technology stack: Browzwear VStitcher (subject to partnership finalisation), digital technical packs, CAD grading, real-time line analytics, and smart quality systems.',
        'Position African factories trained on digital workflows to win higher-value, faster-turnaround export orders.',
      ],
      assumptionsAndEvidence: [
        'Advanced technology laboratories are planned for Phase 2 campus rollout subject to equipment financing.',
      ],
      afreximbankRelevance:
        'Prevents technological obsolescence by leapfrogging African youth straight into Industry 4.0 garment manufacturing.',
    },
  },
  {
    number: 11,
    section: 'strategy',
    kicker: '11 · International Partnership Ecosystem',
    headline: 'Bringing Global Knowledge to African Talent.',
    centralMessage:
      'A structured international alliance framework transfers global 3D software, academic standards, and manufacturing best practices to Maseru.',
    theme: 'light',
    speakerNotes: {
      talkingPoints: [
        'Categorise QIOTAA’s six target partner groups: technology firms, universities/TVET peers, apparel manufacturers, industry associations, research institutes, and DFIs.',
        'Reiterate clearly that Browzwear academic partnership discussions are active/proposed—demonstrating global engagement without overclaiming signed agreements.',
        'Explain how international faculty exchanges and curriculum benchmarking ensure qualifications are portable across Africa and globally.',
      ],
      assumptionsAndEvidence: [
        'Clearly separates active partnership discussions (e.g., Browzwear) from prospective academic and research MOUs.',
      ],
      afreximbankRelevance:
        'Global technical partnerships multiply the impact of Afreximbank’s capital by embedding world-class IP and pedagogy.',
    },
  },
  {
    number: 12,
    section: 'strategy',
    kicker: '12 · Why Lesotho?',
    headline: "A Strategic Home for Africa's Apparel Education Hub.",
    centralMessage:
      'Lesotho combines an active export-manufacturing base, direct proximity to South Africa, and strong national industrial commitment.',
    theme: 'light',
    speakerNotes: {
      talkingPoints: [
        'Address the inevitable committee question: Why invest in Lesotho rather than a larger coastal metro?',
        '1) Existing ecosystem: Lesotho already hosts major export garment factories and 30,000–45,000 workers; 2) Proximity to South African retail and textile markets; 3) Manageable urban scale ideal for a focused, safe residential campus attracting SADC students.',
        'Highlight that Maseru’s apparel cluster serves as a live open-air laboratory adjacent to the proposed campus.',
      ],
      assumptionsAndEvidence: [
        'Supported by Lesotho’s national Textiles & Apparel Sector Strategy targeting >US$1B exports by 2033.',
      ],
      afreximbankRelevance:
        'Supports balanced regional industrialisation across Southern Africa and strengthens a major SADC export sector.',
    },
  },
  {
    number: 13,
    section: 'strategy',
    kicker: '13 · Five-Year Strategic Master Plan (2026–2030)',
    headline: 'From an Established Institute to a Regional Centre of Excellence.',
    centralMessage:
      'A disciplined five-year execution roadmap sequences institutional strengthening before capital-intensive campus construction and continental scale.',
    theme: 'navy',
    speakerNotes: {
      talkingPoints: [
        'Walk stage-by-stage through 2026–2030, emphasising sequencing discipline.',
        'Years 1–2 (2026–2027) consolidate governance, KPIs, and programme expansion on the existing foundation while completing feasibility and engineering.',
        'Year 3 (2028) executes main campus construction subject to financing; Years 4–5 (2029–2030) scale SADC/continental intake, research, and long-term financial sustainability.',
      ],
      assumptionsAndEvidence: [
        'Year 3 campus development milestones are explicitly conditional on financing closure and technical feasibility.',
      ],
      afreximbankRelevance:
        'Demonstrates phased risk control, clear disbursement gates, and realistic multi-year institutional maturation.',
    },
  },
  {
    number: 14,
    section: 'campus',
    kicker: '14 · The Campus Master Plan',
    headline: 'More Than an Institute. A Complete Apparel Education Ecosystem.',
    centralMessage:
      'Proposed 15-facility integrated campus concept combining academic halls, a live training factory, digital labs, residential quarters, and industry incubation.',
    theme: 'photo-dark',
    speakerNotes: {
      talkingPoints: [
        'Showcase the architectural vision—designed as a credible, functional international technical university rather than luxury real estate.',
        'Point out the spatial logic on the interactive zone selector: Academic Core linked directly to the Apparel Manufacturing Training Centre, Textile Testing & 3D CAD Labs, Student Accommodation, and Business Incubation Centre.',
        'Emphasise again that this is a proposed campus concept to be refined through architectural and technical feasibility.',
      ],
      assumptionsAndEvidence: [
        'All 15 facilities represent the full target master-plan scope across Phases 1–4.',
      ],
      afreximbankRelevance:
        'Presents a bankable, purpose-built social and industrial infrastructure asset with clear functional zoning.',
    },
  },
  {
    number: 15,
    section: 'campus',
    kicker: '15 · Phased Campus Development',
    headline: 'Building a World-Class Campus Through Phased Investment.',
    centralMessage:
      'Four modular capital phases match infrastructure build-out to enrolment demand, mitigating construction risk and capital lock-up.',
    theme: 'light',
    speakerNotes: {
      talkingPoints: [
        'Explain why phased execution protects lender and sponsor capital: Phase 1 delivers core academic and utility infrastructure; Phase 2 installs revenue- and skill-generating training factory and testing labs.',
        'Phase 3 unlocks regional student inflows via accommodation and international commons; Phase 4 adds advanced R&D, business incubation, and conference capacity.',
        'Each phase can act as a gated milestone tied to enrolment, accreditation, and partner absorption metrics.',
      ],
      assumptionsAndEvidence: [
        'Exact phase CapEx splits and timelines will be anchored in the commissioned Quantity Surveyor and Feasibility Study.',
      ],
      afreximbankRelevance:
        'Modular phasing enables tranche-based disbursement aligned to verified project milestones.',
    },
  },
  {
    number: 16,
    section: 'campus',
    kicker: '16 · International Student Recruitment Strategy',
    headline: "Lesotho: A Destination for Africa's Future Apparel Professionals.",
    centralMessage:
      'Targeting SADC priority corridors first—South Africa, Botswana, Eswatini, Namibia, Zimbabwe, Zambia, Malawi, Mozambique—before continental expansion.',
    theme: 'navy',
    speakerNotes: {
      talkingPoints: [
        'Present the SADC-first recruitment logic: shared regional proximity, complementary textile/cotton ecosystems, and strong demand for certified production leaders.',
        'Explain the four recruitment enablers: targeted scholarships, safe on-campus international accommodation, practical factory rotations, and internationally recognised qualifications.',
        'Highlight how cross-border cohorts create a pan-African alumni network of apparel managers and sourcing directors.',
      ],
      assumptionsAndEvidence: [
        'Regional recruitment accelerates in Year 2–4 alongside Phase 3 student accommodation delivery.',
      ],
      afreximbankRelevance:
        'Directly operationalises intra-African services trade and cross-border human-capital integration under AfCFTA.',
    },
  },
  {
    number: 17,
    section: 'impact',
    kicker: '17 · Employment & Industrial Impact',
    headline: 'Turning Education Into Employment and Economic Growth.',
    centralMessage:
      'Education drives technical skills, formal employment, factory productivity, entrepreneurship, and export competitiveness across African manufacturing.',
    theme: 'light',
    speakerNotes: {
      talkingPoints: [
        'Walk the committee through the causal value chain: Education → Skills → Employment → Productivity → Export Competitiveness → Economic Development.',
        'Emphasise dual impact: placing skilled graduates into existing export factories while incubating SME garment and service entrepreneurs.',
        'Highlight strong female workforce empowerment across Southern Africa’s apparel sector—moving women from entry sewing roles into supervisory, QA, and merchandising leadership.',
      ],
      assumptionsAndEvidence: [
        'Impact framework designed to feed audited tracer studies and factory productivity benchmarks.',
      ],
      afreximbankRelevance:
        'Delivers measurable development outcomes in youth employment, women’s economic advancement, and value-added exports.',
    },
  },
  {
    number: 18,
    section: 'impact',
    kicker: '18 · Five-Year Impact Dashboard',
    headline: 'Measuring Success. Delivering Regional Impact.',
    centralMessage:
      'Ten core institutional KPIs track enrolment, diversity, regional reach, industry partnerships, and verified graduate employment—ready for feasibility calibration.',
    theme: 'navy',
    speakerNotes: {
      talkingPoints: [
        'Show discipline and honesty: every KPI currently uses an editable target placeholder alongside indicative planning benchmark ranges rather than invented numbers.',
        'Demonstrate live editability if an executive asks to model a target scenario during the meeting (using the Edit Figures control).',
        'Highlight governance commitment: graduate placement rates will be verified through 6-month post-graduation employer tracer audits.',
      ],
      assumptionsAndEvidence: [
        'Indicative planning ranges are provided solely as capacity reference benchmarks pending feasibility validation.',
      ],
      afreximbankRelevance:
        'Provides a ready-made Results Measurement Framework (RMF) for DFI development-impact reporting.',
    },
  },
  {
    number: 19,
    section: 'impact',
    kicker: '19 · Financial & Business Sustainability Model',
    headline: 'Building an Institution That Can Grow and Sustain Itself.',
    centralMessage:
      'A diversified nine-stream revenue architecture ensures QIOTAA scales sustainably without perpetual reliance on any single funding source.',
    theme: 'navy',
    speakerNotes: {
      talkingPoints: [
        'Address institutional sustainability head-on: development banks rightly ask how an institute operates after construction is complete.',
        'Detail the nine complementary revenue pillars spanning tuition fees, corporate/factory upskilling contracts, government-supported training, international student cohorts, testing/consultancy services, and partner scholarships.',
        'Explain the reinvestment flywheel: surplus from commercial corporate training and testing laboratories cross-subsidises bursaries and equipment upgrades.',
      ],
      assumptionsAndEvidence: [
        'No revenue projections are fabricated here; audited 5-year pro-forma cash-flow schedules will accompany the formal feasibility submission.',
      ],
      afreximbankRelevance:
        'Demonstrates debt-service capacity and long-term operational self-reliance beyond initial CapEx.',
    },
  },
  {
    number: 20,
    section: 'impact',
    kicker: '20 · Investment Requirement Framework',
    headline: "The Investment Required to Build Africa's Apparel Education Future.",
    centralMessage:
      'A transparent ten-category capital framework separating site, construction, machinery, digital labs, accommodation, scholarships, and working capital.',
    theme: 'light',
    speakerNotes: {
      talkingPoints: [
        'Present the complete capital budget structure cleanly, explicitly marking uncosted items as TO BE DETERMINED until Quantity Surveyor and equipment vendor quotations are finalised.',
        'Show how the interactive investment model dynamically computes phase breakdowns and percentage shares once verified quotations are entered.',
        'Emphasise zero padding or arbitrary numbers—signalling institutional maturity and readiness for joint technical due diligence.',
      ],
      assumptionsAndEvidence: [
        'All unconfirmed amounts display TO BE DETERMINED unless populated by the user in the interactive editor.',
      ],
      afreximbankRelevance:
        'Allows Afreximbank investment officers to inspect exact CapEx eligibility across infrastructure, equipment, and technical assistance lines.',
    },
  },
  {
    number: 21,
    section: 'partnership',
    kicker: '21 · Why Afreximbank?',
    headline: "A Strategic Opportunity to Invest in Africa's Industrial Future.",
    centralMessage:
      "QIOTAA directly advances Afreximbank's core mandates in African industrialisation, intra-African trade, export competitiveness, and youth human capital.",
    theme: 'navy',
    speakerNotes: {
      talkingPoints: [
        'Connect QIOTAA explicitly to Afreximbank’s strategic priorities without ever implying prior approval or commitment.',
        'Make the complementary-capital argument: when DFIs finance industrial parks, cotton mills, and garment factories, workforce capability is the decisive determinant of factory utilisation and repayment.',
        'Frame QIOTAA as an ecosystem multiplier for Afreximbank’s textile, light-manufacturing, and AfCFTA value-chain investments across Southern Africa and beyond.',
      ],
      assumptionsAndEvidence: [
        'Explicitly presented as an investment alignment proposal for Afreximbank consideration.',
      ],
      afreximbankRelevance:
        'Maps 1-to-1 to Afreximbank strategic pillars: Industrialisation & Export Development, Intra-African Trade, and Human Capital.',
    },
  },
  {
    number: 22,
    section: 'partnership',
    kicker: '22 · Proposed Strategic Partnership',
    headline: "Let's Build a New Generation of African Apparel Professionals.",
    centralMessage:
      'A five-party governance ecosystem and flexible blended financing structures align development capital, industry absorption, and academic standards.',
    theme: 'light',
    speakerNotes: {
      talkingPoints: [
        'Outline clear role separation across the five ecosystem partners: Afreximbank (potential strategic financing partner), QIOTAA (governance & operations), Lesotho Government & Education Stakeholders (enabling environment), Industry Partners (placements & jobs), and International Partners (tech & pedagogy).',
        'Present six potential financing instruments for exploratory discussion—including project finance, long-term infrastructure debt, blended concessional/commercial structures, and co-financing with regional DFIs.',
      ],
      assumptionsAndEvidence: [
        'All partner roles and financing structures are presented strictly as proposals for joint structuring discussions.',
      ],
      afreximbankRelevance:
        'Offers Afreximbank multiple structuring entry points across debt, concessional blending, or co-financed technical assistance.',
    },
  },
  {
    number: 23,
    section: 'partnership',
    kicker: '23 · The Funding Request',
    headline: 'An Investment in Education. An Investment in Industry. An Investment in Africa.',
    centralMessage:
      'QIOTAA formally invites Afreximbank into strategic engagement, technical assessment, and structured co-development of the Lesotho campus investment.',
    theme: 'navy',
    speakerNotes: {
      talkingPoints: [
        'Deliver the formal ask with clarity and precision across all ten capital and funding categories.',
        'State the immediate next-step request: not an instant blind cheque, but formal strategic engagement, joint technical assessment, guidance on optimal financing structures, and collaboration on feasibility closure.',
        'Reaffirm QIOTAA’s commitment to phased milestones, independent governance, financial accountability, and audited impact outcomes.',
      ],
      assumptionsAndEvidence: [
        'Funding lines reflect live editable TO BE DETERMINED placeholders synchronized 1-to-1 with Slide 20.',
      ],
      afreximbankRelevance:
        'Provides a clear, actionable mandate for Afreximbank’s Project Preparation / Advisory and Trade & Project Finance teams.',
    },
  },
  {
    number: 24,
    section: 'partnership',
    kicker: '24 · Long-Term Vision: QIOTAA 2031 & Beyond',
    headline: 'From Lesotho to Africa. From Education to Industrial Transformation.',
    centralMessage:
      'By 2031, a completed continental campus in Lesotho equips pan-African talent to lead competitive, digitally enabled apparel manufacturing.',
    theme: 'light',
    speakerNotes: {
      talkingPoints: [
        'Paint the 2031 horizon: students from across SADC and Africa collaborating in Maseru, moving seamlessly into leadership across African garment clusters.',
        'Summarise the seven enduring institutional outcomes: next-generation leadership, factory productivity, continental intake, Industry 4.0 technology adoption, entrepreneurship, regional competitiveness, and industrial transformation.',
      ],
      assumptionsAndEvidence: [
        'Long-term 2031 vision contingent on phased capital deployment and regional stakeholder alignment.',
      ],
      afreximbankRelevance:
        'Demonstrates multi-decade institutional legacy value beyond the initial financing tenor.',
    },
  },
  {
    number: 25,
    section: 'partnership',
    kicker: '25 · Closing Statement',
    headline: 'The Future of African Apparel Begins With the People We Empower Today.',
    centralMessage:
      "Let's Build Africa's Apparel Future Together — QIOTAA, Quantum Institute of Textile and Apparel.",
    theme: 'photo-dark',
    speakerNotes: {
      talkingPoints: [
        'Deliver the closing statement with measured executive conviction.',
        'Leave the committee with the core takeaway: QIOTAA is not merely requesting capital to construct classrooms; it is offering a partnership to build Africa’s human-capital anchor for apparel industrialisation.',
        'Thank the Afreximbank leadership and invite immediate dialogue on technical assessment and next steps.',
      ],
      assumptionsAndEvidence: [
        'Contact anchor: Quantum Institute of Textile and Apparel (QIOTAA), Ha Tetsane, Block 14B, Maseru, Lesotho.',
      ],
      afreximbankRelevance:
        'Calls for joint leadership in shaping Africa’s next industrial workforce milestone.',
    },
  },
];
