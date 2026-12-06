const studentGrade = 75;
const attendance = 85;

const isPassed = studentGrade >= 50;
const isEligible = attendance >= 75;

console.log(isPassed && isEligible); 
const hasCertificate = false;
const hasExperience = true;

console.log(hasCertificate || hasExperience);
console.log(Boolean(0)); 
console.log(Boolean(1));
console.log(Boolean(""));
console.log(Boolean("Hello"));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean("false"));
const userName = "";

const displayName = userName || "Guest";

console.log(displayName);
