const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");

// VOICEVOXサーバーの設定
const VOICEVOX_HOST = "localhost";
const VOICEVOX_PORT = 50021;
const SPEAKER_ID = 2; // デフォルトスピーカー（0=つくよみちゃん、2=四国めたん等）

// 音声生成するセクション（詳細版）
const sections = [
  {
    id: "intro", // intro.wav
    text: "勝手なイメージなんだけど、目的が自己完結してる趣味って趣味っぽいと思うんだよね。交友関係とか金銭とか仕事とかなんかに繋がってたり、承認欲求とかに繋がってると、ふ～んって感じするけど、誰にもひけらかさないのに創作していて、共有したい相手だけに共有したり、自分で満足できるのって趣味って感じするわ。",
  },
  {
    id: "classification", // classification.wav
    text: "鉄平の発言に返答しようと思って考えてたら結構時間が経ってしまって話題があって、結構考えるレイヤーが深い話題だったのでノートにしてみた。①人付き合いの道具としての趣味。例えば昔でいうところの流行りの音楽を聴いたりして、仲間に入れてもらうための趣味だと思う。子供にとっては鬼滅を観たり、大人にとってもゴルフとかがそんな感じのように思う。確かに側面としては趣味要素が薄い。②マウントや承認欲求を得るための趣味。これは一部にいるが、めちゃくちゃ酒に詳しい、ファッションに詳しい、音楽に詳しい人だと思ったら「すごい」とか「承認欲求」とかが目的で、案外純粋にそこまで好きじゃなかったり目的そのものが歪つな奴がいる。学生時代にバンドやブレイクダンスをやる奥にもわりといて、ある時点でピタッと辞める奴が多い印象。スマホゲームの課金ユーザーにも多い。③閉じた趣味。多分鉄平が言う廣瀬の趣味がこれだとは思う。別に周りがどうとか関係なく、ただ自分が気になったり好きなものを追求していく感じ。廣瀬は色々手をつけるので、手広いタイプでもあるが、閉じた趣味に近いものを浅く広く手掛けてる印象。俺にとってのぬいぐるみ趣味みたいなもん。",
  },
  {
    id: "evolution", // evolution.wav
    text: "で、これで③が一番尊いとすれば終わってしまう話題だが、俺はここの結論がどうも出ずにわりと考え込んでしまった。というのも果たして閉じた趣味が一番良いという気が体感として湧かなかったということが要因である。なので、ここからは体感ベースに言語化するので論理的には破綻していることがでてくると思う。1、趣味に極めはじめると①人付き合いのための趣味も②マウントや承認欲求を得るための趣味も③閉じた趣味に変貌する。例えばモテたくてバンドを始めたらメジャーデビューしてしまったとかがこのパターンで、最初は憧れの世界の仲間になりたいからとか、誰かを見返すためにとかの動機で初めても、突き詰めていくとマニアックになったり誰もついてこれない領域になり、どんどん内省化していくので、結局③の閉じた趣味化してしまうと思う。俺も音楽やお笑いなんかは最初はあまり知らなくてコンプレックスがあったので、周囲に打ち解けるために詳しくなろうとした結果、今では誰とも音楽やお笑いの話をしたくなくなってしまった。毎年M-1の時期になると会社の人間とかがお笑い評論家になるのでイライラしすぎてしまうので困る。ただそもそも①や②の人間が③になるのはある程度適正というかそもそも③が主体の人間であることが多いので、結構レアケースであることが多い。",
  },
  {
    id: "investment_phase", // investment_phase.wav
    text: "2.大抵の人間は、趣味に投資した時間や労力の段階でストップさせて、回収に回る。①の人間であれば、ある程度ゴルフが出来るようになった時点で会社の人とコースを回ったりするし、②の人間であればある程度筋肉を鍛えたら、筋肉好きな女性をナンパしたり、美容整形を繰り返したらその顔で婚活をしたりするような者に近い、③であってもかつてアーティストを目指していた人が、地元の美術教室の先生なるようなルートである。というのも大抵趣味を極めると上には上がおり、さらに高みにいくにはさらに時間や労力を投資することが起きるため、あるフェーズで損益分岐点を判断して、趣味と付き合ってくフェーズに入る感じだ。俺にとっては音楽やバラエティ番組の鑑賞、AI生成遊びなんかがこのフェーズに近い気がする。",
  },
  {
    id: "portfolio", // portfolio.wav
    text: "3.大人の趣味とは時間を投資するリスクとリターンを天秤にかけて株のポートフォリオのようにバランス作るものではないだろうか。例えば日産の株だけを大量にもっていると日産の自動車が売れてる時は株価は上がって資産の価値が上がっていくが、日産が倒産すると株券も紙クズになってしまう。趣味も似たような構造をしていて、時間や労力をある程度投資すれば自己満足や、人との繋がり、社会的成功を手に入れる可能性はあるものの、あるラインを越えると過剰投資になり、趣味で貯金を使い潰したり、人生でもっと大事なことをおざなりにしてしまったり貴重な時間をかえって失うことになってしまう。子供の時はこういった感覚は身につきづらいが、大人になると意識するのと切り離せないため、「この趣味をすれば仕事と繋がる」「この趣味をすればイイネがもらえる」といった予防線を貼りたくなってしまうのではないかと思う。",
  },
  {
    id: "author_experience", // author_experience.wav
    text: "実際俺があまり皆とゲームをやらなくなったのも、本格的に開発エンジニアの仕事をやるようになったことが影響しているように思う。どこかで生成AIの進化でこの仕事は無くなるかもしれない危機感からおのずと「最新のAIサービス情報を仕入れる」、「Excelvbaでウェブスクレイピングして競馬の血統データを計算するC++のコードをAIに書かせる」とか「過去に録音した音楽を生成AIで楽曲にする」といったどこか実生活に繋がる趣味にのめり込んでいる側面は否めない。",
  },
  {
    id: "current_state", // current_state.wav
    text: "で、初めは①的な熟練の開発エンジニアの話題についていきたいとか、②的なその辺のエンジニアよりもAIをうまく使えるようにしたい的な目的があったものの、極めてくうち③化し初めていてどこに向かっているかわからないものになっているがかなり熱中している。おそらく今の俺はまとまった暇な休日があればひたすらPCに色々打ち込んだり、際限なくAIをイジリ倒してるくらいの勢いがあり、下手なゲームよりずっとハマっているので付き合いも悪くなっていると思う。",
  },
  {
    id: "conclusion", // conclusion.wav
    text: "大人の趣味は大義名分さえあればどこまでもアクセルを踏めてしまうのでこれは良い点でも悪い点でもある。結局はそれもポートフォリオなので、バランスを見直しながら考えていくべきだなと常々思う。大体俺以外のITエンジニアにも言えることだが、AIに不安がって情報を仕入れて抗おうとしてもムダなので、ジムに行って身体を鍛えるか、健康で元気があるうちに友達とめいっぱい遊んだ方がいいと思う。",
  },
];

// JSONテキストを送信
function makeTextRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: VOICEVOX_HOST,
      port: VOICEVOX_PORT,
      path: path,
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    const req = http.request(options, (res) => {
      let body = "";
      res.on("data", (chunk) => {
        body += chunk;
      });
      res.on("end", () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(body);
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${body}`));
        }
      });
    });

    req.on("error", reject);

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

// バイナリオーディオデータを受信
function makeAudioRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: VOICEVOX_HOST,
      port: VOICEVOX_PORT,
      path: path,
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    const req = http.request(options, (res) => {
      const chunks = [];
      res.on("data", (chunk) => {
        chunks.push(chunk);
      });
      res.on("end", () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(Buffer.concat(chunks));
        } else {
          reject(new Error(`HTTP ${res.statusCode}`));
        }
      });
    });

    req.on("error", reject);

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

// 音声を生成する
async function generateVoice(text, sectionId) {
  try {
    console.log(`\n生成中: ${sectionId}`);

    // Step 1: Audio Queryを取得
    const queryPath = `/audio_query?text=${encodeURIComponent(text)}&speaker=${SPEAKER_ID}`;
    const queryResponse = await makeTextRequest("POST", queryPath);
    const audioQuery = JSON.parse(queryResponse);

    // Step 2: 音声を合成（バイナリデータ）
    const synthesisPath = `/synthesis?speaker=${SPEAKER_ID}`;
    const audioData = await makeAudioRequest("POST", synthesisPath, audioQuery);

    // Step 3: ファイルに保存
    const outputDir = path.join(__dirname, "../public/audio");
    const outputFile = path.join(outputDir, `${sectionId}.wav`);

    fs.writeFileSync(outputFile, audioData);
    console.log(`✓ 生成完了: ${outputFile}`);

    return outputFile;
  } catch (error) {
    console.error(`✗ エラー (${sectionId}):`, error.message);
    throw error;
  }
}

// すべてのセクションを生成
async function generateAllVoices() {
  console.log("============================");
  console.log("VOICEVOX 音声生成スクリプト");
  console.log("============================");
  console.log(
    `VoiceVox Server: ${VOICEVOX_HOST}:${VOICEVOX_PORT}`
  );
  console.log(`スピーカーID: ${SPEAKER_ID}`);

  try {
    for (const section of sections) {
      await generateVoice(section.text, section.id);
      // API呼び出しの間隔を設ける
      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    console.log("\n============================");
    console.log("✓ すべての音声生成が完了しました");
    console.log("============================");
  } catch (error) {
    console.error("\n✗ 生成に失敗しました");
    process.exit(1);
  }
}

generateAllVoices();
