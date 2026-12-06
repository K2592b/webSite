// 選手情報
const players = [
    { id: 1, name: "PLAYER 01", image: "player01.png" },
    { id: 2, name: "PLAYER 02", image: "player02.png" },
    { id: 3, name: "PLAYER 03", image: "player03.png" },
    { id: 4, name: "PLAYER 04", image: "player04.png" },
    { id: 5, name: "PLAYER 05", image: "player05.png" },
    { id: 6, name: "PLAYER 06", image: "player06.png" },
    { id: 7, name: "PLAYER 07", image: "player07.png" },
    { id: 8, name: "PLAYER 08", image: "player08.png" },
    { id: 9, name: "PLAYER 09", image: "player09.png" },
    { id: 10, name: "PLAYER 10", image: "player10.png" },
    { id: 11, name: "PLAYER 11", image: "player11.png" },
    { id: 12, name: "PLAYER 12", image: "player12.png" },
];

// 選手一覧を取得
const playerList = document.getElementById("player-list");

// 4人ずつグループ化
for (let i = 0; i < players.length; i += 4) {

    // 1段分の領域を作成
    const row = document.createElement("div");
    row.className = "player-row";

    // 4人分の選手を取得
    const rowPlayers = players.slice(i, i + 4);

    rowPlayers.forEach(player => {

        const button = document.createElement("button");

        button.className = "player-hotspot";

        button.dataset.player = player.id;

        button.innerHTML = `
            <img src="images/players/${player.image}"
                 alt="${player.name}">

            <span>${player.name}</span>
        `;

        // クリックすると個別紹介ページへ
        button.addEventListener("click", () => {
            openPlayer(player.id);
        });

        row.appendChild(button);

    });

    // 1段分を一覧に追加
    playerList.appendChild(row);
}

// 個別紹介ページへ移動
function openPlayer(id) {
    location.href = `player.html?id=${id}`;
}