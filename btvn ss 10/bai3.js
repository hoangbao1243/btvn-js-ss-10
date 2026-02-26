let players = [
    { name: "Messi", goals: 30 },
    { name: "Ronaldo", goals: 28 },
    { name: "Neymar", goals: 15 },
    { name: "Mbappe", goals: 13 }
];
function getFilteredTotalGoals(minGoals, teamPlayers) {
    return teamPlayers
        .filter(player => player.goals >= minGoals)
        .reduce((total, player) => total + player.goals, 0);
}
let result1 = getFilteredTotalGoals(5, players);
console.log("Tổng các bàn thắng của các cầu thủ đạt đủ chỉ tiêu là :", result1);
let result2 = getFilteredTotalGoals(50, players);
console.log("Tổng các bàn thắng của các cầu thủ đạt đủ chỉ tiêu là :", result2);