function getGrade (s1, s2, s3) {
  const a = (s1 + s2 + s3)/3
  if (a >= 90) return 'A'
  if (a <= 90 && a >= 80) return 'B'
  if (a <= 80 && a >= 70) return 'C'
  if (a <= 70 && a >= 60) return 'D'
  if (a <= 60) return 'F'
}