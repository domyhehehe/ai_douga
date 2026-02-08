const fs = require("fs");
const path = require("path");

// WAVファイルから持続時間を取得する関数
function getWavDuration(filePath) {
  try {
    const buffer = fs.readFileSync(filePath);
    
    // WAVファイル形式の確認
    if (buffer.toString("utf8", 0, 4) !== "RIFF") {
      throw new Error("Invalid WAV file");
    }

    // サンプリングレートを取得（バイト 24-27）
    const sampleRate = buffer.readUInt32LE(24);
    
    // サンプルあたりのバイト数を取得（バイト 32-33）
    const bytesPerSample = buffer.readUInt16LE(32);
    
    // チャンネル数を取得（バイト 8-9）
    const channels = buffer.readUInt16LE(8);
    
    // オーディオデータのサイズを取得
    // "data" チャンク の位置を探す
    let dataSize = 0;
    for (let i = 0; i < buffer.length - 8; i++) {
      if (
        buffer[i] === 0x64 && // 'd'
        buffer[i + 1] === 0x61 && // 'a'
        buffer[i + 2] === 0x74 && // 't'
        buffer[i + 3] === 0x61 // 'a'
      ) {
        dataSize = buffer.readUInt32LE(i + 4);
        break;
      }
    }

    // 持続時間を計算（秒）
    const frameCount = dataSize / (channels * bytesPerSample);
    const duration = frameCount / sampleRate;

    return duration;
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error.message);
    return null;
  }
}

// 各セクションの音声ファイルをチェック
const sections = ["intro", "classification", "evolution", "investment", "conclusion"];
const audioDir = path.join(__dirname, "../public/audio");

console.log("============================");
console.log("音声ファイル持続時間チェック");
console.log("============================\n");

const FPS = 30;
let totalFrames = 120; // タイトル部分

sections.forEach((section, idx) => {
  const filePath = path.join(audioDir, `${section}.wav`);
  const duration = getWavDuration(filePath);

  if (duration !== null) {
    const frames = Math.ceil(duration * FPS);
    console.log(`セクション${idx + 1}: ${section}.wav`);
    console.log(`  秒数: ${duration.toFixed(2)}s`);
    console.log(`  フレーム数: ${frames} (@ 30fps)`);
    totalFrames += frames;
    console.log();
  }
});

console.log("============================");
console.log(`総フレーム数: ${totalFrames} + 120 (エンディング)`);
console.log(`合計: ${totalFrames + 120} フレーム`);
console.log(`動画の長さ: ${((totalFrames + 120) / 30).toFixed(2)}秒`);
console.log("============================");
