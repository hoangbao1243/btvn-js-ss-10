let players = [
    { name: "Messi", years: 18, salary: 100 },
    { name: "Ronaldo", years: 20, salary: 95 },
    { name: "Modric", years: 22, salary: 70 },
    { name: "Neymar", years: 12, salary: 85 },
    { name: "Mbappe", years: 6, salary: 80 }
];
function analyzeSalary(minYears, teamPlayers) {
    let filtered = teamPlayers.filter(player => player.years >= minYears);
    if (filtered.length === 0) {
        return {
        totalSalary: 0,
        highestPaid: null,
        lowestPaid: null
        };
    }
let totalSalary = filtered.reduce((sum, player) => sum + player.salary, 0);
let highestPaid = filtered.reduce((max, player) =>
     player.salary > max.salary ? player : max
    );
let lowestPaid = filtered.reduce((min, player) =>
    player.salary < min.salary ? player : min
    );
    return {
     totalSalary: totalSalary,
     highestPaid: highestPaid,
    lowestPaid: lowestPaid
    };
}
console.log(analyzeSalary(10, players));
console.log(analyzeSalary(30, players));