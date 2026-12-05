import type {
  InvestmentLineItem,
  KpiMetricItem,
  PresentationEditableState,
} from '../data/presentationTypes';
import {
  calculateInvestmentSummary,
  resolveLineAmountLsl,
} from './financialModel';

export type PresenterVoiceId = 'Charon' | 'Fenrir' | 'Puck' | 'Kore' | 'Zephyr';

/** @deprecated Alias kept for backward compatibility */
export type MaleVoiceId = PresenterVoiceId;

export interface VoicePersonaOption {
  id: PresenterVoiceId;
  gender: 'male' | 'female';
  label: string;
  shortLabel: string;
  role: string;
  styleDirection: string;
}

const PRONUNCIATION_NOTE =
  'Always pronounce "Qiotaa" smoothly as a single spoken word ("qiotaa"), never spelling out individual letters.';

export const PRESENTER_VOICE_PERSONAS: VoicePersonaOption[] = [
  {
    id: 'Charon',
    gender: 'male',
    label: 'Male · Charon (Keynote Director)',
    shortLabel: 'Charon · Male',
    role: 'Deep, authoritative & warm boardroom tone',
    styleDirection:
      `Speak as an authoritative, warm, articulate African executive director presenting a strategic boardroom proposal in person. Use natural conversational pacing, clear pauses at punctuation, warm emphasis on key figures, and confident human inflection—never rushed or robotic. ${PRONUNCIATION_NOTE}`,
  },
  {
    id: 'Fenrir',
    gender: 'male',
    label: 'Male · Fenrir (Senior Strategist)',
    shortLabel: 'Fenrir · Male',
    role: 'Resonant, steady & persuasive advisory voice',
    styleDirection:
      `Speak as a seasoned senior industrial strategist addressing development bank executives. Calm, steady, deeply credible male voice with measured cadence, crisp articulation of numbers, and poised warmth. ${PRONUNCIATION_NOTE}`,
  },
  {
    id: 'Puck',
    gender: 'male',
    label: 'Male · Puck (Dynamic Presenter)',
    shortLabel: 'Puck · Male',
    role: 'Energetic, crisp & engaging storytelling tone',
    styleDirection:
      `Speak as an energetic, engaging male keynote presenter pitching a transformative continental education initiative. Expressive, clear, approachable, and dynamic human delivery. ${PRONUNCIATION_NOTE}`,
  },
  {
    id: 'Kore',
    gender: 'female',
    label: 'Female · Kore (Executive Anchor)',
    shortLabel: 'Kore · Female',
    role: 'Poised, warm & authoritative executive voice',
    styleDirection:
      `Speak as an authoritative, warm, poised female executive director presenting to development bank leadership. Clear articulation, natural conversational rhythm, confident human inflection, and crisp delivery of figures. ${PRONUNCIATION_NOTE}`,
  },
  {
    id: 'Zephyr',
    gender: 'female',
    label: 'Female · Zephyr (Strategic Advisor)',
    shortLabel: 'Zephyr · Female',
    role: 'Bright, articulate & engaging presenter tone',
    styleDirection:
      `Speak as an articulate, engaging, bright female strategic advisor presenting an African industrial education vision. Warm, natural, expressive human delivery with thoughtful pauses. ${PRONUNCIATION_NOTE}`,
  },
];

/** @deprecated Use PRESENTER_VOICE_PERSONAS */
export const MALE_VOICE_PERSONAS = PRESENTER_VOICE_PERSONAS;

export function getVoicePersona(voiceId?: string): VoicePersonaOption {
  return (
    PRESENTER_VOICE_PERSONAS.find((v) => v.id === voiceId) ??
    PRESENTER_VOICE_PERSONAS[0]
  );
}

export function formatLslForSpeech(amountLsl: number | null): string {
  if (typeof amountLsl !== 'number' || !Number.isFinite(amountLsl) || amountLsl === 0) {
    return 'to be determined';
  }
  const abs = Math.abs(amountLsl);
  const prefix = amountLsl < 0 ? 'minus ' : '';
  if (abs >= 1_000_000_000) {
    const billions = Math.round((abs / 1_000_000_000) * 100) / 100;
    return `${prefix}${billions} billion Lesotho Maloti`;
  }
  if (abs >= 1_000_000) {
    const millions = Math.round((abs / 1_000_000) * 100) / 100;
    if (Math.abs(millions * 1_000_000 - abs) <= 1) {
      return `${prefix}${millions} million Lesotho Maloti`;
    }
  }
  if (abs >= 1_000 && abs % 1_000 === 0 && abs < 1_000_000) {
    return `${prefix}${abs / 1_000} thousand Lesotho Maloti`;
  }
  return `${prefix}${new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(abs)} Lesotho Maloti`;
}

function summarizeInvestmentLinesForSpeech(lines: InvestmentLineItem[]): string {
  const summary = calculateInvestmentSummary(lines);
  const lineDescriptions = lines
    .map((line, index) => {
      const amount = resolveLineAmountLsl(line);
      const amountText =
        amount !== null ? formatLslForSpeech(amount) : 'marked to be determined';
      const share = summary.allocations[index]?.sharePercent;
      const shareText = share !== null ? `, representing ${share} percent of confirmed capital` : '';
      return `${index + 1}, ${line.category}, under ${line.phase}, currently ${amountText}${shareText}`;
    })
    .join('. ');

  const totalText =
    summary.confirmedCount > 0
      ? `Across the ${summary.totalLines} categories, ${summary.confirmedCount} are currently quantified for a confirmed subtotal of ${formatLslForSpeech(summary.totalConfirmedLsl)}${
          summary.isFullyQuantified ? '' : ', marked as partial while remaining lines await vendor and quantity surveyor quotations'
        }.`
      : `At this stage, all ${summary.totalLines} categories remain transparently marked To Be Determined until joint technical feasibility and quantity surveyor appraisals are completed.`;

  return `${totalText} Here is the complete breakdown: ${lineDescriptions}.`;
}

function summarizeKpisForSpeech(kpis: KpiMetricItem[]): string {
  const populatedCount = kpis.filter((k) => k.targetValue.trim().length > 0).length;
  const intro =
    populatedCount > 0
      ? `Currently, ${populatedCount} of our ten core metrics carry confirmed target values, while remaining cards display planning benchmark ranges pending final feasibility calibration.`
      : `Notice our institutional discipline: rather than inventing premature figures, each card shows our planning benchmark range alongside a To Be Determined target slot, ready for calibration during joint due diligence.`;

  const details = kpis
    .map((kpi) => {
      const target = kpi.targetValue.trim();
      if (target) {
        return `${kpi.label} has a confirmed target of ${target} ${kpi.unit}, against ${kpi.benchmarkRange.replace(/^Benchmark:\s*/i, 'a benchmark of ')}`;
      }
      return `${kpi.label}, measured in ${kpi.unit}, carries a planning ${kpi.benchmarkRange.replace(/^Benchmark:\s*/i, 'benchmark of ')}`;
    })
    .join('. ');

  return `${intro} Let's walk through all ten indicators: ${details}.`;
}

export function buildSlideVoiceoverScript(
  slideNumber: number,
  editableState: PresentationEditableState
): string {
  switch (slideNumber) {
    case 1:
      return (
        "Good day, distinguished members of the African Export-Import Bank investment committee. " +
        "Welcome to the strategic investment proposal for Qiotaa, the Quantum Institute of Textile and Apparel, based in Maseru, Kingdom of Lesotho. " +
        "Our core thesis is clear: Transforming Apparel Education, Empowering Industries, and Connecting Africa. " +
        "As you see on our opening campus concept, we are not proposing an isolated vocational school. " +
        "We are building continental workforce infrastructure, anchored at Ha Tetsane, Block 14B in Maseru inside the Duty Free Sourcing manufacturing ecosystem. " +
        "Over this five-year horizon from 2026 to 2030, our mandate aligns directly with Afreximbank's mission to drive African industrialisation, intra-African trade, and competitive export growth."
      );

    case 2:
      return (
        "Let's begin on Slide two with a bold question: What if Lesotho became Africa's centre for apparel excellence? " +
        "Look at the continental thesis on the left. Africa already possesses raw cotton, industrial ambition, and preferential trade frameworks under the African Continental Free Trade Area, yet lacks a flagship continental academy producing technical apparel leaders. " +
        "Our vision stands on three pillars: First, becoming a Continental Talent Magnet that develops production managers, industrial engineers, merchandisers, and entrepreneurs across SADC and Africa. " +
        "Second, starting practically in Lesotho, right atop Maseru's active export garment cluster so students train alongside real production floors from day one. " +
        "And third, acting as a Pan-African Value Chain Catalyst. As the interactive map on the right illustrates across twelve strategic corridors—from Maseru through South Africa, Botswana, Eswatini, Zambia, Zimbabwe, and Malawi, all the way to Kenya, Nigeria, and Afreximbank headquarters in Cairo—this hub connects cotton growers, textile mills, and garment exporters continent-wide."
      );

    case 3:
      return (
        "Slide three highlights the economic reality behind the opportunity: Africa has the potential, and the industry urgently needs the skills. " +
        "Let's look at the four key data cards. According to Afreximbank's Africa in Figures 2025, intra-African trade grew 5.4 percent in 2024 to reach 206.6 billion U.S. dollars across 37 operational AfCFTA state parties. " +
        "Yet look at the value-add paradox charted on the right: Africa produces roughly 6 percent of the world's raw cotton, but captures less than 2 percent of global textile processing and only 1 to 2 percent of global apparel exports. " +
        "A June 2024 UNIDO, ILO, and ITC baseline study shows that local cotton-to-clothing processing could unlock around 500,000 direct jobs, led by youth and women. " +
        "Meanwhile, Africa's domestic textile demand already stands at roughly 82.1 billion dollars, and Afreximbank has helped harmonise 168 textile and leather standards with ARSO. " +
        "Right here in Lesotho, the anchor cluster generates 490 to 500 million dollars in annual apparel exports and 30,000 to 45,000 formal jobs, with national strategy targeting over one billion dollars by 2033. Finance and trade corridors exist—competitive technical talent is the missing catalyst."
      );

    case 4:
      return (
        "Why hasn't African garment manufacturing captured that higher value yet? Slide four diagnoses the missing link between manufacturing potential and industrial growth. " +
        "While entry-level machine operators are available, factories across Southern Africa face seven chronic technical and managerial bottlenecks shown on the left: " +
        "First, a production leadership deficit in line supervisors and floor managers. Second, limited specialised training tailored to industrial garment flows. " +
        "Third, industrial engineering gaps in Standard Minute Value work measurement, line balancing, and lean setups. " +
        "Fourth, low digital and 3D adoption in virtual prototyping and digital tech packs. Fifth, a severe merchandising shortage in costing, buyer communication, and critical-path management. " +
        "Sixth, minimal real factory exposure among academic graduates. And seventh, modern management gaps in data-driven Acceptable Quality Limit compliance and buyer governance. " +
        "Together, as the red banner highlights, these gaps cause lower line efficiency, higher rework, and trap plants in low-margin Cut-Make-Trim contracts instead of full-package Free-on-Board exports—precisely what our cutting-room trainees on the right are being trained to transform."
      );

    case 5:
      return (
        "Turning to Section two on Slide five, let me introduce Qiotaa, the Quantum Institute of Textile and Apparel. " +
        "Headquartered at Ha Tetsane, Block 14B in Maseru, Kingdom of Lesotho, Qiotaa was established within the Duty Free Sourcing Group ecosystem to permanently eliminate the divide between classroom theory and export manufacturing reality. " +
        "As the four foundational cards illustrate, the institute is Industry Originated—built around live factory productivity, quality, and buyer specifications; " +
        "Stakeholder Aligned through active cooperation with Lesotho institutions including SLITA; " +
        "focused on Education-to-Employment pathways; and engineered as a complete Ecosystem Architecture linking plants, digital software, and regional youth. " +
        "The photograph on the right captures that reality inside our Maseru practical lab, where trainees master circular GSM fabric metrology and strict buyer quality tolerances hands-on."
      );

    case 6:
      return (
        "Slide six makes a crucial point for the investment committee: we are not starting with a blank sheet of paper; we are scaling an existing, operating foundation. " +
        "To maintain complete transparency, we separate what is active today from what is proposed for future growth. " +
        "On the top left are our six confirmed, active curriculum programmes: one, Certificate in Apparel Merchandising Management; two, Certificate in Pattern Making, Grading and Style Development; three, Certificate in Apparel Sewing and Floor Management; four, Diploma in Apparel Merchandising Management; five, Certificate of Quality Assurance; and six, Certificate of Industrial Engineering. " +
        "Below that, we note our active student learning facilities, collaboration with SLITA and Lesotho stakeholders, and—in the dark-navy card—our active discussions with Browzwear on proposed academic integration of VStitcher 3D, Tech Pack, and Stylezone, clearly labelled as in discussion rather than finalised. " +
        "On the right, you see our real Maseru trainees on the sewing floor, grading patterns, testing fabric GSM, and carrying their official student cohorts forward."
      );

    case 7:
      return (
        "Slide seven illustrates our unique industry advantage: education connected directly to real manufacturing. " +
        "Look at the left panel showing our dual-core Duty Free Sourcing manufacturing ecosystem. Instead of isolated classrooms, Qiotaa runs a continuous loop from classroom instruction, through live factory floor rotations, straight into export factory absorption—with curricula co-designed directly from active plant bottlenecks. " +
        "On the right are the ten interconnected industrial disciplines embedded across this ecosystem: " +
        "Apparel Manufacturing for live line operations; Production Management for line balancing and throughput; Industrial Engineering covering SMV work study and lean flow; Quality Assurance for AQL and buyer compliance; Apparel Merchandising for costing and buyer execution; Product Development for tech packs and samples; Pattern Making for grading and marker yield; Supply Chain Management for sourcing and trims; Manufacturing Tech for 3D CAD and smart automation; and Business Management for factory finance and leadership."
      );

    case 8:
      return (
        "Slide eight establishes our formal institutional governance: our Vision, Mission, and Seven Strategic Objectives. " +
        "Our Vision, shown in crimson on the left, is to become Africa's leading centre of excellence for textile and apparel education, technology, innovation, and industrial skills development. " +
        "Our Mission, alongside in gold, is to empower African talent through internationally relevant education, practical industrial training, advanced technology, and strong industry partnerships that drive sustainable manufacturing and economic development. " +
        "Across the bottom stand the seven strategic pillars that serve as our operating scorecard: " +
        "One, developing world-class technical and leadership professionals; two, bridging education and live industry; three, deploying advanced 3D CAD and AI apparel technology; four, lifting African manufacturing competitiveness and FOB margins; five, creating formal jobs and SME entrepreneurship; six, building global partnerships; and seven, establishing Lesotho as a recognised regional apparel education destination."
      );

    case 9:
      return (
        "Slide nine maps the structured four-stage education and career pathway that takes a learner from the classroom into executive industrial leadership. " +
        "Stage one, Foundation, builds entry technician readiness: industrial sewing fundamentals, garment construction accuracy, materials and machinery, and factory workplace safety. " +
        "Stage two, Professional, develops specialist and floor control capabilities in merchandising management, pattern making and grading, floor supervision, and production planning. " +
        "Stage three, Advanced, introduces engineering and digital systems: production management, SMV and lean industrial engineering, 3D CAD garment development, and supply chain management. " +
        "And Stage four, Leadership, prepares graduates for multi-line factory management, manufacturing entrepreneurship, process innovation, and strategic export buyer leadership. " +
        "These stackable credentials also allow working supervisors to re-enter and upskill without leaving the industry."
      );

    case 10:
      return (
        "Slide ten looks forward to the future of apparel education—preparing Africa for Industry 4.0 manufacturing. " +
        "Global buyers increasingly require virtual sampling to slash physical sample costs, fabric waste, and lead times. " +
        "Our planned Phase two Digital Innovation Lab, pictured on the left, integrates ten next-generation capabilities listed on the right: " +
        "One, 3D garment design for true-to-life virtual fit; two, digital pattern making and CAD marker yield; three, proposed Browzwear VStitcher integration; four, cloud-based digital technical packs; five, AI-supported style development and costing; " +
        "six, connected smart manufacturing stations; seven, real-time production analytics to spot line bottlenecks; eight, industrial automation including auto-spreaders and cutters; nine, digital inline AQL quality management systems; and ten, paperless digital manufacturing workflows. " +
        "This ensures African youth leapfrog directly to the frontier of global garment production."
      );

    case 11:
      return (
        "On Slide eleven, we outline our international partnership ecosystem—bringing global knowledge directly to African talent in Maseru. " +
        "On the left are our six target partner categories: International Technology Companies for CAD, 3D simulation, and PLM; Universities and Technical Institutes for joint accreditation and faculty exchange; Apparel Manufacturing Companies anchored by Duty Free Sourcing and regional exporters; Industry Associations across SADC; Research Institutions focused on sustainable fibres and productivity; and International Development Organisations supporting scholarships. " +
        "On the right, we spotlight our active partnership discussions with Browzwear for proposed academic integration of VStitcher 3D prototyping, Tech Pack factory specifications, and Stylezone buyer collaboration—allowing African students to master global software without needing to leave the continent."
      );

    case 12:
      return (
        "Slide twelve answers a vital question for the committee: Why Lesotho? Why anchor a continental hub here? " +
        "Seven strategic advantages make Lesotho uniquely compelling. First, an established apparel ecosystem of active export factories employing 30,000 to 45,000 formal workers. " +
        "Second, a central Southern African location suited for regional student and faculty mobility. Third, direct overland proximity to South Africa's major retail, buyer, and logistics markets. " +
        "Fourth, strong institutional alignment across SADC and SACU industrial policy. Fifth, a safe, focused, affordable campus scale ideal for cross-border learners. " +
        "Sixth, immediate training-to-employment links in the Maseru and Maputsoe clusters. And seventh, alignment with Lesotho's national strategy targeting over one billion dollars in apparel exports by 2033—bringing practical training, shown on the right, straight to active factory needs."
      );

    case 13:
      return (
        "Slide thirteen presents our disciplined Five-Year Strategic Master Plan spanning 2026 through 2030. " +
        "Look at the five-stage capacity ramp-up chart on the bottom left: each year deliberately builds upward—starting from Core strengthening in 2026, Readiness in 2027, Main Campus development in 2028, SADC regional scale in 2029, and full Continental Hub stature in 2030. " +
        "In Year one, 2026, we strengthen institutional governance, expand existing programmes, upgrade interim Ha Tetsane facilities, and establish audited tracking systems. " +
        "In Year two, 2027, we expand specialised labs and initiate SADC recruitment. " +
        "Year three, 2028, marks main campus construction, the training factory, 3D labs, and student residences—explicitly conditional on financing closure. " +
        "Years four and five, 2029 and 2030, expand multi-country SADC and continental intake, launch advanced engineering tracks, and achieve diversified long-term operational sustainability."
      );

    case 14:
      return (
        "Welcome to Section four, Slide fourteen: the proposed Qiotaa Maseru Campus Master Plan. " +
        "Rather than a collection of disconnected classrooms, this proposed fifteen-facility concept—subject to feasibility and financing—is organised into three integrated precincts on the aerial visual. " +
        "Zone A, the Academic and Administration Core in gold, houses the Academic and Administration Centre, Library and Digital Learning Centre, Conference and Industry Collaboration Centre, and Business Incubation Centre. " +
        "Zone B, Live Manufacturing and Technical Labs in crimson, brings together seven technical assets: the Apparel Manufacturing Training Centre, Industrial Sewing Labs, Pattern Making and CAD Centre, 3D Digital Technology Centre, Textile Testing Lab, Industrial Engineering Lab, and Smart Manufacturing Innovation Centre. " +
        "And Zone C, International Student Campus Life in emerald, provides safe Student Accommodation, the International Student Centre, Dining Commons, and Sports and Recreation facilities."
      );

    case 15:
      return (
        "Slide fifteen details how we build that campus through four modular, risk-mitigated investment phases rather than all at once. " +
        "Phase one delivers Core Infrastructure: academic lecture buildings, administration governance, foundation training labs, and site utilities—establishing an accredited core. " +
        "Phase two deploys Technical Excellence: the live apparel manufacturing training factory, sewing and floor-management labs, CAD and 3D centres, and textile testing metrology—immediately unlocking corporate training revenue. " +
        "Phase three adds International Student Facilities: on-campus accommodation blocks, the international welcome centre, digital library commons, and dining and sports amenities to enable cross-border SADC intake. " +
        "Finally, Phase four completes Innovation and Regional Expansion: smart manufacturing and AI labs, applied research, an SME business incubator, and an industry summit hub—allowing tranche-based disbursement tied strictly to enrolment and verified milestones."
      );

    case 16:
      return (
        "Slide sixteen outlines our International Student Recruitment Strategy—positioning Lesotho as a premier study destination for Africa's future apparel professionals. " +
        "As the catchment map and priority list demonstrate, we expand in disciplined concentric circles: anchoring in Lesotho, then recruiting first across priority SADC corridors—South Africa, Botswana, Eswatini, Namibia, Zimbabwe, Zambia, Malawi, and Mozambique—before scaling into wider AfCFTA hubs like Kenya and Nigeria. " +
        "To attract top cross-border cohorts, we combine seven recruitment pillars shown on the lower right: targeted SADC outreach, merit and partner-backed scholarships, safe on-campus accommodation, internationally aligned qualifications, live factory floor rotations, structured employer placement, and global university alliances."
      );

    case 17:
      return (
        "Moving to Section five, Slide seventeen shows how education translates directly into employment, productivity, and regional economic growth. " +
        "Across the top, five interconnected impact cards trace the transformation: first, Skills, developing engineers, merchandisers, and floor technicians; second, Employment, opening formal career paths into export factories; " +
        "third, Productivity, raising line efficiency, SMV adherence, and first-pass quality yields; fourth, Entrepreneurship, incubating graduates launching garment SMEs and sampling units; and fifth, Regional Development across SADC and continental value chains. " +
        "Notice too the critical empowerment impact across Southern Africa: moving a predominantly female apparel workforce from entry-level sewing into supervisory, quality assurance, and managerial leadership. " +
        "Along the bottom, our six-step value chain summarises the outcome: Education creates Technical Skills, driving Formal Employment, Factory Productivity, Export Competitiveness, and enduring Economic Development."
      );

    case 18:
      return (
        "Slide eighteen presents our Five-Year Impact Dashboard—designed as a transparent Results Measurement Framework for both management and development-finance partners. " +
        `${summarizeKpisForSpeech(editableState.kpis)} ` +
        "Importantly, every employment metric will be verified through independent six-month post-graduation employer tracer audits."
      );

    case 19:
      return (
        "On Slide nineteen, every development banker asks the essential question: how does Qiotaa sustain itself financially once construction is complete? " +
        "On the left are nine diversified revenue pillars designed to eliminate single-source dependency: Tuition and Programme Fees; Government-Supported Programmes; Industry-Sponsored Training; Corporate Upskilling Contracts; International Student Cohorts; Commercial Lab Testing, Research and Consultancy; Development Partner Support; Scholarships and Institutional Grants; and Industry Technology Partnerships. " +
        "On the right is our five-step Capital-to-Sustainability Flywheel: Capital Investment builds Training Capacity, which attracts Multi-Stream Enrolment, generating Diversified Revenue across tuition, B2B factory contracts, and lab testing—creating recurring surpluses that reinvest into equipment upgrades, bursary continuity, and long-term debt service."
      );

    case 20:
      return (
        "Slide twenty details our ten-category Investment Requirement Framework in Lesotho Maloti. " +
        `${summarizeInvestmentLinesForSpeech(editableState.investmentLines)} ` +
        "On the right, our Capital Allocation chart updates automatically as independent quantity surveyor and machinery vendor quotations are confirmed, maintaining strict governance with zero arbitrary padding."
      );

    case 21:
      return (
        "Entering our final section on Slide twenty-one, let's examine why Qiotaa represents a compelling strategic fit for Afreximbank. " +
        "On the left, eight mandate pillars align directly with the Bank's continental mission: African Industrialisation, Manufacturing Development, Intra-African Trade, Export Competitiveness, Human Capital Development, Youth and Women Employment, Regional Integration, and Industrial Ecosystems. " +
        "Look at the Complementary Capital diagram on the right: when development banks finance textile mills, industrial parks, and garment factories, physical capacity alone cannot guarantee utilisation or loan repayment. " +
        "Pairing DFI hard CapEx with Qiotaa's trained supervisors, industrial engineers, and merchandisers multiplies plant productivity and turns physical assets into competitive export performers. All of this is presented strictly as an alignment proposal for Afreximbank's independent evaluation."
      );

    case 22:
      return (
        "Slide twenty-two proposes a clear five-party governance structure alongside flexible financing options. " +
        "On the left, roles are cleanly separated: Afreximbank as potential strategic financing partner providing project preparation guidance and long-term development capital; " +
        "Qiotaa leading campus delivery, academic governance, and audited KPI reporting; Lesotho Government and Education Stakeholders enabling accreditation, SLITA cooperation, and student visas; " +
        "Industry Partners such as Duty Free Sourcing providing live training floors and job absorption; and International Partners transferring 3D CAD platforms and global pedagogy. " +
        "On the right, we present six exploratory financing mechanisms for credit appraisal: ring-fenced Project Financing, Long-Term Infrastructure Financing, AfCFTA-aligned Development Financing, Blended concessional-and-commercial tranches, Strategic Institutional Partnership, and DFI Co-Financing."
      );

    case 23:
      return (
        "Slide twenty-three brings together our formal Funding Request—synchronised line-for-line with our investment framework—and our immediate call to action. " +
        `On the left appear the exact ten capital categories in Lesotho Maloti. ${summarizeInvestmentLinesForSpeech(editableState.investmentLines)} ` +
        "On the right is our immediate five-point engagement request: one, formal strategic engagement with Afreximbank's project teams; two, a joint technical and feasibility assessment; three, guidance on optimal DFI instruments; four, support in structuring blended or co-financed capital; and five, consideration of a long-term institutional partnership—backed by our Governance Covenant committing to phased milestone disbursements, independent audits, and verified graduate employment."
      );

    case 24:
      return (
        "As we look toward 2031 and beyond on Slide twenty-four, picture the Maseru campus shown on the left: pan-African students walking together across an active, modern technical institute in Lesotho. " +
        "Our long-term institutional ambition delivers seven enduring outcomes listed on the right: " +
        "first, developing Africa's next generation of apparel leaders; second, supplying manufacturers with immediately productive talent; third, attracting ambitious learners from across the continent; " +
        "fourth, mainstreaming 3D digital and smart manufacturing technologies; fifth, catalysing apparel SME entrepreneurship; sixth, strengthening Southern and continental export competitiveness; and seventh, delivering lasting African industrial transformation."
      );

    case 25:
    default:
      return (
        "Thank you for your time and attention. Let me leave you with our closing statement on Slide twenty-five: " +
        "The future of African apparel begins with the people we empower today. " +
        "Our ambition is bigger than constructing classrooms. We want to build a place where African talent meets world-class knowledge, where education connects seamlessly with live industry, and where Lesotho stands proudly as a continental destination for apparel excellence. " +
        "With Afreximbank as a strategic partner, Qiotaa can build the human-capital foundation for a stronger, more competitive, and more connected African apparel industry. " +
        `From our team at ${editableState.institutionContact}, as of ${editableState.proposalDate}, we say: Let's build Africa's apparel future together. We welcome your questions and look forward to starting technical engagement.`
      );
  }
}
