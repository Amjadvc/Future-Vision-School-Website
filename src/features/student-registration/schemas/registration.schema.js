import { isValidSyrianPhone } from '@/features/auth/utils/normalizeSyrianPhone';
import { z } from 'zod';

const ALLOWED_FILE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'application/pdf',
];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

function createFileSchema(t, requiredMessage) {
  return z
    .instanceof(File, { message: requiredMessage })
    .refine((file) => file.size > 0, {
      message: requiredMessage,
    })
    .refine((file) => ALLOWED_FILE_TYPES.includes(file.type), {
      message: t('registration.validation.validFileType'),
    })
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: t('registration.validation.maxFileSize'),
    });
}

function createOptionalFileSchema(t) {
  return z
    .union([z.instanceof(File), z.null(), z.undefined()])
    .superRefine((file, ctx) => {
      if (!file) return;

      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: t('registration.validation.validFileType'),
        });
      }

      if (file.size > MAX_FILE_SIZE) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: t('registration.validation.maxFileSize'),
        });
      }
    });
}

function parseDateOnly(value) {
  if (!value) return null;

  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function calculateAge(birthDate) {
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  const dayDiff = today.getDate() - birthDate.getDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age -= 1;
  }

  return age;
}

export const createRegistrationSchemas = (t) => {
  //===============programSchema===============
  const programSchema = z
    .object({
      level: z
        .string()
        .min(1, t('registration.validation.chooseLevel'))
        .refine(
          (value) => ['Kindergarten', 'Elementary'].includes(value),
          t('registration.validation.chooseLevel'),
        ),

      grade: z.string().min(1, t('registration.validation.chooseGrade')),

      first_name: z.string().min(2, t('registration.validation.firstNameMin')),

      last_name: z.string().min(2, t('registration.validation.lastNameMin')),

      birth_date: z
        .string()
        .min(1, t('registration.validation.birthDateRequired')),

      gender: z
        .string()
        .min(1, t('registration.validation.selectGender'))
        .refine(
          (value) => ['male', 'female'].includes(value),
          t('registration.validation.selectGender'),
        ),
    })
    .superRefine((data, ctx) => {
      const birthDate = parseDateOnly(data.birth_date);

      if (!birthDate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['birth_date'],
          message: t('registration.validation.invalidBirthDate'),
        });
        return;
      }

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (birthDate > today) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['birth_date'],
          message: t('registration.validation.birthDateNotFuture'),
        });
        return;
      }

      const year = birthDate.getFullYear();

      if (year < 2010) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['birth_date'],
          message: t('registration.validation.birthDateTooOld'),
        });
        return;
      }

      const age = calculateAge(birthDate);

      if (data.level === 'Kindergarten') {
        if (age < 3 || age > 6) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['birth_date'],
            message: t('registration.validation.invalidKgAge'),
          });
        }
      }

      if (data.level === 'Elementary') {
        if (age < 6 || age > 15) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['birth_date'],
            message: t('registration.validation.invalidElementaryAge'),
          });
        }
      }
    });
  //===============detailsSchema===============
  const detailsSchema = z.object({
    father_name: z
      .string()
      .trim()
      .min(2, t('registration.validation.fatherNameMin')),

    mother_name: z
      .string()
      .trim()
      .min(2, t('registration.validation.motherNameMin')),

    address: z.string().trim().min(5, t('registration.validation.addressMin')),

    phoneNumber: z
      .string()
      .trim()
      .min(1, t('registration.validation.enterPhone'))
      .refine(
        (value) => isValidSyrianPhone(value),
        t('registration.validation.validSyrianPhone'),
      ),
  });

  //===============documentsSchema===============
  const documentsSchema = z
    .object({
      level: z.string().optional(),
      grade: z.string().optional(),

      birth_certificate: z.union([
        createFileSchema(
          t,
          t('registration.validation.uploadBirthCertificate'),
        ),
        z.null(),
        z.undefined(),
      ]),

      family_book: z.union([
        createFileSchema(t, t('registration.validation.uploadFamilyBook')),
        z.null(),
        z.undefined(),
      ]),

      student_photo: z.union([
        createFileSchema(t, t('registration.validation.uploadStudentPhoto')),
        z.null(),
        z.undefined(),
      ]),

      last_class_certification: createOptionalFileSchema(t),
    })
    .superRefine((data, ctx) => {
      if (!data.birth_certificate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['birth_certificate'],
          message: t('registration.validation.uploadBirthCertificate'),
        });
      }

      if (!data.family_book) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['family_book'],
          message: t('registration.validation.uploadFamilyBook'),
        });
      }

      if (!data.student_photo) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['student_photo'],
          message: t('registration.validation.uploadStudentPhoto'),
        });
      }

      const requiresLastClassCertification =
        data.level === 'Elementary' &&
        ['Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'].includes(
          data.grade || '',
        );

      if (requiresLastClassCertification && !data.last_class_certification) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['last_class_certification'],
          message: t('registration.validation.uploadLastClassCertification'),
        });
      }
    });

  //===============phoneOnlySchema===============
  const phoneOnlySchema = z.object({
    email: z
      .string()
      .trim()
      .min(1, t('registration.validation.enterEmail'))
      .email(t('registration.validation.validEmail')),

    accept_marketing_email: z.boolean().optional(),
  });

  //===============otpOnlySchema===============
  const otpOnlySchema = z.object({
    otpCode: z
      .string()
      .trim()
      .regex(/^\d{6}$/, t('registration.validation.validOtp')),
  });

  return {
    programSchema,
    detailsSchema,
    documentsSchema,
    phoneOnlySchema,
    otpOnlySchema,
  };
};

export const defaultValues = {
  level: '',
  grade: '',
  first_name: '',
  last_name: '',
  birth_date: '',
  gender: '',
  father_name: '',
  mother_name: '',
  email: '',
  address: '',
  accept_marketing_email: false,
  birth_certificate: null,
  family_book: null,
  student_photo: null,
  last_class_certification: null,
  phoneNumber: '',
  otpCode: '',
  isAuthVerified: false,
};
