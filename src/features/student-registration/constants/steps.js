import { GraduationCap, UserPlus, FileText, ShieldCheck } from 'lucide-react';

export const STEPS = [
  {
    id: 1,
    key: 'program',
    labelKey: 'registration.steps.program',
    icon: GraduationCap,
  },
  {
    id: 2,
    key: 'details',
    labelKey: 'registration.steps.details',
    icon: UserPlus,
  },
  {
    id: 3,
    key: 'documents',
    labelKey: 'registration.steps.documents',
    icon: FileText,
  },
  {
    id: 4,
    key: 'verify',
    labelKey: 'registration.steps.verification',
    icon: ShieldCheck,
  },
];

export const levelOptions = [
  {
    id: 1,
    name: 'Kindergarten',
    titleKey: 'registration.levels.kindergarten.title',
    descriptionKey: 'registration.levels.kindergarten.description',
    image: '/assets/images/register-kg.png',
    tone: 'orange',
  },
  {
    id: 2,
    name: 'Elementary',
    titleKey: 'registration.levels.elementary.title',
    descriptionKey: 'registration.levels.elementary.description',
    image: '/assets/images/register-elementry.png',
    tone: 'blue',
  },
];

export const gradesByLevel = {
  Kindergarten: [
    {
      id: 1,
      level_id: 1,
      name: 'KG1',
      labelKey: 'registration.grades.kg1',
      order: 1,
    },
    {
      id: 2,
      level_id: 1,
      name: 'KG2',
      labelKey: 'registration.grades.kg2',
      order: 2,
    },
  ],
  Elementary: [
    {
      id: 3,
      level_id: 2,
      name: 'Grade 1',
      labelKey: 'registration.grades.grade1',
      order: 1,
    },
    {
      id: 4,
      level_id: 2,
      name: 'Grade 2',
      labelKey: 'registration.grades.grade2',
      order: 2,
    },
    {
      id: 5,
      level_id: 2,
      name: 'Grade 3',
      labelKey: 'registration.grades.grade3',
      order: 3,
    },
    {
      id: 6,
      level_id: 2,
      name: 'Grade 4',
      labelKey: 'registration.grades.grade4',
      order: 4,
    },
    {
      id: 7,
      level_id: 2,
      name: 'Grade 5',
      labelKey: 'registration.grades.grade5',
      order: 5,
    },
    {
      id: 8,
      level_id: 2,
      name: 'Grade 6',
      labelKey: 'registration.grades.grade6',
      order: 6,
    },
  ],
};

export const genderOptions = [
  {
    value: 'male',
    labelKey: 'registration.options.male',
  },
  {
    value: 'female',
    labelKey: 'registration.options.female',
  },
];
