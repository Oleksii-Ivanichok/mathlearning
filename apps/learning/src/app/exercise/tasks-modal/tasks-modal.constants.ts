export const SEARCH_FILTERS: {
  name: string;
  key: string;
}[] = [
  { name: $localize`:@@searchFilterLanguage:Language`, key: 'language' },
  { name: $localize`:@@searchFilterInstitution:Institution`, key: 'institution' },
  { name: $localize`:@@searchFilterDiscipline:Discipline`, key: 'discipline' },
  {
    name: $localize`:@@searchFilterStudyingYear:Studying year`,
    key: 'studying_year',
  },
  { name: $localize`:@@searchFilterBook:Book`, key: 'book_title' },
  {
    name: $localize`:@@searchFilterComplexityLevel:Complexity level`,
    key: 'complexity_level',
  },
  { name: $localize`:@@searchFilterLectureTask:Lecture task`, key: 'lecture_task' },
  { name: $localize`:@@searchFilterChapter:Chapter`, key: 'chapter' },
  { name: $localize`:@@searchFilterSection:Section`, key: 'section' },
  { name: $localize`:@@searchFilterLearningMaterialNumber:Learning material number`, key: 'learning_material_number' },
  {
    name: $localize`:@@searchFilterLearningMaterialTitle:Learning Material Title`,
    key: 'learning_material_title',
  },
];
