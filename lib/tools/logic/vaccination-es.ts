// Spanish text for the vaccination schedule, keyed by the English strings in vaccination.ts.
// Anything missing falls back to the English string.

export const VACCINE_ES: Record<string, string> = {
  'BCG': 'BCG',
  'Hepatitis B': 'Hepatitis B',
  'Oral polio (OPV)': 'Polio oral (OPV)',
  'DTP-HepB-Hib (pentavalent)': 'DTP-HepB-Hib (pentavalente)',
  'Pneumococcal (PCV)': 'Neumococo (PCV)',
  'Rotavirus': 'Rotavirus',
  'Inactivated polio (IPV)': 'Polio inactivada (IPV)',
  'Malaria vaccine': 'Vacuna contra la malaria',
  'Vitamin A': 'Vitamina A',
  'Measles-rubella': 'Sarampión-rubéola',
  'Yellow fever': 'Fiebre amarilla',
  'DTP-containing booster': 'Refuerzo con DTP',
  'DTP or Td booster': 'Refuerzo DTP o Td',
  'HPV': 'VPH',
  'Td booster': 'Refuerzo Td',
  'DTaP': 'DTPa',
  'Hib': 'Hib',
  'MMR': 'Triple vírica (SRP)',
  'Varicella': 'Varicela',
  'Hepatitis A': 'Hepatitis A',
  'Tdap': 'Tdpa',
  'Meningococcal (MenACWY)': 'Meningococo (MenACWY)',
};

export const DOSE_ES: Record<string, string> = {
  'Single dose': 'Dosis única',
  'Birth dose': 'Dosis al nacer',
  'Birth dose (OPV0)': 'Dosis al nacer (OPV0)',
  'Dose 1': 'Dosis 1',
  'Dose 2': 'Dosis 2',
  'Dose 3': 'Dosis 3',
  'Dose 4': 'Dosis 4',
  'Dose 5': 'Dosis 5',
  'Supplement': 'Suplemento',
  'Booster': 'Refuerzo',
  '1 or 2 doses': '1 o 2 dosis',
};

export const PROTECTS_ES: Record<string, string> = {
  'Severe tuberculosis in children': 'Tuberculosis grave en niños',
  'Hepatitis B': 'Hepatitis B',
  'Polio': 'Poliomielitis',
  'Diphtheria, tetanus, whooping cough, hepatitis B, Hib': 'Difteria, tétanos, tos ferina, hepatitis B y Hib',
  'Pneumococcal pneumonia and meningitis': 'Neumonía y meningitis por neumococo',
  'Severe diarrhoea from rotavirus': 'Diarrea grave por rotavirus',
  'Malaria': 'Malaria',
  'Vitamin A deficiency': 'Déficit de vitamina A',
  'Measles and rubella': 'Sarampión y rubéola',
  'Yellow fever': 'Fiebre amarilla',
  'Diphtheria, tetanus, whooping cough': 'Difteria, tétanos y tos ferina',
  'Diphtheria and tetanus': 'Difteria y tétanos',
  'Cervical and other cancers caused by HPV': 'Cáncer de cuello uterino y otros cánceres causados por el VPH',
  'Tetanus and diphtheria': 'Tétanos y difteria',
  'Haemophilus influenzae type b (meningitis, pneumonia)': 'Haemophilus influenzae tipo b (meningitis, neumonía)',
  'Pneumococcal disease': 'Enfermedad neumocócica',
  'Haemophilus influenzae type b': 'Haemophilus influenzae tipo b',
  'Measles, mumps, rubella': 'Sarampión, paperas y rubéola',
  'Chickenpox': 'Varicela',
  'Hepatitis A': 'Hepatitis A',
  'Tetanus, diphtheria, whooping cough': 'Tétanos, difteria y tos ferina',
  'Cancers caused by HPV': 'Cánceres causados por el VPH',
  'Meningococcal disease': 'Enfermedad meningocócica',
};

export const REGIONAL_ES: Record<string, string> = {
  'Where oral polio vaccine is used': 'Donde se usa la vacuna oral contra la polio',
  'Where malaria is common and the vaccine is offered': 'Donde la malaria es frecuente y se ofrece la vacuna',
  'Where vitamin A deficiency is common': 'Donde el déficit de vitamina A es frecuente',
  'Countries where yellow fever occurs': 'Países donde existe la fiebre amarilla',
  'Offered to girls in most countries; some include boys': 'Se ofrece a las niñas en la mayoría de los países; algunos incluyen a los niños',
};

export const NOTE_ES: Record<string, string> = {
  'As soon as possible after birth.': 'Lo antes posible tras el nacimiento.',
  'Ideally within 24 hours of birth.': 'Idealmente en las primeras 24 horas de vida.',
  'Some rotavirus vaccines need a third dose at 14 weeks.': 'Algunas vacunas contra el rotavirus necesitan una tercera dosis a las 14 semanas.',
  'Usually 12 to 18 months after dose 3.': 'Normalmente de 12 a 18 meses después de la dosis 3.',
  'Within 24 hours of birth when the baby is well.': 'En las primeras 24 horas de vida si el bebé está bien.',
  'Only for brands that use three doses.': 'Solo para las marcas que usan tres dosis.',
  'At least 6 months after dose 1.': 'Al menos 6 meses después de la dosis 1.',
  'Can start from age 9. Younger starters need two doses, 6 to 12 months apart.': 'Puede empezar desde los 9 años. Quien empieza antes necesita dos dosis, separadas de 6 a 12 meses.',
};

export const LABEL_ES: Record<string, string> = {
  who: 'Calendario rutinario de la OMS (6, 10 y 14 semanas)',
  cdc: 'Calendario estilo CDC de EE. UU. (2, 4 y 6 meses)',
};

export const SOURCE_ES: Record<string, string> = {
  who: 'Simplificado a partir de las recomendaciones de inmunización sistemática de la Organización Mundial de la Salud. Cada país lo adapta, así que las edades y las vacunas varían.',
  cdc: 'Simplificado a partir del calendario infantil y adolescente de los Centros para el Control y la Prevención de Enfermedades de EE. UU. (CDC). Lo actualizan con frecuencia, así que consulta la versión vigente.',
};

export const FOOTNOTES_ES: Record<string, string[]> = {
  who: [
    'Cuando el calendario indica dos o tres dosis separadas por unas semanas, el momento real depende de cuándo se puso la dosis anterior. Una dosis tardía se sigue poniendo; pregunta en tu centro de salud por la pauta de recuperación.',
    'Algunos países ponen una segunda dosis de IPV hacia los 9 meses o usan un número distinto de dosis de las vacunas contra el neumococo y el rotavirus.',
    'La vitamina A es un suplemento, no una vacuna. Donde se recomienda, se repite cada 4 a 6 meses hasta los 5 años.',
  ],
  cdc: [
    'La vacuna de la gripe se recomienda cada año desde los 6 meses (dos dosis la primera temporada). La protección frente a la COVID-19 y al VRS sigue las recomendaciones nacionales vigentes.',
    'Algunas marcas necesitan un número distinto de dosis (por ejemplo, rotavirus y Hib), así que tu centro de salud puede omitir alguna dosis de las que aparecen aquí.',
    'Cuando dos dosis se separan por un intervalo fijo (como en la hepatitis A), la segunda depende de cuándo se puso la primera.',
  ],
};
