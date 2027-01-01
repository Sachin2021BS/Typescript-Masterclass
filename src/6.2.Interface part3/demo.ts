type Department = 'IT' | 'SALES' | 'BACKEND_TEAM'

interface Employee {
    id: number,
    name: string,
    department: Department
}

interface AutomationEngineer extends Employee{
    automationTools: string[],
    programmingLanguage: string[]
}

interface SalesTeam extends Employee {
    saleDate: string,
    budget: number
}

const engineer: AutomationEngineer = {
    id: 101,
    name: 'Sachin',
    department: 'IT',
    automationTools: ['Jenkis', 'Docker','GithubActions'],
    programmingLanguage: ['JS','TS', 'Java']
}

console.log(engineer);
console.log("-".repeat(20));

const saleGuy:SalesTeam = {
    id: 302,
    name: 'Raj',
    department: 'SALES',
    saleDate: '20-12-2026',
    budget: 100000
}

console.log(saleGuy);

