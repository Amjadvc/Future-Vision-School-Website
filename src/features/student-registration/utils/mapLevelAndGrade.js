import { gradesByLevel, levelOptions } from '../constants/steps';

export function getLevelId(levelName) {
  return levelOptions.find((level) => level.name === levelName)?.id || '';
}

export function getGradeId(levelName, gradeName) {
  const grades = gradesByLevel[levelName] || [];
  return grades.find((grade) => grade.name === gradeName)?.id || '';
}
