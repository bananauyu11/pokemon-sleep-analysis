import { computeIngredientPattern } from './ingredient-pattern';
import { DEFAULT_SPECIES } from './species-data';
import type { PokemonEntry } from './types';

/**
 * 画像OCRでは正しく読み取れなかった(またはユーザーが直接チャットに
 * 貼り付けた)スクリーンショットについて、Claudeが画像を直接目視して
 * 読み取った内容をここに記録として追加する。
 *
 * ここに追加したエントリは、アプリ起動時に一度だけ(まだ登録されていなければ)
 * db.entries に自動追加される(src/lib/db.ts の applyChatImports 参照)。
 * 一度追加された後にユーザーが削除しても、appliedImports テーブルに
 * 適用済み記録が残るため再度追加されることはない(ID単位で管理)。
 *
 * id は固定値にすること(重複登録防止のキーになるため)。
 */
function entry(partial: Omit<PokemonEntry, 'ingredientPattern' | 'createdAt' | 'updatedAt'>): PokemonEntry {
  const now = new Date().toISOString();
  const species = DEFAULT_SPECIES.find((s) => s.name === partial.speciesName);
  return {
    ...partial,
    ingredientPattern: computeIngredientPattern(partial.ingredients, species),
    createdAt: now,
    updatedAt: now,
  };
}

export const CHAT_IMPORTED_ENTRIES: PokemonEntry[] = [
  // 2026-09-15 チャットに貼り付けられたヒノアラシ(Lv.14)のスクリーンショットから、
  // OCRでは正しく読み取れなかったため、画像を直接目視して登録。
  entry({
    id: 'chat-import-hinoarashi-20260915-1313',
    speciesId: 'ヒノアラシ',
    speciesName: 'ヒノアラシ',
    level: 14,
    nature: '',
    medal: 'none',
    caughtDate: '',
    capturedTime: '13:13',
    subSkills: [
      { level: 10, skill: 'スキルレベルアップS' },
      { level: 25, skill: '食材確率アップM' },
      { level: 50, skill: 'スキル確率アップS' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: '最大所持数アップM' },
    ],
    ingredients: ['あったかジンジャー', 'げきからハーブ', 'ピュアなオイル'],
    specialty: 'berry',
    berry: 'ヒメリのみ',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-15 チャットに貼り付けられたコイル(Lv.14)のスクリーンショットから、
  // 画像を直接目視して登録。
  entry({
    id: 'chat-import-koiru-20260915-0718',
    speciesId: 'コイル',
    speciesName: 'コイル',
    level: 14,
    nature: '',
    medal: 'none',
    caughtDate: '',
    capturedTime: '07:18',
    subSkills: [
      { level: 10, skill: '最大所持数アップL' },
      { level: 25, skill: 'スキル確率アップM' },
      { level: 50, skill: 'リサーチEXPボーナス' },
      { level: 70, skill: 'おてつだいボーナス' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['ピュアなオイル', 'げきからハーブ', 'げきからハーブ'],
    specialty: 'skill',
    berry: 'ベリブのみ',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-17 チャットに貼り付けられたヨーギラス(Lv.13)のスクリーンショットから、
  // 画像を直接目視して登録。食材アイコンはリファレンス画像と比較して判定
  // (スロット1・2はジンジャーの根っこ状の形、スロット3は大豆の房+緑の芽が
  // 見えることから区別した)。
  entry({
    id: 'chat-import-yogirasu-20260917',
    speciesId: 'ヨーギラス',
    speciesName: 'ヨーギラス',
    level: 13,
    nature: '',
    medal: 'none',
    caughtDate: '',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'げんき回復ボーナス' },
      { level: 25, skill: '食材確率アップM' },
      { level: 50, skill: '食材確率アップS' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: 'スキル確率アップS' },
    ],
    ingredients: ['あったかジンジャー', 'あったかジンジャー', 'ワカクサ大豆'],
    specialty: 'ingredient',
    berry: 'オボンのみ',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-19 チャットに貼り付けられた2枚のネイティのスクリーンショットは、
  // サブスキルの内容が食い違っている(同じ個体なら解放済みのLv10サブスキルが
  // 変わることはない)ため、別々の2個体と判断してそれぞれ登録した。
  // 1個体目(Lv.14, SP479)。食材アイコンは画像上部が見切れており判定不能のため未入力。
  entry({
    id: 'chat-import-neity-a-20260919',
    speciesId: 'ネイティ',
    speciesName: 'ネイティ',
    level: 14,
    nature: '',
    medal: 'none',
    caughtDate: '',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいボーナス' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: '食材確率アップS' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: 'おてつだいスピードM' },
    ],
    ingredients: ['', '', ''],
    specialty: 'berry',
    berry: 'マゴのみ',
    adopted: true,
    imageFileName: '',
  }),
  // 2個体目(Lv.15, SP512)。食材アイコンはリファレンス画像と比較して判定
  // (スロット1・3はとくせんエッグの白い卵形、スロット2はリラックスカカオの
  // 茶色い涙形+緑の葉で区別)。
  entry({
    id: 'chat-import-neity-b-20260919',
    speciesId: 'ネイティ',
    speciesName: 'ネイティ',
    level: 15,
    nature: '',
    medal: 'none',
    caughtDate: '',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'げんき回復ボーナス' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: '最大所持数アップL' },
      { level: 70, skill: 'スキルレベルアップM' },
      { level: 80, skill: 'おてつだいスピードS' },
    ],
    ingredients: ['とくせんエッグ', 'リラックスカカオ', 'とくせんエッグ'],
    specialty: 'berry',
    berry: 'マゴのみ',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-20 チャットに貼り付けられた2枚のムンナ(Lv.14, SP504)のスクリーンショットから
  // 画像を直接目視して登録(同じ個体の別スクロール位置)。食材アイコンは3枠とも
  // 白いボトルに青いラベルのモーモーミルクで一致。
  entry({
    id: 'chat-import-munna-20260920',
    speciesId: 'ムンナ',
    speciesName: 'ムンナ',
    level: 14,
    nature: 'きまぐれ',
    medal: 'none',
    caughtDate: '',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキルレベルアップM' },
      { level: 25, skill: '食材確率アップS' },
      { level: 50, skill: '最大所持数アップL' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: 'げんき回復ボーナス' },
    ],
    ingredients: ['モーモーミルク', 'モーモーミルク', 'モーモーミルク'],
    specialty: 'berry',
    berry: 'マゴのみ',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-21 チャットに貼り付けられた2枚のポッチャマ(Lv.14, SP549)のスクリーンショットから
  // 画像を直接目視して登録(同じ個体の別スクロール位置)。食材アイコンはリファレンス画像と
  // 比較して判定(スロット1・3=とくせんエッグの白い卵形、スロット2=ふといながねぎの
  // 斜めの緑ねぎ形)。出会った日が画面に表示されていたため捕まえた日として記録。
  entry({
    id: 'chat-import-pocchama-20260921',
    speciesId: 'ポッチャマ',
    speciesName: 'ポッチャマ',
    level: 14,
    nature: 'わんぱく',
    medal: 'none',
    caughtDate: '2026-09-21',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいスピードS' },
      { level: 25, skill: 'おてつだいスピードM' },
      { level: 50, skill: '最大所持数アップM' },
      { level: 70, skill: '最大所持数アップL' },
      { level: 80, skill: 'スキルレベルアップS' },
    ],
    ingredients: ['とくせんエッグ', 'ふといながねぎ', 'とくせんエッグ'],
    specialty: 'berry',
    berry: 'オレンのみ',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-22 チャットに貼り付けられた2枚のネイティ(Lv.14, SP452)のスクリーンショットから
  // 画像を直接目視して登録(同じ個体の別スクロール位置。既存のネイティ2個体とはSPが
  // 異なるため別個体)。食材アイコンはリファレンス画像と比較して判定
  // (スロット1・3=とくせんエッグ、スロット2=リラックスカカオ)。
  entry({
    id: 'chat-import-neity-c-20260922',
    speciesId: 'ネイティ',
    speciesName: 'ネイティ',
    level: 14,
    nature: 'のんき',
    medal: 'none',
    caughtDate: '2026-09-22',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップS' },
      { level: 25, skill: '食材確率アップM' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: 'おてつだいスピードM' },
      { level: 80, skill: '最大所持数アップL' },
    ],
    ingredients: ['とくせんエッグ', 'リラックスカカオ', 'とくせんエッグ'],
    specialty: 'berry',
    berry: 'マゴのみ',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-22 チャットに貼り付けられた2枚のゼニガメ(Lv.14, SP530)のスクリーンショットから
  // 画像を直接目視して登録(同じ個体の別スクロール位置)。食材アイコンは3枠とも
  // 白いボトル+青いラベルのモーモーミルクで一致。
  entry({
    id: 'chat-import-zenigame-20260922',
    speciesId: 'ゼニガメ',
    speciesName: 'ゼニガメ',
    level: 14,
    nature: 'のうてんき',
    medal: 'none',
    caughtDate: '2026-09-22',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいスピードM' },
      { level: 25, skill: '食材確率アップM' },
      { level: 50, skill: 'スキル確率アップS' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: 'おてつだいスピードS' },
    ],
    ingredients: ['モーモーミルク', 'モーモーミルク', 'モーモーミルク'],
    specialty: 'ingredient',
    berry: 'オレンのみ',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-22 チャットに貼り付けられたミュウツー(Lv.29, SP1320)のスクリーンショットから
  // 画像を直接目視して登録。食材スロット1・3は当初「淡い黄褐色の房状」の見た目からは
  // ジンジャーかワカクサ大豆か確信が持てず未入力としていたが、2026-09-24にユーザーから
  // 提供されたwikiの表データによりミュウツーの食材候補が
  // (スロット1候補=ワカクサ大豆、スロット2候補=ワカクサコーン、スロット3候補=ほっこりポテト)
  // と確定(ポケモンマスタにも登録済み)。スロット1・3は画像上同一の見た目だったため、
  // 候補のうち共通して該当しうるワカクサ大豆と判断して入力。きのみ・性格・捕まえた日は
  // 画面に映っていなかったため未入力。
  entry({
    id: 'chat-import-mewtwo-20260922',
    speciesId: 'ミュウツー',
    speciesName: 'ミュウツー',
    level: 29,
    nature: '',
    medal: 'none',
    caughtDate: '',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '最大所持数アップS' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: '最大所持数アップL' },
      { level: 70, skill: '食材確率アップS' },
      { level: 80, skill: 'スキル確率アップM' },
    ],
    ingredients: ['ワカクサ大豆', 'ワカクサコーン', 'ワカクサ大豆'],
    specialty: 'skill',
    berry: '',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-24 チャットに貼り付けられた2枚のミュウツー(Lv.26, SP1295、前回登録した
  // Lv.29個体とはSP/Lvが異なる別個体)のスクリーンショットから画像を直接目視して登録。
  // 食材スロット1・3は前回と同じ「淡い黄褐色の房状」の見た目だったが、ユーザー提供の
  // wikiデータによりミュウツーの食材候補
  // (スロット1候補=ワカクサ大豆、スロット2候補=ワカクサコーン、スロット3候補=ほっこりポテト)
  // が確定したことで、ワカクサ大豆と判断して入力(前回の個体と同様)。
  // 捕まえた日はユーザー指定により2026-09-24。
  entry({
    id: 'chat-import-mewtwo-2-20260924',
    speciesId: 'ミュウツー',
    speciesName: 'ミュウツー',
    level: 26,
    nature: 'のうてんき',
    medal: 'none',
    caughtDate: '2026-09-24',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '最大所持数アップM' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: '最大所持数アップS' },
      { level: 70, skill: 'おてつだいスピードM' },
      { level: 80, skill: 'スキル確率アップS' },
    ],
    ingredients: ['ワカクサ大豆', 'ワカクサコーン', 'ワカクサ大豆'],
    specialty: 'skill',
    berry: '',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-23 チャットに貼り付けられた2枚のネイティ(Lv.14, SP509、既存の3個体とは
  // SPが異なるため別個体)のスクリーンショットから画像を直接目視して登録。食材アイコンは
  // リファレンス画像と比較して判定(スロット1・3=とくせんエッグ、スロット2=リラックスカカオ)。
  entry({
    id: 'chat-import-neity-d-20260923',
    speciesId: 'ネイティ',
    speciesName: 'ネイティ',
    level: 14,
    nature: 'しんちょう',
    medal: 'none',
    caughtDate: '2026-09-23',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'リサーチEXPボーナス' },
      { level: 25, skill: 'スキルレベルアップS' },
      { level: 50, skill: '睡眠EXPボーナス' },
      { level: 70, skill: '食材確率アップS' },
      { level: 80, skill: 'おてつだいボーナス' },
    ],
    ingredients: ['とくせんエッグ', 'リラックスカカオ', 'とくせんエッグ'],
    specialty: 'berry',
    berry: 'マゴのみ',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-25 チャットに貼り付けられたラッキー(Lv.21, SP754)のスクリーンショットから
  // 画像を直接目視して登録。サブスキルはLv10以外ロック中(🔒)だが、ロック中スロットも
  // 既に確定済みのスキル名がグレー表示されていたため、5枠とも読み取れた。
  // 食材はスロット1=白い卵形のアイコン(とくせんエッグ)、スロット2・3は丸いアイコンで、
  // 種族の候補(とくせんエッグ/ほっこりポテト/あまいミツ)のうち色味から判断して
  // スロット2=ほっこりポテト(淡いベージュ)、スロット3=あまいミツ(やや濃い橙)としたが、
  // アイコンが小さく確信度はやや低いため、違っていたら教えてください。
  entry({
    id: 'chat-import-rakkii-20260925',
    speciesId: 'ラッキー',
    speciesName: 'ラッキー',
    level: 21,
    nature: 'わんぱく',
    medal: 'none',
    caughtDate: '2026-09-25',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキル確率アップM' },
      { level: 25, skill: '最大所持数アップS' },
      { level: 50, skill: 'スキル確率アップS' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['とくせんエッグ', 'ほっこりポテト', 'あまいミツ'],
    specialty: 'ingredient',
    berry: 'キーのみ',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-26 チャットに貼り付けられたミュウツー(Lv.28, SP2,112、既存の2個体とは
  // Lv/SPが異なる別個体)のスクリーンショットから画像を直接目視して登録。
  // 食材はスロット1・2が同じ「緑の葉付きの豆房」アイコン(ワカクサ大豆)、
  // スロット3のみ形の異なる丸いアイコン(ほっこりポテト)だったため、
  // スロット2も候補のうちワカクサ大豆と判断した(コーンの穂軸のような形ではなかった)。
  entry({
    id: 'chat-import-mewtwo-3-20260926',
    speciesId: 'ミュウツー',
    speciesName: 'ミュウツー',
    level: 28,
    nature: 'しんちょう',
    medal: 'none',
    caughtDate: '2026-09-26',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキル確率アップS' },
      { level: 25, skill: 'スキルレベルアップM' },
      { level: 50, skill: '食材確率アップM' },
      { level: 70, skill: 'きのみの数S' },
      { level: 80, skill: 'スキルレベルアップS' },
    ],
    ingredients: ['ワカクサ大豆', 'ワカクサ大豆', 'ほっこりポテト'],
    specialty: 'skill',
    berry: 'マゴのみ',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-26 チャットに貼り付けられたヒノアラシ(Lv.15, SP681、既存個体とは
  // レベル・サブスキルが異なる別個体)のスクリーンショットから画像を直接目視して登録。
  // 食材3スロットとも同じジンジャー根の見た目のアイコンだったため全てあったかジンジャーとした。
  entry({
    id: 'chat-import-hinoarashi-2-20260926',
    speciesId: 'ヒノアラシ',
    speciesName: 'ヒノアラシ',
    level: 15,
    nature: 'やんちゃ',
    medal: 'none',
    caughtDate: '2026-09-26',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいボーナス' },
      { level: 25, skill: '食材確率アップS' },
      { level: 50, skill: 'スキル確率アップS' },
      { level: 70, skill: '最大所持数アップM' },
      { level: 80, skill: 'きのみの数S' },
    ],
    ingredients: ['あったかジンジャー', 'あったかジンジャー', 'あったかジンジャー'],
    specialty: 'berry',
    berry: 'ヒメリのみ',
    adopted: true,
    imageFileName: '',
  }),
  // 2026-09-29 チャットに貼り付けられたアゴジムシ2匹(SP373/Lv.14としんちょう、
  // SP408/Lv.14でずぶとい、SP・性格・サブスキルが異なる別個体)のスクリーンショットから
  // 画像を直接目視して登録。食材はスロット1=茶色の豆クラスター(めざましコーヒー)、
  // スロット2=マッシュルーム形(あじわいキノコ)で共通だが、スロット3の見た目が
  // 個体ごとに異なり(1匹目=キノコ、2匹目=コーヒー豆)、それぞれの見た目通りに入力。
  entry({
    id: 'chat-import-agojimushi-1-20260929',
    speciesId: 'アゴジムシ',
    speciesName: 'アゴジムシ',
    level: 14,
    nature: 'しんちょう',
    medal: 'none',
    caughtDate: '2026-09-29',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '最大所持数アップS' },
      { level: 25, skill: '食材確率アップS' },
      { level: 50, skill: 'スキル確率アップS' },
      { level: 70, skill: 'おてつだいスピードS' },
      { level: 80, skill: '食材確率アップM' },
    ],
    ingredients: ['めざましコーヒー', 'あじわいキノコ', 'あじわいキノコ'],
    specialty: 'ingredient',
    berry: 'ラムのみ',
    adopted: false,
    imageFileName: '',
  }),
  entry({
    id: 'chat-import-agojimushi-2-20260929',
    speciesId: 'アゴジムシ',
    speciesName: 'アゴジムシ',
    level: 14,
    nature: 'ずぶとい',
    medal: 'none',
    caughtDate: '2026-09-29',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップS' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: '最大所持数アップM' },
      { level: 70, skill: 'ゆめのかけらボーナス' },
      { level: 80, skill: 'おてつだいスピードM' },
    ],
    ingredients: ['めざましコーヒー', 'あじわいキノコ', 'めざましコーヒー'],
    specialty: 'ingredient',
    berry: 'ラムのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-09-30 チャットに貼り付けられたカヌチャン(Lv.13, SP497)のスクリーンショットから
  // 画像を直接目視して登録。今回は食材欄のスクリーンショットが無かったため、
  // 食材(3スロット)は未入力のまま。分かれば教えてください。
  entry({
    id: 'chat-import-kanuchan-20260930',
    speciesId: 'カヌチャン',
    speciesName: 'カヌチャン',
    level: 13,
    nature: 'わんぱく',
    medal: 'none',
    caughtDate: '2026-09-30',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいスピードM' },
      { level: 25, skill: '最大所持数アップL' },
      { level: 50, skill: 'おてつだいボーナス' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: 'おてつだいスピードS' },
    ],
    ingredients: ['', '', ''],
    specialty: 'berry',
    berry: 'モモンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-01 チャットに貼り付けられたカヌチャン(Lv.13, SP433、おくびょう、
  // 既存のSP497個体とはSP・性格・サブスキルが異なる別個体)のスクリーンショットから
  // 画像を直接目視して登録。食材はスロット1=トマト(あんみんトマト)、
  // スロット2・3とも同じカカオ豆の見た目のアイコン(リラックスカカオ)だったため
  // そのまま入力。
  entry({
    id: 'chat-import-kanuchan-2-20261001',
    speciesId: 'カヌチャン',
    speciesName: 'カヌチャン',
    level: 13,
    nature: 'おくびょう',
    medal: 'none',
    caughtDate: '2026-10-01',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいスピードM' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: 'スキル確率アップS' },
      { level: 70, skill: '最大所持数アップL' },
      { level: 80, skill: '睡眠EXPボーナス' },
    ],
    ingredients: ['あんみんトマト', 'リラックスカカオ', 'リラックスカカオ'],
    specialty: 'berry',
    berry: 'モモンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-02 チャットに貼り付けられたアゴジムシ(Lv.14, SP447、むじゃき、
  // 既存の2個体とはSP・性格・サブスキルが異なる別個体)のスクリーンショットから
  // 画像を直接目視して登録。食材はスロット1・2とも同じコーヒー豆の見た目のアイコン
  // (めざましコーヒー)、スロット3はキノコ形のアイコン(あじわいキノコ)。
  entry({
    id: 'chat-import-agojimushi-3-20261002',
    speciesId: 'アゴジムシ',
    speciesName: 'アゴジムシ',
    level: 14,
    nature: 'むじゃき',
    medal: 'none',
    caughtDate: '2026-10-02',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'リサーチEXPボーナス' },
      { level: 25, skill: 'スキル確率アップM' },
      { level: 50, skill: '食材確率アップS' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: 'スキル確率アップS' },
    ],
    ingredients: ['めざましコーヒー', 'めざましコーヒー', 'あじわいキノコ'],
    specialty: 'ingredient',
    berry: 'ラムのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-03 チャットに貼り付けられたゴース(Lv.14, SP414)のスクリーンショットから
  // 画像を直接目視して登録。食材はスロット1・3とも同じ赤い葉の見た目のアイコン
  // (げきからハーブ)、スロット2はキノコ形のアイコン(あじわいキノコ)。
  entry({
    id: 'chat-import-gasuto-20261003',
    speciesId: 'ゴース',
    speciesName: 'ゴース',
    level: 14,
    nature: 'きまぐれ',
    medal: 'none',
    caughtDate: '2026-10-03',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいスピードS' },
      { level: 25, skill: '最大所持数アップM' },
      { level: 50, skill: 'スキル確率アップS' },
      { level: 70, skill: 'げんき回復ボーナス' },
      { level: 80, skill: '最大所持数アップS' },
    ],
    ingredients: ['げきからハーブ', 'あじわいキノコ', 'げきからハーブ'],
    specialty: 'ingredient',
    berry: 'ブリーのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-04 チャットに貼り付けられたコリンク(Lv.14, SP478)のスクリーンショットから
  // 画像を直接目視して登録。食材はスロット1=トマト(あんみんトマト)、
  // スロット2・3とも同じ瓶の見た目のアイコン(ピュアなオイル)。
  entry({
    id: 'chat-import-korinku-20261004',
    speciesId: 'コリンク',
    speciesName: 'コリンク',
    level: 14,
    nature: 'ゆうかん',
    medal: 'none',
    caughtDate: '2026-10-04',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップM' },
      { level: 25, skill: 'スキルレベルアップS' },
      { level: 50, skill: 'スキル確率アップM' },
      { level: 70, skill: '最大所持数アップL' },
      { level: 80, skill: '最大所持数アップS' },
    ],
    ingredients: ['あんみんトマト', 'ピュアなオイル', 'ピュアなオイル'],
    specialty: 'ingredient',
    berry: 'ウブのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-09-11 チャットに貼り付けられたマタツボミ(Lv.15, SP473)のスクリーンショットから
  // 画像を直接目視して登録。マタツボミはポケモンマスタ未登録だったため暫定値で追加
  // (species-data.ts参照、とくい分野・きのみ名は未確認)。
  // 食材はスロット1=トマト(あんみんトマト)、スロット2・3とも同じポテト形のアイコン
  // (ほっこりポテト)。
  entry({
    id: 'chat-import-matatsubomi-20260911',
    speciesId: 'マタツボミ',
    speciesName: 'マタツボミ',
    level: 15,
    nature: 'のんき',
    medal: 'none',
    caughtDate: '2026-09-11',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '最大所持数アップL' },
      { level: 25, skill: '食材確率アップS' },
      { level: 50, skill: 'おてつだいボーナス' },
      { level: 70, skill: 'おてつだいスピードS' },
      { level: 80, skill: '最大所持数アップM' },
    ],
    ingredients: ['あんみんトマト', 'ほっこりポテト', 'ほっこりポテト'],
    specialty: 'berry',
    berry: '',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-05 チャットに貼り付けられたカヌチャン(Lv.14, SP511、さみしがり、
  // 既存の2個体とはSP・性格・サブスキルが異なる別個体)のスクリーンショットから
  // 画像を直接目視して登録。食材はスロット1・3とも同じトマトの見た目のアイコン
  // (あんみんトマト)、スロット2はカカオ豆の見た目のアイコン(リラックスカカオ)。
  entry({
    id: 'chat-import-kanuchan-3-20261005',
    speciesId: 'カヌチャン',
    speciesName: 'カヌチャン',
    level: 14,
    nature: 'さみしがり',
    medal: 'none',
    caughtDate: '2026-10-05',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'げんき回復ボーナス' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: 'スキルレベルアップM' },
      { level: 70, skill: 'リサーチEXPボーナス' },
      { level: 80, skill: 'スキルレベルアップS' },
    ],
    ingredients: ['あんみんトマト', 'リラックスカカオ', 'あんみんトマト'],
    specialty: 'berry',
    berry: 'モモンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-06 チャットに貼り付けられたクワッス(Lv.14, SP498)のスクリーンショットから
  // 画像を直接目視して登録。食材はスロット1=豆房の見た目のアイコン(ワカクサ大豆)、
  // スロット2・3とも同じ長ねぎの見た目のアイコン(ふといながねぎ)。
  entry({
    id: 'chat-import-kuwassu-20261006',
    speciesId: 'クワッス',
    speciesName: 'クワッス',
    level: 14,
    nature: 'すなお',
    medal: 'none',
    caughtDate: '2026-10-06',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップM' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: 'スキル確率アップM' },
      { level: 80, skill: '睡眠EXPボーナス' },
    ],
    ingredients: ['ワカクサ大豆', 'ふといながねぎ', 'ふといながねぎ'],
    specialty: 'ingredient',
    berry: 'オレンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-07 チャットに貼り付けられたタマゲタケ(Lv.13, SP396)のスクリーンショットから
  // 画像を直接目視して登録。食材は3スロットとも同じキノコの見た目のアイコン
  // (あじわいキノコ)。
  entry({
    id: 'chat-import-tamagetake-20261007',
    speciesId: 'タマゲタケ',
    speciesName: 'タマゲタケ',
    level: 13,
    nature: 'ひかえめ',
    medal: 'none',
    caughtDate: '2026-10-07',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '最大所持数アップS' },
      { level: 25, skill: 'スキル確率アップM' },
      { level: 50, skill: '食材確率アップS' },
      { level: 70, skill: '最大所持数アップL' },
      { level: 80, skill: 'おてつだいスピードS' },
    ],
    ingredients: ['あじわいキノコ', 'あじわいキノコ', 'あじわいキノコ'],
    specialty: 'ingredient',
    berry: 'カゴのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-08 チャットに貼り付けられたユキカブリ(Lv.13, SP349)のスクリーンショットから
  // 画像を直接目視して登録。食材はスロット1・3とも同じトマトの見た目のアイコン
  // (あんみんトマト)、スロット2は卵形のアイコン(とくせんエッグ)。
  entry({
    id: 'chat-import-yukikaburi-20261008',
    speciesId: 'ユキカブリ',
    speciesName: 'ユキカブリ',
    level: 13,
    nature: 'しんちょう',
    medal: 'none',
    caughtDate: '2026-10-08',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキル確率アップS' },
      { level: 25, skill: '最大所持数アップL' },
      { level: 50, skill: 'スキルレベルアップS' },
      { level: 70, skill: '食材確率アップM' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['あんみんトマト', 'とくせんエッグ', 'あんみんトマト'],
    specialty: 'ingredient',
    berry: 'チーゴのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-09 チャットに貼り付けられたピンプク(Lv.13, SP409)のスクリーンショットから
  // 画像を直接目視して登録。食材はスロット1・2とも同じ卵形のアイコン(とくせんエッグ)、
  // スロット3は丸いポテト形のアイコン(ほっこりポテト)。
  entry({
    id: 'chat-import-pinpuku-20261009',
    speciesId: 'ピンプク',
    speciesName: 'ピンプク',
    level: 13,
    nature: 'ひかえめ',
    medal: 'none',
    caughtDate: '2026-10-09',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'ゆめのかけらボーナス' },
      { level: 25, skill: 'おてつだいボーナス' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: 'スキルレベルアップM' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['とくせんエッグ', 'とくせんエッグ', 'ほっこりポテト'],
    specialty: 'ingredient',
    berry: 'キーのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-10 チャットに貼り付けられたピンプク(Lv.14, SP382、のんき、
  // 既存個体とはSP・レベル・性格・サブスキルが異なる別個体)のスクリーンショットから
  // 画像を直接目視して登録。食材はスロット1=卵形のアイコン(とくせんエッグ)、
  // スロット2・3とも同じポテト形のアイコン(ほっこりポテト)。
  entry({
    id: 'chat-import-pinpuku-2-20261010',
    speciesId: 'ピンプク',
    speciesName: 'ピンプク',
    level: 14,
    nature: 'のんき',
    medal: 'none',
    caughtDate: '2026-10-10',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキル確率アップM' },
      { level: 25, skill: '最大所持数アップM' },
      { level: 50, skill: 'げんき回復ボーナス' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: 'おてつだいスピードS' },
    ],
    ingredients: ['とくせんエッグ', 'ほっこりポテト', 'ほっこりポテト'],
    specialty: 'ingredient',
    berry: 'キーのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-11 チャットに貼り付けられたピンプク(Lv.13, SP397、のうてんき、
  // 既存の2個体とはSP・性格・サブスキルが異なる別個体)のスクリーンショットから
  // 画像を直接目視して登録。食材はスロット1=卵形のアイコン(とくせんエッグ)、
  // スロット2・3とも同じポテト形のアイコン(ほっこりポテト)。
  entry({
    id: 'chat-import-pinpuku-3-20261011',
    speciesId: 'ピンプク',
    speciesName: 'ピンプク',
    level: 13,
    nature: 'のうてんき',
    medal: 'none',
    caughtDate: '2026-10-11',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '最大所持数アップM' },
      { level: 25, skill: 'スキル確率アップM' },
      { level: 50, skill: 'スキル確率アップS' },
      { level: 70, skill: '最大所持数アップL' },
      { level: 80, skill: 'おてつだいスピードM' },
    ],
    ingredients: ['とくせんエッグ', 'ほっこりポテト', 'ほっこりポテト'],
    specialty: 'ingredient',
    berry: 'キーのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-12 チャットに貼り付けられたピンプク2匹(SP363/Lv.14でがんばりや、
  // SP372/Lv.13でせっかち、SP・性格・サブスキルが異なる別個体)のスクリーンショットから
  // 画像を直接目視して登録。
  entry({
    id: 'chat-import-pinpuku-4-20261012',
    speciesId: 'ピンプク',
    speciesName: 'ピンプク',
    level: 14,
    nature: 'がんばりや',
    medal: 'none',
    caughtDate: '2026-10-12',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップS' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: '最大所持数アップS' },
    ],
    // 食材はスロット1・2とも同じ卵形のアイコン(とくせんエッグ)、
    // スロット3はポテト形のアイコン(ほっこりポテト)。
    ingredients: ['とくせんエッグ', 'とくせんエッグ', 'ほっこりポテト'],
    specialty: 'ingredient',
    berry: 'キーのみ',
    adopted: false,
    imageFileName: '',
  }),
  entry({
    id: 'chat-import-pinpuku-5-20261012',
    speciesId: 'ピンプク',
    speciesName: 'ピンプク',
    level: 13,
    nature: 'せっかち',
    medal: 'none',
    caughtDate: '2026-10-12',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'げんき回復ボーナス' },
      { level: 25, skill: '食材確率アップS' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: '食材確率アップM' },
    ],
    // 食材はスロット1=卵形(とくせんエッグ)、スロット2=ポテト形(ほっこりポテト)、
    // スロット3=蜜壷の形のアイコン(あまいミツ)。
    ingredients: ['とくせんエッグ', 'ほっこりポテト', 'あまいミツ'],
    specialty: 'ingredient',
    berry: 'キーのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-13 チャットに貼り付けられたヨーギラス(Lv.14, SP443、既存個体とは
  // レベル・サブスキルが異なる別個体)のスクリーンショットから画像を直接目視して登録。
  // 食材はスロット1・3とも同じジンジャーの根っこ状のアイコン(あったかジンジャー)、
  // スロット2は豆房状のアイコン(ワカクサ大豆)。
  entry({
    id: 'chat-import-yogirasu-2-20261013',
    speciesId: 'ヨーギラス',
    speciesName: 'ヨーギラス',
    level: 14,
    nature: 'さみしがり',
    medal: 'none',
    caughtDate: '2026-10-13',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップS' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: 'げんき回復ボーナス' },
      { level: 70, skill: 'リサーチEXPボーナス' },
      { level: 80, skill: '最大所持数アップM' },
    ],
    ingredients: ['あったかジンジャー', 'ワカクサ大豆', 'あったかジンジャー'],
    specialty: 'ingredient',
    berry: 'オボンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-14 チャットに貼り付けられたナックラー2匹(SP479/Lv.15でうっかりや、
  // SP413/Lv.14でせっかち、SP・性格・サブスキルが異なる別個体)のスクリーンショットから
  // 画像を直接目視して登録。食材はどちらもスロット1・3が同じアボカド形のアイコン
  // (つやつやアボカド)、スロット2が赤い葉の見た目のアイコン(げきからハーブ)。
  entry({
    id: 'chat-import-nakkuraa-20261014',
    speciesId: 'ナックラー',
    speciesName: 'ナックラー',
    level: 15,
    nature: 'うっかりや',
    medal: 'none',
    caughtDate: '2026-10-14',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップM' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: '睡眠EXPボーナス' },
      { level: 70, skill: 'げんき回復ボーナス' },
      { level: 80, skill: 'きのみの数S' },
    ],
    ingredients: ['つやつやアボカド', 'げきからハーブ', 'つやつやアボカド'],
    specialty: 'ingredient',
    berry: 'フィラのみ',
    adopted: false,
    imageFileName: '',
  }),
  entry({
    id: 'chat-import-nakkuraa-2-20261014',
    speciesId: 'ナックラー',
    speciesName: 'ナックラー',
    level: 14,
    nature: 'せっかち',
    medal: 'none',
    caughtDate: '2026-10-14',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'リサーチEXPボーナス' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: '最大所持数アップS' },
      { level: 70, skill: '食材確率アップS' },
      { level: 80, skill: 'おてつだいスピードM' },
    ],
    ingredients: ['つやつやアボカド', 'げきからハーブ', 'つやつやアボカド'],
    specialty: 'ingredient',
    berry: 'フィラのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-17 チャットに貼り付けられたミズゴロウ(Lv.14, SP489)のスクリーンショットから
  // 画像を直接目視して登録。出会ったフィールドはトープ洞窟。食材はスロット1が
  // ワカクサコーン、スロット2がモーモーミルク、スロット3があじわいキノコ。
  entry({
    id: 'chat-import-mizugorou-20261017',
    speciesId: 'ミズゴロウ',
    speciesName: 'ミズゴロウ',
    level: 14,
    nature: 'おだやか',
    medal: 'none',
    caughtDate: '2026-10-17',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいスピードS' },
      { level: 25, skill: '最大所持数アップL' },
      { level: 50, skill: 'スキルレベルアップS' },
      { level: 70, skill: '最大所持数アップM' },
      { level: 80, skill: '最大所持数アップS' },
    ],
    ingredients: ['ワカクサコーン', 'モーモーミルク', 'あじわいキノコ'],
    specialty: 'berry',
    berry: 'オレンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-18 チャットに貼り付けられたミズゴロウ(Lv.14, SP516, わんぱく)と
  // ヨーギラス(Lv.15, SP500, ひかえめ)のスクリーンショットから画像を直接目視して登録。
  // ミズゴロウはSP489の個体とは別個体。
  entry({
    id: 'chat-import-mizugorou-2-20261018',
    speciesId: 'ミズゴロウ',
    speciesName: 'ミズゴロウ',
    level: 14,
    nature: 'わんぱく',
    medal: 'none',
    caughtDate: '2026-10-18',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキル確率アップS' },
      { level: 25, skill: '食材確率アップM' },
      { level: 50, skill: '最大所持数アップM' },
      { level: 70, skill: 'おてつだいスピードS' },
      { level: 80, skill: 'おてつだいスピードM' },
    ],
    ingredients: ['ワカクサコーン', 'モーモーミルク', 'あじわいキノコ'],
    specialty: 'berry',
    berry: 'オレンのみ',
    adopted: false,
    imageFileName: '',
  }),
  entry({
    id: 'chat-import-yoogirasu-20261018',
    speciesId: 'ヨーギラス',
    speciesName: 'ヨーギラス',
    level: 15,
    nature: 'ひかえめ',
    medal: 'none',
    caughtDate: '2026-10-18',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'げんき回復ボーナス' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: 'おてつだいスピードM' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: 'スキルレベルアップM' },
    ],
    ingredients: ['あったかジンジャー', 'ワカクサ大豆', 'マメミート'],
    specialty: 'ingredient',
    berry: 'オボンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-19 チャットに貼り付けられたヨーギラス(Lv.13, SP494, おだやか)の
  // スクリーンショットから画像を直接目視して登録。食材はスロット1・2が
  // あったかジンジャー、スロット3がマメミート。
  entry({
    id: 'chat-import-yoogirasu-20261019',
    speciesId: 'ヨーギラス',
    speciesName: 'ヨーギラス',
    level: 13,
    nature: 'おだやか',
    medal: 'none',
    caughtDate: '2026-10-19',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'きのみの数S' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: '食材確率アップM' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: '睡眠EXPボーナス' },
    ],
    ingredients: ['あったかジンジャー', 'あったかジンジャー', 'マメミート'],
    specialty: 'ingredient',
    berry: 'オボンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-20 チャットに貼り付けられたコリンク(Lv.13, SP397, おとなしい)の
  // スクリーンショットから画像を直接目視して登録。出会ったフィールドはゴールド旧発電所。
  // 食材はスロット1があんみんトマト、スロット2・3がピュアなオイル。
  entry({
    id: 'chat-import-korinku-20261020',
    speciesId: 'コリンク',
    speciesName: 'コリンク',
    level: 13,
    nature: 'おとなしい',
    medal: 'none',
    caughtDate: '2026-10-20',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '最大所持数アップM' },
      { level: 25, skill: 'おてつだいスピードM' },
      { level: 50, skill: '食材確率アップM' },
      { level: 70, skill: 'スキル確率アップM' },
      { level: 80, skill: 'スキルレベルアップS' },
    ],
    ingredients: ['あんみんトマト', 'ピュアなオイル', 'ピュアなオイル'],
    specialty: 'ingredient',
    berry: 'ウブのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-21 チャットに貼り付けられたコリンク(Lv.13, SP407, うっかりや)の
  // スクリーンショットから画像を直接目視して登録。SP397の個体とは別個体。
  // 出会ったフィールドはゴールド旧発電所。食材はスロット1があんみんトマト、
  // スロット2がピュアなオイル、スロット3が豆粒の見た目のアイコン(めざましコーヒー)。
  entry({
    id: 'chat-import-korinku-20261021',
    speciesId: 'コリンク',
    speciesName: 'コリンク',
    level: 13,
    nature: 'うっかりや',
    medal: 'none',
    caughtDate: '2026-10-21',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキルレベルアップS' },
      { level: 25, skill: 'きのみの数S' },
      { level: 50, skill: '最大所持数アップM' },
      { level: 70, skill: '最大所持数アップL' },
      { level: 80, skill: 'おてつだいスピードS' },
    ],
    ingredients: ['あんみんトマト', 'ピュアなオイル', 'めざましコーヒー'],
    specialty: 'ingredient',
    berry: 'ウブのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-23 チャットに貼り付けられたアゴジムシ(Lv.14, SP492, むじゃき)の
  // スクリーンショットから画像を直接目視して登録。出会ったフィールドはゴールド旧発電所。
  // 食材は3スロットとも豆粒の見た目のアイコン(めざましコーヒー)。
  entry({
    id: 'chat-import-agojimushi-20261023',
    speciesId: 'アゴジムシ',
    speciesName: 'アゴジムシ',
    level: 14,
    nature: 'むじゃき',
    medal: 'none',
    caughtDate: '2026-10-23',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'きのみの数S' },
      { level: 25, skill: '睡眠EXPボーナス' },
      { level: 50, skill: '最大所持数アップM' },
      { level: 70, skill: 'おてつだいスピードS' },
      { level: 80, skill: 'スキルレベルアップS' },
    ],
    ingredients: ['めざましコーヒー', 'めざましコーヒー', 'めざましコーヒー'],
    specialty: 'ingredient',
    berry: 'ラムのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-23 チャットに貼り付けられたバケッチャ(Lv.14, SP454, うっかりや)の
  // スクリーンショットから画像を直接目視して登録。サイズはユーザー申告で「大きいやつ」
  // のためおおだまとした。出会ったフィールドはゴールド旧発電所。食材は3スロットとも
  // ずっしりカボチャ。
  entry({
    id: 'chat-import-bakeccha-20261023',
    speciesId: 'バケッチャ(おおだま)',
    speciesName: 'バケッチャ(おおだま)',
    level: 14,
    nature: 'うっかりや',
    medal: 'none',
    caughtDate: '2026-10-23',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '最大所持数アップS' },
      { level: 25, skill: '食材確率アップS' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: 'おてつだいスピードM' },
    ],
    ingredients: ['ずっしりカボチャ', 'ずっしりカボチャ', 'ずっしりカボチャ'],
    specialty: 'ingredient',
    berry: 'ブリーのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-24 チャットに貼り付けられたコリンク(Lv.15, SP419, いじっぱり)の
  // スクリーンショットから画像を直接目視して登録。SP397・SP407の個体とは別個体。
  // 出会ったフィールドはゴールド旧発電所。食材はスロット1・3があんみんトマト、
  // スロット2がピュアなオイル。
  entry({
    id: 'chat-import-korinku-20261024',
    speciesId: 'コリンク',
    speciesName: 'コリンク',
    level: 15,
    nature: 'いじっぱり',
    medal: 'none',
    caughtDate: '2026-10-24',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいスピードS' },
      { level: 25, skill: 'スキルレベルアップS' },
      { level: 50, skill: '最大所持数アップL' },
      { level: 70, skill: 'スキル確率アップM' },
      { level: 80, skill: 'ゆめのかけらボーナス' },
    ],
    ingredients: ['あんみんトマト', 'ピュアなオイル', 'あんみんトマト'],
    specialty: 'ingredient',
    berry: 'ウブのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-25 チャットに貼り付けられたキャタピー(Lv.13, SP367, なまいき)の
  // スクリーンショットから画像を直接目視して登録。出会ったフィールドはゴールド旧発電所。
  // 食材はスロット1・3があまいミツ、スロット2があんみんトマト。
  entry({
    id: 'chat-import-kyatapii-20261025',
    speciesId: 'キャタピー',
    speciesName: 'キャタピー',
    level: 13,
    nature: 'なまいき',
    medal: 'none',
    caughtDate: '2026-10-25',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキル確率アップS' },
      { level: 25, skill: '最大所持数アップS' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: '食材確率アップS' },
      { level: 80, skill: 'ゆめのかけらボーナス' },
    ],
    ingredients: ['あまいミツ', 'あんみんトマト', 'あまいミツ'],
    specialty: 'berry',
    berry: 'ラムのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-26 チャットに貼り付けられたデデンネ(Lv.22, SP747, きまぐれ)の
  // スクリーンショットから画像を直接目視して登録。出会ったフィールドはゴールド旧発電所。
  // 食材はスロット1・3がとくせんリンゴ、スロット2がリラックスカカオ。
  entry({
    id: 'chat-import-dedenne-20261026',
    speciesId: 'デデンネ',
    speciesName: 'デデンネ',
    level: 22,
    nature: 'きまぐれ',
    medal: 'none',
    caughtDate: '2026-10-26',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップM' },
      { level: 25, skill: 'スキルレベルアップS' },
      { level: 50, skill: 'スキル確率アップM' },
      { level: 70, skill: '最大所持数アップL' },
      { level: 80, skill: 'おてつだいスピードM' },
    ],
    ingredients: ['とくせんリンゴ', 'リラックスカカオ', 'とくせんリンゴ'],
    specialty: 'skill',
    berry: 'ウブのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-28 チャットに貼り付けられたヨーギラス(Lv.14, SP530, のんき)の
  // スクリーンショットから画像を直接目視して登録。出会ったフィールドはワカクサ本島。
  // 食材はスロット1があったかジンジャー、スロット2がワカクサ大豆、スロット3がマメミート。
  entry({
    id: 'chat-import-yoogirasu-20261028',
    speciesId: 'ヨーギラス',
    speciesName: 'ヨーギラス',
    level: 14,
    nature: 'のんき',
    medal: 'none',
    caughtDate: '2026-10-28',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '睡眠EXPボーナス' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: '食材確率アップS' },
      { level: 70, skill: '最大所持数アップM' },
      { level: 80, skill: 'スキル確率アップS' },
    ],
    ingredients: ['あったかジンジャー', 'ワカクサ大豆', 'マメミート'],
    specialty: 'ingredient',
    berry: 'オボンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-10-31 チャットに貼り付けられたカゲボウズ(Lv.13, SP458, ひかえめ)と
  // カヌチャン(Lv.15, SP457, のうてんき)のスクリーンショットから画像を直接目視して登録。
  // 出会ったフィールドはどちらもワカクサ本島。食材はカゲボウズがピュアなオイル /
  // あったかジンジャー / あじわいキノコ、カヌチャンがあんみんトマト / リラックスカカオ /
  // リラックスカカオ。
  entry({
    id: 'chat-import-kageboudu-20261031',
    speciesId: 'カゲボウズ',
    speciesName: 'カゲボウズ',
    level: 13,
    nature: 'ひかえめ',
    medal: 'none',
    caughtDate: '2026-10-31',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいスピードS' },
      { level: 25, skill: '食材確率アップM' },
      { level: 50, skill: 'スキル確率アップM' },
      { level: 70, skill: 'おてつだいスピードM' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['ピュアなオイル', 'あったかジンジャー', 'あじわいキノコ'],
    specialty: 'berry',
    berry: 'ブリーのみ',
    adopted: false,
    imageFileName: '',
  }),
  entry({
    id: 'chat-import-kanuchan-20261031',
    speciesId: 'カヌチャン',
    speciesName: 'カヌチャン',
    level: 15,
    nature: 'のうてんき',
    medal: 'none',
    caughtDate: '2026-10-31',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキル確率アップM' },
      { level: 25, skill: '最大所持数アップS' },
      { level: 50, skill: '食材確率アップM' },
      { level: 70, skill: 'スキル確率アップS' },
      { level: 80, skill: 'スキルレベルアップS' },
    ],
    ingredients: ['あんみんトマト', 'リラックスカカオ', 'リラックスカカオ'],
    specialty: 'berry',
    berry: 'モモンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-01 チャットに貼り付けられたムウマ(Lv.24, SP738, すなお)の
  // スクリーンショットから画像を直接目視して登録。出会ったフィールドはワカクサ本島。
  // 食材はスロット1がほっこりポテト、スロット2・3がめざましコーヒー。
  entry({
    id: 'chat-import-muuma-20261101',
    speciesId: 'ムウマ',
    speciesName: 'ムウマ',
    level: 24,
    nature: 'すなお',
    medal: 'none',
    caughtDate: '2026-11-01',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップM' },
      { level: 25, skill: 'スキル確率アップM' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: 'きのみの数S' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['ほっこりポテト', 'めざましコーヒー', 'めざましコーヒー'],
    specialty: 'skill',
    berry: 'ブリーのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-03 チャットに貼り付けられたキャタピー(Lv.15, SP379, うっかりや)の
  // スクリーンショットから画像を直接目視して登録。SP367の個体とは別個体。
  // 食材はスロット1・2があまいミツ、スロット3がワカクサ大豆。
  entry({
    id: 'chat-import-kyatapii-20261103',
    speciesId: 'キャタピー',
    speciesName: 'キャタピー',
    level: 15,
    nature: 'うっかりや',
    medal: 'none',
    caughtDate: '2026-11-03',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップS' },
      { level: 25, skill: 'おてつだいボーナス' },
      { level: 50, skill: '食材確率アップM' },
      { level: 70, skill: 'おてつだいスピードM' },
      { level: 80, skill: 'きのみの数S' },
    ],
    ingredients: ['あまいミツ', 'あまいミツ', 'ワカクサ大豆'],
    specialty: 'berry',
    berry: 'ラムのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-05 チャットに貼り付けられたデデンネ(Lv.21, SP808, しんちょう)の
  // スクリーンショットから画像を直接目視して登録。SP747の個体とは別個体。
  // 出会ったフィールドはゴールド旧発電所。食材はスロット1・2がとくせんリンゴ、
  // スロット3がリラックスカカオ。
  entry({
    id: 'chat-import-dedenne-20261105',
    speciesId: 'デデンネ',
    speciesName: 'デデンネ',
    level: 21,
    nature: 'しんちょう',
    medal: 'none',
    caughtDate: '2026-11-05',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '最大所持数アップS' },
      { level: 25, skill: 'スキル確率アップM' },
      { level: 50, skill: 'スキル確率アップS' },
      { level: 70, skill: '最大所持数アップL' },
      { level: 80, skill: 'おてつだいスピードS' },
    ],
    ingredients: ['とくせんリンゴ', 'とくせんリンゴ', 'リラックスカカオ'],
    specialty: 'skill',
    berry: 'ウブのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-05 チャットに貼り付けられたコリンク(Lv.14, SP427, おくびょう)の
  // スクリーンショットから画像を直接目視して登録。SP397・SP407・SP419の個体とは別個体。
  // 出会ったフィールドはゴールド旧発電所。食材はスロット1があんみんトマト、
  // スロット2がピュアなオイル、スロット3がめざましコーヒー。
  entry({
    id: 'chat-import-korinku-20261105',
    speciesId: 'コリンク',
    speciesName: 'コリンク',
    level: 14,
    nature: 'おくびょう',
    medal: 'none',
    caughtDate: '2026-11-05',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'げんき回復ボーナス' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: 'おてつだいスピードM' },
      { level: 70, skill: 'おてつだいボーナス' },
      { level: 80, skill: 'ゆめのかけらボーナス' },
    ],
    ingredients: ['あんみんトマト', 'ピュアなオイル', 'めざましコーヒー'],
    specialty: 'ingredient',
    berry: 'ウブのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-06 チャットに貼り付けられたコリンク(Lv.15, SP446, すなお)と
  // ルクシオ(Lv.21, SP637, いじっぱり)のスクリーンショットから画像を直接目視して登録。
  // コリンクはこれまでの個体とは別個体。出会ったフィールドはどちらもゴールド旧発電所。
  // 食材はコリンクがあんみんトマト / ピュアなオイル / ピュアなオイル、
  // ルクシオがあんみんトマト / あんみんトマト / ピュアなオイル。
  entry({
    id: 'chat-import-korinku-20261106',
    speciesId: 'コリンク',
    speciesName: 'コリンク',
    level: 15,
    nature: 'すなお',
    medal: 'none',
    caughtDate: '2026-11-06',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキルレベルアップM' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: '食材確率アップM' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: '最大所持数アップS' },
    ],
    ingredients: ['あんみんトマト', 'ピュアなオイル', 'ピュアなオイル'],
    specialty: 'ingredient',
    berry: 'ウブのみ',
    adopted: false,
    imageFileName: '',
  }),
  entry({
    id: 'chat-import-rukushio-20261106',
    speciesId: 'ルクシオ',
    speciesName: 'ルクシオ',
    level: 21,
    nature: 'いじっぱり',
    medal: 'none',
    caughtDate: '2026-11-06',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいスピードS' },
      { level: 25, skill: '最大所持数アップL' },
      { level: 50, skill: '最大所持数アップS' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: 'スキル確率アップS' },
    ],
    ingredients: ['あんみんトマト', 'あんみんトマト', 'ピュアなオイル'],
    specialty: 'ingredient',
    berry: 'ウブのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-07 チャットに貼り付けられたアゴジムシ(Lv.14, SP402, まじめ)の
  // スクリーンショットから画像を直接目視して登録。SP492の個体とは別個体。
  // 出会ったフィールドはゴールド旧発電所。食材はスロット1がめざましコーヒー、
  // スロット2があじわいキノコ、スロット3があまいミツ。
  entry({
    id: 'chat-import-agojimushi-20261107',
    speciesId: 'アゴジムシ',
    speciesName: 'アゴジムシ',
    level: 14,
    nature: 'まじめ',
    medal: 'none',
    caughtDate: '2026-11-07',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '最大所持数アップS' },
      { level: 25, skill: '最大所持数アップL' },
      { level: 50, skill: 'スキル確率アップM' },
      { level: 70, skill: 'おてつだいスピードS' },
      { level: 80, skill: '最大所持数アップM' },
    ],
    ingredients: ['めざましコーヒー', 'あじわいキノコ', 'あまいミツ'],
    specialty: 'ingredient',
    berry: 'ラムのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-09 チャットに貼り付けられたコリンク(Lv.14, SP444, むじゃき)の
  // スクリーンショットから画像を直接目視して登録。これまでのコリンクとは別個体。
  // 出会ったフィールドはゴールド旧発電所。食材はスロット1・2があんみんトマト、
  // スロット3がピュアなオイル。
  entry({
    id: 'chat-import-korinku-20261109',
    speciesId: 'コリンク',
    speciesName: 'コリンク',
    level: 14,
    nature: 'むじゃき',
    medal: 'none',
    caughtDate: '2026-11-09',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいボーナス' },
      { level: 25, skill: '食材確率アップS' },
      { level: 50, skill: '食材確率アップM' },
      { level: 70, skill: '最大所持数アップL' },
      { level: 80, skill: 'スキル確率アップM' },
    ],
    ingredients: ['あんみんトマト', 'あんみんトマト', 'ピュアなオイル'],
    specialty: 'ingredient',
    berry: 'ウブのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-10 チャットに貼り付けられたナックラー(Lv.13, SP442, れいせい)の
  // スクリーンショットから画像を直接目視して登録。これまでのナックラーとは別個体。
  // 出会ったフィールドはトープ洞窟。食材はスロット1がつやつやアボカド、
  // スロット2・3がげきからハーブ。
  entry({
    id: 'chat-import-nakkuraa-20261110',
    speciesId: 'ナックラー',
    speciesName: 'ナックラー',
    level: 13,
    nature: 'れいせい',
    medal: 'none',
    caughtDate: '2026-11-10',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキルレベルアップM' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: '最大所持数アップS' },
      { level: 70, skill: 'おてつだいスピードM' },
      { level: 80, skill: '最大所持数アップL' },
    ],
    ingredients: ['つやつやアボカド', 'げきからハーブ', 'げきからハーブ'],
    specialty: 'ingredient',
    berry: 'フィラのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-11 チャットに貼り付けられたサナギラス(Lv.19, SP652, おだやか)の
  // スクリーンショットから画像を直接目視して登録。出会ったフィールドはトープ洞窟。
  // 食材はスロット1があったかジンジャー、スロット2・3がワカクサ大豆。
  entry({
    id: 'chat-import-sanagirasu-20261111',
    speciesId: 'サナギラス',
    speciesName: 'サナギラス',
    level: 19,
    nature: 'おだやか',
    medal: 'none',
    caughtDate: '2026-11-11',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップM' },
      { level: 25, skill: '食材確率アップS' },
      { level: 50, skill: 'スキルレベルアップS' },
      { level: 70, skill: 'おてつだいスピードM' },
      { level: 80, skill: 'スキル確率アップM' },
    ],
    ingredients: ['あったかジンジャー', 'ワカクサ大豆', 'ワカクサ大豆'],
    specialty: 'ingredient',
    berry: 'オボンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-12 チャットに貼り付けられたナックラー(Lv.15, SP424, せっかち)の
  // スクリーンショットから画像を直接目視して登録。これまでのナックラーとは別個体。
  // 食材はスロット1・3がつやつやアボカド、スロット2がげきからハーブ。
  entry({
    id: 'chat-import-nakkuraa-20261112',
    speciesId: 'ナックラー',
    speciesName: 'ナックラー',
    level: 15,
    nature: 'せっかち',
    medal: 'none',
    caughtDate: '2026-11-12',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいボーナス' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: 'スキル確率アップM' },
      { level: 70, skill: 'ゆめのかけらボーナス' },
      { level: 80, skill: '最大所持数アップL' },
    ],
    ingredients: ['つやつやアボカド', 'げきからハーブ', 'つやつやアボカド'],
    specialty: 'ingredient',
    berry: 'フィラのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-13 チャットに貼り付けられたヨーギラス(Lv.14, SP493, きまぐれ)の
  // スクリーンショットから画像を直接目視して登録。これまでのヨーギラスとは別個体。
  // 出会ったフィールドはトープ洞窟。食材はスロット1・2があったかジンジャー、
  // スロット3がワカクサ大豆。
  entry({
    id: 'chat-import-yoogirasu-20261113',
    speciesId: 'ヨーギラス',
    speciesName: 'ヨーギラス',
    level: 14,
    nature: 'きまぐれ',
    medal: 'none',
    caughtDate: '2026-11-13',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいボーナス' },
      { level: 25, skill: 'げんき回復ボーナス' },
      { level: 50, skill: '最大所持数アップS' },
      { level: 70, skill: 'おてつだいスピードM' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['あったかジンジャー', 'あったかジンジャー', 'ワカクサ大豆'],
    specialty: 'ingredient',
    berry: 'オボンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-14 チャットに貼り付けられたヒコザル(Lv.15, SP541, きまぐれ)と
  // ナックラー(Lv.15, SP462, きまぐれ)のスクリーンショットから画像を直接目視して登録。
  // 出会ったフィールドはどちらもトープ洞窟。ナックラーはこれまでの個体とは別個体。
  // 食材はヒコザルが3スロットともげきからハーブ、ナックラーがつやつやアボカド /
  // つやつやアボカド / ワカクサ大豆。
  entry({
    id: 'chat-import-hikozaru-20261114',
    speciesId: 'ヒコザル',
    speciesName: 'ヒコザル',
    level: 15,
    nature: 'きまぐれ',
    medal: 'none',
    caughtDate: '2026-11-14',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '睡眠EXPボーナス' },
      { level: 25, skill: '最大所持数アップS' },
      { level: 50, skill: '最大所持数アップM' },
      { level: 70, skill: 'リサーチEXPボーナス' },
      { level: 80, skill: 'スキル確率アップS' },
    ],
    ingredients: ['げきからハーブ', 'げきからハーブ', 'げきからハーブ'],
    specialty: 'skill',
    berry: 'ヒメリのみ',
    adopted: false,
    imageFileName: '',
  }),
  entry({
    id: 'chat-import-nakkuraa-20261114',
    speciesId: 'ナックラー',
    speciesName: 'ナックラー',
    level: 15,
    nature: 'きまぐれ',
    medal: 'none',
    caughtDate: '2026-11-14',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'ゆめのかけらボーナス' },
      { level: 25, skill: '最大所持数アップS' },
      { level: 50, skill: '最大所持数アップL' },
      { level: 70, skill: 'スキルレベルアップM' },
      { level: 80, skill: 'スキル確率アップS' },
    ],
    ingredients: ['つやつやアボカド', 'つやつやアボカド', 'ワカクサ大豆'],
    specialty: 'ingredient',
    berry: 'フィラのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-15 チャットに貼り付けられたナックラー(Lv.14, SP450, まじめ)の
  // スクリーンショットから画像を直接目視して登録。これまでのナックラーとは別個体。
  // 出会ったフィールドはトープ洞窟。食材はスロット1・2がつやつやアボカド、
  // スロット3がワカクサ大豆。
  entry({
    id: 'chat-import-nakkuraa-20261115',
    speciesId: 'ナックラー',
    speciesName: 'ナックラー',
    level: 14,
    nature: 'まじめ',
    medal: 'none',
    caughtDate: '2026-11-15',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'ゆめのかけらボーナス' },
      { level: 25, skill: '食材確率アップS' },
      { level: 50, skill: 'げんき回復ボーナス' },
      { level: 70, skill: 'スキル確率アップS' },
      { level: 80, skill: '最大所持数アップL' },
    ],
    ingredients: ['つやつやアボカド', 'つやつやアボカド', 'ワカクサ大豆'],
    specialty: 'ingredient',
    berry: 'フィラのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-17/18 チャットに貼り付けられたモンメン(Lv.15, SP426, むじゃき)と
  // キモリ(Lv.15, SP559, わんぱく)のスクリーンショットから画像を直接目視して登録。
  // 出会ったフィールドはどちらもシアンの砂浜。食材はモンメンが3スロットとも
  // ひとくちナッツ、キモリがとくせんエッグ / とくせんエッグ / めざましコーヒー。
  entry({
    id: 'chat-import-monmen-20261117',
    speciesId: 'モンメン',
    speciesName: 'モンメン',
    level: 15,
    nature: 'むじゃき',
    medal: 'none',
    caughtDate: '2026-11-17',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップM' },
      { level: 25, skill: 'リサーチEXPボーナス' },
      { level: 50, skill: '最大所持数アップS' },
      { level: 70, skill: '食材確率アップS' },
      { level: 80, skill: '最大所持数アップM' },
    ],
    ingredients: ['ひとくちナッツ', 'ひとくちナッツ', 'ひとくちナッツ'],
    specialty: 'ingredient',
    berry: 'モモンのみ',
    adopted: false,
    imageFileName: '',
  }),
  entry({
    id: 'chat-import-kimori-20261118',
    speciesId: 'キモリ',
    speciesName: 'キモリ',
    level: 15,
    nature: 'わんぱく',
    medal: 'none',
    caughtDate: '2026-11-18',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'リサーチEXPボーナス' },
      { level: 25, skill: '食材確率アップM' },
      { level: 50, skill: '最大所持数アップS' },
      { level: 70, skill: 'スキル確率アップS' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['とくせんエッグ', 'とくせんエッグ', 'めざましコーヒー'],
    specialty: 'skill',
    berry: 'ドリのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-19 チャットに貼り付けられたホゲータ(Lv.13, SP499, のんき)の
  // スクリーンショットから画像を直接目視して登録。出会ったフィールドはシアンの砂浜。
  // 食材はスロット1がとくせんリンゴ、スロット2がマメミート、スロット3がげきからハーブ。
  entry({
    id: 'chat-import-hogeeta-20261119',
    speciesId: 'ホゲータ',
    speciesName: 'ホゲータ',
    level: 13,
    nature: 'のんき',
    medal: 'none',
    caughtDate: '2026-11-19',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップS' },
      { level: 25, skill: '最大所持数アップM' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: 'リサーチEXPボーナス' },
    ],
    ingredients: ['とくせんリンゴ', 'マメミート', 'げきからハーブ'],
    specialty: 'ingredient',
    berry: 'ヒメリのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-21 チャットに貼り付けられたゴクリン(Lv.14, SP434, れいせい)の
  // スクリーンショットから画像を直接目視して登録。出会ったフィールドはシアンの砂浜。
  // 食材はスロット1がワカクサ大豆、スロット2があじわいキノコ、スロット3があまいミツ。
  entry({
    id: 'chat-import-gokurin-20261121',
    speciesId: 'ゴクリン',
    speciesName: 'ゴクリン',
    level: 14,
    nature: 'れいせい',
    medal: 'none',
    caughtDate: '2026-11-21',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキルレベルアップS' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: 'スキル確率アップS' },
      { level: 70, skill: '食材確率アップM' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['ワカクサ大豆', 'あじわいキノコ', 'あまいミツ'],
    specialty: 'skill',
    berry: 'カゴのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-22 チャットに貼り付けられたワニノコ(Lv.14, SP504, おくびょう)の
  // スクリーンショットから画像を直接目視して登録。出会ったフィールドはシアンの砂浜。
  // 食材はスロット1・2がマメミート、スロット3がピュアなオイル。
  entry({
    id: 'chat-import-waninoko-20261122',
    speciesId: 'ワニノコ',
    speciesName: 'ワニノコ',
    level: 14,
    nature: 'おくびょう',
    medal: 'none',
    caughtDate: '2026-11-22',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいスピードM' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: 'スキル確率アップS' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: 'げんき回復ボーナス' },
    ],
    ingredients: ['マメミート', 'マメミート', 'ピュアなオイル'],
    specialty: 'berry',
    berry: 'オレンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-23 チャットに貼り付けられたゴクリン(Lv.14, SP341, むじゃき)の
  // スクリーンショットから画像を直接目視して登録。SP434の個体とは別個体。
  // 出会ったフィールドはシアンの砂浜。食材は3スロットともワカクサ大豆。
  entry({
    id: 'chat-import-gokurin-20261123',
    speciesId: 'ゴクリン',
    speciesName: 'ゴクリン',
    level: 14,
    nature: 'むじゃき',
    medal: 'none',
    caughtDate: '2026-11-23',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '最大所持数アップS' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: '食材確率アップS' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: '最大所持数アップM' },
    ],
    ingredients: ['ワカクサ大豆', 'ワカクサ大豆', 'ワカクサ大豆'],
    specialty: 'skill',
    berry: 'カゴのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-24/25 チャットに貼り付けられたアゴジムシ(Lv.14, SP393, さみしがり)と
  // ココドラ(Lv.13, SP412, やんちゃ)のスクリーンショットから画像を直接目視して登録。
  // アゴジムシはこれまでの個体とは別個体で、出会ったフィールドはゴールド旧発電所。
  // 食材はアゴジムシが3スロットともめざましコーヒー(アイコンは上部が見切れているが
  // 個数x2/x5/x7が同構成の既存個体と一致)、ココドラがマメミート / マメミート /
  // めざましコーヒー。
  entry({
    id: 'chat-import-agojimushi-20261124',
    speciesId: 'アゴジムシ',
    speciesName: 'アゴジムシ',
    level: 14,
    nature: 'さみしがり',
    medal: 'none',
    caughtDate: '2026-11-24',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキル確率アップS' },
      { level: 25, skill: '食材確率アップS' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: 'スキル確率アップM' },
      { level: 80, skill: '最大所持数アップM' },
    ],
    ingredients: ['めざましコーヒー', 'めざましコーヒー', 'めざましコーヒー'],
    specialty: 'ingredient',
    berry: 'ラムのみ',
    adopted: false,
    imageFileName: '',
  }),
  entry({
    id: 'chat-import-kokodora-20261125',
    speciesId: 'ココドラ',
    speciesName: 'ココドラ',
    level: 13,
    nature: 'やんちゃ',
    medal: 'none',
    caughtDate: '2026-11-25',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップS' },
      { level: 25, skill: '最大所持数アップL' },
      { level: 50, skill: 'スキル確率アップS' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: '最大所持数アップM' },
    ],
    ingredients: ['マメミート', 'マメミート', 'めざましコーヒー'],
    specialty: 'ingredient',
    berry: 'ベリブのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-24 チャットに貼り付けられたカゲボウズ(Lv.14, がんばりや)の
  // スクリーンショットから画像を直接目視して登録。SPは通知に隠れて読めず。
  // SP458の個体とは別個体。出会ったフィールドはゴールド旧発電所。
  // 食材はスロット1・2がピュアなオイル、スロット3があったかジンジャー。
  entry({
    id: 'chat-import-kageboudu-20261124',
    speciesId: 'カゲボウズ',
    speciesName: 'カゲボウズ',
    level: 14,
    nature: 'がんばりや',
    medal: 'none',
    caughtDate: '2026-11-24',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキルレベルアップS' },
      { level: 25, skill: 'スキル確率アップM' },
      { level: 50, skill: '最大所持数アップS' },
      { level: 70, skill: '食材確率アップM' },
      { level: 80, skill: '最大所持数アップM' },
    ],
    ingredients: ['ピュアなオイル', 'ピュアなオイル', 'あったかジンジャー'],
    specialty: 'berry',
    berry: 'ブリーのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-26 チャットに貼り付けられたココドラ(Lv.13, SP424, せっかち)の
  // スクリーンショットから画像を直接目視して登録。SP412の個体とは別個体。
  // 出会ったフィールドはゴールド旧発電所。食材はスロット1がマメミート、
  // スロット2がめざましコーヒー、スロット3がワカクサ大豆。
  entry({
    id: 'chat-import-kokodora-20261126',
    speciesId: 'ココドラ',
    speciesName: 'ココドラ',
    level: 13,
    nature: 'せっかち',
    medal: 'none',
    caughtDate: '2026-11-26',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'きのみの数S' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: '最大所持数アップL' },
    ],
    ingredients: ['マメミート', 'めざましコーヒー', 'ワカクサ大豆'],
    specialty: 'ingredient',
    berry: 'ベリブのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-27 チャットに貼り付けられたコリンク(Lv.14, SP445, うっかりや)の
  // スクリーンショットから画像を直接目視して登録。これまでのコリンクとは別個体。
  // 出会ったフィールドはゴールド旧発電所。食材はスロット1があんみんトマト、
  // スロット2・3がピュアなオイル。
  entry({
    id: 'chat-import-korinku-20261127',
    speciesId: 'コリンク',
    speciesName: 'コリンク',
    level: 14,
    nature: 'うっかりや',
    medal: 'none',
    caughtDate: '2026-11-27',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキルレベルアップM' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: 'スキル確率アップM' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['あんみんトマト', 'ピュアなオイル', 'ピュアなオイル'],
    specialty: 'ingredient',
    berry: 'ウブのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-11-29 チャットに貼り付けられたキャタピー(Lv.14, SP411, ゆうかん)の
  // スクリーンショットから画像を直接目視して登録。これまでのキャタピーとは別個体。
  // 出会ったフィールドはゴールド旧発電所。食材はスロット1があまいミツ、
  // スロット2があんみんトマト、スロット3がワカクサ大豆。
  entry({
    id: 'chat-import-kyatapii-20261129',
    speciesId: 'キャタピー',
    speciesName: 'キャタピー',
    level: 14,
    nature: 'ゆうかん',
    medal: 'none',
    caughtDate: '2026-11-29',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '食材確率アップS' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: 'スキル確率アップS' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: 'スキル確率アップM' },
    ],
    ingredients: ['あまいミツ', 'あんみんトマト', 'ワカクサ大豆'],
    specialty: 'berry',
    berry: 'ラムのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-03 チャットに貼り付けられたナックラー(Lv.14, SP429, おだやか)の
  // スクリーンショットから画像を直接目視して登録。これまでのナックラーとは別個体。
  // 出会ったフィールドはアンバー渓谷。食材はスロット1がつやつやアボカド、
  // スロット2・3がげきからハーブ。
  entry({
    id: 'chat-import-nakkuraa-20261203',
    speciesId: 'ナックラー',
    speciesName: 'ナックラー',
    level: 14,
    nature: 'おだやか',
    medal: 'none',
    caughtDate: '2026-12-03',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'げんき回復ボーナス' },
      { level: 25, skill: 'きのみの数S' },
      { level: 50, skill: '最大所持数アップL' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: 'おてつだいボーナス' },
    ],
    ingredients: ['つやつやアボカド', 'げきからハーブ', 'げきからハーブ'],
    specialty: 'ingredient',
    berry: 'フィラのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-01/02 チャットに貼り付けられたナックラー(Lv.14, SP450, すなお)と
  // ピンプク(Lv.14, SP377, せっかち)のスクリーンショットから画像を直接目視して登録。
  // 出会ったフィールドはどちらもアンバー渓谷。ナックラーはSP450・まじめの個体とは
  // 性格・サブスキルが異なる別個体。食材はナックラーがつやつやアボカド /
  // げきからハーブ / げきからハーブ、ピンプクがとくせんエッグ / とくせんエッグ /
  // ほっこりポテト。
  entry({
    id: 'chat-import-nakkuraa-20261201',
    speciesId: 'ナックラー',
    speciesName: 'ナックラー',
    level: 14,
    nature: 'すなお',
    medal: 'none',
    caughtDate: '2026-12-01',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'げんき回復ボーナス' },
      { level: 25, skill: '最大所持数アップS' },
      { level: 50, skill: '最大所持数アップM' },
      { level: 70, skill: 'スキル確率アップM' },
      { level: 80, skill: 'おてつだいスピードM' },
    ],
    ingredients: ['つやつやアボカド', 'げきからハーブ', 'げきからハーブ'],
    specialty: 'ingredient',
    berry: 'フィラのみ',
    adopted: false,
    imageFileName: '',
  }),
  entry({
    id: 'chat-import-pinpuku-20261202',
    speciesId: 'ピンプク',
    speciesName: 'ピンプク',
    level: 14,
    nature: 'せっかち',
    medal: 'none',
    caughtDate: '2026-12-02',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'リサーチEXPボーナス' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: '最大所持数アップS' },
      { level: 70, skill: 'おてつだいスピードS' },
      { level: 80, skill: 'おてつだいスピードM' },
    ],
    ingredients: ['とくせんエッグ', 'とくせんエッグ', 'ほっこりポテト'],
    specialty: 'ingredient',
    berry: 'キーのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-01 チャットに貼り付けられたピンプク(Lv.13, SP440, ずぶとい)の
  // スクリーンショットから画像を直接目視して登録。これまでのピンプクとは別個体。
  // 出会ったフィールドはアンバー渓谷。食材はスロット1・2がとくせんエッグ、
  // スロット3がほっこりポテト。
  entry({
    id: 'chat-import-pinpuku-20261201',
    speciesId: 'ピンプク',
    speciesName: 'ピンプク',
    level: 13,
    nature: 'ずぶとい',
    medal: 'none',
    caughtDate: '2026-12-01',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'きのみの数S' },
      { level: 25, skill: 'おてつだいスピードM' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: 'スキル確率アップS' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['とくせんエッグ', 'とくせんエッグ', 'ほっこりポテト'],
    specialty: 'ingredient',
    berry: 'キーのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-05 チャットに貼り付けられたタツベイ(Lv.14, SP524, うっかりや)と
  // ヨーギラス(Lv.13, SP482, すなお)のスクリーンショットから画像を直接目視して登録。
  // 出会ったフィールドはどちらもアンバー渓谷。ヨーギラスはこれまでの個体とは別個体。
  // 食材はタツベイがほっこりポテト / あったかジンジャー / ほっこりポテト、
  // ヨーギラスが3スロットともあったかジンジャー。
  entry({
    id: 'chat-import-tatsubei-20261205',
    speciesId: 'タツベイ',
    speciesName: 'タツベイ',
    level: 14,
    nature: 'うっかりや',
    medal: 'none',
    caughtDate: '2026-12-05',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'げんき回復ボーナス' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: '食材確率アップS' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: '最大所持数アップM' },
    ],
    ingredients: ['ほっこりポテト', 'あったかジンジャー', 'ほっこりポテト'],
    specialty: 'berry',
    berry: 'ヤチェのみ',
    adopted: false,
    imageFileName: '',
  }),
  entry({
    id: 'chat-import-yoogirasu-20261205',
    speciesId: 'ヨーギラス',
    speciesName: 'ヨーギラス',
    level: 13,
    nature: 'すなお',
    medal: 'none',
    caughtDate: '2026-12-05',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'ゆめのかけらボーナス' },
      { level: 25, skill: '最大所持数アップS' },
      { level: 50, skill: 'おてつだいスピードM' },
      { level: 70, skill: 'おてつだいスピードS' },
      { level: 80, skill: 'スキル確率アップS' },
    ],
    ingredients: ['あったかジンジャー', 'あったかジンジャー', 'あったかジンジャー'],
    specialty: 'ingredient',
    berry: 'オボンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-04 チャットに貼り付けられたエレズン(Lv.14, SP420, ゆうかん)と
  // ヨーギラス(Lv.13, SP464, おだやか)のスクリーンショットから画像を直接目視して登録。
  // 出会ったフィールドはどちらもアンバー渓谷。ヨーギラスはこれまでの個体とは別個体。
  // 食材はエレズンがモーモーミルク / モーモーミルク / ふといながねぎ、
  // ヨーギラスがあったかジンジャー / ワカクサ大豆 / マメミート。
  entry({
    id: 'chat-import-erezun-20261204',
    speciesId: 'エレズン',
    speciesName: 'エレズン',
    level: 14,
    nature: 'ゆうかん',
    medal: 'none',
    caughtDate: '2026-12-04',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキル確率アップM' },
      { level: 25, skill: 'リサーチEXPボーナス' },
      { level: 50, skill: 'スキルレベルアップS' },
      { level: 70, skill: 'おてつだいスピードM' },
      { level: 80, skill: '最大所持数アップM' },
    ],
    ingredients: ['モーモーミルク', 'モーモーミルク', 'ふといながねぎ'],
    specialty: 'skill',
    berry: 'カゴのみ',
    adopted: false,
    imageFileName: '',
  }),
  entry({
    id: 'chat-import-yoogirasu-20261204',
    speciesId: 'ヨーギラス',
    speciesName: 'ヨーギラス',
    level: 13,
    nature: 'おだやか',
    medal: 'none',
    caughtDate: '2026-12-04',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'げんき回復ボーナス' },
      { level: 25, skill: 'おてつだいボーナス' },
      { level: 50, skill: '最大所持数アップM' },
      { level: 70, skill: 'きのみの数S' },
      { level: 80, skill: 'リサーチEXPボーナス' },
    ],
    ingredients: ['あったかジンジャー', 'ワカクサ大豆', 'マメミート'],
    specialty: 'ingredient',
    berry: 'オボンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-06 チャットに貼り付けられたナックラー(Lv.15, SP457, れいせい)の
  // スクリーンショットから画像を直接目視して登録。これまでのナックラーとは別個体。
  // 出会ったフィールドはアンバー渓谷。食材は3スロットともつやつやアボカド。
  entry({
    id: 'chat-import-nakkuraa-20261206',
    speciesId: 'ナックラー',
    speciesName: 'ナックラー',
    level: 15,
    nature: 'れいせい',
    medal: 'none',
    caughtDate: '2026-12-06',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキルレベルアップM' },
      { level: 25, skill: '最大所持数アップS' },
      { level: 50, skill: 'きのみの数S' },
      { level: 70, skill: 'おてつだいスピードM' },
      { level: 80, skill: '最大所持数アップM' },
    ],
    ingredients: ['つやつやアボカド', 'つやつやアボカド', 'つやつやアボカド'],
    specialty: 'ingredient',
    berry: 'フィラのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-08/09 チャットに貼り付けられたゴクリン2匹(SP386/Lv.14でうっかりや、
  // SP421/Lv.13でさみしがり)のスクリーンショットから画像を直接目視して登録。
  // これまでのゴクリンとは別個体。出会ったフィールドはどちらもシアンの砂浜。
  // 食材はどちらもワカクサ大豆 / あじわいキノコ / ワカクサ大豆。
  entry({
    id: 'chat-import-gokurin-20261208',
    speciesId: 'ゴクリン',
    speciesName: 'ゴクリン',
    level: 14,
    nature: 'うっかりや',
    medal: 'none',
    caughtDate: '2026-12-08',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '最大所持数アップL' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: 'スキル確率アップM' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: '最大所持数アップM' },
    ],
    ingredients: ['ワカクサ大豆', 'あじわいキノコ', 'ワカクサ大豆'],
    specialty: 'skill',
    berry: 'カゴのみ',
    adopted: false,
    imageFileName: '',
  }),
  entry({
    id: 'chat-import-gokurin-20261209',
    speciesId: 'ゴクリン',
    speciesName: 'ゴクリン',
    level: 13,
    nature: 'さみしがり',
    medal: 'none',
    caughtDate: '2026-12-09',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '最大所持数アップL' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: 'スキルレベルアップS' },
      { level: 70, skill: 'スキル確率アップS' },
      { level: 80, skill: 'おてつだいスピードM' },
    ],
    ingredients: ['ワカクサ大豆', 'あじわいキノコ', 'ワカクサ大豆'],
    specialty: 'skill',
    berry: 'カゴのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-09 チャットに貼り付けられたキモリ(Lv.14, SP586, れいせい)の
  // スクリーンショットから画像を直接目視して登録。既存のキモリとは別個体。
  // 食材はとくせんエッグ / めざましコーヒー / めざましコーヒー。
  entry({
    id: 'chat-import-kimori-20261209',
    speciesId: 'キモリ',
    speciesName: 'キモリ',
    level: 14,
    nature: 'れいせい',
    medal: 'none',
    caughtDate: '2026-12-09',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'きのみの数S' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: 'おてつだいボーナス' },
      { level: 70, skill: 'おてつだいスピードS' },
      { level: 80, skill: '最大所持数アップS' },
    ],
    ingredients: ['とくせんエッグ', 'めざましコーヒー', 'めざましコーヒー'],
    specialty: 'skill',
    berry: 'ドリのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-09 チャットに貼り付けられたナックラー(Lv.13, SP486, れいせい)の
  // スクリーンショットから画像を直接目視して登録。既存のナックラーとは別個体。
  // 食材はつやつやアボカド / つやつやアボカド / ワカクサ大豆。
  entry({
    id: 'chat-import-nakkuraa-20261207',
    speciesId: 'ナックラー',
    speciesName: 'ナックラー',
    level: 13,
    nature: 'れいせい',
    medal: 'none',
    caughtDate: '2026-12-07',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいボーナス' },
      { level: 25, skill: 'ゆめのかけらボーナス' },
      { level: 50, skill: 'げんき回復ボーナス' },
      { level: 70, skill: '食材確率アップM' },
      { level: 80, skill: '最大所持数アップS' },
    ],
    ingredients: ['つやつやアボカド', 'つやつやアボカド', 'ワカクサ大豆'],
    specialty: 'ingredient',
    berry: 'フィラのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-09 チャットに貼り付けられたヨーギラス(Lv.13, SP450, おくびょう)の
  // スクリーンショットから画像を直接目視して登録。既存のヨーギラスとは別個体。
  // 食材はあったかジンジャー / ワカクサ大豆 / マメミート。
  entry({
    id: 'chat-import-yoogirasu-20261207',
    speciesId: 'ヨーギラス',
    speciesName: 'ヨーギラス',
    level: 13,
    nature: 'おくびょう',
    medal: 'none',
    caughtDate: '2026-12-07',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'ゆめのかけらボーナス' },
      { level: 25, skill: 'スキルレベルアップS' },
      { level: 50, skill: '食材確率アップS' },
      { level: 70, skill: '最大所持数アップS' },
      { level: 80, skill: 'おてつだいスピードS' },
    ],
    ingredients: ['あったかジンジャー', 'ワカクサ大豆', 'マメミート'],
    specialty: 'ingredient',
    berry: 'オボンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-10 チャットに貼り付けられたメタモン(Lv.22, SP700, のうてんき)の
  // スクリーンショットから画像を直接目視して登録。
  // 食材はピュアなオイル / ふといながねぎ / ふといながねぎ。
  entry({
    id: 'chat-import-metamon-20261210',
    speciesId: 'メタモン',
    speciesName: 'メタモン',
    level: 22,
    nature: 'のうてんき',
    medal: 'none',
    caughtDate: '2026-12-10',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいスピードS' },
      { level: 25, skill: 'スキル確率アップS' },
      { level: 50, skill: '最大所持数アップM' },
      { level: 70, skill: '食材確率アップS' },
      { level: 80, skill: '食材確率アップM' },
    ],
    ingredients: ['ピュアなオイル', 'ふといながねぎ', 'ふといながねぎ'],
    specialty: 'ingredient',
    berry: 'キーのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-10 チャットに貼り付けられたコダック(Lv.14, SP425, おくびょう)の
  // スクリーンショットから画像を直接目視して登録。
  // 食材はリラックスカカオ / リラックスカカオ / マメミート。
  entry({
    id: 'chat-import-kodakku-20261210',
    speciesId: 'コダック',
    speciesName: 'コダック',
    level: 14,
    nature: 'おくびょう',
    medal: 'none',
    caughtDate: '2026-12-10',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'げんき回復ボーナス' },
      { level: 25, skill: '食材確率アップM' },
      { level: 50, skill: 'きのみの数S' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['リラックスカカオ', 'リラックスカカオ', 'マメミート'],
    specialty: 'skill',
    berry: 'オレンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-10 チャットに貼り付けられたゴクリン(Lv.13, SP406, しんちょう)の
  // スクリーンショットから画像を直接目視して登録。既存のゴクリンとは別個体。
  // 食材はワカクサ大豆 x3。
  entry({
    id: 'chat-import-gokurin-20261211',
    speciesId: 'ゴクリン',
    speciesName: 'ゴクリン',
    level: 13,
    nature: 'しんちょう',
    medal: 'none',
    caughtDate: '2026-12-11',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'おてつだいスピードS' },
      { level: 25, skill: 'おてつだいスピードM' },
      { level: 50, skill: '食材確率アップM' },
      { level: 70, skill: '最大所持数アップM' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['ワカクサ大豆', 'ワカクサ大豆', 'ワカクサ大豆'],
    specialty: 'skill',
    berry: 'カゴのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-12 チャットに貼り付けられたヤドン(Lv.13, SP454, いじっぱり)の
  // スクリーンショットから画像を直接目視して登録。
  // 食材はリラックスカカオ / おいしいシッポ / おいしいシッポ。
  entry({
    id: 'chat-import-yadon-20261212',
    speciesId: 'ヤドン',
    speciesName: 'ヤドン',
    level: 13,
    nature: 'いじっぱり',
    medal: 'none',
    caughtDate: '2026-12-12',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキル確率アップS' },
      { level: 25, skill: '最大所持数アップS' },
      { level: 50, skill: '食材確率アップS' },
      { level: 70, skill: '最大所持数アップM' },
      { level: 80, skill: 'おてつだいスピードM' },
    ],
    ingredients: ['リラックスカカオ', 'おいしいシッポ', 'おいしいシッポ'],
    specialty: 'skill',
    berry: 'オレンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-13 チャットに貼り付けられたヤドン(Lv.13, SP471, きまぐれ)の
  // スクリーンショットから画像を直接目視して登録。SP454のヤドンとは別個体。
  // 食材はリラックスカカオ / リラックスカカオ / あんみんトマト。
  entry({
    id: 'chat-import-yadon-20261213',
    speciesId: 'ヤドン',
    speciesName: 'ヤドン',
    level: 13,
    nature: 'きまぐれ',
    medal: 'none',
    caughtDate: '2026-12-13',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'ゆめのかけらボーナス' },
      { level: 25, skill: '最大所持数アップS' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: 'スキル確率アップS' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['リラックスカカオ', 'リラックスカカオ', 'あんみんトマト'],
    specialty: 'skill',
    berry: 'オレンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-16 チャットに貼り付けられたピンプク(Lv.15, SP424, いじっぱり)の
  // スクリーンショットから画像を直接目視して登録。既存のピンプクとは別個体。
  // 食材はとくせんエッグ x3。
  entry({
    id: 'chat-import-pinpuku-20261217',
    speciesId: 'ピンプク',
    speciesName: 'ピンプク',
    level: 15,
    nature: 'いじっぱり',
    medal: 'none',
    caughtDate: '2026-12-17',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '睡眠EXPボーナス' },
      { level: 25, skill: 'おてつだいボーナス' },
      { level: 50, skill: '食材確率アップS' },
      { level: 70, skill: 'スキルレベルアップS' },
      { level: 80, skill: 'げんき回復ボーナス' },
    ],
    ingredients: ['とくせんエッグ', 'とくせんエッグ', 'とくせんエッグ'],
    specialty: 'ingredient',
    berry: 'キーのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-16 チャットに貼り付けられたヨーギラス(Lv.13, SP489, ひかえめ)の
  // スクリーンショットから画像を直接目視して登録。既存のヨーギラスとは別個体。
  // 食材はあったかジンジャー / ワカクサ大豆 / マメミート。
  entry({
    id: 'chat-import-yoogirasu-20261216',
    speciesId: 'ヨーギラス',
    speciesName: 'ヨーギラス',
    level: 13,
    nature: 'ひかえめ',
    medal: 'none',
    caughtDate: '2026-12-16',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'ゆめのかけらボーナス' },
      { level: 25, skill: '最大所持数アップS' },
      { level: 50, skill: '食材確率アップM' },
      { level: 70, skill: '最大所持数アップM' },
      { level: 80, skill: 'スキル確率アップM' },
    ],
    ingredients: ['あったかジンジャー', 'ワカクサ大豆', 'マメミート'],
    specialty: 'ingredient',
    berry: 'オボンのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-18 チャットに貼り付けられたナックラー(Lv.14, SP458, ひかえめ)の
  // スクリーンショットから画像を直接目視して登録。既存のナックラーとは別個体。
  // 食材はつやつやアボカド x3。
  entry({
    id: 'chat-import-nakkuraa-20261218',
    speciesId: 'ナックラー',
    speciesName: 'ナックラー',
    level: 14,
    nature: 'ひかえめ',
    medal: 'none',
    caughtDate: '2026-12-18',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: '睡眠EXPボーナス' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: '最大所持数アップS' },
      { level: 70, skill: 'げんき回復ボーナス' },
      { level: 80, skill: '食材確率アップM' },
    ],
    ingredients: ['つやつやアボカド', 'つやつやアボカド', 'つやつやアボカド'],
    specialty: 'ingredient',
    berry: 'フィラのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-18 チャットに貼り付けられたタツベイ(Lv.13, SP479, わんぱく)の
  // スクリーンショットから画像を直接目視して登録。既存のタツベイとは別個体。
  // 食材はほっこりポテト / あったかジンジャー / ほっこりポテト。
  entry({
    id: 'chat-import-tatsubei-20261218',
    speciesId: 'タツベイ',
    speciesName: 'タツベイ',
    level: 13,
    nature: 'わんぱく',
    medal: 'none',
    caughtDate: '2026-12-18',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキル確率アップS' },
      { level: 25, skill: 'おてつだいスピードS' },
      { level: 50, skill: 'スキル確率アップM' },
      { level: 70, skill: 'ゆめのかけらボーナス' },
      { level: 80, skill: '食材確率アップS' },
    ],
    ingredients: ['ほっこりポテト', 'あったかジンジャー', 'ほっこりポテト'],
    specialty: 'berry',
    berry: 'ヤチェのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-18 チャットに貼り付けられたネイティ(Lv.13, SP590, ゆうかん)の
  // スクリーンショットから画像を直接目視して登録。既存のネイティとは別個体。
  // 食材はとくせんエッグ / リラックスカカオ / リラックスカカオ。
  entry({
    id: 'chat-import-neity-20261218',
    speciesId: 'ネイティ',
    speciesName: 'ネイティ',
    level: 13,
    nature: 'ゆうかん',
    medal: 'none',
    caughtDate: '2026-12-18',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'きのみの数S' },
      { level: 25, skill: 'スキルレベルアップS' },
      { level: 50, skill: '食材確率アップS' },
      { level: 70, skill: 'おてつだいスピードS' },
      { level: 80, skill: '食材確率アップM' },
    ],
    ingredients: ['とくせんエッグ', 'リラックスカカオ', 'リラックスカカオ'],
    specialty: 'berry',
    berry: 'マゴのみ',
    adopted: false,
    imageFileName: '',
  }),
  // 2026-12-19 チャットに貼り付けられたチゴラス(Lv.15, SP416, おとなしい)の
  // スクリーンショットから画像を直接目視して登録。
  // 食材はマメミート / マメミート / とくせんリンゴ。
  entry({
    id: 'chat-import-chigorasu-20261219',
    speciesId: 'チゴラス',
    speciesName: 'チゴラス',
    level: 15,
    nature: 'おとなしい',
    medal: 'none',
    caughtDate: '2026-12-19',
    capturedTime: '',
    subSkills: [
      { level: 10, skill: 'スキル確率アップM' },
      { level: 25, skill: '食材確率アップS' },
      { level: 50, skill: 'おてつだいスピードS' },
      { level: 70, skill: 'スキル確率アップS' },
      { level: 80, skill: '最大所持数アップS' },
    ],
    ingredients: ['マメミート', 'マメミート', 'とくせんリンゴ'],
    specialty: 'berry',
    berry: 'オボンのみ',
    adopted: false,
    imageFileName: '',
  }),
];
