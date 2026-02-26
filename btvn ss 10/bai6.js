let players = [
    { name: "Messi", goals: 25, assists: 15, matches: 34, yellowCards: 4 },
    { name: "Ronaldo", goals: 30, assists: 10, matches: 38, yellowCards: 3 },
    { name: "Neymar", goals: 18, assists: 20, matches: 32, yellowCards: 4 },
    { name: "Mbappe", goals: 28, assists: 7, matches: 25, yellowCards: 2 }
];

function generateRankingReport(minMatches, players) {

    let filtered = players
        .map((player, index) => ({ ...player, originalIndex: index }))
        .filter(player => player.matches >= minMatches)
        .map(player => {

            let performanceScore = (player.goals + player.assists) / player.matches;
            performanceScore = Number(performanceScore.toFixed(2));
            return {
            ...player,
            performanceScore,
            efficiencyScore
            };
        });
    let ranking = filtered.sort((a, b) => {
        if (b.efficiencyScore !== a.efficiencyScore) {
         return b.efficiencyScore - a.efficiencyScore;
        }
        return a.originalIndex - b.originalIndex;
    });
    console.log("XẾP HẠNG ĐỘI BÓNG (từ minMatches trở lên)\n");
    ranking.forEach((player, index) => {
    console.log(
    `${index + 1}. ${player.name} - Efficiency: ${player.efficiencyScore} | Performance: ${player.performanceScore} | Goals: ${player.goals}`
        );
    });
    console.log("\nTổng số cầu thủ xếp hạng:", ranking.length);
    if (ranking.length > 0) {
        console.log("Cầu thủ xuất sắc nhất:", ranking[0].name);
        let top3 = ranking.slice(0, 3);
        let avgEfficiency = top3.reduce((sum, p) => sum + p.efficiencyScore, 0) / top3.length;
        console.log("Trung bình efficiency top 3:", Number(avgEfficiency.toFixed(2)));
    }
generateRankingReport(30, players);