import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, Audio, spring, useVideoConfig } from "remotion";
import React from "react";
import { DynamicBackground } from "./components/DynamicBackground";

// フォント読み込み
const fontFamily = "'Zen Maru Gothic', sans-serif";

// セクション定義（テキストを分割し、自動同期用のロジックを追加）
const rawSections = [
  {
    title: "趣味とは",
    duration: 738,
    audioFile: "intro.wav",
    textChunks: [
      "勝手なイメージなんだけど、目的が自己完結してる趣味って趣味っぽいと思うんだよね。",
      "交友関係とか金銭とか仕事とかなんかに繋がってたり、",
      "承認欲求とかに繋がってると、「ふ～ん」って感じするけど、",
      "誰にもひけらかさないのに創作いていて、共有したい相手だけに共有したり、",
      "自分で満足できるのって趣味って感じするわ。"
    ]
  },
  {
    title: "趣味の3つの分類",
    duration: 2356,
    audioFile: "classification.wav",
    textChunks: [
      "鉄平の発言に返答しようと思って考えてたら結構時間が経ってしまって話題があって、",
      "結構考えるレイヤーが深い話題だったのでノートにしてみた。",
      "①人付き合いの道具としての趣味。",
      "例えば昔でいうところの流行りの音楽を聴いたりして、仲間に入れてもらうための趣味だと思う。",
      "子供にとっては鬼滅を観たり、大人にとってもゴルフとかがそんな感じのように思う。",
      "確かに側面としては趣味要素が薄い。",
      "②マウントや承認欲求を得るための趣味。",
      "これは一部にいるが、めちゃくちゃ酒に詳しい、ファッションに詳しい、音楽に詳しい人だと思ったら",
      "「すごい」とか「承認欲求」とかが目的で、案外純粋にそこまで好きじゃなかったり目的そのものが歪つな奴がいる。",
      "学生時代にバンドやブレイクダンスをやる奥にもわりといて、ある時点でピタッと辞める奴が多い印象。",
      "スマホゲームの課金ユーザーにも多い。",
      "③閉じた趣味。多分鉄平が言う廣瀬の趣味がこれだとは思う。",
      "別に周りがどうとか関係なく、ただ自分が気になったり好きなものを追求していく感じ。",
      "廣瀬は色々手をつけるので、手広いタイプでもあるが、",
      "閉じた趣味に近いものを浅く広く手掛けてる印象。俺にとってのぬいぐるみ趣味みたいなもん。"
    ]
  },
  {
    title: "趣味の進化",
    duration: 2461,
    audioFile: "evolution.wav",
    textChunks: [
      "で、これで③が一番尊いとすれば終わってしまう話題だが、",
      "俺はここの結論がどうも出ずにわりと考え込んでしまった。",
      "というのも果たして閉じた趣味が一番良いという気が体感として湧かなかったということが要因である。",
      "なので、ここからは体感ベースに言語化するので論理的には破綻していることがでてくると思う。",
      "1、趣味に極めはじめると①人付き合いのための趣味も②マウントや承認欲求を得るための趣味も③閉じた趣味に変貌する。",
      "例えばモテたくてバンドを始めたらメジャーデビューしてしまったとかがこのパターンで、",
      "最初は憧れの世界の仲間になりたいからとか、誰かを見返すためにとかの動機で初めても、",
      "突き詰めていくとマニアックになったり誰もついてこれない領域になり、どんどん内省化していくので、",
      "結局③の閉じた趣味化してしまうと思う。",
      "俺も音楽やお笑いなんかは最初はあまり知らなくてコンプレックスがあったので、",
      "周囲に打ち解けるために詳しくなろうとした結果、今では誰とも音楽やお笑いの話をしたくなくなってしまった。",
      "毎年M-1の時期になると会社の人間とかがお笑い評論家になるのでイライラしすぎてしまうので困る。",
      "ただそもそも①や②の人間が③になるのはある程度適正というか",
      "そもそも③が主体の人間であることが多いので、結構レアケースであることが多い。"
    ]
  },
  {
    title: "回収フェーズ",
    duration: 1601,
    audioFile: "investment_phase.wav",
    textChunks: [
      "2.大抵の人間は、趣味に投資した時間や労力の段階でストップさせて、回収に回る。",
      "①の人間であれば、ある程度ゴルフが出来るようになった時点で会社の人とコースを回ったりするし、",
      "②の人間であればある程度筋肉を鍛えたら、筋肉好きな女性をナンパしたり、",
      "美容整形を繰り返したらその顔で婚活をしたりするような者に近い、",
      "③であってもかつてアーティストを目指していた人が、地元の美術教室の先生なるようなルートである。",
      "というのも大抵趣味を極めると上には上がおり、さらに高みにいくにはさらに時間や労力を投資することが起きるため、",
      "あるフェーズで損益分岐点を判断して、趣味と付き合ってくフェーズに入る感じだ。",
      "俺にとっては音楽やバラエティ番組の鑑賞、AI生成遊びなんかがこのフェーズに近い気がする。"
    ]
  },
  {
    title: "趣味のポートフォリオ",
    duration: 1704,
    audioFile: "portfolio.wav",
    textChunks: [
      "3.大人の趣味とは時間を投資するリスクとリターンを天秤にかけて株のポートフォリオのようにバランス作るものではないだろうか。",
      "例えば日産の株だけを大量にもっていると日産の自動車が売れてる時は株価は上がって資産の価値が上がっていくが、",
      "日産が倒産すると株券も紙クズになってしまう。",
      "趣味も似たような構造をしていて、時間や労力をある程度投資すれば自己満足や、人との繋がり、社会的成功を手に入れる可能性はあるものの、",
      "あるラインを越えると過剰投資になり、趣味で貯金を使い潰したり、",
      "人生でもっと大事なことをおざなりにしてしまったり貴重な時間をかえって失うことになってしまう。",
      "子供の時はこういった感覚は身につきづらいが、大人になると意識するのと切り離せないため、",
      "「この趣味をすれば仕事と繋がる」「この趣味をすればイイネがもらえる」といった予防線を貼りたくなってしまうのではないかと思う。"
    ]
  },
  {
    title: "著者の経験",
    duration: 1086,
    audioFile: "author_experience.wav",
    textChunks: [
      "実際俺があまり皆とゲームをやらなくなったのも、本格的に開発エンジニアの仕事をやるようになったことが影響しているように思う。",
      "どこかで生成AIの進化でこの仕事は無くなるかもしれない危機感からおのずと",
      "「最新のAIサービス情報を仕入れる」、「Excelvbaでウェブスクレイピングして競馬の血統データを計算するC++のコードをAIに書かせる」とか",
      "「過去に録音した音楽を生成AIで楽曲にする」といったどこか実生活に繋がる趣味にのめり込んでいる側面は否めない。"
    ]
  },
  {
    title: "現在地",
    duration: 976,
    audioFile: "current_state.wav",
    textChunks: [
      "で、初めは①的な熟練の開発エンジニアの話題についていきたいとか、",
      "②的なその辺のエンジニアよりもAIをうまく使えるようにしたい的な目的があったものの、",
      "極めてくうち③化し初めていてどこに向かっているかわからないものになっているがかなり熱中している。",
      "おそらく今の俺はまとまった暇な休日があればひたすらPCに色々打ち込んだり、",
      "際限なくAIをイジリ倒してるくらいの勢いがあり、",
      "下手なゲームよりずっとハマっているので付き合いも悪くなっていると思う。"
    ]
  },
  {
    title: "結論",
    duration: 870,
    audioFile: "conclusion.wav",
    textChunks: [
      "大人の趣味は大義名分さえあればどこまでもアクセルを踏めてしまうのでこれは良い点でも悪い点でもある。",
      "結局はそれもポートフォリオなので、バランスを見直しながら考えていくべきだなと常々思う。",
      "大体俺以外のITエンジニアにも言えることだが、AIに不安がって情報を仕入れて抗おうとしてもムダなので、",
      "ジムに行って身体を鍛えるか、健康で元気があるうちに友達とめいっぱい遊んだ方がいいと思う。"
    ]
  }
];

// テキスト長に基づいて時間を分配するヘルパー関数
const calculateSegmentTimings = (totalDuration: number, chunks: string[]) => {
  const totalLength = chunks.reduce((acc, str) => acc + str.length, 0);
  let currentStart = 0;

  return chunks.map(chunk => {
    const ratio = chunk.length / totalLength;
    const duration = Math.floor(totalDuration * ratio);
    const segment = {
      text: chunk,
      start: currentStart,
      duration: duration
    };
    currentStart += duration;
    return segment;
  });
};

const sections = rawSections.map(s => ({
  ...s,
  segments: calculateSegmentTimings(s.duration, s.textChunks)
}));


// キャラクター（改良版）
const Character: React.FC<{ frame: number }> = ({ frame }) => {
  const { fps } = useVideoConfig();

  // 瞬きのアニメーション
  // 3秒から5秒に1回瞬きする
  const blinkCycle = 150; // 5秒 @ 30fps
  const blinkFrame = frame % blinkCycle;
  const isBlinking = blinkFrame < 5; // 5フレーム間閉じる

  // 呼吸のような縦の動き
  const breathe = Math.sin(frame * 0.08) * 3;

  return (
    <div style={{ position: "relative", width: "180px", height: "180px", transform: `translateY(${breathe}px)` }}>
      {/* 影 */}
      <div style={{
        position: "absolute",
        bottom: -20,
        left: "50%",
        transform: "translateX(-50%)",
        width: "140px",
        height: "20px",
        background: "rgba(0,0,0,0.3)",
        borderRadius: "50%",
        filter: "blur(5px)"
      }} />

      {/* 頭 */}
      <div
        style={{
          width: "180px",
          height: "180px",
          borderRadius: "50%",
          backgroundColor: "#FFE4B5",
          border: "4px solid #333",
          position: "relative",
          boxShadow: "inset -10px -10px 20px rgba(0,0,0,0.1)", // 立体感
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* 左目 */}
        <div
          style={{
            position: "absolute",
            left: "45px",
            top: "60px",
            width: "25px",
            height: isBlinking ? "4px" : "35px", // 瞬きで高さが変わる
            borderRadius: isBlinking ? "2px" : "50%",
            backgroundColor: "#333",
            transition: "height 0.1s",
          }}
        />
        {/* 右目 */}
        <div
          style={{
            position: "absolute",
            right: "45px",
            top: "60px",
            width: "25px",
            height: isBlinking ? "4px" : "35px",
            borderRadius: isBlinking ? "2px" : "50%",
            backgroundColor: "#333",
            transition: "height 0.1s",
          }}
        />

        {/* ほっぺ */}
        <div style={{ position: "absolute", left: "30px", top: "100px", width: "30px", height: "15px", borderRadius: "50%", background: "#ff9999", opacity: 0.6 }} />
        <div style={{ position: "absolute", right: "30px", top: "100px", width: "30px", height: "15px", borderRadius: "50%", background: "#ff9999", opacity: 0.6 }} />

        {/* 口 (喋っているように動く) */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            width: "40px",
            height: "20px",
            borderBottom: "4px solid #333",
            borderRadius: "0 0 20px 20px",
            transform: `scaleY(${1 + Math.sin(frame * 0.5) * 0.3})`, // 喋る動き
          }}
        />
      </div>
    </div>
  );
};

// テキスト表示（タイプライター効果 + グラスモーフィズム）
const TypewriterText: React.FC<{
  text: string;
  duration: number;
  isActive: boolean;
}> = ({ text, duration, isActive }) => {
  const frame = useCurrentFrame();

  // アクティブでない場合は何も表示しない（あるいはフェードアウトした状態）
  if (!isActive) return null;

  // タイプライター
  const charsPerSecond = text.length / (duration / 30);
  const visibleChars = Math.min(text.length, Math.ceil(frame * charsPerSecond));
  const displayText = text.substring(0, visibleChars);

  return (
    <div
      style={{
        fontSize: 36,
        fontFamily,
        lineHeight: 1.6,
        color: "#f8fafc",
        textShadow: "0 2px 4px rgba(0,0,0,0.5)",
        background: "rgba(15, 23, 42, 0.7)", // 背景を濃くして読みやすく
        backdropFilter: "blur(4px)",
        padding: "30px",
        borderRadius: "16px",
        border: "1px solid rgba(255,255,255,0.1)",
        textAlign: "left",
        opacity: interpolate(frame, [0, 10, duration - 10, duration], [0, 1, 1, 0]),
        transform: `translateY(${interpolate(frame, [0, 10], [10, 0], { extrapolateRight: "clamp" })}px)`,
        minHeight: "150px", // 高さを確保してガタつき防止
        width: "100%",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
      }}
    >
      {displayText}
    </div>
  );
};

export const MyComposition = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        overflow: "hidden",
      }}
    >

      {/* タイトルシーン */}
      <Sequence from={0} durationInFrames={120}>
        <DynamicBackground sectionIndex={0} />
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div style={{
            fontSize: 120, // 巨大化
            fontWeight: "bold",
            background: "linear-gradient(to right, #60a5fa, #c084fc)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            opacity: interpolate(frame, [0, 30, 90, 120], [0, 1, 1, 0]),
            transform: `scale(${spring({ frame, fps: 30, config: { damping: 10 } })})`,
            filter: "drop-shadow(0 0 10px rgba(96, 165, 250, 0.5))"
          }}>
            趣味について
          </div>
          <div style={{
            fontSize: 40,
            color: "#94a3b8",
            opacity: interpolate(frame, [20, 40, 90, 110], [0, 1, 1, 0]),
          }}>
            Deep Dive into Hobbies
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 各セクション */}
      {sections.map((section, idx) => {
        const frameStart = 120 + sections.slice(0, idx).reduce((sum, s) => sum + s.duration, 0);

        return (
          <Sequence from={frameStart} durationInFrames={section.duration} key={idx}>
            <DynamicBackground sectionIndex={idx} />
            <AbsoluteFill>

              {/* コンテンツコンテナ: 上部にキャラ、下部にテキスト */}
              <div style={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                padding: "60px 100px",
                justifyContent: "space-between",
              }}>

                {/* 上部: タイトルとキャラ */}
                <div style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  flex: 1,
                  justifyContent: "center",
                  gap: "40px"
                }}>
                  <div style={{ transform: `scale(${spring({ frame: frame - frameStart, fps: 30 })})` }}>
                    <Character frame={frame} />
                  </div>
                  <div
                    style={{
                      fontSize: 48,
                      fontWeight: "bold",
                      color: "#fff",
                      textShadow: "0 0 20px rgba(56, 189, 248, 0.8)",
                      textAlign: "center",
                      opacity: interpolate(frame - frameStart, [0, 20], [0, 1])
                    }}
                  >
                    {section.title}
                  </div>
                </div>

                {/* 下部: 字幕エリア */}
                <div style={{
                  flex: 0.6, // 下部40%くらいを使う
                  display: "flex",
                  alignItems: "center", // 上寄せ
                  justifyContent: "center",
                }}>
                  {/* 各セグメントのテキストを表示 */}
                  {section.segments.map((seg, segIdx) => (
                    <Sequence
                      key={segIdx}
                      from={seg.start}
                      durationInFrames={seg.duration}
                      layout="none"
                    >
                      <TypewriterText
                        text={seg.text}
                        duration={seg.duration}
                        isActive={true}
                      />
                    </Sequence>
                  ))}
                </div>

              </div>
            </AbsoluteFill>

            {/* 音声 */}
            <Audio
              src={require(`../public/audio/${section.audioFile}`)}
              volume={0.8}
            />
          </Sequence>
        );
      })}

      {/* エンディング */}
      <Sequence from={11912} durationInFrames={120}>
        <DynamicBackground sectionIndex={7} />
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 80,
            fontWeight: "bold",
            color: "#60a5fa",
            background: "rgba(0,0,0,0.5)",
            opacity: interpolate(frame, [11912, 11942, 12002, 12032], [0, 1, 1, 0]),
          }}
        >
          <div style={{
            background: "linear-gradient(to right, #60a5fa, #34d399)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textAlign: "center"
          }}>
            バランスが大切 📚<br />
            <span style={{ fontSize: 40, color: "#cbd5e1" }}>Thank you for watching</span>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 進行状況バー */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        height: "8px",
        background: "linear-gradient(90deg, #60a5fa, #c084fc)",
        width: `${(frame / 12032) * 100}%`,
        boxShadow: "0 0 10px rgba(96, 165, 250, 0.8)",
        zIndex: 100
      }} />

    </AbsoluteFill>
  );
};

