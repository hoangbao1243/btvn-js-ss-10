let players = {
    name: "De Bruyne",
    position: "Midfielder",
    goals: 8,
    assists: 25,
    matchesPlayed: 35
};
function addPerformanceScore(player) {
    let totalContribution = player.goals + player.assists;
    let performance = totalContribution / player.matchesPlayed;
    player.performancePerMatch = Number(performance.toFixed(2));
    player.isKeyPlayer = player.performancePerMatch >= 1.0;
    console.log(player);
}
addPerformanceScore(players);