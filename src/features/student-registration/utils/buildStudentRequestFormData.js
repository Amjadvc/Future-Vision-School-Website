import { getLevelId, getGradeId } from './mapLevelAndGrade';

export function buildStudentRequestFormData(values) {
  const formData = new FormData();

  const levelId = getLevelId(values.level);
  const gradeId = getGradeId(values.level, values.grade);

  formData.append('level_id', String(levelId));
  formData.append('grade_id', String(gradeId));
  formData.append('first_name', values.first_name || '');
  formData.append('last_name', values.last_name || '');
  formData.append('birth_date', values.birth_date || '');
  formData.append('gender', values.gender || '');
  formData.append('address', values.address || '');
  formData.append('father_name', values.father_name || '');
  formData.append('mother_name', values.mother_name || '');

  const documents = [
    { type: 'birth_certificate', file: values.birth_certificate },
    { type: 'family_book', file: values.family_book },
    { type: 'student_photo', file: values.student_photo },
  ];

  if (values.last_class_certification) {
    documents.push({
      type: 'last_class_certification',
      file: values.last_class_certification,
    });
  }

  documents.forEach((doc, index) => {
    if (doc.file) {
      formData.append(`documents[${index}][type]`, doc.type);
      formData.append(`documents[${index}][file]`, doc.file);
    }
  });

  return formData;
}
