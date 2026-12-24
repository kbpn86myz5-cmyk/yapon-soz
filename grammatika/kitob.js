// Kitoblar tartibi: [nomi, daraja, [dars, mavzu, o'zbekcha, bet, qolip id lari]]. Kitob matni ko'chirilmagan, faqat qoliplar ro'yxati
const KITOB = [
['N3 スピードマスター 文法', 3, [
["場面1", "本屋で", "Kitob do'konida", 14, "nakya kke gimon_ka kadouka teiru teshimau you_iu ba_ii tekureru teageru temorau youda mitai teoku tearu noyouna youni tamem younisuru youninaru youninatteiru masuyouni shieki tewaikenai"],
["場面2", "本屋を出て", "Do'kondan chiqqach", 24, "bekida hazu tekatanai uchini garu noha_da koto_dekiru tatokoro tamec noni hazuganai soshite_ni_naru tetamaranai tenaranai tsumoridatta aida tabini saichu kara_nikakete nokoto nowa toiukoto"],
["場面3", "喫茶店の前で", "Qahvaxona oldida", 36, "kana wakedewanai mono_riyuu okagede youtosuru toori nichigainai youtoomou tte tatte nado nante seide kawari ueni nikuwaete utoshinai kotogaaru osore nikimatteiru nisuginai monoka kotoka"],
["場面4", "不動産屋で", "Uy-joy idorasida", 52, "ba_ii bahodo naikotohanai monodakara kotoninaru kotonisuru shieki_ukemi kurai hodo hodonai souda_v souda_h shikanai shika wokomete wotooshite womegutte womotoni"],
["場面5", "道で", "Yo'lda", 62, "temoraenaikana temoshikata niyottechigau dakedeii sai dakedenaku nitotte koso karakoso niyotte nikanshite nitaishite niwatatte tameniwa niwa_moku toiunowa nonipurpose nomotouzen toka bakari bakarika sa"],
["場面6", "不動産屋のすすめる部屋で", "Taklif qilingan xonada", 72, "nitsuite tabakari njanai hazuganai younikanjiru naide bayokatta ba_noni tara_kaette tara_dou tte nioite nikurabete nitsurete toshite toiu tosuru toshitara toshitemo toiuto toiunoni"],
["場面7", "教室で", "Sinfda", 86, "hoshii saeba kotohanai tekuru teiku hajimeru nitaishite karasuruto tekaradenaito nishitewa warini mama nikawatte totomoni nitomonatte hanmen rashii sasetekudasai"],
["場面8", "電話で", "Telefonda", 96, "ikura_temo mamanisuru toittemo tokoroda koto_ni niyoruto nokotodakara wakeniwaikanai ppanashi kanenai janaika nihanshite nimotozuite wozoite tokoroni madeni karamade dake nikagirazu nikagiri"],
["場面9", "さくらの部屋で", "Sakuraning xonasida", 106, "tsuideni wakeda karatoitte nakya teirai sae ueni nante gachi darake kakeru monoda monodewanai kotoda toiukotoda tohakagiranai ippou tokorodatta"]
]],
['N2 スピードマスター 文法', 2, [
["UNIT 1-1", "", "", 0, "karasuruto kuseni ge toiuto nishitewa nimokakawarazu moshinai womegutte"],
["UNIT 1-2", "", "", 0, "hanmen kaigaatte kkonai toiumonowa dokorodewanai hasateoki hamotoyori nukini"],
["UNIT 2-1", "", "", 0, "ijou orini karasuruto shidai zuniwairarenai ka_naikanouchini bakarika yara"],
["UNIT 2-2", "", "", 0, "kagiri kiri taimonoda dakemashi ppoi naimonoka nisakidatte hatomokaku"],
["UNIT 3-1", "", "", 0, "amari uru gatai kototonaruto tsutsuaru tekoso tewa_tewa toiumonoda"],
["UNIT 3-2", "", "", 0, "kaneru dakenokotohaaru taimonoda temiseru naikotohanai nishiro nisotte wokeikini"],
["UNIT 4-1", "", "", 0, "ageku kotonaku tsutsumo toshite_nai towaiumonono naikagiri nikagiru nikotaete"],
["UNIT 4-2", "", "", 0, "uru kiru kotodashi dakeni toka_den nitsuki niwaoyobanai nimotozuite"],
["UNIT 5-1", "", "", 0, "amari kato_omou kanoyou nioite toitta nokotodakara nominarazu mokamawazu"],
["UNIT 5-2", "", "", 0, "ueda toiukotowa naikotoniwa nihakosita nisouinai udewanaika umononara mai"],
["UNIT 6-1", "", "", 0, "amarinimo ga_dakeni sueni dakeni teirai teiru dokoroka hatoiuto"],
["UNIT 6-2", "", "", 0, "kagiri zaruwoenai tewakanawanai temosashitsukaenai zuniwairarenai nisureba nitsuke nikakawarazu"],
["UNIT 7-1", "", "", 0, "kurainara shidaide temade tokorowomiruto nagaramo nomotode monono wohajime"],
["UNIT 7-2", "", "", 0, "nisaishite niojite wohajime nuku nihokanaranai tonaruto nzujimai janaika"],
["UNIT 8-1", "", "", 0, "kagirideha toiuka nukini nouede nda bakarini temade ugamaiga"],
["UNIT 8-2", "", "", 0, "tedemo toiumonodemonai niatatte nishitemo monogaaru mononara ndatta"]
]]
];
