
// 選手データ
const players = [
    {
        id: 1,
        name: "PLAYER 01",
        description: `<strong>「命躍」と書いて、アライブと読む。</strong>
        作品の主人公は先住民族。自給自足の生活をし、祈りを捧げ、時に仲間と共に敵と戦う、こうした彼らの命が躍動するシーンを表現し、生き抜くエネルギーを伝えたいという思いで、このテーマを選んだ。民族の生き抜く姿は、メンバーが全てのエネルギーをダンスに注いで踊る姿と重なっている。「踊る」私たちの命も「躍る」と考えて、テーマの二重性を表している`,
        profileImage: "images/videos/player01/image01.jpg",

        sections: [
            {
                title: "ドクンドクン。",
                text: `<strong>民族の鼓動を表現している。両端48人の絡み合う腕は、
                        心臓の脈で、血液が流れるイメージで動きを作った。音
                        と共に脈拍がどんどん早くなり、民族のエネルギーが湧き
                        上がってくる。「何が始まるんだろう」という期待感がお
                        客さんからも湧き上がるような冒頭シーンにした。</strong>
                        `,
                type: "video",
                src: "images/videos/player01/video01.mp4",
                side: "right"
            },
            {
                title: "見えない獲物を追って。",
                text: `<strong>民族の狩を描く上で、狩人と獲物の関係をどう表すかに悩
                        んだ。獲物役を出した方がシーンが伝わりやすいんじゃな
                        いか?小道具や衣装を使って獲物役を作らずに、ダンスを
                        使って表現できた方が面白いんじゃないか?いろんな意見
                        が出た中で、「騎馬」を使ってお客さんに狩りを連想させる
                        案にまとまった。颯爽と走る「騎馬」が獲物を追いかけているように見せるという工夫が詰まった部分だ。</strong>
                        `,
                type: "video",
                src: "images/videos/player01/video02.mp4",
                side: "left"
            },
            {
                title: "エネルギーの詰まったユニゾン。",
                text: `<strong>1番の見どころは、何日間もかけて踊り込んだラストのユ
                    ニゾン。ダンスと構成の二つからエネルギーや情熱が伝わ
                    るようにしている。構成は小さくまとまったところから最
                    初の4カウントでブワッと広がり、力強さを伝える。ダン
                    スは、振付のタイミング、高低差、ジャンプの到達点な
                    どを動画をコマ送りにしながら、揃えて極めた。この圧
                    倒的なシンクロ率でパワーを伝えている。</strong>
                    `,
                type: "video",
                src:[   "images/videos/player01/video03.mp4",
                        "images/videos/player01/video04.mp4"
                    ],
                side: "right"
            }
        ]
    },

    {
        id: 2,
        name: "PLAYER 02",
        description: "2人目の選手のプロフィール紹介文です。",
        profileImage: "images/players/player02.png",

        sections: [
            {
                title: "PERFORMANCE",
                text: "2人目の選手のパフォーマンス紹介です。",
                type: "video",
                src: "videos/player02/dance01.mp4",
                side: "right"
            }
        ]
    },

    {
        id: 3,
        name: "PLAYER 03",
        description: "3人目の選手のプロフィール紹介文です。",
        profileImage: "images/players/player03.png",

        sections: [
            {
                title: "PERFORMANCE",
                text: "3人目の選手のパフォーマンス紹介です。",
                type: "video",
                src: "videos/player03/dance01.mp4",
                side: "left"
            }
        ]
    }
];


// URLから選手番号を取得
const params = new URLSearchParams(location.search);
const id = Number(params.get("id"));

// 該当する選手を探す
const player = players.find(p => p.id === id);


// 選手情報を表示
if (player) {

    // 選手名・番号
    document.getElementById("player-name").textContent = player.name;
    document.getElementById("player-number").textContent
        = "PLAYER NO. " + player.id;

    // 基本プロフィール
    const profile = document.getElementById("player-profile");

    profile.innerHTML = `
        <div class="profile-row">
            <div class="profile-text">
                <p>${player.description}</p>
            </div>

            <div class="profile-media">
                <img src="${player.profileImage}" alt="${player.name}">
            </div>
        </div>
    `;


    // 追加紹介セクション
    const sections = document.getElementById("player-sections");

    player.sections.forEach(section => {

        const sectionElement = document.createElement("div");

        sectionElement.className = `player-section ${section.side}`;

        let mediaHTML = "";

        // srcが配列ならそのまま使用、文字列なら配列に変換
        const mediaSources = Array.isArray(section.src)
            ? section.src
            : [section.src];

        if (section.type === "video") {

            mediaHTML = mediaSources.map(src => `
                <video controls preload="metadata" playsinline>
                    <source src="${src}" type="video/mp4">
                    お使いのブラウザは動画に対応していません。
                </video>
            `).join("");

        } else if (section.type === "image") {

            mediaHTML = mediaSources.map(src => `
                <img src="${src}" alt="${section.title}">
                `).join("");

        }

        sectionElement.innerHTML = `
            <div class="section-text">
                <h3>${section.title}</h3>
                <p>${section.text}</p>
            </div>

            <div class="section-media">
                ${mediaHTML}
            </div>
        `;

        sections.appendChild(sectionElement);

    });

} else {

    document.getElementById("player-name").textContent
        = "選手が見つかりません";

    document.getElementById("player-description")?.remove();

    document.getElementById("player-number").textContent
        = "選手番号を確認してください。";

}
