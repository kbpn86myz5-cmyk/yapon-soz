// make_tahlil.py yasaydi, qo'lda o'zgartirmang. Manbalar: JMdict, KANJIDIC2 (EDRDG, CC BY-SA 4.0), Make Me a Hanzi (LGPL)
const QISM_UZ = {"氵": "suv", "扌": "qo'l", "木": "daraxt", "亻": "odam", "辶": "yo'l yurish", "糹": "ip", "宀": "tom", "艹": "o't", "⺼": "tana", "禾": "boshoqli ekin", "刂": "pichoq", "忄": "yurak", "攵": "urish harakati", "⺮": "bambuk", "彳": "yurish", "又": "qo'l", "十": "o'n", "田": "dala", "釒": "metall", "八": "sakkiz; bo'lish", "頁": "bosh", "隹": "qush", "尸": "tana", "礻": "ilohiy narsa", "疒": "kasallik", "犬": "it", "灬": "olov", "飠": "ovqat", "羊": "qo'y", "犭": "hayvon", "冫": "muz", "巾": "mato", "耳": "quloq", "罒": "to'r", "斤": "bolta", "酉": "xum", "殳": "qurol", "衤": "kiyim", "囗": "o'rab turgan devor", "厂": "qoya", "幺": "ip", "糸": "ip", "爫": "changal", "户": "eshik", "匕": "qoshiq", "里": "qishloq", "鬼": "arvoh", "斗": "cho'mich", "戈": "nayza", "二": "ikki", "舟": "qayiq", "寺": "ibodatxona", "林": "o'rmon", "尺": "o'lchov", "魚": "baliq", "帚": "supurgi", "云": "bulut", "曰": "aytish", "三": "uch", "六": "olti", "豆": "dukkak", "豕": "cho'chqa", "鳥": "qush", "千": "ming", "弟": "uka", "川": "daryo", "龍": "ajdar", "男": "erkak"};
// ieroglif|ma'nosi|on|kun|chiziqlar|tuzilishi (f: ma'no qismi, tovush qismi, umumiy o'qilish; i: qismlar; p: rasm)
const KANJI_RAW = `
締|qattiq bog'lash|テイ|し.まる し.まり し.める -し.め|15|f糹帝てい
切|kesish|セツ サイ|き.る -き.る き.り -き.り|4|
担|yelkada ko'tarish|タン|かつ.ぐ にな.う|8|f扌旦たん
当|tegish, mos kelish|トウ|あ.たる あ.たり あ.てる あ.て|6|
残|qolish|ザン サン|のこ.る のこ.す そこな.う のこ.り|10|
業|ish, kasb|ギョウ ゴウ|わざ|13|
出|chiqish|シュツ スイ|で.る -で だ.す -だ.す|5|
張|cho'zish, tarang tortish|チョウ|は.る -は.り -ば.り|11|f弓長ちょう
会|uchrashuv|カイ エ|あ.う あ.わせる あつ.まる|6|
議|muhokama|ギ||20|f言義ぎ
報|xabar|ホウ|むく.いる|12|
告|bildirish|コク|つ.げる|7|
募|chaqirib yig'ish|ボ|つの.る|12|f力莫ぼ
集|to'planish|シュウ|あつ.まる あつ.める つど.う|12|i隹木
面|yuz, sirt|メン ベン|おも おもて つら|9|p
接|tegish, ulash|セツ ショウ|つ.ぐ|11|f扌妾しょう
給|berish, ta'minlash|キュウ|たま.う たも.う -たま.え|12|
料|haq, material|リョウ||10|i米斗
転|aylanish|テン|ころ.がる ころ.げる ころ.がす ころ.ぶ|11|
職|kasb, lavozim|ショク ソク||18|f耳戠しょく
経|o'tish, boshqarish|ケイ キョウ キン|へ.る た.つ たていと はか.る|11|
験|sinash|ケン ゲン|あかし しるし ため.す ためし|18|
責|ayblash, javobgarlik|セキ|せ.める|11|
任|vazifa topshirish|ニン|まか.せる まか.す|6|f亻壬にん
協|birgalik|キョウ||8|
力|kuch|リョク リキ リイ|ちから|2|
書|yozish|ショ|か.く -が.き -がき|10|
類|tur, xil|ルイ|たぐ.い|18|
提|qo'lda ko'tarish, taqdim etish|テイ チョウ ダイ|さ.げる|12|
成|bo'lish, bitish|セイ ジョウ|な.る な.す -な.す|6|
功|xizmat, yutuq|コウ ク|いさお|5|i工力
案|reja, taklif|アン|つくえ|10|f木安あん
合|mos kelish, qo'shilish|ゴウ ガッ カッ|あ.う -あ.う あ.い あい-|6|
扱|muomala qilish|ソウ キュウ|あつか.い あつか.う あつか.る こ.く|6|
参|borish, qatnashish|サン シン|まい.る まい- まじわる みつ|8|
加|qo'shish|カ|くわ.える くわ.わる|5|i力口
実|haqiqat; meva|ジツ シツ|み みの.る まこと みの|8|
行|borish; qilish|コウ ギョウ アン|い.く ゆ.く -ゆ.き -ゆき|6|
延|cho'zish, kechiktirish|エン|の.びる の.べる の.べ の.ばす|8|
期|muddat, davr|キ ゴ||12|f月其き
上|ust, yuqori|ジョウ ショウ シャン|うえ -うえ うわ- かみ|3|
司|boshqarish|シ|つかさど.る|5|
中|ichi, o'rta|チュウ|なか うち あた.る|4|
止|to'xtash|シ|と.まる -ど.まり と.める -と.める|4|p
地|yer|チ ジ||6|
位|o'rin, daraja|イ|くらい ぐらい|7|i亻立
立|turish|リツ リュウ リットル|た.つ -た.つ た.ち- た.てる|5|p
場|joy|ジョウ チョウ|ば|12|
発|jo'nash, chiqish|ハツ ホツ|た.つ あば.く おこ.る つか.わす|9|
表|sirt; jadval|ヒョウ|おもて -おもて あらわ.す あらわ.れる|8|i毛衣
変|o'zgarish|ヘン|か.わる か.わり か.える|9|
更|yangilash; yana|コウ|さら さら.に ふ.ける ふ.かす|7|
雇|ishga yollash|コ|やと.う|12|
許|ruxsat|キョ|ゆる.す もと|11|
可|mumkin|カ コク|-べ.き -べ.し|5|
営|yuritish|エイ|いとな.む いとな.み|12|
辞|so'z; ketish|ジ|や.める いな.む|13|i舌辛
完|to'liq, tugal|カン||7|
命|hayot; buyruq|メイ ミョウ|いのち|8|i令口
確|aniq, ishonchli|カク コウ|たし.か たし.かめる|15|f石隺かく
認|tan olish|ニン|みと.める したた.める|14|f言忍にん
使|ishlatish|シ|つか.う つか.い -つか.い -づか.い|8|
用|foydalanish; ish|ヨウ|もち.いる|5|
就|ishga kirishish|シュウ ジュ|つ.く つ.ける|12|
処|hal qilish; joy|ショ|ところ -こ お.る|5|
理|mantiq, tartib|リ|ことわり|11|f王里り
令|buyruq|レイ||5|
負|yelkaga olish; yutqazish|フ|ま.ける ま.かす お.う|9|
訓|o'rgatish|クン キン|おし.える よ.む くん.ずる|10|
練|mashq qilish, pishitish|レン|ね.る ね.り|14|
組|guruh; birlashtirish|ソ|く.む くみ -ぐみ|11|f糹且そ
織|to'qish|ショク シキ|お.る お.り おり -おり|18|f糹戠しょく
署|idora; imzo|ショ||13|
名|ism|メイ ミョウ|な -な|6|i夕口
有|bor bo'lish|ユウ ウ|あ.る|6|
効|ta'sir, foyda|コウ|き.く ききめ なら.う|8|
検|tekshirish|ケン|しら.べる|12|
討|hujum qilish; tekshirib chiqish|トウ|う.つ|10|i言寸
改|isloh, qayta|カイ|あらた.める あらた.まる|7|i己攵
善|yaxshilik|ゼン|よ.い い.い よ.く よし.とする|12|
休|dam olish|キュウ|やす.む やす.まる やす.める|6|i亻木
憩|nafas rostlash|ケイ|いこ.い いこ.う|16|
記|yozib qo'yish|キ|しる.す|10|i言己
入|kirish|ニュウ ジュ|い.る -い.る -い.り い.れる|2|
申|aytmoq (kamtarona)|シン|もう.す もう.し- さる|5|p
込|ichiga kirish, tiqilish||-こ.む こ.む こ.み -こ.み|5|
働|ishlash|ドウ|はたら.く|13|
承|qabul qilish, eshitish|ショウ ジョウ|うけたまわ.る う.ける|8|
失|yo'qotish|シツ|うしな.う う.せる|5|
貢|hissa, o'lpon|コウ ク|みつ.ぐ|10|f貝工こう
献|bag'ishlash|ケン コン|たてまつ.る|13|
継|davom ettirish, meros olish|ケイ|つ.ぐ まま-|13|
同|bir xil|ドウ|おな.じ|6|
僚|hamkasb|リョウ||14|f亻尞りょう
引|tortish|イン|ひ.く ひ.ける|4|
退|chekinish|タイ|しりぞ.く しりぞ.ける ひ.く の.く|9|
了|tugash; tushunish|リョウ||2|p
施|amalga oshirish|シ セ|ほどこ.す|9|
拡|kengaytirish|カク コウ|ひろ.がる ひろ.げる ひろ.める|8|
大|katta|ダイ タイ|おお- おお.きい -おお.いに|3|
支|tarmoq; tirab turish|シ|ささ.える つか.える か.う|4|i十又
店|do'kon|テン|みせ たな|8|
推|itarish; taxmin|スイ|お.す|11|f扌隹すい
薦|tavsiya|セン|すす.める|16|
通|o'tish|ツウ ツ|とお.る とお.り -とお.り -どお.り|10|
勤|xizmat qilish|キン ゴン|つと.める -づと.め つと.まる いそ.しむ|12|
代|o'rnini bosish; davr|ダイ タイ|か.わる かわ.る かわ.り か.わり|5|
目|ko'z|モク ボク|め -め ま-|5|p
刺|sanchish|シ|さ.す さ.さる さ.し さし|8|f刂朿し
決|qaror|ケツ|き.める -ぎ.め き.まる さ.く|7|
取|olish|シュ|と.る と.り と.り- とり|8|i耳又
消|o'chirish|ショウ|き.える け.す|10|f氵肖しょう
怠|dangasalik|タイ|おこた.る なま.ける|9|f心台たい
作|yasash|サク サ|つく.る つく.り -づく.り|7|
務|vazifa|ム|つと.める|11|
資|mablag', boylik|シ||13|f貝次し
交|almashish, kesishish|コウ|まじ.わる まじ.える ま.じる まじ.る|6|
終|tugash|シュウ|お.わる -お.わる おわ.る お.える|11|
請|so'rash|セイ シン ショウ|こ.う う.ける|15|f言青せい
臨|yuzma-yuz bo'lish|リン|のぞ.む|18|
時|vaqt|ジ|とき -どき|10|f日寺じ
素|asos, oddiy|ソ ス|もと|10|
人|odam|ジン ニン|ひと -り -と|2|p
事|ish, voqea|ジ ズ|こと つか.う つか.える|8|
受|qabul qilish|ジュ|う.ける -う.け う.かる|8|
秘|sir|ヒ|ひ.める ひそ.か かく.す|10|
仕|xizmat qilish|シ ジ|つか.える|5|f亻士し
従|ergashish|ジュウ ショウ ジュ|したが.う したが.える より|10|
員|xodim, a'zo|イン||10|
渉|kechib o'tish; aloqa|ショウ|わた.る|11|
達|yetish|タツ ダ|-たち|12|f辶羍たつ
対|qarshi, juft|タイ ツイ|あいて こた.える そろ.い つれあ.い|7|
昇|ko'tarilish|ショウ|のぼ.る|8|
進|oldinga yurish|シン|すす.む すす.める|11|
採|terib olish|サイ|と.る|11|f扌采さい
設|o'rnatish|セツ|もう.ける|11|
部|bo'lim|ブ|-べ|11|
下|past, ost|カ ゲ|した しも もと さ.げる|3|
紙|qog'oz|シ|かみ|10|f糹氏し
開|ochish|カイ|ひら.く ひら.き -びら.き ひら.ける|12|
催|o'tkazish; undash|サイ|もよう.す もよお.す|13|f亻崔さい
過|oshib o'tish|カ|す.ぎる す.ごす あやま.ち あやま.つ|12|f辶咼か
労|mehnat|ロウ|ろう.する いたわ.る いた.ずき ねぎら|7|
所|joy|ショ|ところ -ところ どころ とこ|8|i户斤
属|tegishli bo'lish|ゾク ショク|さかん つく やから|12|
手|qo'l|シュ ズ|て て- -て た-|4|p
配|tarqatish|ハイ|くば.る|10|
家|uy|カ ケ|いえ や うち|10|
果|meva; natija|カ|は.たす はた.す -は.たす は.てる|8|i田木
断|uzish; rad etish|ダン|た.つ ことわ.る さだ.める|11|
文|yozuv, matn|ブン モン|ふみ あや|4|p
創|yaratish|ソウ ショウ|つく.る はじ.める きず けず.しける|12|f刂倉そう
応|javob berish|オウ ヨウ -ノウ|あた.る まさに こた.える|7|
閉|yopish|ヘイ|と.じる と.ざす し.める し.まる|11|i門才
鎖|zanjir|サ|くさり とざ.す|18|
置|qo'yish|チ|お.く -お.き|13|
訂|tuzatish|テイ|ただ.す|9|f言丁てい
正|to'g'ri|セイ ショウ|ただ.しい ただ.す まさ まさ.に|5|i一止
門|darvoza|モン|かど と|8|p
簿|daftar|ボ||19|
保|saqlash|ホ ホウ|たも.つ|9|f亻呆ほう
管|quvur; boshqarish|カン|くだ|14|f⺮官かん
導|yo'l ko'rsatish|ドウ|みちび.く|15|i道寸
写|ko'chirish; suratga olish|シャ ジャ|うつ.す うつ.る うつ- うつ.し|5|
材|xomashyo, yog'och|ザイ||7|
届|yetib borish|カイ|とど.ける -とど.け とど.く|8|
札|yorliq; qog'oz pul|サツ|ふだ|5|
主|ega, asosiy|シュ ス シュウ|ぬし おも あるじ|5|p
社|kompaniya, jamiyat|シャ|やしろ|7|i礻土
宅|uy-joy|タク||6|f宀乇たく
活|jonlilik|カツ|い.きる い.かす い.ける|9|
動|harakat|ドウ|うご.く うご.かす|11|
努|tirishish|ド|つと.める|7|f力奴ど
企|rejalash|キ|くわだ.てる たくら.む|6|i人止
条|band, modda|ジョウ チョウ デキ|えだ すじ|7|
件|ish, holat|ケン|くだん|6|i亻牛
画|rasm; chizish|ガ カク エ|えが.く かく.する かぎ.る はかりごと|8|
世|dunyo, avlod|セイ セ ソウ|よ|5|
兼|birga qo'shib olish|ケン|か.ねる -か.ねる|10|
修|tuzatish; o'rganish|シュウ シュ|おさ.める おさ.まる|10|
委|topshirish|イ|ゆだ.ねる|8|
依|tayanish|イ エ|よ.る|8|f亻衣い
頼|ishonib so'rash|ライ|たの.む たの.もしい たよ.る|16|
助|yordam|ジョ|たす.ける たす.かる す.ける すけ|7|
併|birlashtirish|ヘイ|あわ.せる|8|
方|tomon; usul|ホウ|かた -かた -がた|4|
針|igna|シン|はり|10|i釒十
続|davom etish|ゾク ショク コウ|つづ.く つづ.ける つぐ.ない|13|
促|shoshirish, undash|ソク|うなが.す|9|i亻足
要|zarur, muhim|ヨウ|い.る かなめ|9|
一|bir|イチ イツ|ひと- ひと.つ|1|
流|oqish|リュウ ル|なが.れる なが.れ なが.す -なが.す|10|
思|o'ylash|シ|おも.う おもえら.く おぼ.す|9|i田心
芸|san'at|ゲイ ウン|う.える のり わざ|7|
能|qobiliyat|ノウ|よ.く あた.う|10|p
界|dunyo, chegara|カイ||9|f田介かい
月|oy|ゲツ ガツ|つき|4|p
研|charxlash; tadqiq|ケン|と.ぐ|9|
本|asl; kitob|ホン|もと|5|i木一
金|pul; oltin|キン コン ゴン|かね かな- -がね|8|p
重|og'ir; ustma-ust|ジュウ チョウ|え おも.い おも.り おも.なう|9|i千里
役|vazifa, rol|ヤク エキ||7|i彳殳
利|foyda|リ|き.く|7|i禾刂
害|ziyon|ガイ||10|
指|barmoq; ko'rsatish|シ|ゆび さ.す -さ.し|9|
示|ko'rsatish|ジ シ|しめ.す|5|p
率|nisbat; boshlab borish|ソツ リツ シュツ|ひき.いる|11|
長|uzun; boshliq|チョウ|なが.い おさ|8|p
課|dars; bo'lim|カ||15|f言果か
公|ommaviy, rasmiy|コウ ク|おおやけ|4|
室|xona|シツ|むろ|9|
連|birga olib borish; ketma-ket|レン|つら.なる つら.ねる つ.れる -づ.れ|10|i辶車
絡|chirmashish, aloqa|ラク|から.む から.まる|12|
都|poytaxt|ト ツ|みやこ|11|
予|oldindan|ヨ シャ|あらかじ.め|4|
定|belgilash|テイ ジョウ|さだ.める さだ.まる さだ.か|8|
計|o'lchash; reja|ケイ|はか.る はか.らう|9|
契|shartnoma|ケイ|ちぎ.る|9|
約|va'da|ヤク|つづ.まる つづ.める つづま.やか|9|
算|hisob|サン|そろ|14|i⺮具
費|xarajat|ヒ|つい.やす つい.える|12|
税|soliq|ゼイ||12|
景|manzara|ケイ||12|i日京
気|ruh, havo, kayfiyat|キ ケ|いき き|6|
貯|jamg'arish|チョ|た.める たくわ.える|12|f貝宁ちょ
輸|tashish|ユ シュ||16|
値|narx, qiymat|チ|ね あたい|10|
段|pog'ona|ダン タン||9|
益|foyda, naf|エキ ヤク|ま.す|10|i水皿
払|to'lash|フツ ヒツ ホツ|はら.う -はら.い -ばら.い|5|
借|qarzga olish|シャク|か.りる|10|f亻昔しゃく
求|izlash, talab qilish|キュウ グ|もと.める|7|
無|yo'q|ム ブ|な.い|12|
駄|behuda; yuk ot|ダ タ||14|
節|bo'g'im; fasl; tejash|セツ セチ|ふし -ぶし のっと|13|
商|savdo|ショウ|あきな.う|11|
品|buyum, sifat|ヒン ホン|しな|9|i口口口
貧|kambag'al|ヒン ビン|まず.しい|11|i分貝
収|yig'ib olish|シュウ|おさ.める おさ.まる|4|
財|mol-mulk|ザイ サイ ゾク|たから|10|f貝才さい
産|tug'ish; ishlab chiqarish|サン|う.む う.まれる うぶ- む.す|11|
注|quyish; diqqat|チュウ|そそ.ぐ さ.す つ.ぐ|8|
売|sotish|バイ|う.る う.れる|7|
不|emas, -siz|フ ブ||4|
足|oyoq; yetarli|ソク|あし た.りる た.る た.す|7|p
物|narsa|ブツ モツ|もの もの-|8|f牛勿ぶつ
価|baho|カ ケ|あたい|8|
供|taqdim etish|キョウ ク クウ|そな.える とも -ども|8|i亻共
余|ortiqcha|ヨ|あま.る あま.り あま.す あんま.り|7|
裕|to'kinlik|ユウ||12|
格|daraja, maqom|カク コウ キャク||10|f木各かく
稼|pul ishlash|カ|かせ.ぐ|15|f禾家か
高|baland|コウ|たか.い たか -だか たか.まる|10|p
換|almashtirish|カン|か.える -か.える か.わる|12|f扌奐かん
豊|mo'l|ホウ ブ|ゆた.か とよ|13|i曲豆
富|boylik|フ フウ|と.む とみ|12|
現|namoyon, hozirgi|ゲン|あらわ.れる あらわ.す うつつ うつ.つ|11|i王見
勘|sezgi|カン||11|
寄|yaqinlashish|キ|よ.る -よ.り よ.せる|11|f宀奇き
付|qo'shish, yopishish|フ|つ.ける -つ.ける -づ.ける つ.け|5|i亻寸
株|aksiya; to'nka|シュ|かぶ|10|f木朱しゅ
需|talab, ehtiyoj|ジュ||14|
販|sotish|ハン||11|f貝反はん
替|almashtirish|タイ|か.える か.え- か.わる|12|
損|zarar|ソン|そこ.なう そこな.う -そこ.なう そこ.ねる|13|
賭|garov tikish|ト|か.ける かけ|15|
硬|qattiq|コウ|かた.い|12|f石更こう
貨|yuk, tovar; pul|カ|たから|11|f貝化か
倒|yiqilish|トウ|たお.れる -だお.れ たお.す さかさま|10|f亻到とう
破|buzish, yirtish|ハ|やぶ.る やぶ.れる わ.れる|10|
古|eski|コ|ふる.い ふる- -ふる.す|5|i十口
儲|foyda ko'rish|チョ|もう.ける もう.かる もうけ たくわ.える|17|
小|kichik|ショウ|ちい.さい こ- お- さ-|3|
遣|jo'natish; ishlatish|ケン|つか.う -つか.い -づか.い つか.わす|13|
看|qarash, parvarish|カン|み.る|9|i手目
板|taxta|ハン バン|いた|8|f木反はん
削|qirqish, yo'nish|サク|けず.る はつ.る そ.ぐ|9|
買|sotib olish|バイ|か.う|12|
乏|kam, yetishmas|ボウ|とぼ.しい とも.しい|4|
浪|to'lqin; daydish|ロウ||10|
投|otish|トウ|な.げる -な.げ|7|
購|xarid|コウ||17|f貝冓こう
賃|haq, ijara haqi|チン||13|i任貝
獲|qo'lga kiritish|カク|え.る|16|f犭蒦かく
得|olish, erishish|トク|え.る う.る|11|i彳旦寸
険|tik, xavfli|ケン|けわ.しい|11|
況|ahvol|キョウ|まし.て いわ.んや おもむき|8|
関|aloqa; to'siq|カン|せき -ぜき かか.わる からくり|14|
免|ozod qilish|メン|まぬか.れる まぬが.れる|8|
除|olib tashlash|ジョ ジ|のぞ.く -よ.け|10|
独|yolg'iz|ドク トク|ひと.り|9|
占|egallash; fol ochish|セン|し.める うらな.う|5|
打|urish|ダ ダース|う.つ う.ち- ぶ.つ|5|
分|bo'lish; qism|ブン フン ブ|わ.ける わ.け わ.かれる わ.かる|4|i八刀
在|mavjud bo'lish|ザイ|あ.る|6|
庫|ombor|コ ク|くら|10|
振|silkitish|シン|ふ.る ふ.れる ふ.るう|10|f扌辰しん
基|asos|キ|もと もとい|11|f土其き
滞|turib qolish|タイ テイ|とどこお.る|13|
納|topshirish, to'lash|ノウ ナッ ナ|おさ.める -おさ.める おさ.まる|10|
栄|gullab-yashnash|エイ ヨウ|さか.える は.え -ば.え は.える|9|
外|tashqari|ガイ ゲ|そと ほか はず.す はず.れる|5|
持|ushlash, ega bo'lish|ジ|も.つ -も.ち も.てる|9|f扌寺じ
徴|belgi; yig'ib olish|チョウ チ|しるし|14|
市|shahar; bozor|シ|いち|5|
赤|qizil|セキ シャク|あか あか- あか.い あか.らむ|7|i土火
字|harf|ジ|あざ あざな -な|6|i宀子
困|qiynalish|コン|こま.る|7|i囗木
銭|tanga, chaqa|セン ゼン|ぜに すき|14|
政|siyosat, boshqaruv|セイ ショウ|まつりごと まん|9|f攵正せい
酬|evazini berish|シュウ シュ トウ|むく.いる|13|f酉州しゅう
融|erish; mablag' oqishi|ユウ|と.ける と.かす|16|
贅|ortiqcha dabdaba|ゼイ セイ|いぼ|18|
沢|botqoqlik; mo'llik|タク|さわ うるお.い うるお.す つや|7|
額|summa; peshona|ガク|ひたい|18|
宝|xazina|ホウ|たから|8|i宀玉
源|manba|ゲン|みなもと|13|f氵原げん
式|marosim; uslub|シキ||6|
黒|qora|コク|くろ くろ.ずむ くろ.い|11|
済|tugash, hal bo'lish|サイ セイ|す.む -ず.み -ずみ す.まない|11|
危|xavf|キ|あぶ.ない あや.うい あや.ぶむ|6|
機|mexanizm; fursat|キ|はた|16|i木幾
減|kamayish|ゲン|へ.る へ.らす|12|f氵咸げん
荷|yuk|カ|に|10|f艹何か
製|ishlab chiqarish|セイ||14|i制衣
田|dala|デン|た|5|p
耕|yer haydash|コウ|たがや.す|10|
蓄|jamlash|チク|たくわ.える|13|f艹畜ちく
預|omonat qo'yish|ヨ|あず.ける あず.かる|13|f頁予よ
天|osmon|テン|あまつ あめ あま-|4|
然|shunday holat|ゼン ネン|しか しか.り しか.し さ|12|
電|elektr|デン||13|
意|fikr, niyat|イ||13|
先|oldin, old|セン|さき ま.ず|6|
農|dehqonchilik|ノウ||13|
返|qaytarish|ヘン|かえ.す -かえ.す かえ.る -かえ.る|7|i辶反
子|bola|シ ス ツ|こ -こ ね|3|p
息|nafas|ソク|いき|10|i自心
強|kuchli|キョウ ゴウ|つよ.い つよ.まる つよ.める し.いる|11|
貸|qarzga berish|タイ|か.す か.し- かし-|12|f貝代たい
安|tinch; arzon|アン|やす.い やす.まる やす やす.らか|6|i宀女
釣|qarmoq bilan tutish|チョウ|つ.る つ.り つ.り-|11|
工|hunar, ishlov|コウ ク グ||3|p
貿|savdo|ボウ||12|
易|oson|エキ イ|やさ.しい やす.い|8|
競|bellashish|キョウ ケイ|きそ.う せ.る くら.べる|20|
争|kurash|ソウ|あらそ.う いか.でか|6|
図|chizma, xarita|ズ ト|え はか.る|7|
建|qurish|ケン コン|た.てる た.て -だ.て た.つ|9|
築|bino qilish|チク|きず.く|16|
寸|sun (3 sm)|スン||3|
法|qonun, usul|ホウ ハッ ホッ|のり|8|i氵去
柱|ustun|チュウ|はしら|9|
床|pol; to'shak|ショウ|とこ ゆか|7|
井|quduq|セイ ショウ|い|4|p
屋|uy, do'kon|オク|や|9|
根|ildiz|コン|ね -ね|10|f木艮こん
礎|poydevor toshi|ソ|いしずえ|18|f石楚そ
測|o'lchash|ソク|はか.る|12|f氵則そく
積|to'plash, ustma-ust qo'yish|セキ|つ.む -づ.み つ.もる つ.もり|16|f禾責せき
土|tuproq|ド ト|つち|3|p
城|qal'a|ジョウ セイ|しろ|9|f土成じょう
塀|devor (hovli)|ヘイ ベイ||12|
塔|minora|トウ||12|f土荅とう
居|turish, bo'lish|キョ コ|い.る -い お.る|8|f户古こ
間|oraliq|カン ケン|あいだ ま あい|12|i門日
住|yashash|ジュウ ヂュウ チュウ|す.む す.まう -ず.まい|7|i亻主
柵|panjara to'siq|サク サン|しがら.む しがらみ とりで やらい|9|i木冊
枠|rom, hoshiya||わく|8|
梯|narvon|テイ タイ|はしご|11|f木弟てい
煙|tutun|エン|けむ.る けむり けむ.い|13|
突|turtish; to'satdan|トツ カ|つ.く|8|i穴犬
垣|chetan|エン|かき|9|
戸|eshik|コ|と|4|
構|tuzilish|コウ|かま.える かま.う|14|f木冓こう
造|yasash, qurish|ゾウ|つく.る つく.り -づく.り|10|
煉|toblash, eritish|レン|ね.る|12|
瓦|cherepitsa|ガ|かわら ぐらむ|5|p
裏|orqa tomon, astar|リ|うら|13|f衣里り
口|og'iz|コウ ク|くち|3|p
日|kun, quyosh|ニチ ジツ|ひ -び -か|4|p
宮|saroy, ibodatxona|キュウ グウ ク|みや|10|
殿|saroy; janob|デン テン|との -どの|13|
浴|cho'milish|ヨク|あ.びる あ.びせる|10|
新|yangi|シン|あたら.しい あら.た あら- にい-|13|
邸|qasr, hovli|テイ|やしき|8|
舗|do'kon; yotqizish|ホ||15|
装|kiyinish; jihoz|ソウ ショウ|よそお.う よそお.い|12|f衣壮そう
排|chiqarib tashlash|ハイ||11|
水|suv|スイ|みず みず-|4|p
崩|qulash|ホウ|くず.れる -くず.れ くず.す|11|f山朋ほう
壊|buzilish|カイ エ|こわ.す こわ.れる やぶ.る|16|
備|tayyorlab qo'yish|ビ|そな.える そな.わる つぶさ.に|12|
故|sabab; hodisa; eski|コ|ゆえ ふる.い もと|9|f攵古こ
障|to'siq|ショウ|さわ.る|14|
点|nuqta|テン|つ.ける つ.く た.てる さ.す|9|
操|boshqarish|ソウ サン|みさお あやつ.る|16|f扌喿そう
燃|yonish|ネン|も.える も.やす も.す|16|f火然ねん
温|iliq|オン|あたた.か あたた.かい あたた.まる あたた.める|12|f氵昷おん
度|daraja; marta|ド ト タク|たび -た.い|9|
圧|bosim|アツ エン オウ|お.す へ.す おさ.える お.さえる|5|
性|tabiat, jins|セイ ショウ|さが|8|f忄生せい
生|hayot, tug'ilish|セイ ショウ|い.きる い.かす い.ける う.まれる|5|
質|sifat, modda|シツ シチ チ|たち ただ.す もと わりふ|15|f貝斦しつ
械|asbob|カイ|かせ|11|f木戒かい
石|tosh|セキ シャク コク|いし|5|
油|moy|ユ ユウ|あぶら|8|f氵由ゆ
爆|portlash|バク|は.ぜる|19|i火暴
型|qolip, tur|ケイ|かた -がた|9|f土刑けい
鉄|temir|テツ|くろがね|13|
技|mahorat|ギ|わざ|7|
師|ustoz, usta|シ|いくさ|10|
炭|ko'mir|タン|すみ|9|
銀|kumush|ギン|しろがね|14|
池|hovuz|チ|いけ|6|
調|sozlash; tekshirish|チョウ|しら.べる しら.べ ととの.う ととの.える|15|
整|tartibga solish|セイ|ととの.える ととの.う|16|
停|to'xtab turish|テイ|と.める と.まる|11|f亻亭てい
解|yechish|カイ ゲ|と.く と.かす と.ける ほど.く|13|i角刀牛
車|g'ildirak, mashina|シャ|くるま|7|p
輪|halqa, g'ildirak|リン|わ|15|f車侖りん
扇|yelpig'ich|セン|おうぎ|10|i户羽
風|shamol; uslub|フウ フ|かぜ かざ-|9|
軌|g'ildirak izi|キ||9|
道|yo'l|ドウ トウ|みち いう|12|
模|nusxa|モ ボ||14|f木莫も
鉛|qo'rg'oshin|エン|なまり|13|
鉱|ruda|コウ|あらがね|13|
欠|yetishmaslik|ケツ ケン|か.ける か.く|4|
陥|cho'kib tushish|カン|おちい.る おとしい.れる|10|
遺|qoldirish|イ ユイ|のこ.す|15|i辶貴
伝|yetkazish|デン テン|つた.わる つた.える つた.う つだ.う|6|
科|fan, bo'lim|カ||9|i禾斗
学|o'qish, ilm|ガク|まな.ぶ|8|
感|his|カン||13|
染|bo'yash|セン|そ.める そ.まる し.みる し.み|9|
術|usul, san'at|ジュツ|すべ|11|
的|nishon; -ga oid|テキ|まと|8|
績|yutuq|セキ||17|i糹責
菌|mikrob, zamburug'|キン||11|f艹囷きん
携|olib yurish|ケイ|たずさ.える たずさ.わる|13|
帯|belbog'; hudud|タイ|お.びる おび|10|
話|gap|ワ|はな.す はなし|13|i言舌
賞|mukofot|ショウ|ほ.める|15|
者|kishi|シャ|もの|8|
丈|uzunlik; bardam|ジョウ|たけ だけ|3|
夫|er|フ フウ ブ|おっと それ|4|
化|-lashish, o'zgarish|カ ケ|ば.ける ば.かす ふ.ける け.する|4|
信|ishonch|シン||9|
網|to'r|モウ|あみ|14|f糹罔もう
想|tasavvur|ソウ ソ|おも.う|13|f心相そう
標|belgi|ヒョウ|しるべ しるし|15|f木票ひょう
種|urug'; tur|シュ|たね -ぐさ|14|
良|yaxshi|リョウ|よ.い -よ.い い.い -い.い|7|
緊|tarang|キン|し.める し.まる|15|
満|to'la|マン バン|み.ちる み.つ み.たす|12|
後|keyin, orqa|ゴ コウ|のち うし.ろ うしろ あと|9|
悔|afsus|カイ|く.いる く.やむ くや.しい|9|
懐|qo'yin, yurak|カイ エ|ふところ なつ.かしい なつ.かしむ なつ.く|16|
驚|hayron qolish|キョウ|おどろ.く おどろ.かす|22|f馬敬きょう
怒|jahl|ド ヌ|いか.る おこ.る|9|f心奴ど
恥|uyat|チ|は.じる はじ は.じらう は.ずかしい|10|
寂|sokinlik, yolg'izlik|ジャク セキ|さび さび.しい さび.れる さみ.しい|11|
待|kutish|タイ|ま.つ -ま.ち|9|i彳寺
我|men, o'z|ガ|われ わ わ.が- わが-|7|
慢|sust; kibr|マン||14|f忄曼まん
興|qiziqish; yuksalish|コウ キョウ|おこ.る おこ.す|16|
味|ta'm|ミ|あじ あじ.わう|8|f口未み
謝|minnatdorlik; uzr|シャ|あやま.る|17|f言射しゃ
幸|baxt|コウ|さいわ.い さち しあわ.せ|8|
愛|sevgi|アイ|いと.しい かな.しい め.でる お.しむ|13|
福|baraka|フク||13|f礻畐ふく
望|orzu; uzoqqa qarash|ボウ モウ|のぞ.む もち|11|i亡月王
希|umid; kam|キ ケ|まれ こいねが.う|7|
奮|qo'zg'alish, g'ayrat|フン|ふる.う|16|i大隹田
喜|quvonch|キ|よろこ.ぶ よろこ.ばす|12|
涙|ko'z yoshi|ルイ レイ|なみだ|10|
苦|azob; achchiq|ク|くる.しい -ぐる.しい くる.しむ くる.しめる|8|
好|yoqtirish|コウ|この.む す.く よ.い い.い|6|i女子
恐|qo'rquv|キョウ|おそ.れる おそ.る おそ.ろしい こわ.い|10|f心巩きょう
夢|tush, orzu|ム ボウ|ゆめ ゆめ.みる くら.い|13|
運|tashish; omad|ウン|はこ.ぶ|12|
願|tilak|ガン|ねが.う -ねがい|19|
屈|egilish|クツ|かが.む かが.める|8|
情|his-tuyg'u|ジョウ セイ|なさ.け|11|f忄青せい
怖|qo'rqinchli|フ ホ|こわ.い こわ.がる お.じる おそ.れる|8|f忄布ふ
平|tekis, tinch|ヘイ ビョウ ヒョウ|たい.ら たい.らげる ひら|5|
疑|shubha|ギ|うたが.う|14|
微|juda mayda|ビ|かす.か|13|
笑|kulish|ショウ|わら.う え.む|10|
誇|faxr|コ|ほこ.る|13|
心|yurak, ko'ngil|シン|こころ -ごころ|4|p
自|o'zi|ジ シ|みずか.ら おの.ずから おの.ずと|6|p
由|sabab|ユ ユウ ユイ|よし よ.る|5|
飽|to'yish|ホウ|あ.きる あ.かす あ.く|13|f飠包ほう
恋|ishq|レン|こ.う こい こい.しい|10|
慌|shoshib qolish|コウ|あわ.てる あわ.ただしい|12|f忄荒こう
嫌|yoqtirmaslik|ケン ゲン|きら.う きら.い いや|13|f女兼けん
悲|qayg'u|ヒ|かな.しい かな.しむ|12|f心非ひ
毒|zahar|ドク||8|
熱|issiqlik; ishtiyoq|ネツ|あつ.い|15|
顔|yuz|ガン|かお|18|
雰|havo, muhit|フン||12|
囲|o'rash|イ|かこ.む かこ.う かこ.い|7|
愉|huzur|ユ|たの.しい たの.しむ|12|
快|yoqimli|カイ|こころよ.い|7|
哀|g'am|アイ|あわ.れ あわ.れむ かな.しい|9|
歓|xursandlik|カン|よろこ.ぶ|15|
声|ovoz|セイ ショウ|こえ こわ-|7|
恵|marhamat|ケイ エ|めぐ.む めぐ.み|10|
憎|nafrat|ゾウ|にく.む にく.い にく.らしい にく.しみ|14|f忄曾ぞう
脅|tahdid|キョウ|おびや.かす おど.す おど.かす|10|
呆|hang-mang|ホウ|ほけ.る ぼ.ける あき.れる おろか|7|i口木
恨|gina, adovat|コン|うら.む うら.めしい|9|f忄艮こん
臭|badbo'y|シュウ|くさ.い -くさ.い にお.う にお.い|9|i自犬
耐|chidash|タイ|た.える|9|
軽|yengil|ケイ キョウ キン|かる.い かろ.やか かろ.んじる|12|
蔑|past ko'rish|ベツ|ないがしろ なみ.する くらい さげす.む|14|
誘|taklif qilish, undash|ユウ|さそ.う いざな.う|14|i言秀
惑|adashish|ワク|まど.う|12|
憂|tashvish|ユウ|うれ.える うれ.い う.い う.き|15|
鬱|tushkunlik, zichlik|ウツ|うっ.する ふさ.ぐ しげ.る|29|
叶|ro'yobga chiqish|キョウ|かな.える かな.う|5|
嫉|hasad|シツ|そね.む ねた.む にく.む|13|
妬|rashk|ト ツ|ねた.む そね.む つも.る ふさ.ぐ|8|
白|oq|ハク ビャク|しろ しら- しろ.い|5|
崇|yuksak hurmat|スウ|あが.める|11|
拝|ta'zim|ハイ|おが.む おろが.む|8|
凝|qotib qolish, quyuqlashish|ギョウ|こ.る こ.らす こご.らす こご.らせる|16|
嘆|oh tortish|タン|なげ.く なげ.かわしい|13|
欲|istak|ヨク|ほっ.する ほ.しい|11|
遠|uzoq|エン オン|とお.い|13|f辶袁えん
慕|sog'inib intilish|ボ|した.う|14|
懲|jazolab saboq berish|チョウ|こ.りる こ.らす こ.らしめる|18|f心徴ちょう
細|ingichka|サイ|ほそ.い ほそ.る こま.か こま.かい|11|
尊|aziz, qadrli|ソン|たっと.い とうと.い たっと.ぶ とうと.ぶ|12|
耽|berilib ketish|タン|ふけ.る|10|
悩|dard chekish|ノウ|なや.む なや.ます なや.ましい なやみ|10|
孤|yetim, yolg'iz|コ||9|
羨|havas|セン エン|うらや.む あまり|13|
浮|suzib yurish|フ|う.く う.かれる う.かぶ う.かべる|10|f氵孚ふ
印|muhr, belgi|イン|しるし -じるし しる.す|6|
象|shakl; fil|ショウ ゾウ|かたど.る|12|
鳴|sayrash, jaranglash|メイ|な.く な.る な.らす|14|i口鳥
憧|intiqlik|ショウ トウ ドウ|あこが.れる|15|f忄童どう
言|so'z, aytish|ゲン ゴン|い.う こと|7|
敬|hurmat|ケイ キョウ|うやま.う|12|
恩|yaxshilik|オン||10|
語|til, so'z|ゴ|かた.る かた.らう|14|f言吾ご
姿|qomat|シ|すがた|9|f女次し
勢|kuch, shiddat|セイ ゼイ|いきお.い はずみ|13|f力埶せい
徳|fazilat|トク||14|
慰|tasalli|イ|なぐさ.める なぐさ.む|15|f心尉い
皮|teri, po'stloq|ヒ|かわ|5|p
肉|go'sht|ニク|しし|6|p
結|tugish, bog'lash|ケツ ケチ|むす.ぶ ゆ.う ゆ.わえる|12|
訳|tarjima; sabab|ヤク|わけ|11|
嬉|quvonish|キ|うれ.しい たの.しむ|15|f女喜き
念|o'y, istak|ネン||8|i今心
泣|yig'lash|キュウ|な.く|8|
楽|zavq; musiqa|ガク ラク ゴウ|たの.しい たの.しむ この.む|13|
頑|qaysar|ガン|かたく.な|13|f頁元がん
直|to'g'ri; darhol|チョク ジキ ジカ|ただ.ちに なお.す -なお.す なお.る|8|
真|haqiqiy|シン|ま ま- まこと|10|
極|chek, haddan ortiq|キョク ゴク|きわ.める きわ.まる きわ.まり きわ.み|12|f木亟きょく
固|qattiq, mustahkam|コ|かた.める かた.まる かた.まり かた.い|8|f囗古こ
優|ustun; mehribon|ユウ ウ|やさ.しい すぐ.れる まさ.る|17|f亻憂ゆう
厳|qat'iy|ゲン ゴン|おごそ.か きび.しい いか.めしい いつくし|17|
賢|dono|ケン|かしこ.い|16|f貝臤けん
臆|yurak, tortinish|オク ヨク|むね おくする|17|i⺼意
病|kasallik|ビョウ ヘイ|や.む -や.み やまい|10|f疒丙へい
短|qisqa|タン|みじか.い|12|
謙|kamtarlik|ケン|へりくだ.る|17|f言兼けん
虚|bo'sh|キョ コ|むな.しい うつ.ろ|11|
慎|ehtiyotkorlik|シン|つつし.む つつ.ましい つつし つつし.み|13|f忄真しん
勇|jasorat|ユウ|いさ.む|9|
馬|ot|バ メ マ|うま ま|10|p
鹿|bug'u|ロク|しか か|11|p
才|iqtidor|サイ||3|
態|holat|タイ|わざ.と|14|
志|maqsad, niyat|シ|シリング こころざ.す こころざし|7|i士心
向|yuzlanish|コウ|む.く む.い -む.き む.ける|6|
癖|odat|ヘキ|くせ くせ.に|18|f疒辟へき
劣|past, sust|レツ|おと.る|6|
冷|sovuq|レイ|つめ.たい ひ.える ひ.や ひ.ややか|7|f冫令れい
静|sokin|セイ ジョウ|しず- しず.か しず.まる しず.める|14|
秀|a'lo|シュウ|ひい.でる|7|
似|o'xshash|ジ|に.る ひ.る|7|i亻以
陽|quyosh, yorug' tomon|ヨウ|ひ|12|
知|bilish|チ|し.る し.らせる|8|
悪|yomon|アク オ|わる.い わる- あ.し にく.い|11|
器|idish, asbob|キ|うつわ|15|
全|butun|ゼン|まった.く すべ.て|6|
懸|osib qo'yish|ケン ケ|か.ける か.かる|20|
勝|g'alaba|ショウ|か.つ -が.ち まさ.る すぐ.れる|12|
偉|buyuk|イ|えら.い|12|f亻韋い
弱|zaif|ジャク|よわ.い よわ.る よわ.まる よわ.める|10|
朗|yorqin, quvnoq|ロウ|ほが.らか あき.らか|10|
勉|tirishish|ベン|つと.める|10|
愚|ahmoq|グ|おろ.か|13|f心禺ぐ
明|yorug', ravshan|メイ ミョウ ミン|あ.かり あか.るい あか.るむ あか.らむ|8|i日月
敢|botinish|カン|あ.えて あ.えない あ.えず|12|
誠|samimiyat|セイ|まこと|13|f言成せい
礼|odob, ta'zim|レイ ライ||5|
酷|shafqatsiz|コク|ひど.い|14|f酉告こく
野|dala|ヤ ショ|の の-|11|
見|ko'rish|ケン|み.る み.える み.せる|7|
邪|yovuz|ジャ|よこし.ま|8|
辛|achchiq|シン|から.い つら.い -づら.い かのと|7|p
抱|quchoqlash|ホウ|だ.く いだ.く かか.える|8|i扌包
励|dalda berish|レイ|はげ.む はげ.ます|7|
識|bilish, farqlash|シキ|し.る しる.す|19|f言戠しき
特|alohida|トク||10|
嘘|yolg'on|キョ コ|うそ ふ.く|14|f口虚きょ
儀|marosim|ギ||15|f亻義ぎ
剣|qilich|ケン|つるぎ|10|
必|albatta|ヒツ|かなら.ず|5|
死|o'lim|シ|し.ぬ し.に-|6|
胆|o't pufagi; yurak (jasorat)|タン|きも|9|f⺼旦たん
柄|sop; fe'l, naqsh|ヘイ|がら え つか|9|f木丙へい
揮|silkitish, namoyon qilish|キ|ふる.う|12|i扌軍
威|viqor, qo'rqitish|イ|おど.す おど.し おど.かす|9|
規|me'yor|キ||11|
則|qoida|ソク|のっと.る のり すなわち|9|i貝刂
潔|pokiza|ケツ|いさぎよ.い|15|f氵絜けつ
領|egalik hududi|リョウ|えり|14|
乱|tartibsizlik|ラン ロン|みだ.れる みだ.る みだ.す みだ|7|
暴|zo'ravonlik|ボウ バク|あば.く あば.れる|15|i日共水
誤|xato|ゴ|あやま.る -あやま.る|14|f言吴ご
束|bog'lam|ソク|たば たば.ねる つか つか.ねる|7|i木口
相|o'zaro; ko'rinish|ソウ ショウ|あい-|9|i木目
談|suhbat|ダン||15|
仲|orada; munosabat|チュウ|なか|6|i亻中
紹|tanishtirish|ショウ||11|f糹召しょう
介|o'rtada turish|カイ||4|
賛|ma'qullash|サン|たす.ける たた.える|15|
反|qarshi|ハン ホン タン|そ.る そ.らす かえ.す かえ.る|4|i厂又
互|bir-biri|ゴ|たが.い かたみ.に|4|
友|do'st|ユウ|とも|4|
前|old, oldin|ゼン|まえ -まえ|9|
援|ko'mak|エン||12|
噂|mish-mish|ソン|うわさ|15|
論|mulohaza, bahs|ロン|あげつら.う|15|
密|zich; maxfiy|ミツ|ひそ.か|11|
黙|sukut|モク ボク|だま.る もだ.す|15|
冗|ortiqcha|ジョウ||4|
騙|aldash|ヘン|かた.る だま.す|19|f馬扁へん
述|bayon qilish|ジュツ|の.べる|8|
叫|baqirish|キョウ|さけ.ぶ|6|
視|qarash|シ|み.る|11|f見礻し
招|chorlash|ショウ|まね.く|8|i扌召
喋|valaqlash|チョウ トウ|しゃべ.る ついば.む|12|
否|yo'q deyish|ヒ|いな いや|7|
迎|kutib olish|ゲイ|むか.える|7|
句|ibora|ク||5|
勧|undash, tavsiya|カン ケン|すす.める|13|
掛|osish|カイ ケイ|か.ける -か.ける か.け -か.け|11|f扌卦かい
警|ogohlantirish|ケイ|いまし.める|19|f言敬けい
親|ota-ona; yaqin|シン|おや おや- した.しい した.しむ|16|
握|qisib ushlash|アク|にぎ.る|12|
題|mavzu|ダイ||18|
批|tanqid|ヒ||7|f扌比ひ
判|ajratib hukm qilish|ハン バン|わか.る|7|f刂半はん
贈|sovg'a qilish|ゾウ ソウ|おく.る|18|f貝曾ぞう
祝|tabriklash|シュク シュウ|いわ.う|9|i礻兄
逆|teskari|ギャク ゲキ|さか さか.さ さか.らう|9|
士|mard, mutaxassis|シ|さむらい|3|
抗|qarshilik|コウ|あらが.う|7|
泊|tunash|ハク|と.まる と.める|8|f氵白はく
迷|adashish|メイ|まよ.う|9|
別|boshqa, ajralish|ベツ|わか.れる わ.ける|7|
誓|qasam|セイ|ちか.う|14|i折言
回|aylanish; marta|カイ エ|まわ.る -まわ.る -まわ.り まわ.す|6|i囗口
答|javob|トウ|こた.える こた.え|12|
肯|rozi bo'lish|コウ|がえんじ.る|8|i止⺼
俺|men (erkakcha)|エン|おれ われ|10|f亻奄えん
忠|sadoqat|チュウ||8|f心中ちゅう
説|tushuntirish|セツ ゼイ|と.く|14|
非|emas; ayb|ヒ|あら.ず|8|
難|qiyin|ナン|かた.い -がた.い むずか.しい むづか.しい|18|
侮|mensimaslik|ブ|あなど.る あなず.る|8|
辱|haqorat|ジョク|はずかし.める|10|
摘|chimdib olish|テキ|つ.む|14|
拒|rad etish|キョ ゴ|こば.む|8|f扌巨きょ
沈|cho'kish|チン ジン|しず.む しず.める|7|
漏|sizib chiqish|ロウ|も.る も.れる も.らす|14|
妥|maqbul|ダ||7|i爫女
絶|uzilish|ゼツ|た.える た.やす た.つ|12|
触|tegish|ショク|ふ.れる さわ.る さわ|13|
諾|rozilik|ダク||15|
弁|nutq; farqlash|ベン ヘン|かんむり わきま.える わ.ける はなびら|5|
異|boshqacha|イ|こと こと.なる け|11|
干|quritish|カン|ほ.す ほ.し- -ぼ.し ひ.る|3|p
罵|so'kish|バ|ののし.る|15|f罒馬ば
唱|kuylash, aytish|ショウ|とな.える|11|f口昌しょう
慮|mulohaza|リョ|おもんぱく.る おもんぱか.る|15|
音|tovush|オン イン -ノン|おと ね|9|i立日
急|shoshilish|キュウ|いそ.ぐ いそ.ぎ せ.く|9|
評|baholash|ヒョウ||12|f言平ひょう
譲|yon berish|ジョウ|ゆず.る|20|
呼|chaqirish|コ|よ.ぶ|8|f口乎こ
際|chegara, payt|サイ|きわ -ぎわ|14|
存|mavjudlik|ソン ゾン|ながら.える あ.る たも.つ と.う|6|
身|tana, o'zi|シン|み|7|p
内|ichki|ナイ ダイ|うち|4|
緒|ip uchi; birga|ショ チョ|お いとぐち|14|
痴|nodon|チ|し.れる おろか|13|f疒知ち
再|qayta|サイ サ|ふたた.び|6|p
祈|duo|キ|いの.る|8|
園|bog'|エン|その|13|f囗袁えん
児|chaqaloq, bola|ジ ニ ゲイ|こ -こ -っこ|7|
既|allaqachon|キ|すで.に|10|
婚|nikoh|コン||11|f女昏こん
形|shakl|ケイ ギョウ|かた -がた かたち なり|7|
豪|ulug'vor|ゴウ|えら.い|14|
華|gul, hasham|カ ケ|はな|10|
年|yil|ネン|とし|6|
盛|avj, to'ldirish|セイ ジョウ|も.る さか.る さか.ん|11|f皿成せい
託|topshirish|タク|かこつ.ける かこ.つ かこ.つける|10|
国|mamlakat|コク|くに|8|i囗玉
統|birlashtirib boshqarish|トウ|す.べる|12|
眠|uxlash|ミン|ねむ.る ねむ.い|10|f目民みん
墓|qabr|ボ|はか|13|f土莫ぼ
花|gul|カ ケ|はな|7|i艹化
婿|kuyov|セイ|むこ|12|
嫁|kelin|カ|よめ とつ.ぐ い.く ゆ.く|13|f女家か
闘|kurash|トウ|たたか.う あらそ.う|18|
仏|Budda|ブツ フツ|ほとけ|4|
未|hali emas|ミ ビ|いま.だ ま.だ ひつじ|5|i一木
幼|yosh bola|ヨウ|おさな.い|5|i幺力
稚|go'dak|チ ジ|いとけない おさない おくて おでる|13|
獄|qamoq|ゴク||14|i犭言犬
舞|raqs|ブ|ま.う -ま.う まい|15|
挨|yaqinlashish|アイ|ひら.く|10|
拶|siqib borish|サツ|せま.る|9|
葉|barg|ヨウ|は|12|
祭|bayram|サイ|まつ.る まつ.り まつり|11|i⺼寸示
魔|iblis, sehr|マ||21|f鬼麻ま
丁|mahalla bo'lagi|チョウ テイ チン|ひのと|2|p
寧|osoyishta|ネイ|むし.ろ|14|
召|chaqirish (hurmat)|ショウ|め.す|5|
頂|cho'qqi|チョウ|いただ.く いただき|11|f頁丁ちょう
差|farq|サ|さ.す さ.し|10|i羊工
致|qilmoq (kamtarona)|チ|いた.す|10|
伺|so'rash (kamtarona)|シ|うかが.う|7|f亻司し
褒|maqtash|ホウ|ほ.める|15|f衣保ほう
叱|koyish|シツ シチ カ|しか.る|5|
尋|surishtirish|ジン|たず.ねる ひろ|12|
訪|tashrif|ホウ|おとず.れる たず.ねる と.う|11|f言方ほう
覧|ko'rib chiqish|ラン|み.る|17|
症|kasallik belgisi|ショウ||10|f疒正しょう
状|holat; xat|ジョウ||7|
診|ko'rikdan o'tkazish|シン|み.る|12|
察|payqash|サツ||14|
治|davolash; boshqarish|ジ チ|おさ.める おさ.まる なお.る なお.す|8|i氵台
療|davolash|リョウ||17|f疒尞りょう
健|sog'lom|ケン|すこ.やか|11|i亻建
康|osoyishta|コウ||11|
疲|charchoq|ヒ|つか.れる -づか.れ つか.らす|10|f疒皮ひ
睡|uyqu|スイ|ねむ.る ねむ.い|13|f目垂すい
養|boqish|ヨウ リョウ|やしな.う|15|f食羊よう
防|himoya qilish|ボウ|ふせ.ぐ|7|
薬|dori|ヤク|くすり|16|
局|idora|キョク|つぼね|7|i尺口
怪|shubhali, g'alati|カイ ケ|あや.しい あや.しむ|8|
院|muassasa|イン||10|
吐|tupurish, chiqarish|ト|は.く つ.く|6|f口土と
復|qaytish, tiklanish|フク|また|12|
査|tekshirish|サ||9|
患|kasal bo'lish|カン|わずら.う|11|f心串かん
胸|ko'krak|キョウ|むね むな-|10|
痛|og'riq|ツウ|いた.い いた.む いた.ましい いた.める|12|
癌|saraton|ガン||17|f疒嵒がん
肩|yelka|ケン|かた|8|i户⺼
体|tana|タイ テイ|からだ かたち|7|
頭|bosh|トウ ズ ト|あたま かしら -がしら かぶり|16|f頁豆とう
憶|xotira|オク||16|
医|shifokorlik|イ|い.やす い.する くすし|7|
傷|yara|ショウ|きず いた.む いた.める|13|
頬|yuz (lunj)|キョウ|ほお ほほ|15|
骨|suyak|コツ|ほね|10|
震|titrash|シン|ふる.う ふる.える ふる.わせる ふる.わす|15|f雨辰しん
臓|ichki a'zo|ゾウ|はらわた|19|
胃|oshqozon|イ||9|i田⺼
肌|teri|キ|はだ|6|f⺼几き
汗|ter|カン|あせ|6|f氵干かん
食|yeyish|ショク ジキ|く.う く.らう た.べる は.む|9|p
覚|eslab qolish; sezish|カク|おぼ.える さ.ます さ.める さと.る|12|
舌|til (a'zo)|ゼツ|した|6|p
咳|yo'tal|カイ ガイ|せ.く しわぶ.く せき しわぶき|9|f口亥かい
虫|hasharot|チュウ キ|むし|6|
歯|tish|シ|よわい は よわ.い よわい.する|12|
神|xudo, ruh|シン ジン|かみ かん- こう-|9|f礻申しん
裸|yalang'och|ラ|はだか|13|
吸|so'rish|キュウ|す.う|6|f口及きゅう
折|sinish, buklash|セツ シャク|お.る おり お.り -お.り|7|i扌斤
渇|chanqash|カツ|かわ.く|11|
元|asl, ilgarigi|ゲン ガン|もと|4|
唇|lab|シン|くちびる|10|f口辰しん
膚|teri|フ|はだ|15|
血|qon|ケツ|ち|6|
循|aylanib yurish|ジュン||12|f彳盾じゅん
環|halqa, atrof|カン|わ|17|
美|go'zal|ビ ミ|うつく.しい|9|i羊大
容|sig'dirish; ko'rinish|ヨウ|い.れる|10|
空|osmon; bo'sh|クウ|そら あ.く あ.き あ.ける|8|
腹|qorin|フク|はら|13|
敏|chaqqon, sezgir|ビン|さとい|10|
妊|homila ko'tarish|ニン ジン|はら.む みごも.る|7|f女壬にん
娠|homila|シン||10|f女辰しん
常|doimiy, odatiy|ジョウ|つね とこ-|11|
尿|siydik|ニョウ|ゆばり いばり しと|7|i尸水
乳|sut|ニュウ|ちち ち|8|
老|keksa|ロウ|お.いる ふ.ける|6|p
護|qo'riqlash|ゴ|まも.る|20|
増|ko'payish|ゾウ|ま.す ま.し ふ.える ふ.やす|14|
唾|so'lak|ダ タ|つば つばき|11|
左|chap|サ シャ|ひだり|5|
聴|tinglash|チョウ テイ|き.く ゆる.す|17|
罹|chalinish|リ ラ|かか.る|16|
膝|tizza|シツ|ひざ|15|f⺼桼しつ
髪|soch|ハツ|かみ|14|
毛|jun, tuk|モウ|け|4|
脇|yon, qo'ltiq|キョウ|わき わけ|10|
腰|bel|ヨウ|こし|13|f⺼要よう
激|shiddat|ゲキ|はげ.しい|16|
亡|o'lish, yo'qolish|ボウ モウ|な.い な.き- ほろ.びる ほろ.ぶ|3|
飢|ochlik|キ|う.える|10|f飠几き
筋|mushak, pay|キン|すじ|12|
火|olov|カ|ひ -び ほ-|4|p
肘|tirsak|チュウ|ひじ|7|
青|ko'k; yosh|セイ ショウ|あお あお- あお.い|8|
衛|qo'riqlash|エイ エ||16|
寝|yotish|シン|ね.る ね.かす い.ぬ みたまや|13|
均|teng|キン|なら.す|7|
寿|uzoq umr|ジュ ス シュウ|ことぶき ことぶ.く ことほ.ぐ|7|
包|o'rash|ホウ|つつ.む くる.む|5|
耳|quloq|ジ|みみ|6|p
鼻|burun|ビ|はな|14|
背|orqa, bo'y|ハイ|せ せい そむ.く そむ.ける|9|
首|bo'yin, bosh|シュ|くび|9|
喉|tomoq|コウ|のど|12|f口侯こう
腕|qo'l, mahorat|ワン|うで|12|
射|otish, nur sochish|シャ|い.る さ.す う.つ|10|p
婦|xotin, ayol|フ|よめ|11|i女帚
具|asbob|グ|そな.える つぶさ.に|8|i目一八
痩|ozish|ソウ チュウ シュウ|や.せる|12|
太|yo'g'on|タイ タ|ふと.い ふと.る|4|
究|oxirigacha o'rganish|キュウ ク|きわ.める|7|f穴九きゅう
講|ma'ruza|コウ||17|f言冓こう
義|burch, ma'no|ギ||13|
奨|rag'batlantirish|ショウ ソウ|すす.める|13|
習|o'rganish|シュウ ジュ|なら.う なら.い|11|i羽白
暗|qorong'i|アン|くら.い くら.む くれ.る|13|
卒|bitirish|ソツ シュツ|そっ.する お.える お.わる ついに|8|
翻|ag'darish|ホン ハン|ひるがえ.る ひるがえ.す|18|
証|dalil|ショウ|あかし|12|
違|farq qilish|イ|ちが.う ちが.い ちが.える -ちが.える|13|f辶韋い
遅|kech, sekin|チ|おく.れる おく.らす おそ.い|12|
刻|o'yish; lahza|コク|きざ.む きざ.み|8|
単|yakka, oddiy|タン|ひとえ|9|
席|o'rindiq|セキ|むしろ|10|
教|o'rgatish|キョウ|おし.える おそ.わる|11|
授|berish, dars berish|ジュ|さず.ける さず.かる|11|f扌受じゅ
歩|yurish|ホ ブ フ|ある.く あゆ.む|8|
留|qolish|リュウ ル|と.める と.まる とど.める とど.まる|10|
専|faqat bir ishga berilish|セン|もっぱ.ら|9|
攻|hujum|コウ|せ.める|7|f攵工こう
博|keng bilim|ハク バク||12|
観|kuzatish, qarash|カン|み.る しめ.す|18|
例|misol|レイ|たと.える|8|
詳|batafsil|ショウ|くわ.しい つまび.らか|13|
演|ijro|エン||14|
酸|nordon; kislota|サン|す.い|14|
問|savol|モン|と.う と.い とん|11|f口門もん
哲|donishmandlik|テツ|さとい あきらか|10|
級|daraja, sinf|キュウ||9|f糹及きゅう
寮|yotoqxona|リョウ||15|f宀尞りょう
育|o'stirish|イク|そだ.つ そだ.ち そだ.てる はぐく.む|8|
校|maktab|コウ キョウ||10|f木交こう
液|suyuqlik|エキ||11|
史|tarix|シ||5|
磁|magnit; chinni|ジ||14|
顕|yaqqol|ケン|あきらか あらわ.れる|18|
鏡|ko'zgu|キョウ ケイ|かがみ|19|f釒竟きょう
落|tushish|ラク|お.ちる お.ち お.とす|12|f艹洛らく
第|-inchi|ダイ テイ||11|i⺮弟
混|aralashish|コン|ま.じる -ま.じり ま.ざる ま.ぜる|11|f氵昆こん
蒸|bug'lash|ジョウ セイ|む.す む.れる む.らす|13|
号|raqam, belgi|ゴウ|さけ.ぶ よびな|5|
数|son|スウ ス サク|かず かぞ.える しばしば せ.める|13|
脈|tomir|ミャク|すじ|10|i⺼永
読|o'qish (kitob)|ドク トク トウ|よ.む -よ.み|14|
割|bo'lish|カツ|わ.る わり わ.り わ.れる|12|
登|ko'tarilish (tog')|トウ ト ドウ|のぼ.る あ.がる|12|
践|qadam bosish, amal|セン|ふ.む|13|
原|asl; dala|ゲン|はら|10|
和|uyg'unlik; yaponcha|ワ オ カ|やわ.らぐ やわ.らげる なご.む なご.やか|8|f口禾か
釈|izohlash|シャク セキ|とく す.てる ゆる.す|11|
諺|maqol|ゲン|ことわざ|16|
析|bo'laklab tahlil qilish|セキ||8|i木斤
末|oxir|マツ バツ|すえ うら うれ|5|i木一
試|sinab ko'rish|シ|こころ.みる ため.す|13|
考|o'ylab ko'rish|コウ|かんが.える かんが.え|6|
私|men, shaxsiy|シ|わたくし わたし|7|
徒|shogird; piyoda|ト|いたずら あだ|10|
筆|mo'yqalam|ヒツ|ふで|12|
宿|tunash joyi|シュク|やど やど.る やど.す|11|
英|a'lo; Angliya|エイ|はなぶさ|8|
漢|xitoy|カン||13|
仮|vaqtincha, yolg'on|カ ケ|かり かり-|6|
片|bir tomon; parcha|ヘン|かた- かた|4|
章|bob, belgi|ショウ||11|i音十
万|o'n ming|マン バン|よろず|3|
歴|o'tmish|レキ レッキ||14|
典|asosiy kitob, qoida|テン デン|ふみ のり|8|
堂|katta zal|ドウ||11|
忘|unutish|ボウ|わす.れる|7|f心亡ぼう
律|qonun, me'yor|リツ リチ レツ||9|
府|hukumat; viloyat|フ||8|
選|tanlash|セン|えら.ぶ え.る よ.る|15|
挙|ko'tarish|キョ|あ.げる あ.がる こぞ.る|10|
犯|jinoyat qilish|ハン ボン|おか.す|5|
権|huquq, hokimiyat|ケン ゴン|おもり かり はか.る|15|
影|soya|エイ|かげ|15|
響|aks sado|キョウ|ひび.く|20|
因|sabab|イン|よ.る ちな.む|6|
等|teng, va boshqalar|トウ|ひと.しい など -ら|12|i⺮寺
慣|ko'nikish|カン|な.れる な.らす|14|f忄貫かん
禁|taqiq|キン||13|
敵|dushman|テキ|かたき あだ かな.う|15|f攵啇てき
民|xalq|ミン|たみ|5|
戦|jang|セン|いくさ たたか.う おのの.く そよ.ぐ|13|
奪|tortib olish|ダツ|うば.う|14|i大隹寸
殺|o'ldirish|サツ サイ セツ|ころ.す -ごろ.し そ.ぐ あや.める|10|
罪|gunoh, jinoyat|ザイ|つみ|13|i罒非
王|shoh|オウ -ノウ||4|
逮|quvib ushlash|タイ||11|f辶隶たい
捕|tutish|ホ|と.らえる と.らわれる と.る とら.える|10|f扌甫ほ
州|shtat, viloyat|シュウ ス|す|6|
銃|miltiq|ジュウ|つつ|14|f釒充じゅう
盗|o'g'irlash|トウ|ぬす.む ぬす.み|11|
訴|shikoyat qilish|ソ|うった.える|12|
宗|diniy oqim|シュウ ソウ|むね|8|i宀示
殴|musht urish|オウ|なぐ.る|8|f殳区おう
票|ovoz varaqasi|ヒョウ||11|
軍|qo'shin|グン|いくさ|9|
隊|otryad|タイ||12|
撃|zarba|ゲキ|う.つ|15|
女|ayol|ジョ ニョ ニョウ|おんな め|3|p
制|tizim, cheklash|セイ||8|
限|chegara|ゲン|かぎ.る かぎ.り -かぎ.り|9|
抵|qarshi turish|テイ||8|f扌氐てい
仰|yuqoriga qarash|ギョウ コウ|あお.ぐ おお.せ お.っしゃる おっしゃ.る|6|
災|ofat|サイ|わざわ.い|7|
救|qutqarish|キュウ|すく.う|11|f攵求きゅう
刑|jazo|ケイ||6|
降|tushish, yog'ish|コウ ゴ|お.りる お.ろす ふ.る ふ.り|10|
伏|egilib yotish|フク|ふ.せる ふ.す|6|i亻犬
候|ob-havo, payt|コウ|そうろう|10|f亻矦こう
補|to'ldirish|ホ|おぎな.う|12|f衤甫ほ
刀|qilich, pichoq|トウ|かたな そり|2|
党|partiya|トウ|なかま むら|10|
総|umumiy|ソウ|す.べて すべ.て ふさ|14|
臣|amaldor|シン ジン||7|
衆|olomon|シュウ シュ|おお.い|12|
欧|Yevropa|オウ|うた.う は.く|8|
米|guruch; Amerika|ベイ マイ メエトル|こめ よね|6|p
兵|askar|ヘイ ヒョウ|つわもの|7|i丘八
拠|tayanch|キョ コ|よ.る|8|
廃|bekor qilish|ハイ|すた.れる すた.る|12|
襲|bosqin|シュウ|おそ.う かさ.ね|22|
策|chora|サク||12|
雄|erkak (hayvon); mard|ユウ|お- おす おん|12|
誉|shon-sharaf|ヨ|ほま.れ ほ.める|13|
牧|chorva boqish|ボク|まき|8|i牛攵
偏|bir tomonga og'ish|ヘン|かたよ.る|11|f亻扁へん
革|charm; islohot|カク|かわ|9|p
階|qavat, zina|カイ|きざはし|12|
移|ko'chish|イ|うつ.る うつ.す|11|
矢|o'q (kamon)|シ|や|5|p
族|urug', oila|ゾク||11|
植|ekish|ショク|う.える う.わる|12|
閣|qasr; vazirlar|カク||14|f門各かく
戒|ogohlik|カイ|いまし.める|7|
征|zabt etish|セイ||8|f彳正せい
服|kiyim; bo'ysunish|フク||8|
追|quvish|ツイ|お.う|9|
跡|iz|セキ|あと|13|
武|harbiy|ブ ム|たけ たけ.し|8|
逃|qochish|トウ|に.げる に.がす のが.す のが.れる|9|
宣|e'lon|セン|のたま.う|9|
捜|qidirish|ソウ シュ シュウ|さが.す|10|
索|axtarish; arqon|サク||10|
訟|da'vo|ショウ||11|
秩|tartib|チツ||10|
序|tartib, boshlanish|ジョ|つい.で ついで|7|
走|yugurish|ソウ|はし.る|7|
侵|bostirib kirish|シン|おか.す|9|
略|qisqartirish|リャク|ほぼ はぶ.く おか.す おさ.める|11|
樹|daraxt|ジュ|き|16|
滅|yo'q bo'lish|メツ|ほろ.びる ほろ.ぶ ほろ.ぼす|13|
奉|xizmat, bag'ishlash|ホウ ブ|たてまつ.る まつ.る ほう.ずる|8|
虜|asir|リョ ロ|とりこ とりく|13|
弓|kamon|キュウ|ゆみ|3|p
詐|firib|サ|いつわ.る|12|f言乍さ
欺|aldash|ギ|あざむ.く|12|f欠其ぎ
皇|imperator|コウ オウ||9|i白王
侍|samuray|ジ シ|さむらい はべ.る|8|f亻寺じ
棄|tashlab yuborish|キ|す.てる|13|
脚|oyoq|キャク キャ カク|あし|11|f⺼却きゃく
潜|sho'ng'ish, yashirinish|セン|ひそ.む もぐ.る かく.れる くぐ.る|15|
団|guruh, to'da|ダン トン|かたまり まる.い|6|
放|qo'yib yuborish|ホウ|はな.す -っぱな.し はな.つ はな.れる|8|f攵方ほう
境|chegara|キョウ ケイ|さかい|14|f土竟きょう
弾|o'q; sakrash|ダン タン|ひ.く -ひ.き はず.む たま|12|
旗|bayroq|キ|はた|14|f方其き
紛|chalkashish|フン|まぎ.れる -まぎ.れ まぎ.らす まぎ.らわす|10|f糹分ふん
祉|farovonlik|シ||8|f礻止し
廷|saroy, sud|テイ||7|
遭|uchrab qolish|ソウ|あ.う あ.わせる|14|f辶曹そう
省|vazirlik; tejash|セイ ショウ|かえり.みる はぶ.く|9|f目少しょう
河|daryo|カ|かわ|8|f氵可か
川|daryo|セン|かわ|3|
貴|qimmatli|キ|たっと.い とうと.い たっと.ぶ とうと.ぶ|12|
憲|asosiy qonun|ケン||16|
裁|bichish, hukm|サイ|た.つ さば.く|12|i十戈衣
押|bosish, itarish|オウ|お.す お.し- お.っ- お.さえる|8|
次|keyingi|ジ シ|つ.ぐ つぎ|6|i冫欠
脳|miya|ノウ ドウ|のうずる|11|
庶|oddiy xalq|ショ||11|
共|birga|キョウ|とも とも.に -ども|6|
駐|turib qolish (transport)|チュウ||15|
砂|qum|サ シャ|すな|9|i石少
被|ustiga olish, ko'rish|ヒ|こうむ.る おお.う かぶ.る かぶ.せる|10|f衤皮ひ
暮|kun botishi; turmush|ボ|く.れる く.らす|14|f日莫ぼ
避|chetlab o'tish|ヒ|さ.ける よ.ける|16|f辶辟ひ
旧|eski|キュウ|ふる.い もと|5|
与|berish|ヨ|あた.える あずか.る くみ.する ともに|3|
西|g'arb|セイ サイ ス|にし|6|p
洋|okean|ヨウ||9|f氵羊よう
洪|toshqin|コウ||9|i氵共
湿|nam|シツ シュウ|しめ.る しめ.す うるお.う うるお.す|12|
汚|iflos|オ|けが.す けが.れる けが.らわしい よご.す|6|
漠|cho'l; noaniq|バク||13|f氵莫ばく
枯|qurib qolish|コ|か.れる か.らす|9|i木古
色|rang|ショク シキ|いろ|6|
津|bandargoh|シン|つ|9|
波|to'lqin|ハ|なみ|8|
球|shar, to'p|キュウ|たま|11|f王求きゅう
丘|tepalik|キュウ|おか|5|p
嵐|bo'ron|ラン|あらし|12|i山風
飼|hayvon boqish|シ|か.う|13|f飠司し
光|nur|コウ|ひか.る ひかり|6|
氷|muz|ヒョウ|こおり ひ こお.る|5|
桜|olcha guli (sakura)|オウ ヨウ|さくら|10|
牛|sigir|ギュウ|うし|4|p
宇|olam; tom|ウ||6|f宀于う
宙|fazo|チュウ||8|
霧|tuman|ム ボウ ブ|きり|19|f雨務む
岩|qoya|ガン|いわ|8|i山石
吠|hurish|ハイ ベイ|ほえ.る ほ.える|7|i口犬
餌|yem|ジ ニ|え えば えさ もち|14|f飠耳じ
芝|maysa|シ|しば|6|f艹之し
凍|muzlash|トウ|こお.る こご.える こご.る い.てる|10|f冫東とう
刈|o'rish|ガイ カイ|か.る|4|f刂乂がい
猿|maymun|エン|さる|13|f犭袁えん
畑|ekin dalasi||はた はたけ -ばたけ|9|i火田
陰|soya tomon|イン|かげ かげ.る|11|
雷|momaqaldiroq|ライ|かみなり いかずち いかづち|13|i雨田
虎|yo'lbars|コ|とら|8|
穫|hosil yig'ish|カク||18|f禾蒦かく
眺|uzoqqa tikilish|チョウ|なが.める|11|f目兆ちょう
香|xushbo'y|コウ キョウ|か かお.り かお.る|9|i禾日
巣|in, uya|ソウ|す す.くう|11|
谷|vodiy|コク|たに きわ.まる|7|
線|chiziq|セン|すじ|15|f糹泉せん
尾|dum|ビ|お|7|i尸毛
翼|qanot|ヨク|つばさ|17|
陸|quruqlik|リク ロク|おか|11|
蚊|chivin|ブン|か|10|f虫文ぶん
霜|qirov|ソウ|しも|17|f雨相そう
梅|olxo'ri|バイ|うめ|10|f木每ばい
雨|yomg'ir|ウ|あめ あま- -さめ|8|p
炎|alanga; yallig'lanish|エン|ほのお|8|i火火
星|yulduz|セイ ショウ|ほし -ぼし|9|f日生せい
灰|kul|カイ|はい|6|
暑|issiq (havo)|ショ|あつ.い|12|
澄|tiniq|チョウ|す.む す.ます -す.ます|15|f氵登ちょう
湾|ko'rfaz|ワン|いりえ|12|f氵弯わん
露|shudring; oshkor|ロ ロウ|つゆ|21|f雨路ろ
貝|chig'anoq|バイ|かい|7|
蒔|urug' sepish|シ ジ|う.える ま.く|13|f艹時じ
殻|po'choq|カク コク バイ|から がら|11|
麓|tog' etagi|ロク|ふもと|19|f林鹿ろく
泉|buloq|セン|いずみ|9|i白水
群|to'da|グン|む.れる む.れ むら むら.がる|13|
照|yoritish|ショウ|て.る て.らす て.れる|13|f灬昭しょう
山|tog'|サン セン|やま|3|p
虹|kamalak|コウ|にじ|9|f虫工こう
吹|puflash|スイ|ふ.く|7|
雪|qor|セツ|ゆき|11|
夕|oqshom|セキ|ゆう|3|p
紅|qirmizi|コウ ク|べに くれない あか.い|9|f糹工こう
噴|otilib chiqish|フン|ふ.く|15|f口賁ふん
竹|bambuk|チク|たけ|6|p
茂|qalin o'sish|モ|しげ.る|8|
淡|och, xira|タン|あわ.い|11|
晴|ochiq havo|セイ|は.れる は.れ は.れ- -ば.れ|12|f日青せい
漁|baliq ovi|ギョ リョウ|あさ.る|14|i氵魚
域|hudud|イキ||11|f土或いき
栽|o'tqazish|サイ||10|
培|o'stirish|バイ|つちか.う|11|
昆|hasharot (昆虫)|コン||8|i日比
崖|jar|ガイ ゲ ギ|がけ きし はて|11|
浜|dengiz bo'yi|ヒン|はま|10|
辺|atrof|ヘン|あた.り ほと.り -べ|5|
蝶|kapalak|チョウ||15|
檻|qafas|カン|おり おばしま てすり|19|f木監かん
潮|dengiz ko'tarilishi|チョウ|しお うしお|15|f氵朝ちょう
氾|toshib yoyilish|ハン|ひろ.がる|5|
濫|haddan oshish|ラン|みだ.りに みだ.りがましい|18|
腐|chirish|フ|くさ.る -くさ.る くさ.れる くさ.れ|14|f肉付ふ
敗|yengilish|ハイ|やぶ.れる|11|
畜|chorva|チク||10|
斜|qiya|シャ|なな.め はす|11|
沼|botqoq|ショウ|ぬま|8|f氵召しょう
凶|yomonlik|キョウ||4|
村|qishloq|ソン|むら|7|
兎|quyon|ト ツ|うさぎ|8|
鼠|sichqon|ソ ショ|ねずみ ねず|13|p
羽|pat, qanot|ウ|は わ はね|6|p
穀|don|コク||14|
泥|loy|デイ ナイ デ|どろ なず.む|8|f氵尼に
暖|iliq (havo)|ダン ノン|あたた.か あたた.かい あたた.まる あたた.める|13|
岸|qirg'oq|ガン|きし|8|i山厂干
稲|sholi|トウ テ|いね いな-|14|
薄|yupqa|ハク|うす.い うす- -うす うす.める|16|f艹溥はく
沖|ochiq dengiz|チュウ|おき おきつ ちゅう.する わく|7|f氵中ちゅう
及|yetish|キュウ|およ.ぶ およ.び および およ.ぼす|3|
粉|un, kukun|フン|デシメートル こ こな|10|f米分ふん
茎|poya|ケイ キョウ|くき|8|
盤|taxta, asos|バン||15|
深|chuqur|シン|ふか.い -ぶか.い ふか.まる ふか.める|11|
森|qalin o'rmon|シン|もり|12|i木木木
林|o'rmon|リン|はやし|8|i木木
滝|sharshara|ロウ ソウ|たき|13|
二|ikki|ニ ジ|ふた ふた.つ ふたたび|2|i一一
列|qator|レツ レ||6|
島|orol|トウ|しま|10|
鶏|tovuq|ケイ|にわとり とり|19|
量|miqdor|リョウ|はか.る|12|
芽|kurtak|ガ|め|8|f艹牙が
初|ilk|ショ|はじ.め はじ.めて はつ はつ-|7|i衤刀
繁|qalin, ko'paygan|ハン|しげ.る しげ.く|16|
殖|ko'payish|ショク|ふ.える ふ.やす|12|
半|yarim|ハン|なか.ば|5|
聞|eshitish|ブン モン|き.く き.こえる|14|f耳門もん
盆|patnis|ボン||9|
岬|burun (dengizda)|コウ|みさき|8|f山甲こう
湖|ko'l|コ|みずうみ|12|f氵胡こ
雌|urg'ochi|シ|め- めす めん|14|f隹此し
杉|kriptomeriya|サン|すぎ|7|f木彡さん
海|dengiz|カイ|うみ|9|
木|daraxt|ボク モク|き こ-|4|p
曇|bulutli|ドン|くも.る|16|i日雲
犬|it|ケン|いぬ いぬ-|4|p
猫|mushuk|ビョウ|ねこ|11|f犭苗びょう
鳥|qush|チョウ|とり|11|p
咲|gullash|ショウ|さ.く -ざき|9|
飛|uchish|ヒ|と.ぶ と.ばす -と.ばす|9|
雲|bulut|ウン|くも -ぐも|12|i雨云
枝|shox|シ|えだ|8|f木支し
草|o't|ソウ|くさ くさ- -ぐさ|9|f艹早そう
台|taglik, supa|ダイ タイ|うてな われ つかさ|5|
沸|qaynash|フツ|わ.く わ.かす|8|f氵弗ふつ
揺|tebranish|ヨウ|ゆ.れる ゆ.る ゆ.らぐ ゆ.るぐ|12|
渋|taxir; istamay|ジュウ シュウ|しぶ しぶ.い しぶ.る|11|
往|borish|オウ|い.く いにしえ さき.に ゆ.く|8|f彳王おう
乗|minish|ジョウ ショウ|の.る -の.り の.せる|9|
到|yetib kelish|トウ|いた.る|8|f至刂とう
着|kiyish; yetib kelish|チャク ジャク|き.る き.せる つ.く つ.ける|12|
雑|aralash, turli|ザツ ゾウ|まじ.える まじ.る|14|
両|ikkala|リョウ|てる ふたつ|6|
路|yo'l|ロ ル|-じ みち|13|
旅|sayohat|リョ|たび|10|
客|mehmon, mijoz|キャク カク||9|i宀各
便|qulay; xabar|ベン ビン|たよ.り|9|
横|yon|オウ|よこ|15|f木黄おう
送|jo'natish|ソウ|おく.る|9|
航|suzish, uchish|コウ||10|f舟亢こう
衝|to'qnashish|ショウ|つ.く|15|
座|o'tirish|ザ|すわ.る|10|
京|poytaxt|キョウ ケイ キン|みやこ|8|p
速|tez|ソク|はや.い はや- はや.める すみ.やか|10|f辶束そく
脱|yechish, chiqish|ダツ|ぬ.ぐ ぬ.げる|11|
来|kelish|ライ タイ|く.る きた.る きた.す き.たす|7|
帰|uyga qaytish|キ|かえ.る かえ.す おく.る とつ.ぐ|10|
始|boshlash|シ|はじ.める -はじ.める はじ.まる|8|
探|qidirish|タン|さぐ.る さが.す|11|
没|cho'kish|ボツ モツ|おぼ.れる しず.む ない|7|
赴|yo'l olish|フ|おもむ.く|9|
券|chipta|ケン||8|
程|daraja, chama|テイ|ほど -ほど|12|f禾呈てい
広|keng|コウ|ひろ.い ひろ.まる ひろ.める ひろ.がる|5|
踏|bosish|トウ|ふ.む ふ.まえる|15|f足沓とう
荘|hovli, dala uyi|ソウ ショウ チャン|ほうき おごそ.か|9|
巡|aylanib chiqish|ジュン|めぐ.る めぐ.り|6|
駅|bekat|エキ||14|
汽|bug'|キ||7|
舟|qayiq|シュウ|ふね ふな- -ぶね|6|p
橋|ko'prik|キョウ|はし|16|f木喬きょう
角|burchak; shox|カク|かど つの|7|p
坂|qiyalik|ハン|さか|7|f土反はん
符|belgi, chipta|フ||11|f⺮付ふ
港|port|コウ|みなと|12|f氵巷こう
曲|egri; kuy|キョク|ま.がる ま.げる くま|6|p
渡|kechib o'tish|ト|わた.る -わた.る わた.す|12|f氵度と
戻|orqaga qaytish|レイ|もど.す もど.る|7|
越|oshib o'tish|エツ オツ|こ.す -こ.す -ご.し こ.える|12|f走戉えつ
近|yaqin|キン コン|ちか.い|7|f辶斤きん
守|qo'riqlash, rioya|シュ ス|まも.る まも.り もり -もり|6|i宀寸
掃|supurish|ソウ シュ|は.く|11|i扌帚
騒|shovqin|ソウ|さわ.ぐ うれい さわ.がしい|18|
適|mos|テキ|かな.う|14|f辶啇てき
埃|chang|アイ|ほこり ちり|10|
布|mato|フ ホ|ぬの し.く きれ|5|
斎|poklanish; xona|サイ|とき つつし.む ものいみ い.む|11|
清|toza|セイ ショウ シン|きよ.い きよ.まる きよ.める|11|f氵青せい
畳|tatami; taxlash|ジョウ チョウ|たた.む たたみ かさ.なる|12|
乾|qurish|カン ケン|かわ.く かわ.かす ほ.す ひ.る|11|
洗|yuvish|セン|あら.う|9|f氵先せん
剤|dori vositasi|ザイ スイ セイ|かる けず.る|10|
剃|qirish (soqol)|テイ|まい そ.る す.る|9|f刂弟てい
枕|yostiq|チン シン|まくら|8|
散|sochilish|サン|ち.る ち.らす -ち.らす ち.らかす|12|
昼|kunduz|チュウ|ひる|9|i尺旦
朝|ertalab|チョウ|あさ|12|
坊|bola; rohib|ボウ ボッ||7|
櫛|taroq|シツ|くし くしけず.る|17|i木節
起|turish, uyg'onish|キ|お.きる お.こる お.こす おこ.す|10|f走己き
蛇|ilon|ジャ ダ イ|へび|11|
磨|silliqlash|マ|みが.く す.る|16|f石麻ま
衣|kiyim|イ エ|ころも きぬ -ぎ|6|p
番|navbat|バン|つが.い|12|
拭|artish|ショク シキ|ぬぐ.う ふ.く|9|f扌式しき
暇|bo'sh vaqt|カ|ひま いとま|13|f日叚か
編|tahrir; to'qish|ヘン|あ.む -あ.み|15|f糹扁へん
糸|ip|シ|いと|6|p
焦|kuyish, shoshilish|ショウ|こ.げる こ.がす こ.がれる あせ.る|12|i隹灬
様|janob; ko'rinish|ヨウ ショウ|さま さん|14|
炊|pishirish|スイ|た.く -だ.き|8|
栓|tiqin|セン||10|
倉|ombor|ソウ|くら|10|i人户口
縮|qisqarish|シュク|ちぢ.む ちぢ.まる ちぢ.める ちぢ.れる|17|f糹宿しゅく
溶|erish|ヨウ|と.ける と.かす と.く|13|f氵容よう
玉|shar, qimmatbaho tosh|ギョク|たま たま- -だま|5|
濯|kir yuvish|タク|すす.ぐ ゆす.ぐ|17|
房|xona, shingil|ボウ|ふさ|8|
飲|ichish|イン オン|の.む -の.み|12|
準|tayyorgarlik, me'yor|ジュン|じゅん.じる じゅん.ずる なぞら.える のり|13|
庭|hovli|テイ|にわ|10|
比|taqqoslash|ヒ|くら.べる|4|i匕匕
含|o'z ichiga olish|ガン|ふく.む ふく.める|7|
諦|voz kechish|テイ タイ|あきら.める つまびらか まこと|16|f言帝てい
離|uzoqlashish|リ|はな.れる はな.す|19|f隹离り
掴|changallash|カク|つか.む つか.まえる つか.まる|11|
隠|yashirish|イン オン|かく.す かく.し かく.れる よ.る|14|
去|ketish, o'tgan|キョ コ|さ.る -さ.る|5|
覆|qoplash|フク|おお.う くつがえ.す くつがえ.る|18|
叩|qoqish, urish|コウ|たた.く はた.く すぎ|5|
伸|cho'zilish|シン|の.びる の.ばす の.べる の.す|7|i亻申
輝|porlash|キ|かがや.く|15|
溺|cho'kish (suvda)|デキ ジョウ ニョウ|いばり おぼ.れる|13|
繰|takrorlash, o'rash|ソウ|く.る|19|f糹喿そう
抜|sug'urish|バツ ハツ ハイ|ぬ.く -ぬ.く ぬ.き ぬ.ける|7|
詰|tiqish|キツ キチ|つ.める つ.め -づ.め つ.まる|13|f言吉きつ
沿|bo'ylab|エン|そ.う -ぞ.い|8|
狂|aqldan ozish|キョウ|くる.う くる.おしい くるお.しい|7|
蹴|tepish|シュク シュウ|け.る|19|i足就
至|yetib borish|シ|いた.る|6|
覗|mo'ralash|シ|のぞ.く うかが.う|12|
掻|qashish|ソウ|か.く|11|
巻|o'rash|カン ケン|ま.く まき ま.き|9|
揚|ko'tarish|ヨウ|あ.げる -あ.げ あ.がる|12|f扌昜よう
溜|yig'ilib qolish|リュウ|た.まる たま.る た.める したた.る|13|f氵留りゅう
埋|ko'mish|マイ|う.める う.まる う.もれる うず.める|10|
掘|qazish|クツ|ほ.る|11|f扌屈くつ
妨|xalaqit|ボウ|さまた.げる|7|
絞|siqish|コウ|しぼ.る し.める し.まる|12|f糹交こう
荒|qo'pol, vayron|コウ|あ.らす あ.れる あら.い すさ.ぶ|9|
挟|orasiga qisish|キョウ ショウ|はさ.む はさ.まる わきばさ.む さしはさ.む|9|
砕|maydalash|サイ|くだ.く くだ.ける|9|
這|emaklash|シャ ゲン|は.う は.い むか.える この|10|
尽|tugatib sarflash|ジン サン|つ.きる つ.くす つ.かす -づ.く|6|
捧|ikki qo'llab tutish|ホウ|ささ.げる|11|i扌奉
控|tiyilish|コウ|ひか.える ひか.え|11|
衰|so'nish|スイ|おとろ.える|10|
遂|oxiriga yetkazish|スイ|と.げる つい.に|12|
漂|suvda qalqish|ヒョウ|ただよ.う|14|f氵票ひょう
貫|teshib o'tish|カン|つらぬ.く ぬ.く ぬき|11|f貝毌かん
鍛|toblash, chiniqtirish|タン|きた.える|17|f釒段たん
掲|ilib qo'yish|ケイ|かか.げる|11|
傾|og'ish|ケイ|かたむ.く かたむ.ける かたぶ.く かた.げる|13|f亻頃けい
垂|osilib turish|スイ|た.れる た.らす た.れ -た.れ|8|p
繕|yamash|ゼン|つくろ.う|18|f糹善ぜん
剥|archish|ハク ホク|へ.ぐ へず.る む.く む.ける|10|
噛|chaynash, tishlash|コウ ゴウ|か.む か.じる|15|
繋|bog'lash, ulash|ケイ|つな.ぐ かか.る か.ける|17|
狙|nishonga olish|ソ ショ|ねら.う ねら.い|8|f犭且そ
塞|to'sib qo'yish|ソク サイ|ふさ.ぐ とりで み.ちる|13|
揃|to'liq bo'lish|セン|そろ.える そろ.う そろ.い き.る|12|
遊|o'ynash|ユウ ユ|あそ.ぶ あそ.ばす|12|f辶斿ゆう
歌|qo'shiq|カ|うた うた.う|14|f欠哥か
抑|bosib turish|ヨク|おさ.える|7|
駆|chopish|ク|か.ける か.る|14|
縛|bog'lash|バク|しば.る|16|
録|yozib olish|ロク|しる.す と.る|16|
跳|sakrash|チョウ|は.ねる と.ぶ -と.び|13|f足兆ちょう
膨|shishish|ボウ|ふく.らむ ふく.れる|16|
焼|kuydirish, qovurish|ショウ|や.く や.き や.き- -や.き|12|
貼|yopishtirish|テン チョウ|は.る つ.く|12|
並|qator turish|ヘイ ホウ|な.み なみ なら.べる なら.ぶ|8|
濡|ho'l bo'lish|ジュ ニュ|ぬれ.る ぬら.す ぬ.れる ぬ.らす|17|f氵需じゅ
塗|surtish, bo'yash|ト|ぬ.る ぬ.り まみ.れる|13|
飾|bezash|ショク|かざ.る かざ.り|13|
捨|tashlash|シャ|す.てる|11|
拾|terib olish|シュウ ジュウ|ひろ.う|9|i扌合
滑|sirpanish|カツ コツ|すべ.る なめ.らか|13|f氵骨こつ
漬|botirib qo'yish|シ|つ.ける つ.かる -づ.け -づけ|14|
徐|asta|ジョ|おもむ.ろに|10|
偶|tasodif; juft|グウ|たま|11|f亻禺ぐう
少|oz|ショウ|すく.ない すこ.し|4|
多|ko'p|タ|おお.い まさ.に まさ.る|6|i夕夕
何|nima|カ|なに なん なに- なん-|7|
今|hozir|コン キン|いま|4|
層|qatlam|ソウ||14|f尸曾そう
斉|barobar|セイ サイ|そろ.う ひと.しい ひと.しく あたる|8|
即|darhol|ソク|つ.く つ.ける すなわ.ち|7|
如|kabi|ジョ ニョ|ごと.し|6|i女口
厚|qalin|コウ|あつ.い あか|9|i厂日子
三|uch|サン ゾウ|み み.つ みっ.つ|3|i一二
早|erta|ソウ サッ|はや.い はや はや- はや.まる|6|i日十
若|yosh|ジャク ニャク ニャ|わか.い わか- も.しくわ も.し|8|
厄|balo|ヤク||4|
随|ergashish|ズイ|まにま.に したが.う|12|
最|eng|サイ シュ|もっと.も つま|12|i日取
久|uzoq vaqt|キュウ ク|ひさ.しい|3|
杯|qadah|ハイ|さかずき|8|
充|to'ldirish|ジュウ|あ.てる み.たす|6|
版|bosma nashr|ハン||8|f片反はん
郵|pochta|ユウ||11|
著|asar yozish; mashhur|チョ チャク|あらわ.す いちじる.しい|11|
稿|qo'lyozma|コウ|わら したがき|15|f禾高こう
普|keng tarqalgan|フ|あまね.く あまねし|12|i並日
百|yuz (son)|ヒャク ビャク|もも|6|f一白びゃく
籍|ro'yxat|セキ||20|f⺮耤せき
船|kema|セン|ふね ふな-|11|
複|ikki qavat, murakkab|フク||14|
宛|manzilga atalgan|エン|あ.てる -あて -づつ あたか.も|8|
載|ortish; chop etish|サイ|の.せる の.る|13|f車哉さい
聖|muqaddas|セイ ショウ|ひじり|13|i耳口王
刷|bosish (nashr)|サツ|す.る -ず.り -ずり は.く|8|i尸巾刂
映|aks etish|エイ|うつ.る うつ.す は.える -ば.え|9|
像|tasvir, haykal|ゾウ||14|f亻象ぞう
撮|suratga olish|サツ|と.る つま.む -ど.り|15|
挿|suqib qo'yish|ソウ|さ.す はさ.む|10|
刊|nashr|カン||5|f刂干かん
添|qo'shib berish|テン|そ.える そ.う|11|f氵忝てん
魅|maftun qilish|ミ||15|i鬼未
誌|jurnal|シ||14|f言志し
以|-dan boshlab|イ|もっ.て|5|
齢|yosh|レイ|よわい とし|17|
午|tush payti|ゴ|うま|4|
頃|chamasi|ケイ キョウ|ころ ごろ しばら.く|11|
紀|asr, yozuv|キ||9|f糹己き
涯|chek, qirg'oq|ガイ|はて|11|f氵厓がい
永|abadiy|エイ|なが.い|5|
途|yo'l, yo'l yarmi|ト|みち|10|
端|chet, uch|タン|はし は はた -ばた|14|f立耑たん
徹|oxirigacha|テツ||15|
夜|tun|ヤ|よ よる|8|
秒|soniya|ビョウ||9|
他|boshqa|タ|ほか|5|
幾|nechta|キ|いく- いく.つ いく.ら|12|
遡|oqimga qarshi borish|ソ サク|さかのぼ.る|13|
較|solishtirish|カク コウ|くら.べる|13|f車交こう
低|past|テイ|ひく.い ひく.める ひく.まる|7|
桁|xona (son); to'sin|コウ|けた|10|f木行こう
頻|tez-tez|ヒン|しき.りに|17|
僅|arang, ozgina|キン ゴン|わず.か|12|
旦|tong|タン ダン|あき.らか あきら ただし あさ|5|i日一
迫|siqib kelish|ハク|せま.る|8|f辶白はく
莫|ulkan; qilma|バク ボ マク|くれ なか.れ なし|10|
瞬|ko'z ochib yumguncha|シュン|またた.く まじろ.ぐ|18|f目舜しゅん
各|har bir|カク|おのおの|6|
円|doira; iyena|エン|まる.い まる まど まど.か|4|
幅|en|フク|はば|12|
隔|oradagi masofa|カク|へだ.てる へだ.たる|13|
距|oraliq|キョ|へだ.たる けづめ|12|f足巨きょ
旬|o'n kun|ジュン シュン||6|
周|aylana, atrof|シュウ|まわ.り|8|
昨|o'tgan|サク||9|f日乍さく
毎|har|マイ|ごと -ごと.に|6|
晩|kechqurun|バン||12|
週|hafta|シュウ||11|i辶周
春|bahor|シュン|はる|9|
夏|yoz|カ ガ ゲ|なつ|10|
秋|kuz|シュウ|あき とき|9|i禾火
冬|qish|トウ|ふゆ|5|
季|fasl|キ||8|i禾子
曜|hafta kuni|ヨウ||18|
四|to'rt|シ|よ よ.つ よっ.つ よん|5|
五|besh|ゴ|いつ いつ.つ|4|
六|olti|ロク リク|む む.つ むっ.つ むい|4|
七|yetti|シチ|なな なな.つ なの|2|
八|sakkiz|ハチ ハツ|や や.つ やっ.つ よう|2|
九|to'qqiz|キュウ ク|ここの ここの.つ|2|p
十|o'n|ジュウ ジッ ジュッ|とお と そ|2|
歳|yosh, yil|サイ セイ|とし とせ よわい|13|
誕|tug'ilish|タン||15|
昔|qadim|セキ シャク|むかし|8|
将|sarkarda|ショウ ソウ|まさ.に はた まさ ひきい.る|10|
千|ming|セン|ち|3|
億|yuz million|オク||15|
零|nol|レイ|ぜろ こぼ.す こぼ.れる|13|f雨令れい
倍|baravar|バイ||10|
枚|varaq (sanoq)|マイ バイ||8|
冊|kitob (sanoq)|サツ サク|ふみ|5|
匹|hayvon (sanoq)|ヒツ|ひき|4|p
個|alohida; dona|コ カ||10|f亻固こ
母|ona|ボ|はは も|5|
父|ota|フ|ちち|4|
双|juft|ソウ|ふた たぐい ならぶ ふたつ|4|i又又
姉|opa|シ|あね はは|8|
妹|singil|マイ|いもうと|8|
戚|qarindosh|ソク セキ|いた.む うれ.える みうち|11|
孫|nabira|ソン|まご|10|i子系
姓|familiya|セイ ショウ||8|f女生せい
童|bola|ドウ|わらべ|12|i立里
叔|amaki, tog'a|シュク||8|i上小又
妻|xotin|サイ|つま|8|
甘|shirin|カン|あま.い あま.える あま.やかす うま.い|5|
祖|ajdod|ソ||9|f礻且そ
葬|dafn|ソウ|ほうむ.る|12|
孝|ota-onaga hurmat|コウ キョウ||7|
紳|olijanob erkak|シン||11|f糹申しん
袋|qop|タイ ダイ|ふくろ|11|f衣代たい
郷|yurt, qishloq|キョウ ゴウ|さと|11|
己|o'zi|コ キ|おのれ つちのと な|3|p
奥|ichkari|オウ|おく おく.まる くま|12|i宀米大
輩|toifa odamlar|ハイ|-ばら やから やかい ともがら|15|
兄|aka|ケイ キョウ|あに|5|
弟|uka|テイ ダイ デ|おとうと|7|
男|erkak|ダン ナン|おとこ お|7|i田力
官|amaldor|カン||8|
娘|qiz|ジョウ|むすめ こ|10|
嬢|qiz (hurmat bilan)|ジョウ|むすめ|16|
棒|tayoq|ボウ||12|
区|tuman, bo'lak|ク オウ コウ||4|
謎|jumboq|メイ ベイ|なぞ|16|i言迷
悟|anglab yetish|ゴ|さと.る|10|f忄吾ご
維|ushlab turish|イ||14|
克|yengish|コク|か.つ|7|i十兄
般|tur, umum|ハン||10|i舟殳
矛|nayza|ム ボウ|ほこ|5|p
盾|qalqon|ジュン|たて|9|i厂十目
為|qilish; uchun|イ|ため な.る な.す す.る|9|
犠|qurbonlik|ギ キ|いけにえ|17|
牲|qurbonlik hayvoni|セイ||9|f牛生せい
幽|sirli, xira|ユウ|ふか.い かす.か くら.い しろ.い|9|i山幺幺
霊|ruh|レイ リョウ|たま|15|
伴|hamroh|ハン バン|ともな.う|7|f亻半はん
魂|jon|コン|たましい たま|14|
遇|duch kelish|グウ|あ.う|12|f辶禺ぐう
吉|yaxshilik, omad|キチ キツ|よし|6|i士口
展|yoyish, ko'rgazma|テン||10|
択|saralash|タク|えら.ぶ|7|
順|tartib, bo'ysunish|ジュン||12|
挑|da'vat|チョウ|いど.む|9|f扌兆ちょう
惜|achinish|セキ|お.しい お.しむ|11|i忄昔
詫|uzr so'rash|タ|わび わび.しい かこつ わ.びる|13|
丸|dumaloq|ガン|まる まる.める まる.い|3|p
涼|salqin|リョウ|すず.しい すず.む すず.やか うす.い|11|
係|aloqador|ケイ|かか.る かかり -がかり かか.わる|9|i亻系
匂|hid||にお.う にお.い にお.わせる|4|
縦|bo'y, tik|ジュウ|たて|16|
奇|ajoyib, g'alati|キ|く.しき あや.しい くし めずら.しい|8|i大可
妙|nozik, g'alati|ミョウ ビョウ|たえ|7|
唯|yagona|ユイ イ|ただ|11|
濃|quyuq|ノウ|こ.い|16|f氵農のう
鋭|o'tkir|エイ|するど.い|15|
穏|osuda|オン|おだ.やか|16|
巨|ulkan|キョ||5|
透|shaffof|トウ|す.く す.かす す.ける とう.る|10|
茶|choy|チャ サ||9|
鮮|yangi, yorqin|セン|あざ.やか|17|
緩|bo'sh, sekin|カン|ゆる.い ゆる.やか ゆる.む ゆる.める|15|
壮|bahaybat|ソウ|さかん|6|
稀|nodir|キ ケ|まれ まばら|12|f禾希き
純|sof|ジュン||10|
粗|dag'al|ソ|あら.い あら-|11|f米且そ
簡|sodda|カン ケン|えら.ぶ ふだ|18|f⺮間かん
醜|xunuk|シュウ|みにく.い しこ|17|
粋|sof|スイ|いき|10|
鈍|o'tmas|ドン|にぶ.い にぶ.る にぶ- なま.る|12|
狭|tor|キョウ コウ|せま.い せば.める せば.まる さ|9|
寒|sovuq|カン|さむ.い|12|
黄|sariq|コウ オウ|き こ-|11|p
緑|yashil|リョク ロク|みどり|14|
忙|band|ボウ モウ|いそが.しい せわ.しい おそ.れる うれえるさま|6|i忄亡
派|oqim, guruh|ハ||9|
柔|yumshoq|ジュウ ニュウ|やわ.らか やわ.らかい やわ やわ.ら|9|i矛木
浅|sayoz|セン|あさ.い|9|
珍|noyob|チン|めずら.しい たから|9|
詩|she'r|シ|うた|13|
描|chizish|ビョウ|えが.く か.く|11|f扌苗びょう
館|bino|カン|やかた たて|16|i飠官
劇|drama|ゲキ||15|
俳|hayku; aktyor|ハイ||10|
奏|chalish|ソウ|かな.でる|9|
冒|tavakkal; boshi|ボウ|おか.す|9|f目冃ぼう
監|nazorat|カン||15|
督|rahbarlik|トク||13|
拍|chapak, zarb|ハク ヒョウ||8|f扌白はく
絵|rasm|カイ エ||12|
審|sinchiklab ko'rish|シン|つまび.らか つぶさ.に|15|
幕|parda|マク バク|とばり|13|f巾莫まく
笛|nay|テキ|ふえ|11|i⺮由
謡|xalq qo'shig'i|ヨウ|うた.い うた.う|16|
傑|ajoyib, a'lo|ケツ|すぐ.れる|13|f亻桀けつ
娯|ko'ngilxushlik|ゴ||10|
鑑|namuna, baholash|カン|かんが.みる かがみ|23|f釒監かん
稽|mashq, mulohaza|ケイ|かんが.える とど.める|15|
詞|so'z|シ|ことば|12|f言司し
躍|sakrash|ヤク|おど.る|21|
縫|tikish|ホウ|ぬ.う|16|f糹逢ほう
彫|o'yish|チョウ|ほ.る -ぼ.り|11|
綿|paxta|メン|わた|14|
泳|suzish|エイ|およ.ぐ|8|f氵永えい
漫|beg'am, tarqoq|マン|みだり.に そぞ.ろ|14|f氵曼まん
趣|did, maza|シュ|おもむき おもむ.く|15|f走取しゅ
踊|raqs|ヨウ|おど.る|14|f足甬よう
酒|ichimlik (spirtli)|シュ|さけ さか-|10|i氵酉
皿|likop|ベイ|さら|5|
瓶|shisha idish|ビン ヘイ|かめ|11|f瓦并へい
酔|mast bo'lish|スイ|よ.う よ.い よ|11|
卓|stol|タク||8|
麦|bug'doy, arpa|バク|むぎ|7|
粧|pardoz|ショウ||12|
茹|suvda qaynatish|ジョ ニョ|ゆ.でる う.でる|9|f艹如じょ
缶|temir banka|カン|かま|6|p
煮|pishirish|シャ|に.る -に に.える に.やす|12|f灬者しゃ
瀬|sayoz oqim|ライ|せ|19|
騰|ko'tarilib ketish|トウ|あが.る のぼ.る|20|
珠|marvarid|シュ|たま|10|f王朱しゅ
刃|tig'|ジン ニン|は やいば き.る|3|
飯|ovqat, guruch|ハン|めし|12|f飠反はん
糧|oziq|リョウ ロウ|かて|18|f米量りょう
鍋|qozon|カ|なべ|17|f釒咼か
宴|ziyofat|エン|うたげ|10|
塩|tuz|エン|しお|13|
酢|sirka|サク|す|12|f酉乍さく
湯|issiq suv|トウ|ゆ|12|
卵|tuxum|ラン|たまご|7|p
豚|cho'chqa|トン|ぶた|11|p
魚|baliq|ギョ|うお さかな -ざかな|11|p
菜|sabzavot|サイ|な|11|f艹采さい
糖|shakar|トウ||16|f米唐とう
醤|sousli achitma|ショウ|ひしお|17|
菓|shirinlik|カ||11|
飴|konfet|イ シ|あめ やしな.う|13|
靴|poyabzal|カ|くつ|13|f革化か
帽|bosh kiyim|ボウ モウ|ずきん おお.う|12|f巾冒ぼう
眼|ko'z|ガン ゲン|まなこ め|11|
噌|miso (味噌 so'zida)|ソウ ショウ ソ|かまびす.しい|14|f口曾そう
絹|ipak|ケン|きぬ|13|
街|ko'cha, shahar|ガイ カイ|まち|12|
穴|teshik|ケツ|あな|5|p
籠|savat; qamalish|ロウ ル|かご こ.める こも.る こ.む|22|f⺮龍ろう
範|namuna, doira|ハン||15|
右|o'ng|ウ ユウ|みぎ|5|
底|tub|テイ|そこ|8|
央|markaz|オウ||5|
縁|rishta; chet|エン -ネン|ふち ふち.どる ゆかり よすが|15|
鐘|qo'ng'iroq|ショウ|かね|20|
蓋|qopqoq|ガイ カイ コウ|ふた けだ.し おお.う かさ|13|f艹盍こう
東|sharq|トウ|ひがし|8|
紐|ip, bog'ich|チュウ ジュウ|ひも|10|f糹丑ちゅう
玄|qorong'i, teran|ゲン|くろ くろ.い|5|
廊|yo'lak|ロウ||12|
窓|deraza|ソウ ス|まど てんまど けむだし|11|
呂|umurtqa (風呂 so'zida tovushi uchun)|ロ リョ|せぼね|7|
喫|iste'mol qilish|キツ|の.む|12|
町|shaharcha|チョウ|まち|7|f田丁ちょう
隣|qo'shni|リン|とな.る となり|16|
南|janub|ナン ナ|みなみ|9|p
北|shimol|ホク|きた|5|p
机|stol|キ|つくえ|6|
椅|stul|イ||12|
棚|tokcha|ホウ|たな -だな|12|f木朋ほう
蔵|omborxona|ゾウ ソウ|くら おさ.める かく.れる|15|
箱|quti|ソウ|はこ|15|f⺮相そう
鍵|kalit|ケン|かぎ|17|f釒建けん
傘|soyabon|サン|かさ|12|
碗|kosa|ワン|こばち|13|
箸|tayoqcha (ovqat uchun)|チョ チャク|はし|15|
鹸|ishqor|ケン カン セン|あ.く|19|
封|muhrlash|フウ ホウ||9|
筒|naycha|トウ|つつ|12|
壁|devor|ヘキ|かべ|16|f土辟へき
灯|chiroq|トウ|ひ ほ- ともしび とも.す|6|f火丁とう
寺|ibodatxona|ジ|てら|6|i土寸
隅|burchak|グウ|すみ|12|
郊|shahar cheti|コウ||9|
舎|bino, uy|シャ セキ|やど.る|8|
側|yon tomon|ソク|かわ がわ そば|11|f亻則そく
堅|qattiq, mustahkam|ケン|かた.い -がた.い|12|
帳|daftar|チョウ|とばり|11|f巾長ちょう
諸|turli|ショ|もろ|15|
超|oshib o'tish|チョウ|こ.える こ.す|12|
賀|tabrik|ガ||12|i加貝
副|yordamchi|フク||11|f刂畐ふく
誰|kim|スイ|だれ たれ た|15|f言隹すい
僕|men (erkaklar)|ボク|しもべ|14|
君|sen|クン|きみ -ぎみ|7|
彼|u (erkak)|ヒ|かれ かの か.の|8|f彳皮ひ
皆|hamma|カイ|みな みんな|9|
県|prefektura|ケン|か.ける|9|
氏|urug', janob|シ|うじ -うじ|4|
御|hurmat belgisi|ギョ ゴ|おん- お- み-|12|
系|tizim|ケイ||7|
軒|uy (sanoq), bostirma|ケン|のき|10|
精|ruh, sinchkov|セイ ショウ|しら.げる くわ.しい|14|f米青せい
燥|quruq|ソウ|はしゃ.ぐ|17|f火喿そう
庁|idora|チョウ テイ|やくしょ|5|
兆|trillion; belgi|チョウ|きざ.す きざ.し|6|p
滴|tomchi|テキ|しずく したた.る|14|f氵啇てき
銅|mis|ドウ|あかがね|14|f釒同どう
軟|yumshoq, egiluvchan|ナン|やわ.らか やわ.らかい|11|
羊|qo'y|ヨウ|ひつじ|6|p
翌|keyingi|ヨク||11|
粒|dona|リュウ|つぶ|11|f米立りゅう
`;
// so'z|turkum|uslub|soha|bo'laklar (bo'lak:o'qilishi:o on, k kun, r jaranglashgan, p, s っ)|zid ma'no|manba til
const TAHLIL_RAW = `
締め切り|n|||締:し:k/め/切:き:k/り||
担当|n vs vt|||担:たん:o/当:とう:o||
残業|n vs vi|||残:ざん:o/業:ぎょう:o||
出張|n vs vi|||出:しゅっ:os/張:ちょう:o||
会議|n vs vi vt|||会:かい:o/議:ぎ:o||
報告|n vs vt|||報:ほう:o/告:こく:o||
募集|n vs vt|||募:ぼ:o/集:しゅう:o||
面接|n vs vi|||面:めん:o/接:せつ:o||
給料|n|||給:きゅう:o/料:りょう:o||
転職|n vs vi|||転:てん:o/職:しょく:o||
経験|n vs vt|||経:けい:o/験:けん:o||
責任|n|||責:せき:o/任:にん:o||
協力|n vs vi|||協:きょう:o/力:りょく:o||
書類|n|||書:しょ:o/類:るい:o||
提出|n vs vt|||提:てい:o/出:しゅつ:o||
成功|n vs vi|||成:せい:o/功:こう:o||
提案|n vs vt|||提:てい:o/案:あん:o||
会合|n vs vi|||会:かい:o/合:ごう:o||
扱う|v5u vt|||扱:あつか:k/う||
参加|n vs vi|||参:さん:o/加:か:o||
実行|n vs vt|||実:じっ:os/行:こう:o||
延期|n vs vt|||延:えん:o/期:き:o||
上司|n|||上:じょう:o/司:し:o||
中止|n vs vt|||中:ちゅう:o/止:し:o||
地位|n|||地:ち:o/位:い:o||
立場|n|||立:たち:k/場:ば:k||
職|n n-suf|||職:しょく:o||
発表|n vs vt|||発:はっ:os/表:ぴょう:op||
変更|n vs vt|||変:へん:o/更:こう:o||
雇う|v5u vt|||雇:やと:k/う||
任せる|v1 vt|||任:まか:k/せ/る||
許可|n vs vt|||許:きょ:o/可:か:o||
経営|n vs vt|||経:けい:o/営:えい:o||
辞める|v1 vt|||辞:や:k/め/る||
完成|n vs vt vi|||完:かん:o/成:せい:o||
職業|n|||職:しょく:o/業:ぎょう:o||
命じる|v1 vt|||命:めい:o/じ/る||
確認|n vs vt|||確:かく:o/認:にん:o||
使用|n vs vt|||使:し:o/用:よう:o||
案|n n-suf|||案:あん:o||
就く|v5k vi|||就:つ:k/く||
処理|n vs vt|||処:しょ:o/理:り:o||
命令|n vs vt|||命:めい:o/令:れい:o||
負う|v5u vt|||負:お:k/う||
訓練|n vs vt|||訓:くん:o/練:れん:o||
組織|n vs vt vi|||組:そ:o/織:しき:o||
署名|n vs vi|||署:しょ:o/名:めい:o||
有効|adj-na n|||有:ゆう:o/効:こう:o|無効|
ミス|n vs vi vt|||||eng:miss
検討|n vs vt|||検:けん:o/討:とう:o||
改善|n vs vt vi|||改:かい:o/善:ぜん:o||
休憩|n vs vi|||休:きゅう:o/憩:けい:o||
就職|n vs vi|||就:しゅう:o/職:しょく:o||
記入|n vs vt|||記:き:o/入:にゅう:o||
申し込む|v5m vt|||申:もう:k/し/込:こ:k/む||
働き|n|||働:はたら:k/き||
承認|n vs vt|||承:しょう:o/認:にん:o||
失業|n vs vi|||失:しつ:o/業:ぎょう:o||
貢献|n vs vi|||貢:こう:o/献:けん:o||
継ぐ|v5g vt|||継:つ:k/ぐ||
同僚|n|||同:どう:o/僚:りょう:o||
引退|n vs vi|||引:いん:o/退:たい:o||
完了|n vs vt vi|||完:かん:o/了:りょう:o||
実施|n vs vt|||実:じっ:os/施:し:o||
拡大|n vs vt vi|||拡:かく:o/大:だい:o||
支店|n|||支:し:o/店:てん:o||
推薦|n vs vt adj-no|||推:すい:o/薦:せん:o||
通勤|n vs vi|||通:つう:o/勤:きん:o||
代理|n vs vt adj-no|||代:だい:o/理:り:o||
協議|n vs vt|||協:きょう:o/議:ぎ:o||
目上|n|||目:め:k/上:うえ:k||
名刺|n|||名:めい:o/刺:し:o||
決行|n vs vt|||決:けっ:os/行:こう:o||
取り消す|v5s vt|||取:と:k/り/消:け:k/す||
怠る|v5r vt vi|||怠:おこた:k/る||
作成|n vs vt|||作:さく:o/成:せい:o||
務める|v1 vt|||務:つと:k/め/る||
資料|n|||資:し:o/料:りょう:o||
交代|n vs vt vi|||交:こう:o/代:たい:o||
終了|n vs vt vi|||終:しゅう:o/了:りょう:o|開始|
申請|n vs vt|||申:しん:o/請:せい:o||
サラリーマン|n|||||eng:salaryman
臨時|adj-no n|||臨:りん:o/時:じ:o||
素人|n|||?|玄人|
事業|n|||事:じ:o/業:ぎょう:o||
受け入れる|v1 vt|||受:う:k/け/入:い:k/れ/る||
秘書|n adj-no|||秘:ひ:o/書:しょ:o||
仕上げる|v1 vt|||仕:し:o/上:あ:k/げ/る||
従業員|n|||従:じゅう:o/業:ぎょう:o/員:いん:o||
交渉|n vs vt vi|||交:こう:o/渉:しょう:o||
達成|n vs vt|||達:たっ:os/成:せい:o||
対処|n vs vi|||対:たい:o/処:しょ:o||
従事|n vs vi|||従:じゅう:o/事:じ:o||
昇進|n vs vi|||昇:しょう:o/進:しん:o||
退職|n vs vi|||退:たい:o/職:しょく:o||
採用|n vs vt|||採:さい:o/用:よう:o||
設立|n vs vt|||設:せつ:o/立:りつ:o||
部下|n|||部:ぶ:o/下:か:o||
辞職|n vs vi|||辞:じ:o/職:しょく:o||
用紙|n|||用:よう:o/紙:し:o||
開催|n vs vt|||開:かい:o/催:さい:o||
催す|v5s vt|||催:もよお:k/す||
過労|n adj-no|||過:か:o/労:ろう:o||
所属|n vs vi adj-no|||所:しょ:o/属:ぞく:o||
職務|n|||職:しょく:o/務:む:o||
取り扱う|v5u vt|||取:と:k/り/扱:あつか:k/う||
手配|n vs vt|||手:て:k/配:はい:o||
実業家|n|||実:じつ:o/業:ぎょう:o/家:か:o||
成果|n|||成:せい:o/果:か:o||
中断|n vs vt vi|||中:ちゅう:o/断:だん:o||
文書|n|||文:ぶん:o/書:しょ:o||
創立|n vs vt|||創:そう:o/立:りつ:o||
任務|n|||任:にん:o/務:む:o||
応募|n vs vt vi|||応:おう:o/募:ぼ:o||
閉鎖|n vs vt|||閉:へい:o/鎖:さ:o||
職員|n|||職:しょく:o/員:いん:o||
処置|n vs vt|||処:しょ:o/置:ち:o||
訂正|n vs vt adj-no|||訂:てい:o/正:せい:o||
部門|n adj-no|||部:ぶ:o/門:もん:o||
名簿|n|||名:めい:o/簿:ぼ:o||
確立|n vs vt vi|||確:かく:o/立:りつ:o||
保管|n vs vt|||保:ほ:o/管:かん:o||
転勤|n vs vi|||転:てん:o/勤:きん:o||
導入|n vs vt|||導:どう:o/入:にゅう:o||
写し|n|||写:うつ:k/し||
営む|v5m vt|||営:いとな:k/む||
人材|n|||人:じん:o/材:ざい:o||
任す|v5s vt|||任:まか:k/す||
労力|n|||労:ろう:o/力:りょく:o||
届|n n-suf|||届:とどけ:k||
進出|n vs vi|||進:しん:o/出:しゅつ:o||
名札|n|||名:な:k/札:ふだ:k||
責務|n|||責:せき:o/務:む:o||
主催|n vs vt|||主:しゅ:o/催:さい:o||
社宅|n|||社:しゃ:o/宅:たく:o||
活動|n vs vi|||活:かつ:o/動:どう:o||
努める|v1 vi|||努:つと:k/め/る||
企業|n|||企:き:o/業:ぎょう:o||
条件|n|||条:じょう:o/件:けん:o||
代表|n vs vt|||代:だい:o/表:ひょう:o||
企画|n vs vt|||企:き:o/画:かく:o||
出世|n vs vi|||出:しゅっ:os/世:せ:o||
取り組む|v5m vi|||取:と:k/り/組:く:k/む||
勤務|n vs vi|||勤:きん:o/務:む:o||
任命|n vs vt|||任:にん:o/命:めい:o||
労働|n vs vi|||労:ろう:o/働:どう:o||
管理|n vs vt|||管:かん:o/理:り:o||
職場|n|||職:しょく:o/場:ば:k||
勤め|n|||勤:つと:k/め||
作業|n vs vi|||作:さ:o/業:ぎょう:o||
兼ねる|suf v1 vt|uk||兼:か:k/ね/る||
ストライキ|n vs vi|||||
修正|n vs vt|||修:しゅう:o/正:せい:o||
委員|n|||委:い:o/員:いん:o||
依頼|n vs vt vi|||依:い:o/頼:らい:o||
助手|n|||助:じょ:o/手:しゅ:o||
合併|n vs vt vi|||合:がっ:o/併:ぺい:op||
職人|n|||職:しょく:o/人:にん:o||
方針|n|||方:ほう:o/針:しん:o||
組合|n|||組:くみ:k/合:あい:k||
手続き|n|||手:て:k/続:つづ:k/き||
促進|n vs vt adj-no|||促:そく:o/進:しん:o||
要請|n vs vt vi|||要:よう:o/請:せい:o||
一流企業|n|||一:いち:o/流:りゅう:o/企:き:o/業:ぎょう:o||
思いつく|v5k vt vi|||思:おも:k/い/つ/く||
管理職|n|||管:かん:o/理:り:o/職:しょく:o||
経営方針|n|||経:けい:o/営:えい:o/方:ほう:o/針:しん:o||
芸能界|n|||芸:げい:o/能:のう:o/界:かい:o||
月給|n|||月:げっ:os/給:きゅう:o||
研修|n vs vt|||研:けん:o/修:しゅう:o||
資本金|n|||資:し:o/本:ほん:o/金:きん:o||
就職活動|n|||就:しゅう:o/職:しょく:o/活:かつ:o/動:どう:o||
就任|n vs vi|||就:しゅう:o/任:にん:o||
重役|n|||重:じゅう:o/役:やく:o||
対立|n vs vi adj-no|||対:たい:o/立:りつ:o||
つぶれる|v1 vi|||||
入社|n vs vi|||入:にゅう:o/社:しゃ:o||
張り切る|v5r vi|||張:は:k/り/切:き:k/る||
ボーナス|n|||||
利害|n|||利:り:o/害:がい:o||
労働組合|n|||労:ろう:o/働:どう:o/組:くみ:k/合:あい:k||
労働条件|n|||労:ろう:o/働:どう:o/条:じょう:o/件:けん:o||
指示|n vs vt|||指:し:o/示:じ:o||
能率|n|||能:のう:o/率:りつ:o||
もうかる|v5r vi|||||
もうける|v1 vt|||||
仕事|n vs vi|||仕:し:o/事:ごと:kr||
会社|n|||会:かい:o/社:しゃ:o||
働く|v5k vi vt|||働:はたら:k/く||
勤める|v1 vt vi|||勤:つと:k/め/る||
アルバイト|n vs vi|||||ger:Arbeit
パート|n|||||
社長|n|||社:しゃ:o/長:ちょう:o||
部長|n|||部:ぶ:o/長:ちょう:o||
課長|n|||課:か:o/長:ちょう:o||
店員|n|||店:てん:o/員:いん:o||
公務員|n|||公:こう:o/務:む:o/員:いん:o||
事務所|n|||事:じ:o/務:む:o/所:しょ:o||
会議室|n|||会:かい:o/議:ぎ:o/室:しつ:o||
連絡|n vs vt vi|||連:れん:o/絡:らく:o||
都合|n vt|||都:つ:o/合:ごう:o||
予定|n vs vt|||予:よ:o/定:てい:o||
計画|n vs vt|||計:けい:o/画:かく:o||
契約|n vs vt|||契:けい:o/約:やく:o||
予算|n vs|||予:よ:o/算:さん:o||
費用|n|||費:ひ:o/用:よう:o||
税金|n|||税:ぜい:o/金:きん:o||
景気|n|||景:けい:o/気:き:o||
貯金|n vs vt|||貯:ちょ:o/金:きん:o||
輸出|n vs vt|||輸:ゆ:o/出:しゅつ:o|輸入|
値段|n|||値:ね:k/段:だん:o||
利益|n vt|||利:り:o/益:えき:o||
支払う|v5u vt|ateji||支:し:o/払:はら:k/う||
借金|n vs vt|||借:しゃっ:os/金:きん:o||
請求書|n|||請:せい:o/求:きゅう:o/書:しょ:o||
無駄|n adj-na|ateji||無:む:o/駄:だ:o||
節約|n vs vt|||節:せつ:o/約:やく:o||
商品|n|||商:しょう:o/品:ひん:o||
貧しい|adj-i|||貧:まず:k/し/い||
収入|n|||収:しゅう:o/入:にゅう:o|支出|
財産|n|||財:ざい:o/産:さん:o||
注文|n vs vt|||注:ちゅう:o/文:もん:o||
商売|n vs vi|||商:しょう:o/売:ばい:o||
不足|n vs vi adj-na|||不:ふ:o/足:そく:o||
物価|n|||物:ぶっ:os/価:か:o||
供給|n vs vt|||供:きょう:o/給:きゅう:o||
余裕|n|||余:よ:o/裕:ゆう:o||
価格|n|||価:か:o/格:かく:o||
稼ぐ|v5g vt vi|||稼:かせ:k/ぐ||
高価|adj-na n|||高:こう:o/価:か:o|安価|
交換|n vs vt|||交:こう:o/換:かん:o||
無料|adj-no n|||無:む:o/料:りょう:o|有料|
豊か|adj-na suf|||豊:ゆた:k/か||
豊富|adj-na n|||豊:ほう:o/富:ふ:o||
現金|n|||現:げん:o/金:きん:o||
勘定|n vs vt|||勘:かん:o/定:じょう:o||
寄付|n vs vt|||寄:き:o/付:ふ:o||
株|n ctr||finc|株:かぶ:k||
需要|n|||需:じゅ:o/要:よう:o||
販売|n vs vt|||販:はん:o/売:ばい:o||
替える|v1 vt|||替:か:k/え/る||
損害|n vs vt|||損:そん:o/害:がい:o||
賭ける|v1 vt|||賭:か:k/け/る||
代金|n|||代:だい:o/金:きん:o||
硬貨|n|||硬:こう:o/貨:か:o||
倒産|n vs vi|||倒:とう:o/産:さん:o||
札|n n-suf|||札:さつ:o||
損|n adj-na vs vi|||損:そん:o||
売れる|v1 vi|||売:う:k/れ/る||
請求|n vs vt|||請:せい:o/求:きゅう:o||
破産|n vs vi|||破:は:o/産:さん:o||
借り|n|||借:か:k/り||
会計|n adj-no vs|||会:かい:o/計:けい:o||
中古|adj-no|||中:ちゅう:o/古:こ:o||
儲ける|v1 vt|||儲:もう:k/け/る||
商業|n adj-no|||商:しょう:o/業:ぎょう:o||
手ごろ|adj-na n|||手:て:k/ご/ろ||
小遣い|n|||小:こ:k/遣:づか:k/い||
売れ行き|n|||売:う:k/れ/行:ゆ:k/き||
儲かる|v5r vi|||儲:もう:k/か/る||
看板|n|||看:かん:o/板:ばん:o||
削る|v5r vt|||削:けず:k/る||
有料|adj-no n|||有:ゆう:o/料:りょう:o|無料|
売買|n vs vt|||売:ばい:o/買:ばい:o||
貧乏|adj-na n vs vi|||貧:びん:o/乏:ぼう:o||
富|n|||富:とみ:k||
取引|n vs vt vi|||取:とり:k/引:ひき:k||
提供|n vs vt|||提:てい:o/供:きょう:o||
資金|n|||資:し:o/金:きん:o||
大金|n|||大:たい:o/金:きん:o||
浪費|n vs vt adj-no|||浪:ろう:o/費:ひ:o||
投資|n vs vt vi|||投:とう:o/資:し:o||
費やす|v5s vt|||費:つい:k/や/す||
購入|n vs vt|||購:こう:o/入:にゅう:o||
所有|n vs vt|||所:しょ:o/有:ゆう:o||
損失|n|||損:そん:o/失:しつ:o||
小切手|n|||?||
賃金|n|||賃:ちん:o/金:ぎん:or||
獲得|n vs vt adj-no|||獲:かく:o/得:とく:o||
保険|n|||保:ほ:o/険:けん:o||
不況|n|||不:ふ:o/況:きょう:o||
無駄遣い|n vs vt|||無:む:o/駄:だ:o/遣:づか:k/い||
関税|n|||関:かん:o/税:ぜい:o||
免除|n vs vt|||免:めん:o/除:じょ:o||
独占|n vs vt|||独:どく:o/占:せん:o||
値打ち|n|||値:ね:k/打:う:k/ち||
分配|n vs vt|||分:ぶん:o/配:ぱい:op||
在庫|n vt vi|||在:ざい:o/庫:こ:o||
所得|n|||所:しょ:o/得:とく:o||
収益|n|||収:しゅう:o/益:えき:o||
不振|n adj-no adj-na|||不:ふ:o/振:しん:o||
募金|n vs vi vt|||募:ぼ:o/金:きん:o||
ゆとり|n adj-f|||||
基金|n adj-no|||基:き:o/金:きん:o||
財|n n-suf|||財:ざい:o||
滞納|n vs vt|||滞:たい:o/納:のう:o||
用品|n|||用:よう:o/品:ひん:o||
栄える|v1 vi|||栄:さか:k/え/る|衰える|
残高|n|||残:ざん:o/高:だか:k||
外貨|n|||外:がい:o/貨:か:o||
所持|n vs vt|||所:しょ:o/持:じ:o||
徴収|n vs vt|||徴:ちょう:o/収:しゅう:o||
市場|n|||市:いち:k/場:ば:k||
料金|n|||料:りょう:o/金:きん:o||
赤字|n|||赤:あか:k/字:じ:o|黒字|
貧困|n adj-na adj-no|||貧:ひん:o/困:こん:o||
金銭|n adj-no|||金:きん:o/銭:せん:o||
値引き|n vs vt|||値:ね:k/引:び:kr/き||
税|n suf|||税:ぜい:o||
売り上げ|n|||売:う:k/り/上:あ:k/げ||
財政|n|||財:ざい:o/政:せい:o||
報酬|n|||報:ほう:o/酬:しゅう:o||
インフレ|n|||||
金融|n|||金:きん:o/融:ゆう:o||
商人|n|||商:しょう:o/人:にん:o||
贅沢|n adj-na vs|||贅:ぜい:o/沢:たく:o||
消費|n vs vt|||消:しょう:o/費:ひ:o||
値|n|||値:ね:k||
金額|n|||金:きん:o/額:がく:o||
支出|n vs vt|||支:し:o/出:しゅつ:o|収入|
営業|n vs vt vi|||営:えい:o/業:ぎょう:o||
宝|n|||宝:たから:k||
金庫|n|||金:きん:o/庫:こ:o||
エネルギー資源|n|||エ/ネ/ル/ギ/ー/資:し:o/源:げん:o||
納める|v1 vt|||納:おさ:k/め/る||
株式|n|||株:かぶ:k/式:しき:o||
黒字|n|||黒:くろ:k/字:じ:o|赤字|
経済危機|n|||経:けい:o/済:ざい:or/危:き:o/機:き:o||
決して|adv|||決:けっ:os/し/て||
削減|n vs vt|||削:さく:o/減:げん:o||
仕事ぶり|n|||仕:し:o/事:ごと:kr/ぶ/り||
支払い|n|||支:し:o/払:はら:k/い||
出荷|n vs vt|||出:しゅっ:os/荷:か:o||
製作|n vs vt|||製:せい:o/作:さく:o||
田|n|||田:た:k||
耕す|v5s vt|||耕:たがや:k/す||
貯蓄|n vs vt vi|||貯:ちょ:o/蓄:ちく:o||
定期預金|n|||定:てい:o/期:き:o/預:よ:o/金:きん:o||
転じる|v1 vt vi|||転:てん:o/じ/る||
天然資源|n|||天:てん:o/然:ねん:o/資:し:o/源:げん:o||
電力|n|||電:でん:o/力:りょく:o||
得意先|n|||得:とく:o/意:い:o/先:さき:k||
取引先|n|||取:とり:k/引:ひき:k/先:さき:k||
なんと|adv|||||
値上がり|n vs vi|||値:ね:k/上:あ:k/が/り|値下がり|
値上げ|n vs vt|||値:ね:k/上:あ:k/げ|値下げ|
値下がり|n vs vi|||値:ね:k/下:さ:k/が/り|値上がり|
農作業|n|||農:のう:o/作:さ:o/業:ぎょう:o||
不景気|n adj-na|||不:ふ:o/景:けい:o/気:き:o||
負担|n vs vt|||負:ふ:o/担:たん:o||
返済|n vs vt|||返:へん:o/済:さい:o||
預金|n vs vt vi|||預:よ:o/金:きん:o||
利子|n|||利:り:o/子:し:o||
利息|n|||利:り:o/息:そく:o||
ローン|n|||||
コスト|n|||||
強いる|v1 vt|||強:し:k/い/る||
資産|n|||資:し:o/産:さん:o||
納税|n vs vt vi|||納:のう:o/税:ぜい:o||
お金|n|pol||お/金:かね:k||
買う|v5u vt|||買:か:k/う||
売る|v5r vt|||売:う:k/る||
貸す|v5s vt|||貸:か:k/す||
借りる|v1 vt|||借:か:k/り/る||
返す|v5s vt|||返:かえ:k/す||
高い|adj-i|||高:たか:k/い|低い|
安い|adj-i|||安:やす:k/い||
お釣り|n|pol||お/釣:つ:k/り||
払う|v5u vt|||払:はら:k/う||
レジ|n|||||
経済|n|||経:けい:o/済:ざい:or||
工業|n|||工:こう:o/業:ぎょう:o||
産業|n|||産:さん:o/業:ぎょう:o||
貿易|n vs vi|||貿:ぼう:o/易:えき:o||
輸入|n vs vt|||輸:ゆ:o/入:にゅう:o|輸出|
競争|n vs vt vi|||競:きょう:o/争:そう:o||
図面|n|||図:ず:o/面:めん:o||
設計|n vs vt|||設:せっ:os/計:けい:o||
建築|n vs vt|||建:けん:o/築:ちく:o||
寸法|n|||寸:すん:o/法:ぽう:op||
現場|n|||現:げん:o/場:ば:k||
柱|n|||柱:はしら:k||
床|n|||床:ゆか:k||
天井|n|||天:てん:o/井:じょう:or||
屋根|n|||屋:や:k/根:ね:k||
基礎|n adj-no|||基:き:o/礎:そ:o||
工事|n vs vt vi|||工:こう:o/事:じ:o||
材料|n|||材:ざい:o/料:りょう:o||
測る|v5r vt|||測:はか:k/る||
面積|n|||面:めん:o/積:せき:o||
建てる|v1 vt|||建:た:k/て/る||
土地|n|||土:と:o/地:ち:o||
城|n|||城:しろ:k||
塀|n|||塀:へい:o||
塔|n n-suf|||塔:とう:o||
小屋|n|||小:こ:k/屋:や:k||
居間|n|||居:い:k/間:ま:k||
住宅|n|||住:じゅう:o/宅:たく:o||
建つ|v5t vi|||建:た:k/つ||
柵|n|||柵:さく:o||
枠|n n-suf|||枠:わく:k||
梯子|n vt vi|uk||?||
煙突|n|||煙:えん:o/突:とつ:o||
垣根|n|||垣:かき:k/根:ね:k||
井戸|n|||井:い:k/戸:ど:kr||
構造|n|||構:こう:o/造:ぞう:o||
マンション|n|||||eng:mansion
煉瓦|n|uk||煉:れん:o/瓦:が:o||
大工|n|||大:だい:o/工:く:o||
裏口|n|||裏:うら:k/口:ぐち:kr||
貸家|n|||貸:かし:k/家:や:k||
日当たり|n|||日:ひ:k/当:あ:k/た/り||
改造|n vs vt|||改:かい:o/造:ぞう:o||
宮殿|n|||宮:きゅう:o/殿:でん:o||
浴室|n|||浴:よく:o/室:しつ:o||
新築|n vs vt adj-no|||新:しん:o/築:ちく:o||
邸宅|n|||邸:てい:o/宅:たく:o||
舗装|n vs vt|||舗:ほ:o/装:そう:o||
排水|n vs vt vi|||排:はい:o/水:すい:o||
建設|n vs vt|||建:けん:o/設:せつ:o||
施設|n vs vt|||施:し:o/設:せつ:o||
板|n|||板:いた:k||
崩壊|n vs vi|||崩:ほう:o/壊:かい:o||
設備|n vs vt|||設:せつ:o/備:び:o||
部品|n|||部:ぶ:o/品:ひん:o||
故障|n vs vi vt|||故:こ:o/障:しょう:o||
修理|n vs vt|||修:しゅう:o/理:り:o||
製品|n|||製:せい:o/品:ひん:o||
組み立てる|v1 vt|||組:く:k/み/立:た:k/て/る||
点検|n vs vt|||点:てん:o/検:けん:o||
操作|n vs vt|||操:そう:o/作:さ:o||
燃料|n|||燃:ねん:o/料:りょう:o||
温度|n|||温:おん:o/度:ど:o||
圧力|n||physics|圧:あつ:o/力:りょく:o||
金属|n|||金:きん:o/属:ぞく:o||
性能|n|||性:せい:o/能:のう:o||
工場|n|||工:こう:o/場:じょう:o||
生産|n vs vt|||生:せい:o/産:さん:o||
品質|n|||品:ひん:o/質:しつ:o||
機械|n|||機:き:o/械:かい:o||
石油|n|||石:せき:o/油:ゆ:o||
爆発|n vs vi|||爆:ばく:o/発:はつ:o||
型|n n-suf|||型:かた:k||
鉄|n|||鉄:てつ:o||
技師|n|||技:ぎ:o/師:し:o||
石炭|n|||石:せき:o/炭:たん:o||
銀|n|||銀:ぎん:o||
電池|n|||電:でん:o/池:ち:o||
調整|n vs vt vi|||調:ちょう:o/整:せい:o||
停止|n vs vt vi|||停:てい:o/止:し:o||
分解|n vs vt vi|||分:ぶん:o/解:かい:o||
車輪|n|||車:しゃ:o/輪:りん:o||
扇風機|n|||扇:せん:o/風:ぷう:op/機:き:o||
測定|n vs vt|||測:そく:o/定:てい:o||
ミシン|n|||||
工員|n|||工:こう:o/員:いん:o||
軌道|n||astron physics|軌:き:o/道:どう:o||
ドライバー|n|||||
模型|n adj-no|||模:も:o/型:けい:o||
鉛|n|||鉛:なまり:k||
鉱業|n|||鉱:こう:o/業:ぎょう:o||
製造|n vs vt|||製:せい:o/造:ぞう:o||
開発|n vs vt|||開:かい:o/発:はつ:o||
機能|n vs vi|||機:き:o/能:のう:o||
欠陥|n|||欠:けっ:os/陥:かん:o||
装置|n vs vt|||装:そう:o/置:ち:o||
遺伝|n vs vi|||遺:い:o/伝:でん:o||
遺伝子|n|||遺:い:o/伝:でん:o/子:し:o||
遺伝子組み換え|n vs|||遺:い:o/伝:でん:o/子:し:o/組:く:k/み/換:か:k/え||
受け継ぐ|v5g vt|||受:う:k/け/継:つ:k/ぐ||
科学|n vt|||科:か:o/学:がく:o||
感染|n vs vi||med|感:かん:o/染:せん:o||
技術的|adj-na|||技:ぎ:o/術:じゅつ:o/的:てき:o||
業績|n|||業:ぎょう:o/績:せき:o||
菌|n|||菌:きん:o||
組み込む|v5m vt|||組:く:k/み/込:こ:k/む||
携帯電話|n|||携:けい:o/帯:たい:o/電:でん:o/話:わ:o||
効率|n|||効:こう:o/率:りつ:o||
受賞|n vs vt vi|||受:じゅ:o/賞:しょう:o||
消費者|n||bus|消:しょう:o/費:ひ:o/者:しゃ:o||
丈夫|adj-na|||丈:じょう:o/夫:ぶ:o||
進化|n vs vi||biol|進:しん:o/化:か:o||
人工的|adj-na|||人:じん:o/工:こう:o/的:てき:o||
退化|n vs vi||biol|退:たい:o/化:か:o||
チェック|n adj-no vs vt vi|||||
通信網|n|||通:つう:o/信:しん:o/網:もう:o||
テクノロジー|n|||||
手間|n|||手:て:k/間:ま:k||
長持ち|n vs vi|||長:なが:k/持:も:k/ち||
ニーズ|n|||||
発想|n vs vt|||発:はっ:os/想:そう:o||
標本|n|||標:ひょう:o/本:ほん:o||
品種改良|n adj-no|||品:ひん:o/種:しゅ:o/改:かい:o/良:りょう:o||
不良品|n|||不:ふ:o/良:りょう:o/品:ひん:o||
返品|n vs vt vi|||返:へん:o/品:ぴん:op||
ますます|adv|uk||||
めざましい|adj-i|||||
生み出す|v5s vt|||生:う:k/み/出:だ:k/す||
システム|n|||||
ノーベル賞|n|||ノ/ー/ベ/ル/賞:しょう:o||
感動|n vs vi|||感:かん:o/動:どう:o||
緊張|n vs vi|||緊:きん:o/張:ちょう:o||
不安|n adj-na|||不:ふ:o/安:あん:o||
満足|n adj-na vs vt vi|||満:まん:o/足:ぞく:or||
後悔|n vs vt vi adj-no|||後:こう:o/悔:かい:o||
悔しい|adj-i|||悔:くや:k/し/い||
懐かしい|adj-i|||懐:なつ:k/か/し/い||
驚く|v5k vi|||驚:おどろ:k/く||
怒り|n|||怒:いか:k/り||
恥ずかしい|adj-i|||恥:は:k/ず/か/し/い||
寂しい|adj-i|||寂:さび:k/し/い||
期待|n vs vt vi|||期:き:o/待:たい:o||
我慢|n vs vt vi|||我:が:o/慢:まん:o||
興味|n|||興:きょう:o/味:み:o||
感謝|n vs vt vi|||感:かん:o/謝:しゃ:o||
感じる|v1 vt vi|||感:かん:o/じ/る||
幸せ|n adj-na|||幸:しあわ:k/せ||
愛する|vs-s vt|||愛:あい:o/す/る||
幸福|n adj-na|||幸:こう:o/福:ふく:o||
気に入る|exp v5r|||気:き:o/に/入:い:k/る||
望む|v5m vt|||望:のぞ:k/む||
希望|n vs vt|||希:き:o/望:ぼう:o||
興奮|n vs vi|||興:こう:o/奮:ふん:o||
愛|n n-suf|||愛:あい:o||
喜び|n|||喜:よろこ:k/び||
涙|n|||涙:なみだ:k||
苦労|n vs vt vi|||苦:く:o/労:ろう:o||
好む|v5m vt|||好:この:k/む||
恐れる|v1 vt|||恐:おそ:k/れ/る||
夢中|adj-na adj-no n|||夢:む:o/中:ちゅう:o||
幸運|n adj-na|||幸:こう:o/運:うん:o|不運|
恐ろしい|adj-i|||恐:おそ:k/ろ/し/い||
願う|v5u vt|||願:ねが:k/う||
退屈|adj-na n vs vi|||退:たい:o/屈:くつ:o||
感情|n adj-no|||感:かん:o/情:じょう:o||
不幸|n adj-na|||不:ふ:o/幸:こう:o||
恐怖|n vs vt vi|||恐:きょう:o/怖:ふ:o||
がっかり|vs adv|on-mim||||
不平|n adj-no adj-na|||不:ふ:o/平:へい:o||
疑う|v5u vt|||疑:うたが:k/う||
微笑む|v5m vi|||?||
感じ|n|||感:かん:o/じ||
苦しむ|v5m vi|||苦:くる:k/し/む||
誇り|n|||誇:ほこ:k/り||
望み|n|||望:のぞ:k/み||
愛情|n adj-no|||愛:あい:o/情:じょう:o||
関心|n|||関:かん:o/心:しん:o||
好み|n adj-no|||好:この:k/み||
不満|n adj-na|||不:ふ:o/満:まん:o||
面倒|n adj-na|ateji||面:めん:o/倒:どう:or||
不自由|n adj-na vs vi|||不:ふ:o/自:じ:o/由:ゆう:o||
失望|n vs vi|||失:しつ:o/望:ぼう:o||
驚き|n|||驚:おどろ:k/き||
飽きる|v1 suf vi|||飽:あ:k/き/る||
願い|n|||願:ねが:k/い||
恋|n|||恋:こい:k||
慌てる|v1 vi|||慌:あわ:k/て/る||
嫌う|v5u vt|||嫌:きら:k/う||
悲しむ|v5m vt|||悲:かな:k/し/む||
思い出|n|||思:おも:k/い/出:で:k||
気の毒|adj-na n|||気:き:o/の/毒:どく:o||
熱中|n vs vi|||熱:ねっ:os/中:ちゅう:o||
笑顔|n|||笑:え:k/顔:がお:kr||
感心|n vs vi|||感:かん:o/心:しん:o||
ほっと|adv vs|on-mim||||
雰囲気|n|||雰:ふん:o/囲:い:o/気:き:o||
苦しい|adj-i|||苦:くる:k/し/い||
愉快|adj-na n|||愉:ゆ:o/快:かい:o||
哀れ|n|||哀:あわ:k/れ||
歓声|n|||歓:かん:o/声:せい:o||
機嫌|n|||機:き:o/嫌:げん:o||
情|n|||情:じょう:o||
恵まれる|v1 vi|||恵:めぐ:k/ま/れ/る||
嫌がる|v5r vt|||嫌:いや:k/が/る||
憎む|v5m vt|||憎:にく:k/む||
脅かす|v5s vt|||脅:おど:k/か/す||
呆れる|v1 vi|||呆:あき:k/れ/る||
悔やむ|v5m vt|||悔:く:k/や/む||
恋しい|adj-i|||恋:こい:k/し/い||
恨み|n|||恨:うら:k/み||
失恋|n vs vi|||失:しつ:o/恋:れん:o||
驚かす|v5s vt|||驚:おどろ:k/か/す||
恨む|v5m vt|||恨:うら:k/む||
好き好き|n|||好:す:k/き/好:ず:kr/き||
面倒臭い|adj-i|uk||面:めん:o/倒:どう:or/臭:くさ:k/い||
苦心|n vs vi|||苦:く:o/心:しん:o||
耐える|v1 vi vt|||耐:た:k/え/る||
うんざり|adv adv-to vs|on-mim||||
軽蔑|n vs vt|||軽:けい:o/蔑:べつ:o||
同情|n vs vi|||同:どう:o/情:じょう:o||
恥じる|v1 vt|||恥:は:k/じ/る||
誘惑|n vs vt|||誘:ゆう:o/惑:わく:o||
憂鬱|n adj-na|||憂:ゆう:o/鬱:うつ:o||
好意|n|||好:こう:o/意:い:o||
情熱|n|||情:じょう:o/熱:ねつ:o||
叶う|v5u vi|||叶:かな:k/う||
嫉妬|n vs vt vi|||嫉:しっ:os/妬:と:o||
微笑|n vs vi|||微:び:o/笑:しょう:o||
告白|n vs vt vi|||告:こく:o/白:はく:o||
崇拝|n vs vt|||崇:すう:o/拝:はい:o||
凝る|v5r vi|||凝:こ:k/る||
妬む|v5m vt|||妬:ねた:k/む||
嘆く|v5k vt vi|||嘆:なげ:k/く||
熱意|n|||熱:ねつ:o/意:い:o||
待ち望む|v5m vt|||待:ま:k/ち/望:のぞ:k/む||
欲望|n|||欲:よく:o/望:ぼう:o||
待ち遠しい|adj-i|||待:ま:k/ち/遠:どお:kr/し/い||
おどおど|adv adv-to vs|on-mim||||
慕う|v5u vt|||慕:した:k/う||
懲りる|v1 vi|||懲:こ:k/り/る||
心細い|adj-i|||心:こころ:k/細:ぼそ:kr/い||
尊ぶ|v5b vt|||尊:とうと:k/ぶ||
危ぶむ|v5m vt|||危:あや:k/ぶ/む||
意気込む|v5m vi|||意:い:o/気:き:o/込:ご:kr/む||
耽る|v5r vi|uk||耽:ふけ:k/る||
悩む|v5m vi|||悩:なや:k/む||
表情|n|||表:ひょう:o/情:じょう:o||
幸い|n adj-na vi|||幸:さいわ:k/い||
悩ます|v5s vt|||悩:なや:k/ま/す||
笑い|n|||笑:わら:k/い||
孤独|n adj-na adj-no|||孤:こ:o/独:どく:o||
悩み|n|||悩:なや:k/み||
羨ましい|adj-i|||羨:うらや:k/ま/し/い||
浮かべる|v1 vt|||浮:う:k/か/べ/る||
印象|n|||印:いん:o/象:しょう:o||
感|n n-suf|||感:かん:o||
恥|n|||恥:はじ:k||
悲鳴|n|||悲:ひ:o/鳴:めい:o||
憧れる|v1 vi|||憧:あこが:k/れ/る||
ありがたい|adj-i|uk||||
言いつける|v1 vt|||言:い:k/い/つ/け/る||
敬う|v5u vt|||敬:うやま:k/う||
うらやましい|adj-i|||||
エチケット|n|||||fre:étiquette
恩|n|||恩:おん:o||
敬意|n|||敬:けい:o/意:い:o||
敬語|n||ling|敬:けい:o/語:ご:o||
けなす|v5s vt|uk||||
作法|n|||作:さ:o/法:ほう:o||
姿勢|n|||姿:し:o/勢:せい:o||
道徳|n|||道:どう:o/徳:とく:o||
道徳的|adj-na|||道:どう:o/徳:とく:o/的:てき:o||
怒鳴る|v5r vi|||怒:ど:o/鳴:な:k/る||
慰める|v1 vt|||慰:なぐさ:k/め/る||
憎い|adj-i|||憎:にく:k/い||
憎らしい|adj-i|||憎:にく:k/ら/し/い||
ののしる|v5r vt|||||
皮肉|n adj-na adj-no|||皮:ひ:o/肉:にく:o||
ぶつぶつ|n adv adv-to|on-mim||||
結びつける|v1 vt|||結:むす:k/び/つ/け/る||
申し訳ない|exp adj-i|||申:もう:k/し/訳:わけ:k/な/い||
もてる|v1 vi|||||
理想的|adj-na|||理:り:o/想:そう:o/的:てき:o||
済まない|adj-i|uk||済:す:k/ま/な/い||
悲しい|adj-i|||悲:かな:k/し/い||
嬉しい|adj-i|||嬉:うれ:k/し/い||
怖い|adj-i|||怖:こわ:k/い||
心配|n vs vt adj-na|||心:しん:o/配:ぱい:op||
安心|n adj-na vs vi|||安:あん:o/心:しん:o||
残念|adj-na n|||残:ざん:o/念:ねん:o||
気持ち|n|||気:き:o/持:も:k/ち||
気|n|||気:き:o||
心|n|||心:こころ:k||
夢|n|||夢:ゆめ:k||
びっくり|vs vi adv|uk on-mim||||
喜ぶ|v5b vt vi|||喜:よろこ:k/ぶ||
怒る|v5r vi vt|||怒:おこ:k/る||
泣く|v5k vi vt|||泣:な:k/く||
笑う|v5u vi vt|||笑:わら:k/う||
楽しむ|v5m vt|||楽:たの:k/し/む||
困る|v5r vi|||困:こま:k/る||
思う|v5u vt|||思:おも:k/う||
思い出す|v5s vt|||思:おも:k/い/出:だ:k/す||
頑張る|v5r vi|ateji||頑:がん:o/張:ば:k/る||
正直|adj-na n|||正:しょう:o/直:じき:o||
真面目|adj-na n|ateji||?||
積極的|adj-na|||積:せっ:os/極:きょく:o/的:てき:o|消極的|
頑固|adj-na n|||頑:がん:o/固:こ:o||
優しい|adj-i|||優:やさ:k/し/い||
厳しい|adj-i|||厳:きび:k/し/い||
賢い|adj-i|||賢:かしこ:k/い||
臆病|adj-na n|||臆:おく:o/病:びょう:o||
短気|n adj-na|||短:たん:o/気:き:o||
謙虚|adj-na n|||謙:けん:o/虚:きょ:o||
わがまま|adj-na n|uk||||
慎重|adj-na n|||慎:しん:o/重:ちょう:o|軽率|
勇気|n|||勇:ゆう:o/気:き:o||
性格|n|||性:せい:o/格:かく:o||
怠ける|v1 vi vt|||怠:なま:k/け/る||
馬鹿|n|uk ateji||馬:ば:o/鹿:か:k||
能力|n|||能:のう:o/力:りょく:o||
才能|n|||才:さい:o/能:のう:o||
自慢|n vs vt adj-no|||自:じ:o/慢:まん:o||
欠点|n|||欠:けっ:os/点:てん:o|美点|
態度|n|||態:たい:o/度:ど:o||
得意|n adj-na adj-no|||得:とく:o/意:い:o||
利口|adj-na n|||利:り:o/口:こう:o||
意志|n|||意:い:o/志:し:o||
向く|v5k vt vi|||向:む:k/く||
癖|n|||癖:くせ:k||
劣る|v5r vi|||劣:おと:k/る||
苦手|adj-na n|||苦:にが:k/手:て:k||
冷静|n adj-na|||冷:れい:o/静:せい:o||
優秀|adj-na n|||優:ゆう:o/秀:しゅう:o||
真似|n vs vt vi|||?||
用心|n vs vt vi|||用:よう:o/心:じん:or||
陽気|adj-na n|||陽:よう:o/気:き:o|陰気|
知能|n|||知:ち:o/能:のう:o||
意地悪|adj-na n|||意:い:o/地:じ:o/悪:わる:k||
器用|adj-na n|||器:き:o/用:よう:o||
全力|n adj-no|||全:ぜん:o/力:りょく:o||
懸命|adj-na n|||懸:けん:o/命:めい:o||
率直|adj-na n|||率:そっ:os/直:ちょく:o||
平気|adj-na n|||平:へい:o/気:き:o||
勝手に|adv|||勝:かっ:ks/手:て:k/に||
長所|n|||長:ちょう:o/所:しょ:o|短所|
偉い|adj-i|||偉:えら:k/い||
弱点|n|||弱:じゃく:o/点:てん:o||
図々しい|adj-i|||?||
素直|adj-na n|||素:す:o/直:なお:k||
油断|n vs vi|||油:ゆ:o/断:だん:o||
素質|n|||素:そ:o/質:しつ:o||
短所|n|||短:たん:o/所:しょ:o|長所|
朗らか|adj-na|||朗:ほが:k/ら/か||
勇ましい|adj-i|||勇:いさ:k/ま/し/い||
勤勉|adj-na n|||勤:きん:o/勉:べん:o|怠惰|
愚か|adj-na|||愚:おろ:k/か||
賢明|adj-na n|||賢:けん:o/明:めい:o||
勇敢|adj-na n|||勇:ゆう:o/敢:かん:o||
天才|n|||天:てん:o/才:さい:o|凡才|
誠実|adj-na n|||誠:せい:o/実:じつ:o||
無礼|n adj-na|||無:ぶ:o/礼:れい:o||
本気|n adj-no adj-na|||本:ほん:o/気:き:o||
無知|n adj-na|||無:む:o/知:ち:o||
残酷|adj-na n|||残:ざん:o/酷:こく:o||
野心|n|||野:や:o/心:しん:o||
見せびらかす|v5s vt|||見:み:k/せ/び/ら/か/す||
無邪気|adj-na n|||無:む:o/邪:じゃ:o/気:き:o||
軽率|adj-na n|||軽:けい:o/率:そつ:o|慎重|
辛抱|n vs vt vi|||辛:しん:o/抱:ぼう:or||
愛想|n|||愛:あい:o/想:そう:o||
励む|v5m vi|||励:はげ:k/む||
良識|n|||良:りょう:o/識:しき:o||
達者|adj-na|||達:たっ:os/者:しゃ:o||
特技|n|||特:とく:o/技:ぎ:o||
有能|adj-na n|||有:ゆう:o/能:のう:o|無能|
品|n|||品:ひん:o||
生まれつき|adv adj-no n|||生:う:k/ま/れ/つ/き||
振り|n ctr|||振:ふ:k/り||
嘘つき|n|||嘘:うそ:k/つ/き||
行儀|n|||行:ぎょう:o/儀:ぎ:o||
意思|n|||意:い:o/思:し:o||
真剣|adj-na|||真:しん:o/剣:けん:o||
知恵|n|||知:ち:o/恵:え:o||
必死|adj-na adj-no|||必:ひっ:os/死:し:o||
大胆|adj-na n|||大:だい:o/胆:たん:o||
人柄|adj-na n|||人:ひと:k/柄:がら:k||
実力|n|||実:じつ:o/力:りょく:o||
いい加減|adj-na|||い/い/加:か:o/減:げん:o||
人格|n|||人:じん:o/格:かく:o||
発揮|n vs vt|||発:はっ:os/揮:き:o||
飽きっぽい|adj-i|||飽:あ:k/き/っ/ぽ/い||
威張る|v5r vi|||威:い:o/張:ば:k/る||
勘|n|||勘:かん:o||
規則正しい|adj-i|||規:き:o/則:そく:o/正:ただ:k/し/い||
けち|n adj-na|||||
しゃれ|n|||||
消極的|adj-na|||消:しょう:o/極:きょく:o/的:てき:o|積極的|
心理|n|||心:しん:o/理:り:o||
心理的|adj-na|||心:しん:o/理:り:o/的:てき:o||
そそっかしい|adj-i|||||
頼り|n|||頼:たよ:k/り||
だらしない|adj-i|||||
強気|adj-na adj-no n|||強:つよ:k/気:き:o||
どきどき|adv adv-to vs|on-mim||||
生意気|adj-na n|||生:なま:k/意:い:o/気:き:o||
にこにこ|adv adv-to vs|on-mim||||
のん気|adj-na n|uk||の/ん/気:き:o||
ひきょう|adj-na n|||||
不潔|adj-na n|||不:ふ:o/潔:けつ:o||
ふざける|v1 vi|uk||||
不真面目|adj-na n|||?||
見かけ|n|||見:み:k/か/け||
ユーモア|n|||||
要領|n|||要:よう:o/領:りょう:o||
弱気|adj-na adj-no n|||弱:よわ:k/気:き:o||
乱暴|n adj-na vs vi|||乱:らん:o/暴:ぼう:o||
礼儀正しい|adj-i|||礼:れい:o/儀:ぎ:o/正:ただ:k/し/い||
誤解|n vs vt vi|||誤:ご:o/解:かい:o||
約束|n vs vt|||約:やく:o/束:そく:o||
相談|n vs vt|||相:そう:o/談:だん:o||
断る|v5r vt|||断:ことわ:k/る||
謝る|v5r vt vi|||謝:あやま:k/る||
信頼|n vs vt|||信:しん:o/頼:らい:o||
尊敬|n vs vt|||尊:そん:o/敬:けい:o||
仲直り|n vs vi|||仲:なか:k/直:なお:k/り||
紹介|n vs vt|||紹:しょう:o/介:かい:o||
賛成|n vs vi adj-no|||賛:さん:o/成:せい:o|反対|
反対|n vs vi adj-no adj-na|||反:はん:o/対:たい:o|賛成|
伝える|v1 vt|||伝:つた:k/え/る||
励ます|v5s vt|||励:はげ:k/ま/す||
お互い|n adj-no adv|pol||お/互:たが:k/い||
付き合う|v5u vi vt|||付:つ:k/き/合:あ:k/う||
我々|pn|||我:われ:k/々:われ:k||
友人|n|||友:ゆう:o/人:じん:o||
お前|pn|fam||お/前:まえ:k||
援助|n vs vt|||援:えん:o/助:じょ:o||
許す|v5s vt|||許:ゆる:k/す||
噂|n vs adj-no|||噂:うわさ:k||
議論|n vs vt|||議:ぎ:o/論:ろん:o||
要求|n vs vt|||要:よう:o/求:きゅう:o||
秘密|n adj-na adj-no|||秘:ひ:o/密:みつ:o||
黙る|v5r vi|||黙:だま:k/る||
冗談|n|||冗:じょう:o/談:だん:o||
出会う|v5u vi|||出:で:k/会:あ:k/う||
相手|n|||相:あい:k/手:て:k||
騙す|v5s vt|||騙:だま:k/す||
主張|n vs vt|||主:しゅ:o/張:ちょう:o||
述べる|v1 vt|||述:の:k/べ/る||
話し合う|v5u vt|||話:はな:k/し/合:あ:k/う||
頼る|v5r vi vt|||頼:たよ:k/る||
叫ぶ|v5b vi|||叫:さけ:k/ぶ||
信用|n vs vt|||信:しん:o/用:よう:o||
無視|n vs vt|||無:む:o/視:し:o||
招く|v5k vt|||招:まね:k/く||
一言|n vs vt vi|||一:ひと:k/言:こと:k||
お喋り|n vs vt|uk||お/喋:しゃべ:k/り||
否定|n vs vt|||否:ひ:o/定:てい:o|肯定|
歓迎|n vs vt|||歓:かん:o/迎:げい:o||
文句|n|||文:もん:o/句:く:o||
勧める|v1 vt|||勧:すす:k/め/る||
お目に掛かる|exp v5r|hum||お/目:め:k/に/掛:か:k/か/る||
責める|v1 vt|||責:せ:k/め/る||
警告|n vs vt|||警:けい:o/告:こく:o||
語る|v5r vt|||語:かた:k/る||
合図|n vs vt vi|||合:あい:k/図:ず:o||
親しい|adj-i|||親:した:k/し/い||
誘う|v5u vt|||誘:さそ:k/う||
味方|n adj-no vs vi|ateji||味:み:o/方:かた:k|敵|
友情|n|||友:ゆう:o/情:じょう:o||
強調|n vs vt|||強:きょう:o/調:ちょう:o||
握手|n vs vi|||握:あく:o/手:しゅ:o||
会員|n|||会:かい:o/員:いん:o||
裏切る|v5r vt|||裏:うら:k/切:ぎ:k/る||
話題|n|||話:わ:o/題:だい:o||
批判|n vs vt|||批:ひ:o/判:はん:o||
預ける|v1 vt|||預:あず:k/け/る||
応じる|v1 vi|||応:おう:o/じ/る||
友|n|||友:とも:k||
論じる|v1 vt|||論:ろん:o/じ/る||
贈る|v5r vt|||贈:おく:k/る||
祝う|v5u vt|||祝:いわ:k/う||
親友|n|||親:しん:o/友:ゆう:o||
お辞儀|n vs vi|pol||お/辞:じ:o/儀:ぎ:o||
逆らう|v5u vi|||逆:さか:k/ら/う||
論争|n vs vi|||論:ろん:o/争:そう:o||
預かる|v5r vt|||預:あず:k/か/る||
注目|n vs vt vi|||注:ちゅう:o/目:もく:o||
同士|n n-suf|||同:どう:o/士:し:o||
反抗|n vs vi|||反:はん:o/抗:こう:o||
泊める|v1 vt|||泊:と:k/め/る||
礼儀|n|||礼:れい:o/儀:ぎ:o||
迷惑|n adj-na vs vi|||迷:めい:o/惑:わく:o||
別れ|n|||別:わか:k/れ||
辞退|n vs vi|||辞:じ:o/退:たい:o||
知り合い|n|||知:し:k/り/合:あ:k/い||
誓う|v5u vt|||誓:ちか:k/う||
接する|vs-s vi vt|||接:せっ:os/す/る||
配る|v5r vt|||配:くば:k/る||
仲良し|n adj-no vs vi|||仲:なか:k/良:よ:k/し||
回答|n vs vt vi|||回:かい:o/答:とう:o||
相互|n adj-no|||相:そう:o/互:ご:o||
独り言|n|||独:ひと:k/り/言:ごと:kr||
承る|v5r vt|hum||承:うけたまわ:k/る||
口実|n|||口:こう:o/実:じつ:o||
肯定|n vs vt|||肯:こう:o/定:てい:o|否定|
拝む|v5m vt|||拝:おが:k/む||
お先に|adv|pol||お/先:さき:k/に||
俺|pn|||俺:おれ:k||
忠告|n vs vt vi|||忠:ちゅう:o/告:こく:o||
助け|n|||助:たす:k/け||
同意|n vs vi|||同:どう:o/意:い:o||
説得|n vs vt|||説:せっ:os/得:とく:o||
助言|n vs vt vi|||助:じょ:o/言:げん:o||
非難|n vs vt|||非:ひ:o/難:なん:o||
名付ける|v1 vt|||名:な:k/付:づ:k/け/る||
発言|n vs vt vi|||発:はつ:o/言:げん:o||
言い訳|n vs vt vi|||言:い:k/い/訳:わけ:k||
侮辱|n vs vt|||侮:ぶ:o/辱:じょく:o||
指摘|n vs vt|||指:し:o/摘:てき:o||
拒否|n vs vt|||拒:きょ:o/否:ひ:o|承諾|
沈黙|n vs vi|||沈:ちん:o/黙:もく:o||
討論|n vs vt|||討:とう:o/論:ろん:o||
告げる|v1 vt|||告:つ:k/げ/る||
漏らす|v5s vt|||漏:も:k/ら/す||
妥協|n vs vi|||妥:だ:o/協:きょう:o||
討議|n vs vt|||討:とう:o/議:ぎ:o||
拒絶|n vs vt|||拒:きょ:o/絶:ぜつ:o||
予言|n vs vt|||予:よ:o/言:げん:o||
間柄|n|||間:あいだ:k/柄:がら:k||
接触|n vs vi|||接:せっ:os/触:しょく:o||
出くわす|v5s vi|||出:で:k/く/わ/す||
承諾|n vs vt|||承:しょう:o/諾:だく:o|拒否|
弁解|n vs vt|||弁:べん:o/解:かい:o||
異議|n|||異:い:o/議:ぎ:o||
付け加える|v1 vt|||付:つ:k/け/加:くわ:k/え/る||
干渉|n vs vi|||干:かん:o/渉:しょう:o||
罵る|v5r vt|||罵:ののし:k/る||
論議|n vs vt|||論:ろん:o/議:ぎ:o||
唱える|v1 vt|||唱:とな:k/え/る||
交わる|v5r vi|||交:まじ:k/わ/る||
会見|n vs vi|||会:かい:o/見:けん:o||
返答|n vs vt vi|||返:へん:o/答:とう:o||
異論|n|||異:い:o/論:ろん:o||
お供|n vs|||お/供:とも:k||
配慮|n vs vt vi|||配:はい:o/慮:りょ:o||
待ち合わせ|n|||待:ま:k/ち/合:あ:k/わ/せ||
了解|n vs vt|||了:りょう:o/解:かい:o||
本音|n|||本:ほん:o/音:ね:k||
急かす|v5s vt|||急:せ:k/か/す||
前置き|n vs vi|||前:まえ:k/置:お:k/き||
尊重|n vs vt|||尊:そん:o/重:ちょう:o||
打ち明ける|v1 vt|||打:う:k/ち/明:あ:k/け/る||
批評|n vs vt|||批:ひ:o/評:ひょう:o||
伝達|n vs vt|||伝:でん:o/達:たつ:o||
合意|n vs vi|||合:ごう:o/意:い:o||
譲る|v5r vt|||譲:ゆず:k/る||
呼び出す|v5s vt|||呼:よ:k/び/出:だ:k/す||
付き合い|n|||付:つ:k/き/合:あ:k/い||
仲|n|||仲:なか:k||
交際|n vs vi|||交:こう:o/際:さい:o||
存じる|v1 vt|hum||存:ぞん:o/じ/る||
身振り|n|||身:み:k/振:ぶ:kr/り||
申し出る|v1 vt|||申:もう:k/し/出:で:k/る||
話し合い|n vs|||話:はな:k/し/合:あ:k/い||
内緒|n adj-no|||内:ない:o/緒:しょ:o||
愚痴|n|||愚:ぐ:o/痴:ち:o||
再会|n vs vi|||再:さい:o/会:かい:o||
祈る|v5r vt|||祈:いの:k/る||
園児|n|||園:えん:o/児:じ:o||
解消|n vs vt vi|||解:かい:o/消:しょう:o||
既婚者|n|||既:き:o/婚:こん:o/者:しゃ:o||
行事|n|||行:ぎょう:o/事:じ:o||
形式的|adj-na|||形:けい:o/式:しき:o/的:てき:o||
豪華|adj-na n|||豪:ごう:o/華:か:o||
故人|n|||故:こ:o/人:じん:o||
新年|n adv|||新:しん:o/年:ねん:o||
ストレス|n|||||
成人式|n|||成:せい:o/人:じん:o/式:しき:o||
盛大|adj-na n|||盛:せい:o/大:だい:o||
託児所|n|||託:たく:o/児:じ:o/所:しょ:o||
ためる|v1 vt|||||
できるだけ|exp adv adj-no|uk||||
天国|n|||天:てん:o/国:ごく:or||
伝統的|adj-na|||伝:でん:o/統:とう:o/的:てき:o||
独身者|n|||独:どく:o/身:しん:o/者:しゃ:o||
眠る|v5r vi|||眠:ねむ:k/る||
墓参り|n vs vi|||墓:はか:k/参:まい:k/り||
花婿|n|||花:はな:k/婿:むこ:k||
花嫁|n|||花:はな:k/嫁:よめ:k||
華やか|adj-na|||華:はな:k/や/か||
払い込む|v5m vt|||払:はら:k/い/込:こ:k/む||
ふさわしい|adj-i|uk||||
奮闘|n vs vi|||奮:ふん:o/闘:とう:o||
法事|n|||法:ほう:o/事:じ:o||
仏|n|||仏:ほとけ:k||
未婚者|n|||未:み:o/婚:こん:o/者:しゃ:o||
役目|n|||役:やく:o/目:め:k||
幼稚園|n|||幼:よう:o/稚:ち:o/園:えん:o||
地獄|n||Buddh|地:じ:o/獄:ごく:o||
すくすく|adv adv-to|on-mim||||
申し込み|n|||申:もう:k/し/込:こ:k/み||
はい|int|pol||||
いいえ|int|||||
ええ|int|||||
うん|int|||||
どうぞ|adv|||||
もしもし|int|||||
ください|exp|uk hon||||
失礼|n vs vi adj-na vt|||失:しつ:o/礼:れい:o||
お礼|n|pol||お/礼:れい:o||
お祝い|n|hon||お/祝:いわ:k/い||
お見舞い|n vs vt|||お/見:み:k/舞:ま:k/い||
お土産|n|pol||?||
贈り物|n|||贈:おく:k/り/物:もの:k||
プレゼント|n vs vt|||||
招待|n vs vt|||招:しょう:o/待:たい:o||
遠慮|n vs vt vi|||遠:えん:o/慮:りょ:o||
挨拶|n vs vi|||挨:あい:o/拶:さつ:o||
会話|n vs vi|||会:かい:o/話:わ:o||
話|n|||話:はなし:k||
言葉|n|||言:こと:k/葉:ば:kr||
返事|n vs vi|||返:へん:o/事:じ:o||
手紙|n|||手:て:k/紙:がみ:kr||
葉書|n|uk||葉:は:k/書:がき:k||
電話|n vs vt vi|||電:でん:o/話:わ:o||
名前|n|||名:な:k/前:まえ:k||
友達|n|||友:とも:k/達:だち:kr||
パーティー|n|||||
お祭り|n|pol||お/祭:まつ:k/り||
邪魔|n adj-na vs vt vi|||邪:じゃ:o/魔:ま:o||
世話|n vs vt|||世:せ:o/話:わ:o||
けんか|n vs vi|||||
親切|adj-na n|||親:しん:o/切:せつ:o||
丁寧|adj-na n|||丁:てい:o/寧:ねい:o||
承知|n vs vt|||承:しょう:o/知:ち:o||
拝見|n vs vt|hum pol||拝:はい:o/見:けん:o||
ご存じ|n|hon||ご/存:ぞん:o/じ||
いらっしゃる|v5aru vi|hon||||
おっしゃる|v5aru vt|uk hon||||
なさる|v5aru vt|hon uk||||
召し上がる|v5r vt|hon||召:め:k/し/上:あ:k/が/る||
くださる|v5aru vt|hon uk||||
頂く|v5k vt|hum uk||頂:いただ:k/く||
差し上げる|v1 vt|||差:さ:o/し/上:あ:k/げ/る||
申す|v5s vt|hum||申:もう:k/す||
申し上げる|v1 vt|hum||申:もう:k/し/上:あ:k/げ/る||
致す|v5s vt|hum uk||致:いた:k/す||
伺う|v5u vt vi|hum||伺:うかが:k/う||
あげる|v1 vt vi||||下げる|
くれる|v1-s vt|uk||||
もらう|v5u vt|uk||||
褒める|v1 vt|||褒:ほ:k/め/る||
叱る|v5r vt|uk||叱:しか:k/る||
いじめる|v1 vt|uk||||
手伝う|v5u vt|||手:て:k/伝:つだ:k/う||
呼ぶ|v5b vt|||呼:よ:k/ぶ||
会う|v5u vi|||会:あ:k/う||
頼む|v5m vt|||頼:たの:k/む||
知らせる|v1 vt|||知:し:k/ら/せ/る||
尋ねる|v1 vt|||尋:たず:k/ね/る||
訪ねる|v1 vt|||訪:たず:k/ね/る||
迎える|v1 vt|||迎:むか:k/え/る||
別れる|v1 vi|||別:わか:k/れ/る||
答える|v1 vi|||答:こた:k/え/る||
話す|v5s vt|||話:はな:k/す||
言う|v5u vt vi|||言:い:k/う||
ありがとう|int|uk||||
すみません|exp int|uk pol||||
ごめんなさい|exp|uk||||
おはようございます|int|uk pol||||
こんにちは|int|uk||||
こんばんは|int|uk||||
さようなら|int|uk||||
おやすみなさい|exp|uk||||
はじめまして|exp|pol uk||||
お願いします|exp|hum||お/願:ねが:k/い/し/ま/す||
いただきます|exp|uk||||
ごちそうさま|int|uk||||
ご覧になる|exp v5r|hon||ご/覧:らん:o/に/な/る||
おいでになる|exp v5r|hon uk||||
症状|n|||症:しょう:o/状:じょう:o||
診察|n vs vt|||診:しん:o/察:さつ:o||
治療|n vs vt|||治:ち:o/療:りょう:o||
手術|n vs vt|||手:しゅ:o/術:じゅつ:o||
健康|n|||健:けん:o/康:こう:o||
疲れ|n|||疲:つか:k/れ||
睡眠|n adj-no|||睡:すい:o/眠:みん:o||
栄養|n|||栄:えい:o/養:よう:o||
予防|n vs vt|||予:よ:o/防:ぼう:o||
薬局|n|||薬:やっ:os/局:きょく:o||
怪我|n vs vt vi|ateji||怪:け:o/我:が:o||
入院|n vs vi|||入:にゅう:o/院:いん:o||
吐き気|n|||吐:は:k/き/気:け:o||
回復|n vs vt vi|||回:かい:o/復:ふく:o||
検査|n vs vt|||検:けん:o/査:さ:o||
死|n|||死:し:o||
患者|n|||患:かん:o/者:じゃ:or||
命|n|||命:いのち:k||
効く|v5k vi vt|||効:き:k/く||
胸|n|||胸:むね:k||
痛み|n|||痛:いた:k/み||
癌|n|uk||癌:がん:o||
肩|n|||肩:かた:k||
身|n|||身:み:k||
体重|n|||体:たい:o/重:じゅう:o||
頭痛|n|||頭:ず:o/痛:つう:o||
記憶|n vs vt|||記:き:o/憶:おく:o||
額|n|||額:ひたい:k||
医師|n|||医:い:o/師:し:o||
生命|n|||生:せい:o/命:めい:o||
傷|n|||傷:きず:k||
頬|n|||頬:ほお:k||
骨|n|||骨:ほね:k||
息|n|||息:いき:k||
震える|v1 vi|||震:ふる:k/え/る||
心臓|n|||心:しん:o/臓:ぞう:o||
吐く|v5k vt|||吐:は:k/く||
胃|n|||胃:い:o||
肌|n|||肌:はだ:k||
毒|n|||毒:どく:o||
汗|n|||汗:あせ:k||
食欲|n|||食:しょく:o/欲:よく:o||
苦痛|n|||苦:く:o/痛:つう:o||
身長|n|||身:しん:o/長:ちょう:o||
感覚|n vs vt|||感:かん:o/覚:かく:o||
舌|n|||舌:した:k||
皮|n|||皮:かわ:k||
見舞い|n|||見:み:k/舞:ま:k/い||
咳|n|||咳:せき:k||
虫歯|n|||虫:むし:k/歯:ば:kr||
体温|n|||体:たい:o/温:おん:o||
神経|n|||神:しん:o/経:けい:o||
裸|n adj-no|||裸:はだか:k||
呼吸|n vs vt vi|||呼:こ:o/吸:きゅう:o||
骨折|n vs vt|||骨:こっ:os/折:せつ:o||
全身|n adj-no|||全:ぜん:o/身:しん:o||
診る|v1 vt|||診:み:k/る||
生理|n|||生:せい:o/理:り:o||
生やす|v5s vt|||生:は:k/や/す||
視覚|n|||視:し:o/覚:かく:o||
渇く|v5k vi|||渇:かわ:k/く||
足元|n adj-no|||足:あし:k/元:もと:k||
唇|n|||唇:くちびる:k||
動作|n vs vi|||動:どう:o/作:さ:o||
皮膚|n|||皮:ひ:o/膚:ふ:o||
死体|n|||死:し:o/体:たい:o||
休養|n vs vi|||休:きゅう:o/養:よう:o||
血圧|n|||血:けつ:o/圧:あつ:o||
親指|n|||親:おや:k/指:ゆび:k||
看病|n vs vt|||看:かん:o/病:びょう:o||
循環|n vs vi|||循:じゅん:o/環:かん:o||
小指|n|||小:こ:k/指:ゆび:k||
美容|n|||美:び:o/容:よう:o||
伝染|n vs vi|||伝:でん:o/染:せん:o||
空腹|n adj-na adj-no|||空:くう:o/腹:ふく:o|満腹|
負傷|n vs vt vi|||負:ふ:o/傷:しょう:o||
敏感|adj-na n|||敏:びん:o/感:かん:o||
悪化|n vs vi|||悪:あっ:os/化:か:o||
治まる|v5r vi|||治:おさ:k/ま/る||
覚え|n|||覚:おぼ:k/え||
妊娠|n vs vi|||妊:にん:o/娠:しん:o||
体力|n|||体:たい:o/力:りょく:o||
正常|adj-na n|||正:せい:o/常:じょう:o|異常|
尿|n|||尿:にょう:o||
乳|n|||乳:ちち:k||
出産|n vs vt vi|||出:しゅっ:os/産:さん:o||
老ける|v1 vi|||老:ふ:k/け/る||
介護|n vs vt|||介:かい:o/護:ご:o||
疲労|n vs vi|||疲:ひ:o/労:ろう:o||
細菌|n|||細:さい:o/菌:きん:o||
ふらふら|adv adv-to vs adj-na|on-mim||||
増進|n vs vt vi|||増:ぞう:o/進:しん:o||
目付き|n|||目:め:k/付:つ:k/き||
体格|n|||体:たい:o/格:かく:o||
唾|n|||唾:つば:k||
発作|n||med|発:ほっ:os/作:さ:o||
病む|v5m vi vt|||病:や:k/む||
左利き|n adj-no|||左:ひだり:k/利:き:k/き||
聴診器|n|||聴:ちょう:o/診:しん:o/器:き:o||
味覚|n|||味:み:o/覚:かく:o||
罹る|v5r vi|uk||罹:かか:k/る||
意識|n vs vt vi|||意:い:o/識:しき:o||
膝|n|||膝:ひざ:k||
髪の毛|exp n|||髪:かみ:k/の/毛:け:k||
害|n|||害:がい:o||
脇|n|||脇:わき:k||
腰|n|||腰:こし:k||
腹|n|||腹:はら:k||
刺激|n vs vt|||刺:し:o/激:げき:o||
死亡|n vs vi|||死:し:o/亡:ぼう:o||
飢える|v1 vi|||飢:う:k/え/る||
筋肉|n|||筋:きん:o/肉:にく:o||
火傷|n vs vi|uk||?||
肉体|n|||肉:にく:o/体:たい:o||
肘|n|||肘:ひじ:k||
休息|n vs vi adj-no|||休:きゅう:o/息:そく:o||
青白い|adj-i|||青:あお:k/白:じろ:kr/い||
あくび|n vs vi|uk||||
インフルエンザ|n|||||
ウイルス|n|||||lat:
衛生的|adj-na|||衛:えい:o/生:せい:o/的:てき:o||
かみそり|n|uk||||
くし|n|||||
くしゃみ|n vs vi|uk||||
外科|n|||外:げ:o/科:か:o||
しびれる|v1 vi|uk||||
しゃがむ|v5m vi|||||
しゃっくり|n vs vi|uk||||
消毒|n vs vt|||消:しょう:o/毒:どく:o||
白髪|n adj-no|||?||
診断|n vs vt|||診:しん:o/断:だん:o||
睡眠不足|n|||睡:すい:o/眠:みん:o/不:ぶ:o/足:そく:o||
せき|n|||||
そる|v5r vi|||||
とかす|v5s vt|uk||||
内科|n|||内:ない:o/科:か:o||
ねじる|v5r vt|uk||||
寝不足|adj-na n|||寝:ね:k/不:ぶ:o/足:そく:o||
はう|v5u vi|||||
ひげ|n|uk||||
ひねる|v5r vt|uk||||
不規則|adj-na n|||不:ふ:o/規:き:o/則:そく:o||
ブラシ|n|||||
平均気温|n|||平:へい:o/均:きん:o/気:き:o/温:おん:o||
平均寿命|n|||平:へい:o/均:きん:o/寿:じゅ:o/命:みょう:o||
包帯|n vs vt|||包:ほう:o/帯:たい:o||
もむ|v5m vt|uk||||
体|n|||体:からだ:k||
頭|n|||頭:あたま:k||
顔|n|||顔:かお:k||
目|n|||目:め:k||
耳|n|||耳:みみ:k||
鼻|n|||鼻:はな:k||
口|n|||口:くち:k||
歯|n|||歯:は:k||
手|n|||手:て:k||
足|n|||足:あし:k||
お腹|n|pol||?||
背|n|||背:せ:k||
声|n|||声:こえ:k||
病気|n|||病:びょう:o/気:き:o||
風邪|n|||?||
薬|n|||薬:くすり:k||
元気|adj-na n|||元:げん:o/気:き:o||
痛い|adj-i|||痛:いた:k/い||
疲れる|v1 vi|||疲:つか:k/れ/る||
生まれる|v1 vi|||生:う:k/ま/れ/る||
死ぬ|v5n vi|||死:し:o/ぬ||
首|n|||首:くび:k||
喉|n|||喉:のど:k||
腕|n|||腕:うで:k||
指|n|||指:ゆび:k||
背中|n|||背:せ:k/中:なか:k||
髪|n|||髪:かみ:k||
毛|n|||毛:け:k||
血|n|||血:ち:k||
力|n|||力:ちから:k||
熱|n|||熱:ねつ:o||
注射|n vs vt|||注:ちゅう:o/射:しゃ:o||
歯医者|n|||歯:は:k/医:い:o/者:しゃ:o||
看護婦|n|||看:かん:o/護:ご:o/婦:ふ:o||
退院|n vs vi|||退:たい:o/院:いん:o||
具合|n|||具:ぐ:o/合:あい:k||
気分|n|||気:き:o/分:ぶん:o||
運動|n vs vi|||運:うん:o/動:どう:o||
治る|v5r vi|||治:なお:k/る||
痩せる|v1 vi|||痩:や:k/せ/る||
太る|v5r vi|||太:ふと:k/る||
亡くなる|v5r vi|||亡:な:k/く/な/る||
生きる|v1 vi vt|||生:い:k/き/る||
倒れる|v1 vi|||倒:たお:k/れ/る||
研究|n vs vt|||研:けん:o/究:きゅう:o||
論文|n|||論:ろん:o/文:ぶん:o||
知識|n|||知:ち:o/識:しき:o||
実験|n vs vt|||実:じっ:os/験:けん:o||
講義|n vs vt|||講:こう:o/義:ぎ:o||
奨学金|n|||奨:しょう:o/学:がく:o/金:きん:o||
復習|n vs vt|||復:ふく:o/習:しゅう:o||
暗記|n vs vt|||暗:あん:o/記:き:o||
卒業|n vs vi|||卒:そつ:o/業:ぎょう:o||
合格|n vs vi|||合:ごう:o/格:かく:o||
資格|n|||資:し:o/格:かく:o||
理解|n vs vt|||理:り:o/解:かい:o||
翻訳|n vs vt|||翻:ほん:o/訳:やく:o||
努力|n vs vi|||努:ど:o/力:りょく:o||
証明|n vs vt|||証:しょう:o/明:めい:o||
間違い|n|||間:ま:k/違:ちが:k/い||
学ぶ|v5b vt|||学:まな:k/ぶ||
遅刻|n vs vi|||遅:ち:o/刻:こく:o||
誤り|n|||誤:あやま:k/り||
言語|n|||言:げん:o/語:ご:o||
発見|n vs vt|||発:はっ:os/見:けん:o||
学者|n|||学:がく:o/者:しゃ:o||
調査|n vs vt|||調:ちょう:o/査:さ:o||
単語|n|||単:たん:o/語:ご:o||
欠席|n vs vi|||欠:けっ:os/席:せき:o|出席|
教授|n vt|||教:きょう:o/授:じゅ:o||
表現|n vs vt|||表:ひょう:o/現:げん:o||
進歩|n vs vi|||進:しん:o/歩:ぽ:op|退歩|
文|n|||文:ぶん:o||
成績|n|||成:せい:o/績:せき:o||
留学|n vs vi|||留:りゅう:o/学:がく:o||
専攻|n vs vt adj-no|||専:せん:o/攻:こう:o||
生物|n|||生:せい:o/物:ぶつ:o||
博士|n|||?||
観察|n vs vt|||観:かん:o/察:さつ:o||
例|n|||例:れい:o||
詳しい|adj-i|||詳:くわ:k/し/い||
答案|n|||答:とう:o/案:あん:o||
通学|n vs vi|||通:つう:o/学:がく:o||
講演|n vs vt vi|||講:こう:o/演:えん:o||
化学|n|||化:か:o/学:がく:o||
教科書|n|||教:きょう:o/科:か:o/書:しょ:o||
学習|n vs vt|||学:がく:o/習:しゅう:o||
科目|n|||科:か:o/目:もく:o||
集中|n vs vt vi|||集:しゅう:o/中:ちゅう:o||
引用|n vs vt adj-no|||引:いん:o/用:よう:o||
酸素|n|||酸:さん:o/素:そ:o||
物質|n|||物:ぶっ:os/質:しつ:o||
訳す|v5s vt|||訳:やく:o/す||
学問|n vs vi|||学:がく:o/問:もん:o||
吸収|n vs vt|||吸:きゅう:o/収:しゅう:o||
黒板|n|||黒:こく:o/板:ばん:o||
学期|n|||学:がっ:os/期:き:o||
物理|n|||物:ぶつ:o/理:り:o||
通訳|n vs vt|||通:つう:o/訳:やく:o||
哲学|n|||哲:てつ:o/学:がく:o||
気体|n|||気:き:o/体:たい:o||
級|n ctr|||級:きゅう:o||
問い|n|||問:と:k/い||
退学|n vs vi|||退:たい:o/学:がく:o||
寮|n|||寮:りょう:o||
体育|n|||体:たい:o/育:いく:o||
電子|n||physics|電:でん:o/子:し:o||
転校|n vs vi|||転:てん:o/校:こう:o||
年生|suf|||年:ねん:o/生:せい:o||
液体|n|||液:えき:o/体:たい:o||
分類|n vs vt|||分:ぶん:o/類:るい:o||
史|n-suf n|||史:し:o||
満点|n|||満:まん:o/点:てん:o||
水素|n|||水:すい:o/素:そ:o||
教養|n|||教:きょう:o/養:よう:o||
見学|n vs vt vi|||見:けん:o/学:がく:o||
磁石|n adj-no|||磁:じ:o/石:しゃく:o||
顕微鏡|n|||顕:けん:o/微:び:o/鏡:きょう:o||
落第|n vs vi|||落:らく:o/第:だい:o|及第|
方言|n|||方:ほう:o/言:げん:o||
採点|n vs vt|||採:さい:o/点:てん:o||
観測|n vs vt|||観:かん:o/測:そく:o||
混合|n vs vt vi|||混:こん:o/合:ごう:o||
理科|n|||理:り:o/科:か:o||
蒸発|n vs vi|||蒸:じょう:o/発:はつ:o||
記号|n|||記:き:o/号:ごう:o||
在学|n vs vi|||在:ざい:o/学:がく:o||
算数|n|||算:さん:o/数:すう:o||
文脈|n|||文:ぶん:o/脈:みゃく:o||
大学院|n|||大:だい:o/学:がく:o/院:いん:o||
句読点|n|||句:く:o/読:とう:o/点:てん:o||
時間割|n|||時:じ:o/間:かん:o/割:わり:k||
理論|n|||理:り:o/論:ろん:o||
受かる|v5r vi|||受:う:k/か/る||
サボる|v5r vt vi|col||||
登校|n vs vi|||登:とう:o/校:こう:o||
新入生|n|||新:しん:o/入:にゅう:o/生:せい:o||
教科|n|||教:きょう:o/科:か:o||
手本|n|||手:て:k/本:ほん:o||
酸|n|||酸:さん:o||
実践|n vs vt|||実:じっ:os/践:せん:o||
原子|n||physics chem|原:げん:o/子:し:o||
学説|n|||学:がく:o/説:せつ:o||
論理|n|||論:ろん:o/理:り:o||
分子|n||chem|分:ぶん:o/子:し:o||
元素|n||chem|元:げん:o/素:そ:o||
反射|n vs vt vi||physics|反:はん:o/射:しゃ:o||
修士|n|||修:しゅう:o/士:し:o||
和文|n|||和:わ:o/文:ぶん:o||
解釈|n vs vt|||解:かい:o/釈:しゃく:o||
分野|n|||分:ぶん:o/野:や:o||
カンニング|n vs vi|||||eng:cunning
上達|n vs vi vt|||上:じょう:o/達:たつ:o||
諺|n|uk||諺:ことわざ:k||
分析|n vs vt|||分:ぶん:o/析:せき:o||
課題|n|||課:か:o/題:だい:o||
指導|n vs vt|||指:し:o/導:どう:o||
物体|n|||物:ぶっ:os/体:たい:o||
望遠鏡|n|||望:ぼう:o/遠:えん:o/鏡:きょう:o||
定義|n vs vt|||定:てい:o/義:ぎ:o||
法則|n|||法:ほう:o/則:そく:o||
演習|n vs vt vi|||演:えん:o/習:しゅう:o||
学力|n|||学:がく:o/力:りょく:o||
学会|n|||学:がっ:os/会:かい:o||
期末試験|n|||期:き:o/末:まつ:o/試:し:o/験:けん:o||
休講|n vs vi|||休:きゅう:o/講:こう:o||
教育実習|n|||教:きょう:o/育:いく:o/実:じっ:os/習:しゅう:o||
教員|n|||教:きょう:o/員:いん:o||
教師|n|||教:きょう:o/師:し:o||
講師|n|||講:こう:o/師:し:o||
国語|n|||国:こく:o/語:ご:o||
国立大学|n|||国:こく:o/立:りつ:o/大:だい:o/学:がく:o||
在学中|n adv|||在:ざい:o/学:がく:o/中:ちゅう:o||
参考書|n|||参:さん:o/考:こう:o/書:しょ:o||
参考文献|n|||参:さん:o/考:こう:o/文:ぶん:o/献:けん:o||
自然科学|n|||自:し:o/然:ぜん:o/科:か:o/学:がく:o||
社会科学|n|||社:しゃ:o/会:かい:o/科:か:o/学:がく:o||
私立大学|n|||私:し:o/立:りつ:o/大:だい:o/学:がく:o||
進学|n vs vi|||進:しん:o/学:がく:o||
人文科学|n|||人:じん:o/文:ぶん:o/科:か:o/学:がく:o||
生徒|n|||生:せい:o/徒:と:o||
説|n n-suf|||説:せつ:o||
ゼミ|n|||||
妥当|adj-na n vs vi|||妥:だ:o/当:とう:o||
中間試験|n|||中:ちゅう:o/間:かん:o/試:し:o/験:けん:o||
筆記試験|n|||筆:ひっ:os/記:き:o/試:し:o/験:けん:o||
物理学|n|||物:ぶつ:o/理:り:o/学:がく:o||
文学|n|||文:ぶん:o/学:がく:o||
文学部|n|||文:ぶん:o/学:がく:o/部:ぶ:o||
自習|n vs vt vi|||自:じ:o/習:しゅう:o||
まとめる|v1 vt|uk||||
学生|n|||学:がく:o/生:せい:o||
留学生|n|||留:りゅう:o/学:がく:o/生:せい:o||
先生|n|||先:せん:o/生:せい:o||
大学|n|||大:だい:o/学:がく:o||
教室|n|||教:きょう:o/室:しつ:o||
クラス|n|||||
授業|n vs vi|||授:じゅ:o/業:ぎょう:o||
宿題|n|||宿:しゅく:o/題:だい:o||
勉強|n vs vt vi|||勉:べん:o/強:きょう:o||
練習|n vs vt|||練:れん:o/習:しゅう:o||
質問|n vs vt vi adj-no|||質:しつ:o/問:もん:o||
答え|n|||答:こた:k/え||
問題|n|||問:もん:o/題:だい:o||
テスト|n vs vt|||||
英語|n|||英:えい:o/語:ご:o||
漢字|n|||漢:かん:o/字:じ:o||
平仮名|n|uk||平:ひら:k/仮:が:or/名:な:k||
片仮名|n|uk||片:かた:k/仮:か:o/名:な:k||
意味|n vs vt|||意:い:o/味:み:o||
文章|n|||文:ぶん:o/章:しょう:o||
作文|n vs vi|||作:さく:o/文:ぶん:o||
辞書|n|||辞:じ:o/書:しょ:o||
字引|n|||字:じ:o/引:びき:kr||
本|n|||本:ほん:o||
ノート|n vt|||||
ページ|n ctr|uk||||
鉛筆|n|||鉛:えん:o/筆:ぴつ:op||
ペン|n|||||
ボールペン|n|||||eng:ball pen
万年筆|n|||万:まん:o/年:ねん:o/筆:ひつ:o||
医学|n|||医:い:o/学:がく:o||
数学|n|||数:すう:o/学:がく:o||
地理|n|||地:ち:o/理:り:o||
歴史|n|||歴:れき:o/史:し:o||
文法|n|||文:ぶん:o/法:ぽう:op||
発音|n vs vt|||発:はつ:o/音:おん:o||
字|n|||字:じ:o||
試験|n vs vt|||試:し:o/験:けん:o||
予習|n vs vt|||予:よ:o/習:しゅう:o||
説明|n vs vt|||説:せつ:o/明:めい:o||
辞典|n|||辞:じ:o/典:てん:o||
テキスト|n|||||
消しゴム|n|||消:け:k/し/ゴ/ム||
小学校|n|||小:しょう:o/学:がっ:os/校:こう:o||
中学校|n|||中:ちゅう:o/学:がっ:os/校:こう:o||
高校|n|||高:こう:o/校:こう:o||
高校生|n|||高:こう:o/校:こう:o/生:せい:o||
大学生|n|||大:だい:o/学:がく:o/生:せい:o||
校長|n|||校:こう:o/長:ちょう:o||
入学|n vs vi|||入:にゅう:o/学:がく:o||
教育|n vs vt|||教:きょう:o/育:いく:o||
講堂|n|||講:こう:o/堂:どう:o||
研究室|n|||研:けん:o/究:きゅう:o/室:しつ:o||
専門|n|||専:せん:o/門:もん:o||
習う|v5u vt|||習:なら:k/う||
教える|v1 vt|||教:おし:k/え/る||
覚える|v1 vt|||覚:おぼ:k/え/る||
忘れる|v1 vt|||忘:わす:k/れ/る||
読む|v5m vt|||読:よ:k/む||
書く|v5k vt|||書:か:k/く||
分かる|v5r vi|uk||分:わ:k/か/る||
知る|v5r vt|||知:し:k/る||
調べる|v1 vt|||調:しら:k/べ/る||
考える|v1 vt|||考:かんが:k/え/る||
間違える|v1 vt|||間:ま:k/違:ちが:k/え/る||
日本語|n|||?||
出席|n vs vi|||出:しゅっ:os/席:せき:o|欠席|
レポート|n vs vt|||||
法律|n|||法:ほう:o/律:りつ:o||
政府|n|||政:せい:o/府:ふ:o||
選挙|n vs vt|||選:せん:o/挙:きょ:o||
事件|n|||事:じ:o/件:けん:o||
犯人|n|||犯:はん:o/人:にん:o||
権利|n|||権:けん:o/利:り:o||
義務|n|||義:ぎ:o/務:む:o||
人口|n|||人:じん:o/口:こう:o||
影響|n vs vi|||影:えい:o/響:きょう:o||
原因|n vs vi|||原:げん:o/因:いん:o||
解決|n vs vt vi|||解:かい:o/決:けつ:o||
平等|n adj-na adj-no|||平:びょう:o/等:どう:or||
習慣|n|||習:しゅう:o/慣:かん:o||
伝統|n|||伝:でん:o/統:とう:o||
禁止|n vs vt|||禁:きん:o/止:し:o||
大統領|n|||大:だい:o/統:とう:o/領:りょう:o||
演説|n vs vi|||演:えん:o/説:ぜつ:or||
敵|n|||敵:てき:o|味方|
平和|n adj-na|||平:へい:o/和:わ:o||
国民|n|||国:こく:o/民:みん:o||
戦う|v5u vi|||戦:たたか:k/う||
奪う|v5u vt|||奪:うば:k/う||
殺す|v5s vt|||殺:ころ:k/す||
議長|n|||議:ぎ:o/長:ちょう:o||
罪|n adj-na adj-no|||罪:つみ:k||
首相|n|||首:しゅ:o/相:しょう:o||
犯罪|n|||犯:はん:o/罪:ざい:o||
王|n n-suf|||王:おう:o||
逮捕|n vs vt|||逮:たい:o/捕:ほ:o||
州|n n-suf|||州:しゅう:o||
独立|n vs vi|||独:どく:o/立:りつ:o||
銃|n|||銃:じゅう:o||
強盗|n|||強:ごう:o/盗:とう:o||
公平|adj-na|||公:こう:o/平:へい:o||
世の中|exp n|||世:よ:k/の/中:なか:k||
法|n n-suf|||法:ほう:o||
訴える|v1 vt|||訴:うった:k/え/る||
宗教|n|||宗:しゅう:o/教:きょう:o||
戦い|n|||戦:たたか:k/い||
殴る|v5r vt|||殴:なぐ:k/る||
世間|n|||世:せ:o/間:けん:o||
投票|n vs vi|||投:とう:o/票:ひょう:o||
軍隊|n|||軍:ぐん:o/隊:たい:o||
撃つ|v5t vt|||撃:う:k/つ||
女王|n|||女:じょ:o/王:おう:o||
制度|n|||制:せい:o/度:ど:o||
首都|n|||首:しゅ:o/都:と:o||
国家|n|||国:こっ:os/家:か:o||
軍|n|||軍:ぐん:o||
国会|n|||国:こっ:os/会:かい:o||
制限|n vs vt|||制:せい:o/限:げん:o||
住民|n|||住:じゅう:o/民:みん:o||
抵抗|n vs vi|||抵:てい:o/抗:こう:o||
信仰|n vs vt|||信:しん:o/仰:こう:o||
火災|n|||火:か:o/災:さい:o||
規制|n vs vt|||規:き:o/制:せい:o||
救助|n vs vt|||救:きゅう:o/助:じょ:o||
王子|n|||王:おう:o/子:じ:or||
知事|n|||知:ち:o/事:じ:o||
刑事|n|||刑:けい:o/事:じ:o||
正式|adj-na adj-no n|||正:せい:o/式:しき:o||
相続|n vs vt|||相:そう:o/続:ぞく:o||
降伏|n vs vi|||降:こう:o/伏:ふく:o||
違反|n vs vi|||違:い:o/反:はん:o||
票|n n-suf ctr|||票:ひょう:o||
差別|n vs vt|||差:さ:o/別:べつ:o||
候補|n|||候:こう:o/補:ほ:o||
発射|n vs vt|||発:はっ:os/射:しゃ:o||
外交|n|||外:がい:o/交:こう:o||
刀|n|||刀:かたな:k||
国王|n|||国:こく:o/王:おう:o||
集会|n vs vi|||集:しゅう:o/会:かい:o||
改正|n vs vt adj-no|||改:かい:o/正:せい:o||
政党|n|||政:せい:o/党:とう:o||
王女|n|||王:おう:o/女:じょ:o||
総理大臣|n|||総:そう:o/理:り:o/大:だい:o/臣:じん:o||
可決|n vs vt|||可:か:o/決:けつ:o||
判事|n|||判:はん:o/事:じ:o||
身分|n|||身:み:k/分:ぶん:o||
公衆|n adj-no|||公:こう:o/衆:しゅう:o||
盗難|n|||盗:とう:o/難:なん:o||
欧米|n|||欧:おう:o/米:べい:o||
基地|n|||基:き:o/地:ち:o||
サイレン|n adj-no|||||
兵士|n|||兵:へい:o/士:し:o||
証拠|n|||証:しょう:o/拠:こ:o||
犯す|v5s vt|||犯:おか:k/す||
支持|n vs vt|||支:し:o/持:じ:o||
廃止|n vs vt|||廃:はい:o/止:し:o||
襲う|v5u vt|||襲:おそ:k/う||
危機|n|||危:き:o/機:き:o||
政策|n|||政:せい:o/策:さく:o||
法案|n|||法:ほう:o/案:あん:o||
破壊|n vs vt vi|||破:は:o/壊:かい:o||
緊急|n adj-no adj-na|||緊:きん:o/急:きゅう:o||
暴力|n|||暴:ぼう:o/力:りょく:o||
英雄|n|||英:えい:o/雄:ゆう:o||
権力|n adj-no|||権:けん:o/力:りょく:o||
名誉|n adj-na|||名:めい:o/誉:よ:o||
判決|n vs vt|||判:はん:o/決:けつ:o||
牧師|n adj-no|||牧:ぼく:o/師:し:o||
偏見|n|||偏:へん:o/見:けん:o||
革命|n|||革:かく:o/命:めい:o||
人民|n|||人:じん:o/民:みん:o||
禁じる|v1 vt|||禁:きん:o/じ/る||
階級|n|||階:かい:o/級:きゅう:o||
移民|n vs vi|||移:い:o/民:みん:o||
矢|n|||矢:や:k||
改革|n vs vt|||改:かい:o/革:かく:o||
死刑|n|||死:し:o/刑:けい:o||
民族|n|||民:みん:o/族:ぞく:o||
慣習|n|||慣:かん:o/習:しゅう:o||
植民地|n|||植:しょく:o/民:みん:o/地:ち:o||
脅す|v5s vt|||脅:おど:k/す||
正義|n|||正:せい:o/義:ぎ:o||
反乱|n vs vi|||反:はん:o/乱:らん:o||
白状|n vs vt|||白:はく:o/状:じょう:o||
内閣|n|||内:ない:o/閣:かく:o||
警戒|n vs vt|||警:けい:o/戒:かい:o||
征服|n vs vt|||征:せい:o/服:ふく:o||
当選|n vs vi|||当:とう:o/選:せん:o|落選|
追跡|n vs vt adj-no|||追:つい:o/跡:せき:o||
不当|adj-na n|||不:ふ:o/当:とう:o||
特権|n adj-no|||特:とっ:os/権:けん:o||
条約|n|||条:じょう:o/約:やく:o||
武装|n vs vi|||武:ぶ:o/装:そう:o||
逃亡|n vs vi|||逃:とう:o/亡:ぼう:o||
協定|n vs|||協:きょう:o/定:てい:o||
宣言|n vs vt|||宣:せん:o/言:げん:o||
捜索|n vs vt|||捜:そう:o/索:さく:o||
訴訟|n vs vi|||訴:そ:o/訟:しょう:o||
秩序|n|||秩:ちつ:o/序:じょ:o||
逃走|n vs vi adj-no|||逃:とう:o/走:そう:o||
侵略|n vs vt vi|||侵:しん:o/略:りゃく:o||
樹立|n vs vt vi|||樹:じゅ:o/立:りつ:o||
移住|n vs vi|||移:い:o/住:じゅう:o||
滅ぼす|v5s vt|||滅:ほろ:k/ぼ/す||
奉仕|n vs vi|||奉:ほう:o/仕:し:o||
捕虜|n|||捕:ほ:o/虜:りょ:o||
弓|n|||弓:ゆみ:k||
詐欺|n|||詐:さ:o/欺:ぎ:o||
領土|n|||領:りょう:o/土:ど:o||
人質|n|||人:ひと:k/質:じち:or||
議案|n|||議:ぎ:o/案:あん:o||
会談|n vs vi|||会:かい:o/談:だん:o||
背く|v5k vi|||背:そむ:k/く||
強制|n vs vt|||強:きょう:o/制:せい:o||
中立|n|||中:ちゅう:o/立:りつ:o||
侵す|v5s vt|||侵:おか:k/す||
武力|n|||武:ぶ:o/力:りょく:o||
原爆|n|||原:げん:o/爆:ばく:o||
皇居|n|||皇:こう:o/居:きょ:o||
侍|n|||侍:さむらい:k||
棄権|n vs vt|||棄:き:o/権:けん:o||
全滅|n vs vt vi|||全:ぜん:o/滅:めつ:o||
失脚|n vs vi|||失:しっ:os/脚:きゃく:o||
反撃|n vs vi|||反:はん:o/撃:げき:o||
抗争|n vs vi|||抗:こう:o/争:そう:o||
指令|n vs vt|||指:し:o/令:れい:o||
略奪|n vs vt|||略:りゃく:o/奪:だつ:o||
国交|n|||国:こっ:os/交:こう:o||
潜入|n vs vi|||潜:せん:o/入:にゅう:o||
捕まる|v5r vi|||捕:つか:k/ま/る||
攻撃|n vs vt|||攻:こう:o/撃:げき:o|守備|
抗議|n vs vt vi adj-no|||抗:こう:o/議:ぎ:o||
殺人|n vs vt vi|||殺:さつ:o/人:じん:o||
支配|n vs vt|||支:し:o/配:はい:o||
武器|n|||武:ぶ:o/器:き:o||
団体|n|||団:だん:o/体:たい:o||
議会|n|||議:ぎ:o/会:かい:o||
証言|n vs vt|||証:しょう:o/言:げん:o||
大衆|n adj-no|||大:たい:o/衆:しゅう:o||
文明|n|||文:ぶん:o/明:めい:o||
世論|n|||世:よ:k/論:ろん:o||
解放|n vs vt|||解:かい:o/放:ほう:o||
暴動|n|||暴:ぼう:o/動:どう:o||
不正|n adj-na adj-no|||不:ふ:o/正:せい:o||
国境|n|||国:こっ:os/境:きょう:o||
爆弾|n|||爆:ばく:o/弾:だん:o||
党|n n-suf|||党:とう:o||
大臣|n|||大:だい:o/臣:じん:o||
デモ|n|||||
旗|n|||旗:はた:k||
権威|n|||権:けん:o/威:い:o||
紛争|n vs vi|||紛:ふん:o/争:そう:o||
儀式|n|||儀:ぎ:o/式:しき:o||
福祉|n|||福:ふく:o/祉:し:o||
法廷|n|||法:ほう:o/廷:てい:o||
遭う|v5u vi|||遭:あ:k/う||
改める|v1 vt|||改:あらた:k/め/る||
欧州連合|n|||欧:おう:o/州:しゅう:o/連:れん:o/合:ごう:o||
外交政策|n|||外:がい:o/交:こう:o/政:せい:o/策:さく:o||
外務省|n|||外:がい:o/務:む:o/省:しょう:o||
外務大臣|n|||外:がい:o/務:む:o/大:だい:o/臣:じん:o||
がけ崩れ|n|||が/け/崩:くず:k/れ||
河川|n|||河:か:o/川:せん:o||
貴族|n adj-no|||貴:き:o/族:ぞく:o||
救済|n vs vt|||救:きゅう:o/済:さい:o||
強化|n vs vt|||強:きょう:o/化:か:o||
憲法|n|||憲:けん:o/法:ぽう:op||
交通事故|n|||交:こう:o/通:つう:o/事:じ:o/故:こ:o||
強盗事件|n|||強:ごう:o/盗:とう:o/事:じ:o/件:けん:o||
国際連合|n|||国:こく:o/際:さい:o/連:れん:o/合:ごう:o||
国連|n|||国:こく:o/連:れん:o||
財政的|adj-na|||財:ざい:o/政:せい:o/的:てき:o||
再発防止|n|||再:さい:o/発:はつ:o/防:ぼう:o/止:し:o||
裁判|n vs vt adj-no|||裁:さい:o/判:ばん:o||
財務省|n|||財:ざい:o/務:む:o/省:しょう:o||
差し押さえる|v1 vt|||差:さ:o/し/押:お:k/さ/え/る||
定める|v1 vt|||定:さだ:k/め/る||
殺人事件|n|||殺:さつ:o/人:じん:o/事:じ:o/件:けん:o||
次年度|n|||次:じ:o/年:ねん:o/度:ど:o||
死亡事故|n|||死:し:o/亡:ぼう:o/事:じ:o/故:こ:o||
首脳|n|||首:しゅ:o/脳:のう:o||
庶民|n|||庶:しょ:o/民:みん:o||
選挙活動|n|||選:せん:o/挙:きょ:o/活:かつ:o/動:どう:o||
捜査|n vs vt adj-no|||捜:そう:o/査:さ:o||
地方公共団体|n|||地:ち:o/方:ほう:o/公:こう:o/共:きょう:o/団:だん:o/体:たい:o||
駐車違反|n|||駐:ちゅう:o/車:しゃ:o/違:い:o/反:はん:o||
天皇|n|||?||
統一|n vs vt|||統:とう:o/一:いつ:o||
土砂崩れ|n|||土:ど:o/砂:しゃ:o/崩:くず:k/れ||
取り押さえる|v1 vt|||取:と:k/り/押:お:k/さ/え/る||
取り組み|n|||取:と:k/り/組:く:k/み||
取り締まる|v5r vt|||取:と:k/り/締:し:k/ま/る||
内閣総理大臣|n|||内:ない:o/閣:かく:o/総:そう:o/理:り:o/大:だい:o/臣:じん:o||
ねらう|v5u vt|||||
はんらん|n vs vi|||||
被災者|n|||被:ひ:o/災:さい:o/者:しゃ:o||
被災地|n|||被:ひ:o/災:さい:o/地:ち:o||
非常に|adv|||非:ひ:o/常:じょう:o/に||
一人暮らし|n vs|||一:ひと:k/人:り:k/暮:ぐ:kr/ら/し||
避難|n vs vi|||避:ひ:o/難:なん:o||
武士|n|||武:ぶ:o/士:し:o||
復旧|n vs vt vi|||復:ふっ:os/旧:きゅう:o||
保険金|n|||保:ほ:o/険:けん:o/金:きん:o||
滅びる|v1 vi|||滅:ほろ:k/び/る||
野党|n|||野:や:o/党:とう:o||
行方|n|||?||
予算案|n|||予:よ:o/算:さん:o/案:あん:o||
与党|n|||与:よ:o/党:とう:o||
確保|n vs vt|||確:かく:o/保:ほ:o||
スピード違反|n|||ス/ピ/ー/ド/違:い:o/反:はん:o||
警察|n|||警:けい:o/察:さつ:o||
火事|n|||火:か:o/事:じ:o||
事故|n|||事:じ:o/故:こ:o||
戦争|n vs vi|||戦:せん:o/争:そう:o||
政治|n|||政:せい:o/治:じ:o||
社会|n|||社:しゃ:o/会:かい:o||
市民|n|||市:し:o/民:みん:o||
市|n n-suf|||市:し:o||
国際|adj-no n|||国:こく:o/際:さい:o||
世界|n|||世:せ:o/界:かい:o||
アジア|n|uk||||
アメリカ|n|uk||||
アフリカ|n|uk||||
西洋|n|||西:せい:o/洋:よう:o||
規則|n|||規:き:o/則:そく:o||
都|n|||都:と:o||
盗む|v5m vt|||盗:ぬす:k/む||
環境|n|||環:かん:o/境:きょう:o||
地震|n|||地:じ:o/震:しん:o||
洪水|n|||洪:こう:o/水:ずい:or||
気候|n|||気:き:o/候:こう:o||
湿度|n|||湿:しつ:o/度:ど:o||
資源|n|||資:し:o/源:げん:o||
汚染|n vs vt vi|||汚:お:o/染:せん:o||
自然|n|||自:し:o/然:ぜん:o||
砂漠|n|||砂:さ:o/漠:ばく:o||
枯れる|v1 vi|||枯:か:k/れ/る||
育てる|v1 vt|||育:そだ:k/て/る||
絶滅|n vs vi|||絶:ぜつ:o/滅:めつ:o||
景色|n|||?||
津波|n|||津:つ:k/波:なみ:k||
太陽|n|||太:たい:o/陽:よう:o||
地球|n|||地:ち:o/球:きゅう:o||
丘|n|||丘:おか:k||
嵐|n|||嵐:あらし:k||
馬|n|||馬:うま:k||
成長|n vs vi|||成:せい:o/長:ちょう:o||
飼う|v5u vt|||飼:か:k/う||
光景|n|||光:こう:o/景:けい:o||
天候|n|||天:てん:o/候:こう:o||
沈む|v5m vi|||沈:しず:k/む||
植物|n|||植:しょく:o/物:ぶつ:o||
氷|n|||氷:こおり:k||
種|n|||種:たね:k||
桜|n|||桜:さくら:k||
牛|n|||牛:うし:k||
宇宙|n|||宇:う:o/宙:ちゅう:o||
霧|n|||霧:きり:k||
頂上|n adj-no|||頂:ちょう:o/上:じょう:o||
岩|n|||岩:いわ:k||
吠える|v1 vi|||吠:ほ:k/え/る||
煙|n|||煙:けむり:k||
餌|n|||餌:えさ:k||
芝生|n|||?||
波|n|||波:なみ:k||
凍る|v5r vi|||凍:こお:k/る||
刈る|v5r vt|||刈:か:k/る||
猿|n|uk||猿:さる:k||
畑|n|||畑:はたけ:k||
陰|n|||陰:かげ:k||
作物|n|||作:さく:o/物:もつ:o||
雷|n|||雷:かみなり:k||
虎|n|||虎:とら:k||
収穫|n vs vt|||収:しゅう:o/穫:かく:o||
影|n|||影:かげ:k||
眺め|n|||眺:なが:k/め||
気温|n|||気:き:o/温:おん:o||
風景|n adj-no|||風:ふう:o/景:けい:o||
生える|v1 vi|||生:は:k/え/る||
保護|n vs vt|||保:ほ:o/護:ご:o||
香り|n|||香:かお:k/り||
巣|n|||巣:す:k||
象|n|||象:ぞう:o||
谷|n|||谷:たに:k||
地平線|n|||地:ち:o/平:へい:o/線:せん:o||
摘む|v5m vt|||摘:つ:k/む||
農業|n|||農:のう:o/業:ぎょう:o||
尾|n|||尾:お:k||
翼|n|||翼:つばさ:k||
大陸|n adj-no|||大:たい:o/陸:りく:o||
蚊|n|||蚊:か:k||
生き物|n|||生:い:k/き/物:もの:k||
霜|n|||霜:しも:k||
梅雨|n|||?||
炎|n|||炎:ほのお:k||
湿気|n|||湿:しっ:os/気:け:o||
衛星|n||astron|衛:えい:o/星:せい:o||
大気|n|||大:たい:o/気:き:o||
灰|n|||灰:はい:k||
陸|n|||陸:りく:o||
蒸し暑い|adj-i|||蒸:む:k/し/暑:あつ:k/い||
野|n|||野:の:k||
澄む|v5m vi|||澄:す:k/む||
予報|n vs vt|||予:よ:o/報:ほう:o||
湾|n n-suf|||湾:わん:o||
露|n|||露:つゆ:k||
梅|n|||梅:うめ:k||
貝|n|||貝:かい:k||
熱帯|n|||熱:ねっ:os/帯:たい:o||
蒔く|v5k vt|uk||蒔:ま:k/く||
殻|n|||殻:から:k||
地面|n|||地:じ:o/面:めん:o||
麓|n|||麓:ふもと:k||
温泉|n|||温:おん:o/泉:せん:o||
群れ|n|||群:む:k/れ||
照らす|v5s vt|||照:て:k/ら/す||
日差し|n|||日:ひ:k/差:ざ:or/し||
水平線|n|||水:すい:o/平:へい:o/線:せん:o||
日の出|n|||日:ひ:k/の/出:で:k|日の入り|
火山|n adj-no|||火:か:o/山:ざん:or||
虹|n|||虹:にじ:k||
吹雪|n|||?||
夕立|n|||夕:ゆう:k/立:だち:kr||
紅葉|n vs vi|||紅:こう:o/葉:よう:o||
牧場|n|||牧:ぼく:o/場:じょう:o||
水面|n|||水:すい:o/面:めん:o||
生存|n vs vi|||生:せい:o/存:ぞん:o||
静まる|v5r vi|||静:しず:k/ま/る||
照る|v5r vi|||照:て:k/る||
実る|v5r vi|||実:みの:k/る||
平野|n|||平:へい:o/野:や:o||
噴火|n vs vi|||噴:ふん:o/火:か:o||
竹|n|||竹:たけ:k||
茂る|v5r vi|||茂:しげ:k/る||
淡水|n adj-no|||淡:たん:o/水:すい:o||
快晴|n adj-no|||快:かい:o/晴:せい:o||
漁業|n|||漁:ぎょ:o/業:ぎょう:o||
流域|n|||流:りゅう:o/域:いき:o||
農場|n|||農:のう:o/場:じょう:o||
惑星|n|||惑:わく:o/星:せい:o||
栽培|n vs vt|||栽:さい:o/培:ばい:o||
昆虫|n adj-no|||昆:こん:o/虫:ちゅう:o||
崖|n|||崖:がけ:k||
浜辺|n|||浜:はま:k/辺:べ:k||
蝶|n|||蝶:ちょう:o||
野生|adj-no vi|||野:や:o/生:せい:o||
火星|n||astron|火:か:o/星:せい:o||
日向|n|||?||
檻|n|||檻:おり:k||
潮|n|||潮:しお:k||
氾濫|n vs vi|||氾:はん:o/濫:らん:o||
腐敗|n vs vi|||腐:ふ:o/敗:はい:o||
豊作|n|||豊:ほう:o/作:さく:o||
家畜|n|||家:か:o/畜:ちく:o||
斜面|n|||斜:しゃ:o/面:めん:o||
暴風|n|||暴:ぼう:o/風:ふう:o||
花びら|n|||花:はな:k/び/ら||
満月|n adj-no|||満:まん:o/月:げつ:o||
沼|n|||沼:ぬま:k||
凶作|n adj-no|||凶:きょう:o/作:さく:o||
天災|n|||天:てん:o/災:さい:o||
漁村|n|||漁:ぎょ:o/村:そん:o||
火花|n|||火:ひ:k/花:ばな:kr||
兎|n|uk||兎:うさぎ:k||
鼠|n|uk||鼠:ねずみ:k||
羽|n|||羽:はね:k||
実|n|||実:み:k||
穀物|n adj-no|||穀:こく:o/物:もつ:o||
泥|n|||泥:どろ:k||
農家|n|||農:のう:o/家:か:o||
災害|n|||災:さい:o/害:がい:o||
温暖|adj-na n|||温:おん:o/暖:だん:o||
農民|n adj-no|||農:のう:o/民:みん:o||
根|n|||根:ね:k||
天|n|||天:てん:o||
岸|n|||岸:きし:k||
獲物|n|||獲:え:k/物:もの:k||
明ける|v1 vt vi|||明:あ:k/け/る||
稲|n|||稲:いね:k||
植える|v1 vt|||植:う:k/え/る||
薄暗い|adj-i|||薄:うす:k/暗:ぐら:kr/い||
えさ|n|||||
沖|n|||沖:おき:k||
雄|n adj-no|uk||雄:おす:k||
及ぼす|v5s vt|||及:およ:k/ぼ/す||
開花|n vs vi|||開:かい:o/花:か:o||
回収|n vs vt|||回:かい:o/収:しゅう:o||
花粉|n|||花:か:o/粉:ふん:o||
環境破壊|n|||環:かん:o/境:きょう:o/破:は:o/壊:かい:o||
環境保護|n adj-no|||環:かん:o/境:きょう:o/保:ほ:o/護:ご:o||
危害|n|||危:き:o/害:がい:o||
気候変動|n|||気:き:o/候:こう:o/変:へん:o/動:どう:o||
茎|n|||茎:くき:k||
クマ|n|uk||||
暮れる|v1 vi|||暮:く:k/れ/る||
下水道|n|||下:げ:o/水:すい:o/道:どう:o||
公害|n|||公:こう:o/害:がい:o||
高気圧|n|||高:こう:o/気:き:o/圧:あつ:o||
凍える|v1 vi|||凍:こご:k/え/る||
砂漠化|n vs vi|||砂:さ:o/漠:ばく:o/化:か:o||
自然環境|n|||自:し:o/然:ぜん:o/環:かん:o/境:きょう:o||
自然保護|n|||自:し:o/然:ぜん:o/保:ほ:o/護:ご:o||
自然破壊|n|||自:し:o/然:ぜん:o/破:は:o/壊:かい:o||
地盤|n|||地:じ:o/盤:ばん:o||
深刻化|n vs vi|||深:しん:o/刻:こく:o/化:か:o||
森林|n adj-no|||森:しん:o/林:りん:o||
砂|n|||砂:すな:k||
整備|n vs vt|||整:せい:o/備:び:o||
大気汚染|n|||大:たい:o/気:き:o/汚:お:o/染:せん:o||
滝|n|||滝:たき:k||
地下水|n|||地:ち:o/下:か:o/水:すい:o||
地球温暖化|n|||地:ち:o/球:きゅう:o/温:おん:o/暖:だん:o/化:か:o||
つぼみ|n|||||
なだらか|adj-na|||||
二酸化炭素|n|||二:に:o/酸:さん:o/化:か:o/炭:たん:o/素:そ:o||
日本列島|n|||?||
鶏|n|||鶏:にわとり:k||
排出量|n|||排:はい:o/出:しゅつ:o/量:りょう:o||
発芽|n vs vi|||発:はつ:o/芽:が:o||
初霜|n|||初:はつ:k/霜:しも:k||
初雪|n|||初:はつ:k/雪:ゆき:k||
繁殖|n vs vi|||繁:はん:o/殖:しょく:o||
半島|n|||半:はん:o/島:とう:o||
ヒヨコ|n|uk||||
品種|n|||品:ひん:o/種:しゅ:o||
ふもと|n|||||
古新聞|n|||古:ふる:k/新:しん:o/聞:ぶん:o||
ペットボトル|n|uk||||
変動|n vs vi|||変:へん:o/動:どう:o||
盆地|n|||盆:ぼん:o/地:ち:o||
見誤る|v5r vt|||見:み:k/誤:あやま:k/る||
見下ろす|v5s vt|||見:み:k/下:お:k/ろ/す||
岬|n|||岬:みさき:k||
湖|n|||湖:みずうみ:k||
見分ける|v1 vt|||見:み:k/分:わ:k/け/る||
雌|n adj-no|uk||雌:めす:k||
有害|adj-na n|||有:ゆう:o/害:がい:o|無害|
リサイクル|n vs vt|||||
わく|n n-suf|||||
飼育|n vs vt|||飼:し:o/育:いく:o||
シーズン|n||sports|||
杉|n|||杉:すぎ:k||
まぶしい|adj-i|||||
山|n ctr|||山:やま:k||
川|n|||川:かわ:k||
海|n|||海:うみ:k||
空|n|||空:そら:k||
池|n|||池:いけ:k||
木|n|||木:き:k||
花|n|||花:はな:k||
雨|n|||雨:あめ:k||
雪|n|||雪:ゆき:k||
風|n|||風:かぜ:k||
天気|n|||天:てん:o/気:き:o||
曇り|n|||曇:くも:k/り||
晴れ|n adj-no|||晴:は:k/れ||
犬|n|||犬:いぬ:k||
猫|n|||猫:ねこ:k||
鳥|n|||鳥:とり:k||
動物|n|||動:どう:o/物:ぶつ:o||
ペット|n|||||
降る|v5r vi|||降:ふ:k/る||
晴れる|v1 vi|||晴:は:k/れ/る||
曇る|v5r vi|||曇:くも:k/る||
吹く|v5k vi vt|||吹:ふ:k/く||
咲く|v5k vi|||咲:さ:k/く||
飛ぶ|v5b vi|||飛:と:k/ぶ||
鳴く|v5k vi|||鳴:な:k/く||
月|n|||月:つき:k||
星|n|||星:ほし:k||
雲|n|||雲:くも:k||
空気|n|||空:くう:o/気:き:o||
森|n|||森:もり:k||
林|n|||林:はやし:k||
葉|n|||葉:は:k||
枝|n|||枝:えだ:k||
草|n|||草:くさ:k||
石|n|||石:いし:k||
島|n|||島:しま:k||
海岸|n|||海:かい:o/岸:がん:o||
火|n|||火:ひ:k||
光|n|||光:ひかり:k||
小鳥|n|||小:こ:k/鳥:とり:k||
虫|n|||虫:むし:k||
台風|n|||台:たい:o/風:ふう:o||
天気予報|n|||天:てん:o/気:き:o/予:よ:o/報:ほう:o||
花見|n vs|||花:はな:k/見:み:k||
光る|v5r vi|||光:ひか:k/る||
止む|v5m vi|||止:や:k/む||
冷える|v1 vi|||冷:ひ:k/え/る||
沸く|v5k vi|||沸:わ:k/く||
揺れる|v1 vi|||揺:ゆ:k/れ/る||
渋滞|n vs vi|||渋:じゅう:o/滞:たい:o||
往復|n vs vi|||往:おう:o/復:ふく:o||
乗り換える|v1 vt|||乗:の:k/り/換:か:k/え/る||
予約|n vs vt|||予:よ:o/約:やく:o||
到着|n vs vi|||到:とう:o/着:ちゃく:o||
出発|n vs vi|||出:しゅっ:os/発:ぱつ:op||
運賃|n|||運:うん:o/賃:ちん:o||
荷物|n|||荷:に:k/物:もつ:o||
観光|n vs vt|||観:かん:o/光:こう:o||
迷う|v5u vi|||迷:まよ:k/う||
混雑|n vs vi|||混:こん:o/雑:ざつ:o||
免許|n vs vt|||免:めん:o/許:きょ:o||
滞在|n vs vi|||滞:たい:o/在:ざい:o||
交差点|n|||交:こう:o/差:さ:o/点:てん:o||
両替|n vs vt|||両:りょう:o/替:がえ:kr||
列車|n|||列:れっ:os/車:しゃ:o||
道路|n|||道:どう:o/路:ろ:o||
訪問|n vs vt adj-no|||訪:ほう:o/問:もん:o||
海外|n adj-no|||海:かい:o/外:がい:o||
旅|n|||旅:たび:k||
乗客|n|||乗:じょう:o/客:きゃく:o||
行き|n|||行:ゆ:k/き||
乗せる|v1 vt|||乗:の:k/せ/る||
便|n n-suf|||便:びん:o||
横断|n vs vi vt|||横:おう:o/断:だん:o||
見送り|n|||見:み:k/送:おく:k/り||
横切る|v5r vt|||横:よこ:k/切:ぎ:k/る||
航海|n vs vi|||航:こう:o/海:かい:o||
駐車|n vs vi|||駐:ちゅう:o/車:しゃ:o||
衝突|n vs vi|||衝:しょう:o/突:とつ:o||
通り過ぎる|v1 vi|||通:とお:k/り/過:す:k/ぎ/る||
信号|n vs vi|||信:しん:o/号:ごう:o||
鉄道|n|||鉄:てつ:o/道:どう:o||
ぶつかる|v5r vi|||||
座席|n|||座:ざ:o/席:せき:o||
経由|n vs vi|||経:けい:o/由:ゆ:o||
上京|n vs vi|||上:じょう:o/京:きょう:o||
停留所|n|||停:てい:o/留:りゅう:o/所:じょ:or||
歩道|n|||歩:ほ:o/道:どう:o||
通行|n vs vi|||通:つう:o/行:こう:o||
すれ違う|v5u vi|||す/れ/違:ちが:k/う||
下り|n|||下:くだ:k/り||
見送る|v5r vt|||見:み:k/送:おく:k/る||
時速|n|||時:じ:o/速:そく:o||
輸送|n vs vt|||輸:ゆ:o/送:そう:o||
脱線|n vs vi|||脱:だっ:os/線:せん:o||
乗り換え|n vs vi|||乗:の:k/り/換:か:k/え||
運河|n|||運:うん:o/河:が:or||
出迎え|n|||出:で:k/迎:むか:k/え||
来日|n vs vi|||来:らい:o/日:にち:o||
加速|n vs vt vi|||加:か:o/速:そく:o|減速|
片道|n adj-no|||片:かた:k/道:みち:k||
終点|n|||終:しゅう:o/点:てん:o||
線路|n|||線:せん:o/路:ろ:o||
日帰り|n vs vi|||日:ひ:k/帰:がえ:kr/り||
開通|n vs vi|||開:かい:o/通:つう:o||
立ち寄る|v5r vi|||立:た:k/ち/寄:よ:k/る||
乗り込む|v5m vi|||乗:の:k/り/込:こ:k/む||
始発|n|||始:し:o/発:はつ:o||
徒歩|n adj-no|||徒:と:o/歩:ほ:o||
探検|n vs vt|||探:たん:o/検:けん:o||
時刻表|n|||時:じ:o/刻:こく:o/表:ひょう:o||
荷|n|||荷:に:k||
沈没|n vs vi|||沈:ちん:o/没:ぼつ:o||
赴く|v5k vi|||赴:おもむ:k/く||
移動|n vs vt vi|||移:い:o/動:どう:o||
速度|n|||速:そく:o/度:ど:o||
通過|n vs vi|||通:つう:o/過:か:o||
着陸|n vs vi|||着:ちゃく:o/陸:りく:o||
宿泊|n vs vi|||宿:しゅく:o/泊:はく:o||
発車|n vs vi|||発:はっ:os/車:しゃ:o|停車|
大通り|n|||大:おお:k/通:どお:k/り||
回数券|n|||回:かい:o/数:すう:o/券:けん:o||
下車|n vs vi|||下:げ:o/車:しゃ:o|乗車|
航空券|n|||航:こう:o/空:くう:o/券:けん:o||
高速バス|n|||高:こう:o/速:そく:o/バ/ス||
交通機関|n|||交:こう:o/通:つう:o/機:き:o/関:かん:o||
指定|n vs vt|||指:し:o/定:てい:o||
乗車|n vs vi|||乗:じょう:o/車:しゃ:o|下車,降車|
税関|n|||税:ぜい:o/関:かん:o||
発つ|v5t vi|||発:た:k/つ||
団体競技|n|||団:だん:o/体:たい:o/競:きょう:o/技:ぎ:o||
団体旅行|n|||団:だん:o/体:たい:o/旅:りょ:o/行:こう:o||
定員|n|||定:てい:o/員:いん:o||
停車|n vs vi|||停:てい:o/車:しゃ:o|発車|
出迎える|v1 vt|||出:で:k/迎:むか:k/え/る||
都心|n|||都:と:o/心:しん:o||
日程|n|||日:にっ:os/程:てい:o||
売店|n|||売:ばい:o/店:てん:o||
パスポート|n|||||
広場|n|||広:ひろ:k/場:ば:k||
踏切|n|||踏:ふみ:k/切:きり:k||
プラン|n|||||
別荘|n|||別:べっ:os/荘:そう:o||
ホーム|n|||||
待ち合わせる|v1 vt vi|||待:ま:k/ち/合:あ:k/わ/せ/る||
回る|v5r vi|||回:まわ:k/る||
名所|n|||名:めい:o/所:しょ:o||
巡る|v5r vi vt|||巡:めぐ:k/る||
免税店|n|||免:めん:o/税:ぜい:o/店:てん:o||
モノレール|n|||||
ラッシュアワー|n|||||
駅|n|||駅:えき:o||
電車|n|||電:でん:o/車:しゃ:o||
地下鉄|n|||地:ち:o/下:か:o/鉄:てつ:o||
バス|n|||||
タクシー|n|||||
車|n|||車:くるま:k||
自動車|n|||自:じ:o/動:どう:o/車:しゃ:o||
自転車|n|||自:じ:o/転:てん:o/車:しゃ:o||
飛行機|n|||飛:ひ:o/行:こう:o/機:き:o||
オートバイ|n|||||eng:auto-bi(cycle)
汽車|n|||汽:き:o/車:しゃ:o||
舟|n|||舟:ふね:k||
乗り物|n|||乗:の:k/り/物:もの:k||
道|n|||道:みち:k||
通り|n|||通:とお:k/り||
橋|n|||橋:はし:k||
角|n|||角:かど:k||
坂|n|||坂:さか:k||
切符|n|||?||
地図|n|||地:ち:o/図:ず:o||
旅行|n vs vi|||旅:りょ:o/行:こう:o||
エレベーター|n|||||
エスカレーター|n|||||
空港|n|||空:くう:o/港:こう:o||
飛行場|n|||飛:ひ:o/行:こう:o/場:じょう:o||
港|n|||港:みなと:k||
駐車場|n|||駐:ちゅう:o/車:しゃ:o/場:じょう:o||
急行|n vs adj-no vi|||急:きゅう:o/行:こう:o|緩行|
特急|n|||特:とっ:os/急:きゅう:o||
運転|n vs vt vi|||運:うん:o/転:てん:o||
運転手|n|||運:うん:o/転:てん:o/手:しゅ:o||
ガソリン|n|||||
ガソリンスタンド|n|||||eng:gasoline stand
交通|n vs|||交:こう:o/通:つう:o||
案内|n vs vt|||案:あん:o/内:ない:o||
見物|n vs vt|||見:けん:o/物:ぶつ:o||
帰り|n|||帰:かえ:k/り||
行く|v5k-s vi|||行:い:k/く||
来る|vk vi|||来:く:k/る||
帰る|v5r vi|||帰:かえ:k/る||
出かける|v1 vi|||出:で:k/か/け/る||
乗る|v5r vi|||乗:の:k/る||
降りる|v1 vi|||降:お:k/り/る||
着く|v5k vi|||着:つ:k/く||
曲がる|v5r vi|||曲:ま:k/が/る||
渡る|v5r vi|||渡:わた:k/る||
歩く|v5k vi|||歩:ある:k/く||
走る|v5r vi|||走:はし:k/る||
止まる|v5r vi|||止:と:k/ま/る||
通る|v5r vi|||通:とお:k/る||
通う|v5u vi|||通:かよ:k/う||
泊まる|v5r vi|||泊:と:k/ま/る||
遅れる|v1 vi|||遅:おく:k/れ/る||
急ぐ|v5g vi vt|||急:いそ:k/ぐ||
間に合う|v5u vi|||間:ま:k/に/合:あ:k/う||
戻る|v5r vi|||戻:もど:k/る||
寄る|v5r vi|||寄:よ:k/る||
進む|v5m vi|||進:すす:k/む||
家賃|n|||家:や:k/賃:ちん:o||
引っ越す|v5s vi|||引:ひ:k/っ/越:こ:k/す||
片付ける|v1 vt|||片:かた:k/付:づ:k/け/る||
家事|n|||家:か:o/事:じ:o||
近所|n adj-no|||近:きん:o/所:じょ:or||
生ごみ|n|||生:なま:k/ご/み||
家具|n|||家:か:o/具:ぐ:o||
沸かす|v5s vt|||沸:わ:k/か/す||
冷ます|v5s vt|||冷:さ:k/ま/す||
賞味期限|n|||賞:しょう:o/味:み:o/期:き:o/限:げん:o||
買い物|n vs vi|||買:か:k/い/物:もの:k||
停電|n vs vi|||停:てい:o/電:でん:o||
留守|n vs vt vi adj-no|||留:る:o/守:す:o||
掃除機|n|||掃:そう:o/除:じ:o/機:き:o||
暮らす|v5s vi vt|||暮:く:k/ら/す||
過ごす|v5s vt|||過:す:k/ご/す||
外出|n vs vi|||外:がい:o/出:しゅつ:o||
帰宅|n vs vi|||帰:き:o/宅:たく:o||
騒音|n|||騒:そう:o/音:おん:o||
明かり|n|||明:あ:k/か/り||
禁煙|n vs vi|||禁:きん:o/煙:えん:o||
暮らし|n n-suf|||暮:く:k/ら/し||
快適|adj-na n|||快:かい:o/適:てき:o||
埃|n|uk||埃:ほこり:k||
毛布|n|||毛:もう:o/布:ふ:o||
書斎|n|||書:しょ:o/斎:さい:o||
居眠り|n vs vi|||居:い:k/眠:ねむ:k/り||
清潔|adj-na n|||清:せい:o/潔:けつ:o||
汚す|v5s vt|||汚:よご:k/す||
整理|n vs vt|||整:せい:o/理:り:o||
暖まる|v5r vi|||暖:あたた:k/ま/る||
畳む|v5m vt|uk||畳:たた:k/む||
覚める|v1 vi|||覚:さ:k/め/る||
乾かす|v5s vt|||乾:かわ:k/か/す||
掃く|v5k vt|||掃:は:k/く||
洗剤|n|||洗:せん:o/剤:ざい:o||
騒がしい|adj-i|||騒:さわ:k/が/し/い||
一休み|n vs vi|||一:ひと:k/休:やす:k/み||
剃る|v5r vt|||剃:そ:k/る||
手入れ|n vs vt|||手:て:k/入:い:k/れ||
枕|n n-suf|||枕:まくら:k||
散らかる|v5r vi|||散:ち:k/ら/か/る||
引っ越し|n vs vi|||引:ひ:k/っ/越:こ:k/し||
干す|v5s vt|||干:ほ:k/す||
昼寝|n vs vi|||昼:ひる:k/寝:ね:k||
朝寝坊|n vs vi|||朝:あさ:k/寝:ね:k/坊:ぼう:o||
移転|n vs vt vi|||移:い:o/転:てん:o||
櫛|n|||櫛:くし:k||
起床|n vs vi|||起:き:o/床:しょう:o||
ぴかぴか|adv-to adv adj-no adj-na vs|on-mim||||
蛇口|n|||蛇:じゃ:o/口:ぐち:kr||
歯磨き|n vs vi|||歯:は:k/磨:みが:k/き||
衣食住|n|||衣:い:o/食:しょく:o/住:じゅう:o||
清掃|n vs vt|||清:せい:o/掃:そう:o||
断水|n vs vt vi|||断:だん:o/水:すい:o||
座布団|n|||座:ざ:o/布:ぶ:or/団:とん:o||
留守番|n vs vi|||留:る:o/守:す:o/番:ばん:o||
整える|v1 vt|||整:ととの:k/え/る||
入浴|n vs vi|||入:にゅう:o/浴:よく:o||
寝かせる|v1 vt|||寝:ね:k/か/せ/る||
眠たい|adj-i|||眠:ねむ:k/た/い||
手伝い|n|||手:て:k/伝:つだ:k/い||
目覚める|v1 vi|||目:め:k/覚:ざ:kr/め/る||
拭く|v5k vt|||拭:ふ:k/く||
ぶらぶら|adv adv-to vs adj-na|on-mim||||
処分|n vs vt|||処:しょ:o/分:ぶん:o||
余暇|n adj-no|||余:よ:o/暇:か:o||
暴れる|v1 vi|||暴:あば:k/れ/る||
編む|v5m vt|||編:あ:k/む||
おんぶ|n vs vt vi|uk||||
加熱|n vs vt|||加:か:o/熱:ねつ:o||
かび|n|uk||||
構う|v5u vi vt|||構:かま:k/う||
柄|n n-suf|||柄:がら:k||
着せる|v1 vt|||着:き:k/せ/る||
毛糸|n adj-no|||毛:け:k/糸:いと:k||
焦がす|v5s vt|||焦:こ:k/が/す||
こぼす|v5s vt|uk||||
こぼれる|v1 vi|uk||||
献立|n|||献:こん:o/立:だて:k||
しま模様|n adj-no|||し/ま/模:も:o/様:よう:o||
しわ|n|uk||||
炊事|n vs vi|||炊:すい:o/事:じ:o||
栓|n|||栓:せん:o||
ぞうきん|n|||||
倉庫|n|||倉:そう:o/庫:こ:o||
炊く|v5k vt vi|||炊:た:k/く||
だっこ|n vs vt|||||
縮む|v5m vi|||縮:ちぢ:k/む||
つるす|v5s vt|||||
溶かす|v5s vt|||溶:と:k/か/す||
どける|v1 vt|||||
なでる|v1 vt|||||
熱する|vs-s vt vi|||熱:ねっ:os/す/る||
ふきん|n n-suf|||||
ふく|v5k vt|||||
ほうき|n|uk||||
水玉模様|n adj-no|||水:みず:k/玉:たま:k/模:も:o/様:よう:o||
蒸す|v5s vt vi|||蒸:む:k/す||
ゆでる|v1 vt|||||
仕上がる|v5r vi|||仕:し:o/上:あ:k/が/る||
模様|n|||模:も:o/様:よう:o||
生活|n vs vi|||生:せい:o/活:かつ:o||
掃除|n vs vt|||掃:そう:o/除:じ:o||
洗濯|n vs vt|||洗:せん:o/濯:たく:o||
電気|n|||電:でん:o/気:き:o||
水道|n|||水:すい:o/道:どう:o||
ガス|n|uk||||dut:
暖房|n vs vt|||暖:だん:o/房:ぼう:o|冷房|
冷房|n vs vt|||冷:れい:o/房:ぼう:o|暖房|
起きる|v1 vi|||起:お:k/き/る||
寝る|v1 vi|||寝:ね:k/る||
食べる|v1 vt|||食:た:k/べ/る||
飲む|v5m vt|||飲:の:k/む||
洗う|v5u vt|||洗:あら:k/う||
磨く|v5k vt|||磨:みが:k/く||
浴びる|v1 vt|||浴:あ:k/び/る||
着る|v1 vt|||着:き:k/る||
脱ぐ|v5g vt|||脱:ぬ:k/ぐ||
はく|v5k vt|||||
かぶる|v5r vt vi|uk||||
締める|v1 vt vi|||締:し:k/め/る|緩める|
開ける|v1 vt vi|||開:あ:k/け/る||
閉める|v1 vt|||閉:し:k/め/る||
つける|v1 vt|uk||||
消す|v5s vt|||消:け:k/す||
支度|n vs vt|||支:し:o/度:たく:o||
用意|n vs vt|||用:よう:o/意:い:o||
準備|n vs vt|||準:じゅん:o/備:び:o||
用事|n|||用:よう:o/事:じ:o||
用|n|||用:よう:o||
寝坊|n vs vi adj-na adj-no|||寝:ね:k/坊:ぼう:o||
下宿|n vs vi|||下:げ:o/宿:しゅく:o||
日記|n|||日:にっ:os/記:き:o||
うち|n|uk||||
家庭|n|||家:か:o/庭:てい:o||
比べる|v1 vt|||比:くら:k/べ/る||
続ける|v1 vt|||続:つづ:k/け/る||
避ける|v1 vt vi|||避:さ:k/け/る||
認める|v1 vt|||認:みと:k/め/る||
含む|v5m vt|||含:ふく:k/む||
増やす|v5s vt|||増:ふ:k/や/す|減らす|
減らす|v5s vt|||減:へ:k/ら/す|増やす|
探す|v5s vt|||探:さが:k/す||
選ぶ|v5b vt|||選:えら:k/ぶ||
防ぐ|v5g vt|||防:ふせ:k/ぐ||
支える|v1 vt|||支:ささ:k/え/る||
諦める|v1 vt|||諦:あきら:k/め/る||
確かめる|v1 vt|||確:たし:k/か/め/る||
慣れる|v1 vi|||慣:な:k/れ/る||
求める|v1 vt|||求:もと:k/め/る||
起こる|v5r vi|||起:お:k/こ/る||
信じる|v1 vt|||信:しん:o/じ/る||
与える|v1 vt|||与:あた:k/え/る||
終える|v1 vt vi|||終:お:k/え/る||
助ける|v1 vt|||助:たす:k/け/る||
付ける|v1 vt|uk||付:つ:k/け/る||
失う|v5u vt|||失:うしな:k/う||
気付く|v5k vi|||気:き:o/付:づ:k/く||
守る|v5r vt|||守:まも:k/る||
付く|v5k vi|||付:つ:k/く||
受け取る|v5r vt|||受:う:k/け/取:と:k/る||
離れる|v1 vi|||離:はな:k/れ/る||
現れる|v1 vi|||現:あらわ:k/れ/る||
解く|v5k vt|||解:と:k/く||
示す|v5s vt|||示:しめ:k/す||
従う|v5u vi|||従:したが:k/う||
当たる|v5r vi vt|||当:あ:k/た/る|外す|
表す|v5s vt|||表:あらわ:k/す||
切れる|v1 vi|||切:き:k/れ/る||
向ける|v1 vt|||向:む:k/け/る||
関する|vs-s|||関:かん:o/す/る||
越える|v1 vt|||越:こ:k/え/る||
掴む|v5m vt|uk||掴:つか:k/む||
隠す|v5s vt|||隠:かく:k/す||
残す|v5s vt|||残:のこ:k/す||
異なる|v5r vi|||異:こと:k/な/る||
達する|vs-s vi vt|||達:たっ:os/す/る||
去る|v5r vi vt|||去:さ:k/る||
覆う|v5u vt|||覆:おお:k/う||
備える|v1 vt|||備:そな:k/え/る||
燃える|v1 vi|||燃:も:k/え/る||
叩く|v5k vt|||叩:たた:k/く||
抱く|v5k vt|||抱:だ:k/く||
合わせる|v1 vt|||合:あ:k/わ/せ/る||
流れる|v1 vi|||流:なが:k/れ/る||
伸ばす|v5s vt|||伸:の:k/ば/す||
割る|v5r vt|||割:わ:k/る||
通す|v5s vt|||通:とお:k/す||
届く|v5k vi|||届:とど:k/く||
触れる|v1 vi vt|||触:ふ:k/れ/る||
輝く|v5k vi|||輝:かがや:k/く||
解ける|v1 vi|||解:と:k/け/る||
立ち上がる|v5r vi|||立:た:k/ち/上:あ:k/が/る||
動かす|v5s vt|||動:うご:k/か/す||
救う|v5u vt|||救:すく:k/う||
分ける|v1 vt|||分:わ:k/け/る||
用いる|v1 vt|||用:もち:k/い/る||
欠ける|v1 vi|||欠:か:k/け/る||
済ませる|v1 vt|||済:す:k/ま/せ/る||
閉じる|v1 vt vi|||閉:と:k/じ/る||
抱える|v1 vt|||抱:かか:k/え/る||
溺れる|v1 vi|||溺:おぼ:k/れ/る||
転ぶ|v5b vi|||転:ころ:k/ぶ||
繰り返す|v5s vt vi|||繰:く:k/り/返:かえ:k/す||
隠れる|v1 vi|||隠:かく:k/れ/る||
当てる|v1 vt|||当:あ:k/て/る||
減る|v5r vi|||減:へ:k/る|増える|
降ろす|v5s vt|||降:お:k/ろ/す||
破る|v5r vt|||破:やぶ:k/る||
持ち上げる|v1 vt|||持:も:k/ち/上:あ:k/げ/る||
広がる|v5r vi|||広:ひろ:k/が/る||
加わる|v5r vi|||加:くわ:k/わ/る||
伸びる|v1 vi|||伸:の:k/び/る||
広まる|v5r vi|||広:ひろ:k/ま/る||
囲む|v5m vt|||囲:かこ:k/む||
組む|v5m vt vi|||組:く:k/む||
握る|v5r vt|||握:にぎ:k/る||
満ちる|v1 vi|||満:み:k/ち/る||
飛び出す|v5s vi|||飛:と:k/び/出:だ:k/す||
除く|v5k vt|||除:のぞ:k/く||
適する|vs-s vi|||適:てき:o/す/る||
抜く|v5k vt|||抜:ぬ:k/く||
追う|v5u vt|||追:お:k/う||
試す|v5s vt|||試:ため:k/す||
取り上げる|v1 vt|||取:と:k/り/上:あ:k/げ/る||
詰める|v1 vt vi|||詰:つ:k/め/る||
戻す|v5s vt vi|||戻:もど:k/す||
抜ける|v1 vi vt|||抜:ぬ:k/け/る||
引っ張る|v5r vt|||引:ひ:k/っ/張:ぱ:kp/る||
飛ばす|v5s vt|||飛:と:k/ば/す||
広げる|v1 vt|||広:ひろ:k/げ/る||
放す|v5s vt|||放:はな:k/す||
沿う|v5u vi|||沿:そ:k/う||
分かれる|v1 vi|||分:わ:k/か/れ/る||
刺す|v5s vt|||刺:さ:k/す||
狂う|v5u vi|||狂:くる:k/う||
伝わる|v5r vi|||伝:つた:k/わ/る||
蹴る|v5r vt|||蹴:け:k/る||
溶ける|v1 vi|||溶:と:k/け/る||
挙げる|v1 vt|||挙:あ:k/げ/る||
助かる|v5r vi|||助:たす:k/か/る||
前進|n vs vi|||前:ぜん:o/進:しん:o|後進,後退|
省く|v5k vt|||省:はぶ:k/く||
積む|v5m vt vi|||積:つ:k/む||
至る|v5r vi|||至:いた:k/る||
暖める|v1 vt|||暖:あたた:k/め/る||
図る|v5r vt|||図:はか:k/る||
進める|v1 vt|||進:すす:k/め/る||
築く|v5k vt|||築:きず:k/く||
覗く|v5k vt vi|||覗:のぞ:k/く||
掻く|v5k vt|uk||掻:か:k/く||
巻く|v5k vt vi|||巻:ま:k/く||
混ぜる|v1 vt|||混:ま:k/ぜ/る||
燃やす|v5s vt|||燃:も:k/や/す||
高まる|v5r vi|||高:たか:k/ま/る||
積もる|v5r vi vt|||積:つ:k/も/る||
争う|v5u vi|||争:あらそ:k/う||
寄せる|v1 vt|||寄:よ:k/せ/る||
揚げる|v1 vt|||揚:あ:k/げ/る||
溜める|v1 vt|||溜:た:k/め/る||
埋まる|v5r vi|||埋:う:k/ま/る||
追いかける|v1 vt|||追:お:k/い/か/け/る||
飛び込む|v5m vi|||飛:と:k/び/込:こ:k/む||
取り出す|v5s vt|||取:と:k/り/出:だ:k/す||
立ち止まる|v5r vi|||立:た:k/ち/止:ど:k/ま/る||
掘る|v5r vt|||掘:ほ:k/る||
妨げる|v1 vt|||妨:さまた:k/げ/る||
振り向く|v5k vt vi|||振:ふ:k/り/向:む:k/く||
刻む|v5m vt|||刻:きざ:k/む||
絞る|v5r vt|||絞:しぼ:k/る||
荒れる|v1 vi|||荒:あ:k/れ/る||
突っ込む|v5m vt vi|||突:つ:k/っ/込:こ:k/む||
裏返す|v5s vt|||裏:うら:k/返:がえ:kr/す||
引き出す|v5s vt|||引:ひ:k/き/出:だ:k/す||
詰まる|v5r vi|||詰:つ:k/ま/る||
挟む|v5m vt|||挟:はさ:k/む||
響く|v5k vi|||響:ひび:k/く||
曲げる|v1 vt|||曲:ま:k/げ/る||
砕ける|v1 vi|||砕:くだ:k/け/る||
這う|v5u vi|||這:は:k/う||
固まる|v5r vi|||固:かた:k/ま/る||
近寄る|v5r vi|||近:ちか:k/寄:よ:k/る||
捕る|v5r vt|||捕:と:k/る||
腰掛ける|v1 vi|||腰:こし:k/掛:か:k/け/る||
担ぐ|v5g vt|||担:かつ:k/ぐ||
真似る|v1 vt|||?||
引っ込む|v5m vi|||引:ひ:k/っ/込:こ:k/む||
砕く|v5k vt|||砕:くだ:k/く||
盛る|v5r vt|||盛:も:k/る||
訪れる|v1 vt vi|||訪:おとず:k/れ/る||
尽くす|v5s vt vi|||尽:つ:k/く/す||
取り戻す|v5s vt|||取:と:k/り/戻:もど:k/す||
果たす|v5s vt|||果:は:k/た/す||
引き起こす|v5s vt|||引:ひ:k/き/起:お:k/こ/す||
取り除く|v5k vt|||取:と:k/り/除:のぞ:k/く||
保つ|v5t vt vi|||保:たも:k/つ||
捧げる|v1 vt|||捧:ささ:k/げ/る||
立ち去る|v5r vi|||立:た:k/ち/去:さ:k/る||
試みる|v1 vt|||試:こころ:k/み/る||
逃げ出す|v5s vi|||逃:に:k/げ/出:だ:k/す||
振り返る|v5r vi vt|||振:ふ:k/り/返:かえ:k/る||
逃れる|v1 vi|||逃:のが:k/れ/る||
控える|v1 vt vi|||控:ひか:k/え/る||
免れる|v1 vt|||免:まぬが:k/れ/る||
生かす|v5s vt|||生:い:k/か/す||
見渡す|v5s vt|||見:み:k/渡:わた:k/す||
害する|vs-s vt|||害:がい:o/す/る||
衰える|v1 vi|||衰:おとろ:k/え/る|栄える|
漏れる|v1 vi|||漏:も:k/れ/る||
済ます|v5s vt|||済:す:k/ま/す||
尽きる|v1 vi|||尽:つ:k/き/る||
逃す|v5s vt|||逃:のが:k/す||
到達|n vs vi|||到:とう:o/達:たつ:o||
差し出す|v5s vt|||差:さ:o/し/出:だ:k/す||
遂げる|v1 vt|||遂:と:k/げ/る||
指差す|v5s vt|||指:ゆび:k/差:さ:o/す||
飲み込む|v5m vt|||飲:の:k/み/込:こ:k/む||
和らげる|v1 vt|||和:やわ:k/ら/げ/る||
漂う|v5u vi|||漂:ただよ:k/う||
固める|v1 vt|||固:かた:k/め/る||
貫く|v5k vt|||貫:つらぬ:k/く||
施す|v5s vt|||施:ほどこ:k/す||
鍛える|v1 vt|||鍛:きた:k/え/る||
寄り掛かる|v5r vi|||寄:よ:k/り/掛:か:k/か/る||
掲げる|v1 vt|||掲:かか:k/げ/る||
募る|v5r vi vt|||募:つの:k/る||
引っ掻く|v5k vt|||引:ひ:k/っ/掻:か:k/く||
傾ける|v1 vt|||傾:かたむ:k/け/る||
転落|n vs vi|||転:てん:o/落:らく:o||
引きずる|v5r vt|||引:ひ:k/き/ず/る||
引き上げる|v1 vt vi|||引:ひ:k/き/上:あ:k/げ/る||
追い込む|v5m vt|||追:お:k/い/込:こ:k/む||
押し込む|v5m vi vt|||押:お:k/し/込:こ:k/む||
見合わせる|v1 vt|||見:み:k/合:あ:k/わ/せ/る||
休める|v1 vt|||休:やす:k/め/る||
操る|v5r vt|||操:あやつ:k/る||
備え付ける|v1 vt|||備:そな:k/え/付:つ:k/け/る||
垂れる|v1 vi vt|||垂:た:k/れ/る||
繕う|v5u vt|||繕:つくろ:k/う||
群がる|v5r vi|||群:むら:k/が/る||
染める|v1 vt|||染:そ:k/め/る||
促す|v5s vt|||促:うなが:k/す||
遠ざかる|v5r vi|||遠:とお:k/ざ/か/る||
投げ出す|v5s vt|||投:な:k/げ/出:だ:k/す||
打ち切る|v5r vt|||打:う:k/ち/切:き:k/る||
剥げる|v1 vi|uk||剥:は:k/げ/る||
噛み切る|v5r vt|||噛:か:k/み/切:き:k/る||
揺らぐ|v5g vi|||揺:ゆ:k/ら/ぐ||
取れる|v1 vi vt|||取:と:k/れ/る||
眺める|v1 vt|||眺:なが:k/め/る||
繋ぐ|v5g vt|uk||繋:つな:k/ぐ||
結ぶ|v5b vt|||結:むす:k/ぶ||
振る|v5r vt|||振:ふ:k/る||
狙う|v5u vt|||狙:ねら:k/う||
満たす|v5s vt|||満:み:k/た/す||
外す|v5s vt|||外:はず:k/す||
蓄える|v1 vt|||蓄:たくわ:k/え/る||
外れる|v1 vi|||外:はず:k/れ/る||
押さえる|v1 vt|||押:お:k/さ/え/る||
繋がる|v5r vi|uk||繋:つな:k/が/る||
見逃す|v5s vt|||見:み:k/逃:のが:k/す||
倒す|v5s vt|||倒:たお:k/す||
流す|v5s vt vi|||流:なが:k/す||
溜まる|v5r vi|uk||溜:た:k/ま/る||
欠く|v5k vt|||欠:か:k/く||
突く|v5k vt|||突:つ:k/く||
埋める|v1 vt|||埋:う:k/め/る||
鳴らす|v5s vt|||鳴:な:k/ら/す||
込める|v1 vt vi|||込:こ:k/め/る||
抜け出す|v5s vi|||抜:ぬ:k/け/出:だ:k/す||
塞ぐ|v5g vt vi|||塞:ふさ:k/ぐ||
見上げる|v1 vt|||見:み:k/上:あ:k/げ/る||
揃える|v1 vt|||揃:そろ:k/え/る||
遊び回る|v5r vi|||遊:あそ:k/び/回:まわ:k/る||
温め直す|v5s vt|||温:あたた:k/め/直:なお:k/す||
あてはめる|v1 vt|||||
歩き出す|v5s vi|||歩:ある:k/き/出:だ:k/す||
歩き回る|v5r vi|||歩:ある:k/き/回:まわ:k/る||
言い合う|v5u vt vi|||言:い:k/い/合:あ:k/う||
言い出す|v5s vt|||言:い:k/い/出:だ:k/す||
痛み出す|v5s vi|||痛:いた:k/み/出:だ:k/す||
色違い|n adj-no|||色:いろ:k/違:ちが:k/い||
色遣い|n|||色:いろ:k/遣:づか:k/い||
受け持つ|v5t vt|||受:う:k/け/持:も:k/つ||
歌い出す|v5s vi vt|||歌:うた:k/い/出:だ:k/す||
打ち合わせる|v1 vt|||打:う:k/ち/合:あ:k/わ/せ/る||
訴えかける|v1 vt|||訴:うった:k/え/か/け/る||
追い越す|v5s vt|||追:お:k/い/越:こ:k/す||
追い出す|v5s vt|||追:お:k/い/出:だ:k/す||
追い付く|v5k vi|||追:お:k/い/付:つ:k/く||
怒り出す|v5s|||怒:おこ:k/り/出:だ:k/す||
抑える|v1 vt|||抑:おさ:k/え/る||
解決済み|n adj-no|||解:かい:o/決:けつ:o/済:ず:k/み||
顔つき|n|||顔:かお:k/つ/き||
書き直す|v5s vt|||書:か:k/き/直:なお:k/す||
駆け込む|v5m vi|||駆:か:k/け/込:こ:k/む||
貸し出す|v5s vt|||貸:か:k/し/出:だ:k/す||
家族連れ|n|||家:か:o/族:ぞく:o/連:づ:k/れ||
傾く|v5k vi|||傾:かたむ:k/く||
金遣い|n|||金:かね:k/遣:づか:k/い||
体つき|n|||体:からだ:k/つ/き||
川沿い|adj-no|||川:かわ:k/沿:ぞ:k/い||
考え直す|v5s vt|||考:かんが:k/え/直:なお:k/す||
崩す|v5s vt|||崩:くず:k/す||
組み合わせる|v1 vt|||組:く:k/み/合:あ:k/わ/せ/る||
暮らしぶり|n|||暮:く:k/ら/し/ぶ/り||
計算違い|n|||計:けい:o/算:さん:o/違:ちが:k/い||
言葉遣い|n|||言:こと:k/葉:ば:kr/遣:づか:k/い||
子供連れ|n|||子:こ:k/供:ども:k/連:づ:k/れ||
殺し合う|v5u|||殺:ころ:k/し/合:あ:k/う||
探し回る|v5r vt|||探:さが:k/し/回:まわ:k/る||
差し引く|v5k vt vi|||差:さ:o/し/引:ひ:k/く||
縛る|v5r vt|||縛:しば:k/る||
染み込む|v5m vi|||染:し:k/み/込:こ:k/む||
染みる|v1 vi|uk||染:し:k/み/る||
使用済み|adj-no n|||使:し:o/用:よう:o/済:ず:k/み||
信じ込む|v5m vt|||信:しん:o/じ/込:こ:k/む||
炊き上がる|v5r vi|||炊:た:k/き/上:あ:k/が/る||
助け合う|v5u vi|||助:たす:k/け/合:あ:k/う||
建て直す|v5s vt|||建:た:k/て/直:なお:k/す||
黙り込む|v5m vi|||黙:だま:k/り/込:こ:k/む||
つぶす|v5s vt|||||
詰め込む|v5m vt|||詰:つ:k/め/込:こ:k/む||
連れ出す|v5s vt|||連:つ:k/れ/出:だ:k/す||
出来上がる|v5r vi|||出:で:k/来:き:k/上:あ:k/が/る||
出来立て|adj-no|uk||出:で:k/来:き:k/立:た:k/て||
問いかける|v1 vt|||問:と:k/い/か/け/る||
登録済み|adj-no|||登:とう:o/録:ろく:o/済:ず:k/み||
通りかかる|v5r vt vi|||通:とお:k/り/か/か/る||
溶く|v5k vt|||溶:と:k/く||
飛び回る|v5r vi|||飛:と:k/び/回:まわ:k/る||
捕らえる|v1 vt|||捕:と:k/ら/え/る||
とらえる|v1 vt|||||
取り入れる|v1 vt|||取:と:k/り/入:い:k/れ/る||
取り替える|v1 vt|||取:と:k/り/替:か:k/え/る||
とれたて|adj-no|||||
泣き出す|v5s vi|||泣:な:k/き/出:だ:k/す||
逃げ回る|v5r vi|||逃:に:k/げ/回:まわ:k/る||
にらむ|v5m vt|uk||||
抜き出す|v5s vt|||抜:ぬ:k/き/出:だ:k/す||
眠り込む|v5m vi|||眠:ねむ:k/り/込:こ:k/む||
走り回る|v5r vi|||走:はし:k/り/回:まわ:k/る||
話しかける|v1 vt|||話:はな:k/し/か/け/る||
話し込む|v5m vt|||話:はな:k/し/込:こ:k/む||
話し出す|v5s|||話:はな:k/し/出:だ:k/す||
話しぶり|n|||話:はな:k/し/ぶ/り||
跳ねる|v1 vi|||跳:は:k/ね/る||
はねる|v1 vt vi|uk||||
はまる|v5r vi|uk||||
引き受ける|v1 vt|||引:ひ:k/き/受:う:k/け/る||
引き止める|v1 vt|||引:ひ:k/き/止:と:k/め/る||
引き取る|v5r vt|||引:ひ:k/き/取:と:k/る||
引っかかる|v5r vi|||引:ひ:k/っ/か/か/る||
引っかける|v1 vt|||引:ひ:k/っ/か/け/る||
人違い|n vs vt|||人:ひと:k/違:ちが:k/い||
膨らむ|v5m vi|||膨:ふく:k/ら/む||
ふさがる|v5r vi|uk||||
混ぜ込む|v5m vt|||混:ま:k/ぜ/込:こ:k/む||
見かける|v1 vt|||見:み:k/か/け/る||
見つめる|v1 vt|||見:み:k/つ/め/る||
見つめ合う|v5u vi|||見:み:k/つ/め/合:あ:k/う||
見直す|v5s vt vi|||見:み:k/直:なお:k/す||
見習う|v5u vt|||見:み:k/習:なら:k/う||
見慣れる|v1 vi|||見:み:k/慣:な:k/れ/る||
見回る|v5r vi|||見:み:k/回:まわ:k/る||
持ち込む|v5m vt|||持:も:k/ち/込:こ:k/む||
持ち出す|v5s vt|||持:も:k/ち/出:だ:k/す||
焼き立て|adj-no|||焼:や:k/き/立:た:k/て||
焼き上がる|v5r vi|||焼:や:k/き/上:あ:k/が/る||
休み明け|exp|||休:やす:k/み/明:あ:k/け||
読み直す|v5s vt|||読:よ:k/み/直:なお:k/す||
笑いかける|v1 vi|||笑:わら:k/い/か/け/る||
乗り遅れる|v1 vi|||乗:の:k/り/遅:おく:k/れ/る||
乗り越える|v1 vi|||乗:の:k/り/越:こ:k/え/る||
乗り越す|v5s vt|||乗:の:k/り/越:こ:k/す||
する|vs-i vi vt|uk||||
やる|v5r vt vi|uk col||||
なる|v5r vi|uk||||
ある|v5r-i vi|uk||||
いる|v1 vi|uk||||
できる|v1 vi|uk||||
見る|v1 vt|||見:み:k/る||
見せる|v1 vt|||見:み:k/せ/る||
見える|v1 vi|||見:み:k/え/る||
聞く|v5k vt|||聞:き:k/く||
聞こえる|v1 vi|||聞:き:k/こ/え/る||
立つ|v5t vi|||立:た:k/つ||
座る|v5r vi|||座:すわ:k/る||
入る|v5r vi|||入:はい:k/る|出る|
入れる|v1 vt|||入:い:k/れ/る||
出る|v1 vi|||出:で:k/る|入る|
出す|v5s vt|||出:だ:k/す||
持つ|v5t vt vi|||持:も:k/つ||
待つ|v5t vt vi|||待:ま:k/つ||
取る|v5r vt|||取:と:k/る||
置く|v5k vt|||置:お:k/く||
使う|v5u vt|||使:つか:k/う||
作る|v5r vt|||作:つく:k/る||
切る|v5r vt|||切:き:k/る||
貼る|v5r vt vi|||貼:は:k/る||
押す|v5s vt vi|||押:お:k/す||
渡す|v5s vt|||渡:わた:k/す||
並べる|v1 vt|||並:なら:k/べ/る||
無くす|v5s vt|uk||無:な:k/く/す||
始まる|v5r vi|||始:はじ:k/ま/る||
始める|v1 vt|||始:はじ:k/め/る||
終わる|v5r vi vt|||終:お:k/わ/る||
休む|v5m vi|||休:やす:k/む||
開く|v5k vi vt|||開:あ:k/く||
閉まる|v5r vi|||閉:し:k/ま/る||
消える|v1 vi|||消:き:k/え/る||
住む|v5m vi|||住:す:k/む||
要る|v5r vi|uk||要:い:k/る||
違う|v5u vi|||違:ちが:k/う||
かかる|v5r vi|uk||||
差す|v5s vi vt|||差:さ:o/す||
吸う|v5u vt|||吸:す:k/う||
上げる|v1 vt vi|||上:あ:k/げ/る|下げる|
上がる|v5r vi vt|||上:あ:k/が/る|下がる|
下げる|v1 vt|||下:さ:k/げ/る||
下がる|v5r vi|||下:さ:k/が/る|上がる|
下りる|v1 vi|||下:お:k/り/る||
落ちる|v1 vi|||落:お:k/ち/る||
落とす|v5s vt|||落:お:k/と/す||
決める|v1 vt|||決:き:k/め/る||
決まる|v5r vi|||決:き:k/ま/る||
変える|v1 vt|||変:か:k/え/る||
変わる|v5r vi|||変:か:k/わ/る||
続く|v5k vi|||続:つづ:k/く||
残る|v5r vi|||残:のこ:k/る||
増える|v1 vi|||増:ふ:k/え/る|減る|
足りる|v1 vi|||足:た:k/り/る||
無くなる|v5r vi|uk||無:な:k/く/な/る||
見つける|v1 vt|||見:み:k/つ/け/る||
見つかる|v5r vi|||見:み:k/つ/か/る||
集める|v1 vt|||集:あつ:k/め/る||
集まる|v5r vi|||集:あつ:k/ま/る||
直す|v5s vt|||直:なお:k/す||
直る|v5r vi|||直:なお:k/る||
壊す|v5s vt|||壊:こわ:k/す||
壊れる|v1 vi|||壊:こわ:k/れ/る||
割れる|v1 vi|||割:わ:k/れ/る||
折る|v5r vt|||折:お:k/る||
折れる|v1 vi|||折:お:k/れ/る||
汚れる|v1 vi|||汚:よご:k/れ/る||
濡れる|v1 vi|||濡:ぬ:k/れ/る||
乾く|v5k vi|||乾:かわ:k/く||
焼く|v5k vt|||焼:や:k/く||
焼ける|v1 vi|||焼:や:k/け/る||
塗る|v5r vt|||塗:ぬ:k/る||
飾る|v5r vt|||飾:かざ:k/る||
包む|v5m vt|||包:つつ:k/む||
捨てる|v1 vt|||捨:す:k/て/る||
拾う|v5u vt|||拾:ひろ:k/う||
投げる|v1 vt|||投:な:k/げ/る||
打つ|v5t vt|||打:う:k/つ||
踏む|v5m vt|||踏:ふ:k/む||
触る|v5r vi vt|||触:さわ:k/る||
噛む|v5m vt|||噛:か:k/む||
運ぶ|v5b vt vi|||運:はこ:k/ぶ||
送る|v5r vt|||送:おく:k/る||
届ける|v1 vt|||届:とど:k/け/る||
連れる|v1 vt|||連:つ:k/れ/る||
起こす|v5s vt|||起:お:k/こ/す||
動く|v5k vi|||動:うご:k/く||
止める|v1 vt|||止:と:k/め/る||
逃げる|v1 vi|||逃:に:k/げ/る||
捕まえる|v1 vt|||捕:つか:k/ま/え/る||
滑る|v5r vi vt|||滑:すべ:k/る||
騒ぐ|v5g vi|||騒:さわ:k/ぐ||
鳴る|v5r vi|||鳴:な:k/る||
過ぎる|v1 vi|||過:す:k/ぎ/る||
済む|v5m vi|||済:す:k/む||
移る|v5r vi|||移:うつ:k/る||
写す|v5s vt|||写:うつ:k/す||
立てる|v1 vt|||立:た:k/て/る||
点く|v5k vi|uk||点:つ:k/く||
漬ける|v1 vt|||漬:つ:k/け/る||
似る|v1 vi|||似:に:k/る||
合う|v5u vi|||合:あ:k/う||
込む|v5m vi|||込:こ:k/む||
空く|v5k vi vt|||空:あ:k/く||
受ける|v1 vt vi|||受:う:k/け/る||
行う|v5u vt|||行:おこな:k/う||
役に立つ|exp v5t|||役:やく:o/に/立:た:k/つ||
回す|v5s vt|||回:まわ:k/す||
必ず|adv|||必:かなら:k/ず||
なるべく|adv|uk||||
せっかく|adv n|uk||||
わざと|adv|uk||||
ようやく|adv|uk||||
実は|exp adv|||実:じつ:o/は||
突然|adj-no adj-na adv|||突:とつ:o/然:ぜん:o||
徐々に|adv|||徐:じょ:o/々:じょ:o/に||
たまに|adv|uk||||
とにかく|adv|uk||||
むしろ|adv|uk||||
相変わらず|adv adj-no|||相:あい:k/変:か:k/わ/ら/ず||
つい|adv|||||
ほぼ|adv|uk||||
例えば|adv|||例:たと:k/え/ば||
全く|adv adj-no|||全:まった:k/く||
ずっと|adv|||||
違いない|exp adj-i|||違:ちが:k/い/な/い||
どんなに|adv|||||
結局|adv|||結:けっ:os/局:きょく:o||
当然|adj-no adj-na|||当:とう:o/然:ぜん:o||
大いに|adv|||大:おお:k/い/に||
偶然|n adj-na adj-no|||偶:ぐう:o/然:ぜん:o|必然|
一体|adv|||一:いっ:os/体:たい:o||
少しも|adv|||少:すこ:k/し/も||
実際|n adj-no|||実:じっ:os/際:さい:o||
急に|adv|||急:きゅう:o/に||
既に|adv|uk||既:すで:k/に||
滅多に|adv|ateji||滅:めっ:os/多:た:o/に||
必ずしも|adv|||必:かなら:k/ず/し/も||
万一|n|||万:まん:o/一:いち:o||
常に|adv|||常:つね:k/に||
再び|adv|||再:ふたた:k/び||
実に|adv|||実:じつ:o/に||
きちんと|adv vs|on-mim||||
まあ|adv|||||
直ちに|adv|||直:ただ:k/ち/に||
あんなに|adv|||||
ちゃんと|adv vs|on-mim||||
何で|adv|uk||何:なん:k/で||
次々|adv adv-to n|||次:つぎ:k/々:つぎ:k||
絶対|adv|||絶:ぜっ:os/対:たい:o||
ぐっすり|adv adv-to|on-mim||||
ぴったり|adv adv-to vs|on-mim||||
さっぱり|adv adv-to vs|on-mim||||
別に|adv|||別:べつ:o/に||
今にも|adv|||今:いま:k/に/も||
そっくり|adv|on-mim||||
主に|adv|||主:おも:k/に||
要するに|exp adv|||要:よう:o/す/る/に||
思わず|adv|||思:おも:k/わ/ず||
にっこり|adv adv-to vs|on-mim||||
そっと|adv vs|on-mim||||
単に|adv|||単:たん:o/に||
ざっと|adv|on-mim||||
たっぷり|adv adv-to adj-na suf vs|on-mim||||
ぼんやり|adv adv-to vs|on-mim||||
だが|conj|||||
ばったり|adv adv-to|on-mim||||
大して|adv|||大:たい:o/し/て||
大層|adv|uk||大:たい:o/層:そう:o||
絶えず|adv|||絶:た:k/え/ず||
さっさと|adv|on-mim||||
どうせ|adv|||||
せっせと|adv|on-mim||||
せめて|adv|||||
果たして|adv|||果:は:k/た/し/て||
ぎっしり|adv adv-to|on-mim||||
一通り|n adj-no adv|||一:ひと:k/通:とお:k/り||
それなのに|conj|||||
割と|adv|||割:わり:k/と||
一斉|adv n|||一:いっ:os/斉:せい:o||
にも関わらず|exp|uk||に/も/関:かか:k/わ/ら/ず||
だったら|conj|col||||
なんか|pn|||||
どうにか|adv vs|||||
一目|n|||一:ひと:k/目:め:k||
きっぱり|adv adv-to vs|on-mim||||
どうやら|adv|||||
じっくり|adv adv-to|on-mim||||
一切|n adj-no|||一:いっ:os/切:さい:o||
一見|n vs vt vi|||一:いっ:os/見:けん:o||
誠に|adv|||誠:まこと:k/に||
何だか|adv|uk||何:なん:k/だ/か||
即座に|adv|||即:そく:o/座:ざ:o/に||
ちらっと|adv|on-mim||||
やけに|adv|col||||
突如|adv adv-to|||突:とつ:o/如:じょ:o||
遂に|adv|uk||遂:つい:k/に||
何とか|exp vs|uk||何:なん:k/と/か||
更に|adv conj|uk||更:さら:k/に||
一層|adv|||一:いっ:os/層:そう:o||
恐らく|adv|uk||恐:おそ:k/ら/く||
極めて|adv|||極:きわ:k/め/て||
自ら|n|||自:みずか:k/ら||
言わば|adv|uk||言:い:k/わ/ば||
ですから|conj|pol||||
直に|adv|uk||直:じか:o/に||
共に|adv|uk||共:とも:k/に||
何とも|adv|||何:なん:k/と/も||
及び|conj|||及:およ:k/び||
敢えて|adv|uk||敢:あ:k/え/て||
断然|adv|||断:だん:o/然:ぜん:o||
のんびり|adv adv-to vs vi|on-mim||||
うっかり|adv adv-to vs|on-mim||||
どっと|adv|on-mim||||
相次いで|adv|||相:あい:k/次:つ:k/い/で||
あいにく|adj-na adv n adj-no|uk||||
あいまい|adj-na n|||||
あくまで|adv|uk||||
あたかも|adv|uk||||
厚かましい|adj-i|||厚:あつ:k/か/ま/し/い||
危うい|adj-i|||危:あや:k/う/い||
改めて|adv|||改:あらた:k/め/て||
あらゆる|adj-pn|uk||||
あれこれ|adv pn|uk||||
安易|adj-na n|||安:あん:o/易:い:o||
案外|adv adv-to|||案:あん:o/外:がい:o||
案の定|adv|||案:あん:o/の/定:じょう:o||
いきなり|adv adj-no|uk||||
いくら|n adv|uk||||
いくらか|adv n adj-no|uk||||
いずれ|pn|uk||||
依然|adv-to adv|||依:い:o/然:ぜん:o||
一応|n adj-no adv|||一:いち:o/応:おう:o||
一段と|adv|||一:いち:o/段:だん:o/と||
いつの間に|exp adv|||い/つ/の/間:ま:k/に||
今に|adv|||今:いま:k/に||
いよいよ|adv|uk||||
内気|adj-na n|||内:うち:k/気:き:o||
うんと|adv|on-mim||||
大げさ|adj-na|||大:おお:k/げ/さ||
オーバー|n vs vt vi|||||
お互いに|adv|pol||お/互:たが:k/い/に||
思いがけない|adj-i|||思:おも:k/い/が/け/な/い||
思い切って|adv|||思:おも:k/い/切:き:k/っ/て||
思い切り|adv|||思:おも:k/い/切:き:k/り||
思いのほか|adv adj-no|||思:おも:k/い/の/ほ/か||
およそ|adv|uk||||
かえって|adv|uk||||
活発|adj-na n|||活:かっ:os/発:ぱつ:op||
決まって|adv|||決:き:k/ま/っ/て||
結構|adj-na|||結:けっ:os/構:こう:o||
強引|adj-na n|||強:ごう:o/引:いん:o||
再三|adv adj-no|||再:さい:o/三:さん:o||
差し支えない|adj-i|||差:さ:o/し/支:つか:k/え/な/い||
早速|adv|||早:さっ:o/速:そく:o||
至急|adj-no n|||至:し:o/急:きゅう:o||
しきりに|adv|uk||||
次第に|adv|||次:し:o/第:だい:o/に||
しばしば|adv|uk on-mim||||
シャイ|adj-na|||||
若干|adj-no|||若:じゃっ:os/干:かん:o||
終始|n vs|||終:しゅう:o/始:し:o||
従来|n adv|||従:じゅう:o/来:らい:o||
ずうずうしい|adj-i|||||
スムーズ|adj-na|||||
せいぜい|adv|uk||||
相互に|adv|||相:そう:o/互:ご:o/に||
続々|adv adv-to|||続:ぞく:o/々:ぞく:o||
そのうち|exp adv|uk||||
ただの|adj-f|||||
たちまち|adv|uk||||
たった|adj-f adv|||||
たとえ|adv|uk||||
たびたび|adv|uk||||
近く|n adj-no adv|||近:ちか:k/く||
近々|adv|||近:ちか:k/々:ぢか:kr||
ちっとも|adv|uk||||
ちょうど|adv|uk||||
とうとう|adv|uk||||
当分|adv n|||当:とう:o/分:ぶん:o||
どうも|int|||||
とっくに|adv|uk||||
とても|adv|uk||||
とりあえず|adv|uk||||
なお|adv|uk||||
なおさら|adv|uk||||
中でも|exp adv|||中:なか:k/で/も||
なかなか|adv adj-na|uk||||
長年|n adv|||長:なが:k/年:ねん:o||
何より|exp adv|||何:なに:k/よ/り||
にわかに|adv|uk||||
恥ずかしがり|n adj-na|||恥:は:k/ず/か/し/が/り||
はるか|adj-na adv|uk||||
ひとまず|adv|uk||||
ひょっとしたら|exp|||||
ひょっとすると|adv|on-mim||||
ふと|adv|uk||||
ほうぼう|adv n|||||
ほんの|adj-pn|uk||||
まさか|int|uk||||
まさに|adv|uk||||
まして|exp adv|uk||||
万が一|adv|||万:まん:o/が/一:いち:o||
みっともない|adj-i|uk||||
めっきり|adv adv-to|||||
めったに|adv|||||
もしかしたら|exp adv|uk||||
もしかすると|adv|uk||||
もはや|adv|uk||||
厄介|adj-na n|||厄:やっ:os/介:かい:o||
やむをえず|exp adv|||||
やむをえない|exp adj-i|||||
やや|adv adj-f|uk||||
予想通り|adv adj-no|||予:よ:o/想:そう:o/通:どお:k/り||
よっぽど|adv adj-no adj-na|uk||||
よほど|adv adj-no adj-na|uk||||
わざわざ|adv|uk||||
割合|n|||割:わり:k/合:あい:k||
ぐっと|adv|on-mim||||
まったく|adv adj-no|||||
まるで|adv|uk||||
よく|adv|uk||||
いつも|adv|uk||||
時々|adv adj-no|||時:とき:k/々:どき:k||
もう|adv|||||
まだ|adv|uk||||
また|adv|uk||||
もっと|adv|||||
少し|adv|||少:すこ:k/し||
ちょっと|adv|uk||||
たくさん|adj-no adj-na n adv|uk||||
あまり|n adj-no|uk||||
すぐに|adv|uk||||
ゆっくり|adv adv-to vs|on-mim||||
まっすぐ|adj-na adv n|uk||||
一緒|n|||一:いっ:os/緒:しょ:o||
初めて|adv adj-no|||初:はじ:k/め/て||
多分|adv|||多:た:o/分:ぶん:o||
段々|adv adv-to|uk||段:だん:o/々:だん:o||
本当|n adj-no adj-na|||本:ほん:o/当:とう:o||
色々|adj-na adj-no|uk||色:いろ:k/々:いろ:k||
それから|exp|||||
そして|conj|uk||||
しかし|conj|uk||||
でも|conj|||||
では|conj|||||
じゃあ|conj|||||
それでは|conj|||||
ああ|int|||||
さあ|int|||||
あ|int|||||
すっと|adv vs|on-mim||||
大抵|adj-na adv n|uk||大:たい:o/抵:てい:o||
しっかり|adv adv-to vs|uk on-mim||||
もし|adv|uk||||
ほとんど|adv|uk||||
一生懸命|adv adj-na n|yoji||一:いっ:os/生:しょう:o/懸:けん:o/命:めい:o||
すると|conj|||||
それに|conj|uk||||
だから|conj|||||
それで|conj|uk||||
けれど|conj|pol||||
または|conj|uk||||
やっと|adv|on-mim uk||||
どんどん|adv adv-to|on-mim||||
もちろん|adv|uk||||
すっかり|adv adv-to|on-mim||||
はっきり|adv adv-to vs|on-mim||||
随分|adv adv-to|uk||随:ずい:o/分:ぶん:o||
しばらく|adv vs|uk||||
特に|adv|||特:とく:o/に||
ぜひ|adv|||||
きっと|adv|uk on-mim||||
まず|adv|uk||||
大体|adv|uk||大:だい:o/体:たい:o||
それほど|adv|uk||||
そんなに|adv|||||
そろそろ|adv adv-to|on-mim||||
なるほど|int|uk||||
最も|adv|||最:もっと:k/も||
全然|adv|||全:ぜん:o/然:ぜん:o||
久しぶり|adj-no adj-na n|||久:ひさ:k/し/ぶ/り||
大分|adv|uk||大:だい:o/分:ぶ:o||
一杯|n adj-no|||一:いっ:os/杯:ぱい:op||
やはり|adv|uk||||
情報|n|||情:じょう:o/報:ほう:o||
検索|n vs vt|||検:けん:o/索:さく:o||
登録|n vs vt|||登:とう:o/録:ろく:o||
保存|n vs vt|||保:ほ:o/存:ぞん:o||
削除|n vs vt|||削:さく:o/除:じょ:o||
画面|n|||画:が:o/面:めん:o||
更新|n vs vt vi|||更:こう:o/新:しん:o||
通信|n vs vt vi|||通:つう:o/信:しん:o||
発明|n vs vt|||発:はつ:o/明:めい:o||
記事|n|||記:き:o/事:じ:o||
放送|n vs vt|||放:ほう:o/送:そう:o||
広告|n vs vt|||広:こう:o/告:こく:o||
充電|n vs vt vi|||充:じゅう:o/電:でん:o||
設定|n vs vt|||設:せっ:os/定:てい:o||
便利|adj-na|||便:べん:o/利:り:o|不便|
知らせ|n|||知:し:k/ら/せ||
便り|n n-suf vs vt|||便:たよ:k/り||
人気|n adj-no|||人:にん:o/気:き:o||
通じる|v1 vi vt|||通:つう:o/じ/る||
流行|n vs vi adj-no|||流:りゅう:o/行:こう:o||
評判|n adj-no vt|||評:ひょう:o/判:ばん:o||
出版|n vs vt|||出:しゅっ:os/版:ぱん:op||
伝言|n vs vt|||伝:でん:o/言:ごん:o||
配達|n vs vt|||配:はい:o/達:たつ:o||
書物|n|||書:しょ:o/物:もつ:o||
郵便|n|||郵:ゆう:o/便:びん:o||
著者|n|||著:ちょ:o/者:しゃ:o||
発行|n vs vt|||発:はっ:os/行:こう:o||
宣伝|n vs vt|||宣:せん:o/伝:でん:o||
章|n|||章:しょう:o||
携帯|n vs vt|||携:けい:o/帯:たい:o||
原稿|n|||原:げん:o/稿:こう:o||
書店|n|||書:しょ:o/店:てん:o||
普及|n vs vt vi|||普:ふ:o/及:きゅう:o||
百科事典|n|||百:ひゃっ:os/科:か:o/事:じ:o/典:てん:o||
受話器|n|||受:じゅ:o/話:わ:o/器:き:o||
公表|n vs vt|||公:こう:o/表:ひょう:o||
書籍|n|||書:しょ:o/籍:せき:o||
表紙|n vi|||表:ひょう:o/紙:し:o||
速達|n vs vt|||速:そく:o/達:たつ:o||
船便|n|||船:ふな:k/便:びん:o||
接続|n vs vt vi|||接:せつ:o/続:ぞく:o||
複写|n vs vt|||複:ふく:o/写:しゃ:o||
報道|n vs vt|||報:ほう:o/道:どう:o||
著書|n|||著:ちょ:o/書:しょ:o||
好評|n adj-na adj-no|||好:こう:o/評:ひょう:o||
購読|n vs vt adj-no|||購:こう:o/読:どく:o||
改訂|n vs vt adj-no|||改:かい:o/訂:てい:o||
長編|n|||長:ちょう:o/編:へん:o||
宛|n|||宛:あて:k||
小包|n|||小:こ:k/包:づつみ:kr||
載る|v5r vi|||載:の:k/る||
記者|n|||記:き:o/者:しゃ:o||
聖書|n|||聖:せい:o/書:しょ:o||
流行る|v5r vi|||?||
行|n|||行:ぎょう:o||
印刷|n vs vt|||印:いん:o/刷:さつ:o||
通知|n vs vt|||通:つう:o/知:ち:o||
意義深い|adj-i|||意:い:o/義:ぎ:o/深:ぶか:k/い||
インストール|n vs vt||comp|||
インタビュー|n vs vt vi|||||
ウェブサイト|n|||||
映像|n|||映:えい:o/像:ぞう:o||
大まか|adj-na|||大:おお:k/ま/か||
主|adj-na n|||主:おも:k||
音声|n|||音:おん:o/声:せい:o||
オンラインショップ|n|||||
起動|n vs vt vi|||起:き:o/動:どう:o||
興味深い|adj-i|||興:きょう:o/味:み:o/深:ぶか:k/い||
くだらない|adj-i|uk||||
グラフ|n|||||
広告費|n|||広:こう:o/告:こく:o/費:ひ:o||
コピー|n vs vt|||||
コマーシャル|n|||||
再インストール|n vs||comp|再:さい:o/イ/ン/ス/ト/ー/ル||
再起動|n vs vt||comp|再:さい:o/起:き:o/動:どう:o||
再放送|n vs vt|||再:さい:o/放:ほう:o/送:そう:o||
撮影|n vs vt|||撮:さつ:o/影:えい:o||
ジャーナリスト|n|||||
縮小|n vs vt vi|||縮:しゅく:o/小:しょう:o||
取材|n vs vt vi|||取:しゅ:o/材:ざい:o||
受信|n vs vt|||受:じゅ:o/信:しん:o||
消去|n vs vt|||消:しょう:o/去:きょ:o||
衝撃的|adj-na|||衝:しょう:o/撃:げき:o/的:てき:o||
ショッキング|adj-na|||||
図|n n-suf|||図:ず:o||
制作|n vs vt|||制:せい:o/作:さく:o||
送受信|n vs vt|||送:そう:o/受:じゅ:o/信:しん:o||
送信|n vs vt|||送:そう:o/信:しん:o||
挿入|n vs vt|||挿:そう:o/入:にゅう:o||
そのまま|adv adj-no n|uk||||
ソフト|adj-na adj-no||||ハード|
タイトル|n|||||
ダウンロード|n vs vt||comp|||
立ち上げる|v1 vt|||立:た:k/ち/上:あ:k/げ/る||
旅番組|n|||旅:たび:k/番:ばん:o/組:ぐみ:k||
朝刊|n|||朝:ちょう:o/刊:かん:o||
著名人|n|||著:ちょ:o/名:めい:o/人:じん:o||
通信速度|n|||通:つう:o/信:しん:o/速:そく:o/度:ど:o||
データ|n|||||
添付|n vs vt|||添:てん:o/付:ぷ:op||
ドラマ|n|||||
入手|n vs vt|||入:にゅう:o/手:しゅ:o||
表|n n-suf|||表:ひょう:o||
ファイル|n vs vt|||||
フォント|n|||||
不適切|adj-na n|||不:ふ:o/適:てき:o/切:せつ:o||
不適当|adj-na n|||不:ふ:o/適:てき:o/当:とう:o||
プリントアウト|n vs vt|||||
プログラム|n vt|||||
ホームページ|n|||||
本格的|adj-na|||本:ほん:o/格:かく:o/的:てき:o||
マスコミ|n|||||
見出し|n|||見:み:k/出:だ:k/し||
魅力的|adj-na|||魅:み:o/力:りょく:o/的:てき:o||
メール|n vs vi|||||
メディア|n|||||
モニター|n vs vt|||||
夕刊|n|||夕:ゆう:k/刊:かん:o||
有名人|n|||有:ゆう:o/名:めい:o/人:じん:o||
テレビ|n|||||
ラジオ|n|||||
新聞|n|||新:しん:o/聞:ぶん:o||
雑誌|n|||雑:ざっ:os/誌:し:o||
ニュース|n|||||
カメラ|n|||||
フィルム|n|||||
レコード|n|||||
テープレコーダー|n|||||
パソコン|n|||||
コンピューター|n|||||
ワープロ|n||comp|||
ファックス|n vs vt|||||
ステレオ|n|||||
スクリーン|n|||||
番組|n|||番:ばん:o/組:ぐみ:k||
アナウンサー|n|||||
電報|n|||電:でん:o/報:ぽう:op||
新聞社|n|||新:しん:o/聞:ぶん:o/社:しゃ:o||
技術|n|||技:ぎ:o/術:じゅつ:o||
ベル|n|||||
全て|n adj-no|uk||全:すべ:k/て||
以前|n-suf|||以:い:o/前:ぜん:o||
数|n|||数:かず:k||
年間|n adv|||年:ねん:o/間:かん:o||
現在|n adv adj-no vi|||現:げん:o/在:ざい:o||
年齢|n|||年:ねん:o/齢:れい:o||
約|adv|||約:やく:o||
経つ|v5t vi|||経:た:k/つ||
過去|n adv adj-no|||過:か:o/去:こ:o||
当時|n adv|||当:とう:o/時:じ:o||
先日|n adv|||先:せん:o/日:じつ:o||
際|n|||際:さい:o||
大部分|n|||大:だい:o/部:ぶ:o/分:ぶん:o|小部分|
増加|n vs vt vi|||増:ぞう:o/加:か:o|減少|
正午|n adv|||正:しょう:o/午:ご:o||
現代|n adj-no|||現:げん:o/代:だい:o||
加える|v1 vt|||加:くわ:k/え/る||
以来|n-suf|||以:い:o/来:らい:o||
全体|n adj-no adv|||全:ぜん:o/体:たい:o||
近頃|adv n adj-no|||近:ちか:k/頃:ごろ:k||
一生|n adj-no adv|||一:いっ:os/生:しょう:o||
最終|adj-no n|||最:さい:o/終:しゅう:o||
世紀|n|||世:せい:o/紀:き:o||
部分|n|||部:ぶ:o/分:ぶん:o||
無し|n n-suf|uk||無:な:k/し||
計算|n vs vt|||計:けい:o/算:さん:o||
全|pref|||全:ぜん:o||
数える|v1 vt|||数:かぞ:k/え/る||
量|n n-suf|||量:りょう:o||
計る|v5r vt|||計:はか:k/る||
今後|n adv|||今:こん:o/後:ご:o||
残り|n adj-no|||残:のこ:k/り||
少々|adv n|||少:しょう:o/々:しょう:o||
時期|n adv|||時:じ:o/期:き:o||
生涯|n|||生:しょう:o/涯:がい:o||
未来|n|||未:み:o/来:らい:o||
永遠|n adj-no adj-na|||永:えい:o/遠:えん:o||
遅れ|n|||遅:おく:k/れ||
平均|n vs vt vi|||平:へい:o/均:きん:o||
多少|adv adj-no|||多:た:o/少:しょう:o||
時刻|n|||時:じ:o/刻:こく:o||
永久|n adj-na adj-no|||永:えい:o/久:きゅう:o||
数字|n|||数:すう:o/字:じ:o||
等しい|adj-i|||等:ひと:k/し/い||
大半|n adj-no|||大:たい:o/半:はん:o||
単位|n|||単:たん:o/位:い:o||
一度に|adv|||一:いち:o/度:ど:o/に||
期間|n|||期:き:o/間:かん:o||
途端|n adv|||途:と:o/端:たん:o||
減少|n vs vt vi adj-no|||減:げん:o/少:しょう:o|増加|
開始|n vs vt vi|||開:かい:o/始:し:o|終了|
普段|adj-no n|ateji||普:ふ:o/段:だん:o||
末|n-suf n|||末:まつ:o||
差|n n-suf|||差:さ:o||
徹夜|n vs vi adj-no|||徹:てつ:o/夜:や:o||
夜明け|n|||夜:よ:k/明:あ:k/け||
連続|n vs vt vi|||連:れん:o/続:ぞく:o||
夜中|n adv|||夜:よ:k/中:なか:k||
記念|n vs vt|||記:き:o/念:ねん:o||
続き|n|||続:つづ:k/き||
年月|n|||年:ねん:o/月:げつ:o||
年中|n|||?||
組|n n-suf|||組:くみ:k||
期限|n|||期:き:o/限:げん:o||
盛り|n n-suf|||盛:さか:k/り||
秒|n|||秒:びょう:o||
切れ|n|||切:き:k/れ||
位|suf|||位:くらい:k||
間もなく|adv|uk||間:ま:k/も/な/く||
少なくとも|adv|||少:すく:k/な/く/と/も||
だらけ|n-suf|||||
その他|exp n adj-no|||そ/の/他:ほか:k||
幾分|adv n|||幾:いく:k/分:ぶん:o||
遡る|v5r vi|uk||遡:さかのぼ:k/る||
以降|n adv|||以:い:o/降:こう:o||
比較的|adv|||比:ひ:o/較:かく:o/的:てき:o||
低下|n vs vi|||低:てい:o/下:か:o||
増大|n vs vt vi|||増:ぞう:o/大:だい:o||
無数|adj-no adj-na n|||無:む:o/数:すう:o||
直後|n adv|||直:ちょく:o/後:ご:o||
直角|n adj-na adj-no|||直:ちょっ:os/角:かく:o||
先程|n adv|||先:さき:k/程:ほど:k||
予備|n adj-no|||予:よ:o/備:び:o||
未満|n-suf n adv|||未:み:o/満:まん:o||
明け方|n adv|||明:あ:k/け/方:がた:k||
正方形|n adj-no|||正:せい:o/方:ほう:o/形:けい:o||
長引く|v5k vi|||長:なが:k/引:び:kr/く||
祭日|n adj-no|||祭:さい:o/日:じつ:o||
桁|n|||桁:けた:k||
小数|n adj-no|||小:しょう:o/数:すう:o||
上昇|n vs vi adj-no|||上:じょう:o/昇:しょう:o||
時折|adv|||時:とき:k/折:おり:k||
しょっちゅう|adv|||||
古代|n adj-no|||古:こ:o/代:だい:o||
頻繁|adj-na|||頻:ひん:o/繁:ぱん:op||
早急|adj-na adj-no n|||早:さっ:o/急:きゅう:o||
きっかり|adv|on-mim||||
遅くとも|adv|||遅:おそ:k/く/と/も|早くとも|
交互|adj-no n vs|||交:こう:o/互:ご:o||
日取り|n|||日:ひ:k/取:ど:k/り||
長々|adv-to adv|||長:なが:k/々:なが:k||
今更|adv|||今:いま:k/更:さら:k||
増し|adj-na|uk||増:ま:k/し||
連休|n|||連:れん:o/休:きゅう:o||
終日|n adv|||終:しゅう:o/日:じつ:o||
夕暮れ|n|||夕:ゆう:k/暮:ぐ:kr/れ||
一部分|n|||一:いち:o/部:ぶ:o/分:ぶん:o||
目方|n|||目:め:k/方:かた:k||
未だ|adv|uk||未:いま:k/だ||
僅か|adj-na adj-no|uk||僅:わず:k/か||
今回|n adv|||今:こん:o/回:かい:o||
相当|n vs vi adj-no|||相:そう:o/当:とう:o||
程度|n adv n-suf|||程:てい:o/度:ど:o||
前もって|adv|||前:まえ:k/も/っ/て||
一旦|adv|uk||一:いっ:os/旦:たん:o||
合計|n vs vt|||合:ごう:o/計:けい:o||
迫る|v5r vi vt|||迫:せま:k/る||
莫大|adj-na|||莫:ばく:o/大:だい:o||
増す|v5s vi vt|||増:ま:k/す||
年代|n|||年:ねん:o/代:だい:o||
瞬間|n|||瞬:しゅん:o/間:かん:o||
通常|adj-no n adv|||通:つう:o/常:じょう:o||
各|pref|||各:かく:o||
最中|n|||最:さい:o/中:ちゅう:o||
一時|n|||一:いち:o/時:じ:o||
半ば|n n-suf|||半:なか:k/ば||
一瞬|n adv|||一:いっ:os/瞬:しゅん:o||
余分|adj-na n|||余:よ:o/分:ぶん:o||
予め|adv|uk||予:あらかじ:k/め||
長期|adj-no n|||長:ちょう:o/期:き:o|短期|
一斉に|adv|||一:いっ:os/斉:せい:o/に||
一定|vs vt vi|||一:いっ:os/定:てい:o||
いつでも|adv|uk||||
いつまでも|adv|uk||||
円|n|||円:えん:o||
大幅|adj-na n|||大:おお:k/幅:はば:k|小幅|
補う|v5u vt|||補:おぎな:k/う||
掛け算|n||math|掛:か:k/け/算:ざん:or||
掛ける|v1 vt|uk||掛:か:k/け/る||
風邪気味|n|||?||
かつて|adv adj-no|uk||||
間隔|n|||間:かん:o/隔:かく:o||
期間中|n adv|||期:き:o/間:かん:o/中:ちゅう:o||
規模|n|||規:き:o/模:ぼ:o||
距離|n|||距:きょ:o/離:り:o||
経過|n vs vt vi|||経:けい:o/過:か:o||
下旬|n|||下:げ:o/旬:じゅん:o||
月末|n adv|||月:げつ:o/末:まつ:o||
最高気温|n|||最:さい:o/高:こう:o/気:き:o/温:おん:o||
最低気温|n|||最:さい:o/低:てい:o/気:き:o/温:おん:o||
最大|n adj-no|||最:さい:o/大:だい:o|最小|
事前|adj-no|||事:じ:o/前:ぜん:o||
周期|n|||周:しゅう:o/期:き:o||
周辺|n n-suf|||周:しゅう:o/辺:へん:o||
従来通り|adv adj-no|||従:じゅう:o/来:らい:o/通:どお:k/り||
上旬|n|||上:じょう:o/旬:じゅん:o||
初旬|adv n|||初:しょ:o/旬:じゅん:o||
図形|n|||図:ず:o/形:けい:o||
ずらりと|adv|||||
前後|n vs vt vi|||前:ぜん:o/後:ご:o||
早朝|n adv|||早:そう:o/朝:ちょう:o||
大規模|adj-na n|||大:だい:o/規:き:o/模:ぼ:o||
体積|n|||体:たい:o/積:せき:o||
大多数|n adj-no|||大:だい:o/多:た:o/数:すう:o||
タイミング|n|||||
大量|adj-na adj-no n|||大:たい:o/量:りょう:o||
足し算|n||math|足:た:k/し/算:ざん:or||
足す|v5s vt|||足:た:k/す||
たつ|v5t vt|||||
中旬|n|||中:ちゅう:o/旬:じゅん:o||
長方形|n adj-no|||長:ちょう:o/方:ほう:o/形:けい:o||
疲れ気味|adj-na n|||疲:つか:k/れ/気:ぎ:or/味:み:o||
月日|n|||月:つき:k/日:ひ:k||
テクニック|n|||||eng:technic
所々|adv n|uk||所:ところ:k/々:どころ:k||
乏しい|adj-i|||乏:とぼ:k/し/い||
トン|n|uk||||
並ぶ|v5b vi|||並:なら:k/ぶ||
日中|n adv|||日:にっ:os/中:ちゅう:o||
配置|n vs vt|||配:はい:o/置:ち:o||
引き算|n vs vt||math|引:ひ:k/き/算:ざん:or||
引く|v5k vt vi|||引:ひ:k/く||
日ごろ|adj-no adv n|||日:ひ:k/ご/ろ||
ビタミン|n|||||ger:
微量|n adj-na adj-no|||微:び:o/量:りょう:o||
ぶかぶか|adj-no adj-na adv adv-to vs|on-mim||||
不足分|n|||不:ふ:o/足:そく:o/分:ぶん:o||
向かう|v5u vi|||向:む:k/か/う||
メンバー|n|||||
元|n|||元:もと:k||
役立つ|v5t vi|||役:やく:o/立:だ:k/つ||
夕暮れ時|n|||夕:ゆう:k/暮:ぐ:kr/れ/時:どき:k||
予定通り|adv adj-no n|||予:よ:o/定:てい:o/通:どお:k/り||
立体|n adj-no|||立:りっ:os/体:たい:o||
立方体|n|||立:りっ:os/方:ぽう:op/体:たい:o||
割り勘|n|||割:わ:k/り/勘:かん:o||
割り算|n vs vt||math|割:わ:k/り/算:ざん:or||
スペース|n|||||
今|n adj-no adv|||今:いま:k||
今日|n adv|||?||
明日|n adv|||?||
昨日|n adv|||?||
明後日|n adv|||?||
一昨日|n adv|||?||
毎日|n adv|||毎:まい:o/日:にち:o||
朝|n adv|||朝:あさ:k||
昼|n|||昼:ひる:k||
晩|n adv|||晩:ばん:o||
夜|n adv|||夜:よる:k||
夕方|n adv|||夕:ゆう:k/方:がた:k||
今朝|n adv|||?||
今晩|n adv|||今:こん:o/晩:ばん:o||
今夜|n adv|||今:こん:o/夜:や:o||
昨夜|n adv|||?||
毎朝|n adv|||毎:まい:o/朝:あさ:k||
毎晩|n adv|||毎:まい:o/晩:ばん:o||
毎週|n adv|||毎:まい:o/週:しゅう:o||
毎月|adv n|||毎:まい:o/月:つき:k||
毎年|adv n|||毎:まい:o/年:とし:k||
今週|n adv|||今:こん:o/週:しゅう:o||
先週|n adv|||先:せん:o/週:しゅう:o||
来週|n adv|||来:らい:o/週:しゅう:o||
再来週|n adv|||再:さ:o/来:らい:o/週:しゅう:o||
今月|n adv|||今:こん:o/月:げつ:o||
先月|n adv|||先:せん:o/月:げつ:o||
来月|n adv|||来:らい:o/月:げつ:o||
再来月|n adv|||再:さ:o/来:らい:o/月:げつ:o||
今年|n adv|||?||
去年|n adv|||去:きょ:o/年:ねん:o||
来年|n adv|||来:らい:o/年:ねん:o||
一昨年|n adv|||?||
再来年|n adv|||再:さ:o/来:らい:o/年:ねん:o||
年|n|||年:とし:k||
日|n|||日:ひ:k||
春|n adv|||春:はる:k||
夏|n adv|||夏:なつ:k||
秋|n adv|||秋:あき:k||
冬|n adv|||冬:ふゆ:k||
季節|n adj-no|||季:き:o/節:せつ:o||
月曜日|n adv|||月:げつ:o/曜:よう:o/日:び:k||
火曜日|n adv|||火:か:o/曜:よう:o/日:び:k||
水曜日|n adv|||水:すい:o/曜:よう:o/日:び:k||
木曜日|n adv|||木:もく:o/曜:よう:o/日:び:k||
金曜日|n adv|||金:きん:o/曜:よう:o/日:び:k||
土曜日|n adv|||土:ど:o/曜:よう:o/日:び:k||
日曜日|n adv|||日:にち:o/曜:よう:o/日:び:k||
一日|n adv|||一:いち:o/日:にち:o||
二日|n|||?||
三日|n|||三:みっ:k/日:か:k||
四日|n|||四:よっ:k/日:か:k||
五日|n|||五:いつ:k/日:か:k||
六日|n|||六:むい:k/日:か:k||
七日|n|||七:なの:k/日:か:k||
八日|n|||八:よう:k/日:か:k||
九日|n|||九:ここの:k/日:か:k||
十日|n|||十:とお:k/日:か:k||
二十日|n|||?||
二十歳|n|||?||
誕生日|n|||誕:たん:o/生:じょう:or/日:び:k||
時間|n|||時:じ:o/間:かん:o||
午前|n adv|||午:ご:o/前:ぜん:o||
午後|n adv|||午:ご:o/後:ご:o||
半|n|||半:はん:o||
半分|adv n|||半:はん:o/分:ぶん:o||
前|n|||前:まえ:k||
後|n adj-no|||後:あと:k||
先|n|||先:さき:k||
次|n adj-no|||次:つぎ:k||
昔|n adj-no adv|||昔:むかし:k||
最近|n adj-no adv|||最:さい:o/近:きん:o||
この頃|adv n|||こ/の/頃:ごろ:k||
この間|n adv|||こ/の/間:あいだ:k||
さっき|n adv|uk||||
今度|n adv|||今:こん:o/度:ど:o||
これから|exp|uk||||
もうすぐ|exp adv|uk||||
昼間|n adv|||昼:ひる:k/間:ま:k||
正月|n|||正:しょう:o/月:がつ:o||
時代|n|||時:じ:o/代:だい:o||
将来|n adv vt|||将:しょう:o/来:らい:o||
最初|adj-no n adv|||最:さい:o/初:しょ:o||
最後|n|||最:さい:o/後:ご:o||
終わり|n|||終:お:k/わ/り||
初め|n adv|||初:はじ:k/め||
途中|n adv|||途:と:o/中:ちゅう:o||
間|n|||間:あいだ:k||
昼休み|n adv|||昼:ひる:k/休:やす:k/み||
夏休み|n|||夏:なつ:k/休:やす:k/み||
休み|n|||休:やす:k/み||
一|num pref|||一:いち:o||
二|num|||二:に:o||
三|num|||三:さん:o||
四|num|||四:よん:k||
五|num|||五:ご:o||
六|num|||六:ろく:o||
七|num|||七:なな:k||
八|num|||八:はち:o||
九|num|||九:きゅう:o||
十|num|||十:じゅう:o||
百|num|||百:ひゃく:o||
千|num|||千:せん:o||
万|num|||万:まん:o||
億|num|||億:おく:o||
ゼロ|n|||||
零|n|||零:れい:o||
一つ|num|||一:ひと:k/つ||
二つ|num|||二:ふた:k/つ||
三つ|num|||三:みっ:k/つ||
四つ|num|||四:よっ:k/つ||
五つ|num|||五:いつ:k/つ||
六つ|num|||六:むっ:k/つ||
七つ|num|||七:なな:k/つ||
八つ|num|||八:やっ:k/つ||
九つ|num|||九:ここの:k/つ||
番号|n|||番:ばん:o/号:ごう:o||
グラム|n|uk||||
キロ|pref|||||fre:
メートル|n|uk||||fre:mètre
一番|n adj-no|||一:いち:o/番:ばん:o||
倍|n adj-no|||倍:ばい:o||
以上|n-suf|||以:い:o/上:じょう:o|以下|
以下|n-suf|||以:い:o/下:か:o|以上|
以内|n n-suf adv|||以:い:o/内:ない:o||
以外|n-suf|||以:い:o/外:がい:o||
全部|n adj-no adv|||全:ぜん:o/部:ぶ:o||
点|n|||点:てん:o||
両方|n adj-no|||両:りょう:o/方:ほう:o||
一度|n adv|||一:いち:o/度:ど:o||
一枚|n|||一:いち:o/枚:まい:o||
一本|n|||一:いっ:os/本:ぽん:op||
一冊|n|||一:いっ:os/冊:さつ:o||
一匹|n|||一:いっ:os/匹:ぴき:kp||
一台|n|||一:いち:o/台:だい:o||
一個|n|||一:いっ:os/個:こ:o||
一回|n adv|||一:いっ:os/回:かい:o||
一月|n|||一:いち:o/月:がつ:o||
二月|n|||二:に:o/月:がつ:o||
三月|n|||三:さん:o/月:がつ:o||
四月|n|||四:し:o/月:がつ:o||
五月|n|||五:ご:o/月:がつ:o||
六月|n|||六:ろく:o/月:がつ:o||
七月|n|||七:しち:o/月:がつ:o||
八月|n|||八:はち:o/月:がつ:o||
九月|n|||九:く:o/月:がつ:o||
十月|n|||十:じゅう:o/月:がつ:o||
十一月|n|||十:じゅう:o/一:いち:o/月:がつ:o||
十二月|n|||十:じゅう:o/二:に:o/月:がつ:o||
何時|n|||何:なん:k/時:じ:o||
一分|n|||一:いっ:os/分:ぷん:op||
一年|n|||一:いち:o/年:ねん:o||
一か月|n|||一:いっ:os/か/月:げつ:o||
一週間|n|||一:いっ:os/週:しゅう:o/間:かん:o||
一歳|n adj-no|||一:いっ:os/歳:さい:o||
一階|n|||一:いっ:os/階:かい:o||
週末|adv n|||週:しゅう:o/末:まつ:o||
少年|n|||少:しょう:o/年:ねん:o||
人間|n|||人:にん:o/間:げん:or||
少女|n|||少:しょう:o/女:じょ:o||
母親|n|||母:はは:k/親:おや:k||
他人|n|||他:た:o/人:にん:o||
父親|n|||父:ちち:k/親:おや:k||
老人|n|||老:ろう:o/人:じん:o||
名|n|||名:な:k||
全員|n adv|||全:ぜん:o/員:いん:o||
姿|n|||姿:すがた:k||
出身|n|||出:しゅっ:os/身:しん:o||
美人|n|||美:び:o/人:じん:o||
仲間|n|||仲:なか:k/間:ま:k||
人類|n|||人:じん:o/類:るい:o||
育つ|v5t vi|||育:そだ:k/つ||
婦人|n|dated||婦:ふ:o/人:じん:o||
人物|n|||人:じん:o/物:ぶつ:o||
自身|n n-suf|||自:じ:o/身:しん:o||
様子|n|||様:よう:o/子:す:o||
夫人|n n-suf|hon||夫:ふ:o/人:じん:o||
夫婦|n|||夫:ふう:o/婦:ふ:o||
生まれ|n|||生:う:k/ま/れ||
個人|n|||個:こ:o/人:じん:o||
双子|n|||双:ふた:k/子:ご:kr||
離婚|n vs vi|||離:り:o/婚:こん:o||
姉妹|n|||姉:し:o/妹:まい:o||
幼い|adj-i|||幼:おさな:k/い||
青年|n|||青:せい:o/年:ねん:o||
一人一人|adv n|||一:ひと:k/人:り:k/一:ひと:k/人:り:k||
婚約|n vs vi adj-no|||婚:こん:o/約:やく:o||
独身|adj-no n|||独:どく:o/身:しん:o||
成人|n vs vi|||成:せい:o/人:じん:o||
主婦|n|||主:しゅ:o/婦:ふ:o||
親戚|n|||親:しん:o/戚:せき:o||
恋人|n|||恋:こい:k/人:びと:kr||
亡くす|v5s vt|||亡:な:k/く/す||
本人|n|||本:ほん:o/人:にん:o||
誕生|n vs vi|||誕:たん:o/生:じょう:or||
墓|n|||墓:はか:k||
孫|n|||孫:まご:k||
迷子|n|||?||
姓|n|||姓:せい:o||
従姉妹|n|uk||?||
児童|n|||児:じ:o/童:どう:o||
叔父|n|||?||
叔母|n|||?||
主人|n|||主:しゅ:o/人:じん:o||
夫妻|n|||夫:ふ:o/妻:さい:o||
自宅|n|||自:じ:o/宅:たく:o||
甘やかす|v5s vt|||甘:あま:k/や/か/す||
祖先|n|||祖:そ:o/先:せん:o||
葬式|n|||葬:そう:o/式:しき:o||
親類|n|||親:しん:o/類:るい:o||
育児|n vs vi|||育:いく:o/児:じ:o||
末っ子|n|||末:すえ:k/っ/子:こ:k||
父母|n|||父:ふ:o/母:ぼ:o||
孝行|n vs adj-na|||孝:こう:o/行:こう:o||
紳士|n|||紳:しん:o/士:し:o||
養う|v5u vt|||養:やしな:k/う||
群衆|n|||群:ぐん:o/衆:しゅう:o||
世代|n|||世:せ:o/代:だい:o||
孤児|n adj-no|||孤:こ:o/児:じ:o||
自立|n vs vi adj-no|||自:じ:o/立:りつ:o||
育ち|n|||育:そだ:k/ち||
家出|n vs vi|||家:いえ:k/出:で:k||
一同|n n-suf|||一:いち:o/同:どう:o||
同い年|n adj-no|||同:おな:k/い/年:どし:kr||
お袋|n|col uk||お/袋:ふくろ:k||
墓地|n|||墓:ぼ:o/地:ち:o||
故郷|n|||故:こ:o/郷:きょう:o||
一家|n|||一:いっ:os/家:か:o||
不在|n adj-no|||不:ふ:o/在:ざい:o||
女子|n|||女:じょ:o/子:し:o||
連中|n|||連:れん:o/中:ちゅう:o||
集団|n|||集:しゅう:o/団:だん:o||
人種|n adj-no|||人:じん:o/種:しゅ:o||
自己|n adj-no|||自:じ:o/己:こ:o||
集まり|n|||集:あつ:k/ま/り||
お母様|n|hon||?||
お父様|n|hon||?||
奥様|n|pol||奥:おく:k/様:さま:k||
坊ちゃん|n|hon||坊:ぼっ:o/ち/ゃ/ん||
親孝行|n vs vi adj-na|||親:おや:k/孝:こう:o/行:こう:o|親不孝|
気遣い|n|||気:き:o/遣:づか:k/い||
後輩|n|||後:こう:o/輩:はい:o||
コミュニケーション|n|||||
子孫|n|||子:し:o/孫:そん:o||
実家|n|||実:じっ:os/家:か:o||
先輩|n suf|||先:せん:o/輩:ぱい:op||
祖父母|n|||祖:そ:o/父:ふ:o/母:ぼ:o||
知人|n|||知:ち:o/人:じん:o||
年上|n adj-no|||年:とし:k/上:うえ:k||
年下|n adj-no|||年:とし:k/下:した:k||
一人っ子|n|||一:ひと:k/人:り:k/っ/子:こ:k||
目下|n|||目:め:k/下:した:k||
人|n|||人:ひと:k||
一人|n|||一:ひと:k/人:り:k||
二人|n|||二:ふた:k/人:り:k||
大勢|n adj-no|||大:おお:k/勢:ぜい:o||
家族|n|||家:か:o/族:ぞく:o||
両親|n|||両:りょう:o/親:しん:o||
父|n|hum||父:ちち:k||
母|n|hum||母:はは:k||
お父さん|n|hon||?||
お母さん|n|hon||?||
兄|n|||兄:あに:k||
姉|n|||姉:あね:k||
弟|n|||弟:おとうと:k||
妹|n|||妹:いもうと:k||
お兄さん|n|hon||?||
お姉さん|n|hon||?||
兄弟|n|||兄:きょう:o/弟:だい:o||
おじいさん|n|uk||||
おばあさん|n|uk||||
おじさん|n|hon fam uk||||
おばさん|n|hon fam uk||||
奥さん|n|hon||奥:おく:k/さ/ん||
子供|n|||子:こ:k/供:ども:k||
男|n|||男:おとこ:k||
女|n|||女:おんな:k||
男の子|exp n|||男:おとこ:k/の/子:こ:k||
女の子|exp n|||女:おんな:k/の/子:こ:k||
大人|n adj-no adj-na|||?||
外国人|n|||外:がい:o/国:こく:o/人:じん:o||
警官|n|||警:けい:o/官:かん:o||
医者|n|||医:い:o/者:しゃ:o||
結婚|n vs vi|||結:けっ:os/婚:こん:o||
祖父|n|||祖:そ:o/父:ふ:o||
祖母|n|||祖:そ:o/母:ぼ:o||
親|n|||親:おや:k||
夫|n|||夫:おっと:k||
妻|n|||妻:つま:k||
家内|n|hum||家:か:o/内:ない:o||
ご主人|n|hon||ご/主:しゅ:o/人:じん:o||
息子|n|||?||
娘|n|||娘:むすめ:k||
お子さん|n|hon||お/子:こ:k/さ/ん||
お嬢さん|n|pol||お/嬢:じょう:o/さ/ん||
子|n n-suf|||子:こ:k||
赤ちゃん|n|||赤:あか:k/ち/ゃ/ん||
赤ん坊|n|||赤:あか:k/ん/坊:ぼう:o||
男性|n adj-no|||男:だん:o/性:せい:o||
女性|n adj-no|||女:じょ:o/性:せい:o||
お金持ち|n|||お/金:かね:k/持:も:k/ち||
客|n|||客:きゃく:o||
泥棒|n vs vt|||泥:どろ:k/棒:ぼう:o||
すり|n|uk||||
おまわりさん|n|fam uk||||
日本人|n|||?||
会社員|n|||会:かい:o/社:しゃ:o/員:いん:o||
何人|n|||何:なん:k/人:にん:o||
パパ|n|fam||||
ママ|n|fam||||
考え|n|||考:かんが:k/え||
事実|n|||事:じ:o/実:じつ:o||
人生|n|||人:じん:o/生:せい:o||
行動|n vs vi adj-no|||行:こう:o/動:どう:o||
価値|n|||価:か:o/値:ち:o||
方法|n|||方:ほう:o/法:ほう:o||
困難|n adj-na|||困:こん:o/難:なん:o||
決心|n vs vt|||決:けっ:os/心:しん:o||
目的|n|||目:もく:o/的:てき:o||
件|n ctr|||件:けん:o||
神|n|||神:かみ:k||
判断|n vs vt|||判:はん:o/断:だん:o||
存在|n vs vi|||存:そん:o/在:ざい:o||
決定|n vs vt vi|||決:けっ:os/定:てい:o||
次第|suf|||次:し:o/第:だい:o||
状況|n|||状:じょう:o/況:きょう:o||
状態|n|||状:じょう:o/態:たい:o||
変化|n vs vi|||変:へん:o/化:か:o||
種類|n|||種:しゅ:o/類:るい:o||
傾向|n|||傾:けい:o/向:こう:o||
違い|n|||違:ちが:k/い||
手段|n|||手:しゅ:o/段:だん:o||
実現|n vs vt vi|||実:じつ:o/現:げん:o||
一致|n vs vi|||一:いっ:os/致:ち:o||
物事|n|||物:もの:k/事:ごと:kr||
想像|n vs vt|||想:そう:o/像:ぞう:o||
評価|n vs vt|||評:ひょう:o/価:か:o||
考慮|n vs vt|||考:こう:o/慮:りょ:o||
結論|n vs vi|||結:けつ:o/論:ろん:o||
同様|adj-no adj-na n n-suf|||同:どう:o/様:よう:o||
調子|n|||調:ちょう:o/子:し:o||
可能|adj-na n|||可:か:o/能:のう:o||
基づく|v5k vi|||基:もと:k/づ/く||
予想|n vs vt adj-no|||予:よ:o/想:そう:o||
目標|n|||目:もく:o/標:ひょう:o||
現実|n|||現:げん:o/実:じつ:o||
限る|v5r vt vi|||限:かぎ:k/る||
内容|n|||内:ない:o/容:よう:o||
事情|n|||事:じ:o/情:じょう:o||
区別|n vs vt|||区:く:o/別:べつ:o||
チャンス|n|||||
流れ|n|||流:なが:k/れ||
構成|n vs vt|||構:こう:o/成:せい:o||
直接|adj-na n adj-no adv|||直:ちょく:o/接:せつ:o||
謎|n|||謎:なぞ:k||
魅力|n|||魅:み:o/力:りょく:o||
覚悟|n vs vt|||覚:かく:o/悟:ご:o||
比較|n vs vt|||比:ひ:o/較:かく:o||
被害|n|||被:ひ:o/害:がい:o||
疑問|n adj-na|||疑:ぎ:o/問:もん:o||
混乱|n vs vi|||混:こん:o/乱:らん:o||
要素|n|||要:よう:o/素:そ:o||
印|n|||印:しるし:k||
納得|n vs vt vi|||納:なっ:o/得:とく:o||
効果|n adj-no|||効:こう:o/果:か:o||
適用|n vs vt|||適:てき:o/用:よう:o||
当たり前|adj-no adj-na n|||当:あ:k/た/り/前:まえ:k||
主義|n|||主:しゅ:o/義:ぎ:o||
維持|n vs vt|||維:い:o/持:じ:o||
障害|n vs vt|||障:しょう:o/害:がい:o||
一種|n|||一:いっ:os/種:しゅ:o||
克服|n vs vt|||克:こく:o/服:ふく:o||
常識|n|||常:じょう:o/識:しき:o||
関連|n vs vi|||関:かん:o/連:れん:o||
共通|adj-no adj-na n vs vi|||共:きょう:o/通:つう:o||
質|n n-suf|||質:しつ:o||
発達|n vs vi|||発:はっ:os/達:たつ:o||
逆|adj-no adj-na n|||逆:ぎゃく:o||
連想|n vs vt|||連:れん:o/想:そう:o||
見解|n|||見:けん:o/解:かい:o||
一般|adj-no n|||一:いっ:os/般:ぱん:op||
重視|n vs vt|||重:じゅう:o/視:し:o||
理想|n adj-no|||理:り:o/想:そう:o||
策|n n-suf|||策:さく:o||
特徴|n|||特:とく:o/徴:ちょう:o||
悪魔|n|||悪:あく:o/魔:ま:o||
限界|n adj-no|||限:げん:o/界:かい:o||
活気|n|||活:かっ:os/気:き:o||
現状|n adj-no|||現:げん:o/状:じょう:o||
起源|n|||起:き:o/源:げん:o||
予期|n vs vt|||予:よ:o/期:き:o||
真理|n adj-no|||真:しん:o/理:り:o||
例外|n adj-no|||例:れい:o/外:がい:o||
創造|n vs vt|||創:そう:o/造:ぞう:o||
仮定|n vs vt|||仮:か:o/定:てい:o||
典型|n|||典:てん:o/型:けい:o||
契機|n|||契:けい:o/機:き:o||
限り|n|||限:かぎ:k/り||
当てはまる|v5r vi|uk||当:あ:k/て/は/ま/る||
仕方がない|exp adj-i|||仕:し:o/方:かた:k/が/な/い||
目指す|v5s vt|||目:め:k/指:ざ:kr/す||
向け|n-suf|||向:む:k/け||
目立つ|v5t vi|||目:め:k/立:だ:k/つ||
属する|vs-s vi|||属:ぞく:o/す/る||
怪しい|adj-i|||怪:あや:k/し/い||
非|n|||非:ひ:o||
過失|n|||過:か:o/失:しつ:o||
本来|adv n adj-no|||本:ほん:o/来:らい:o||
矛盾|n vs vi|||矛:む:o/盾:じゅん:o||
空想|n vs vt adj-no|||空:くう:o/想:そう:o||
成立|n vs vi|||成:せい:o/立:りつ:o||
思い込む|v5m vi|||思:おも:k/い/込:こ:k/む||
形式|n|||形:けい:o/式:しき:o||
災難|n|||災:さい:o/難:なん:o||
基盤|n|||基:き:o/盤:ばん:o||
分布|n vs vi|||分:ぶん:o/布:ぷ:op||
特色|n|||特:とく:o/色:しょく:o||
並行|n vs vi adj-no|||並:へい:o/行:こう:o||
真実|n adj-no adj-na|||真:しん:o/実:じつ:o||
確信|n vs vt|||確:かく:o/信:しん:o||
行為|n|||行:こう:o/為:い:o||
勝る|v5r vi|||勝:まさ:k/る||
見込み|n|||見:み:k/込:こ:k/み||
運命|n adj-no|||運:うん:o/命:めい:o||
直面|n vs vi|||直:ちょく:o/面:めん:o||
犠牲|n|||犠:ぎ:o/牲:せい:o||
余地|n|||余:よ:o/地:ち:o||
見なす|v5s vt|uk||見:み:k/な/す||
値する|vs-i vi|||値:あたい:k/す/る||
幽霊|n|||幽:ゆう:o/霊:れい:o||
詳細|n|||詳:しょう:o/細:さい:o||
富む|v5m vi|||富:と:k/む||
真相|n|||真:しん:o/相:そう:o||
扱い|n|||扱:あつか:k/い||
発生|n vs vi vt|||発:はっ:os/生:せい:o||
反応|n vs vi|||反:はん:o/応:のう:o||
成り立つ|v5t vi|||成:な:k/り/立:た:k/つ||
過ち|n|||過:あやま:k/ち||
類|n n-suf|||類:るい:o||
動き|n|||動:うご:k/き||
体験|n vs vt|||体:たい:o/験:けん:o||
不可欠|adj-na n|||不:ふ:o/可:か:o/欠:けつ:o||
対応|n vs vi|||対:たい:o/応:おう:o||
根拠|n|||根:こん:o/拠:きょ:o||
適応|n vs vi|||適:てき:o/応:おう:o||
要する|vs-s vt|||要:よう:o/す/る||
伴う|v5u vi vt|||伴:ともな:k/う||
決意|n vs vt|||決:けつ:o/意:い:o||
反する|vs-s vi|||反:はん:o/す/る||
当て|n|||当:あ:k/て||
調和|n vs vi adj-no|||調:ちょう:o/和:わ:o||
魂|n|||魂:たましい:k||
向上|n vs vi|||向:こう:o/上:じょう:o||
試み|n|||試:こころ:k/み||
理性|n|||理:り:o/性:せい:o||
混同|n vs vt|||混:こん:o/同:どう:o||
見地|n|||見:けん:o/地:ち:o||
教訓|n vs vt|||教:きょう:o/訓:くん:o||
象徴|n vs vt|||象:しょう:o/徴:ちょう:o||
密接|adj-na n vi|||密:みっ:os/接:せつ:o||
良心|n|||良:りょう:o/心:しん:o||
視野|n|||視:し:o/野:や:o||
境遇|n|||境:きょう:o/遇:ぐう:o||
排除|n vs vt|||排:はい:o/除:じょ:o||
不明|adj-na n|||不:ふ:o/明:めい:o||
除外|n vs vt|||除:じょ:o/外:がい:o||
恵み|n|||恵:めぐ:k/み||
帯びる|v1 vt|||帯:お:k/び/る||
相応|adj-na adj-no n vs vi|||相:そう:o/応:おう:o||
専用|n vs vt n-suf adj-no|||専:せん:o/用:よう:o||
復活|n vs vt vi|||復:ふっ:os/活:かつ:o||
使命|n|||使:し:o/命:めい:o||
奨励|n vs vt|||奨:しょう:o/励:れい:o||
固有|adj-no adj-na|||固:こ:o/有:ゆう:o||
究極|adj-no n vs vi|||究:きゅう:o/極:きょく:o||
圧倒|vs vt n|||圧:あっ:os/倒:とう:o||
不吉|adj-na n|||不:ふ:o/吉:きつ:o||
方式|n|||方:ほう:o/式:しき:o||
予感|n vs vt|||予:よ:o/感:かん:o||
逆転|n vs vt vi|||逆:ぎゃく:o/転:てん:o||
軽減|n vs vt vi|||軽:けい:o/減:げん:o||
あべこべ|adj-no adj-na n|on-mim||||
増強|n vs vt|||増:ぞう:o/強:きょう:o||
不調|n adj-no adj-na|||不:ふ:o/調:ちょう:o||
模索|n vs vt|||模:も:o/索:さく:o||
出来事|n|||出:で:k/来:き:k/事:ごと:kr||
一方|n|||一:いっ:os/方:ぽう:op||
生じる|v1 vt vi|||生:しょう:o/じ/る||
発展|n vs vi|||発:はっ:os/展:てん:o||
思想|n|||思:し:o/想:そう:o||
選択|n vs vt|||選:せん:o/択:たく:o||
及ぶ|v5b vi|||及:およ:k/ぶ||
事柄|n|||事:こと:k/柄:がら:k||
順調|adj-na n|||順:じゅん:o/調:ちょう:o||
行い|n|||行:おこな:k/い||
占める|v1 vt|||占:し:k/め/る||
機|n|||機:き:o||
悟る|v5r vt vi|||悟:さと:k/る||
対象|n adj-no|||対:たい:o/象:しょう:o||
後者|n|||後:こう:o/者:しゃ:o||
要点|n|||要:よう:o/点:てん:o||
予測|n vs vt|||予:よ:o/測:そく:o||
意図|n vs vt|||意:い:o/図:と:o||
依存|n vs vt vi|||依:い:o/存:ぞん:o||
役割|n|||役:やく:o/割:わり:k||
活用|n vs vt vi|||活:かつ:o/用:よう:o||
決断|n vs vt|||決:けつ:o/断:だん:o||
動機|n|||動:どう:o/機:き:o||
推測|n vs vt adj-no|||推:すい:o/測:そく:o||
前者|n|||前:ぜん:o/者:しゃ:o||
安定|n vs vi|||安:あん:o/定:てい:o||
観点|n|||観:かん:o/点:てん:o||
特有|adj-no adj-na|||特:とく:o/有:ゆう:o||
性質|n|||性:せい:o/質:しつ:o||
悪|n|||悪:あく:o|善|
挑戦|n vs vi|||挑:ちょう:o/戦:せん:o||
例える|v1 vt|||例:たと:k/え/る||
基本|n adj-no|||基:き:o/本:ほん:o||
認識|n vs vt|||認:にん:o/識:しき:o||
背景|n|||背:はい:o/景:けい:o||
現象|n|||現:げん:o/象:しょう:o||
祈り|n|||祈:いの:k/り||
見通し|n|||見:み:k/通:とお:k/し||
アイデア|n|||||
あがる|v5r vi vt||||下がる|
温かみ|n|||温:あたた:k/か/み||
頭に来る|exp vk|||頭:あたま:k/に/来:く:k/る||
頭を冷やす|exp v5s|||頭:あたま:k/を/冷:ひ:k/や/す||
厚み|n|||厚:あつ:k/み||
甘み|n|||甘:あま:k/み||
怪しむ|v5m vt|||怪:あや:k/し/む||
ありがたさ|n|uk||||
言い張る|v5r vt|||言:い:k/い/張:は:k/る||
痛む|v5m vi|||痛:いた:k/む||
薄まる|v5r vi|||薄:うす:k/ま/る||
薄める|v1 vt|||薄:うす:k/め/る||
打ち合わせ|n vs vt|||打:う:k/ち/合:あ:k/わ/せ||
打ち消す|v5s vt|||打:う:k/ち/消:け:k/す||
うらやむ|v5m vt|||||
惜しむ|v5m vt|||惜:お:k/し/む||
落ち込む|v5m vi|||落:お:k/ち/込:こ:k/む||
各々|n adv|||?||
面白み|n|||面:おも:k/白:しろ:k/み||
重み|n|||重:おも:k/み||
お詫び|n vs vi|||お/詫:わ:k/び||
悲しみ|n|||悲:かな:k/し/み||
かゆみ|n|uk||||
辛み|n|||辛:から:k/み||
きっかけ|n|uk||||
苦情|n|||苦:く:o/情:じょう:o||
くたびれる|v1 vi|uk||||
くつろぐ|v5g vi|uk||||
苦しみ|n|||苦:くる:k/し/み||
くるむ|v5m vt|uk||||
クレーム|n|||||
コントロール|n vs vt|||||
寂しさ|n|||寂:さび:k/し/さ||
サポート|n vs vt|||||
サンプル|n|||||
試供品|n|||試:し:o/供:きょう:o/品:ひん:o||
静める|v1 vt|||静:しず:k/め/る||
親しみ|n|||親:した:k/し/み||
親しむ|v5m vi|||親:した:k/し/む||
ジャンル|n|||||fre:
スケジュール|n|||||
正確さ|n|||正:せい:o/確:かく:o/さ||
背負う|v5u vt vi|||背:せ:k/負:お:k/う||
それぞれ|adv n adj-no|uk||||
高める|v1 vt|||高:たか:k/め/る||
楽しみ|n adj-na|||楽:たの:k/し/み||
使い道|n|||使:つか:k/い/道:みち:k||
強まる|v5r vi|||強:つよ:k/ま/る||
強み|n|||強:つよ:k/み|弱み|
強める|v1 vt|||強:つよ:k/め/る||
でたらめ|n adj-na|uk||||
転居|n vs vi|||転:てん:o/居:きょ:o||
トレーニング|n vs vi|||||
苦み|n adj-no|||苦:にが:k/み||
早まる|v5r vi|||早:はや:k/ま/る||
早める|v1 vt|||早:はや:k/め/る||
速まる|v5r vi|||速:はや:k/ま/る||
速める|v1 vt|||速:はや:k/め/る||
腹が立つ|exp v5t|||腹:はら:k/が/立:た:k/つ||
引き返す|v5s vi|||引:ひ:k/き/返:かえ:k/す||
広める|v1 vt|||広:ひろ:k/め/る||
深まる|v5r vi|||深:ふか:k/ま/る||
深み|n|||深:ふか:k/み||
深める|v1 vt|||深:ふか:k/め/る||
へこむ|v5m vi|||||
報じる|v1 vt vi|||報:ほう:o/じ/る||
参る|v5r vi vt|hum||参:まい:k/る||
負かす|v5s vt|||負:ま:k/か/す||
丸める|v1 vt|||丸:まる:k/め/る||
ミーティング|n|||||
メッセージ|n|||||
持ち直す|v5s vi vt|||持:も:k/ち/直:なお:k/す||
用途|n|||用:よう:o/途:と:o||
弱まる|v5r vi|||弱:よわ:k/ま/る||
弱み|n|||弱:よわ:k/み|強み|
弱める|v1 vt|||弱:よわ:k/め/る||
リラックス|n vs vi|||||
レジャー|n|||||
涼む|v5m vi|||涼:すず:k/む||
マナー|n|||||
丸まる|v5r vi|||丸:まる:k/ま/る||
丸み|n|||丸:まる:k/み||
事|n|uk||事:こと:k||
意見|n vs vt vi|||意:い:o/見:けん:o||
理由|n|||理:り:o/由:ゆう:o||
訳|n|||訳:わけ:k||
場合|n|||場:ば:k/合:あい:k||
機会|n|||機:き:o/会:かい:o||
関係|n vs vi|||関:かん:o/係:けい:o||
注意|n vs vi vt|||注:ちゅう:o/意:い:o||
失敗|n vs vt vi|||失:しっ:os/敗:ぱい:op||
利用|n vs vt|||利:り:o/用:よう:o||
仕方|n|||仕:し:o/方:かた:k||
つもり|n|uk||||
はず|n|uk||||
ため|n adv|uk||||
よう|n-suf n|uk||||
ほど|n adv|uk||||
代わり|n adj-no|||代:か:k/わ/り||
おかげ|n|uk||||
音|n|||音:おと:k||
匂い|n|||匂:にお:k/い||
うそ|n|uk||||
別|n|||別:べつ:o||
タイプ|n vt|||||
格好|n|||格:かっ:os/好:こう:o||
縦|n|||縦:たて:k||
重要|adj-na|||重:じゅう:o/要:よう:o||
激しい|adj-i|||激:はげ:k/し/い||
偉大|adj-na|||偉:い:o/大:だい:o||
完全|adj-na adj-no n|||完:かん:o/全:ぜん:o||
優れる|v1 vi|||優:すぐ:k/れ/る||
正確|adj-na n|||正:せい:o/確:かく:o||
明らか|adj-na|||明:あき:k/ら/か||
最高|adj-no adj-na n|||最:さい:o/高:こう:o|最低|
不思議|adj-na n|||不:ふ:o/思:し:o/議:ぎ:o||
容易|adj-na n|||容:よう:o/易:い:o||
奇妙|adj-na n|||奇:き:o/妙:みょう:o||
楽|n adj-na|||楽:らく:o||
硬い|adj-i|||硬:かた:k/い||
様々|adj-na n|||様:さま:k/々:ざま:kr||
唯一|adj-no n adv|||唯:ゆい:o/一:いつ:o||
無事|n adj-na|||無:ぶ:o/事:じ:o||
大した|adj-pn|||大:たい:o/し/た||
深刻|adj-na n|||深:しん:o/刻:こく:o||
重大|adj-na n|||重:じゅう:o/大:だい:o||
きつい|adj-i|||||
本物|n adj-no|||本:ほん:o/物:もの:k||
新た|adj-na|||新:あら:k/た||
貴重|adj-na n|||貴:き:o/重:ちょう:o||
急速|adj-na n|||急:きゅう:o/速:そく:o||
濃い|adj-i|||濃:こ:k/い||
有利|adj-na n|||有:ゆう:o/利:り:o||
鋭い|adj-i|||鋭:するど:k/い||
穏やか|adj-na|||穏:おだ:k/や/か||
巨大|adj-na n|||巨:きょ:o/大:だい:o||
独特|n adj-no adj-na|||独:どく:o/特:とく:o||
異常|adj-na n|||異:い:o/常:じょう:o|正常|
真っ赤|adj-na n|||?||
単なる|adj-pn|||単:たん:o/な/る||
非常|n|||非:ひ:o/常:じょう:o||
妙|adj-na n|||妙:みょう:o||
微妙|adj-na n|||微:び:o/妙:みょう:o||
最低|adj-no adj-na n|||最:さい:o/低:てい:o|最高|
上等|adj-no adj-na n|||上:じょう:o/等:とう:o||
余計|adj-na|||余:よ:o/計:けい:o||
高度|n|||高:こう:o/度:ど:o||
灰色|n adj-no|||灰:はい:k/色:いろ:k||
真っ青|adj-na n|||?||
真っ暗|adj-na n|||真:ま:k/っ/暗:くら:k||
高級|adj-na adj-no n|||高:こう:o/級:きゅう:o|低級|
的確|adj-na n|||的:てき:o/確:かく:o||
真っ黒|adj-na adj-no n|||真:ま:k/っ/黒:くろ:k||
透明|adj-na adj-no n|||透:とう:o/明:めい:o||
茶色い|adj-i|||茶:ちゃ:o/色:いろ:k/い||
素早い|adj-i|||素:す:o/早:ばや:kr/い||
独自|adj-no adj-na n|||独:どく:o/自:じ:o||
滑らか|adj-na|||滑:なめ:k/ら/か||
単調|adj-na n|||単:たん:o/調:ちょう:o||
鮮やか|adj-na|||鮮:あざ:k/や/か||
有望|adj-na n|||有:ゆう:o/望:ぼう:o||
良質|adj-na adj-no n|||良:りょう:o/質:しつ:o||
あっさり|adv-to vs|on-mim||||
無意味|adj-na n|||無:む:o/意:い:o/味:み:o||
緩やか|adj-na|||緩:ゆる:k/や/か||
尊い|adj-i|||尊:とうと:k/い||
頑丈|adj-na n|||頑:がん:o/丈:じょう:o||
壮大|adj-na n|||壮:そう:o/大:だい:o||
ややこしい|adj-i|||||
紛らわしい|adj-i|||紛:まぎ:k/ら/わ/し/い||
確実|adj-na n|||確:かく:o/実:じつ:o||
適切|adj-na n|||適:てき:o/切:せつ:o||
臭い|adj-i|||臭:くさ:k/い||
主要|adj-na n|||主:しゅ:o/要:よう:o||
不利|n adj-na|||不:ふ:o/利:り:o||
見事|adj-na adv|||見:み:k/事:ごと:kr||
稀|adj-na|uk||稀:まれ:k||
明確|adj-na|||明:めい:o/確:かく:o||
明白|adj-na|||明:めい:o/白:はく:o||
意外|adj-na adv-to n|||意:い:o/外:がい:o||
最善|n adj-no|||最:さい:o/善:ぜん:o||
単純|adj-na n|||単:たん:o/純:じゅん:o|複雑|
粗末|adj-na n|||粗:そ:o/末:まつ:o||
有益|adj-na n|||有:ゆう:o/益:えき:o||
適度|adj-na adj-no n|||適:てき:o/度:ど:o||
急激|adj-na|||急:きゅう:o/激:げき:o||
生き生き|adv adv-to vs|||生:い:k/き/生:い:k/き||
簡潔|adj-na|||簡:かん:o/潔:けつ:o||
醜い|adj-i|||醜:みにく:k/い||
極端|n adj-na|||極:きょく:o/端:たん:o||
あきらめる|v1 vt|||||
あきれる|v1 vi|||||
あこがれる|v1 vi|||||
荒い|adj-i|||荒:あら:k/い||
粗い|adj-i|||粗:あら:k/い||
慌ただしい|adj-i|||慌:あわ:k/た/だ/し/い||
未だに|adv|||未:いま:k/だ/に||
今や|adv|||今:いま:k/や||
裏|n|||裏:うら:k|表|
改築|n vs vt|||改:かい:o/築:ちく:o||
改良|n vs vt|||改:かい:o/良:りょう:o||
形|n|||形:かたち:k||
勝手|n adj-na|||勝:かっ:ks/手:て:k||
気軽|adj-na|||気:き:o/軽:がる:kr||
気まぐれ|n|||気:き:o/ま/ぐ/れ||
気まずい|adj-i|||気:き:o/ま/ず/い||
休業|n vs vi|||休:きゅう:o/業:ぎょう:o||
気楽|adj-na n|||気:き:o/楽:らく:o||
くどい|adj-i|uk||||
険しい|adj-i|||険:けわ:k/し/い||
純粋|adj-na adj-no n|||純:じゅん:o/粋:すい:o||
たくましい|adj-i|uk||||
頼もしい|adj-i|||頼:たの:k/も/し/い||
適当|adj-na n|||適:てき:o/当:とう:o||
何しろ|adv|||何:なに:k/し/ろ||
何となく|adv|uk||何:なん:k/と/な/く||
鈍い|adj-i|||鈍:にぶ:k/い||
評論|n vs vt|||評:ひょう:o/論:ろん:o||
やかましい|adj-i|uk||||
有力|adj-na n|||有:ゆう:o/力:りょく:o||
大きい|adj-i|||大:おお:k/き/い||
大きな|adj-pn|||大:おお:k/き/な||
小さい|adj-i|||小:ちい:k/さ/い||
小さな|adj-pn|||小:ちい:k/さ/な||
新しい|adj-i|||新:あたら:k/し/い||
古い|adj-i|||古:ふる:k/い||
いい|adj-ix|||||
悪い|adj-i|||悪:わる:k/い||
多い|adj-i|||多:おお:k/い||
少ない|adj-i|||少:すく:k/な/い||
長い|adj-i|||長:なが:k/い|短い|
短い|adj-i|||短:みじか:k/い|長い|
低い|adj-i|||低:ひく:k/い|高い|
広い|adj-i|||広:ひろ:k/い||
狭い|adj-i|||狭:せま:k/い||
太い|adj-i|||太:ふと:k/い||
細い|adj-i|||細:ほそ:k/い||
厚い|adj-i|||厚:あつ:k/い||
薄い|adj-i|||薄:うす:k/い||
重い|adj-i|||重:おも:k/い|軽い|
軽い|adj-i|||軽:かる:k/い|重い|
強い|adj-i|||強:つよ:k/い||
弱い|adj-i|||弱:よわ:k/い||
速い|adj-i|||速:はや:k/い||
早い|adj-i|||早:はや:k/い||
遅い|adj-i|||遅:おそ:k/い||
近い|adj-i|||近:ちか:k/い||
遠い|adj-i|||遠:とお:k/い||
明るい|adj-i|||明:あか:k/る/い||
暗い|adj-i|||暗:くら:k/い||
暑い|adj-i|||暑:あつ:k/い|寒い|
寒い|adj-i|||寒:さむ:k/い|暑い|
暖かい|adj-i|||暖:あたた:k/か/い||
涼しい|adj-i|||涼:すず:k/し/い||
熱い|adj-i|||熱:あつ:k/い|冷たい|
冷たい|adj-i|||冷:つめ:k/た/い|熱い|
ぬるい|adj-i|uk||||
おいしい|adj-i|uk||||
まずい|adj-i|uk||||
甘い|adj-i|||甘:あま:k/い||
辛い|adj-i|||辛:から:k/い||
苦い|adj-i|||苦:にが:k/い||
赤い|adj-i|||赤:あか:k/い||
青い|adj-i|||青:あお:k/い||
白い|adj-i|||白:しろ:k/い||
黒い|adj-i|||黒:くろ:k/い||
黄色い|adj-i|||黄:き:k/色:いろ:k/い||
赤|n adj-no|||赤:あか:k||
青|n adj-no|||青:あお:k||
白|n adj-no|||白:しろ:k||
黒|n adj-no|||黒:くろ:k||
黄色|n adj-no adj-na|||黄:き:k/色:いろ:k||
緑|n adj-no|||緑:みどり:k||
茶色|n adj-no|||茶:ちゃ:o/色:いろ:k||
色|n|||色:いろ:k||
丸い|adj-i|||丸:まる:k/い||
難しい|adj-i|||難:むずか:k/し/い|易しい|
易しい|adj-i|uk||易:やさ:k/し/い|難しい|
面白い|adj-i|||面:おも:k/白:しろ:k/い||
楽しい|adj-i|||楽:たの:k/し/い||
つまらない|adj-i|uk||||
忙しい|adj-i|||忙:いそが:k/し/い||
危ない|adj-i|||危:あぶ:k/な/い||
汚い|adj-i|||汚:きたな:k/い||
きれい|adj-na|||||
可愛い|adj-i|uk ateji||?||
うるさい|adj-i|uk||||
静か|adj-na|||静:しず:k/か||
にぎやか|adj-na|||||
有名|adj-na|||有:ゆう:o/名:めい:o||
立派|adj-na|||立:りっ:os/派:ぱ:op||
若い|adj-i|||若:わか:k/い||
上手|adj-na n|||上:じょう:o/手:ず:o|下手|
下手|adj-na n|||?|上手|
好き|adj-na n|||好:す:k/き|嫌い|
大好き|adj-na|||大:だい:o/好:す:k/き||
嫌い|adj-na n|||嫌:きら:k/い|好き|
嫌|adj-na|||嫌:いや:k||
大切|adj-na|||大:たい:o/切:せつ:o||
大丈夫|adj-na|||大:だい:o/丈:じょう:o/夫:ぶ:o||
大変|adv|||大:たい:o/変:へん:o||
暇|n vi|||暇:ひま:k||
同じ|adj-f adj-na|||同:おな:k/じ||
欲しい|adj-i|||欲:ほ:k/し/い||
ない|adj-i|uk||||
柔らかい|adj-i|||柔:やわ:k/ら/か/い||
深い|adj-i|||深:ふか:k/い|浅い|
浅い|adj-i|||浅:あさ:k/い|深い|
美しい|adj-i|||美:うつく:k/し/い||
素晴らしい|adj-i|ateji||素:す:o/晴:ば:k/ら/し/い||
すごい|adj-i|uk||||
珍しい|adj-i|||珍:めずら:k/し/い||
正しい|adj-i|||正:ただ:k/し/い||
細かい|adj-i|||細:こま:k/か/い||
眠い|adj-i|||眠:ねむ:k/い||
ひどい|adj-i|uk||||
うまい|adj-i|uk||||
おかしい|adj-i|uk||||
簡単|adj-na n|||簡:かん:o/単:たん:o||
複雑|adj-na n|||複:ふく:o/雑:ざつ:o|単純|
不便|n adj-na|||不:ふ:o/便:べん:o|便利|
必要|adj-na|||必:ひつ:o/要:よう:o||
大事|adj-na|||大:だい:o/事:じ:o||
危険|n adj-na|||危:き:o/険:けん:o|安全|
安全|n adj-na|||安:あん:o/全:ぜん:o|危険|
普通|adj-no adj-na|||普:ふ:o/通:つう:o||
特別|adj-na adj-no adv n|||特:とく:o/別:べつ:o||
自由|n adj-na|||自:じ:o/由:ゆう:o||
変|adj-na|||変:へん:o||
急|adj-na|||急:きゅう:o||
熱心|adj-na n|||熱:ねっ:os/心:しん:o||
盛ん|adj-na|||盛:さか:k/ん||
確か|adj-na|||確:たし:k/か||
無理|adj-na n vs vi|||無:む:o/理:り:o||
だめ|adj-na n|uk||||
十分|adj-na vt|||十:じゅう:o/分:ぶん:o||
よろしい|adj-i|uk hon||||
休暇|n|||休:きゅう:o/暇:か:o||
読書|n vs vi|||読:どく:o/書:しょ:o||
詩|n|||詩:し:o||
歌手|n|||歌:か:o/手:しゅ:o||
描く|v5k vt|||描:か:k/く||
詩人|n|||詩:し:o/人:じん:o||
選手|n|||選:せん:o/手:しゅ:o||
作家|n|||作:さっ:os/家:か:o||
勝ち|n|||勝:か:k/ち|負け|
物語|n|||物:もの:k/語:がたり:kr||
作品|n|||作:さく:o/品:ひん:o||
女優|n|||女:じょ:o/優:ゆう:o||
博物館|n|||博:はく:o/物:ぶつ:o/館:かん:o||
劇場|n|||劇:げき:o/場:じょう:o||
劇|n|||劇:げき:o||
記録|n vs vt|||記:き:o/録:ろく:o||
優勝|n vs vi|||優:ゆう:o/勝:しょう:o||
賞|n n-suf|||賞:しょう:o||
俳優|n|||俳:はい:o/優:ゆう:o||
画家|n|||画:が:o/家:か:o||
演奏|n vs vt|||演:えん:o/奏:そう:o||
舞台|n|||舞:ぶ:o/台:たい:o||
芝居|n vi|||芝:しば:k/居:い:k||
役|n|||役:やく:o||
冒険|n vs vi|||冒:ぼう:o/険:けん:o||
観客|n|||観:かん:o/客:きゃく:o||
監督|n vs vt|||監:かん:o/督:とく:o||
拍手|n vs vi|||拍:はく:o/手:しゅ:o||
大会|n|||大:たい:o/会:かい:o||
絵画|n|||絵:かい:o/画:が:o||
悲劇|n|||悲:ひ:o/劇:げき:o||
審判|n vs vt|||審:しん:o/判:ぱん:op||
手品|n|||手:て:k/品:じな:kr||
幕|n|||幕:まく:o||
応援|n vs vt|||応:おう:o/援:えん:o||
負け|n|||負:ま:k/け|勝ち|
笛|n|||笛:ふえ:k||
筋|n|||筋:すじ:k||
筆|n|||筆:ふで:k||
童謡|n|||童:どう:o/謡:よう:o||
登場|n vs vi|||登:とう:o/場:じょう:o|退場|
花火|n|||花:はな:k/火:び:k||
傑作|n|||傑:けっ:os/作:さく:o||
役者|n|||役:やく:o/者:しゃ:o||
娯楽|n vs|||娯:ご:o/楽:らく:o||
生け花|n|||生:い:k/け/花:ばな:kr||
鑑賞|n vs vt|||鑑:かん:o/賞:しょう:o||
引き分け|n|||引:ひ:k/き/分:わ:k/け||
稽古|n vs vt|||稽:けい:o/古:こ:o||
工芸|n|||工:こう:o/芸:げい:o||
名作|n|||名:めい:o/作:さく:o||
勝利|n vs vi|||勝:しょう:o/利:り:o|敗北|
演じる|v1 vt|||演:えん:o/じ/る||
収集|n vs vt|||収:しゅう:o/集:しゅう:o||
伝説|n adj-no|||伝:でん:o/説:せつ:o||
観衆|n|||観:かん:o/衆:しゅう:o||
描写|n vs vt|||描:びょう:o/写:しゃ:o||
芸|n|||芸:げい:o||
喜劇|n|||喜:き:o/劇:げき:o||
主人公|n|||主:しゅ:o/人:じん:o/公:こう:o||
入賞|n vs vi|||入:にゅう:o/賞:しょう:o||
逆立ち|n vs vi|||逆:さか:k/立:だ:k/ち||
音色|n|||音:ね:k/色:いろ:k||
油絵|n|||油:あぶら:k/絵:え:o||
仏像|n|||仏:ぶつ:o/像:ぞう:o||
駆けっこ|n vs vi|col uk||駆:か:k/け/っ/こ||
脚本|n|||脚:きゃく:o/本:ほん:o||
宙返り|n vs vi|||宙:ちゅう:o/返:がえ:kr/り||
芸術|n|||芸:げい:o/術:じゅつ:o||
競技|n vs vi|||競:きょう:o/技:ぎ:o||
美|n n-suf|||美:び:o||
美術|n|||美:び:o/術:じゅつ:o||
像|n n-suf|||像:ぞう:o||
場面|n|||場:ば:k/面:めん:o||
演技|n vs vi|||演:えん:o/技:ぎ:o||
台詞|n|uk||?||
編み物|n adj-no|||編:あ:k/み/物:もの:k||
粗筋|n|uk||粗:あら:k/筋:すじ:k||
印象的|adj-na|||印:いん:o/象:しょう:o/的:てき:o||
演劇|n adj-no|||演:えん:o/劇:げき:o||
解説|n vs vt|||解:かい:o/説:せつ:o||
活躍|n vs vi|||活:かつ:o/躍:やく:o||
客席|n|||客:きゃく:o/席:せき:o||
曲|n n-suf|||曲:きょく:o||
現代語|n|||現:げん:o/代:だい:o/語:ご:o||
コーチ|n vs vt|||||
古典|n|||古:こ:o/典:てん:o||
古典的|adj-na|||古:こ:o/典:てん:o/的:てき:o||
裁縫|n vs vi|||裁:さい:o/縫:ほう:o||
索引|n|||索:さく:o/引:いん:o||
出場|n vs vi|||出:しゅつ:o/場:じょう:o||
賞金|n|||賞:しょう:o/金:きん:o||
勝敗|n|||勝:しょう:o/敗:はい:o||
賞品|n|||賞:しょう:o/品:ひん:o||
勝負|n vs vi|||勝:しょう:o/負:ぶ:or||
随筆|n|||随:ずい:o/筆:ひつ:o||
ステージ|n|||||
攻める|v1 vt vi|||攻:せ:k/め/る||
筆者|n|||筆:ひっ:os/者:しゃ:o||
文芸作品|n|||文:ぶん:o/芸:げい:o/作:さく:o/品:ひん:o||
ベテラン|n adj-no|||||
彫る|v5r vt|||彫:ほ:k/る||
満員|n adj-no|||満:まん:o/員:いん:o||
目次|n|||目:もく:o/次:じ:o||
敗れる|v1 vi|||敗:やぶ:k/れ/る||
綿|n|uk||綿:わた:k||
歌|n|||歌:うた:k||
歌う|v5u vt vi|||歌:うた:k/う||
音楽|n|||音:おん:o/楽:がく:o||
絵|n|||絵:え:o||
映画|n|||映:えい:o/画:が:o||
写真|n|||写:しゃ:o/真:しん:o||
ギター|n|||||
スポーツ|n|||||
散歩|n vs vi|||散:さん:o/歩:ぽ:op||
泳ぐ|v5g vi|||泳:およ:k/ぐ||
登る|v5r vi|||登:のぼ:k/る||
弾く|v5k vt|||弾:ひ:k/く||
撮る|v5r vt|||撮:と:k/る||
遊ぶ|v5b vi|||遊:あそ:k/ぶ||
テニス|n|||||
柔道|n|||柔:じゅう:o/道:どう:o||
水泳|n vs vi|||水:すい:o/泳:えい:o||
試合|n vs vi|ateji||試:し:o/合:あい:k||
ピアノ|n|||||ita:
コンサート|n|||||
展覧会|n|||展:てん:o/覧:らん:o/会:かい:o||
漫画|n|||漫:まん:o/画:が:o||
小説|n|||小:しょう:o/説:せつ:o||
趣味|n|||趣:しゅ:o/味:み:o||
踊り|n|||踊:おど:k/り||
踊る|v5r vi|||踊:おど:k/る||
遊び|n|||遊:あそ:k/び||
釣る|v5r vt|||釣:つ:k/る||
勝つ|v5t vi|||勝:か:k/つ||
負ける|v1 vi vt|||負:ま:k/け/る||
文化|n|||文:ぶん:o/化:か:o||
サッカー|n|||||
ボール|n|||||
ドレス|n|||||
昼食|n|||昼:ちゅう:o/食:しょく:o||
酒|n|||酒:さけ:k||
似合う|v5u vi|||似:に:k/合:あ:k/う||
腐る|v5r vi|||腐:くさ:k/る||
皿|n|||皿:さら:k||
食料|n|||食:しょく:o/料:りょう:o||
食物|n|||食:しょく:o/物:もつ:o||
瓶|n|||瓶:びん:o||
服装|n|||服:ふく:o/装:そう:o||
新鮮|adj-na|||新:しん:o/鮮:せん:o||
宝石|n|||宝:ほう:o/石:せき:o||
酔う|v5u vi|||酔:よ:k/う||
油|n|||油:あぶら:k||
食卓|n adj-no|||食:しょく:o/卓:たく:o||
布|n|||布:ぬの:k||
生|adj-no n|||生:なま:k||
小麦|n|||小:こ:k/麦:むぎ:k||
化粧|n vs vt vi|||化:け:o/粧:しょう:o||
生地|n|||生:き:k/地:じ:o||
食品|n|||食:しょく:o/品:ひん:o||
冷める|v1 vi|||冷:さ:k/め/る||
茹でる|v1 vt|||茹:ゆ:k/で/る||
弁当|n|||弁:べん:o/当:とう:o||
冷やす|v5s vt|||冷:ひ:k/や/す||
派手|adj-na n|||派:は:o/手:で:kr|地味|
缶|n ctr|ateji||缶:かん:o||dut:kan
煮る|v1 vt|||煮:に:k/る||
衣料|n|||衣:い:o/料:りょう:o||
煮える|v1 vi|||煮:に:k/え/る||
地味|adj-na n|||地:じ:o/味:み:o|派手|
温かい|adj-i|||温:あたた:k/か/い||
帯|n|||帯:おび:k||
味わう|v5u vt|||味:あじ:k/わ/う||
果実|n|||果:か:o/実:じつ:o||
乾杯|int vs vi|||乾:かん:o/杯:ぱい:op||
食器|n|||食:しょっ:os/器:き:o||
縫う|v5u vt|||縫:ぬ:k/う||
水着|n|||水:みず:k/着:ぎ:kr||
着替える|v1 vt vi|||着:き:k/替:が:kr/え/る||
焦げる|v1 vi|||焦:こ:k/げ/る||
緩い|adj-i|||緩:ゆる:k/い||
お代わり|n vs vt|uk||お/代:か:k/わ/り||
包丁|n|||包:ほう:o/丁:ちょう:o||
フライパン|n|||||
ふわふわ|adv-to adv vs|on-mim||||
瀬戸物|n|||瀬:せ:k/戸:と:k/物:もの:k||
扇子|n|||扇:せん:o/子:す:o||
制服|n|||制:せい:o/服:ふく:o||
沸騰|n vs vi|||沸:ふっ:os/騰:とう:o||
真珠|n|||真:しん:o/珠:じゅ:or||
刃|n|||刃:は:k||
主食|n|||主:しゅ:o/食:しょく:o||
織物|n|||織:おり:k/物:もの:k||
調理|n vs vt|||調:ちょう:o/理:り:o||
裏返し|n|||裏:うら:k/返:がえ:kr/し||
研ぐ|v5g vt|||研:と:k/ぐ||
盛装|n vs vi|||盛:せい:o/装:そう:o||
昼飯|n|||昼:ひる:k/飯:めし:k||
覆面|n vs vi adj-no|||覆:ふく:o/面:めん:o||
被る|v5r vt vi|uk||被:かぶ:k/る||
注ぐ|v5g vt|uk||注:つ:k/ぐ||
衣服|n|||衣:い:o/服:ふく:o||
食う|v5u vt|||食:く:k/う||
食糧|n|||食:しょく:o/糧:りょう:o||
鍋|n|||鍋:なべ:k||
身なり|n|||身:み:k/な/り||
味付け|n vs vt vi||food|味:あじ:k/付:つ:k/け||
宴会|n|||宴:えん:o/会:かい:o||
お盆|n|||お/盆:ぼん:o||
帰す|v5s vt|||帰:かえ:k/す||
かぐ|n|||||
かじる|v5r vt|uk||||
歓迎会|n|||歓:かん:o/迎:げい:o/会:かい:o||
行列|n vs|||行:ぎょう:o/列:れつ:o||
原産|n adj-no|||原:げん:o/産:さん:o||
こしょう|n|uk||||
刺身|n|||刺:さし:k/身:み:k||
さめる|v1 vi|uk||||
塩辛い|adj-i|||塩:しお:k/辛:から:k/い||
しつこい|adj-i|uk||||
しゃぶる|v5r vt|||||
消化|n vs vt vi|||消:しょう:o/化:か:o||
しょう油|n|||し/ょ/う/油:ゆ:o||
しょっぱい|adj-i|uk||||
新年会|n|||新:しん:o/年:ねん:o/会:かい:o||
酢|n|||酢:す:k||
ぜいたく|n adj-na vs|||||
送別会|n|||送:そう:o/別:べつ:o/会:かい:o||
調味料|n|||調:ちょう:o/味:み:o/料:りょう:o||
追加|n vs vt adj-no|||追:つい:o/加:か:o||
つまむ|v5m vt|uk||||
天然|n adj-no|||天:てん:o/然:ねん:o|人工|
日本産|n adj-no|||?||
保存料|n|||保:ほ:o/存:ぞん:o/料:りょう:o||
飯|n|||飯:めし:k||
めまい|n|uk||||
もたれる|v1 vi|uk||||
湯飲み|n|||湯:ゆ:k/飲:の:k/み||
酔い|n|||酔:よ:k/い||
洋食|n|||洋:よう:o/食:しょく:o||
洋風|n adj-no adj-na|||洋:よう:o/風:ふう:o||
和風|n adj-no|||和:わ:o/風:ふう:o||
酔っ払い|n|||酔:よ:k/っ/払:ぱら:kp/い||
和食|n|||和:わ:o/食:しょく:o||
さます|v5s vt|||||
好き嫌い|n|||好:す:k/き/嫌:きら:k/い||
酸っぱい|adj-i|||酸:す:k/っ/ぱ/い||
ご飯|n|||ご/飯:はん:o||
朝ご飯|n|||朝:あさ:k/ご/飯:はん:o||
昼ご飯|n|||昼:ひる:k/ご/飯:はん:o||
晩ご飯|n|||晩:ばん:o/ご/飯:はん:o||
夕飯|n|||夕:ゆう:k/飯:はん:o||
食べ物|n|||食:た:k/べ/物:もの:k||
飲み物|n|||飲:の:k/み/物:もの:k||
お茶|n vs vi|pol||お/茶:ちゃ:o||
紅茶|n|||紅:こう:o/茶:ちゃ:o||
コーヒー|n|uk||||eng:coffee
牛乳|n|||牛:ぎゅう:o/乳:にゅう:o||
お酒|n|pol||お/酒:さけ:k||
水|n|||水:みず:k||
お湯|n|pol||お/湯:ゆ:k||
パン|n|||||por:pão
バター|n|||||
卵|n|||卵:たまご:k||
肉|n|||肉:にく:o||
牛肉|n|||牛:ぎゅう:o/肉:にく:o||
豚肉|n|||豚:ぶた:k/肉:にく:o||
鶏肉|n|||鶏:とり:k/肉:にく:o||
魚|n|||魚:さかな:k||
野菜|n|||野:や:o/菜:さい:o||
果物|n|||?||
砂糖|n|||砂:さ:o/糖:とう:o||
塩|n|||塩:しお:k||
醤油|n|||醤:しょう:o/油:ゆ:o||
お菓子|n|||お/菓:か:o/子:し:o||
飴|n||food|飴:あめ:k||
カレー|n||food|||
お弁当|n|||お/弁:べん:o/当:とう:o||
料理|n vs vt|||料:りょう:o/理:り:o||
服|n n-suf|||服:ふく:o||
洋服|n|||洋:よう:o/服:ふく:o||
上着|n|||上:うわ:k/着:ぎ:kr||
シャツ|n|||||
ワイシャツ|n|uk||||eng:white shirt
ズボン|n|uk||||fre:jupon
スカート|n|||||
セーター|n|||||
コート|n|||||
背広|n|ateji||背:せ:k/広:びろ:kr||
ネクタイ|n|||||
靴|n|||靴:くつ:k||
靴下|n|||靴:くつ:k/下:した:k||
帽子|n vi|||帽:ぼう:o/子:し:o||
眼鏡|n|uk||?||
ハンカチ|n|||||
ポケット|n|||||
ボタン|n|uk||||
味|n|||味:あじ:k||
味噌|n||food|味:み:o/噌:そ:o||
米|n|||米:こめ:k||
ぶどう|n|uk||||
ケーキ|n||food|||
サラダ|n||food|||por:salada
サンドイッチ|n||food|||
ステーキ|n|||||
ハンバーグ|n||food|||
ジャム|n|||||
アルコール|n||chem|||dut:
ごちそう|n vs vt|pol||||
食料品|n|||食:しょく:o/料:りょう:o/品:ひん:o||
食事|n vs vi|||食:しょく:o/事:じ:o||
着物|n|||着:き:k/物:もの:k||
下着|n|||下:した:k/着:ぎ:kr||
手袋|n|||手:て:k/袋:ぶくろ:kr||
スーツ|n|||||
サンダル|n|||||
指輪|n|||指:ゆび:k/輪:わ:k||
アクセサリー|n|||||
絹|n|||絹:きぬ:k||
木綿|n|||?||
糸|n n-suf|||糸:いと:k||
りんご|n|uk||||
スープ|n||food|||
トマト|n|||||
都市|n adj-no|||都:と:o/市:し:o||
地域|n|||地:ち:o/域:いき:o||
街|n|||街:まち:k||
辺り|n n-suf adv|||辺:あた:k/り||
地方|n|||地:ち:o/方:ほう:o||
穴|n|||穴:あな:k||
人込み|n|||人:ひと:k/込:ご:kr/み||
都会|n adj-no|||都:と:o/会:かい:o||
周囲|n adj-no|||周:しゅう:o/囲:い:o||
籠|n|uk||籠:かご:k||
物音|n|||物:もの:k/音:おと:k||
玉|n|||玉:たま:k||
中心|n adj-no|||中:ちゅう:o/心:しん:o||
範囲|n|||範:はん:o/囲:い:o||
袋|n|||袋:ふくろ:k||
針|n|||針:はり:k||
位置|n vs vi|||位:い:o/置:ち:o||
表面|n adj-no|||表:ひょう:o/面:めん:o||
棒|n|||棒:ぼう:o||
左右|n vs vt|||左:さ:o/右:ゆう:o||
底|n|||底:そこ:k||
入場|n vs vi|||入:にゅう:o/場:じょう:o|退場|
地区|n|||地:ち:o/区:く:o||
中央|n adj-no|||中:ちゅう:o/央:おう:o||
幅|n|||幅:はば:k||
跡|n|||跡:あと:k||
平ら|adj-na|||平:たい:k/ら||
向かい|n adj-no|||向:む:k/か/い||
縁|n|||縁:ふち:k||
鐘|n|||鐘:かね:k||
包み|n|||包:つつ:k/み||
地下|n adj-no|||地:ち:o/下:か:o|地上|
境|n|||境:さかい:k||
容器|n|||容:よう:o/器:き:o||
束|n n-suf ctr|||束:たば:k||
四角|adj-na adj-no n|||四:し:o/角:かく:o||
広さ|n|||広:ひろ:k/さ||
蓋|n|||蓋:ふた:k||
足跡|n|||足:あし:k/跡:あと:k||
上下|n vs vi|||上:じょう:o/下:げ:o||
空中|n|||空:くう:o/中:ちゅう:o||
先頭|n|||先:せん:o/頭:とう:o||
沿い|suf|||沿:ぞ:k/い||
破片|n|||破:は:o/片:へん:o||
待合室|n|||待:まち:k/合:あい:k/室:しつ:o||
隔てる|v1 vt|||隔:へだ:k/て/る||
通路|n|||通:つう:o/路:ろ:o||
斜め|adj-no adj-na n|||斜:なな:k/め||
点々|adv adv-to|||点:てん:o/々:てん:o||
東西|n adj-no|||東:とう:o/西:ざい:or||
円周|n adj-no|||円:えん:o/周:しゅう:o||
粉々|adj-na n|||粉:こな:k/々:ごな:kr||
手元|adv|||手:て:k/元:もと:k||
地元|n|||地:じ:o/元:もと:k||
面する|vs-s vi|||面:めん:o/す/る||
遠方|n|||遠:えん:o/方:ぽう:op||
背後|n adj-no|||背:はい:o/後:ご:o||
上空|n|||上:じょう:o/空:くう:o||
内部|n adj-no|||内:ない:o/部:ぶ:o||
空間|n|||空:くう:o/間:かん:o||
人影|n|||人:ひと:k/影:かげ:k||
取り巻く|v5k vt|||取:と:k/り/巻:ま:k/く||
手近|adj-na adj-no|||手:て:k/近:ぢか:kr||
真下|n adj-no|||真:ま:k/下:した:k||
丈|n|||丈:たけ:k||
面|n|||面:めん:o||
方向|n|||方:ほう:o/向:こう:o||
列|n|||列:れつ:o||
一面|n|||一:いち:o/面:めん:o||
紐|n|uk||紐:ひも:k||
場|n|||場:ば:k||
端|n|||端:はし:k||
家|n|||家:いえ:k||
部屋|n|||?||
台所|n|||台:だい:o/所:どころ:k||
玄関|n|||玄:げん:o/関:かん:o||
階段|n|||階:かい:o/段:だん:o||
廊下|n|||廊:ろう:o/下:か:o||
窓|n|||窓:まど:k||
戸|n|||戸:と:k||
ドア|n|||||
門|n|||門:もん:o||
庭|n|||庭:にわ:k||
トイレ|n|||||
お手洗い|n|||お/手:て:k/洗:あら:k/い||
お風呂|n|||お/風:ふ:o/呂:ろ:o||
シャワー|n|||||
プール|n vt|||||
学校|n|||学:がっ:os/校:こう:o||
病院|n|||病:びょう:o/院:いん:o||
銀行|n|||銀:ぎん:o/行:こう:o||
郵便局|n|||郵:ゆう:o/便:びん:o/局:きょく:o||
図書館|n|||図:と:o/書:しょ:o/館:かん:o||
映画館|n|||映:えい:o/画:が:o/館:かん:o||
大使館|n|||大:たい:o/使:し:o/館:かん:o||
交番|n|||交:こう:o/番:ばん:o||
公園|n|||公:こう:o/園:えん:o||
店|n|||店:みせ:k||
デパート|n|||||
八百屋|n|||?||
レストラン|n|||||fre:
喫茶店|n|||喫:きっ:os/茶:さ:o/店:てん:o||
食堂|n|||食:しょく:o/堂:どう:o||
ホテル|n|||||
アパート|n|||||
建物|n|||建:たて:k/物:もの:k||
町|n|||町:まち:k||
村|n|||村:むら:k||
国|n|||国:くに:k||
外国|n adj-no|||外:がい:o/国:こく:o||
所|n|uk||所:ところ:k||
入口|n|||入:いり:k/口:ぐち:kr||
出口|n|||出:で:k/口:ぐち:kr||
上|n adj-no|||上:うえ:k||
下|n|||下:した:k||
中|n|||中:なか:k||
外|n|||外:そと:k||
後ろ|n adj-no|||後:うし:k/ろ||
右|n adj-no|||右:みぎ:k||
左|n adj-no|||左:ひだり:k||
隣|adj-no n|||隣:となり:k||
横|n|||横:よこ:k||
辺|n|||辺:へん:o||
そば|n|uk||||
向こう|n|||向:む:k/こ/う||
東|n|||東:ひがし:k||
西|n|||西:にし:k||
南|n|||南:みなみ:k||
北|n|||北:きた:k||
机|n|||机:つくえ:k||
椅子|n|||椅:い:o/子:す:o||
テーブル|n|||||
ベッド|n|||||
本棚|n|||本:ほん:o/棚:だな:k||
冷蔵庫|n|||冷:れい:o/蔵:ぞう:o/庫:こ:o||
ストーブ|n|||||
箱|n|||箱:はこ:k||
鍵|n|||鍵:かぎ:k||
傘|n|||傘:かさ:k||
かばん|n|uk||||
財布|n|||財:さい:o/布:ふ:o||
時計|n|ateji||?||
花瓶|n|||花:か:o/瓶:びん:o||
灰皿|n|||灰:はい:k/皿:ざら:kr||
カレンダー|n|||||
コップ|n|uk||||por:copo
カップ|n|||||
茶碗|n|||茶:ちゃ:o/碗:わん:o||
お皿|n|||お/皿:さら:k||
箸|n|||箸:はし:k||
スプーン|n|||||
フォーク|n|||||
ナイフ|n|||||
石鹸|n|||石:せっ:os/鹸:けん:o||
マッチ|n|uk||||
たばこ|n|uk||||por:tabaco
ポスト|n vt|||||
切手|n|||?||
封筒|n|||封:ふう:o/筒:とう:o||
紙|n|||紙:かみ:k||
物|n|||物:もの:k||
お宅|n|hon||お/宅:たく:o||
屋上|n|||屋:おく:o/上:じょう:o||
壁|n|||壁:かべ:k||
畳|n|||畳:たたみ:k||
押し入れ|n|||押:お:k/し/入:い:k/れ||
引き出し|n|||引:ひ:k/き/出:だ:k/し||
棚|n|||棚:たな:k||
カーテン|n|||||
鏡|n|||鏡:かがみ:k||
布団|n|ateji||布:ふ:o/団:とん:o||
電灯|n|||電:でん:o/灯:とう:o||
ガラス|n|uk||||dut:glas
おもちゃ|n|uk||||
人形|n|||人:にん:o/形:ぎょう:o||
道具|n|||道:どう:o/具:ぐ:o||
品物|n|||品:しな:k/物:もの:k||
忘れ物|n|||忘:わす:k/れ/物:もの:k||
スーツケース|n|||||
ごみ|n|uk||||
床屋|n|||床:とこ:k/屋:や:k||
旅館|n|||旅:りょ:o/館:かん:o||
美術館|n|||美:び:o/術:じゅつ:o/館:かん:o||
動物園|n|||動:どう:o/物:ぶつ:o/園:えん:o||
教会|n|||教:きょう:o/会:かい:o||
寺|n|||寺:てら:k||
神社|n|||神:じん:o/社:じゃ:or||
会場|n|||会:かい:o/場:じょう:o||
受付|n vs vt vi|||受:うけ:k/付:つけ:k||
売り場|n|||売:う:k/り/場:ば:k||
スーパー|n|||||
ビル|n|||||
場所|n|||場:ば:k/所:しょ:o||
住所|n|||住:じゅう:o/所:しょ:o||
真ん中|n|||真:ま:k/ん/中:なか:k||
隅|n n-suf|||隅:すみ:k||
周り|n|||周:まわ:k/り||
内|n adv|||内:うち:k||
遠く|n adv adj-no|||遠:とお:k/く||
郊外|n|||郊:こう:o/外:がい:o||
田舎|n|||?||
線|n n-suf|||線:せん:o||
テープ|n|||||
日本|n|||?||
本屋|n|||本:ほん:o/屋:や:k||
側|n suf|||側:がわ:k||
足を運ぶ|exp v5b|id||足:あし:k/を/運:はこ:k/ぶ||
足を引っ張る|exp v5r|id||足:あし:k/を/引:ひ:k/っ/張:ぱ:kp/る||
足を延ばす|exp v5s|||足:あし:k/を/延:の:k/ば/す||
頭が上がらない|exp adj-i|id||頭:あたま:k/が/上:あ:k/が/ら/な/い||
頭が痛い|exp adj-i|||頭:あたま:k/が/痛:いた:k/い||
頭が固い|exp adj-i|||頭:あたま:k/が/固:かた:k/い||
頭を下げる|exp v1|||頭:あたま:k/を/下:さ:k/げ/る||
息が合う|exp v5u|id||息:いき:k/が/合:あ:k/う||
息が切れる|exp v1|||息:いき:k/が/切:き:k/れ/る||
息が長い|exp adj-i|||息:いき:k/が/長:なが:k/い||
腕が上がる|exp v5r|||腕:うで:k/が/上:あ:k/が/る||
腕がいい|exp adj-ix|||腕:うで:k/が/い/い|腕が悪い|
腕を上げる|exp v1|||腕:うで:k/を/上:あ:k/げ/る||
顔が広い|exp|id||顔:かお:k/が/広:ひろ:k/い||
肩を落とす|exp v5s|||肩:かた:k/を/落:お:k/と/す||
気が合う|exp v5u|||気:き:o/が/合:あ:k/う||
気が多い|exp adj-i|||気:き:o/が/多:おお:k/い||
気が重い|exp adj-i|||気:き:o/が/重:おも:k/い||
気が利く|exp v5k|||気:き:o/が/利:き:k/く||
気が進まない|exp adj-i|||気:き:o/が/進:すす:k/ま/な/い||
気が済む|exp v5m|||気:き:o/が/済:す:k/む||
気が小さい|exp adj-i|||気:き:o/が/小:ちい:k/さ/い||
気が散る|exp v5r|id||気:き:o/が/散:ち:k/る||
気が早い|exp adj-i|||気:き:o/が/早:はや:k/い||
気が短い|exp adj-i|||気:き:o/が/短:みじか:k/い||
気が向く|exp v5k|||気:き:o/が/向:む:k/く||
気に掛かる|exp v5r|||気:き:o/に/掛:か:k/か/る||
気に食わない|exp adj-i|||気:き:o/に/食:く:k/わ/な/い||
気にする|exp vs-i|||気:き:o/に/す/る||
気を落とす|exp v5s|||気:き:o/を/落:お:k/と/す||
気を遣う|exp v5u|||気:き:o/を/遣:つか:k/う||
気を取られる|exp v1|||気:き:o/を/取:と:k/ら/れ/る||
口がうまい|exp adj-i|||口:くち:k/が/う/ま/い||
口が重い|exp adj-i|||口:くち:k/が/重:おも:k/い||
口に出す|exp v5s|||口:くち:k/に/出:だ:k/す||
口を出す|exp v5s|||口:くち:k/を/出:だ:k/す||
首にする|exp vs-i|uk||首:くび:k/に/す/る||
首になる|exp v5r|uk||首:くび:k/に/な/る||
心が狭い|exp adj-i|||心:こころ:k/が/狭:せま:k/い||
心が広い|exp adj-i|||心:こころ:k/が/広:ひろ:k/い||
心を痛める|exp v1|id||心:こころ:k/を/痛:いた:k/め/る||
心を込める|exp v1|||心:こころ:k/を/込:こ:k/め/る||
力を入れる|exp v1|||力:ちから:k/を/入:い:k/れ/る||
手が空く|exp v5k|id||手:て:k/が/空:あ:k/く|手が塞がる|
手が掛かる|exp v5r|id||手:て:k/が/掛:か:k/か/る||
手が足りない|exp adj-i|||手:て:k/が/足:た:k/り/な/い||
手が出ない|exp adj-i|id||手:て:k/が/出:で:k/な/い||
手が離せない|exp adj-i|id||手:て:k/が/離:はな:k/せ/な/い||
手につかない|exp adj-i|id||手:て:k/に/つ/か/な/い||
手を貸す|exp v5s|id||手:て:k/を/貸:か:k/す||
手を借りる|exp v1|id||手:て:k/を/借:か:k/り/る||
手を組む|exp v5m|||手:て:k/を/組:く:k/む||
手を出す|exp v5s|||手:て:k/を/出:だ:k/す||
手をつける|exp v1|||手:て:k/を/つ/け/る||
鼻が高い|exp adj-i|||鼻:はな:k/が/高:たか:k/い||
鼻で笑う|exp v5u|||鼻:はな:k/で/笑:わら:k/う||
腹が決まる|exp v5r|||腹:はら:k/が/決:き:k/ま/る||
腹を決める|exp v1|||腹:はら:k/を/決:き:k/め/る||
腹を立てる|exp v1|||腹:はら:k/を/立:た:k/て/る||
骨が折れる|exp v1|id||骨:ほね:k/が/折:お:k/れ/る||
身が入る|exp v5r|id||身:み:k/が/入:はい:k/る||
身につける|exp v1|||身:み:k/に/つ/け/る||
耳が痛い|exp adj-i|id||耳:みみ:k/が/痛:いた:k/い||
耳が早い|exp|||耳:みみ:k/が/早:はや:k/い||
耳にする|exp vs-i|||耳:みみ:k/に/す/る||
耳を貸す|exp v5s|||耳:みみ:k/を/貸:か:k/す||
虫の居所が悪い|exp adj-i|||虫:むし:k/の/居:い:k/所:どころ:k/が/悪:わる:k/い||
胸が一杯になる|exp v5r|||胸:むね:k/が/一:いっ:os/杯:ぱい:op/に/な/る||
胸を打つ|exp v5t|id||胸:むね:k/を/打:う:k/つ||
胸を張る|exp v5r|||胸:むね:k/を/張:は:k/る||
胸に納める|exp v1|||胸:むね:k/に/納:おさ:k/め/る||
目がない|exp adj-i|||目:め:k/が/な/い||
目に浮かぶ|exp v5b|||目:め:k/に/浮:う:k/か/ぶ||
目に付く|v5k|||目:め:k/に/付:つ:k/く||
目を付ける|exp v1|id||目:め:k/を/付:つ:k/け/る||
目を通す|exp v5s|||目:め:k/を/通:とお:k/す||
顔を貸す|exp v5s|||顔:かお:k/を/貸:か:k/す||
顔を出す|exp v5s|||顔:かお:k/を/出:だ:k/す||
口が堅い|exp adj-i|||口:くち:k/が/堅:かた:k/い|口が軽い|
口が軽い|exp adj-i|||口:くち:k/が/軽:かる:k/い|口が堅い|
口が滑る|exp v5r|id||口:くち:k/が/滑:すべ:k/る||
口に合う|exp v5u|||口:くち:k/に/合:あ:k/う||
口にする|exp vs-i vt|||口:くち:k/に/す/る||
アドレス帳|n|||ア/ド/レ/ス/帳:ちょう:o||
安全性|n|||安:あん:o/全:ぜん:o/性:せい:o||
異業種|n|||異:い:o/業:ぎょう:o/種:しゅ:o||
異民族|n|||異:い:o/民:みん:o/族:ぞく:o||
医療用|n|||医:い:o/療:りょう:o/用:よう:o||
宇宙飛行士|n|||宇:う:o/宙:ちゅう:o/飛:ひ:o/行:こう:o/士:し:o||
温暖化|n vs vi|||温:おん:o/暖:だん:o/化:か:o||
会員証|n|||会:かい:o/員:いん:o/証:しょう:o||
会計士|n|||会:かい:o/計:けい:o/士:し:o||
外交官|n|||外:がい:o/交:こう:o/官:かん:o||
海水浴場|n|||海:かい:o/水:すい:o/浴:よく:o/場:じょう:o||
改訂版|n|||改:かい:o/訂:てい:o/版:ばん:or||
科学者|n|||科:か:o/学:がく:o/者:しゃ:o||
看護師|n|||看:かん:o/護:ご:o/師:し:o||
危機感|n|||危:き:o/機:き:o/感:かん:o||
危険性|n|||危:き:o/険:けん:o/性:せい:o||
寄付金|n|||寄:き:o/付:ふ:o/金:きん:o||
急上昇|n vs vi|||急:きゅう:o/上:じょう:o/昇:しょう:o||
旧姓|n|||旧:きゅう:o/姓:せい:o||
急ブレーキ|n|||急:きゅう:o/ブ/レ/ー/キ||
競技場|n|||競:きょう:o/技:ぎ:o/場:じょう:o||
競争率|n|||競:きょう:o/争:そう:o/率:りつ:o||
許可証|n|||許:きょ:o/可:か:o/証:しょう:o||
金属製|adj-no n|||金:きん:o/属:ぞく:o/製:せい:o||
緊張感|n|||緊:きん:o/張:ちょう:o/感:かん:o||
具体性|n|||具:ぐ:o/体:たい:o/性:せい:o||
具体的|adj-na|||具:ぐ:o/体:たい:o/的:てき:o|抽象的|
警備員|n|||警:けい:o/備:び:o/員:いん:o||
血圧計|n|||血:けつ:o/圧:あつ:o/計:けい:o||
現時点|n|||現:げん:o/時:じ:o/点:てん:o||
建設業|n|||建:けん:o/設:せつ:o/業:ぎょう:o||
建築家|n|||建:けん:o/築:ちく:o/家:か:o||
建築士|n|||建:けん:o/築:ちく:o/士:し:o||
限定版|n|||限:げん:o/定:てい:o/版:ばん:or||
好印象|n|||好:こう:o/印:いん:o/象:しょう:o||
高学歴|n adj-no adj-na|||高:こう:o/学:がく:o/歴:れき:o||
好奇心|n|||好:こう:o/奇:き:o/心:しん:o||
高機能|adj-no adj-na|||高:こう:o/機:き:o/能:のう:o||
高血圧|n||med|高:こう:o/血:けつ:o/圧:あつ:o||
降水量|n|||降:こう:o/水:すい:o/量:りょう:o||
高性能|n adj-no adj-na|||高:こう:o/性:せい:o/能:のう:o||
光熱費|n|||光:こう:o/熱:ねつ:o/費:ひ:o||
高齢化|n vs vi|||高:こう:o/齢:れい:o/化:か:o||
今世紀|n|||今:こん:o/世:せい:o/紀:き:o||
今年度|n adv|||今:こん:o/年:ねん:o/度:ど:o||
最前列|n|||最:さい:o/前:ぜん:o/列:れつ:o||
裁判官|n|||裁:さい:o/判:ばん:o/官:かん:o||
裁判所|n|||裁:さい:o/判:ばん:o/所:しょ:o||
最優先|n vs vt|||最:さい:o/優:ゆう:o/先:せん:o||
撮影所|n|||撮:さつ:o/影:えい:o/所:じょ:or||
失業率|n|||失:しつ:o/業:ぎょう:o/率:りつ:o||
実用化|n vs|||実:じつ:o/用:よう:o/化:か:o||
収穫量|n|||収:しゅう:o/穫:かく:o/量:りょう:o||
住宅街|n|||住:じゅう:o/宅:たく:o/街:がい:o||
充電器|n|||充:じゅう:o/電:でん:o/器:き:o||
重労働|n|||重:じゅう:o/労:ろう:o/働:どう:o||
宿泊料|n|||宿:しゅく:o/泊:はく:o/料:りょう:o||
主原料|exp|||主:しゅ:o/原:げん:o/料:りょう:o||
主産地|n|||主:しゅ:o/産:さん:o/地:ち:o||
主成分|n|||主:しゅ:o/成:せい:o/分:ぶん:o||
消火器|n|||消:しょう:o/火:か:o/器:き:o||
商店街|n|||商:しょう:o/店:てん:o/街:がい:o||
消防士|n|||消:しょう:o/防:ぼう:o/士:し:o||
消防署|n|||消:しょう:o/防:ぼう:o/署:しょ:o||
少量|n adj-no adj-na|||少:しょう:o/量:りょう:o|多量|
諸事情|n|||諸:しょ:o/事:じ:o/情:じょう:o||
進学率|n|||進:しん:o/学:がく:o/率:りつ:o||
新学期|n|||新:しん:o/学:がっ:os/期:き:o||
新商品|n|||新:しん:o/商:しょう:o/品:ひん:o||
新製品|n|||新:しん:o/製:せい:o/品:ひん:o||
新年度|n|||新:しん:o/年:ねん:o/度:ど:o||
信用度|n|||信:しん:o/用:よう:o/度:ど:o||
生産量|n|||生:せい:o/産:さん:o/量:りょう:o||
製造業|n|||製:せい:o/造:ぞう:o/業:ぎょう:o||
正比例|n vs vi|||正:せい:o/比:ひ:o/例:れい:o||
税務署|n|||税:ぜい:o/務:む:o/署:しょ:o||
生命力|n|||生:せい:o/命:めい:o/力:りょく:o||
宣伝費|n|||宣:せん:o/伝:でん:o/費:ひ:o||
洗面器|n|||洗:せん:o/面:めん:o/器:き:o||
洗面所|n|||洗:せん:o/面:めん:o/所:じょ:or||
専門家|n|||専:せん:o/門:もん:o/家:か:o||
退職届|n|||退:たい:o/職:しょく:o/届:とどけ:k||
多国籍|adj-no adj-na n|||多:た:o/国:こく:o/籍:せき:o||
多方面|adj-na n|||多:た:o/方:ほう:o/面:めん:o||
多用途|adj-no|||多:た:o/用:よう:o/途:と:o||
多量|n adj-no adj-na|||多:た:o/量:りょう:o|少量|
中華風|n adj-no|||中:ちゅう:o/華:か:o/風:ふう:o||
注射器|n|||注:ちゅう:o/射:しゃ:o/器:き:o||
超一流|adj-no n|||超:ちょう:o/一:いち:o/流:りゅう:o||
超高層ビル|n|||超:ちょう:o/高:こう:o/層:そう:o/ビ/ル||
挑戦状|n|||挑:ちょう:o/戦:せん:o/状:じょう:o||
釣り具|n|||釣:つ:k/り/具:ぐ:o||
低カロリー|n adj-no|||低:てい:o/カ/ロ/リ/ー||
手品師|n|||手:て:k/品:じな:kr/師:し:o||
手数料|n|||手:て:k/数:すう:o/料:りょう:o||
天皇制|n|||?||
同業者|n|||同:どう:o/業:ぎょう:o/者:しゃ:o||
同世代|n|||同:どう:o/世:せ:o/代:だい:o||
同程度|n|||同:どう:o/程:てい:o/度:ど:o||
独立心|n|||独:どく:o/立:りつ:o/心:しん:o||
生演奏|n|||生:なま:k/演:えん:o/奏:そう:o||
年賀状|n|||年:ねん:o/賀:が:o/状:じょう:o||
初公開|n|||初:はつ:k/公:こう:o/開:かい:o||
初出場|n vs vi|||初:はつ:k/出:しゅつ:o/場:じょう:o||
発電所|n|||発:はつ:o/電:でん:o/所:しょ:o||
初舞台|n|||初:はつ:k/舞:ぶ:o/台:たい:o||
半永久的|adj-na|||半:はん:o/永:えい:o/久:きゅう:o/的:てき:o||
半世紀|n|||半:はん:o/世:せい:o/紀:き:o||
半そで|n adj-no|||半:はん:o/そ/で||
半透明|adj-na adj-no n|||半:はん:o/透:とう:o/明:めい:o||
反比例|n vs vi||math|反:はん:o/比:ぴ:op/例:れい:o||
非公式|adj-no adj-na n|||非:ひ:o/公:こう:o/式:しき:o||
非公開|adj-no n|||非:ひ:o/公:こう:o/開:かい:o||
筆記具|n|||筆:ひっ:os/記:き:o/具:ぐ:o||
美容師|n|||美:び:o/容:よう:o/師:し:o||
表面化|n vs vi|||表:ひょう:o/面:めん:o/化:か:o||
評論家|n|||評:ひょう:o/論:ろん:o/家:か:o||
不可能|adj-na n|||不:ふ:o/可:か:o/能:のう:o||
不気味|adj-na|||不:ぶ:o/気:き:o/味:み:o||
普及率|n|||普:ふ:o/及:きゅう:o/率:りつ:o||
不器用|adj-na n|||不:ぶ:o/器:き:o/用:よう:o||
副作用|n||med|副:ふく:o/作:さ:o/用:よう:o||
不作法|adj-na n|||不:ぶ:o/作:さ:o/法:ほう:o||
変更届|n|||変:へん:o/更:こう:o/届:とどけ:k||
弁護士|n|||弁:べん:o/護:ご:o/士:し:o||
編集者|n|||編:へん:o/集:しゅう:o/者:しゃ:o||
保育所|n|||保:ほ:o/育:いく:o/所:しょ:o||
保健所|n|||保:ほ:o/健:けん:o/所:じょ:or||
保証金|n|||保:ほ:o/証:しょう:o/金:きん:o||
未完成|adj-no adj-na n|||未:み:o/完:かん:o/成:せい:o||
未発表|adj-no|||未:み:o/発:はっ:os/表:ぴょう:op||
身分証|n|||身:み:k/分:ぶん:o/証:しょう:o||
無気力|n adj-na|||無:む:o/気:き:o/力:りょく:o||
無許可|adj-no|||無:む:o/許:きょ:o/可:か:o||
無反応|adj-na|||無:む:o/反:はん:o/応:のう:o||
名曲|n|||名:めい:o/曲:きょく:o||
名場面|n|||名:めい:o/場:ば:k/面:めん:o||
名勝負|n|||名:めい:o/勝:しょう:o/負:ぶ:or||
免許証|n|||免:めん:o/許:きょ:o/証:しょう:o||
優先度|n|||優:ゆう:o/先:せん:o/度:ど:o||
湯沸かし器|n|||湯:ゆ:k/沸:わ:k/か/し/器:き:o||
予防法|n|||予:よ:o/防:ぼう:o/法:ほう:o||
学生証|n|||学:がく:o/生:せい:o/証:しょう:o||
各分野|n|||各:かく:o/分:ぶん:o/野:や:o||
小遣い帳|n|||小:こ:k/遣:づか:k/い/帳:ちょう:o||
自営業|n|||自:じ:o/営:えい:o/業:ぎょう:o||
年代別|n adj-no|||年:ねん:o/代:だい:o/別:べつ:o||
真向かい|n adj-no|||真:ま:k/向:む:k/か/い||
いらいら|vs n adv adv-to|uk on-mim||||
おっとり|adv-to adv vs|on-mim||||
きびきび|adv adv-to vs|on-mim||||
くたくた|adj-na adv adv-to|on-mim||||
ぐちゃぐちゃ|adv adj-na adv-to vs|on-mim||||
くよくよ|vs|on-mim||||
こつこつ|adv-to adv|on-mim||||
しっとり|adv adv-to vs|on-mim||||
しみじみ|adv adv-to|on-mim uk||||
じめじめ|adv adv-to vs|on-mim||||
すんなり|adv-to adv vs|on-mim||||
そわそわ|adv adv-to vs|on-mim||||
つくづく|adv adv-to|uk on-mim||||
てきぱき|adv adv-to vs|on-mim||||
どっさり|adv adv-to adj-no|on-mim||||
にやにや|adv adv-to vs|on-mim||||
のびのび|adv adv-to vs|uk||||
のろのろ|adv adv-to vs|on-mim||||
はきはき|adv-to adv vs|on-mim||||
びっしょり|adj-na adv|on-mim||||
びっしり|adv adv-to|on-mim||||
ひっそり|adv-to adv vs|on-mim||||
ひやひや|vs vi adv adv-to|uk||||
ひんやり|adv adv-to vs|on-mim uk||||
へとへと|adj-na adj-no|on-mim||||
ぽかぽか|adj-no adv-to adv vs|on-mim||||
ほやほや|adj-no adj-na|on-mim||||
ぼろぼろ|adj-no adj-na vs|on-mim||||
むかむか|adv-to adv vs|on-mim||||
めちゃくちゃ|adj-na n|uk||||
くっきり|adv adv-to vs|on-mim||||
ぐったり|adv adv-to vs|on-mim||||
ずっしり|adv adv-to vs|on-mim||||
ずばり|adv adv-to|on-mim||||
すれすれ|adj-no adj-na n|uk||||
これ|pn|uk||||
それ|pn|uk||||
あれ|pn|uk||||
どれ|pn|uk||||
この|adj-pn|uk||||
その|adj-pn|uk||||
あの|adj-pn|uk||||
どの|adj-pn|uk||||
ここ|pn|uk||||
そこ|pn|uk||||
あそこ|pn|uk||||
どこ|pn|uk||||
こちら|pn|uk||||
そちら|pn|uk||||
あちら|pn|uk||||
どちら|pn|uk||||
こっち|pn|uk||||
そっち|pn|uk||||
あっち|pn|uk||||
どっち|pn|uk||||
こんな|adj-pn|||||
そんな|adj-pn|||||
あんな|adj-pn|||||
どんな|adj-pn|||||
何|pn|||何:なに:k||
誰|pn|||誰:だれ:k||
誰か|pn|||誰:だれ:k/か||
どなた|pn|uk hon||||
いつ|pn|uk||||
いくつ|adv|uk||||
なぜ|adv|uk||||
どうして|adv|uk||||
どう|adv|uk||||
いかが|adv|uk||||
私|pn|||私:わたし:k||
あなた|pn|uk||||
僕|pn|||僕:ぼく:o||
君|pn|fam||君:きみ:k||
彼|pn|||彼:かれ:k||
彼女|pn|||彼:かの:k/女:じょ:o||
彼ら|pn|||彼:かれ:k/ら||
皆さん|n|hon||皆:みな:k/さ/ん||
みんな|n pn adv|uk||||
皆|n pn adv|uk||皆:みな:k||
自分|pn|||自:じ:o/分:ぶん:o||
そう|adv|uk||||
こう|adv|uk||||
`;
