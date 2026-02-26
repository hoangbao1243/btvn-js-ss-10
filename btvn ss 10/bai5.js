let teamHistory = [
    {
        name: "Messi",
        position: "Forward",
        nationality: "Argentina",
        seasons: {
            "2021-2022": { matches: 30, goals: 20, assists: 10, yellowCards: 2 },
            "2022-2023": { matches: 32, goals: 19, assists: 16, yellowCards: 1 },
            "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 3 }
        }
    },
    {
        name: "Ronaldo",
        position: "Forward",
        nationality: "Portugal",
        seasons: {
            "2021-2022": { matches: 28, goals: 18, assists: 5, yellowCards: 4 }
        }
    }
];
function generatePlayerSeasonReport(playerName, teamHistory) {
    let player = teamHistory.find(p => p.name === playerName);
    if (!player) {
        return "Không tìm thấy cầu thủ " + playerName;
    }
    let totalMatches = 0;
    let totalGoals = 0;
    let totalAssists = 0;
    let totalYellowCards = 0;

    let bestSeason = null;
    let bestSeasonName = "";

    for (let season in player.seasons) {
        let data = player.seasons[season];

        totalMatches += data.matches;
        totalGoals += data.goals;
        totalAssists += data.assists;
        totalYellowCards += data.yellowCards;

        if (
            !bestSeason ||
            data.goals > bestSeason.goals ||
            (data.goals === bestSeason.goals && data.assists > bestSeason.assists)
        ) {
            bestSeason = data;
            bestSeasonName = season;
        }
    }
    let report = {
        name: player.name,
        position: player.position,
        nationality: player.nationality,
        careerStats: {
            totalMatches: totalMatches,
            totalGoals: totalGoals,
            totalAssists: totalAssists,
            totalYellowCards: totalYellowCards,
            averageGoalsPerMatch: Number((totalGoals / totalMatches).toFixed(2)),
            averageAssistsPerMatch: Number((totalAssists / totalMatches).toFixed(2)),
            bestSeason: {
                season: bestSeasonName,
                goals: bestSeason.goals,
                assists: bestSeason.assists
            }
        }
    };

    return report;
}
console.log(generatePlayerSeasonReport("Messi", teamHistory));