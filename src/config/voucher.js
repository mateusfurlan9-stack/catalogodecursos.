export function voucherMessage(courseId) {
  const course = { 'manicure-pedicure': 'manicure', 'nail-designer': 'alongamento' }[courseId];
  return course
    ? `Vim validar meu bônus do curso de ${course} e saber como faço a matrícula.`
    : 'Vim validar meu bônus do curso e saber como faço a matrícula.';
}
