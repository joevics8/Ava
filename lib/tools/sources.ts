// Evidence trail for every tool page (E-E-A-T): the public-health sources each tool is built on, when the page
// content was last updated, and, for higher-risk topics, a short safety notice shown above the tool.
// Every URL here was found through a live search of the publisher's site. Add a source only after checking that
// it exists; never cite a page that was not opened. Bump `updated` when a tool's text or logic changes.

export interface Source { label: string; url: string }
export interface ToolMeta { updated: string; sources: Source[]; caution?: string }

const NHS = 'https://www.nhs.uk';
const S = {
  fertility: { label: 'NHS: Periods and fertility in the menstrual cycle', url: `${NHS}/conditions/periods/fertility-in-the-menstrual-cycle/` },
  nfp: { label: 'NHS: Natural family planning (fertility awareness)', url: `${NHS}/conditions/contraception/natural-family-planning/` },
  trying: { label: 'NHS: Trying to get pregnant', url: `${NHS}/pregnancy/trying-for-a-baby/trying-to-get-pregnant/` },
  pregTest: { label: 'NHS: Doing a pregnancy test', url: `${NHS}/pregnancy/trying-for-a-baby/doing-a-pregnancy-test/` },
  scans: { label: 'NHS: Ultrasound scans in pregnancy', url: `${NHS}/pregnancy/your-pregnancy-care/ultrasound-scans/` },
  screening: { label: 'NHS: Screening tests in pregnancy', url: `${NHS}/pregnancy/your-pregnancy-care/screening-tests/` },
  ec: { label: 'NHS: Emergency contraception', url: `${NHS}/conditions/contraception/emergency-contraception/` },
  missPill: { label: 'NHS: What to do if you miss a combined pill', url: `${NHS}/conditions/contraception/miss-combined-pill/` },
  combined: { label: 'NHS: Combined pill', url: `${NHS}/conditions/contraception/combined-contraceptive-pill/` },
  afterBirth: { label: 'NHS: Sex and contraception after birth', url: `${NHS}/baby/support-and-services/sex-and-contraception-after-birth/` },
  whenContra: { label: 'NHS: When can I use contraception after having a baby?', url: `${NHS}/conditions/contraception/when-contraception-after-baby/` },
  early: { label: 'NHS: Early days after birth', url: `${NHS}/pregnancy/labour-and-birth/early-days/` },
  body: { label: 'NHS: Your body after the birth', url: `${NHS}/pregnancy/labour-and-birth/your-body/` },
  milk: { label: 'NHS: Storing breast milk', url: `${NHS}/best-start-in-life/baby/feeding-your-baby/breastfeeding/expressing-your-breast-milk/storing-breast-milk/` },
  meno: { label: 'NHS: Symptoms of menopause and perimenopause', url: `${NHS}/conditions/menopause-and-perimenopause/symptoms/` },
  menoWhat: { label: 'NHS: What are menopause and perimenopause?', url: `${NHS}/conditions/menopause-and-perimenopause/what-are-menopause-and-perimenopause/` },
  sickle: { label: 'NHS: Sickle cell disease', url: `${NHS}/conditions/sickle-cell-disease/` },
  sickleCauses: { label: 'NHS: Sickle cell disease, causes', url: `${NHS}/conditions/sickle-cell-disease/causes/` },
  anti_d: { label: 'Cambridge University Hospitals (NHS): RhD negative blood type, care in pregnancy', url: 'https://www.cuh.nhs.uk/patient-information/-guidance-on-the-use-of-routine-antenatal-anti-d-prophylaxis-raadp-and-postnatal-care-for-rhd-negative-women/' },
  hivCdc: { label: 'CDC: Getting tested for HIV', url: 'https://www.cdc.gov/hiv/testing/index.html' },
  hivWho: { label: 'WHO: HIV and AIDS fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/hiv-aids' },
  hivNhs: { label: 'NHS: HIV and AIDS', url: `${NHS}/conditions/hiv-and-aids/` },
  chlamydia: { label: 'NHS: Chlamydia', url: `${NHS}/conditions/chlamydia/` },
  gonorrhoea: { label: 'NHS: Gonorrhoea, diagnosis', url: `${NHS}/conditions/gonorrhoea/diagnosis/` },
  anaemiaWho: { label: 'WHO: Guideline on haemoglobin cutoffs to define anaemia', url: 'https://www.who.int/publications/i/item/9789240088542' },
  anaemiaTopic: { label: 'WHO: Anaemia', url: 'https://www.who.int/health-topics/anaemia' },
  ida: { label: 'NHS: Iron deficiency anaemia', url: `${NHS}/conditions/iron-deficiency-anaemia/` },
  diabetes: { label: 'American Diabetes Association: Diabetes diagnosis and tests', url: 'https://diabetes.org/about-diabetes/diagnosis' },
  typhoid: { label: 'WHO: Typhoid fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/typhoid' },
  vaccWho: { label: 'WHO: Recommendations for routine immunization, summary tables', url: 'https://www.who.int/teams/immunization-vaccines-and-biologicals/policies/who-recommendations-for-routine-immunization---summary-tables' },
  vaccCdc: { label: 'CDC: Child and adolescent immunization schedule by age', url: 'https://www.cdc.gov/vaccines/hcp/imz-schedules/child-adolescent-age.html' },
  weight: { label: 'ACOG: How much weight should I gain during pregnancy?', url: 'https://www.acog.org/womens-health/experts-and-stories/ask-acog/how-much-weight-should-i-gain-during-pregnancy' },
  lhHome: { label: 'MedlinePlus (US National Library of Medicine): Ovulation home test', url: 'https://medlineplus.gov/ency/article/007062.htm' },
  twinWeight: { label: 'MSD Manual: Guidelines for weight gain during pregnancy (IOM 2009 and ACOG Committee Opinion 548)', url: 'https://www.msdmanuals.com/professional/multimedia/table/guidelines-for-weight-gain-during-pregnancy' },
  edd: { label: 'StatPearls (NCBI Bookshelf): Estimated date of delivery', url: 'https://www.ncbi.nlm.nih.gov/books/NBK536986/' },
  corrected: { label: 'HealthyChildren.org (AAP): Corrected age for preemies', url: 'https://www.healthychildren.org/English/ages-stages/baby/preemie/Pages/Corrected-Age-For-Preemies.aspx' },
} satisfies Record<string, Source>;

const UPDATED = '2026-12-09';
const meta = (sources: Source[], caution?: string): ToolMeta => ({ updated: UPDATED, sources, ...(caution ? { caution } : {}) });

export const TOOL_META: Record<string, ToolMeta> = {
  'period-calculator': meta([S.fertility, S.nfp]),
  'ovulation-calculator': meta([S.fertility, S.trying, S.nfp], 'Fertile-day estimates are not a safe way to prevent pregnancy. If you want to avoid pregnancy, use a reliable contraceptive method.'),
  'due-date-calculator': meta([S.scans, S.screening]),
  'cycle-day-calculator': meta([S.fertility, S.nfp]),
  'safe-period-calculator': meta([S.nfp, S.fertility], 'This is not a reliable way to prevent pregnancy. Cycles vary and sperm can live for days. If avoiding pregnancy matters, use a reliable contraceptive method and ask a clinician or pharmacist.'),
  'bbt-ovulation-checker': meta([S.nfp, S.fertility]),
  'lh-surge-ovulation-calculator': meta([S.fertility, S.trying]),
  'conception-date-calculator': meta([S.fertility, S.scans]),
  'irregular-cycle-predictor': meta([S.fertility, S.nfp], 'This estimate cannot be used to avoid pregnancy. Irregular periods that change suddenly are worth discussing with a clinician.'),
  'implantation-bleeding-vs-period': meta([S.pregTest, S.fertility], 'Heavy bleeding, severe or one-sided pain, dizziness or fainting need urgent medical care, whatever this quiz suggests. Only a pregnancy test can show whether you are pregnant.'),
  'pregnancy-test-timing': meta([S.pregTest, S.fertility], 'Severe or one-sided lower belly pain, heavy bleeding, or fainting with a positive test or possible pregnancy needs urgent care.'),
  'pregnancy-weeks-to-months': meta([S.scans, S.screening]),
  'pregnancy-countdown': meta([S.scans, S.screening]),
  'ivf-due-date-calculator': meta([S.edd, S.scans], 'Use the due date your fertility clinic or care team gives you. This tool is an estimate from the standard embryo-age offsets.'),
  'pregnancy-weight-gain-calculator': meta([S.weight]),
  'pregnancy-calorie-water-calculator': meta([S.weight]),
  'baby-gender-chart': meta([S.scans, S.screening], 'This chart is folklore for fun. It cannot predict your baby’s sex. Only a scan or a clinical test can show it.'),
  'genotype-compatibility': meta([S.sickle, S.sickleCauses], 'Your genotype should come from a laboratory test. Consider speaking to a doctor or genetic counsellor before making family-planning decisions.'),
  'blood-group-rh-pregnancy': meta([S.anti_d, S.screening], 'If you are Rh negative, tell your midwife or doctor about any bleeding or injury in pregnancy.'),
  'corrected-age-calculator': meta([S.corrected]),
  'vaccination-schedule': meta([S.vaccWho, S.vaccCdc], 'Schedules differ between countries. Follow your child’s vaccination card and your local health service.'),
  'breast-milk-storage-guide': meta([S.milk]),
  'lochia-postpartum-bleeding-timeline': meta([S.early, S.body], 'Soaking a pad every hour, large clots, fever, foul-smelling discharge, severe pain or dizziness after birth need urgent medical care.'),
  'period-return-timeline': meta([S.afterBirth, S.whenContra, S.fertility], 'You can become pregnant before your first period returns. Use contraception if you want to avoid pregnancy.'),
  'lam-postpartum-fertility': meta([S.afterBirth, S.whenContra], 'LAM works only when all three conditions are met and only for the first six months. Ask a clinician about backup contraception.'),
  'missed-pill-calculator': meta([S.missPill, S.combined], 'If you had sex without a condom after a missed pill, ask a pharmacist or clinic about emergency contraception the same day.'),
  'emergency-contraception-window': meta([S.ec], 'Time matters. If you had unprotected sex in the last five days, speak to a pharmacist or sexual health clinic today. Do not wait.'),
  'sti-hiv-window-period': meta([S.hivCdc, S.hivWho, S.hivNhs, S.chlamydia, S.gonorrhoea], 'If you may have been exposed to HIV in the last 72 hours, go to an emergency department or sexual health clinic now and ask about PEP. A negative test inside the window is not final.'),
  'widal-test-explainer': meta([S.typhoid], 'The Widal test cannot confirm or rule out typhoid. See a clinician for fever lasting more than three days, and do not start antibiotics on your own.'),
  'lab-reference-ranges': meta([S.anaemiaWho, S.anaemiaTopic, S.ida, S.diabetes], 'Your own laboratory’s reference range and your clinician’s judgement come first. One result outside a range is not a diagnosis.'),
  'perimenopause-symptom-checker': meta([S.meno, S.menoWhat], 'This checker does not diagnose perimenopause. Heavy bleeding, bleeding between periods or after sex, or a sudden change should be checked by a clinician.'),
};

export const toolMeta = (id: string): ToolMeta | undefined => TOOL_META[id];
