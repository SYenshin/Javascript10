const employees = [
  {
    id: 1,
    name: 'John Smith',
    age: 28,
    department: 'IT',
    isActive: true,
    skills: ['JavaScript', 'React', 'Node.js'],
    salary: 3500,
    experience: 5,
  },
  {
    id: 2,
    name: 'Anna Brown',
    age: 24,
    department: 'Marketing',
    isActive: true,
    skills: ['SEO', 'Content Marketing'],
    salary: 2200,
    experience: 2,
  },
  {
    id: 3,
    name: 'Michael Wilson',
    age: 32,
    department: 'IT',
    isActive: false,
    skills: ['Python', 'SQL', 'Docker'],
    salary: 4200,
    experience: 8,
  },
  {
    id: 4,
    name: 'Sophia Davis',
    age: 27,
    department: 'Design',
    isActive: true,
    skills: ['Figma', 'Photoshop', 'Illustrator'],
    salary: 2800,
    experience: 4,
  },
  {
    id: 5,
    name: 'James Taylor',
    age: 35,
    department: 'Finance',
    isActive: true,
    skills: ['Excel', 'Accounting'],
    salary: 3900,
    experience: 10,
  },
  {
    id: 6,
    name: 'Emily Clark',
    age: 23,
    department: 'IT',
    isActive: false,
    skills: ['HTML', 'CSS', 'JavaScript'],
    salary: 1800,
    experience: 1,
  },
  {
    id: 7,
    name: 'Daniel White',
    age: 30,
    department: 'Marketing',
    isActive: true,
    skills: ['SEO', 'Google Ads', 'Analytics'],
    salary: 3100,
    experience: 6,
  },
  {
    id: 8,
    name: 'Olivia Martin',
    age: 26,
    department: 'Design',
    isActive: true,
    skills: ['Figma', 'UI Design'],
    salary: 2600,
    experience: 3,
  },
];
// -------------------1. Перевірка умов (every() та some())-------------------------------
const chackAge = employees.every(({ age }) => age > 20);
console.log(chackAge);
const chackSalary = employees.some(({ salary }) => salary > 4000);
console.log(chackSalary);
const chackSkills = employees.every(({ skills }) => skills.length >= 1);
console.log(chackSkills);
const chackIsActive = employees.some(
  ({ isActive, experience }) => !isActive && experience > 5
);
console.log(chackIsActive);
// -------------------2. Робота з масивами (flatMap() та flat())-------------------------------
const arraySkils = employees.flatMap(({ skills }) => skills);
console.log(arraySkils);
const arrayMapJoin = employees.map(({ skills }) => skills.join(','));
console.log(arrayMapJoin);
const skillsFlat = employees.map(({ skills }) => skills).flat();
console.log(skillsFlat);
// -------------------3. Пошук (findIndex())-------------------------------
const employeeIndex = employees.findIndex(employee => employee.salary > 3500);
console.log(employeeIndex);
const employeeIsActive = employees.findIndex(
  employee => employee.isActive === false
);
console.log(employeeIsActive);
const firstDesignEmployee = employees.findIndex(
  employee => employee.department === 'Design'
);
console.log(firstDesignEmployee);
// -------------------4. Сортування (toSorted())-------------------------------
const emloyeeByAge = employees.toSorted((a, b) => a.age - b.age);
console.log(emloyeeByAge);
const emloyeeBySalary = employees.toSorted((a, b) => b.salary - a.salary);
console.log(emloyeeBySalary);
const emloyeeByName = employees.toSorted((a, b) =>
  a.name.localeCompare(b.name)
);
console.log(emloyeeByName);
const employeeSortByExp = employees.toSorted(
  (a, b) => a.experience - b.experience
);
console.log(employeeSortByExp);
// -------------------5. Обчислення (reduce())-------------------------------
const totalSalary = employees.reduce((acc, item) => {
  let total = acc + item.salary;
  return total;
}, 0);
console.log(totalSalary);
// -------------------6. Комбінування методів масивів-------------------------------
const arrayEmployee = employees
  .filter(({ isActive }) => isActive)
  .map(({ name }) => name)
  .toSorted((a, b) => a.localeCompare(b));
console.log(arrayEmployee);
const arrayEmployeeSortByIT = employees
  .filter(
    ({ department, experience }) => department === 'IT' && experience >= 3
  )
  .map(({ name }) => name)
  .toSorted((a, b) => a.localeCompare(b));
console.log(arrayEmployeeSortByIT);
const arrayEmployeeSkillsOfIT = employees
  .filter(({ department }) => department === 'IT')
  .map(({ skills }) => skills)
  .flat();
console.log(arrayEmployeeSkillsOfIT);
const totalSalarActiveEmloyees = employees
  .filter(({ isActive }) => isActive)
  .reduce((acc, item) => {
    let total = acc + item.salary;
    return total;
  }, 0);
console.log(totalSalarActiveEmloyees);
