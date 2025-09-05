const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Data hiragana dan katakana (5 karakter pertama sebagai contoh)
const hiraganaData = [
  // A I U E O
  { character: 'あ', romaji: 'a', meaning: 'apel 🍎' },
  { character: 'い', romaji: 'i', meaning: 'ikan 🐟' },
  { character: 'う', romaji: 'u', meaning: 'ular 🐍' },
  { character: 'え', romaji: 'e', meaning: 'es ❄️' },
  { character: 'お', romaji: 'o', meaning: 'orang 🧑' },

  // KA KI KU KE KO
  { character: 'か', romaji: 'ka', meaning: 'kaki 🚶' },
  { character: 'き', romaji: 'ki', meaning: 'kipas 🪭' },
  { character: 'く', romaji: 'ku', meaning: 'kuda 🐴' },
  { character: 'け', romaji: 'ke', meaning: 'kepala 🙂' },
  { character: 'こ', romaji: 'ko', meaning: 'koin 🪙' },

  // SA SHI SU SE SO
  { character: 'さ', romaji: 'sa', meaning: 'sapi 🐄' },
  { character: 'し', romaji: 'shi', meaning: 'singa 🦁' },
  { character: 'す', romaji: 'su', meaning: 'susu 🥛' },
  { character: 'せ', romaji: 'se', meaning: 'semangka 🍉' },
  { character: 'そ', romaji: 'so', meaning: 'sosis 🌭' },

  // TA CHI TSU TE TO
  { character: 'た', romaji: 'ta', meaning: 'tangan ✋' },
  { character: 'ち', romaji: 'chi', meaning: 'cili (cabai) 🌶️' },
  { character: 'つ', romaji: 'tsu', meaning: 'tsunami 🌊' },
  { character: 'て', romaji: 'te', meaning: 'telur 🥚' },
  { character: 'と', romaji: 'to', meaning: 'topi 🎩' },

  // NA NI NU NE NO
  { character: 'な', romaji: 'na', meaning: 'nasi 🍚' },
  { character: 'に', romaji: 'ni', meaning: 'ninja 🥷' },
  { character: 'ぬ', romaji: 'nu', meaning: 'nuri (burung) 🦜' },
  { character: 'ね', romaji: 'ne', meaning: 'net (jaring) 🥅' },
  { character: 'の', romaji: 'no', meaning: 'nori (rumput laut) 🍘' },

  // HA HI FU HE HO
  { character: 'は', romaji: 'ha', meaning: 'hari 🌞' },
  { character: 'ひ', romaji: 'hi', meaning: 'hiasan 🎀' },
  { character: 'ふ', romaji: 'fu', meaning: 'futon (kasur) 🛏️' },
  { character: 'へ', romaji: 'he', meaning: 'heli 🚁' },
  { character: 'ほ', romaji: 'ho', meaning: 'honey (madu) 🍯' },

  // MA MI MU ME MO
  { character: 'ま', romaji: 'ma', meaning: 'mata 👀' },
  { character: 'み', romaji: 'mi', meaning: 'mikan (jeruk) 🍊' },
  { character: 'む', romaji: 'mu', meaning: 'musang 🦝' },
  { character: 'め', romaji: 'me', meaning: 'melati 🌸' },
  { character: 'も', romaji: 'mo', meaning: 'monyet 🐒' },

  // YA YU YO
  { character: 'や', romaji: 'ya', meaning: 'yakiniku 🍖' },
  { character: 'ゆ', romaji: 'yu', meaning: 'yubi (jari) 👉' },
  { character: 'よ', romaji: 'yo', meaning: 'yoyo 🪀' },

  // RA RI RU RE RO
  { character: 'ら', romaji: 'ra', meaning: 'rak 🗄️' },
  { character: 'り', romaji: 'ri', meaning: 'ring (cincin) 💍' },
  { character: 'る', romaji: 'ru', meaning: 'rumah 🏠' },
  { character: 'れ', romaji: 're', meaning: 'rem 🚲' },
  { character: 'ろ', romaji: 'ro', meaning: 'roda ⚙️' },

  // WA WO N
  { character: 'わ', romaji: 'wa', meaning: 'wajah 😀' },
  { character: 'を', romaji: 'wo', meaning: 'wok (penggorengan) 🍳' },
  { character: 'ん', romaji: 'n', meaning: 'nasi 🍙' },

  // Dakuten (ga, za, da, ba, pa, dll.)
  { character: 'が', romaji: 'ga', meaning: 'gajah 🐘' },
  { character: 'ぎ', romaji: 'gi', meaning: 'gitar 🎸' },
  { character: 'ぐ', romaji: 'gu', meaning: 'gurita 🐙' },
  { character: 'げ', romaji: 'ge', meaning: 'gelas 🥤' },
  { character: 'ご', romaji: 'go', meaning: 'gorila 🦍' },

  { character: 'ざ', romaji: 'za', meaning: 'zebra 🦓' },
  { character: 'じ', romaji: 'ji', meaning: 'jip 🚙' },
  { character: 'ず', romaji: 'zu', meaning: 'zupa (sup) 🍲' },
  { character: 'ぜ', romaji: 'ze', meaning: 'zen (tenang) 🧘' },
  { character: 'ぞ', romaji: 'zo', meaning: 'zombi 🧟' },

  { character: 'だ', romaji: 'da', meaning: 'dadu 🎲' },
  { character: 'ぢ', romaji: 'ji', meaning: 'jilbab 🧕' },
  { character: 'づ', romaji: 'zu', meaning: 'zulfa (nama) 👩' },
  { character: 'で', romaji: 'de', meaning: 'desa 🏘️' },
  { character: 'ど', romaji: 'do', meaning: 'donat 🍩' },

  { character: 'ば', romaji: 'ba', meaning: 'babi 🐖' },
  { character: 'び', romaji: 'bi', meaning: 'bintang ⭐' },
  { character: 'ぶ', romaji: 'bu', meaning: 'bunga 🌹' },
  { character: 'べ', romaji: 'be', meaning: 'beras 🌾' },
  { character: 'ぼ', romaji: 'bo', meaning: 'bola ⚽' },

  { character: 'ぱ', romaji: 'pa', meaning: 'paku 🪛' },
  { character: 'ぴ', romaji: 'pi', meaning: 'pisang 🍌' },
  { character: 'ぷ', romaji: 'pu', meaning: 'pulpen 🖊️' },
  { character: 'ぺ', romaji: 'pe', meaning: 'permen 🍬' },
  { character: 'ぽ', romaji: 'po', meaning: 'pot 🪴' },

  // Kombinasi (ya, yu, yo kecil)
  { character: 'きゃ', romaji: 'kya', meaning: 'kyai 🙏' },
  { character: 'きゅ', romaji: 'kyu', meaning: 'kyudo (panahan) 🏹' },
  { character: 'きょ', romaji: 'kyo', meaning: 'Kyoto 🏯' },

  { character: 'しゃ', romaji: 'sha', meaning: 'shampoo 🧴' },
  { character: 'しゅ', romaji: 'shu', meaning: 'shuriken 🌀' },
  { character: 'しょ', romaji: 'sho', meaning: 'shoyu 🍶' },

  { character: 'ちゃ', romaji: 'cha', meaning: 'chawan (mangkuk) 🍵' },
  { character: 'ちゅ', romaji: 'chu', meaning: 'chupa (permen) 🍭' },
  { character: 'ちょ', romaji: 'cho', meaning: 'chocolate 🍫' },

  { character: 'にゃ', romaji: 'nya', meaning: 'nyamuk 🦟' },
  { character: 'にゅ', romaji: 'nyu', meaning: 'nyunyut (menyusu) 👶' },
  { character: 'にょ', romaji: 'nyo', meaning: 'nyonya 👩' },

  { character: 'ひゃ', romaji: 'hya', meaning: 'hyo (es beku) 🧊' },
  { character: 'ひゅ', romaji: 'hyu', meaning: 'hyuga (nama) 👦' },
  { character: 'ひょ', romaji: 'hyo', meaning: 'hyori (nama) 👩' },

  { character: 'みゃ', romaji: 'mya', meaning: 'myang (kucing) 🐱' },
  { character: 'みゅ', romaji: 'myu', meaning: 'myuri (nama) 👩' },
  { character: 'みょ', romaji: 'myo', meaning: 'myogi (nama) ⛩️' },

  { character: 'りゃ', romaji: 'rya', meaning: 'ryan 👦' },
  { character: 'りゅ', romaji: 'ryu', meaning: 'naga (ryu) 🐉' },
  { character: 'りょ', romaji: 'ryo', meaning: 'ryokan 🏨' }
];


const katakanaData = [
  // Vokal
  { character: 'ア', romaji: 'a', meaning: 'apel' },
  { character: 'イ', romaji: 'i', meaning: 'ikan' },
  { character: 'ウ', romaji: 'u', meaning: 'ular' },
  { character: 'エ', romaji: 'e', meaning: 'es' },
  { character: 'オ', romaji: 'o', meaning: 'orang' },

  // K
  { character: 'カ', romaji: 'ka', meaning: 'kaki' },
  { character: 'キ', romaji: 'ki', meaning: 'kipas' },
  { character: 'ク', romaji: 'ku', meaning: 'kuda' },
  { character: 'ケ', romaji: 'ke', meaning: 'kemudi' },
  { character: 'コ', romaji: 'ko', meaning: 'koin' },

  // S
  { character: 'サ', romaji: 'sa', meaning: 'sapi' },
  { character: 'シ', romaji: 'shi', meaning: 'susu' },
  { character: 'ス', romaji: 'su', meaning: 'sumur' },
  { character: 'セ', romaji: 'se', meaning: 'sepeda' },
  { character: 'ソ', romaji: 'so', meaning: 'sosis' },

  // T
  { character: 'タ', romaji: 'ta', meaning: 'tali' },
  { character: 'チ', romaji: 'chi', meaning: 'cicak' },
  { character: 'ツ', romaji: 'tsu', meaning: 'tsunami' },
  { character: 'テ', romaji: 'te', meaning: 'telur' },
  { character: 'ト', romaji: 'to', meaning: 'topi' },

  // N
  { character: 'ナ', romaji: 'na', meaning: 'nasi' },
  { character: 'ニ', romaji: 'ni', meaning: 'ninja' },
  { character: 'ヌ', romaji: 'nu', meaning: 'nuri' },
  { character: 'ネ', romaji: 'ne', meaning: 'net' },
  { character: 'ノ', romaji: 'no', meaning: 'nomor' },

  // H
  { character: 'ハ', romaji: 'ha', meaning: 'hati' },
  { character: 'ヒ', romaji: 'hi', meaning: 'hiasan' },
  { character: 'フ', romaji: 'fu', meaning: 'futon' },
  { character: 'ヘ', romaji: 'he', meaning: 'hewan' },
  { character: 'ホ', romaji: 'ho', meaning: 'hotel' },

  // M
  { character: 'マ', romaji: 'ma', meaning: 'mata' },
  { character: 'ミ', romaji: 'mi', meaning: 'mimi' },
  { character: 'ム', romaji: 'mu', meaning: 'murid' },
  { character: 'メ', romaji: 'me', meaning: 'meja' },
  { character: 'モ', romaji: 'mo', meaning: 'motor' },

  // Y
  { character: 'ヤ', romaji: 'ya', meaning: 'yak' },
  { character: 'ユ', romaji: 'yu', meaning: 'yuyu' },
  { character: 'ヨ', romaji: 'yo', meaning: 'yoyo' },

  // R
  { character: 'ラ', romaji: 'ra', meaning: 'rak' },
  { character: 'リ', romaji: 'ri', meaning: 'ring' },
  { character: 'ル', romaji: 'ru', meaning: 'rusa' },
  { character: 'レ', romaji: 're', meaning: 'rel' },
  { character: 'ロ', romaji: 'ro', meaning: 'roti' },

  // W
  { character: 'ワ', romaji: 'wa', meaning: 'wanita' },
  { character: 'ヲ', romaji: 'wo', meaning: 'woof' },

  // N
  { character: 'ン', romaji: 'n', meaning: 'nada' },

  // Dakuten (G, Z, D, B)
  { character: 'ガ', romaji: 'ga', meaning: 'gajah' },
  { character: 'ギ', romaji: 'gi', meaning: 'gitar' },
  { character: 'グ', romaji: 'gu', meaning: 'gunung' },
  { character: 'ゲ', romaji: 'ge', meaning: 'gelas' },
  { character: 'ゴ', romaji: 'go', meaning: 'gorila' },

  { character: 'ザ', romaji: 'za', meaning: 'zebra' },
  { character: 'ジ', romaji: 'ji', meaning: 'jimat' },
  { character: 'ズ', romaji: 'zu', meaning: 'zumba' },
  { character: 'ゼ', romaji: 'ze', meaning: 'zen' },
  { character: 'ゾ', romaji: 'zo', meaning: 'zona' },

  { character: 'ダ', romaji: 'da', meaning: 'dadu' },
  { character: 'ヂ', romaji: 'ji', meaning: 'jilbab' },
  { character: 'ヅ', romaji: 'zu', meaning: 'zuriat' },
  { character: 'デ', romaji: 'de', meaning: 'desa' },
  { character: 'ド', romaji: 'do', meaning: 'donat' },

  { character: 'バ', romaji: 'ba', meaning: 'babi' },
  { character: 'ビ', romaji: 'bi', meaning: 'bibir' },
  { character: 'ブ', romaji: 'bu', meaning: 'buku' },
  { character: 'ベ', romaji: 'be', meaning: 'beras' },
  { character: 'ボ', romaji: 'bo', meaning: 'bola' },

  // Handakuten (P)
  { character: 'パ', romaji: 'pa', meaning: 'padi' },
  { character: 'ピ', romaji: 'pi', meaning: 'pisang' },
  { character: 'プ', romaji: 'pu', meaning: 'pulpen' },
  { character: 'ペ', romaji: 'pe', meaning: 'peta' },
  { character: 'ポ', romaji: 'po', meaning: 'pohon' },

  // Kombinasi kecilャュョ
  { character: 'キャ', romaji: 'kya', meaning: 'kyat' },
  { character: 'キュ', romaji: 'kyu', meaning: 'kyubi' },
  { character: 'キョ', romaji: 'kyo', meaning: 'kyoto' },

  { character: 'シャ', romaji: 'sha', meaning: 'shabu' },
  { character: 'シュ', romaji: 'shu', meaning: 'shuriken' },
  { character: 'ショ', romaji: 'sho', meaning: 'shogi' },

  { character: 'チャ', romaji: 'cha', meaning: 'chacha' },
  { character: 'チュ', romaji: 'chu', meaning: 'churros' },
  { character: 'チョ', romaji: 'cho', meaning: 'choco' },

  { character: 'ニャ', romaji: 'nya', meaning: 'nyamuk' },
  { character: 'ニュ', romaji: 'nyu', meaning: 'nyuri' },
  { character: 'ニョ', romaji: 'nyo', meaning: 'nyonya' },

  { character: 'ヒャ', romaji: 'hya', meaning: 'hyacinth' },
  { character: 'ヒュ', romaji: 'hyu', meaning: 'hyuga' },
  { character: 'ヒョ', romaji: 'hyo', meaning: 'hyojin' },

  { character: 'ミャ', romaji: 'mya', meaning: 'myanmar' },
  { character: 'ミュ', romaji: 'myu', meaning: 'myung' },
  { character: 'ミョ', romaji: 'myo', meaning: 'myopia' },

  { character: 'リャ', romaji: 'rya', meaning: 'ryan' },
  { character: 'リュ', romaji: 'ryu', meaning: 'ryu' },
  { character: 'リョ', romaji: 'ryo', meaning: 'ryokan' },

  // G, J, B, P kombinasi
  { character: 'ギャ', romaji: 'gya', meaning: 'gyaru' },
  { character: 'ギュ', romaji: 'gyu', meaning: 'gyuudon' },
  { character: 'ギョ', romaji: 'gyo', meaning: 'gyoza' },

  { character: 'ジャ', romaji: 'ja', meaning: 'jalan' },
  { character: 'ジュ', romaji: 'ju', meaning: 'jus' },
  { character: 'ジョ', romaji: 'jo', meaning: 'jogja' },

  { character: 'ビャ', romaji: 'bya', meaning: 'byakuya' },
  { character: 'ビュ', romaji: 'byu', meaning: 'byur' },
  { character: 'ビョ', romaji: 'byo', meaning: 'byomaru' },

  { character: 'ピャ', romaji: 'pya', meaning: 'pyala' },
  { character: 'ピュ', romaji: 'pyu', meaning: 'pyun' },
  { character: 'ピョ', romaji: 'pyo', meaning: 'pyon' }
];

const practiceSentencesData = [
    // Minggu 1: Fokus pada karakter dasar (a-o, ka-ko, sa-so)
    { week: 1, romaji: "sushi o tabemasu", correctAnswer: "すしをたべます", meaning: "Makan sushi" },
    { week: 1, romaji: "asa gohan o", correctAnswer: "あさごはんを", meaning: "Sarapan pagi" },
    { week: 1, romaji: "kasa o sasu", correctAnswer: "かさをさす", meaning: "Memakai payung" },
    { week: 1, romaji: "isu ni suwaru", correctAnswer: "いすにすわる", meaning: "Duduk di kursi" },
    { week: 1, romaji: "sake o nomu", correctAnswer: "さけをのむ", meaning: "Minum sake" },

    // Minggu 2: Menambahkan ta-to, na-no
    { week: 2, romaji: "watashi no namae wa", correctAnswer: "わたしのなまえは", meaning: "Nama saya adalah" },
    { week: 2, romaji: "anata no neko", correctAnswer: "あなたのねこ", meaning: "Kucing kamu" },
    { week: 2, romaji: "tsukue no ue ni", correctAnswer: "つくえのうえに", meaning: "Di atas meja" },
    { week: 2, romaji: "inu to neko", correctAnswer: "いぬとねこ", meaning: "Anjing dan kucing" },
    { week: 2, romaji: "nani o shimasu ka", correctAnswer: "なにをしますか", meaning: "Apa yang kamu lakukan?" },

    // Minggu 3: Menambahkan ha-ho, ma-mo
    { week: 3, romaji: "hima na toki", correctAnswer: "ひまなとき", meaning: "Waktu luang" },
    { week: 3, romaji: "mise e ikimasu", correctAnswer: "みせへいきます", meaning: "Pergi ke toko" },
    { week: 3, romaji: "hon o yomimasu", correctAnswer: "ほんをよみます", meaning: "Membaca buku" },
    { week: 3, romaji: "ame ga furimasu", correctAnswer: "あめがふります", meaning: "Hujan turun" },
    { week: 3, romaji: "mono o kaimasu", correctAnswer: "ものをかいます", meaning: "Membeli barang" },
    
    // Minggu 4: Menambahkan ya-yo, ra-ro, wa-n
    { week: 4, romaji: "densha ni noru", correctAnswer: "でんしゃにのる", meaning: "Naik kereta" },
    { week: 4, romaji: "yama ni noboru", correctAnswer: "やまにのぼる", meaning: "Mendaki gunung" },
    { week: 4, romaji: "yoru no sora", correctAnswer: "よるのそら", meaning: "Langit malam" },
    { week: 4, romaji: "kawa de asobu", correctAnswer: "かわであそぶ", meaning: "Bermain di sungai" },
    { week: 4, romaji: "eiga o miru", correctAnswer: "えいがをみる", meaning: "Menonton film" },

    // Minggu 5: Fokus pada Dakuten (g, z, d, b)
    { week: 5, romaji: "gohan o taberu", correctAnswer: "ごはんをたべる", meaning: "Makan nasi" },
    { week: 5, romaji: "denwa o kakeru", correctAnswer: "でんわをかける", meaning: "Menelepon" },
    { week: 5, romaji: "kazoku to issho", correctAnswer: "かぞくといっしょ", meaning: "Bersama keluarga" },
    { week: 5, romaji: "mado o akeru", correctAnswer: "まどをあける", meaning: "Membuka jendela" },
    { week: 5, romaji: "shimbun o yomu", correctAnswer: "しんぶんをよむ", meaning: "Membaca koran" },

    // Minggu 6: Fokus pada Handakuten (p) dan kombinasi (kya, shu, cho, dll.)
    { week: 6, romaji: "shashin o toru", correctAnswer: "しゃしんをとる", meaning: "Mengambil foto" },
    { week: 6, romaji: "issho ni ikimashou", correctAnswer: "いっしょにいきましょう", meaning: "Ayo pergi bersama" },
    { week: 6, romaji: "ocha o nomu", correctAnswer: "おちゃをのむ", meaning: "Minum teh" },
    { week: 6, romaji: "byouin e iku", correctAnswer: "びょういんへいく", meaning: "Pergi ke rumah sakit" },
    { week: 6, romaji: "ryokou ni ikitai", correctAnswer: "りょこうにいきたい", meaning: "Ingin pergi berwisata" },
    // Minggu 7: Katakana dasar (kata serapan umum)
    { week: 7, romaji: "terebi o mimasu", correctAnswer: "テレビをみます", meaning: "Menonton televisi" },
    { week: 7, romaji: "hoteru ni ikimasu", correctAnswer: "ホテルにいきます", meaning: "Pergi ke hotel" },
    { week: 7, romaji: "koohii o nomimasu", correctAnswer: "コーヒーをのみます", meaning: "Minum kopi" },
    { week: 7, romaji: "konpyuuta o tsukaimasu", correctAnswer: "コンピュータをつかいます", meaning: "Menggunakan komputer" },
    { week: 7, romaji: "takushii de ikimasu", correctAnswer: "タクシーでいきます", meaning: "Pergi naik taksi" },

    // Minggu 8: Katakana dakuten (g, z, d, b)
    { week: 8, romaji: "gorira o mimasu", correctAnswer: "ゴリラをみます", meaning: "Melihat gorila" },
    { week: 8, romaji: "biiru o nomimasu", correctAnswer: "ビールをのみます", meaning: "Minum bir" },
    { week: 8, romaji: "zubon o hakimasu", correctAnswer: "ズボンをはきます", meaning: "Memakai celana" },
    { week: 8, romaji: "deeto o shimasu", correctAnswer: "デートをします", meaning: "Pergi kencan" },
    { week: 8, romaji: "jimu ni ikimasu", correctAnswer: "ジムにいきます", meaning: "Pergi ke gym" },

    // Minggu 9: Katakana handakuten (p)
    { week: 9, romaji: "panda o mimasu", correctAnswer: "パンダをみます", meaning: "Melihat panda" },
    { week: 9, romaji: "piano o hikimasu", correctAnswer: "ピアノをひきます", meaning: "Main piano" },
    { week: 9, romaji: "puuru de oyogimasu", correctAnswer: "プールでおよぎます", meaning: "Berenang di kolam renang" },
    { week: 9, romaji: "pen de kakimasu", correctAnswer: "ペンでかきます", meaning: "Menulis dengan pena" },
    { week: 9, romaji: "posuto ni iremasu", correctAnswer: "ポストにいれます", meaning: "Memasukkan ke kotak pos" },

    // Minggu 10: Katakana kombinasi kecilャュョ
    { week: 10, romaji: "kyabetsu o tabemasu", correctAnswer: "キャベツをたべます", meaning: "Makan kol" },
    { week: 10, romaji: "shuutaa o hakimasu", correctAnswer: "シューターをはきます", meaning: "Memakai sepatu olahraga" },
    { week: 10, romaji: "chokoreeto o kaimasu", correctAnswer: "チョコレートをかいます", meaning: "Membeli cokelat" },
    { week: 10, romaji: "nyuusu o yomimasu", correctAnswer: "ニュースをよみます", meaning: "Membaca berita" },
    { week: 10, romaji: "myuujikku o kikimasu", correctAnswer: "ミュージックをききます", meaning: "Mendengarkan musik" },

    // Minggu 11: Katakana kombinasi dakuten & handakuten
    { week: 11, romaji: "gyoza o tabemasu", correctAnswer: "ギョーザをたべます", meaning: "Makan gyoza" },
    { week: 11, romaji: "juusu o nomimasu", correctAnswer: "ジュースをのみます", meaning: "Minum jus" },
    { week: 11, romaji: "byouin e ikimasu", correctAnswer: "ビョウインへいきます", meaning: "Pergi ke rumah sakit" },
    { week: 11, romaji: "purezento o agemasu", correctAnswer: "プレゼントをあげます", meaning: "Memberi hadiah" },
    { week: 11, romaji: "byuuti o sagashimasu", correctAnswer: "ビューティーをさがします", meaning: "Mencari kecantikan/beauty" },

    // Minggu 12: Latihan campuran semua Katakana
    { week: 12, romaji: "konbini de koohii o kaimasu", correctAnswer: "コンビニでコーヒーをかいます", meaning: "Membeli kopi di minimarket" },
    { week: 12, romaji: "terebi de nyuusu o mimasu", correctAnswer: "テレビでニュースをみます", meaning: "Menonton berita di TV" },
    { week: 12, romaji: "hoteru de biiru o nomimasu", correctAnswer: "ホテルでビールをのみます", meaning: "Minum bir di hotel" },
    { week: 12, romaji: "takushii de eiga o mimashita", correctAnswer: "タクシーでえいがをみました", meaning: "Menonton film di taksi (contoh lucu)" },
    { week: 12, romaji: "konpyuuta de ongaku o kikimasu", correctAnswer: "コンピュータでおんがくをききます", meaning: "Mendengarkan musik di komputer" }

];
// Konfigurasi pembelajaran per minggu
// Konfigurasi pembelajaran per minggu
const CHARS_PER_WEEK = 20;
const HIRAGANA_WEEKS = Math.ceil(hiraganaData.length / CHARS_PER_WEEK); // 6 minggu
const KATAKANA_WEEKS = Math.ceil(katakanaData.length / CHARS_PER_WEEK); // 6 minggu
const TOTAL_WEEKS = HIRAGANA_WEEKS + KATAKANA_WEEKS; // 12 minggu


// Fisher-Yates shuffle algorithm
function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Generate quiz questions untuk semua tipe
function generateQuizQuestions(characters, type) {
    const questions = [];
    const questionTypes = ['vocab_meaning', 'meaning_vocab', 'vocab_reading'];
    
    characters.forEach(char => {
        questionTypes.forEach(questionType => {
            const wrongAnswers = characters
                .filter(c => c !== char)
                .sort(() => 0.5 - Math.random())
                .slice(0, 3);
            
            let question = {};
            
            switch(questionType) {
                case 'vocab_meaning':
                    question = {
                        type: questionType,
                        question: char.character,
                        correctAnswer: char.meaning,
                        options: shuffle([char.meaning, ...wrongAnswers.map(w => w.meaning)])
                    };
                    break;
                case 'meaning_vocab':
                    question = {
                        type: questionType,
                        question: char.meaning,
                        correctAnswer: char.character,
                        options: shuffle([char.character, ...wrongAnswers.map(w => w.character)])
                    };
                    break;
                case 'vocab_reading':
                    question = {
                        type: questionType,
                        question: char.character,
                        correctAnswer: char.romaji,
                        options: shuffle([char.romaji, ...wrongAnswers.map(w => w.romaji)])
                    };
                    break;
            }
            questions.push(question);
        });
    });
    
    return shuffle(questions);
}

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/quiz', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'quiz.html'));
});
app.get('/practice', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'practice.html'));
});

app.get('/statistik', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'statistik.html'));
});

// API Routes
app.get('/api/quiz/:week/:type', (req, res) => {
    const week = parseInt(req.params.week);
    const type = req.params.type; // 'hiragana' atau 'katakana'
    
    if (week < 1 || week > TOTAL_WEEKS) {
        return res.status(400).json({ error: 'Minggu tidak valid' });
    }
    
    const startIndex = (week - 1) * CHARS_PER_WEEK;
    const endIndex = Math.min(startIndex + CHARS_PER_WEEK, TOTAL_HIRAGANA);
    
    let characters;
    if (type === 'hiragana') {
        characters = hiraganaData.slice(startIndex, Math.min(endIndex, hiraganaData.length));
    } else if (type === 'katakana') {
        characters = katakanaData.slice(startIndex, Math.min(endIndex, katakanaData.length));
    } else {
        return res.status(400).json({ error: 'Tipe tidak valid' });
    }
    
    if (characters.length === 0) {
        return res.json({ questions: [], message: 'Data belum tersedia untuk minggu ini' });
    }
    
    const questions = generateQuizQuestions(characters, type);
    
    res.json({
        week,
        type,
        questions,
        total: questions.length
    });
});
// API untuk daftar minggu
app.get('/api/weeks', (req, res) => {
    const weeks = [];

    for (let i = 1; i <= TOTAL_WEEKS; i++) {
        let title = `Minggu ${i}`;
        let description = '';
        let hiraganaCount = 0;
        let katakanaCount = 0;

        if (i <= HIRAGANA_WEEKS) {
            // Hiragana
            const startIndex = (i - 1) * CHARS_PER_WEEK;
            const endIndex = Math.min(startIndex + CHARS_PER_WEEK, hiraganaData.length);
            hiraganaCount = endIndex - startIndex;
            description = `Pelajari ${hiraganaCount} karakter hiragana`;
        } else {
            // Katakana
            const katakanaWeek = i - HIRAGANA_WEEKS;
            const startIndex = (katakanaWeek - 1) * CHARS_PER_WEEK;
            const endIndex = Math.min(startIndex + CHARS_PER_WEEK, katakanaData.length);
            katakanaCount = endIndex - startIndex;
            description = `Pelajari ${katakanaCount} karakter katakana`;
        }

        weeks.push({
            week: i,
            title,
            description,
            hiraganaCount,
            katakanaCount,
            totalQuestions: (hiraganaCount + katakanaCount) * 3 // 3 tipe soal
        });
    }

    res.json(weeks);
});

// API Combined Quiz
app.get('/api/combined-quiz/:week', (req, res) => {
    const week = parseInt(req.params.week);

    if (week < 1) {
        return res.status(400).json({ error: 'Minggu tidak valid' });
    }

    let characters = [];
    let weekType = '';
    let hiraganaCount = 0;
    let katakanaCount = 0;

    // Phase 1: Pure Hiragana Learning (Week 1–6)
    if (week <= HIRAGANA_WEEKS) {
        const startIndex = (week - 1) * CHARS_PER_WEEK;
        characters = hiraganaData.slice(startIndex, Math.min(startIndex + CHARS_PER_WEEK, hiraganaData.length));
        weekType = 'hiragana';
        hiraganaCount = characters.length;
    }
    // Phase 2: Pure Katakana Learning (Week 7–12)
    else if (week <= HIRAGANA_WEEKS + KATAKANA_WEEKS) {
        const katakanaWeek = week - HIRAGANA_WEEKS;
        const startIndex = (katakanaWeek - 1) * CHARS_PER_WEEK;
        characters = katakanaData.slice(startIndex, Math.min(startIndex + CHARS_PER_WEEK, katakanaData.length));
        weekType = 'katakana';
        katakanaCount = characters.length;
    }
    // Phase 3: Mixed Review (Week 13+)
    else {
        const hiraganaChars = shuffle(hiraganaData).slice(0, 10);
        const katakanaChars = shuffle(katakanaData).slice(0, 10);
        characters = [...hiraganaChars, ...katakanaChars];
        weekType = 'mixed';
        hiraganaCount = hiraganaChars.length;
        katakanaCount = katakanaChars.length;
    }

    if (characters.length === 0) {
        return res.json({
            questions: [],
            message: `Data untuk minggu ${week} belum tersedia.`
        });
    }

    const questions = generateQuizQuestions(characters, weekType);

    res.json({
        week,
        type: weekType,
        phase: week <= HIRAGANA_WEEKS ? 'hiragana' : week <= HIRAGANA_WEEKS + KATAKANA_WEEKS ? 'katakana' : 'mixed',
        questions,
        total: questions.length,
        hiraganaCount,
        katakanaCount,
        learningNote: week <= HIRAGANA_WEEKS ? 'Fokus menguasai hiragana dasar' :
                      week <= HIRAGANA_WEEKS + KATAKANA_WEEKS ? 'Fokus menguasai katakana dasar' :
                      'Latihan campuran untuk penguatan'
    });
});
app.get('/api/practice/sentences/:week', (req, res) => {
    const week = parseInt(req.params.week);

    // Filter soal berdasarkan minggu yang diminta
    const questionsForWeek = practiceSentencesData.filter(q => q.week === week);

    if (!questionsForWeek || questionsForWeek.length === 0) {
        return res.status(404).json({ 
            message: `Tidak ada soal latihan untuk Minggu ${week}.`,
            questions: [] 
        });
    }
    
    res.json({
        week,
        type: 'romaji-to-hiragana-sentence',
        questions: shuffle(questionsForWeek), // Acak urutan soal
        total: questionsForWeek.length
    });
});
// Ambil total minggu dari data latihan
app.get('/api/practice/totalWeeks', (req, res) => {
    const maxWeek = Math.max(...practiceSentencesData.map(item => item.week));
    res.json({ totalWeeks: maxWeek });
});

app.post('/api/quiz/submit', (req, res) => {
    const { answers, week, type } = req.body;
    
    // Validasi jawaban (logic bisnis di server)
    let correctCount = 0;
    let wrongCount = 0;
    
    answers.forEach(answer => {
        if (answer.isCorrect) {
            correctCount++;
        } else {
            wrongCount++;
        }
    });
    
    const score = Math.round((correctCount / (correctCount + wrongCount)) * 100);
    
    const result = {
        week,
        type,
        totalQuestions: correctCount + wrongCount,
        correctAnswers: correctCount,
        wrongAnswers: wrongCount,
        score,
        timestamp: new Date().toISOString()
    };
    
    res.json(result);
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});