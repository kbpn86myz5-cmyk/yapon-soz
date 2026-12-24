// so'z|o'qilishi|uz|ru|misol, [so'z shakli] qavsda|misol uz|misol ru|JLPT darajasi (0: ro'yxatda yo'q)|maqol va iboraning so'zma-so'z ma'nosi (ixtiyoriy)
const RAW = `
# Ish va ofis
締め切り|しめきり|topshirish muddati|крайний срок|レポートの[締め切り]は金曜日です。|Hisobotni topshirish muddati juma kuni.|Крайний срок сдачи отчёта — пятница.|2
担当|たんとう|mas'ul, biriktirilgan ish|ответственный, зона ответственности|この仕事は私が[担当]しています。|Bu ishga men mas'ulman.|За эту работу отвечаю я.|3
残業|ざんぎょう|ishdan keyin qolib ishlash|сверхурочная работа|今週は毎日[残業]しました。|Bu hafta har kuni ishdan keyin qolib ishladim.|На этой неделе я каждый день работал сверхурочно.|0
出張|しゅっちょう|xizmat safari|командировка|来月、大阪へ[出張]します。|Kelasi oy Osakaga xizmat safariga boraman.|В следующем месяце я еду в командировку в Осаку.|2
会議|かいぎ|majlis, yig'ilish|совещание|[会議]は三時から始まります。|Majlis soat uchda boshlanadi.|Совещание начинается в три часа.|4
報告|ほうこく|hisobot berish, xabar qilish|доклад, отчёт|結果を部長に[報告]してください。|Natijani bo'lim boshlig'iga xabar qiling.|Доложите о результате начальнику отдела.|3
募集|ぼしゅう|ishga/ro'yxatga chaqirish, e'lon|набор, приём (людей)|あの会社は新しい社員を[募集]している。|U kompaniya yangi xodimlar qidiryapti.|Та компания набирает новых сотрудников.|2
面接|めんせつ|ishga kirish suhbati|собеседование|明日の[面接]のためにスーツを買った。|Ertangi suhbat uchun kostyum sotib oldim.|Я купил костюм для завтрашнего собеседования.|3
給料|きゅうりょう|maosh|зарплата|[給料]は毎月二十五日に出ます。|Maosh har oyning yigirma beshida beriladi.|Зарплату выдают двадцать пятого числа каждого месяца.|3
転職|てんしょく|ish joyini almashtirish|смена работы|彼は去年IT会社に[転職]した。|U o'tgan yili IT kompaniyaga ishga o'tdi.|В прошлом году он перешёл в IT-компанию.|0
経験|けいけん|tajriba|опыт|この仕事には三年以上の[経験]が必要だ。|Bu ishga uch yildan ortiq tajriba kerak.|Для этой работы нужен опыт более трёх лет.|4
責任|せきにん|javobgarlik|ответственность|失敗の[責任]は私にあります。|Xato uchun javobgarlik menda.|Ответственность за неудачу лежит на мне.|3
協力|きょうりょく|hamkorlik, ko'maklashish|сотрудничество, содействие|みんなで[協力]して仕事を終わらせた。|Hammamiz hamkorlikda ishni tugatdik.|Мы закончили работу общими усилиями.|3
書類|しょるい|hujjat|документы|この[書類]にサインをお願いします。|Shu hujjatga imzo qo'yib bering.|Подпишите, пожалуйста, этот документ.|3
提出|ていしゅつ|topshirish (hujjat)|подача, сдача (документов)|申込書は明日までに[提出]してください。|Arizani ertagacha topshiring.|Подайте заявление до завтра.|3
成功|せいこう|muvaffaqiyat|успех|実験は[成功]だった。|Tajriba muvaffaqiyatli o'tdi.|Эксперимент удался.|3
提案|ていあん|taklif|предложение|彼の[提案]をどう思いますか。|Uning taklifi haqida nima deb o'ylaysiz?|Что Вы думаете о его предложении?|3
会合|かいごう|yig'in|собрание, встреча|彼は[会合]を欠席した。|U yig'inga kelmadi.|Он не пришел на встречу.|3
扱う|あつかう|bilan shug'ullanmoq, muomala qilmoq|обращаться с, иметь дело с|彼は中古車を[扱っている]。|U ishlatilgan mashinalar savdosi bilan shug'ullanadi.|Он имеет дело с подержанными автомобилями.|3
参加|さんか|qatnashish|участие|初心者でも[参加]できますか？|Yangi boshlovchilar ham qatnasha oladimi?|Даже новички могут участвовать?|3
実行|じっこう|amalga oshirish|осуществление|[実行]する前に彼らの陰謀を見破った。|Fitnani amalga oshirishlaridan oldin fosh qildim.|Мы раскрыли их заговор до того, как они его осуществили.|3
延期|えんき|kechiktirish, ko'chirish|отсрочка|決勝戦は明日まで[延期]された。|Final ertaga qoldirildi.|Финальный матч был отложен до завтрашнего дня.|3
上司|じょうし|boshliq|начальник|[上司]に残業させられたんだよ。|Boshlig'im meni ishdan keyin olib qoldi.|Начальник заставил меня работать сверхурочно.|3
中止|ちゅうし|bekor qilish, to'xtatish|отмена, прекращение|試合は雨のため[中止]になった。|O'yin yomg'ir tufayli bekor bo'ldi.|Игру отменили из-за дождя.|3
地位|ちい|mavqe, lavozim|положение, должность|彼は役員の[地位]をねらっている。|U rahbarlik lavozimini ko'zlayapti.|Он метит на должность управляющего.|3
立場|たちば|mavqe, o'rin, nuqtai nazar|положение, позиция|私は今難しい[立場]にいます。|Men hozir qiyin ahvoldaman.|Сейчас я в затруднительном положении.|3
職|しょく|ish, kasb|работа, должность|彼はもっと一生懸命働かないと[職]を失う危険がある。|U tirishib ishlamasa, ishidan ayrilishi mumkin.|Он рискует потерять должность, если не будет работать усерднее.|3
発表|はっぴょう|e'lon qilish, taqdimot|объявление, презентация|その作家は来月新作を[発表]する。|O'sha yozuvchi kelasi oy yangi asarini e'lon qiladi.|В следующем месяце автор опубликует новую работу.|3
変更|へんこう|o'zgartirish|изменение|課長さんが計画に[変更]を加えました。|Bo'lim boshlig'i rejaga o'zgartirish kiritdi.|Изменения в проект внёс начальник отдела.|3
雇う|やとう|ishga yollamoq|нанимать|彼は新しいお手伝いを[雇った]。|U yangi xizmatkor yolladi.|Он нанял новую прислугу.|3
任せる|まかせる|topshirib qo'ymoq|поручать, доверять|僕に[任せて]ください。|Menga qo'yib bering.|Доверьте это мне.|3
許可|きょか|ruxsat|разрешение|上司に[許可]を取ってきます。|Boshlig'imdan ruxsat olib kelaman.|Я спрошу разрешения у начальника.|3
経営|けいえい|boshqarish (biznesni)|управление (бизнесом)|彼女は美容院を[経営]している。|U go'zallik salonini yuritadi.|Она заведует салоном красоты.|3
辞める|やめる|(ishni, o'qishni) tashlamoq|бросать, увольняться|彼は先週学校を[辞めた]。|U o'tgan hafta maktabni tashladi.|Он бросил школу на прошлой неделе.|3
完成|かんせい|tugallanish|завершение|あとは弱火で３０分煮込めば[完成]。|Endi past olovda 30 daqiqa qaynatsangiz, tayyor.|Готовить ещё тридцать минут на слабом огне, и будет готово.|3
職業|しょくぎょう|kasb|профессия|[職業]を変えようと考えた。|Kasbimni o'zgartirmoqchi bo'ldim.|Я думал сменить работу.|3
命じる|めいじる|buyurmoq|приказывать|彼は私に１人で行けと[命じた]。|U menga yolg'iz borishni buyurdi.|Он приказал мне идти в одиночку.|3
確認|かくにん|tekshirib tasdiqlash|подтверждение, проверка|注文を[確認]しました。|Buyurtmani tekshirdim.|Я подтвердил заказ.|3
使用|しよう|foydalanish|использование|会議室は現在[使用]中です。|Majlislar xonasi hozir band.|Конференц-зал сейчас занят.|3
案|あん|taklif, loyiha|предложение, план|その[案]は承知できない。|Bu taklifga rozi bo'la olmayman.|Я не могу одобрить этот план.|3
就く|つく|lavozimga kirishmoq|вступать в должность|彼は議長の職に[就く]ことを受諾した。|U raislik lavozimini egallashga rozi bo'ldi.|Он принял своё назначение на пост председателя.|3
処理|しょり|bartaraf etish, ishlov berish|обработка, решение|私たちはこの問題を[処理し]なくてはならない。|Biz bu masalani hal qilishimiz kerak.|Мы должны справиться с этой проблемой.|3
命令|めいれい|buyruq|приказ|彼は私に１人で行けと[命令]した。|U menga yolg'iz borishni buyurdi.|Он приказал мне идти в одиночку.|3
負う|おう|zimmasiga olmoq|брать на себя, нести|彼は私に事故の責任を[負わせた]。|U avariya javobgarligini menga yukladi.|Вину за аварию он взвалил на меня.|3
訓練|くんれん|mashq, o'rgatish|тренировка|私はその犬を芸当ができるように[訓練]した。|Itni hunar ko'rsatishga o'rgatdim.|Я тренировал собаку, чтобы она могла выполнять трюки.|3
組織|そしき|tashkilot, tuzilma|организация|この会社は立派な[組織]をもっている。|Bu kompaniyaning tuzilmasi ajoyib.|У этой компании прекрасная организация.|3
署名|しょめい|imzo|подпись|忘れずに[署名]してください。|Imzo qo'yishni unutmang.|Не забудьте поставить подпись.|3
有効|ゆうこう|amalda, yaroqli|действительный|この切符は三日間[有効]なんだ。|Bu chipta uch kun amal qiladi.|Этот билет действителен в течение трёх дней.|3
ミス|ミス|xato|ошибка|この手の[ミス]は見過ごされがちだ。|Bunday xatolar ko'pincha e'tibordan chetda qoladi.|Такого рода ошибки часто не замечают.|3
検討|けんとう|ko'rib chiqish|рассмотрение, изучение|私たちはその件を詳細に[検討]した。|Biz bu masalani batafsil ko'rib chiqdik.|Мы изучили все подробности этого инцидента.|3
改善|かいぜん|yaxshilash|улучшение|状況は[改善]の余地がある。|Vaziyatni yaxshilash imkoni bor.|Есть возможность на улучшение ситуации.|3
休憩|きゅうけい|tanaffus|перерыв, отдых|ちょっと[休憩]したい。|Birpas dam olmoqchiman.|Я хочу немного отдохнуть.|3
就職|しゅうしょく|ishga joylashish|трудоустройство|彼のおかげで[就職]できた。|Uning sharofati bilan ishga joylashdim.|Благодаря ему, я получил работу.|3
記入|きにゅう|to'ldirish (blankani)|заполнение (бланка)|昼間でも連絡がつく電話番号をご[記入]下さい。|Kunduzi ham bog'lanish mumkin bo'lgan raqamni yozing.|Укажите номер телефона, по которому с Вами можно связаться и в дневное время.|3
申し込む|もうしこむ|ariza bermoq, yozilmoq|подавать заявку|彼はそのクラブへの入会を[申し込んだ]。|U klubga a'zo bo'lish uchun ariza berdi.|Он подал заявку на вступление в клуб.|3
働き|はたらき|ish, faoliyat|работа, функционирование|彼は頭の[働き]が早い。|Uning aqli tez ishlaydi.|Он быстро соображает.|3
承認|しょうにん|tasdiqlash, ma'qullash|одобрение|計画はそっくり[承認]された。|Reja to'liq ma'qullandi.|План был полностью одобрен.|3
失業|しつぎょう|ishsizlik|безработица|兄は今、[失業]中です。|Akam hozir ishsiz.|Мой старший брат сейчас безработный.|3
貢献|こうけん|hissa qo'shish|вклад|首脳会談は世界平和に[貢献]した。|Sammit dunyo tinchligiga hissa qo'shdi.|Саммит способствовал миру во всём мире.|3
継ぐ|つぐ|meros olmoq, davom ettirmoq|наследовать|誰が王位を[継ぐ]のですか。|Taxtga kim vorislik qiladi?|Кто наследует престол?|3
同僚|どうりょう|hamkasb|коллега|私の[同僚]は報告書を改ざんした。|Hamkasbim hisobotni soxtalashtirdi.|Мой коллега подделал отчёт.|3
引退|いんたい|nafaqaga chiqish, karyerani tugatish|уход на пенсию|彼が[引退]を決意したことは私たちみんなを驚かせた。|Uning ketishga qaror qilgani hammamizni hayratga soldi.|Мы все были удивлены его решением об уходе в отставку.|3
完了|かんりょう|yakunlanish|завершение|ダウンロードが[完了しました]。|Yuklab olish yakunlandi.|Загрузка завершена.|3
実施|じっし|amalga oshirish, o'tkazish|проведение, осуществление|私はこの計画を[実施]するつもりです。|Bu rejani amalga oshirmoqchiman.|Я намерен осуществить этот план.|3
拡大|かくだい|kengayish|расширение|今年は事業が５０％[拡大]した。|Bu yil biznesimiz 50 foiz kengaydi.|В этом году предприятие расширилось на пятьдесят процентов.|3
支店|してん|filial|филиал|彼らの同僚は海外の[支店]に転勤になった。|Hamkasblari chet eldagi filialga o'tkazildi.|Их коллегу перевели в иностранное отделение компании.|3
推薦|すいせん|tavsiya|рекомендация|このレストランは[推薦]できます。|Bu restoranni tavsiya qila olaman.|Могу порекомендовать этот ресторан.|3
通勤|つうきん|ishga qatnash|поездки на работу|自転車で[通勤]しています。|Ishga velosipedda qatnayman.|Я езжу на работу на велосипеде.|3
代理|だいり|o'rinbosar, vakil|заместитель|主将の入院中は私が[代理]を務めた。|Sardor kasalxonada paytida o'rnini men bosdim.|Я замещал капитана, пока он был в больнице.|3
協議|きょうぎ|maslahatlashuv|совещание, обсуждение|私たちはその問題を彼らと[協議]した。|Biz bu masalani ular bilan muhokama qildik.|Мы проконсультировались с ними по этому вопросу.|3
目上|めうえ|mavqei yuqori odam|старший по положению|ソレが年上や[目上]の者に対する態度か！|Kattalarga shunday muomala qiladimi!|Как ты ведёшь себя со старшими?!|3
名刺|めいし|tashrif qog'ozi|визитная карточка|彼は[名刺]を出した。|U tashrif qog'ozini chiqardi.|Он показал визитку.|3
決行|けっこう|qat'iy amalga oshirish|решительное проведение|少年たちは「万難を排して[決行しましょう]」と言った。|Bolalar "nima bo'lsa ham qilamiz" dedi.|Подростки сказали, что будут действовать решительно несмотря ни на что.|3
取り消す|とりけす|bekor qilmoq|отменять|予約を[取り消して]ください。|Buyurtmani bekor qiling.|Пожалуйста, отмените мой заказ.|2
怠る|おこたる|e'tiborsiz qoldirmoq (burchni)|пренебрегать (долгом)|義務を[怠って]はならない。|Burchni unutib bo'lmaydi.|Нельзя небрежно относиться к своим обязанностям.|2
作成|さくせい|tuzish, tayyorlash (hujjat)|составление (документа)|彼は今書類を[作成]しています。|U hozir hujjat tayyorlayapti.|Сейчас он оформляет документы.|2
務める|つとめる|vazifani bajarmoq|исполнять обязанности|彼は三年議長を[務めた]。|U uch yil raislik qildi.|Он выполнял функции председателя три года.|2
資料|しりょう|material, ma'lumotlar|материалы, данные|この[資料]が信頼できるかどうか疑わしい。|Bu ma'lumotlarning ishonchliligi shubhali.|Можно ли доверять этим данными или нет — вопрос сомнительный.|2
交代|こうたい|almashinish, navbat|смена, чередование|旅行中、ジョンと私は[交替]で車を運転した。|Safarda Jon bilan navbatma-navbat mashina haydadik.|Во время поездки мы с Джоном вели машину по очереди.|2
終了|しゅうりょう|tugash|окончание|私たちは彼女の指示に従って、作業を[終了]した。|Uning ko'rsatmasi bo'yicha ishni tugatdik.|Мы закончили работу, следуя ее указаниям.|2
申請|しんせい|rasmiy ariza|заявка, ходатайство|彼は私の[申請]を却下した。|U arizamni rad etdi.|Он отклонил моё заявление.|2
サラリーマン|サラリーマン|maoshga ishlaydigan xodim|офисный служащий|彼は普通の[サラリーマン]だ。|U oddiy ofis xodimi.|Он - простой офисный служащий.|2
臨時|りんじ|vaqtinchalik|временный|トムは[臨時]ヘッドコーチに指名された。|Tom vaqtinchalik bosh murabbiy etib tayinlandi.|Том назначен временным главным тренером.|2
素人|しろうと|havaskor|любитель, дилетант|それは[素人]考えだ。|Bu havaskorning fikri.|Это мнение дилетанта.|2
事業|じぎょう|biznes, loyiha|дело, предприятие|彼は[事業]に失敗して一文なしになった。|U biznesida sinib, sariq chaqasiz qoldi.|Потерпев неудачу в делах, он остался без гроша.|1
受け入れる|うけいれる|qabul qilmoq|принимать|部長が提案を[受け入れました]。|Bo'lim boshlig'i taklifni qabul qildi.|Заведующий отделом принял предложение.|1
秘書|ひしょ|kotib(a)|секретарь|ジェーンは社長[秘書]です。|Jeyn — direktorning kotibasi.|Джейн — личный секретарь президента компании.|1
仕上げる|しあげる|yakuniga yetkazmoq|завершать, доводить до конца|さっさとこの絵を[仕上げよう]。|Bu rasmni tezroq bitiraylik.|Давай закончим эту картину быстрее.|1
従業員|じゅうぎょういん|xodim, ishchi|работник|その農場主は新しい５人の[従業員]を雇った。|O'sha fermer beshta yangi ishchi oldi.|Фермер нанял пять новых работников.|1
交渉|こうしょう|muzokara|переговоры|両国は平和[交渉]を開始した。|Ikki davlat tinchlik muzokaralarini boshladi.|Обе страны начали мирные переговоры.|1
達成|たっせい|erishish|достижение|彼は目的を[達成した]。|U maqsadiga erishdi.|Он достиг своей цели.|1
対処|たいしょ|chora ko'rish|принятие мер|彼は困難な事態に[対処]することが出来ない。|U qiyin vaziyatni uddalay olmaydi.|Он не может справиться с этой затруднительной ситуацией.|1
従事|じゅうじ|shug'ullanish (ish bilan)|занятие (делом)|私はエイズの研究に[従事]している。|Men OITS tadqiqoti bilan shug'ullanaman.|Я занимаюсь изучением СПИДа.|1
昇進|しょうしん|lavozim oshishi|повышение|[昇進]なんて問題外だよ。|Lavozim oshishi haqida gap ham bo'lishi mumkin emas.|О повышении не может быть и речи.|1
退職|たいしょく|ishdan ketish, nafaqaga chiqish|уход с работы|父は６５歳で[退職]した。|Otam 65 yoshida ishdan ketdi.|Мой отец ушел на пенсию в 65.|1
採用|さいよう|ishga olish; qabul qilish|приём на работу; принятие|彼は彼女の意見を[採用]した。|U ayolning fikrini qabul qildi.|Он принял её точку зрения.|1
設立|せつりつ|tashkil etish|основание, учреждение|その学校は１６５０年に[設立]された。|O'sha maktab 1650-yilda tashkil topgan.|Эта школа была основана в 1650 году.|1
部下|ぶか|qo'l ostidagi xodim|подчинённый|指揮官は[部下]を銃火にさらした。|Komandir askarlarini o'qqa tutib berdi.|Командующий приказал своим людям стрелять.|1
辞職|じしょく|iste'fo|отставка|彼が[辞職]するという噂が広まっている。|U iste'foga chiqadi degan mish-mish yuribdi.|Распространяются слухи о том, что я выхожу в отставку.|1
用紙|ようし|blanka, varaq|бланк, лист|私は先生に答案[用紙]を提出した。|Javob varag'ini o'qituvchiga topshirdim.|Я сдал учителю экзаменационную работу.|1
開催|かいさい|o'tkazish (tadbir)|проведение (мероприятия)|会議は今日の午後[開催]される。|Konferensiya bugun tushdan keyin o'tkaziladi.|Встреча состоится сегодня днём.|1
催す|もよおす|uyushtirmoq (tadbir)|устраивать (мероприятие)|彼らは祝宴を[催した]。|Ular ziyofat uyushtirdi.|Они устроили банкет.|1
過労|かろう|ortiqcha ishdan toliqish|переутомление|トムは[過労]で倒れた。|Tom ortiqcha ishdan yiqilib qoldi.|Том свалился от переутомления.|1
所属|しょぞく|a'zolik, mansublik|принадлежность (к группе)|私はそのテニスクラブに[所属]しています。|Men o'sha tennis klubi a'zosiman.|Я - член теннисного клуба.|1
職務|しょくむ|xizmat vazifasi|служебные обязанности|彼は[職務]怠慢だった。|U vazifasiga sovuqqon edi.|Он пренебрегал своими обязанностями.|1
取り扱う|とりあつかう|ishlamoq, muomala qilmoq|обращаться, заниматься|誰がその問題をうまく[取り扱える]だろう。|Bu masalani kim uddalay oladi?|Кто может решить эту проблему?|1
手配|てはい|tashkillashtirish; tayinlash|организация, подготовка|彼はこれらの命令が確実に実行されるように[手配]した。|U bu buyruqlar albatta bajarilishini ta'minladi.|Он принял меры, чтобы эти приказы были выполнены наверняка.|1
実業家|じつぎょうか|tadbirkor|предприниматель|聴衆のほとんどは[実業家]だった。|Tinglovchilarning ko'pi tadbirkorlar edi.|Почти все слушатели были бизнесменами.|1
成果|せいか|natija, samara|результат, плоды|これは私たちの研究の[成果]です。|Bu tadqiqotimiz samarasi.|Это результат наших исследований.|1
中断|ちゅうだん|to'xtatib turish|прерывание|彼は仕事を[中断して]電話に出た。|U ishini to'xtatib, telefonga javob berdi.|Он прервал работу и ответил на телефонный звонок.|1
文書|ぶんしょ|hujjat|документ|その[文書]は敵の手に渡った。|O'sha hujjat dushman qo'liga tushdi.|Документ перешел в руки противника.|1
創立|そうりつ|tashkil topish|основание|私たちの学校は[創立]して５０年だ。|Maktabimiz tashkil topganiga 50 yil bo'ldi.|Нашей школе 50 лет с момента основания.|1
任務|にんむ|vazifa, topshiriq|задание, миссия|彼は[任務]を成し遂げた。|U vazifasini ado etdi.|Он исполнил свой долг.|1
応募|おうぼ|ariza berish (e'longa)|отклик на объявление|彼は新聞の広告に[応募]して職を得た。|U gazeta e'loniga javob berib ishga kirdi.|Он ответил на объявление в газете и получил работу.|1
閉鎖|へいさ|yopilish|закрытие|空港は霧のために[閉鎖]された。|Aeroport tuman sababli yopildi.|Аэропорт был закрыт из-за тумана.|1
職員|しょくいん|xodimlar|персонал, сотрудник|[職員]以外入室禁止。|Xodimlardan boshqalarning kirishi taqiqlanadi.|Только для сотрудников.|1
処置|しょち|chora|меры|彼は臨機応変の[処置]を取った。|U vaziyatga qarab chora ko'rdi.|Он принял меры в соответствии с обстоятельствами.|1
訂正|ていせい|tuzatish|исправление|彼はいくつか[訂正]をした。|U bir nechta tuzatish kiritdi.|Он внёс несколько исправлений.|1
部門|ぶもん|bo'lim, soha|отдел, раздел|代数は数学の１[部門]です。|Algebra — matematikaning bir bo'limi.|Алгебра - это раздел математики.|1
名簿|めいぼ|ro'yxat (ismlar)|список (имён)|彼の名前が[名簿]の最初に載っている。|Uning ismi ro'yxat boshida turibdi.|Его имя в начале списка.|1
確立|かくりつ|qaror toptirish|установление, утверждение|私たちは週休二日制[確立]を目指している。|Biz haftada ikki kun dam olishni joriy etmoqchimiz.|Мы стремимся к пятидневной рабочей неделе.|1
保管|ほかん|saqlash|хранение|領収書は必ず[保管]してください。|Kvitansiyani albatta saqlab qo'ying.|Обязательно сохраните квитанцию.|1
転勤|てんきん|boshqa filialga o'tkazilish|перевод по службе|彼の娘婿は海外の支店に[転勤]になった。|Uning kuyovi chet eldagi filialga o'tkazildi.|Его зять был переведен в иностранное отделение.|1
導入|どうにゅう|joriy etish|внедрение|その会社は経営に日本式のやり方を[導入した]。|O'sha kompaniya yaponcha boshqaruv usulini joriy etdi.|Эта компания внедрила японские методы управления.|1
写し|うつし|nusxa|копия|私はその手紙の[写し]を４部作るように彼女に頼んだ。|Undan xatning to'rt nusxasini qilishni so'radim.|Я попросил её сделать 4 копии письма.|1
営む|いとなむ|yuritmoq (biznes)|вести (дело)|彼が父親に代わって事業を[営んでいる]。|U otasi o'rniga biznesni yurityapti.|Он ведет дела вместо своего отца.|1
人材|じんざい|qobiliyatli kadr|ценный кадр|彼は会社にとって重要な[人材]だ。|U kompaniya uchun muhim kadr.|Он очень ценный сотрудник для нашей компании.|1
任す|まかす|ishonib topshirmoq|поручать|私は大切な仕事を[任された]。|Menga muhim ish topshirildi.|Мне поручили важную работу.|1
労力|ろうりょく|mehnat, kuch|труд, усилия|その橋のおかげで彼らは時間と[労力]が大いに省けた。|Ko'prik sharofati bilan ular ko'p vaqt va kuch tejadi.|Мост позволил им сэкономить много времени и сил.|1
届|とどけ|ariza, xabarnoma|заявление, уведомление|盗難[届]はどのようにすればいいのですか。|O'g'irlik haqida arizani qanday beraman?|Как мне сделать заявление о краже?|1
進出|しんしゅつ|(yangi bozorga) kirish|выход (на рынок)|百合子は家具業界への[進出]を企図している。|Yuriko mebel sohasiga kirishni rejalayapti.|Юрико собирается заняться мебельным бизнесом.|1
名札|なふだ|ism yozilgan nishon|бейдж|防犯のために登下校時は、[名札]を外してください。|Xavfsizlik uchun yo'lda ism nishonini yechib qo'ying.|Для предупреждения преступлений, пожалуйста, снимайте беджи во время дороги в школу и обратно.|1
責務|せきむ|burch, vazifa|долг, обязанность|彼はついに[責務]を果たした。|U nihoyat burchini ado etdi.|Наконец он выполнил долг.|1
主催|しゅさい|tashkilotchilik|организация (мероприятия)|今日のパーティーは誰が[主催]なの？|Bugungi bazmni kim uyushtirgan?|Кто организовал сегодняшнюю вечеринку?|1
社宅|しゃたく|kompaniya uyi (xodimlarga)|служебное жильё|鳩山さんは[社宅]に住んでいるらしい。|Xatoyama-san kompaniya uyida yasharmish.|Похоже, что господин Хатояма живёт в доме от фирмы.|1
活動|かつどう|faoliyat|деятельность|火山が再び[活動]を始めた。|Vulqon yana faollasha boshladi.|Вулкан снова начал проявлять активность.|3
努める|つとめる|harakat qilmoq|стараться|その会社は常に顧客を満足させるように[努めている]。|O'sha kompaniya doim mijozni mamnun qilishga intiladi.|Та компания всегда старается угодить клиентам.|2
企業|きぎょう|korxona, kompaniya|предприятие|その会社は一流[企業]です。|O'sha kompaniya birinchi darajali korxona.|Та фирма — первоклассное предприятие.|3
条件|じょうけん|shart|условие|そちらの[条件]を受け入れましょう。|Shartlaringizni qabul qilamiz.|Мы примем ваши условия.|3
代表|だいひょう|vakil, namoyanda|представитель|モネの芸術は印象派を[代表]している。|Mone san'ati impressionizmning namunasidir.|Искусство Моне представляет импрессионизм.|3
企画|きかく|reja, loyiha|план, проект|私はあなたの[企画]に参加する。|Loyihangizda qatnashaman.|Я участвую в вашем проекте.|1
出世|しゅっせ|mansabga ko'tarilish|карьерный успех|川さんは家柄でなく実力で[出世]しました。|Kava-san nasabi bilan emas, qobiliyati bilan ko'tarildi.|Кава продвинулся не благодаря семье, а своим способностям.|1
取り組む|とりくむ|jiddiy kirishmoq|браться за (дело)|そろそろ本気で仕事に[取り組む]ころだよ。|Ishga jiddiy kirishadigan vaqt bo'ldi.|Пора всерьёз взяться за работу.|1
勤務|きんむ|xizmat qilish, ishlash|служба, работа|彼は銀行に[勤務している]。|U bankda ishlaydi.|Он работает в банке.|1
任命|にんめい|tayinlash|назначение (на должность)|彼は議長に[任命]された。|U rais etib tayinlandi.|Его назначили председателем.|1
労働|ろうどう|mehnat|труд|彼らは奴隷のように[労働した]。|Ular quldek mehnat qildi.|Они трудились как рабы.|3
管理|かんり|boshqaruv, nazorat|управление, контроль|彼に財産[管理]を任せた。|Unga mol-mulkni boshqarishni topshirdim.|Я поручил ему управление имуществом.|3
職場|しょくば|ish joyi|место работы|私は[職場]から１時間の所に住んでいる。|Men ishxonamdan bir soatlik joyda yashayman.|Я живу в часе езды от работы.|2
勤め|つとめ|ish, xizmat|служба, работа|お[勤め]はどちらですか。|Qayerda ishlaysiz?|Где вы работаете?|3
作業|さぎょう|ish jarayoni|работа, операция|私がいない間も[作業]を続けなさい。|Men yo'g'imda ham ishni davom ettiring.|Продолжайте работу и без меня.|3
兼ねる|かねる|birga qo'shib olib bormoq|совмещать|私は勉強と遊びを[兼ねている]仕事につきたい。|O'qish va o'yinni birlashtirgan ishga kirmoqchiman.|Хочу работу, совмещающую учёбу и развлечение.|2
ストライキ|ストライキ|ish tashlash|забастовка|労働者達は[ストライキ]中です。|Ishchilar ish tashlagan.|Рабочие бастуют.|1
修正|しゅうせい|tuzatish kiritish|поправка, корректировка|失礼ですが御提案を[修正]させていただきます。|Uzr, taklifingizga tuzatish kiritsam.|Извините, я позволю себе поправить ваше предложение.|3
委員|いいん|qo'mita a'zosi|член комитета|[委員]は全員出席している。|Qo'mita a'zolari to'liq yig'ilgan.|Все члены комитета присутствуют.|3
依頼|いらい|iltimos, buyurtma|просьба, заказ|彼女は私の[依頼]を断った。|U iltimosimni rad etdi.|Она отклонила мою просьбу.|3
助手|じょしゅ|yordamchi, assistent|ассистент|私は[助手]を探している。|Men yordamchi qidiryapman.|Я ищу ассистента.|3
合併|がっぺい|birlashish (kompaniya)|слияние|２社は[合併]を計画している。|Ikki kompaniya birlashishni rejalayapti.|Две компании планируют слияние.|1
職人|しょくにん|usta, hunarmand|мастер, ремесленник|私はその[職人]がとても腕がよいと分かった。|O'sha ustaning qo'li gul ekanini bildim.|Я узнал, что тот мастер очень искусен.|2
方針|ほうしん|yo'nalish, siyosat|курс, политика|彼らは新[方針]を採用した。|Ular yangi yo'nalishni qabul qildi.|Они приняли новый курс.|2
組合|くみあい|kasaba uyushmasi|профсоюз|[組合]は５％の賃上げを獲得した。|Uyushma maoshni 5 foiz oshirishga erishdi.|Профсоюз добился повышения зарплаты на 5 %.|3
手続き|てつづき|rasmiylashtirish|оформление, процедура|搭乗[手続き]をするのはどこですか。|Reysga qayerda ro'yxatdan o'tiladi?|Где проходит регистрация на рейс?|2
促進|そくしん|jadallashtirish, ilgari surish|содействие, продвижение|彼は平和を[促進]するために尽力した。|U tinchlikni mustahkamlash uchun ko'p mehnat qildi.|Он приложил много сил для укрепления мира.|1
要請|ようせい|talab, iltimos (rasmiy)|запрос, просьба|彼は一日休みたいという彼女の[要請]を拒否した。|U ayolning bir kun dam olish iltimosini rad etdi.|Он отклонил её просьбу об одном выходном.|1
一流企業|いちりゅうきぎょう|yetakchi kompaniya (一流〜: yetakchi)|первоклассная компания|兄は[一流企業]に就職した。|Akam yetakchi kompaniyaga ishga kirdi.|Брат устроился в первоклассную компанию.|2
思いつく|おもいつく|xayoliga kelmoq|прийти в голову|いい方法を[思いついた]。|Yaxshi yo'l xayolimga keldi.|Мне пришёл в голову хороший способ.|2
管理職|かんりしょく|rahbar lavozimi (〜職: lavozim)|руководящая должность|父は[管理職]になった。|Otam rahbar lavozimiga ko'tarildi.|Отец стал руководителем.|2
経営方針|けいえいほうしん|boshqaruv yo'nalishi (〜方針: yo'nalish)|политика управления|社長が[経営方針]を発表した。|Direktor boshqaruv yo'nalishini e'lon qildi.|Директор объявил политику компании.|2
芸能界|げいのうかい|shou-biznes (〜界: olam)|мир шоу-бизнеса|彼女は[芸能界]に入った。|U shou-biznesga kirdi.|Она пришла в шоу-бизнес.|2
月給|げっきゅう|oylik maosh|месячная зарплата|[月給]は二十五日に出る。|Oylik yigirma beshinchi kuni beriladi.|Зарплату платят двадцать пятого.|2
研修|けんしゅう|malaka oshirish, o'quv|стажировка, обучение|新人は一か月の[研修]を受ける。|Yangilar bir oylik o'quvdan o'tadi.|Новички проходят месячное обучение.|2
資本金|しほんきん|ustav sarmoyasi|уставный капитал|会社の[資本金]は一億円だ。|Kompaniya sarmoyasi yuz million iyena.|Уставный капитал компании сто миллионов иен.|2
就職活動|しゅうしょくかつどう|ish qidirish (〜活動: faoliyat)|поиск работы|四年生は[就職活動]で忙しい。|To'rtinchi kurslar ish qidirish bilan band.|Четверокурсники заняты поиском работы.|2
就任|しゅうにん|lavozimga kirishish|вступление в должность|新しい社長が[就任]した。|Yangi direktor lavozimga kirishdi.|Новый директор вступил в должность.|2
重役|じゅうやく|yuqori rahbar|топ-менеджер|会社の[重役]が集まった。|Kompaniya rahbarlari yig'ildi.|Собрались руководители компании.|2
対立|たいりつ|qarama-qarshilik|противостояние|二つの意見が[対立]している。|Ikki fikr bir-biriga zid.|Два мнения противостоят друг другу.|2
つぶれる|つぶれる|ezilmoq; bankrot bo'lmoq|раздавиться; разориться|近所の店が[つぶれた]。|Yaqindagi do'kon yopilib ketdi.|Соседний магазин разорился.|2
入社|にゅうしゃ|ishga kirish|поступление на работу|今年の四月に[入社]した。|Shu yil aprelda ishga kirdim.|Я поступил в компанию в апреле.|2
張り切る|はりきる|g'ayratga to'lmoq|быть полным энтузиазма|新人が[張り切って]働いている。|Yangi xodim g'ayrat bilan ishlayapti.|Новичок работает с энтузиазмом.|2
ボーナス|ボーナス|mukofot puli (ishda)|премия|[ボーナス]で車を買った。|Mukofot puliga mashina oldim.|На премию я купил машину.|2
利害|りがい|manfaat (foyda-zarar)|интересы, выгода и убыток|二つの国の[利害]が対立する。|Ikki davlat manfaati to'qnashdi.|Интересы двух стран сталкиваются.|2
労働組合|ろうどうくみあい|kasaba uyushmasi|профсоюз|[労働組合]が賃上げを求めた。|Kasaba uyushmasi maosh oshirishni talab qildi.|Профсоюз потребовал повысить зарплату.|2
労働条件|ろうどうじょうけん|mehnat sharoiti|условия труда|[労働条件]を確認して契約する。|Mehnat shartlarini tekshirib shartnoma tuzaman.|Подписываю договор, проверив условия труда.|2
指示|しじ|ko'rsatma|указание|上司の[指示]に従う。|Boshliq ko'rsatmasiga amal qilaman.|Следую указаниям начальника.|2
能率|のうりつ|ish unumi|производительность|音楽を聞くと[能率]が上がる。|Musiqa eshitsam, ish unumi oshadi.|С музыкой работа идёт продуктивнее.|2
もうかる|もうかる|foyda keltirmoq|приносить прибыль|この商売は[もうかる]。|Bu savdo foyda keltiradi.|Это дело приносит прибыль.|2
もうける|もうける|foyda ko'rmoq, pul ishlamoq|зарабатывать|株で百万円[もうけた]。|Aksiyadan million iyena foyda ko'rdim.|Я заработал на акциях миллион иен.|2
仕事|しごと|ish|работа|[仕事]は五時に終わる。|Ish beshda tugaydi.|Работа заканчивается в пять.|5
会社|かいしゃ|kompaniya, firma|фирма, компания|[会社]まで電車で行く。|Kompaniyaga poyezdda boraman.|До работы еду на поезде.|5
働く|はたらく|ishlamoq, mehnat qilmoq|работать|母は病院で[働いて]いる。|Onam shifoxonada ishlaydi.|Мама работает в больнице.|5
勤める|つとめる|ishlamoq, xizmat qilmoq|служить, работать|銀行に[勤めて]います。|Bankda ishlayman.|Работаю в банке.|5
アルバイト|アルバイト|yarim kunlik ish, qo'shimcha ish|подработка|夏休みに[アルバイト]をする。|Yozgi ta'tilda qo'shimcha ishlayman.|На каникулах подрабатываю.|4
パート|パート|yarim stavkali ish|работа на неполный день|母は[パート]で働く。|Onam yarim stavkada ishlaydi.|Мама работает неполный день.|4
社長|しゃちょう|kompaniya rahbari, prezident, direktor|директор компании|[社長]は出張中です。|Direktor xizmat safarida.|Директор в командировке.|4
部長|ぶちょう|bo'lim boshlig'i|начальник отдела|[部長]に報告する。|Bo'lim boshlig'iga hisobot beraman.|Докладываю начальнику отдела.|4
課長|かちょう|bo'lim boshlig'i|начальник секции|[課長]は会議に出ている。|Bo'linma boshlig'i majlisda.|Начальник секции на совещании.|4
店員|てんいん|sotuvchi|продавец|[店員]に値段を聞く。|Sotuvchidan narxini so'rayman.|Спрашиваю цену у продавца.|4
公務員|こうむいん|davlat xizmatchisi|государственный служащий|兄は[公務員]になった。|Akam davlat xizmatchisi bo'ldi.|Брат стал госслужащим.|4
事務所|じむしょ|ofis, idora|офис, контора|[事務所]は二階です。|Idora ikkinchi qavatda.|Офис на втором этаже.|4
会議室|かいぎしつ|majlislar xonasi|переговорная|[会議室]で待ってください。|Majlislar xonasida kuting.|Подождите в переговорной.|4
連絡|れんらく|aloqa, xabar berish|связь, сообщение|着いたら[連絡]してください。|Yetib borsangiz, xabar bering.|Сообщите, когда приедете.|4
都合|つごう|sharoit, qulaylik|обстоятельства, удобство|明日は[都合]が悪い。|Ertaga menga noqulay.|Завтра мне неудобно.|4
予定|よてい|reja|план, расписание|週末の[予定]はありますか。|Dam olish kuniga rejangiz bormi?|Есть планы на выходные?|4
計画|けいかく|reja|план, проект|旅行の[計画]を立てる。|Safar rejasini tuzaman.|Составляю план поездки.|4
# Pul va iqtisod
契約|けいやく|shartnoma|договор, контракт|アパートの[契約]は二年間です。|Kvartira shartnomasi ikki yillik.|Договор на квартиру — на два года.|3
予算|よさん|byudjet|бюджет, смета|[予算]が足りないので、計画を変えた。|Byudjet yetmagani uchun rejani o'zgartirdik.|Из-за нехватки бюджета мы изменили план.|3
費用|ひよう|xarajat|расходы, затраты|旅行の[費用]は全部で十万円かかった。|Sayohat xarajati jami yuz ming iyen bo'ldi.|Расходы на поездку составили сто тысяч иен.|3
税金|ぜいきん|soliq|налог|給料から[税金]が引かれる。|Maoshdan soliq ushlab qolinadi.|Из зарплаты вычитают налоги.|3
景気|けいき|iqtisodiy holat|экономическая конъюнктура|[景気]がよくなって、仕事が増えた。|Iqtisodiy holat yaxshilanib, ish ko'paydi.|Экономическая ситуация улучшилась, и работы стало больше.|3
貯金|ちょきん|pul jamg'arish, jamg'arma|сбережения, копить деньги|車を買うために[貯金]している。|Mashina olish uchun pul yig'yapman.|Я коплю деньги на машину.|3
輸出|ゆしゅつ|eksport|экспорт|日本は自動車を多くの国に[輸出]している。|Yaponiya ko'p davlatlarga avtomobil eksport qiladi.|Япония экспортирует автомобили во многие страны.|4
値段|ねだん|narx|цена|この店は[値段]が安くて、味もいい。|Bu joyning narxi arzon, ta'mi ham yaxshi.|В этом заведении низкие цены и вкусная еда.|4
利益|りえき|foyda|прибыль|今年は去年より[利益]が増えた。|Bu yil foyda o'tgan yilgidan oshdi.|В этом году прибыль выросла по сравнению с прошлым.|3
支払う|しはらう|to'lamoq|платить, оплачивать|家賃は月末に[支払い]ます。|Ijara haqini oy oxirida to'layman.|Я плачу за аренду в конце месяца.|3
借金|しゃっきん|qarz|долг|やっと[借金]を全部返した。|Nihoyat qarzimni to'liq qaytardim.|Я наконец вернул весь долг.|3
請求書|せいきゅうしょ|hisob-faktura|счёт на оплату|先月の[請求書]がまだ届いていない。|O'tgan oygi hisob-faktura hali kelmadi.|Счёт за прошлый месяц ещё не пришёл.|0
無駄|むだ|behuda, isrof|бесполезный, напрасная трата|時間を[無駄]にしないでください。|Vaqtni behuda sarflamang.|Не тратьте время впустую.|3
節約|せつやく|tejash|экономия|電気を[節約]するために、エアコンを消した。|Elektrni tejash uchun konditsionerni o'chirdim.|Чтобы сэкономить электричество, я выключил кондиционер.|3
商品|しょうひん|mahsulot, tovar|товар|新しい[商品]がよく売れている。|Yangi mahsulot yaxshi sotilyapti.|Новый товар хорошо продаётся.|3
貧しい|まずしい|kambag'al|бедный|彼は生涯を[貧しい]人々を救う事に捧げた。|U umrini kambag'allarni qutqarishga bag'ishladi.|Он посвятил всю свою жизнь помощи бедным.|3
収入|しゅうにゅう|daromad|доход|医者なら６桁の[収入]は珍しくない。|Shifokorlar uchun olti xonali daromad kamyob emas.|Для врачей шестизначные доходы - не редкость.|3
財産|ざいさん|mol-mulk, boylik|имущество, состояние|彼はばく大な[財産]をためた。|U juda katta boylik to'pladi.|Он скопил огромное состояние.|3
注文|ちゅうもん|buyurtma|заказ|これは[注文]していません。|Men buni buyurtma qilmaganman.|Я этого не заказывал.|3
商売|しょうばい|savdo-sotiq|торговля, бизнес|彼は[商売]の経験がある。|Uning savdo-sotiqda tajribasi bor.|У него есть опыт продаж.|3
不足|ふそく|yetishmovchilik|нехватка|彼らは金が[不足]している。|Ularga pul yetishmayapti.|Им не хватает денег.|3
物価|ぶっか|narx-navo|цены|[物価]が高いと不平を言う主婦が多い。|Narx-navo qimmatligidan noliydigan uy bekalari ko'p.|Многие домохозяйки жалуются на высокие цены.|3
供給|きょうきゅう|ta'minot|снабжение|川は町や村に水を[供給する]。|Daryo shahar va qishloqlarni suv bilan ta'minlaydi.|Река обеспечивает города и деревни водой.|3
余裕|よゆう|imkoniyat, ortiqcha zaxira|запас, свободные средства|僕には車を持つ[余裕]がない。|Mashina tutishga imkonim yo'q.|Я не могу позволить себе иметь автомобиль.|3
価格|かかく|narx|цена|ガソリン[価格]がこう高くては、大きな車は買えないな。|Benzin narxi bunchalik qimmat bo'lsa, katta mashina ololmayman.|С такими высокими ценами на бензин большую машину не купишь.|3
稼ぐ|かせぐ|pul topmoq|зарабатывать|彼は月に３０万円[稼ぐ]。|U oyiga 300 ming iyen topadi.|Он зарабатывает 300 тысяч иен в месяц.|3
高価|こうか|qimmatbaho|дорогой|この時計はあれよりもずっと[高価]だ。|Bu soat unisidan ancha qimmat.|Эти часы гораздо дороже тех.|3
交換|こうかん|almashtirish|обмен|円をドルに[交換]して下さい。|Iyenni dollarga almashtirib bering.|Обменяйте иены на доллары, пожалуйста.|3
無料|むりょう|bepul|бесплатный|未就学のお子様は入場[無料]です。|Maktab yoshigacha bolalarga kirish bepul.|Для дошкольников вход бесплатный.|3
豊か|ゆたか|boy, farovon|богатый, обильный|日本は[豊かな]国です。|Yaponiya farovon mamlakat.|Япония — богатая страна.|3
豊富|ほうふ|mo'l, serob|изобильный|その国は石油が[豊富]である。|O'sha mamlakat neftga boy.|Эта страна богата нефтью.|3
現金|げんきん|naqd pul|наличные|[現金]で払うと安くなりますか。|Naqd to'lasam, arzon bo'ladimi?|Могу ли я получить скидку, если расплачусь наличными?|3
勘定|かんじょう|hisob-kitob|счёт, расчёт|[勘定]は硬貨で支払われた。|Hisob tanga bilan to'landi.|Счёт был оплачен монетами.|3
寄付|きふ|xayriya|пожертвование|彼は大金を[寄付]した。|U katta pul xayriya qildi.|Он вложил много денег.|3
株|かぶ|aksiya|акция|彼はこの会社の[株]を持っている。|Uning shu kompaniyada aksiyalari bor.|Он владеет акциями этой компании.|3
需要|じゅよう|talab (bozorda)|спрос|ガソリンの[需要]は非常に高い。|Benzinga talab juda yuqori.|Спрос на бензин очень высокий.|3
販売|はんばい|sotuv|продажа|あの店では果物と野菜を[販売している]。|U do'konda meva va sabzavot sotiladi.|В том магазине продаются фрукты и овощи.|3
替える|かえる|almashtirmoq|менять, обменивать|手持ちの円をドルに[替えた]。|Yonimdagi iyenni dollarga almashtirdim.|Я поменял наличные иены на доллары.|3
損害|そんがい|zarar|убытки, ущерб|[損害]は総計１千万ドルになる。|Zarar jami o'n million dollarga yetdi.|Общий ущерб составляет десять миллионов долларов.|3
賭ける|かける|pul tikmoq|ставить (на что-л.)|私はその馬に５ポンド[賭けた]。|O'sha otga besh funt tikdim.|Я поставил на эту лошадь пять фунтов.|3
代金|だいきん|to'lov puli|плата, стоимость|君は本の[代金]を払ったのか？|Kitobning pulini to'ladingmi?|Вы заплатили за книгу?|3
硬貨|こうか|tanga|монета|この自動販売機に５００円[硬貨]は使えない。|Bu avtomatda 500 iyenlik tanga ishlamaydi.|Этот автомат не принимает 500-иеновые монеты.|3
倒産|とうさん|bankrotlik|банкротство|現状では[倒産]はさけられない。|Hozirgi ahvolda bankrotlik muqarrar.|В сложившейся ситуации банкротство неизбежно.|3
札|さつ|qog'oz pul|банкнота|１０００円[札]をくずしていただけませんか。|1000 iyenlikni maydalab bera olasizmi?|Вы не разменяете мне тысячу иен?|3
損|そん|zarar, ziyon|потеря, убыток|無鉄砲で子供の時から[損]ばかりしている。|O'ylamay ish qilganimdan bolalikdan ziyon ko'raman.|Из-за своего сумасбродства я с детства попадаю в неприятности.|3
売れる|うれる|sotilmoq|продаваться|この本はよく[売れる]はずだ。|Bu kitob yaxshi sotilsa kerak.|Должно быть, эта книга хорошо продаётся.|3
請求|せいきゅう|talab (pul, haq)|требование (оплаты)|スミス氏は損害賠償を[請求]して彼らを告訴した。|Janob Smit tovon talab qilib, ularni sudga berdi.|Господин Смит подал к ним иск о возмещении ущерба.|3
破産|はさん|bankrot bo'lish|банкротство|父の会社は[破産]寸前である。|Otamning kompaniyasi bankrot bo'lish arafasida.|Фирма моего отца на грани банкротства.|3
借り|かり|qarz|долг|私は母に[借り]がある。|Onamdan qarzim bor.|Я в долгу перед матерью.|3
会計|かいけい|hisob-kitob, to'lov|расчёт, счёт|[会計]をお願いします。|Hisobni keltiring, iltimos.|Счет, пожалуйста.|3
中古|ちゅうこ|ishlatilgan|подержанный|私の車は[中古]だ。|Mashinam ishlatilgan.|Моя машина подержанная.|3
儲ける|もうける|foyda ko'rmoq|получать прибыль|彼は株でかなり[儲けている]。|U aksiyalardan ancha foyda ko'ryapti.|Он прилично зарабатывает на бирже.|2
商業|しょうぎょう|savdo, tijorat|торговля, коммерция|大阪は日本の[商業]の中心地です。|Osaka — Yaponiyaning savdo markazi.|Осака - центр торговли Японии.|2
手ごろ|てごろ|hamyonbop, mos|доступный, подходящий|この中古車の価格は[手ごろ]だ。|Bu ishlatilgan mashinaning narxi hamyonbop.|Цена этого подержанного автомобиля приемлема.|2
小遣い|こづかい|cho'ntak puli|карманные деньги|私は[小遣い]が不足している。|Cho'ntak pulim yetmayapti.|Мне не хватает карманных денег.|2
売れ行き|うれゆき|sotilish (darajasi)|спрос, продажи|彼女の本はかなりの[売行き]だ。|Uning kitobi ancha yaxshi sotilyapti.|Её книги пользуются приличным спросом.|2
儲かる|もうかる|foyda keltirmoq|быть прибыльным|この仕事は[儲からない]よ。|Bu ishdan foyda yo'q.|Эта работа не окупается.|2
看板|かんばん|lavha, e'lon taxtasi|вывеска|ここへ[看板]を立てよう。|Shu yerga lavha o'rnataylik.|Давай установим здесь вывеску.|2
削る|けずる|qisqartirmoq, yo'nmoq|сокращать, строгать|したがって生産費を[削る]必要がある。|Shu sababli ishlab chiqarish xarajatini qisqartirish kerak.|Следовательно необходимо сократить себестоимость.|2
有料|ゆうりょう|pullik|платный|配達は[有料]ですか。|Yetkazib berish pullikmi?|У вас доставка платная?|2
売買|ばいばい|oldi-sotdi|купля-продажа|トムは麻薬を[売買して]いる。|Tom giyohvand modda oldi-sotdisi bilan shug'ullanadi.|Том торгует наркотиками.|2
貧乏|びんぼう|kambag'allik|бедность, бедный|彼は確かに[貧乏]だが、幸せだ。|U kambag'al bo'lsa ham baxtli.|Он беден, конечно, но он счастлив.|1
富|とみ|boylik|богатство|わたしは国の[富]が公平に分配される社会を夢見ている。|Mamlakat boyligi teng taqsimlanadigan jamiyatni orzu qilaman.|Я мечтаю об обществе, в котором национальные богатства будут распределяться справедливо.|1
取引|とりひき|bitim, savdo|сделка|私達は彼と[取り引き]することにした。|Biz u bilan savdo qilishga qaror qildik.|Мы решили заключить с ним сделку.|1
提供|ていきょう|taqdim etish|предоставление|この番組はご覧のスポンサーの[提供]でお送りします。|Dasturni ekrandagi homiylar taqdim etadi.|Передача выходит в эфир благодаря помощи этих спонсоров.|1
資金|しきん|mablag'|средства, капитал|私たちは[資金]を使い果たした。|Mablag'imizni sarflab bo'ldik.|Мы исчерпали наши средства.|1
大金|たいきん|katta pul|большие деньги|彼は[大金]を手に入れた。|Uning qo'liga katta pul tushdi.|Он завладел большими деньгами.|1
浪費|ろうひ|isrof|расточительство|つまらないことに時間を[浪費]するな。|Arzimas narsaga vaqtingni isrof qilma.|Не трать время на пустяки.|1
投資|とうし|sarmoya|инвестиции|彼はその新しい会社に[投資]してみた。|U yangi kompaniyaga sarmoya kiritib ko'rdi.|Он попробовал инвестировать в новую компанию.|1
費やす|ついやす|sarflamoq|тратить, расходовать|つまらないことに時間を[費やす]な。|Arzimas narsaga vaqt sarflama.|Не трать время на пустяки.|1
購入|こうにゅう|xarid qilish|приобретение|私は新しいテレビを[購入した]。|Yangi televizor xarid qildim.|Я купил новый телевизор.|1
所有|しょゆう|egalik|владение|この家は山田さんの[所有]である。|Bu uy Yamada-sanga tegishli.|Этот дом принадлежит господину Ямаде.|1
損失|そんしつ|yo'qotish, zarar|потеря, убыток|彼の死は大[損失]だ。|Uning o'limi katta yo'qotish.|Его смерть - большая потеря.|1
小切手|こぎって|chek (bank)|чек (банковский)|この[小切手]を銀行の当座に入れなさい。|Bu chekni bank hisobiga qo'ying.|Положите этот чек на мой банковский счёт.|1
賃金|ちんぎん|ish haqi|заработная плата|彼は私に１週間分の[賃金]を前払いしてくれた。|U menga bir haftalik ish haqini oldindan berdi.|Он выплатил мне недельную зарплату вперед.|1
獲得|かくとく|qo'lga kiritish|приобретение, завоевание|彼の音楽は海外で大変な人気を[獲得]した。|Uning musiqasi chet elda katta shuhrat qozondi.|Его музыка приобрела огромную популярность за рубежом.|1
保険|ほけん|sug'urta|страхование|彼は[保険]会社に就職した。|U sug'urta kompaniyasiga ishga kirdi.|Он получил работу в страховой компании.|1
不況|ふきょう|iqtisodiy tushkunlik|экономический спад|来年は[不況]が避けられませんよ。|Kelasi yil inqirozdan qochib bo'lmaydi.|В следующем году нам не избежать рецессии.|1
無駄遣い|むだづかい|isrofgarchilik|пустая трата|彼女は彼が電気を[無駄遣い]していると考えた。|Ayol uni tokni isrof qilyapti deb o'yladi.|Она думала, что он впустую тратит электричество.|1
関税|かんぜい|bojxona boji|таможенная пошлина|[関税]申告書が必要になります。|Bojxona deklaratsiyasi kerak bo'ladi.|Нужна таможенная декларация.|1
免除|めんじょ|ozod qilish (to'lovdan)|освобождение (от уплаты)|彼は税金を[免除]されている。|U soliqdan ozod qilingan.|Он освобожден от уплаты налогов.|1
独占|どくせん|monopoliya|монополия|同社は国のタバコ業を[独占]している。|O'sha kompaniya tamaki sanoatini yakka egallagan.|Эта компания монополизировала табачную индустрию в стране.|1
値打ち|ねうち|qadr, qiymat|ценность, стоимость|わらの男でも金の女の[値打ち]がある。|Somon erkak ham oltin ayolga arziydi.|Мужчина из соломы стоит золотой женщины.|1
分配|ぶんぱい|taqsimlash|распределение|彼らは利益を公平に[分配]した。|Ular foydani teng taqsimladi.|Они распределили прибыль справедливо.|1
在庫|ざいこ|ombordagi zaxira|товарный запас|店はその雑誌の[在庫]を売り尽くしました。|Do'kon o'sha jurnalning zaxirasini sotib tugatdi.|Магазин распродал все запасы этого журнала.|1
所得|しょとく|daromad|доход|月に５万円の[所得]がある。|Oylik daromadim 50 ming iyen.|Мой доход - 50 тысяч иен в месяц.|1
収益|しゅうえき|daromad, foyda|доход, прибыль|売り上げが増えるにつれて[収益]も上がる。|Savdo oshgani sari daromad ham oshadi.|По мере того как выручка растет, растет и прибыль.|1
不振|ふしん|sustlik, turg'unlik|застой, спад|高い税金と売上[不振]が同社を破産させた。|Yuqori soliq va savdo sustligi kompaniyani sindirdi.|Высокие налоги и плохие продажи привели компанию к банкротству.|1
募金|ぼきん|xayriya yig'ish|сбор пожертвований|[募金する]のですか。|Xayriya qilasizmi?|Вы собираете пожертвования?|1
ゆとり|ゆとり|bemalollik, imkon|запас, непринуждённость|彼には新車を買う[ゆとり]がない。|Uning yangi mashina olishga imkoni yo'q.|Он не может позволить себе новую машину.|1
基金|ききん|jamg'arma|фонд|彼は難民救済[基金]に１万ドルを寄付した。|U qochqinlar jamg'armasiga 10 ming dollar xayriya qildi.|Он пожертвовал десять тысяч долларов в фонд помощи беженцам.|1
財|ざい|boylik|состояние, богатство|トムは石油で[財]を成した。|Tom neftdan boylik orttirdi.|Том сделал состояние на нефти.|1
滞納|たいのう|to'lovni kechiktirish|просрочка платежа|料金[滞納]で電話を止められた。|To'lov qilmaganim uchun telefonimni o'chirishdi.|Мне отключили телефон за неуплату.|1
用品|ようひん|buyumlar, anjomlar|принадлежности|日本ではコンピューター[用品]が非常に高い。|Yaponiyada kompyuter anjomlari juda qimmat.|Компьютерные принадлежности в Японии очень дороги.|1
栄える|さかえる|gullab-yashnamoq|процветать|善人必ずしも[栄える]者でない。|Yaxshi odam har doim ham gullab-yashnayvermaydi.|Не все хорошие люди преуспевают.|1
残高|ざんだか|hisobdagi qoldiq|остаток на счёте|[残高]を知りたいのですが。|Hisobimdagi qoldiqni bilmoqchiman.|Могу я узнать свой баланс?|1
外貨|がいか|chet el valyutasi|иностранная валюта|[外貨]の為替レートは毎日変わる。|Valyuta kursi har kuni o'zgaradi.|Обменный курс иностранной валюты меняется ежедневно.|1
所持|しょじ|yonida bo'lish, egalik|обладание|私は、車を[所持]しています。|Mening mashinam bor.|У меня есть машина.|1
徴収|ちょうしゅう|undirish (soliq)|взимание|国は国民から税を[徴収する]。|Davlat xalqdan soliq undiradi.|Государство собирает налоги с народа.|1
市場|いちば|bozor|рынок|私たちは[市場]で野菜と魚を買った。|Biz bozordan sabzavot va baliq oldik.|Мы купили на рынке овощи и рыбу.|3
料金|りょうきん|haq, to'lov|плата, тариф|[料金]は会計係へ払って下さい。|To'lovni kassirga to'lang.|Оплату внесите кассиру.|3
赤字|あかじ|kamomad, zarar|дефицит, убыток|どのくらい莫大な[赤字]に国家は耐えられるのだろうか。|Davlat qanchalik katta kamomadga chiday olarkin?|Какой огромный дефицит может выдержать государство?|1
貧困|ひんこん|qashshoqlik|нищета|人々は[貧困に]苦しんだ。|Odamlar qashshoqlikdan azob chekdi.|Люди страдали от нищеты.|1
金銭|きんせん|pul|деньги|それは[金銭]では計れない。|Buni pul bilan o'lchab bo'lmaydi.|Это деньгами не измерить.|3
値引き|ねびき|chegirma|скидка|[値引きして]もらえませんか。|Arzonroq qilib bera olasizmi?|Можете сделать скидку?|1
税|ぜい|soliq|налог|タバコにかけられている[税]は高い。|Tamakiga soliq yuqori.|Налог на табак высок.|3
売り上げ|うりあげ|savdo tushumi|выручка, продажи|今年の[売り上げ]は倍増と見込んでいます。|Bu yil tushum ikki barobar oshishi kutilyapti.|Ожидаем, что выручка в этом году удвоится.|2
財政|ざいせい|moliya (davlat)|финансы|ブラウンさんは我々の[財政]上の相談相手です。|Janob Braun — moliya bo'yicha maslahatchimiz.|Мистер Браун — наш финансовый советник.|1
報酬|ほうしゅう|haq (xizmat uchun)|вознаграждение, гонорар|その弁護士への[報酬]はとても高かった。|O'sha advokatning haqi juda baland edi.|Гонорар того адвоката был очень высоким.|1
インフレ|インフレ|inflyatsiya|инфляция|[インフレ]を考慮した数値です。|Bu inflyatsiyani hisobga olgan raqam.|Это цифры с учётом инфляции.|1
金融|きんゆう|moliya, kredit|финансы, кредит|[金融]引き締め政策が実施されている。|Qattiq pul-kredit siyosati olib borilyapti.|Проводится жёсткая кредитно-денежная политика.|3
商人|しょうにん|savdogar|купец|あの[商人]は絹織物を商う。|O'sha savdogar ipak gazlama sotadi.|Тот купец торгует шёлком.|3
贅沢|ぜいたく|dabdaba, isrofgarchilik|роскошь|彼は[贅沢]をし好き勝手なことをして暮らした。|U dabdabada, xohlaganini qilib yashadi.|Он жил в роскоши и делал что хотел.|3
消費|しょうひ|iste'mol, sarf|потребление|その車は多量の燃料を[消費]する。|O'sha mashina ko'p yoqilg'i sarflaydi.|Та машина потребляет много топлива.|3
値|ね|narx|цена|彼はその絵にたいへん高い[値]をつけた。|U o'sha suratga juda baland narx qo'ydi.|Он назначил за картину очень высокую цену.|3
金額|きんがく|pul miqdori|сумма денег|飲み代として使った[金額]は総計７千ドルだった。|Ichkilikka ketgan pul jami 7 ming dollar bo'ldi.|Сумма, потраченная на выпивку, составила 7 тысяч долларов.|3
支出|ししゅつ|xarajat|расходы|彼の[支出]は収入をはるかに上回っている。|Uning xarajati daromadidan ancha oshiq.|Его расходы намного превышают доходы.|3
営業|えいぎょう|savdo ishi, faoliyat|торговля, коммерческая деятельность|[営業]の者と話をしてみました。|Savdo bo'limidagi odam bilan gaplashib ko'rdim.|Я поговорил с сотрудником отдела продаж.|3
宝|たから|xazina|сокровище|私は大英博物館の[宝]を見た。|Britaniya muzeyi xazinalarini ko'rdim.|Я видел сокровища Британского музея.|3
金庫|きんこ|seyf|сейф|貴重品は[金庫]にしまっておきなさい。|Qimmatbaho narsani seyfga qo'ying.|Храните ценные вещи в сейфе.|3
エネルギー資源|エネルギーしげん|energiya manbalari (〜資源: resurs)|энергетические ресурсы|日本は[エネルギー資源]が少ない。|Yaponiyada energiya manbalari kam.|В Японии мало энергетических ресурсов.|2
納める|おさめる|to'lamoq, topshirmoq|уплатить, сдать|税金を[納める]。|Soliq to'layman.|Плачу налоги.|2
株式|かぶしき|aksiya|акции|[株式]に投資する。|Aksiyaga sarmoya kiritaman.|Инвестирую в акции.|2
黒字|くろじ|foyda (daromad ortiqligi)|прибыль, профицит|今年は[黒字]になった。|Bu yil foyda bilan chiqdik.|В этом году мы вышли в плюс.|2
経済危機|けいざいきき|iqtisodiy inqiroz (〜危機: inqiroz)|экономический кризис|[経済危機]で失業者が増えた。|Iqtisodiy inqirozdan ishsizlar ko'paydi.|Из-за кризиса выросло число безработных.|2
決して|けっして|hech qachon, aslo|никогда, ни за что|約束は[決して]忘れない。|Va'dani aslo unutmayman.|Я ни за что не забуду обещание.|4
削減|さくげん|qisqartirish|сокращение|経費を[削減]する。|Xarajatni qisqartiramiz.|Сокращаем расходы.|2
仕事ぶり|しごとぶり|ishlash tarzi|манера работать|彼の[仕事ぶり]は立派だ。|Uning ishlashi tahsinga loyiq.|Он отлично работает.|2
支払い|しはらい|to'lov|оплата|[支払い]はカードでお願いします。|To'lovni karta orqali qilaman.|Оплачу картой.|2
出荷|しゅっか|jo'natish (mahsulot)|отгрузка|商品を工場から[出荷]する。|Mahsulot zavoddan jo'natiladi.|Товар отгружают с завода.|2
製作|せいさく|yasash, ishlab chiqarish|изготовление|機械の部品を[製作]する。|Mashina qismini yasaymiz.|Изготавливаем детали машин.|2
田|た|sholipoya|рисовое поле|[田]に水を入れる。|Sholipoyaga suv qo'yaman.|Пускаю воду на рисовое поле.|2
耕す|たがやす|yer haydamoq|пахать|畑を[耕して]種をまく。|Yer haydab, urug' sepaman.|Вспахиваю поле и сею семена.|2
貯蓄|ちょちく|jamg'arma|сбережения|将来のために[貯蓄]する。|Kelajak uchun jamg'araman.|Делаю сбережения на будущее.|2
定期預金|ていきよきん|muddatli omonat (〜預金: omonat)|срочный вклад|[定期預金]は利息が高い。|Muddatli omonatning foizi yuqori.|По срочному вкладу выше проценты.|2
転じる|てんじる|aylanmoq, o'tmoq|перейти, превратиться|景気が上向きに[転じた]。|Iqtisod yuksalishga o'tdi.|Экономика перешла к росту.|2
天然資源|てんねんしげん|tabiiy boyliklar|природные ресурсы|その国は[天然資源]が豊かだ。|U mamlakat tabiiy boyliklarga boy.|Та страна богата природными ресурсами.|2
電力|でんりょく|elektr quvvati|электроэнергия|夏は[電力]が不足する。|Yozda elektr yetishmaydi.|Летом не хватает электроэнергии.|2
得意先|とくいさき|doimiy mijoz (〜先: tomon)|постоянный клиент|[得意先]を回る。|Doimiy mijozlarni aylanib chiqaman.|Объезжаю постоянных клиентов.|2
取引先|とりひきさき|savdo hamkori|деловой партнёр|[取引先]と会食をした。|Hamkor kompaniya bilan ovqatlandik.|Мы обедали с деловыми партнёрами.|2
なんと|なんと|buni qarang-ki, naqadar|как же! представьте|優勝したのは[なんと]十歳の子だ。|G'olib kim deng, o'n yoshli bola!|Победил, представьте, десятилетний ребёнок!|2
値上がり|ねあがり|narx oshishi|подорожание|野菜が[値上がり]した。|Sabzavot qimmatladi.|Овощи подорожали.|2
値上げ|ねあげ|narxni oshirish|повышение цены|来月、電車賃を[値上げ]する。|Kelasi oy yo'l haqi oshiriladi.|В следующем месяце повысят плату за проезд.|2
値下がり|ねさがり|narx tushishi|удешевление|パソコンが[値下がり]した。|Kompyuterlar arzonladi.|Компьютеры подешевели.|2
農作業|のうさぎょう|dala ishi|полевые работы|家族で[農作業]をする。|Oilaviy dala ishini qilamiz.|Всей семьёй работаем в поле.|2
不景気|ふけいき|iqtisodiy turg'unlik|спад, застой|[不景気]で仕事が減った。|Turg'unlikdan ish kamaydi.|Из-за спада стало меньше работы.|2
負担|ふたん|yuk, zimma|нагрузка, бремя|家族に[負担]をかけたくない。|Oilamga yuk bo'lgim kelmaydi.|Не хочу быть обузой семье.|2
返済|へんさい|qarzni qaytarish|возврат долга|ローンの[返済]が終わった。|Qarzni to'lab bo'ldim.|Я выплатил кредит.|2
預金|よきん|bankdagi pul, omonat|банковский вклад|銀行に[預金]する。|Bankka pul qo'yaman.|Кладу деньги в банк.|2
利子|りし|foiz (qarz uchun)|процент (по кредиту)|[利子]をつけて返す。|Foizi bilan qaytaraman.|Возвращаю с процентами.|2
利息|りそく|foiz (omonat uchun)|процент (по вкладу)|預金に[利息]がつく。|Omonatga foiz qo'shiladi.|На вклад начисляют проценты.|2
ローン|ローン|kredit, bo'lib to'lash|кредит|[ローン]で家を買った。|Kreditga uy oldim.|Я купил дом в кредит.|2
コスト|コスト|xarajat, tannarx|затраты, себестоимость|[コスト]を下げる方法を考える。|Xarajatni kamaytirish yo'lini o'ylaymiz.|Думаем, как снизить затраты.|2
強いる|しいる|majburlamoq|принуждать|部下に残業を[強いる]な。|Xodimni ortiqcha ishlashga majburlama.|Не принуждай подчинённых к сверхурочной работе.|2
資産|しさん|mol-mulk, aktiv|имущество, активы|彼は多くの[資産]を持っている。|Uning mol-mulki ko'p.|У него большое состояние.|2
納税|のうぜい|soliq to'lash|уплата налогов|[納税]は国民の義務だ。|Soliq to'lash fuqaro burchi.|Уплата налогов — долг гражданина.|2
お金|おかね|pul|деньги|[お金]が足りない。|Pul yetmayapti.|Не хватает денег.|5
買う|かう|sotib olmoq, olmoq|покупать|パンを[買いました]。|Non sotib oldim.|Я купил хлеб.|5
売る|うる|sotmoq|продавать|車を[売りました]。|Mashinani sotdim.|Я продал машину.|5
貸す|かす|qarzga bermoq, berib turmoq|давать взаймы|本を[貸して]ください。|Kitobingizni berib turing.|Одолжите книгу.|5
借りる|かりる|qarzga olmoq, ijaraga olmoq|брать взаймы|友達にお金を[借りた]。|Do'stimdan qarz oldim.|Я занял денег у друга.|5
返す|かえす|qaytarmoq|возвращать|本を図書館に[返す]。|Kitobni kutubxonaga qaytaraman.|Возвращаю книгу в библиотеку.|5
高い|たかい|baland; qimmat|дорогой; высокий|この店は[高い]です。|Bu do'kon qimmat.|В этом магазине дорого.|5
安い|やすい|arzon|дешёвый|もっと[安い]のはありますか。|Arzonrog'i bormi?|Есть подешевле?|5
お釣り|おつり|qaytim|сдача|[お釣り]は三百円です。|Qaytimi uch yuz iyena.|Сдача — триста иен.|4
払う|はらう|to'lamoq|платить|お金を[払う]。|Pul to'layman.|Плачу деньги.|4
レジ|レジ|kassa|касса|[レジ]でお金を払う。|Kassada pul to'layman.|Плачу на кассе.|4
経済|けいざい|iqtisod, iqtisodiyot|экономика|[経済]の本を読む。|Iqtisodga oid kitob o'qiyman.|Читаю книгу по экономике.|4
工業|こうぎょう|sanoat|промышленность|この町は[工業]が盛んだ。|Bu shaharda sanoat rivojlangan.|В этом городе развита промышленность.|4
産業|さんぎょう|sanoat|отрасль, индустрия|国の[産業]が発展した。|Mamlakat sanoati rivojlandi.|Промышленность страны развилась.|4
貿易|ぼうえき|tashqi savdo|внешняя торговля|父は[貿易]の会社で働く。|Otam savdo kompaniyasida ishlaydi.|Отец работает в торговой фирме.|4
輸入|ゆにゅう|import, chetdan keltirish|импорт|果物を[輸入]する。|Chetdan meva olib kelinadi.|Импортируют фрукты.|4
競争|きょうそう|raqobat, musobaqa|соревнование, конкуренция|兄と[競争]した。|Akam bilan musobaqalashdim.|Я соревновался с братом.|4
# Qurilish va chizma
図面|ずめん|chizma|чертёж|[図面]の通りに壁を作ってください。|Devorni chizmaga muvofiq quring.|Возведите стену по чертежу.|0
設計|せっけい|loyihalash|проектирование|この家は有名な建築家が[設計]した。|Bu uyni mashhur me'mor loyihalagan.|Этот дом спроектировал известный архитектор.|3
建築|けんちく|me'morchilik, qurilish|архитектура, строительство|大学で[建築]を勉強しました。|Universitetda me'morchilikni o'qidim.|В университете я изучал архитектуру.|3
寸法|すんぽう|o'lcham|размер|部品の[寸法]をもう一度確認する。|Detal o'lchamini yana bir bor tekshiraman.|Я ещё раз проверю размеры детали.|2
現場|げんば|ish maydoni, obyekt|объект, стройплощадка|[現場]ではヘルメットをかぶらなければならない。|Obyektda kaska kiyish shart.|На стройплощадке обязательно носить каску.|3
柱|はしら|ustun|колонна, столб|この[柱]が屋根を支えている。|Tomni shu ustun ko'tarib turadi.|Эта колонна держит крышу.|0
床|ゆか|pol|пол|[床]にタイルを張る。|Polga plitka yotqizaman.|Я кладу плитку на пол.|3
天井|てんじょう|shift|потолок|この部屋は[天井]が高い。|Bu xonaning shifti baland.|В этой комнате высокий потолок.|0
屋根|やね|tom|крыша|台風で[屋根]が壊れた。|Tayfundan tom buzildi.|Тайфун повредил крышу.|3
基礎|きそ|poydevor, asos|фундамент, основа|建物の[基礎]工事が終わった。|Binoning poydevor ishlari tugadi.|Работы по фундаменту здания завершены.|2
工事|こうじ|qurilish/ta'mirlash ishlari|строительные работы|道路[工事]のため、バスが遅れている。|Yo'l ta'miri sababli avtobus kechikyapti.|Из-за дорожных работ автобус опаздывает.|2
材料|ざいりょう|material, xomashyo|материал|[材料]の値段が上がって困っている。|Material narxi oshib, qiynalyapmiz.|Материалы подорожали, и это для нас проблема.|3
測る|はかる|o'lchamoq|измерять|部屋の長さを[測って]ください。|Xonaning uzunligini o'lchang.|Измерьте длину комнаты.|3
面積|めんせき|maydon (yuza)|площадь|この部屋の[面積]は二十平方メートルだ。|Bu xonaning maydoni yigirma kvadrat metr.|Площадь этой комнаты — двадцать квадратных метров.|2
建てる|たてる|qurmoq (bino)|строить (здание)|駅の前に高いビルを[建てて]いる。|Bekat oldida baland bino qurishyapti.|Перед станцией строят высокое здание.|4
土地|とち|yer, yer maydoni|земля, участок|彼は家を建てるつもりでその[土地]を買った。|U uy qurish niyatida o'sha yerni sotib oldi.|Он купил земельный участок под строительство дома.|3
城|しろ|qal'a|замок|名古屋は[城]で有名な都市だ。|Nagoya qal'asi bilan mashhur shahar.|Нагоя — это город, известный своим замком.|3
塀|へい|devor (hovli), panjara|забор, ограда|[塀]は緑色に塗られている。|Devor yashil rangga bo'yalgan.|Ограда выкрашена в зелёный цвет.|3
塔|とう|minora|башня|その[塔]は高さが２２０メートルもある。|O'sha minoraning balandligi 220 metr.|Высота этой башни — двести двадцать метров.|3
小屋|こや|kulba|хижина|その[小屋]には誰も住んでないように見えた。|O'sha kulbada hech kim yashamaydigandek edi.|Эта хижина выглядела так, как будто в ней никто не жил.|3
居間|いま|mehmonxona (uyda)|гостиная|彼らは私たちの[居間]のソファーに座っていた。|Ular mehmonxonamizdagi divanda o'tirardi.|Они сидели на диване в нашей гостиной.|3
住宅|じゅうたく|turar joy|жильё|工場は[住宅]地域にはふさわしくない。|Zavod turar joy hududiga mos emas.|Фабрикам не место в жилых районах.|3
建つ|たつ|qurilmoq (bino)|быть построенным|この教会はいつ[建った]の？|Bu cherkov qachon qurilgan?|Когда была построена эта церковь?|3
柵|さく|panjara, to'siq|ограда, забор|私は[柵]を緑に塗った。|Panjarani yashilga bo'yadim.|Я выкрасил забор в зелёный цвет.|3
枠|わく|rom, kesaki|рама, рамка|彼はドア[枠]の下に立った。|U eshik kesakisi tagida turdi.|Он стоял в дверном проёме.|3
梯子|はしご|narvon|лестница (приставная)|彼は塀に[梯子]を掛けた。|U devorga narvon qo'ydi.|Он приставил к стене лестницу.|2
煙突|えんとつ|mo'ri|дымовая труба|[煙突]から黒い煙が出てきた。|Mo'ridan qora tutun chiqdi.|Из трубы выходил чёрный дым.|2
垣根|かきね|jonli devor, panjara|изгородь|彼は[垣根]を飛び越えた。|U panjaradan sakrab o'tdi.|Он перепрыгнул через забор.|2
井戸|いど|quduq|колодец|[井戸]には少しの水も無かった。|Quduqda ozgina ham suv yo'q edi.|В колодце не было ни капли воды.|2
構造|こうぞう|tuzilish, konstruksiya|структура, конструкция|その絵は[構造]がまずい。|O'sha suratning tuzilishi yomon.|Композиция этой картины отвратительная.|2
マンション|マンション|(betonli) ko'p qavatli uydagi kvartira|квартира (в многоэтажке)|彼女はもっと広い[マンション]を探している。|U kengroq kvartira qidiryapti.|Она ищет квартиру попросторнее.|2
煉瓦|れんが|g'isht|кирпич|藁なしで[煉瓦]はできない。|Somonsiz g'isht bo'lmaydi.|Нельзя сделать кирпичи без соломы.|2
大工|だいく|duradgor|плотник|彼は腕の良い[大工]だ。|U mohir duradgor.|Он умелый плотник.|2
裏口|うらぐち|orqa eshik|чёрный ход|彼は[裏口]入学した。|U o'qishga "orqa eshikdan" kirgan.|Он купил своё поступление в университет.|2
貸家|かしや|ijaraga beriladigan uy|дом в аренду|これは[貸家]だ、売家ではない。|Bu ijaraga beriladigan uy, sotiladigan emas.|Это дом для сдачи в аренду, а не на продажу.|2
日当たり|ひあたり|quyosh tushishi (xonaga)|освещённость солнцем|この部屋は[日当たり]が良くない。|Bu xonaga quyosh yaxshi tushmaydi.|Эта комната не имеет достаточно солнечного света.|2
改造|かいぞう|qayta qurish, o'zgartirish|переделка|父は車庫を書斎に[改造した]。|Otam garajni kabinetga aylantirdi.|Мой отец перестроил гараж в кабинет.|2
宮殿|きゅうでん|saroy|дворец|この廃虚はかつて立派な[宮殿]であった。|Bu xaroba bir vaqtlar muhtasham saroy edi.|Эти руины когда-то были роскошным дворцом.|1
浴室|よくしつ|vannaxona|ванная комната|この家には[浴室]が二つ付いている。|Bu uyda ikkita vannaxona bor.|В этом доме две ванные.|1
新築|しんちく|yangi qurilgan|новостройка|トムの家は[新築]なの？|Tomning uyi yangi qurilganmi?|Дом Тома новый?|1
邸宅|ていたく|qasr, hashamatli uy|особняк|彼女はちょっとした[邸宅]に住んでいる。|U kattagina qasrda yashaydi.|Она живёт в довольно большом особняке.|1
舗装|ほそう|yo'lga qoplama yotqizish|мощение, асфальтирование|この砂利道は来年[舗装される]だろう。|Bu shag'al yo'l kelasi yil asfaltlansa kerak.|В следующем году эту гравийную дорогу заасфальтируют.|1
排水|はいすい|suv chiqarish, drenaj|дренаж, водоотвод|学校はプールの水を月一回[排水する]。|Maktab hovuz suvini oyda bir marta chiqaradi.|Воду в школьном бассейне откачивают раз в месяц.|1
建設|けんせつ|qurilish|строительство|この労働者達は道路を[建設している]。|Bu ishchilar yo'l quryapti.|Эти рабочие строят дорогу.|3
施設|しせつ|muassasa, inshoot|учреждение, сооружение|私たちの市は老人のための[施設]が十分ではない。|Shahrimizda keksalar uchun muassasalar yetarli emas.|В нашем городе не хватает учреждений для пожилых.|1
板|いた|taxta|доска|矢が厚い[板]を貫通した。|O'q qalin taxtani teshib o'tdi.|Стрела пробила толстую доску.|3
崩壊|ほうかい|qulash, yemirilish|обрушение, крах|その建物は三年前に[崩壊した]。|O'sha bino uch yil oldin qulagan.|То здание обрушилось три года назад.|1
設備|せつび|jihoz, uskuna|оборудование|その実験室には最新式の[設備]がある。|O'sha laboratoriyada eng zamonaviy uskunalar bor.|В той лаборатории новейшее оборудование.|3
# Texnika va ishlab chiqarish
部品|ぶひん|detal, ehtiyot qism|деталь, запчасть|古い機械なので、[部品]が見つからない。|Mashina eski bo'lgani uchun detali topilmayapti.|Машина старая, поэтому запчасти не найти.|2
故障|こしょう|buzilish, nosozlik|поломка|エレベーターが[故障]して動かない。|Lift buzilib, ishlamayapti.|Лифт сломался и не работает.|4
修理|しゅうり|tuzatish, ta'mirlash|ремонт|車を[修理]に出しました。|Mashinani ta'mirga berdim.|Я сдал машину в ремонт.|3
製品|せいひん|tayyor mahsulot|изделие, продукция|この工場の[製品]は質が高い。|Bu zavod mahsulotining sifati yuqori.|Продукция этого завода высокого качества.|3
組み立てる|くみたてる|yig'moq (qismlardan)|собирать (из частей)|説明書を見ながら棚を[組み立てた]。|Yo'riqnomaga qarab tokchani yig'dim.|Я собрал полку по инструкции.|2
点検|てんけん|texnik ko'rik|техосмотр, проверка|エンジンは一年に一回[点検]します。|Dvigatel yiliga bir marta ko'rikdan o'tkaziladi.|Двигатель проверяют раз в год.|1
操作|そうさ|boshqarish (qurilmani)|управление (устройством)|この機械の[操作]は簡単です。|Bu mashinani boshqarish oson.|Управлять этой машиной просто.|3
燃料|ねんりょう|yoqilg'i|топливо|[燃料]がなくなる前に入れておこう。|Yoqilg'i tugamasidan quyib olaylik.|Давай заправимся, пока топливо не кончилось.|1
温度|おんど|harorat|температура|水の[温度]を六十度に上げる。|Suv haroratini oltmish darajaga ko'taraman.|Я повышу температуру воды до шестидесяти градусов.|3
圧力|あつりょく|bosim|давление|タイヤに強い[圧力]がかかっている。|Shinaga kuchli bosim tushyapti.|На шину действует сильное давление.|1
金属|きんぞく|metall|металл|鉄は最もよく使われる[金属]だ。|Temir eng ko'p ishlatiladigan metalldir.|Железо — самый используемый металл.|3
性能|せいのう|ishlash ko'rsatkichi|производительность, характеристики|新しいエンジンは[性能]がいい。|Yangi dvigatelning ish ko'rsatkichlari yaxshi.|У нового двигателя хорошие характеристики.|2
工場|こうじょう|zavod, fabrika|завод, фабрика|父は自動車の[工場]で働いている。|Otam avtomobil zavodida ishlaydi.|Мой отец работает на автомобильном заводе.|4
生産|せいさん|ishlab chiqarish|производство|この会社は一日に千台を[生産]する。|Bu kompaniya kuniga ming dona ishlab chiqaradi.|Эта компания производит тысячу машин в день.|4
品質|ひんしつ|sifat|качество|値段より[品質]を大切にしている。|Biz narxdan ko'ra sifatni muhim deb bilamiz.|Для нас качество важнее цены.|1
機械|きかい|mashina, mexanizm|машина, механизм|この[機械]が使えないのです。|Bu mashinani ishlata olmayapman.|Я не могу использовать эту машину.|3
石油|せきゆ|neft|нефть|タンカーは[石油]を運ぶ船である。|Tanker neft tashiydigan kema.|Танкер - это судно, которое перевозит нефть.|3
爆発|ばくはつ|portlash|взрыв|ガスタンクが突然[爆発した]。|Gaz baki to'satdan portladi.|Внезапно бензобак взорвался.|3
型|かた|model, tur, qolip|модель, тип, форма|この[型]の携帯電話はよく売れています。|Bu turdagi telefon yaxshi sotilyapti.|Эта модель мобильного телефона хорошо продается.|3
鉄|てつ|temir|железо|[鉄]は熱いうちに打て。|Temirni qizig'ida bos.|Куй железо, пока горячо.|3|Temirni issiqligida ur
技師|ぎし|muhandis, texnik|инженер, техник|トムは電気[技師]です。|Tom elektr muhandisi.|Том - электроинженер.|3
石炭|せきたん|ko'mir|каменный уголь|[石炭]は必ずしも黒くない。|Ko'mir har doim ham qora bo'lmaydi.|Уголь не всегда чёрен.|3
銀|ぎん|kumush|серебро|雄弁は[銀]、沈黙は金。|So'z — kumush, sukut — oltin.|Слово — серебро, молчание — золото.|3|Notiqlik — kumush, sukut — oltin
電池|でんち|batareya|батарейка, аккумулятор|この[電池]は充電されている。|Bu batareya quvvatlangan.|Этот аккумулятор заряжен.|2
調整|ちょうせい|sozlash, muvofiqlashtirish|регулировка, согласование|彼は望遠鏡を自分に合うように[調整]した。|U teleskopni o'ziga moslab sozladi.|Он настроил телескоп под себя.|2
停止|ていし|to'xtash, to'xtatish|остановка, приостановка|大統領は憲法を[停止]し、戒厳令をしきました。|Prezident konstitutsiyani to'xtatib, harbiy holat e'lon qildi.|Президент приостановил действие конституции и ввёл военное положение.|2
分解|ぶんかい|qismlarga ajratish; parchalanish|разборка; разложение|彼は時計を[分解]した。|U soatni qismlarga ajratdi.|Он разобрал часы.|2
車輪|しゃりん|g'ildirak|колесо|自動車には[車輪]が４個ある。|Avtomobilning to'rtta g'ildiragi bor.|У автомобиля четыре колеса.|2
扇風機|せんぷうき|ventilyator|вентилятор|暑かったので[扇風機]をつけた。|Issiq bo'lgani uchun ventilyatorni yoqdim.|Было жарко, и я включил вентилятор.|2
測定|そくてい|o'lchash|измерение|速度を[測定する]方法はいくつかある。|Tezlikni o'lchashning bir necha usuli bor.|Существует несколько способов измерения скорости.|2
ミシン|ミシン|tikuv mashinasi|швейная машина|私は新しい[ミシン]を買った。|Yangi tikuv mashinasi oldim.|Я купил новую швейную машинку.|2
工員|こういん|zavod ishchisi|рабочий завода|彼は新しい[工員]を採用した。|U yangi ishchi oldi.|Он нанял новых рабочих.|2
軌道|きどう|orbita, iz|орбита, колея|彼らは人工衛星を[軌道]に乗せることに成功した。|Ular sun'iy yo'ldoshni orbitaga chiqarishga muvaffaq bo'ldi.|Они успешно запустили искусственный спутник на орбиту.|1
ドライバー|ドライバー|haydovchi; otvyortka|водитель; отвёртка|運転中に[ドライバー]に話し掛けてはいけません。|Harakat paytida haydovchi bilan gaplashmang.|Не заговаривайте с водителем во время движения.|1
模型|もけい|maket, model|макет, модель|父は私に船の[模型]を作ってくれた。|Otam menga kema maketini yasab berdi.|Отец сделал для меня модель корабля.|1
鉛|なまり|qo'rg'oshin|свинец|これは[鉛]のように重い。|Bu qo'rg'oshindek og'ir.|Оно тяжёлое, как свинец.|1
鉱業|こうぎょう|konchilik|горная промышленность|[鉱業]はチリの主要な収入源の一つである。|Konchilik — Chilining asosiy daromad manbalaridan biri.|Горнодобывающая промышленность - один из важнейших источников дохода Чили.|1
製造|せいぞう|ishlab chiqarish|производство|その工場は玩具を[製造している]。|O'sha zavod o'yinchoq ishlab chiqaradi.|Тот завод производит игрушки.|3
開発|かいはつ|ishlab chiqish, o'zlashtirish|разработка, освоение|その会社は１か月おきに新製品を[開発している]。|Kompaniya har ikki oyda yangi mahsulot chiqaradi.|Компания раз в два месяца разрабатывает новый продукт.|1
機能|きのう|funksiya|функция|ブレーキの[機能]は車を止めることだ。|Tormozning vazifasi mashinani to'xtatish.|Функция тормозов — останавливать машину.|3
欠陥|けっかん|nuqson|дефект|この制度は[欠陥]だらけだ。|Bu tizim nuqsonga to'la.|Эта система полна изъянов.|3
装置|そうち|qurilma|устройство|これは電気を作る[装置]だ。|Bu elektr ishlab chiqaradigan qurilma.|Это устройство для выработки электричества.|3
遺伝|いでん|irsiyat|наследственность|目の色は[遺伝]で決まる。|Ko'z rangi irsiyatga bog'liq.|Цвет глаз определяется наследственностью.|2
遺伝子|いでんし|gen|ген|[遺伝子]の研究が進んでいる。|Genlar tadqiqoti rivojlanyapti.|Исследования генов продвигаются.|2
遺伝子組み換え|いでんしくみかえ|gen o'zgartirish (GMO)|генная модификация|[遺伝子組み換え]の大豆は使っていません。|Geni o'zgartirilgan soya ishlatilmagan.|Генно-модифицированная соя не используется.|2
受け継ぐ|うけつぐ|meros qilib olmoq, davom ettirmoq|унаследовать, перенять|父の店を[受け継いだ]。|Otamning do'konini davom ettirdim.|Я унаследовал магазин отца.|2
科学|かがく|fan, ilm|наука|[科学]の力で問題を解決する。|Muammoni fan kuchi bilan hal qilamiz.|Решаем проблемы силой науки.|4
感染|かんせん|yuqish (kasallik)|заражение|ウイルスに[感染]した。|Virus yuqtirdim.|Я заразился вирусом.|2
技術的|ぎじゅつてき|texnik (〜的: ...ga oid)|технический|[技術的]な問題で止まった。|Texnik muammo sababli to'xtadi.|Остановилось из-за технической проблемы.|2
業績|ぎょうせき|erishilgan natija, yutuq|достижения, результаты|会社の[業績]が伸びた。|Kompaniya natijalari yaxshilandi.|Показатели компании выросли.|2
菌|きん|bakteriya, mikrob|бактерия|手には多くの[菌]がついている。|Qo'lda ko'p mikrob bo'ladi.|На руках много бактерий.|2
組み込む|くみこむ|tarkibiga kiritmoq|включить в состав, встроить|予定に観光を[組み込んだ]。|Rejaga sayohatni kiritdim.|Я включил в план экскурсию.|2
携帯電話|けいたいでんわ|mobil telefon|мобильный телефон|電車で[携帯電話]を忘れた。|Poyezdda telefonimni unutdim.|Я забыл мобильный телефон в поезде.|3
効率|こうりつ|samaradorlik|эффективность|[効率]よく働きたい。|Samarali ishlashni xohlayman.|Хочу работать эффективно.|2
受賞|じゅしょう|mukofot olish|получение премии|彼女は文学賞を[受賞]した。|U adabiyot mukofotini oldi.|Она получила литературную премию.|2
消費者|しょうひしゃ|iste'molchi|потребитель|[消費者]の声を聞く。|Iste'molchi fikrini tinglaymiz.|Прислушиваемся к мнению потребителей.|2
丈夫|じょうぶ|mustahkam; sog'lom|крепкий|この靴は[丈夫]だ。|Bu poyabzal mustahkam.|Эта обувь крепкая.|5
進化|しんか|evolyutsiya, rivojlanish|эволюция, развитие|技術は日々[進化]している。|Texnologiya kundan-kunga rivojlanyapti.|Технологии развиваются с каждым днём.|2
人工的|じんこうてき|sun'iy|искусственный|[人工的]に雨を降らせる。|Sun'iy yomg'ir yog'diriladi.|Дождь вызывают искусственно.|2
退化|たいか|qobiliyat yo'qolishi, tanazzul|регресс, атрофия|使わない機能は[退化]する。|Ishlatilmagan a'zo zaiflashadi.|Неиспользуемая функция атрофируется.|2
チェック|チェック|tekshirish|проверка|出す前に[チェック]してください。|Topshirishdan oldin tekshiring.|Проверьте перед сдачей.|3
通信網|つうしんもう|aloqa tarmog'i|сеть связи|全国に[通信網]を広げる。|Butun mamlakatga aloqa tarmog'ini yoyamiz.|Расширяем сеть связи по стране.|2
テクノロジー|テクノロジー|texnologiya|технология|新しい[テクノロジー]が生活を変えた。|Yangi texnologiya hayotni o'zgartirdi.|Новые технологии изменили жизнь.|2
手間|てま|mehnat va vaqt, ovoragarchilik|хлопоты, труд|この料理は[手間]がかかる。|Bu ovqat ko'p mehnat talab qiladi.|Это блюдо требует хлопот.|2
長持ち|ながもち|uzoq chidash|долговечность|この電池は[長持ち]する。|Bu batareya uzoqqa yetadi.|Эта батарейка долго служит.|2
ニーズ|ニーズ|ehtiyoj, talab|потребности|客の[ニーズ]に応える。|Mijoz ehtiyojini qondiramiz.|Отвечаем потребностям клиентов.|2
発想|はっそう|fikrlash, g'oya|ход мысли, идея|子供の[発想]はおもしろい。|Bolalarning fikrlashi qiziq.|У детей интересный ход мысли.|2
標本|ひょうほん|namuna, kolleksiya nusxasi|образец (коллекционный)|昆虫の[標本]を作る。|Hasharotlar kolleksiyasini tayyorlayman.|Делаю коллекцию насекомых.|2
品種改良|ひんしゅかいりょう|navni yaxshilash, seleksiya|селекция|[品種改良]で甘いいちごができた。|Seleksiya bilan shirin qulupnay yaratildi.|Благодаря селекции вывели сладкую клубнику.|2
不良品|ふりょうひん|yaroqsiz mahsulot|бракованный товар|[不良品]を取り替えてもらった。|Yaroqsiz mahsulotni almashtirib berishdi.|Мне заменили бракованный товар.|2
返品|へんぴん|tovarni qaytarish|возврат товара|服を店に[返品]した。|Kiyimni do'konga qaytardim.|Я вернул одежду в магазин.|2
ますます|ますます|tobora|всё больше|日本語が[ますます]好きになった。|Yapon tilini tobora yaxshi ko'rib qoldim.|Японский нравится мне всё больше.|2
めざましい|めざましい|ko'zga tashlanadigan, zo'r|поразительный, выдающийся|科学は[めざましい]進歩をとげた。|Fan ulkan yutuqqa erishdi.|Наука добилась поразительного прогресса.|2
生み出す|うみだす|yaratmoq, kashf qilmoq|создавать, порождать|新しい技術を[生み出した]。|Yangi texnologiya yaratdi.|Он создал новую технологию.|2
システム|システム|tizim|система|新しい[システム]に慣れない。|Yangi tizimga ko'nikolmayapman.|Не могу привыкнуть к новой системе.|2
ノーベル賞|ノーベルしょう|Nobel mukofoti|Нобелевская премия|日本の学者が[ノーベル賞]を受けた。|Yapon olimi Nobel mukofotini oldi.|Японский учёный получил Нобелевскую премию.|2
# His-tuyg'ular
感動|かんどう|hayajonlanish, ta'sirlanish|быть тронутым, волнение|その映画に[感動]して泣いた。|O'sha filmdan ta'sirlanib yig'ladim.|Фильм так тронул меня, что я заплакал.|3
緊張|きんちょう|hayajon, asabiy taranglik|напряжение, волнение|面接の前はいつも[緊張]する。|Suhbatdan oldin doim hayajonlanaman.|Перед собеседованием я всегда волнуюсь.|3
不安|ふあん|xavotir|тревога, беспокойство|将来のことを考えると[不安]になる。|Kelajakni o'ylasam, xavotirga tushaman.|Когда думаю о будущем, мне становится тревожно.|3
満足|まんぞく|mamnunlik, qoniqish|удовлетворение|今の生活に[満足]しています。|Hozirgi hayotimdan mamnunman.|Я доволен своей нынешней жизнью.|3
後悔|こうかい|pushaymonlik|сожаление, раскаяние|もっと勉強すればよかったと[後悔]している。|Ko'proq o'qisam bo'lar ekan, deb pushaymonman.|Я сожалею, что не учился усерднее.|3
悔しい|くやしい|alam qiladigan|досадный, обидно|試合に一点差で負けて[悔しい]。|O'yinda bir ochko bilan yutqazib, alam qilyapti.|Обидно проиграть матч с разницей в одно очко.|3
懐かしい|なつかしい|sog'inch uyg'otadigan, qadrdon|вызывающий ностальгию|この歌を聞くと、学生時代が[懐かしい]。|Bu qo'shiqni eshitsam, talabalik davrimni sog'inaman.|Когда слышу эту песню, с ностальгией вспоминаю студенчество.|2
驚く|おどろく|hayratlanmoq, cho'chimoq|удивляться|ニュースを聞いて[驚いた]。|Yangilikni eshitib hayron qoldim.|Я удивился, услышав новость.|4
怒り|いかり|g'azab|гнев|彼は[怒り]で声が震えていた。|G'azabdan uning ovozi titrardi.|Его голос дрожал от гнева.|3
恥ずかしい|はずかしい|uyatli, uyaladigan|стыдный, неловко|人の前で転んで[恥ずかしかった]。|Odamlar oldida yiqilib, uyalib ketdim.|Мне было стыдно, что я упал на людях.|4
寂しい|さびしい|yolg'iz, zerikarli|одинокий, тоскливо|家族と離れて暮らすのは[寂しい]。|Oiladan uzoqda yashash odamni yolg'izlatadi.|Жить вдали от семьи тоскливо.|4
期待|きたい|umid, kutish|ожидание, надежда|君の活躍に[期待]しているよ。|Sendan katta natija kutyapman.|Я многого от тебя жду.|3
我慢|がまん|sabr, chidash|терпение|痛みを[我慢]しないで、薬を飲んで。|Og'riqqa chidab o'tirma, dori ich.|Не терпи боль, выпей лекарство.|3
興味|きょうみ|qiziqish|интерес|私は日本の歴史に[興味]がある。|Men Yaponiya tarixiga qiziqaman.|Меня интересует история Японии.|4
感謝|かんしゃ|minnatdorlik|благодарность|両親に心から[感謝]しています。|Ota-onamdan chin dildan minnatdorman.|Я от всего сердца благодарен родителям.|3
感じる|かんじる|his qilmoq|чувствовать|私は彼の親切をしみじみ[感じた]。|Uning mehribonligini chuqur his qildim.|Я был тронут его добротой до глубины души.|3
幸せ|しあわせ|baxt; baxtli|счастье; счастливый|エミは[幸せ]そうに見えます。|Emi baxtli ko'rinadi.|Эми выглядит счастливой.|3
愛する|あいする|sevmoq|любить|親は子を[愛する]。|Ota-ona farzandini sevadi.|Родители любят своих детей.|3
幸福|こうふく|baxt|счастье|ボブはとても[幸福]だった。|Bob juda baxtli edi.|Боб был очень счастлив.|3
気に入る|きにいる|yoqib qolmoq|нравиться|[気に入って]くれると思ってた。|Sizga yoqadi deb o'ylagandim.|Я знал, что Вам это понравится.|3
望む|のぞむ|istamoq, umid qilmoq|желать|大統領は平和を[望んでいる]。|Prezident tinchlik istaydi.|Президент надеется на мир.|3
希望|きぼう|umid|надежда|彼は[希望]に満ち溢れていた。|U umidga to'la edi.|Он был полон надежд.|3
興奮|こうふん|hayajon|возбуждение, волнение|私は[興奮]して固唾をのんだ。|Hayajondan nafasim ichimga tushib ketdi.|От волнения я затаил дыхание.|3
愛|あい|sevgi, mehr|любовь|母の[愛]ほど偉大なものはない。|Onaning mehridan buyukroq narsa yo'q.|Нет ничего величественней материнской любви.|3
喜び|よろこび|quvonch|радость|[喜び]の涙が彼らのほおを流れた。|Yuzlaridan quvonch ko'z yoshlari oqdi.|Слёзы радости заструились по их щекам.|3
涙|なみだ|ko'z yoshi|слёзы|彼女の[涙]にだまされました。|Uning ko'z yoshlariga aldandim.|Её слезы обманули меня.|3
苦労|くろう|mashaqqat|тяжкий труд, трудности|彼は[苦労]して働いて財産をためた。|U mashaqqat bilan ishlab boylik to'pladi.|Он нажил состояние тяжелым трудом.|3
好む|このむ|yoqtirmoq|любить, предпочитать|かなり多くのアメリカ人が寿司を[好む]。|Ancha ko'p amerikaliklar sushini yoqtiradi.|Немалое количество американцев любят суси.|3
恐れる|おそれる|qo'rqmoq|бояться|しかし私は[恐れなかった]。|Lekin men qo'rqmadim.|Тем не менее, я не испугался.|3
夢中|むちゅう|mahliyo bo'lish|увлечённость|彼に[夢中]なの！|Men unga mahliyoman!|Я от него без ума!|3
幸運|こううん|omad|удача|[幸運]にも彼は借金がなかった。|Baxtiga, uning qarzi yo'q edi.|К счастью, у него не было долгов.|3
恐ろしい|おそろしい|qo'rqinchli, dahshatli|страшный, ужасный|今日は[恐ろしく]寒い。|Bugun dahshatli sovuq.|Сегодня ужасно холодно.|3
願う|ねがう|tilamoq|желать, просить|彼は名声を[願っていなかった]。|U shuhrat istamagan edi.|Он не стремился к славе.|3
退屈|たいくつ|zerikarli|скучный|その芝居の後半は少し[退屈]だった。|Spektaklning ikkinchi yarmi biroz zerikarli bo'ldi.|Вторая половина спектакля была немного скучной.|3
感情|かんじょう|his-tuyg'u|чувство, эмоция|彼女の[感情]は傷つきやすい。|Uning his-tuyg'ulari nozik.|Её чувства легко ранимы.|3
不幸|ふこう|baxtsizlik|несчастье|[不幸]は重なるものだ。|Baxtsizlik yolg'iz kelmaydi.|Беда одна не ходит.|3|Baxtsizlik ustma-ust keladi
恐怖|きょうふ|qo'rquv, dahshat|страх, ужас|彼は[恐怖]で青ざめた。|U qo'rquvdan oqarib ketdi.|Он побледнел от страха.|3
がっかり|がっかり|hafsalasi pir bo'lish|разочарование|私はその結果に[がっかり]した。|Bu natijadan hafsalam pir bo'ldi.|Я был разочарован результатом.|3
不平|ふへい|norozilik|недовольство, жалоба|彼はその騒音に[不平]を言った。|U shovqindan noliydi.|Он жаловался на шум.|3
疑う|うたがう|shubhalanmoq|сомневаться, подозревать|私は少しもそれを[疑わない]。|Bunga zarracha shubham yo'q.|Я в этом ничуть не сомневаюсь.|3
微笑む|ほほえむ|jilmaymoq|улыбаться|赤ん坊は私を見て[微笑んだ]。|Chaqaloq menga qarab jilmaydi.|Младенец увидел меня и улыбнулся.|3
感じ|かんじ|his, taassurot|ощущение|自分が別人になった[感じ]だ。|O'zimni boshqa odamga aylangandek his qilyapman.|Я чувствую, что стал другим человеком.|3
苦しむ|くるしむ|azob chekmoq|страдать|人々は水道水の汚染に[苦しんでいる]。|Odamlar vodoprovod suvi ifloslanganidan qiynalyapti.|Люди страдают от загрязнения водопроводной воды.|3
誇り|ほこり|g'urur|гордость|母は私を[誇り]に思うとよく言った。|Onam men bilan faxrlanishini ko'p aytardi.|Мать часто говорила, что гордится мной.|3
望み|のぞみ|umid, istak|надежда, желание|彼は医者になる[望み]を捨てた。|U shifokor bo'lish umididan voz kechdi.|Он оставил надежду стать врачом.|3
愛情|あいじょう|mehr-muhabbat|любовь, привязанность|彼は[愛情]が不足している。|Unda mehr yetishmaydi.|Ему не хватает любви.|3
関心|かんしん|qiziqish|интерес|私は政治に[関心]がない。|Siyosatga qiziqmayman.|Я не интересуюсь политикой.|3
好み|このみ|did, yoqtirish|вкус, предпочтение|クラシック音楽は僕の[好み]じゃない。|Klassik musiqa mening didimga to'g'ri kelmaydi.|Классическая музыка мне не по вкусу.|3
不満|ふまん|noroziman, qoniqmaslik|недовольство|私は[不満]です。|Men noroziman.|Я не удовлетворён.|3
面倒|めんどう|ovoragarchilik|хлопотный, хлопоты|結局[面倒]なのでタクシーで帰宅しました。|Oxiri erinib, uyga taksida qaytdim.|В конце концов, мне это осточертело и я взял такси до дома.|3
不自由|ふじゆう|noqulaylik, muhtojlik|неудобство, нужда|私は何[不自由]なく暮らしている。|Hech narsaga muhtoj bo'lmay yashayapman.|Я живу ни в чём не нуждаясь.|3
失望|しつぼう|umidsizlanish|разочарование|私はその結果に[失望]した。|Natijadan umidim puchga chiqdi.|Я разочарован этим результатом.|3
驚き|おどろき|hayrat|удивление|私は[驚き]のあまり口もきけなかった。|Hayratdan gapira olmay qoldim.|От изумления я потерял дар речи.|3
飽きる|あきる|zerikmoq, joniga tegmoq|надоедать|つまらない試合に[飽きて]きた。|Zerikarli o'yin jonimga tega boshladi.|Мне надоел этот скучный матч.|3
願い|ねがい|tilak, iltimos|желание, просьба|神よ、我が[願い]を聞き給え。|Xudoyim, tilagimni eshit.|Боже, услышь мои молитвы!|3
恋|こい|sevgi, ishq|любовь (романтич.)|それは片思いの[恋]だった。|Bu bir tomonlama sevgi edi.|Это была безответная любовь.|3
慌てる|あわてる|shoshib qolmoq, vahimaga tushmoq|суетиться, паниковать|ですから、玲子。アンタは[慌てる]ことはありません。|Shuning uchun, Reyko, vahima qilishing shart emas.|Поэтому, Рэйко, тебе ни о чем волноваться.|3
嫌う|きらう|yoqtirmaslik|не любить|お米は湿気を[嫌います]。保管にはご注意ください。|Guruch namlikni yoqtirmaydi, saqlashda ehtiyot bo'ling.|Рис не любит влажность. Будьте внимательны при хранении.|3
悲しむ|かなしむ|qayg'urmoq|горевать, печалиться|彼女はとても[悲しんでいる]。|U juda qayg'uda.|Она очень грустная.|3
思い出|おもいで|xotira, esdalik|воспоминание|彼女は死んだ夫の[思い出]を胸に秘めていた。|U marhum eri xotirasini qalbida saqladi.|Она хранила в сердце память по умершему мужу.|3
気の毒|きのどく|achinarli|жаль, бедный|我々は彼の間違いを[気の毒に]思う。|Uning xatosiga achinamiz.|Мы сожалеем о его ошибке.|3
熱中|ねっちゅう|berilib ketish|увлечение|彼は漫画雑誌に[熱中]している。|U komiks jurnallariga berilib ketgan.|Его поглощают журналы манги.|3
笑顔|えがお|kulgan yuz, tabassum|улыбка|彼女は彼の[笑顔]に完全にだまされた。|U yigitning tabassumiga butunlay aldandi.|Она была околдована его улыбкой.|3
感心|かんしん|qoyil qolish|восхищение|君の勇気には[感心]する。|Jasoratingizga qoyilman.|Я восхищаюсь твоим мужеством.|3
ほっと|ほっと|yengil tortish|облегчённо|とにかく、試験が終わって[ほっとした]よ。|Nima bo'lsa ham, imtihon tugab yengil tortdim.|Как бы там ни было, я рад, что экзамены закончились.|3
雰囲気|ふんいき|muhit, kayfiyat|атмосфера|オフィスにはなごやかな[雰囲気]がある。|Ofisda iliq muhit bor.|В офисе мирная атмосфера.|3
苦しい|くるしい|qiyin, azobli|мучительный, тяжёлый|[苦しい]ときの神頼み。|Boshiga tushganda Xudoni eslaydi.|Как тревога, так до Бога.|3|Qiynalgandagina xudoga iltijo qilish
愉快|ゆかい|quvnoq, yoqimli|весёлый, приятный|なんて[愉快な]話でしょう！|Qanday quvnoq hikoya!|Какая весёлая история!|3
哀れ|あわれ|ayanchli|жалкий, несчастный|俺を[哀れに]思って助けてくれたのさ。|Menga rahmi kelib yordam berdi.|Пожалев меня, вы помогли мне.|3
歓声|かんせい|shodlik qiyqirig'i|радостные крики|[歓声]が上がった。|Shodlik qiyqirig'i yangradi.|Раздались приветственные возгласы.|3
機嫌|きげん|kayfiyat|настроение|朝っぱらからご[機嫌]だね。|Ertalabdan kayfiyating chog'-ku.|Замечательно выглядишь с самого утра.|3
情|じょう|his, mehr|чувства, сострадание|彼女は[情]にもろい。|Uning ko'ngli bo'sh.|Она жалостливая.|3
恵まれる|めぐまれる|baxti chopmoq, ega bo'lmoq|быть одарённым|私は健康に[恵まれている]。|Baxtimga, sog'ligim yaxshi.|Я наделён хорошим здоровьем.|2
嫌がる|いやがる|xushlamaslik|проявлять неприязнь|彼は飛行機で旅行をするのを[嫌がった]。|U samolyotda uchishni xushlamasdi.|Он не любил путешествовать на самолёте.|2
憎む|にくむ|nafratlanmoq|ненавидеть|その兄弟は[憎み]あっている。|O'sha aka-ukalar bir-biridan nafratlanadi.|Братья ненавидят друг друга.|2
脅かす|おどかす|qo'rqitmoq|пугать|[脅かさないで]よ。|Qo'rqitma-ye.|Не пугай меня!|2
呆れる|あきれる|hayron qolmoq (salbiy)|поражаться (с осуждением)|彼の馬鹿げた振る舞いには[呆れる]よ。|Uning ahmoqona qiliqlariga hayronman.|Его глупое поведение поражает.|2
悔やむ|くやむ|afsuslanmoq|сожалеть|彼は行けなかったことを[悔やんでいる]。|U bora olmaganidan afsusda.|Он сожалеет, что не смог пойти.|2
恋しい|こいしい|sog'inchli|скучать, тосковать по|彼女は故郷が[恋しくて]たまらなかった。|U ona yurtini juda sog'inardi.|Она невыносимо тосковала по родным местам.|2
恨み|うらみ|adovat, gina|обида, злоба|リサはスタンに[恨み]がある。|Lizaning Stenga ginasi bor.|Лиза обиделась на Стэна.|2
失恋|しつれん|baxtsiz sevgi|несчастная любовь|青年は[失恋した]。|Yigitning sevgisi barbod bo'ldi.|Этот молодой человек был разочарован в любви.|2
驚かす|おどろかす|hayron qoldirmoq|удивлять|彼の行動にはいつも[驚かされる]。|Uning ishlari meni doim hayron qoldiradi.|Не перестаю удивляться его поступкам.|2
恨む|うらむ|gina saqlamoq|обижаться, держать зло|彼は彼女を[恨んでいる]。|U ayoldan xafa.|Он на неё в обиде.|2
好き好き|すきずき|kimga nima yoqishi|дело вкуса|音楽の好みは人によって[好きずき]です。|Musiqa didi har kimda har xil.|У каждого человека свои предпочтения в музыке.|2
面倒臭い|めんどうくさい|zerikarli, erinadigan|муторный, лень|しかし部屋を整頓するのは[面倒くさい]し。|Lekin xonani yig'ishtirishga erinaman.|Однако меня раздражает убираться в своей комнате.|2
苦心|くしん|katta mehnat, mashaqqat|усердные старания|[苦心]の甲斐があった。|Mehnatim zoye ketmadi.|Усилия не были напрасными.|2
耐える|たえる|chidamoq|выдерживать|彼女は長旅に[耐えられる]か。|U uzoq safarga chiday oladimi?|Она вынесет долгое путешествие?|1
うんざり|うんざり|joniga tegish|сыт по горло|君には[うんざり]したよ。|Sendan bezor bo'ldim.|Мне от тебя тошно.|1
軽蔑|けいべつ|nafratlanish, mensimaslik|презрение|彼女は彼を[軽蔑した]。|U yigitni mensimadi.|Она его презирала.|1
同情|どうじょう|hamdardlik|сочувствие|彼らは惨めな犯人に[同情]した。|Ular bechora jinoyatchiga achindi.|Они сочувствовали этому жалкому преступнику.|1
恥じる|はじる|uyalmoq|стыдиться|貧乏であることを[恥じる]な。|Kambag'alligingdan uyalma.|Не стесняйся, что ты беден.|1
誘惑|ゆうわく|vasvasa|соблазн|大都会には[誘惑]が多い。|Katta shaharda vasvasa ko'p.|Большие города полны соблазнов.|1
憂鬱|ゆううつ|tushkunlik, g'amginlik|уныние, депрессия|私は病気のために[憂うつ]だ。|Kasallik tufayli tushkunlikdaman.|Я болею, и потому в унынии.|1
好意|こうい|xayrixohlik, iltifot|расположение, симпатия|彼は彼女の[好意]を得るため出来るだけの事をした。|U qizning iltifotini qozonish uchun qo'lidan kelganini qildi.|Он сделал всё, что мог, чтобы завоевать её благосклонность.|1
情熱|じょうねつ|ehtiros|страсть|彼は[情熱]に押し流された。|Uni ehtiros o'z oqimiga oldi.|Его унесло потоком страсти.|1
叶う|かなう|ushalmoq|сбываться|とうとう私の望みは[叶った]。|Nihoyat tilagim ushaldi.|В конце концов моё желание исполнилось.|1
嫉妬|しっと|rashk, hasad|ревность, зависть|彼女は[嫉妬]に燃えていた。|U rashkdan yonardi.|Она сгорала от ревности.|1
微笑|びしょう|tabassum|улыбка|長身の男はトムを見て[微笑]した。|Novcha odam Tomga qarab jilmaydi.|Высокий человек посмотрел на Тома и улыбнулся.|1
告白|こくはく|(sevgi) izhori, iqror|признание (в любви)|彼は私を好きになったと[告白]した。|U meni yoqtirib qolganini izhor qildi.|Он признался, что влюблен в меня.|1
崇拝|すうはい|sig'inish|поклонение|彼らは彼女を心から[崇拝]している。|Ular unga chin dildan sig'inadi.|Они обожают её от всего сердца.|1
凝る|こる|berilib ketmoq|увлекаться|最近はどんな物に[凝っている]の？|So'nggi paytda nimaga berilib ketding?|Чем ты в последнее время увлекаешься?|1
妬む|ねたむ|hasad qilmoq|завидовать|彼女は隣の人の幸運を[妬んでいた]。|U qo'shnisining omadiga hasad qilardi.|Она завидовала удаче её соседа.|1
嘆く|なげく|nolimoq, qayg'urmoq|горевать, сетовать|過ぎ去ったことを[嘆いて]もしょうがない。|O'tgan ishga nolishdan foyda yo'q.|После драки кулаками не машут.|1
熱意|ねつい|ishtiyoq|энтузиазм|彼らは[熱意]で燃えていた。|Ular ishtiyoq bilan yonardi.|Они горели энтузиазмом.|1
待ち望む|まちのぞむ|intiq kutmoq|ждать с нетерпением|私たちは平和を[待ち望んでいた]。|Biz tinchlikni intiq kutgan edik.|Мы с нетерпением ждали мира.|1
欲望|よくぼう|istak, nafs|желание, вожделение|[欲望]を愛と混同するな。|Istakni sevgi bilan adashtirma.|Не путай страсть с любовью.|1
待ち遠しい|まちどおしい|intiqlik bilan kutiladigan|долгожданный|バレンタインが[待ち遠しい]！|Valentin kunini intiqlik bilan kutyapman!|Жду не дождусь Валентинова дня!|1
おどおど|おどおど|hadiksirab|робко, боязливо|彼女の前に出るときまって[おどおど]する。|Uning oldida doim hadiksirayman.|Я всегда смущаюсь при ней.|1
慕う|したう|bog'lanib qolmoq, sog'inmoq|любить, тянуться к|彼女は両親をとても[慕っている]。|U ota-onasiga juda bog'langan.|Она очень привязана к родителям.|1
懲りる|こりる|tavbasiga tayanmoq|получить урок|羹に[懲りて]膾を吹く|Og'zi kuygan qatiqni ham puflab ichadi.|Обжёгшись на молоке, на воду дуют.|1|Issiq sho'rvada kuyib, sovuq taomni ham puflaydi
心細い|こころぼそい|yolg'izlikdan xavotirli|неуютно, тревожно (одному)|君がいないと[心細い]。|Sensiz o'zimni yolg'iz va notinch his qilaman.|Когда тебя нет, я чувствую себя беспомощным.|1
尊ぶ|とうとぶ|qadrlamoq|почитать, ценить|イギリス人は自由を[尊ぶ]国民である。|Inglizlar erkinlikni qadrlaydigan xalq.|Англичане — нация, которая дорожит свободой.|1
危ぶむ|あやぶむ|xavotir olmoq|опасаться, сомневаться|私は彼の成功を[危ぶむ]。|Uning muvaffaqiyatiga shubham bor.|Я сомневаюсь в его успехе.|1
意気込む|いきごむ|g'ayratga to'lmoq|рваться в бой|初めから[意気込み]すぎると、途中で息切れするぞ。|Boshidan haddan ortiq g'ayrat qilsang, yarim yo'lda holdan toyasan.|Если вначале будете дышать слишком глубоко, то на середине не хватит дыхания.|1
耽る|ふける|berilib ketmoq|предаваться (чему-л.)|私たちは酒と会話に[耽った]。|Biz ichkilik va suhbatga berilib ketdik.|Мы увлеклись выпивкой и беседой.|1
悩む|なやむ|qiynalmoq, bosh qotirmoq|мучиться, переживать|彼は何か[悩んでいる]ようだ。|U nimadandir qiynalayotganga o'xshaydi.|Кажется, его что-то мучает.|3
表情|ひょうじょう|yuz ifodasi|выражение лица|彼女の[表情]がさっと変わった。|Uning yuz ifodasi birdan o'zgardi.|Выражение её лица вмиг изменилось.|3
幸い|さいわい|baxtga, xayriyat|к счастью|[幸いにも]授業に間に合った。|Xayriyat, darsga ulgurdim.|К счастью, я успел на урок.|3
悩ます|なやます|qiynamoq|мучить, беспокоить|市長の家族は一日中脅迫電話に[悩まされた]。|Hokim oilasini kun bo'yi tahdidli qo'ng'iroqlar bezovta qildi.|Семью мэра весь день донимали звонками с угрозами.|1
笑い|わらい|kulgi|смех|ぎこちない[笑い]をした店員が答えた。|Sotuvchi noqulay kulib javob berdi.|Продавец ответил с неловким смешком.|3
孤独|こどく|yolg'izlik|одиночество|私はこの上なくさびしく、[孤独]だ。|Men nihoyatda g'amgin va yolg'izman.|Мне невыносимо тоскливо и одиноко.|1
悩み|なやみ|dard, tashvish|проблема, терзания|それはぜいたくな[悩み]だよ。|Bu to'qlikka sho'xlik-ku.|Это проблема от хорошей жизни.|1|Bu dabdabali tashvish
羨ましい|うらやましい|havas qilarli|завидный|あなたがとても[羨ましい]。|Sizga juda havasim keladi.|Я вам очень завидую.|3
浮かべる|うかべる|yuzida aks ettirmoq|выражать (на лице)|彼は奇妙な表情を[浮かべていた]。|Uning yuzida g'alati ifoda bor edi.|На его лице было странное выражение.|2
印象|いんしょう|taassurot|впечатление|彼女は気の利く女の子である[印象]を強く受けた。|U zukko qiz degan kuchli taassurot oldim.|У меня сложилось сильное впечатление, что она чуткая девушка.|3
感|かん|his, tuyg'u|чувство|私はしばしば絶望[感]に襲われた。|Meni ko'pincha umidsizlik hissi bosardi.|Меня часто охватывало чувство отчаяния.|2
恥|はじ|uyat, sharmandalik|стыд, позор|このようなスラム街は市の[恥]だ。|Bunday xarob mahalla shaharning uyatidir.|Такие трущобы — позор города.|1
悲鳴|ひめい|qichqiriq, chinqiriq|крик, визг|蛇をみたとき、彼女は[悲鳴]をあげた。|Ilonni ko'rib, u chinqirib yubordi.|Увидев змею, она закричала.|1
憧れる|あこがれる|orzu qilmoq, havas qilmoq|мечтать, восхищаться|彼は都会の生活に[憧れている]。|U shahar hayotini orzu qiladi.|Он мечтает о городской жизни.|2
ありがたい|ありがたい|minnatdor bo'larli, quvonarli|благодарный, ценный|手伝ってくれると[ありがたい]。|Yordam bersangiz, minnatdor bo'lardim.|Буду благодарен, если поможете.|2
言いつける|いいつける|buyurmoq; chaqmoq, chaqimchilik qilmoq|велеть; наябедничать|先生に[言いつける]よ。|O'qituvchiga aytib beraman!|Я расскажу учителю!|2
敬う|うやまう|hurmat qilmoq, e'zozlamoq|почитать, уважать|お年寄りを[敬う]べきだ。|Keksalarni e'zozlash kerak.|Следует почитать стариков.|2
うらやましい|うらやましい|havas qilarli|завидный, завидовать (по-доброму)|歌が上手で[うらやましい]。|Qo'shiqni yaxshi aytishingga havasim keladi.|Завидую, что ты так хорошо поёшь.|2
エチケット|エチケット|odob, etiket|этикет|せきをするときの[エチケット]を守ろう。|Yo'talganda odobga rioya qilaylik.|Соблюдайте этикет при кашле.|2
恩|おん|yaxshilik, minnatdorlik qarzi|благодеяние, долг благодарности|先生の[恩]は忘れません。|Ustozning yaxshiligini unutmayman.|Не забуду доброты учителя.|2
敬意|けいい|hurmat|уважение|相手に[敬意]を払う。|Suhbatdoshga hurmat ko'rsataman.|Проявляю уважение к собеседнику.|2
敬語|けいご|hurmat nutqi|вежливая речь (кэйго)|お客様には[敬語]を使う。|Mijozga hurmat bilan gapiramiz.|С клиентами используют вежливую речь.|2
けなす|けなす|yomonlamoq, kamsitmoq|хулить, принижать|人の作品を[けなすな]。|Birovning asarini yomonlama.|Не хули чужие работы.|2
作法|さほう|odob qoidalari|манеры, этикет|食事の[作法]を習う。|Ovqatlanish odobini o'rganaman.|Учусь правилам поведения за столом.|2
姿勢|しせい|gavda holati; munosabat|осанка; позиция|[姿勢]を正しくして座る。|Gavdamni tik tutib o'tiraman.|Сижу с прямой осанкой.|2
道徳|どうとく|axloq|мораль|学校で[道徳]を教える。|Maktabda axloq o'rgatiladi.|В школе учат морали.|2
道徳的|どうとくてき|axloqiy|моральный|[道徳的]に許されない。|Axloqan kechirib bo'lmaydi.|Морально недопустимо.|2
怒鳴る|どなる|baqirmoq|орать|父に大声で[怒鳴られた]。|Otam menga baqirdi.|Отец на меня наорал.|2
慰める|なぐさめる|yupatmoq, tasalli bermoq|утешать|落ち込む友達を[慰めた]。|Tushkun do'stimga tasalli berdim.|Я утешил расстроенного друга.|2
憎い|にくい|yomon ko'rinadigan, nafratli|ненавистный|弟を殺した犯人が[憎い]。|Ukamni o'ldirgan jinoyatchidan nafratlanaman.|Ненавижу преступника, убившего брата.|2
憎らしい|にくらしい|g'ashga tegadigan|противный, досадный|[憎らしい]ほど歌がうまい。|Hasad qilgudek yaxshi kuylaydi.|Поёт так хорошо, что даже досадно.|2
ののしる|ののしる|so'kmoq, haqorat qilmoq|ругать, поносить|人前で[ののしられた]。|Odamlar oldida meni haqorat qilishdi.|Меня обругали при людях.|2
皮肉|ひにく|kinoya, piching|ирония, сарказм|彼はいつも[皮肉]を言う。|U doim piching qiladi.|Он вечно говорит с сарказмом.|2
ぶつぶつ|ぶつぶつ|to'ng'illab|ворча, бормоча|彼は[ぶつぶつ]文句を言っている。|U to'ng'illab norozilik qilyapti.|Он ворчит и жалуется.|2
結びつける|むすびつける|bog'lamoq|связывать|二つの事件を[結びつけて]考える。|Ikki voqeani bog'lab o'ylayman.|Рассматриваю два случая во взаимосвязи.|2
申し訳ない|もうしわけない|uzr, xijolatdaman|очень виноват, простите|遅れて[申し訳ない]。|Kechikkanim uchun uzr.|Простите за опоздание.|2
もてる|もてる|(qizlarga, yigitlarga) yoqadigan|пользоваться успехом|兄は女の子に[もてる]。|Akam qizlarga yoqadi.|Брат пользуется успехом у девушек.|2
理想的|りそうてき|ideal|идеальный|ここは子育てに[理想的]な町だ。|Bu bola tarbiyasi uchun ideal shahar.|Это идеальный город, чтобы растить детей.|2
済まない|すまない|uzr, xijolatdaman|извини, виноват|君には[済まない]ことをした。|Senga nisbatan yomon ish qildim, uzr.|Я виноват перед тобой.|2
悲しい|かなしい|qayg'uli, g'amgin, xafa|грустный|[悲しい]映画を見た。|G'amgin kino ko'rdim.|Я смотрел грустный фильм.|4
嬉しい|うれしい|xursand|радостный|手紙をもらって[嬉しい]。|Xat olib xursand bo'ldim.|Я рад письму.|4
怖い|こわい|qo'rqinchli|страшный|弟は犬が[怖い]。|Ukam itdan qo'rqadi.|Брат боится собак.|4
心配|しんぱい|xavotir, tashvish|беспокойство|母は私を[心配]している。|Onam mendan xavotirda.|Мама беспокоится обо мне.|4
安心|あんしん|xotirjamlik|спокойствие, облегчение|手紙を読んで[安心]した。|Xatni o'qib xotirjam bo'ldim.|Я прочёл письмо и успокоился.|4
残念|ざんねん|afsus, attang|жаль|行けなくて[残念]です。|Bora olmaganim afsus.|Жаль, что не могу пойти.|4
気持ち|きもち|his, tuyg'u, kayfiyat|чувство, настроение|朝の風は[気持ち]がいい。|Tonggi shamol yoqimli.|Утренний ветер приятен.|4
気|き|ruh, diqqat, istak|дух, внимание|車に[気]をつけてください。|Mashinadan ehtiyot bo'ling.|Осторожнее с машинами.|4
心|こころ|yurak, qalb, ko'ngil|сердце, душа|彼女は[心]が優しい。|Uning ko'ngli yumshoq.|У неё доброе сердце.|4
夢|ゆめ|tush; orzu|сон; мечта|[夢]は医者になることです。|Orzum — shifokor bo'lish.|Моя мечта — стать врачом.|4
びっくり|びっくり|hayron qolish, cho'chish|удивление, испуг|大きい音に[びっくり]した。|Qattiq ovozdan cho'chib ketdim.|Я вздрогнул от громкого звука.|4
喜ぶ|よろこぶ|quvonmoq, xursand bo'lmoq|радоваться|母がとても[喜んだ]。|Onam juda quvondi.|Мама очень обрадовалась.|4
怒る|おこる|jahli chiqmoq, g'azablanmoq|сердиться|父が[怒って]いる。|Otam jahli chiqyapti.|Отец сердится.|4
泣く|なく|yig'lamoq|плакать|赤ちゃんが[泣いて]いる。|Chaqaloq yig'layapti.|Малыш плачет.|4
笑う|わらう|kulmoq|смеяться|みんなが[笑った]。|Hamma kuldi.|Все засмеялись.|4
楽しむ|たのしむ|rohatlanmoq|наслаждаться|旅行を[楽しんで]ください。|Sayohatdan rohatlaning.|Приятного путешествия.|4
困る|こまる|qiynalmoq, mushkul ahvolda qolmoq|быть в затруднении|お金がなくて[困って]いる。|Pulim yo'q, qiynalyapman.|Нет денег, я в затруднении.|5
思う|おもう|o'ylamoq|думать, считать|明日は雨だと[思う]。|Ertaga yomg'ir yog'adi deb o'ylayman.|Думаю, завтра будет дождь.|4
思い出す|おもいだす|eslamoq, yodga olmoq|вспоминать|子供の時を[思い出す]。|Bolaligimni eslayman.|Вспоминаю детство.|4
頑張る|がんばる|harakat qilmoq, tirishmoq|стараться|試験まで[頑張ります]。|Imtihongacha tirishaman.|Буду стараться до экзамена.|4
# Xarakter
正直|しょうじき|halol, rostgo'y|честный|彼は[正直]な人で、うそをつかない。|U rostgo'y odam, yolg'on gapirmaydi.|Он честный человек и не лжёт.|3
真面目|まじめ|jiddiy, intiluvchan|серьёзный, добросовестный|彼女は[真面目]に授業を受けている。|U darslarga jiddiy qatnashadi.|Она добросовестно занимается на уроках.|4
積極的|せっきょくてき|faol, tashabbuskor|активный, инициативный|会議では[積極的]に意見を言おう。|Majlisda fikrni faol aytaylik.|Давайте активно высказываться на совещании.|3
頑固|がんこ|qaysar|упрямый|祖父は[頑固]で、人の話を聞かない。|Bobom qaysar, birovning gapiga quloq solmaydi.|Дедушка упрям и никого не слушает.|1
優しい|やさしい|mehribon|добрый, ласковый|店員さんがとても[優しかった]。|Sotuvchi juda mehribon ekan.|Продавец был очень добр.|4
厳しい|きびしい|qattiqqo'l, talabchan|строгий, суровый|新しい先生は時間に[厳しい]。|Yangi o'qituvchi vaqtga qattiqqo'l.|Новый учитель строг в вопросах времени.|4
賢い|かしこい|aqlli|умный|この犬はとても[賢い]。|Bu it juda aqlli.|Эта собака очень умная.|3
臆病|おくびょう|qo'rqoq|трусливый|弟は[臆病]で、一人で寝られない。|Ukam qo'rqoq, yolg'iz uxlay olmaydi.|Младший брат труслив и не может спать один.|1
短気|たんき|tez jahli chiqadigan|вспыльчивый|父は[短気]だが、すぐに忘れる。|Otamning jahli tez, lekin darrov unutadi.|Отец вспыльчив, но быстро отходит.|1
謙虚|けんきょ|kamtar|скромный|成功しても[謙虚]な態度を忘れない。|Muvaffaqiyatga erishsa ham kamtarlikni unutmaydi.|Даже добившись успеха, он остаётся скромным.|2
わがまま|わがまま|injiq, o'zboshimcha|капризный, эгоистичный|子供の[わがまま]を全部聞いてはいけない。|Bolaning hamma injiqligiga ko'nish kerak emas.|Нельзя потакать всем капризам ребёнка.|3
慎重|しんちょう|ehtiyotkor|осторожный, осмотрительный|大事なことは[慎重]に決めるべきだ。|Muhim ishni ehtiyotkorlik bilan hal qilish kerak.|Важные вещи следует решать осмотрительно.|3
勇気|ゆうき|jasorat|смелость|[勇気]を出して彼女に話しかけた。|Jur'at qilib unga gap qotdim.|Я набрался смелости и заговорил с ней.|3
性格|せいかく|fe'l-atvor, xarakter|характер|兄と私は[性格]が全然違う。|Akam bilan fe'limiz butunlay boshqacha.|У нас с братом совершенно разные характеры.|3
怠ける|なまける|dangasalik qilmoq|лениться|[怠けて]いると、試験に落ちるよ。|Dangasalik qilsang, imtihondan yiqilasan.|Будешь лениться — провалишь экзамен.|3
馬鹿|ばか|ahmoq|дурак, глупый|僕は彼は[馬鹿]だと思う。|Menimcha, u ahmoq.|Я думаю, он дурак.|3
能力|のうりょく|qobiliyat|способность|彼には会計士になる[能力]がある。|Uning buxgalter bo'lishga qobiliyati bor.|Он способен стать бухгалтером.|3
才能|さいのう|iste'dod|талант|彼には多くの[才能]がある。|Uning iste'dodi ko'p.|У него полно талантов.|3
自慢|じまん|maqtanish|хвастовство|彼女は自分の容貌を[自慢]している。|U chiroyi bilan maqtanadi.|Она гордится своей внешностью.|3
欠点|けってん|kamchilik|недостаток|[欠点]があるけどやはり彼が好きです。|Kamchiliklari bor, lekin baribir uni yaxshi ko'raman.|Люблю его, несмотря на его недостатки.|3
態度|たいど|munosabat, o'zini tutish|отношение, поведение|彼のあの[態度]、感じ悪いわね。|Uning o'sha muomalasi yoqimsiz-a.|То, как он ведёт себя - это просто отвратительно.|3
得意|とくい|usta bo'lgan (sohasi)|сильная сторона, умелый|ジョンはチェスが[得意]だ。|Jon shaxmatga usta.|Джон хорошо играет в шахматы.|3
利口|りこう|aqlli, ziyrak|умный, сообразительный|なるほど彼は若いが、[利口]だ。|U yosh bo'lsa ham, ziyrak.|Действительно, он молод, но умен.|3
意志|いし|iroda|воля|彼は[意志]が弱い。|Uning irodasi zaif.|Он слабовольный человек.|3
向く|むく|mos kelmoq; yuzlanmoq|подходить; быть обращённым|彼は先生に[向いてない]。|U o'qituvchilikka mos emas.|Он не годится в учители.|3
癖|くせ|odat (shaxsiy)|привычка|彼は怒ったときに立ち上がる[癖]がある。|Uning jahli chiqqanda o'rnidan turib ketadigan odati bor.|У него привычка вставать, когда он злится.|3
劣る|おとる|pastroq bo'lmoq|уступать, быть хуже|彼は数学では誰にも[劣らない]。|U matematikada hech kimdan qolishmaydi.|В математике он никому не уступит.|3
苦手|にがて|qo'lidan kelmaydigan|слабое место|私は水泳が[苦手です]。|Suzishga yo'qman.|Я плохо плаваю.|3
冷静|れいせい|sovuqqon, vazmin|хладнокровный, спокойный|マイクはいつでも[冷静]だ。|Mayk doim vazmin.|Майк всегда хладнокровен.|3
優秀|ゆうしゅう|a'lochi, iqtidorli|превосходный, выдающийся|平野さんは[優秀な]技術者として尊敬されている。|Hirano-san iqtidorli muhandis sifatida hurmat qilinadi.|Господина Хирано считают замечательным инженером.|3
真似|まね|taqlid; qiliq|подражание; поведение|子供みたいな[真似]はやめなさい。|Bolalarcha qiliqni bas qil.|Хватит вести себя как ребенок.|3
用心|ようじん|ehtiyotkorlik|осторожность|彼は[用心する]ように忠告した。|Unga ehtiyot bo'lishni maslahat berishdi.|Он посоветовал быть настороже.|3
陽気|ようき|xushchaqchaq; ob-havo|весёлый; погода|こんな暖かい[陽気]は２月にしては異常だ。|Fevral uchun bunday iliq havo g'alati.|Такая тёплая погода ненормальна для февраля.|3
知能|ちのう|aql, intellekt|интеллект|類人猿は[知能]が高い。|Odamsimon maymunlarning aqli yuqori.|У человекообразных обезьян высокий уровень интеллекта.|3
意地悪|いじわる|badjahl, yomonlik qilish|вредный, злой|友達に[意地悪]をしてはいけません。|Do'stlarga yomonlik qilish yaramaydi.|Не делайте друзьям пакостей.|3
器用|きよう|epchil, chevar|ловкий, умелый|私は二人を同時に愛せるほど[器用で]はないみたい。|Ikki kishini birdan seva oladigan darajada epchil emasman.|Похоже, у меня не получится любить их обоих одновременно.|3
全力|ぜんりょく|bor kuch|все силы|やることには何でも[全力]を尽くせ。|Har ishga bor kuchingni ber.|В любом деле выкладывайся по полной.|2
懸命|けんめい|jon-jahd bilan|изо всех сил|彼は健康を犠牲にして[懸命]に働いた。|U sog'lig'ini ayamay, jon-jahdi bilan ishladi.|Он усердно работал, жертвуя своим здоровьем.|2
率直|そっちょく|ochiq, samimiy|откровенный|[率直に]話してください。|Ochiq gapiring.|Говори со мной откровенно.|2
平気|へいき|parvosi yo'q, bemalol|невозмутимый, нипочём|寒さは[平気]だが暑さには耐えられない。|Sovuq menga hech gap emas, lekin issiqqa chidolmayman.|Я равнодушен к холоду, но вот жары не переношу.|2
勝手に|かってに|o'zboshimchalik bilan|самовольно|[勝手に]そんなふうに想像するなよ。|O'zingcha unaqa xayol qilma.|Не давай своему воображению разыграться.|2
長所|ちょうしょ|yaxshi tomoni, afzallik|достоинство, плюс|あなたの[長所]は何ですか。|Sizning kuchli tomoningiz nima?|В чём Ваши сильные стороны?|2
偉い|えらい|ulug', obro'li|великий, важный|大きくなったら、[偉い]人になりたい。|Katta bo'lsam, ulug' odam bo'lmoqchiman.|Я хочу стать великим человеком, когда вырасту.|2
弱点|じゃくてん|zaif tomon|слабое место|誰もみな[弱点]がある。|Hammaning zaif tomoni bor.|У всех есть свои больные места.|2
図々しい|ずうずうしい|surbet, uyatsiz|наглый|彼は[図々しく]もそう言った。|U uyalmay shunday dedi ham.|Он имел наглость сказать это.|2
素直|すなお|samimiy, gapga kiradigan|искренний, послушный|彼は実に[素直な]人だ。|U haqiqatan samimiy odam.|Он поистине открытый человек.|2
油断|ゆだん|beparvolik, hushyorsizlik|неосторожность, беспечность|罠かもしれん、[油断する]な。|Tuzoq bo'lishi mumkin, hushyor bo'l.|Возможно, это ловушка. Не теряй бдительность.|2
素質|そしつ|tug'ma layoqat|задатки|私には政治家の[素質]はありません。|Menda siyosatchilikka layoqat yo'q.|Я не гожусь в политики.|2
短所|たんしょ|kamchilik|недостаток, минус|誰にでも長所と[短所]がある。|Hammaning yaxshi va yomon tomoni bor.|У каждого есть сильные и слабые стороны.|2
朗らか|ほがらか|quvnoq, ochiq|жизнерадостный|彼はいつも[朗らかだ]。|U doim quvnoq.|Он всегда весел.|2
勇ましい|いさましい|jasur, dovyurak|храбрый|彼女は[勇ましかった]。|U jasur edi.|Она была смелой.|2
勤勉|きんべん|mehnatsevar|трудолюбивый|一般に日本人は[勤勉]だ。|Umuman, yaponlar mehnatsevar.|Японцы в целом трудолюбивы.|1
愚か|おろか|nodon|глупый|彼は、全く[愚か]ではない。|U aslo nodon emas.|Он совсем неглуп.|1
賢明|けんめい|oqil|мудрый, разумный|[賢明]で良心的な人に助言を求めなさい。|Oqil va vijdonli odamdan maslahat so'ra.|Спросите совета у мудрого и добросовестного человека.|1
勇敢|ゆうかん|jasur|отважный|彼は実に[勇敢な]人です。|U chinakam jasur odam.|Он поистине храбрый человек.|1
天才|てんさい|daho|гений|一言で言えば彼は[天才]だ。|Bir so'z bilan, u daho.|Одним словом, он - гений.|1
誠実|せいじつ|samimiy, sadoqatli|искренний, честный|彼女は私の[誠実な]友になった。|U mening sadoqatli do'stim bo'ldi.|Она стала моей верной подругой.|1
無礼|ぶれい|hurmatsizlik|грубость, невежливость|彼の[無礼に]かっとなった。|Uning hurmatsizligidan jahlim chiqdi.|Его грубость бесит меня.|1
本気|ほんき|jiddiylik, chin gap|всерьёз|君は[本気]でそう言うのか。|Shu gapni chindan aytyapsanmi?|Ты это серьёзно говоришь?|1
無知|むち|bilimsizlik|невежество|彼は自分の[無知]を恥じていた。|U bilimsizligidan uyalardi.|Он стыдился своего невежества.|1
残酷|ざんこく|shafqatsiz|жестокий|運命は時として[残酷]である。|Taqdir ba'zan shafqatsiz.|Судьба бывает жестока.|1
野心|やしん|shuhratparastlik|амбиции|彼はただ[野心]に動かされているだけだ。|Uni faqat shuhratparastlik boshqaradi.|Им двигают только амбиции.|1
見せびらかす|みせびらかす|ko'z-ko'z qilmoq|выставлять напоказ|彼はいつも自分の才能を[見せびらかす]。|U doim iste'dodini ko'z-ko'z qiladi.|Он постоянно хвастается своими способностями.|1
無邪気|むじゃき|beg'ubor|невинный, простодушный|彼女は[無邪気]なのか羞恥心がないのか。|U beg'ubormi yoki uyati yo'qmi?|Она невинная или просто бесстыжая?|1
軽率|けいそつ|yengiltak, o'ylamasdan|необдуманный|[軽率な]行動はするな。|O'ylamay ish qilma.|Не совершай опрометчивых поступков.|1
辛抱|しんぼう|sabr-toqat|терпение|他人には[辛抱]するようにしなさい。|Boshqalarga sabrli bo'l.|Попробуй быть толерантным к остальным.|1
愛想|あいそう|xushmuomalalik|приветливость|彼女はだれにでも[愛想]がいい。|U hammaga xushmuomala.|Она приветлива ко всем.|1
励む|はげむ|g'ayrat bilan shug'ullanmoq|усердно заниматься|彼は勉強に[励んでいる]。|U tirishib o'qiyapti.|Он ревностно занимается.|1
良識|りょうしき|sog'lom fikr|здравомыслие|[良識]のある人ならそんな風に君に話しかけないだろう。|Es-hushi joyida odam sen bilan unday gaplashmaydi.|Разумный человек не стал бы так с тобой говорить.|1
達者|たっしゃ|mohir; sog'lom|искусный; здоровый|彼女はフランス語が[達者]だ。|U fransuz tilini mohirona biladi.|Она хорошо владеет французским языком.|1
特技|とくぎ|maxsus mahorat|особое умение|[特技]はどこでも寝られることです。|Mahoratim — istalgan joyda uxlay olish.|Мой особый дар — умение спать где угодно.|1
有能|ゆうのう|qobiliyatli, uddaburon|способный, компетентный|彼女は[有能]で頼りになる助手だ。|U uddaburon va ishonchli yordamchi.|Она способная и надёжная помощница.|3
品|ひん|nafosat, nazokat|благородство, вкус|彼は[品]がない。|Unda nazokat yo'q.|Ему не хватает благородства.|3
生まれつき|うまれつき|tug'ma|от рождения|彼は[生まれつき]内気だ。|U tug'ma tortinchoq.|Он от природы застенчив.|1
振り|ふり|o'zini ... qilib ko'rsatish|притворство|私の犬はよく寝た[振り]をする。|Itim ko'pincha uxlagan bo'lib yotadi.|Моя собака часто притворяется спящей.|3
嘘つき|うそつき|yolg'onchi|лжец|[嘘吐き]ものにされちゃった。|Meni yolg'onchiga chiqarishdi.|Из меня сделали лжеца.|1
行儀|ぎょうぎ|xulq, odob|манеры|彼女は[行儀]が極めて上品である。|Uning odobi nihoyatda nafis.|У неё чрезвычайно изящные манеры.|3
意思|いし|iroda, niyat|воля, намерение|[意思]の強い人は堕落しない。|Irodasi kuchli odam buzilmaydi.|Человек с сильной волей не опустится.|3
真剣|しんけん|jiddiy|серьёзный|我々は[真剣な]話し合いを始めた。|Biz jiddiy suhbat boshladik.|Мы начали серьёзный разговор.|3
知恵|ちえ|donolik|мудрость|彼は[知恵]のある人だ。|U dono odam.|Он мудрый человек.|3
必死|ひっし|jon-jahd|отчаянно, изо всех сил|その奴隷は[必死に]逃げた。|O'sha qul jon-jahdi bilan qochdi.|Тот раб отчаянно бежал.|3
大胆|だいたん|dadil|смелый, дерзкий|そんな事を言うとは君は[大胆]だ。|Shunday deyapsan, dadil ekansan.|Смело с твоей стороны такое говорить.|1
人柄|ひとがら|insoniy fazilat, tabiat|личные качества|彼女は魅力的な[人柄]である。|Uning tabiati jozibali.|У неё обаятельный характер.|1
実力|じつりょく|haqiqiy qobiliyat|реальные способности|けっきょく、[実力]が勝つ。|Oxir-oqibat, haqiqiy mahorat yutadi.|В конечном счёте побеждает мастерство.|3
いい加減|いいかげん|naridan-beri, mas'uliyatsiz|небрежный, кое-как|物事を[いいかげん]にするな。|Ishni naridan-beri qilma.|Не делай дела спустя рукава.|1
人格|じんかく|shaxsiyat|личность, индивидуальность|それは彼の[人格]を阻害することになる。|Bu uning shaxsiyatiga putur yetkazadi.|Это навредит его личности.|1
発揮|はっき|namoyon qilish (qobiliyatni)|проявление (способностей)|彼女は才能を[発揮した]。|U iste'dodini namoyon qildi.|Она проявила свой талант.|2
飽きっぽい|あきっぽい|tez zerikadigan, bir ishda turmaydigan|непостоянный, быстро остывающий|弟は[飽きっぽくて]、何も続かない。|Ukam tez zerikadi, hech bir ishni oxiriga yetkazmaydi.|Брат быстро ко всему остывает и ничего не доводит до конца.|2
威張る|いばる|kekkaymoq, o'zini katta tutmoq|важничать, зазнаваться|先輩だからといって[威張るな]。|Kattaman deb kekkayma.|Не важничай только потому, что ты старше.|2
勘|かん|sezgi|интуиция, чутьё|母は[勘]が鋭い。|Onamning sezgisi o'tkir.|У мамы острая интуиция.|2
規則正しい|きそくただしい|tartibli, muntazam (〜正しい)|регулярный, размеренный|[規則正しい]生活をしましょう。|Tartibli hayot kechiraylik.|Давайте жить размеренной жизнью.|2
けち|けち|xasis|жадный, скупой|彼は[けち]で、おごってくれない。|U xasis, hech mehmon qilmaydi.|Он скупой, никогда не угощает.|2
しゃれ|しゃれ|so'z o'yini, askiya|каламбур, острота|父はよく[しゃれ]を言う。|Otam ko'p askiya qiladi.|Отец часто каламбурит.|2
消極的|しょうきょくてき|sust, tashabbussiz|пассивный|彼は何にでも[消極的]だ。|U har narsada sust.|Он во всём пассивен.|2
心理|しんり|ruhiyat, psixologiya|психология|客の[心理]を考える。|Mijozning ruhiyatini o'ylaymiz.|Думаем о психологии клиента.|2
心理的|しんりてき|ruhiy|психологический|[心理的]な負担が大きい。|Ruhiy yuk og'ir.|Психологическая нагрузка велика.|2
そそっかしい|そそっかしい|shoshqaloq, parishon|рассеянный, торопливый|[そそっかしくて]、また財布を忘れた。|Parishonman, yana hamyonimni unutdim.|Я рассеянный, опять забыл кошелёк.|2
頼り|たより|suyanchiq, ishonch|опора|地図を[頼り]に歩いた。|Xaritaga suyanib yurdim.|Я шёл, полагаясь на карту.|2
だらしない|だらしない|palapartish, betartib|неряшливый|[だらしない]服装はやめなさい。|Palapartish kiyinishni bas qil.|Перестань одеваться неряшливо.|2
強気|つよき|dadil, o'ziga ishongan|уверенный, напористый|彼は試合前から[強気]だ。|U o'yindan oldinoq dadil.|Он уверен в себе ещё до матча.|2
どきどき|どきどき|yurak duk-duk urishi|сердце колотится|面接の前は[どきどき]する。|Suhbat oldidan yuragim duk-duk uradi.|Перед собеседованием колотится сердце.|3
生意気|なまいき|surbet, hadidan oshgan|дерзкий, нахальный|[生意気]なことを言うな。|Haddingdan oshib gapirma.|Не дерзи.|2
にこにこ|にこにこ|jilmayib|улыбаясь|祖母はいつも[にこにこ]している。|Buvim doim jilmayib yuradi.|Бабушка всегда улыбается.|2
のん気|のんき|beparvo, g'amsiz|беспечный|試験前なのに[のん気]だね。|Imtihon oldida ham beparvosan-a.|Перед экзаменом, а ты такой беспечный.|2
ひきょう|ひきょう|pastkash, nomard|подлый, трусливый|うそをつくのは[ひきょう]だ。|Yolg'on gapirish — nomardlik.|Лгать подло.|2
不潔|ふけつ|iflos|грязный, нечистоплотный|[不潔]な手で触るな。|Iflos qo'l bilan tegma.|Не трогай грязными руками.|2
ふざける|ふざける|hazillashmoq, sho'xlik qilmoq|дурачиться|授業中に[ふざけるな]。|Darsda sho'xlik qilma.|Не дурачься на уроке.|2
不真面目|ふまじめ|mas'uliyatsiz|несерьёзный|[不真面目]な態度はよくない。|Mas'uliyatsiz munosabat yaxshi emas.|Несерьёзное отношение — это плохо.|2
見かけ|みかけ|tashqi ko'rinish|внешний вид|人は[見かけ]によらない。|Odamni ko'rinishiga qarab bilib bo'lmaydi.|По внешности о человеке не судят.|2
ユーモア|ユーモア|hazil-mutoyiba, yumor|юмор|彼は[ユーモア]のある人だ。|U hazilkash odam.|Он человек с юмором.|2
要領|ようりょう|ish yo'rig'i; epchillik|суть; сноровка|彼は[要領]がいい。|U ishning ko'zini biladi.|У него есть сноровка.|2
弱気|よわき|jur'atsiz, umidsiz|робкий, пессимистичный|[弱気]になるな。|Ruhingni tushirma.|Не падай духом.|2
乱暴|らんぼう|qo'pol, zo'ravon|грубый, буйный|ドアを[乱暴]に閉めるな。|Eshikni qarsillatib yopma.|Не хлопай грубо дверью.|2
礼儀正しい|れいぎただしい|odobli|вежливый, воспитанный|彼は[礼儀正しい]青年だ。|U odobli yigit.|Он воспитанный юноша.|2
# Munosabat va muloqot
誤解|ごかい|noto'g'ri tushunish|недоразумение|それは[誤解]です。説明させてください。|Bu tushunmovchilik. Tushuntirishga ijozat bering.|Это недоразумение. Позвольте объяснить.|3
約束|やくそく|va'da, kelishuv|обещание, договорённость|友達との[約束]を忘れてしまった。|Do'stim bilan kelishuvni unutib qo'yibman.|Я забыл о договорённости с другом.|4
相談|そうだん|maslahatlashish|консультация, совет|困ったことがあれば、いつでも[相談]してね。|Qiynalsang, istagan payt maslahatga kel.|Если будут трудности, обращайся за советом в любое время.|4
断る|ことわる|rad etmoq|отказывать(ся)|忙しいので、誘いを[断った]。|Band bo'lganim uchun taklifni rad etdim.|Я отказался от приглашения, потому что занят.|3
謝る|あやまる|uzr so'ramoq|извиняться|自分が悪いなら、すぐ[謝る]べきだ。|O'zing aybdor bo'lsang, darrov uzr so'rashing kerak.|Если виноват, нужно сразу извиниться.|4
信頼|しんらい|ishonch|доверие|彼は同僚から[信頼]されている。|Hamkasblari unga ishonadi.|Коллеги ему доверяют.|3
尊敬|そんけい|hurmat|уважение|私が一番[尊敬]している人は母です。|Men eng hurmat qiladigan inson — onam.|Человек, которого я уважаю больше всех, — моя мама.|3
仲直り|なかなおり|yarashish|примирение|けんかしたが、すぐ[仲直り]した。|Urishib qoldik, lekin darrov yarashdik.|Мы поссорились, но быстро помирились.|2
紹介|しょうかい|tanishtirish|представление, знакомство|友達を両親に[紹介]した。|Do'stimni ota-onamga tanishtirdim.|Я познакомил друга с родителями.|4
賛成|さんせい|rozilik, qo'llab-quvvatlash|согласие, поддержка|私はその意見に[賛成]です。|Men bu fikrga qo'shilaman.|Я согласен с этим мнением.|3
反対|はんたい|qarshi bo'lish; teskari|возражение; противоположный|両親は私の留学に[反対]している。|Ota-onam chet elda o'qishimga qarshi.|Родители против моей учёбы за границей.|4
伝える|つたえる|yetkazmoq (xabar)|передавать (сообщение)|田中さんに、よろしくと[伝えて]ください。|Tanaka-sanga salom aytib qo'ying.|Передайте привет Танаке.|4
励ます|はげます|ruhlantirmoq, dalda bermoq|подбадривать|落ち込んでいる友達を[励ました]。|Tushkun do'stimga dalda berdim.|Я подбодрил расстроенного друга.|1
お互い|おたがい|bir-birini, o'zaro|друг друга, взаимно|[お互い]に助け合いましょう。|Bir-birimizga yordam beraylik.|Давайте помогать друг другу.|3
付き合う|つきあう|muomalada bo'lmoq; uchrashib yurmoq|общаться; встречаться|二人は三年前から[付き合って]いる。|Ikkovi uch yildan beri uchrashib yuradi.|Они встречаются уже три года.|0
我々|われわれ|biz (rasmiy)|мы (книжн.)|彼は[我々]の信頼を裏切った。|U bizning ishonchimizga xiyonat qildi.|Он обманул наше доверие.|3
友人|ゆうじん|do'st (rasmiy)|друг|多くの[友人]が彼を見送った。|Ko'p do'stlari uni kuzatib qo'ydi.|Его провожало много друзей.|3
お前|おまえ|sen (dag'alroq)|ты (грубовато)|[お前]は人を信じすぎだよ。|Sen odamlarga haddan tashqari ishonasan.|Ты слишком уж доверчив к людям.|3
援助|えんじょ|yordam, ko'mak|помощь, поддержка|彼は私たちに[援助]を求めた。|U bizdan yordam so'radi.|Он попросил нас о помощи.|3
許す|ゆるす|kechirmoq, ruxsat bermoq|прощать, разрешать|我々は絶対にテロを[許さない]。|Biz terrorga hech qachon yo'l qo'ymaymiz.|Мы никогда не будем мириться с терроризмом.|3
噂|うわさ|mish-mish|слухи|その[噂]は残念ながら本当だ。|Afsuski, bu mish-mish rost.|К сожалению, этот слух верен.|3
議論|ぎろん|bahs, munozara|спор, дискуссия|その事で彼と[議論]しても無駄だ。|Bu haqda u bilan bahslashish befoyda.|С ним бесполезно спорить по этому вопросу.|3
要求|ようきゅう|talab|требование|私は彼らの[要求]に屈した。|Ularning talabiga bo'yin egdim.|Я уступил их требованиям.|3
秘密|ひみつ|sir|секрет, тайна|彼らの[秘密]が全部暴かれた。|Ularning barcha sirlari fosh bo'ldi.|Все их секреты раскрылись.|3
黙る|だまる|jim turmoq|молчать|私たちはみんな[黙っていた]。|Hammamiz jim turardik.|Мы все молчали.|3
冗談|じょうだん|hazil|шутка|その[冗談]がわからなかった。|O'sha hazilni tushunmadim.|Я не понял этой шутки.|3
出会う|であう|duch kelmoq, uchrashmoq|встретиться, столкнуться|開拓者は多くの危険に[出会った]。|Birinchi ko'chmanchilar ko'p xavfga duch keldi.|Первопроходцы столкнулись со множеством опасностей.|3
相手|あいて|sherik, raqib, suhbatdosh|партнёр, соперник, собеседник|彼は[相手]をノックアウトした。|U raqibini nokaut qildi.|Он нокаутировал противника.|3
騙す|だます|aldamoq|обманывать|私を[騙さないで]下さい。|Iltimos, meni aldamang.|Не обманывайте меня, пожалуйста.|3
主張|しゅちょう|da'vo, ta'kid|утверждение|これらの[主張]には科学的な根拠がない。|Bu da'volarning ilmiy asosi yo'q.|У этих утверждений нет научной основы.|3
述べる|のべる|bayon qilmoq|излагать, высказывать|彼は言い訳として二、三[述べた]。|U ikki-uchta bahona aytdi.|Он сказал несколько слов в своё оправдание.|3
話し合う|はなしあう|muhokama qilmoq|обсуждать|彼らはその計画の経済面について[話し合った]。|Ular rejaning iqtisodiy tomonini muhokama qildi.|Они обсудили финансовые аспекты этого проекта.|3
頼る|たよる|suyanmoq, ishonmoq|полагаться|あまり人に[頼って]はいけない。|Odamlarga ko'p suyanib qolma.|Не следует слишком полагаться на других.|3
叫ぶ|さけぶ|qichqirmoq|кричать|彼は「あぶない」と[叫んだ]。|U "Ehtiyot bo'l!" deb qichqirdi.|"Берегись!" - крикнул он.|3
信用|しんよう|ishonch|доверие|「[信用]して」と彼は言った。|"Menga ishon", dedi u.|"Доверься мне", - сказал он.|3
無視|むし|e'tiborsiz qoldirish|игнорирование|運転者は停止信号を[無視した]。|Haydovchi to'xtash signaliga e'tibor bermadi.|Водитель проигнорировал запрещающий сигнал светофора.|3
招く|まねく|taklif qilmoq|приглашать|助言を聞くために専門家が[招かれた]。|Maslahat olish uchun mutaxassislar taklif qilindi.|Я вызвал специалиста, чтобы спросить у него совета.|3
一言|ひとこと|bir og'iz so'z|одно слово|[一言]で言えば、彼は馬鹿だと思います。|Bir so'z bilan aytganda, menimcha, u ahmoq.|Одним словом, я думаю, что он дурак.|3
お喋り|おしゃべり|gurung, ezma|болтовня, болтливый|彼は相変わらず[おしゃべり]だ。|U hamon ezma.|Он, как обычно, разговорчив.|3
否定|ひてい|inkor|отрицание|トムは噂を肯定も[否定]もしなかった。|Tom mish-mishni na tasdiqladi, na inkor qildi.|Том не подтвердил и не опроверг эти слухи.|3
歓迎|かんげい|yaxshi kutib olish|тёплый приём|私は[歓迎]をうけた。|Meni iliq kutib olishdi.|Меня приняли с распростёртыми объятиями.|3
文句|もんく|shikoyat, nolish|жалоба|[文句]を言っても始まらないだろ。|Nolishdan foyda yo'q.|Жаловаться не к чему.|3
勧める|すすめる|tavsiya qilmoq|советовать|彼は早く出発することを[勧めた]。|U ertaroq yo'lga chiqishni maslahat berdi.|Он посоветовал выехать пораньше.|3
お目に掛かる|おめにかかる|ko'rishmoq (kamtarin)|встретиться (скромно)|[お目にかかれて]嬉しいです。|Siz bilan ko'rishganimdan xursandman.|Очень приятно.|3
責める|せめる|ayblamoq|обвинять|参加者は彼を不注意だと[責めた]。|Qatnashchilar uni ehtiyotsizlikda aybladi.|Участники упрекали его в невнимательности.|3
警告|けいこく|ogohlantirish|предупреждение|彼は我々の[警告]を無視した。|U ogohlantirishimizga quloq solmadi.|Он проигнорировал наши предупреждения.|3
語る|かたる|so'zlamoq|рассказывать, говорить|彼は大観衆に[語り]かけた。|U katta olomonga murojaat qildi.|Он обратился к широкой аудитории.|3
合図|あいず|ishora|знак, сигнал|彼は私に手で[合図]した。|U menga qo'li bilan ishora qildi.|Он подал мне знак рукой.|3
親しい|したしい|yaqin (munosabat)|близкий (об отношениях)|彼らは私たちのもっとも[親しい]友達である。|Ular bizning eng yaqin do'stlarimiz.|Они наши самые близкие друзья.|3
誘う|さそう|taklif qilmoq, chorlamoq|приглашать|私は彼女をデートに[誘った]。|Uni uchrashuvga taklif qildim.|Я пригласил её на свидание.|3
味方|みかた|tarafdor, ittifoqchi|союзник|私はトムを[味方]とみなした。|Men Tomni tarafdorim deb bildim.|Я считал Тома другом.|3
友情|ゆうじょう|do'stlik|дружба|[友情]ほど貴重なものはない。|Do'stlikdan qadrli narsa yo'q.|Нет ничего ценнее дружбы.|3
強調|きょうちょう|ta'kidlash|подчёркивание|先生は毎日の練習の大切さを[強調]した。|O'qituvchi har kungi mashqning muhimligini ta'kidladi.|Учитель подчеркнул важность ежедневных упражнений.|3
握手|あくしゅ|qo'l berib ko'rishish|рукопожатие|彼はその少女と[握手]した。|U qizcha bilan qo'l berib ko'rishdi.|Он пожал руку девушке.|3
会員|かいいん|a'zo|член (организации)|彼は友愛会の[会員]だ。|U birodarlik jamiyatining a'zosi.|Он член братства.|3
裏切る|うらぎる|xiyonat qilmoq|предавать|トムは私の期待を[裏切った]。|Tom umidimni oqlamadi.|Том обманул мои ожидания.|3
話題|わだい|mavzu (suhbat)|тема (разговора)|私は[話題]を変えようとした。|Suhbat mavzusini o'zgartirmoqchi bo'ldim.|Я попытался сменить тему.|3
批判|ひはん|tanqid|критика|彼の[批判]は犬の遠吠えだ。|U odamni yuziga emas, orqasidan tanqid qiladi.|Он критикует людей у них за спиной.|3|Uning tanqidi — itning uzoqdan uvillashi
預ける|あずける|topshirmoq, omonat qo'ymoq|отдавать на хранение|彼女は子供を叔母に[預けた]。|U bolasini xolasiga qoldirdi.|Она отдала ребёнка на попечение тёти.|3
応じる|おうじる|javob bermoq, rozi bo'lmoq|откликаться, соглашаться|私は彼の招待に[応じた]。|Uning taklifini qabul qildim.|Я принял его приглашение.|3
友|とも|do'st|друг|我が最良の[友]は本である。|Mening eng yaxshi do'stim — kitob.|Мой лучший друг — книга.|3
論じる|ろんじる|muhokama qilmoq|обсуждать, рассуждать|その問題はいま[論じられている]。|Bu masala hozir muhokama qilinyapti.|Этот вопрос сейчас рассматривается.|3
贈る|おくる|sovg'a qilmoq|дарить|彼は先生に本を[贈る]つもりだ。|U o'qituvchisiga kitob sovg'a qilmoqchi.|Он хочет подарить учителю книгу.|3
祝う|いわう|tabriklamoq, nishonlamoq|праздновать, поздравлять|彼らは彼の結婚を[祝った]。|Ular uning to'yini nishonladi.|Они поздравили его с женитьбой.|3
親友|しんゆう|qadrdon do'st|близкий друг|トムとフランクは[親友]だ。|Tom va Frenk qadrdon do'st.|Том и Франк — закадычные друзья.|3
お辞儀|おじぎ|ta'zim|поклон|彼は先生に[おじぎ]した。|U o'qituvchisiga ta'zim qildi.|Он поклонился учителю.|3
逆らう|さからう|qarshi chiqmoq|противиться, перечить|彼に[逆らう]な。|Unga qarshi chiqma.|Не прекословь ему.|3
論争|ろんそう|bahs, tortishuv|спор, полемика|その問題はいろいろな[論争]を呼んだ。|Bu masala ko'p bahslarga sabab bo'ldi.|Этот вопрос вызвал множество споров.|3
預かる|あずかる|saqlab turmoq (omonat)|брать на хранение|これを[預かって]もらえますか。|Buni saqlab tura olasizmi?|Вы не присмотрите за этим?|3
注目|ちゅうもく|diqqat, e'tibor|внимание|ご[注目]下さい。|Diqqat qiling!|Прошу внимания.|3
同士|どうし|bir-biriga (qarindosh, do'st)|товарищи, между собой|彼と私はいとこ[同士]です。|U bilan men amakivachchamiz.|Мы с ним двоюродные братья.|3
反抗|はんこう|qarshilik, itoatsizlik|сопротивление, бунт|彼は激しく逮捕に[反抗した]。|U hibsga olishga qattiq qarshilik qildi.|Он яростно сопротивлялся аресту.|3
泊める|とめる|tunatmoq, mehmon qilmoq|приютить на ночь|彼はその夜、旅人を[泊めた]。|U o'sha kecha yo'lovchini uyida tunatdi.|Он пустил путника переночевать.|3
礼儀|れいぎ|odob|вежливость, манеры|彼が[礼儀]正しいので、私たちは尊敬している。|U odobli bo'lgani uchun hurmat qilamiz.|Мы уважаем его за хорошие манеры.|3
迷惑|めいわく|noqulaylik, bezovta qilish|беспокойство, неудобство|[迷惑]をおかけして申し訳ありません。|Bezovta qilganim uchun uzr.|Извините за беспокойство.|3
別れ|わかれ|ayriliq|расставание|会うは[別れ]の始め。|Uchrashuv — ayriliqning boshlanishi.|Встреча — начало расставания.|3
辞退|じたい|rad etish (odob bilan)|вежливый отказ|私は彼の夕食の誘いを[辞退した]。|Uning kechki ovqatga taklifini rad etdim.|Я отклонила его предложение поужинать.|3
知り合い|しりあい|tanish|знакомый|私たちは長年の[知り合い]です。|Biz ko'p yillik tanishmiz.|Мы знакомы уже много лет.|2
誓う|ちかう|qasam ichmoq|клясться|トムは二度と遅刻しないと[誓った]。|Tom boshqa kechikmaslikka so'z berdi.|Том поклялся никогда больше не опаздывать.|2
接する|せっする|muomala qilmoq|обходиться, общаться|トムは兄弟のように私に[接して]くれた。|Tom menga aka-ukadek muomala qildi.|Том относился ко мне как к брату.|2
配る|くばる|tarqatmoq|раздавать|僕たちにトランプを[配って]くれ。|Bizga kartani tarqat.|Раздайте нам карты.|2
仲良し|なかよし|inoq, ahil|дружный, приятель|弟は誰とでもすぐ[仲良し]になる。|Ukam har kim bilan darrov inoq bo'lib ketadi.|Мой младший брат может быстро подружиться с кем угодно.|2
回答|かいとう|javob|ответ|有意義な[回答]とは、新たな疑問を生むようなそれである。|Mazmunli javob — yangi savol tug'diradigan javobdir.|Единственные полезные ответы - те, которые поднимают новые вопросы.|2
相互|そうご|o'zaro|взаимный|我々の[相互]理解が必要である。|Bizga o'zaro tushunish kerak.|Наше взаимопонимание здесь просто необходимо.|2
独り言|ひとりごと|o'ziga o'zi gapirish|разговор с собой|彼は「私がそれをする」と[独り言]を言った。|U "men qilaman" deb o'ziga o'zi gapirdi.|Он сказал себе: "Я это сделаю".|2
承る|うけたまわる|tinglamoq, qabul qilmoq (kamtarin)|выслушивать, принимать (скромно)|どんなご意見でもありがたく[承ります]。|Har qanday fikringizni mamnuniyat bilan tinglaymiz.|Любое мнение будет выслушано с благодарностью.|2
口実|こうじつ|bahona|предлог, отговорка|彼は遅刻の[口実]をこしらえた。|U kechikkaniga bahona to'qidi.|Он придумал отговорку, почему опоздал.|2
肯定|こうてい|tasdiqlash|утверждение, подтверждение|私の言葉を誰も[肯定しなかった]。|So'zlarimni hech kim tasdiqlamadi.|Никто не подтвердил моих слов.|2
拝む|おがむ|sig'inmoq|молиться, поклоняться|毎日、[拝んでます]。|Har kuni ibodat qilaman.|Я молюсь каждый день.|2
お先に|おさきに|avval siz; mendan oldin|раньше других, прошу вперёд|[お先に]どうぞ。|Avval siz, marhamat.|После вас.|2
俺|おれ|men (erkakcha)|я (мужск., грубовато)|[俺]の力を見くびるなよ。|Mening kuchimni past baholama.|Не недооценивай мои силы.|1
忠告|ちゅうこく|maslahat, ogohlantirish|совет, предостережение|私は彼に煙草を吸うなと[忠告]した。|Unga chekmaslikni maslahat berdim.|Я посоветовал ему не курить.|1
助け|たすけ|yordam|помощь|子供は大声で[助け]を求めた。|Bola baland ovozda yordam so'radi.|Ребенок громко просил о помощи.|1
同意|どうい|rozilik|согласие|彼女はその結婚に[同意]した。|U bu nikohga rozi bo'ldi.|Она дала согласие на брак.|1
説得|せっとく|ko'ndirish|убеждение, уговоры|彼女は父親を[説得]しようとした。|U otasini ko'ndirmoqchi bo'ldi.|Она попыталась убедить своего отца.|1
助言|じょげん|maslahat|совет|彼は彼女の[助言]を無視した。|U ayolning maslahatiga quloq solmadi.|Он проигнорировал её совет.|1
非難|ひなん|qoralash|осуждение, упрёк|君はなぜ私の息子を[非難]するのか。|Nega o'g'limni qoralaysan?|Почему ты обвиняешь моего сына?|1
名付ける|なづける|nom qo'ymoq|называть, давать имя|私たちはその猫をミミと[名付けた]。|Biz mushukka Mimi deb nom qo'ydik.|Мы назвали кошку Мими.|1
発言|はつげん|gap, fikr bildirish|высказывание|そのような[発言]は君にふさわしくない。|Bunday gap senga yarashmaydi.|Тебе не идет эта фраза.|1
言い訳|いいわけ|bahona, oqlanish|оправдание|彼は[言い訳]を始めた。|U bahona qila boshladi.|Он начал извиняться.|1
侮辱|ぶじょく|haqorat|оскорбление|彼が君の[侮辱]を受けて怒っているのをしらないのか。|Sening haqoratingdan u xafaligini bilmaysanmi?|Ты не знаешь, он обиделся на твои слова?|1
指摘|してき|ko'rsatib o'tish (xatoni)|указание (на ошибку)|彼は彼女に綴りの誤りを[指摘]した。|U qizga imlo xatosini ko'rsatdi.|Он указал ей на орфографические ошибки.|1
拒否|きょひ|rad etish|отказ|私はその質問に答えることを[拒否]する。|O'sha savolga javob berishdan bosh tortaman.|Я отказываюсь отвечать на этот вопрос.|1
沈黙|ちんもく|sukut|молчание|弁舌は銀、[沈黙]は金。|So'zamollik — kumush, sukut — oltin.|Слово — серебро, молчание — золото.|1|Notiqlik — kumush, sukut — oltin
討論|とうろん|munozara|дискуссия, дебаты|私たちは活発な[討論]をした。|Bizda qizg'in munozara bo'ldi.|У нас была оживленная дискуссия.|1
告げる|つげる|bildirmoq, xabar qilmoq|сообщать, объявлять|彼は私に何をすべきか[告げる]立場ではない。|U menga nima qilishni aytadigan mavqeda emas.|Он не в том положении, чтобы говорить мне, что делать.|1
漏らす|もらす|oshkor qilib qo'ymoq|разглашать, проливать|彼は彼女の秘密を彼の友人に[漏らした]。|U qizning sirini do'stiga aytib qo'ydi.|Он выболтал её тайну своим друзьям.|1
妥協|だきょう|murosa|компромисс|私は[妥協]が大嫌いだ。|Men murosani juda yomon ko'raman.|Я ненавижу компромиссы.|1
討議|とうぎ|muhokama|обсуждение|我々はその問題について[討議]した。|Biz bu masalani muhokama qildik.|Мы обсудили проблему.|1
拒絶|きょぜつ|qat'iy rad etish|категорический отказ|彼女は私の申し出を[拒絶した]。|U taklifimni qat'iy rad etdi.|Она отклонила мое предложение.|1
予言|よげん|bashorat|предсказание|彼は雨になると[予言]した。|U yomg'ir yog'adi deb bashorat qildi.|Он предсказал, что будет дождь.|1
間柄|あいだがら|munosabat, aloqa|отношения (между людьми)|彼は彼女と親しい[間柄]にある。|U qiz bilan yaqin munosabatda.|Он с ней в близких отношениях.|1
接触|せっしょく|aloqa, tegish|контакт|彼と[接触]してはいけない。|U bilan aloqa qilma.|Не надо с ним общаться.|1
出くわす|でくわす|duch kelib qolmoq|случайно встретить|彼は道で友人と[出くわした]。|U yo'lda do'stiga duch kelib qoldi.|По дороге он столкнулся с приятелем.|1
承諾|しょうだく|rozilik|согласие|彼はすでに[承諾]していた。|U allaqachon rozi bo'lgan edi.|Он уже согласился.|1
弁解|べんかい|oqlanish|оправдание|その失策には[弁解]の余地がない。|Bu xatoni oqlab bo'lmaydi.|Это непростительная оплошность.|1
異議|いぎ|e'tiroz|возражение|彼の方には[異議]がなかった。|Uning tomonidan e'tiroz bo'lmadi.|На его счёт возражений не было.|1
付け加える|つけくわえる|qo'shimcha qilmoq|добавлять (к сказанному)|何か[付け加えたい]ことはありますか？|Qo'shimcha qiladigan gapingiz bormi?|Вы хотите что-нибудь добавить?|1
干渉|かんしょう|aralashish (birov ishiga)|вмешательство|僕のことに[干渉]しないでくれ。|Mening ishimga aralashma.|Не вмешивайся в мои дела.|1
罵る|ののしる|so'kmoq|ругать, бранить|彼は彼女を[罵った]。|U ayolni so'kdi.|Он на неё ругался.|1
論議|ろんぎ|bahs|обсуждение, спор|[論議]を終えましょう。|Bahsni tugataylik.|Давайте прекратим это спор.|1
唱える|となえる|yoqlab chiqmoq, aytmoq|провозглашать, выступать за|彼は減税を[唱えた]。|U soliqni kamaytirishni yoqlab chiqdi.|Он выступал за снижение налогов.|1
交わる|まじわる|aralashmoq, kesishmoq|общаться, пересекаться|朱に[交われば]赤くなる。|Qozonga yaqin yursang, qorasi yuqar.|С кем поведёшься, от того и наберёшься.|1|Qizil bo'yoqqa aralashsang, qizarasan
会見|かいけん|rasmiy uchrashuv|встреча, интервью|両国の代表団はジュネーブで[会見]した。|Ikki davlat delegatsiyasi Jenevada uchrashdi.|Делегации обеих стран встретились в Женеве.|1
返答|へんとう|javob|ответ|彼の[返答]は簡単で要領を得ていた。|Uning javobi qisqa va aniq edi.|Ответ его был краток и по существу.|1
異論|いろん|boshqacha fikr, e'tiroz|возражение, иное мнение|学生側にはなんの[異論]もなかった。|Talabalar tomonida e'tiroz bo'lmadi.|Со стороны студентов тоже каких-либо возражений не было.|1
お供|おとも|hamrohlik|сопровождение, спутник|喜んで[お供]します。|Bajonidil hamroh bo'laman.|Охотно пойду с Вами.|1
配慮|はいりょ|e'tibor, g'amxo'rlik|внимание, забота|化学物質に敏感な人々への[配慮]がない。|Kimyoviy moddaga sezgir odamlar o'ylanmagan.|Не принимает во внимание людей, чувствительных к химическим веществам.|1
待ち合わせ|まちあわせ|kelishib uchrashish|условленная встреча|どこで[待ち合わせ]しようか。|Qayerda uchrashamiz?|Где мы встречаемся?|1
了解|りょうかい|tushundim, qabul|понимание, «принято»|[了解]しました。|Tushunarli.|Понял.|1
本音|ほんね|asl fikr, dildagi gap|истинные намерения|彼は[本音]を出した。|U dilidagini aytdi.|Он показал свои истинные намерения.|1
急かす|せかす|shoshirmoq|торопить|[急かさないで]。|Meni shoshirma.|Не торопи меня.|1
前置き|まえおき|kirish so'zi|вступление, предисловие|[前置き]はこれくらいにして、本題に入りたいと思います。|Kirish so'zini tugatib, asosiy mavzuga o'tsam.|Я бы хотел закончить вступление и перейти к основной части.|1
尊重|そんちょう|hurmat qilish, qadrlash|уважение (мнения, прав)|私は君の判断を[尊重する]。|Qaroringni hurmat qilaman.|Я уважаю твоё решение.|3
打ち明ける|うちあける|dardini aytmoq|открыться, поделиться|私は彼に心配事を[打ち明けた]。|Unga tashvishimni aytib berdim.|Я поделился с ним своими тревогами.|1
批評|ひひょう|tanqid, taqriz|критика, рецензия|先生は学生たちの作文を[批評した]。|O'qituvchi talabalar inshosini tahlil qildi.|Преподаватель разобрал сочинения студентов.|3
伝達|でんたつ|yetkazish (axborot)|передача (информации)|意思[伝達]は色々な形をとる。|Fikr yetkazish turli shaklda bo'ladi.|Передача мыслей принимает разные формы.|1
合意|ごうい|kelishuv, bitim|соглашение, консенсус|我々はついに[合意]に達した。|Nihoyat kelishuvga erishdik.|Мы наконец пришли к соглашению.|1
譲る|ゆずる|bermoq, yon bermoq|уступать|叔父は私に車を[譲って]くれた。|Amakim menga mashinasini berdi.|Дядя отдал мне свою машину.|3
呼び出す|よびだす|chaqirtirmoq|вызывать|私は事故の現場に[呼び出された]。|Meni avariya joyiga chaqirishdi.|Меня вызвали на место аварии.|2
付き合い|つきあい|muomala, bordi-keldi|общение, отношения|彼は近所[付き合い]がよい。|U qo'shnilari bilan yaxshi muomalada.|Он хорошо ладит с соседями.|3
仲|なか|munosabat|отношения|私は彼とは訪問し合う[仲]だ。|U bilan bordi-keldi qiladigan munosabatdamiz.|Мы с ним ходим друг к другу в гости.|3
交際|こうさい|munosabat, uchrashib yurish|общение, отношения|その男は妻と[交際]し始めた。|O'sha erkak xotini bilan uchrasha boshladi.|Тот мужчина начал встречаться с будущей женой.|3
存じる|ぞんじる|bilmoq (kamtarin)|знать (скромно)|いっこうに[存じません]。|Mutlaqo bilmayman.|Совершенно не знаю.|2
身振り|みぶり|imo-ishora|жест|彼はもう我慢がならないという[身振り]をした。|U ortiq chiday olmasligini imo bilan bildirdi.|Он жестом показал, что больше не вытерпит.|1
申し出る|もうしでる|taklif bilan chiqmoq, arz qilmoq|предлагать, заявлять|彼女は主任に休暇を[申し出た]。|U boshlig'idan ta'til so'radi.|Она попросила у начальника отпуск.|1
話し合い|はなしあい|muhokama, suhbat|обсуждение, переговоры|[話し合い]はちょっと中断した。|Suhbat biroz to'xtab qoldi.|Обсуждение ненадолго прервалось.|2
内緒|ないしょ|sir, yashirincha|секрет, по секрету|彼女は[内緒]で私にその話をした。|U bu gapni menga sir tutib aytdi.|Она рассказала мне это по секрету.|1
愚痴|ぐち|nolish, hasrat|нытьё, жалобы|彼女の[愚痴]は聞き飽きた。|Uning nolishlari jonimga tegdi.|Мне надоело слушать её жалобы.|1
再会|さいかい|qayta uchrashuv|встреча после разлуки|私たちは全く偶然に[再会した]。|Biz mutlaqo tasodifan qayta uchrashdik.|Мы совершенно случайно встретились вновь.|1
祈る|いのる|ibodat qilmoq, tilamoq|молиться, желать|成功を[祈って]います。|Sizga muvaffaqiyat tilayman.|Желаю вам успеха.|4
園児|えんじ|bog'cha bolasi|воспитанник детсада|[園児]たちが公園で遊んでいる。|Bog'cha bolalari bog'da o'ynayapti.|Дети из детсада играют в парке.|2
解消|かいしょう|barham berish, bekor qilish|устранение, снятие|運動でストレスを[解消]する。|Sport bilan stressni yo'qotaman.|Снимаю стресс спортом.|2
既婚者|きこんしゃ|oilali kishi|женатый, замужняя|社員の半分は[既婚者]だ。|Xodimlarning yarmi oilali.|Половина сотрудников семейные.|2
行事|ぎょうじ|tadbir, marosim|мероприятие|学校の[行事]に参加する。|Maktab tadbirida qatnashaman.|Участвую в школьном мероприятии.|2
形式的|けいしきてき|nomigagina, rasman|формальный|[形式的]なあいさつは要らない。|Nomigagina salomlashish kerak emas.|Формальные приветствия ни к чему.|2
豪華|ごうか|hashamatli|роскошный|[豪華]なホテルに泊まった。|Hashamatli mehmonxonada turdim.|Я остановился в роскошном отеле.|2
故人|こじん|marhum|покойный|[故人]の写真を飾る。|Marhumning suratini qo'yamiz.|Ставим фотографию покойного.|2
新年|しんねん|yangi yil|новый год|[新年]おめでとうございます。|Yangi yil muborak bo'lsin.|С Новым годом.|3
ストレス|ストレス|stress|стресс|仕事の[ストレス]がたまる。|Ishdan stress yig'ilib qolyapti.|Накапливается стресс от работы.|2
成人式|せいじんしき|balog'atga yetish marosimi (〜式: marosim)|церемония совершеннолетия|[成人式]に着物を着た。|Balog'at marosimida kimono kiydim.|На церемонию совершеннолетия я надела кимоно.|2
盛大|せいだい|dabdabali|пышный, грандиозный|[盛大]なパーティーが開かれた。|Dabdabali bazm bo'ldi.|Состоялся пышный приём.|2
託児所|たくじしょ|yasli|ясли|子供を[託児所]に預ける。|Bolani yasliga topshiraman.|Отдаю ребёнка в ясли.|2
ためる|ためる|yig'moq, jamg'armoq|копить|旅行のためにお金を[ためる]。|Sayohat uchun pul yig'yapman.|Коплю деньги на поездку.|3
できるだけ|できるだけ|imkon boricha|по возможности|[できるだけ]早く来てください。|Imkon boricha tezroq keling.|Приходите как можно раньше.|4
天国|てんごく|jannat|рай|祖父は[天国]にいる。|Bobom jannatda.|Дедушка в раю.|2
伝統的|でんとうてき|an'anaviy|традиционный|[伝統的]な祭りを見る。|An'anaviy bayramni tomosha qilaman.|Смотрю традиционный праздник.|2
独身者|どくしんしゃ|bo'ydoq, turmush qurmagan|холостяк, незамужняя|[独身者]向けのアパートだ。|Bo'ydoqlar uchun kvartira.|Квартиры для одиноких.|2
眠る|ねむる|uxlamoq|спать|赤ちゃんがすやすや[眠って]いる。|Chaqaloq tinchgina uxlayapti.|Малыш сладко спит.|4
墓参り|はかまいり|qabr ziyorati|посещение могилы|お盆に[墓参り]をする。|Obonda qabr ziyorat qilamiz.|На Обон ходим на могилы предков.|2
花婿|はなむこ|kuyov|жених|[花婿]が緊張している。|Kuyov hayajonda.|Жених волнуется.|2
花嫁|はなよめ|kelin|невеста|[花嫁]は白いドレスを着ていた。|Kelin oq ko'ylakda edi.|Невеста была в белом платье.|2
華やか|はなやか|hashamatli, yorqin|яркий, пышный|[華やか]な衣装で踊る。|Yorqin libosda raqs tushadi.|Танцует в ярком наряде.|2
払い込む|はらいこむ|(pul) o'tkazmoq, to'lamoq|внести (деньги)|銀行で授業料を[払い込んだ]。|Bankda o'qish pulini to'ladim.|Я внёс плату за обучение в банке.|2
ふさわしい|ふさわしい|munosib|подходящий, достойный|場に[ふさわしい]服を選ぶ。|Joyiga munosib kiyim tanlayman.|Выбираю одежду, подходящую случаю.|2
奮闘|ふんとう|astoydil kurashish|упорная борьба, усилия|父は一人で[奮闘]している。|Otam yolg'iz o'zi astoydil kurashyapti.|Отец в одиночку изо всех сил старается.|2
法事|ほうじ|marhumni xotirlash marosimi (buddaviy)|буддийская поминальная служба|祖父の[法事]に親戚が集まった。|Bobom xotirasiga qarindoshlar yig'ildi.|На поминки дедушки собрались родственники.|2
仏|ほとけ|Budda; marhum|Будда; покойный|[仏]の像に手を合わせる。|Budda haykaliga qo'l qovushtiraman.|Складываю ладони перед статуей Будды.|2
未婚者|みこんしゃ|turmush qurmagan|не состоящий в браке|[未婚者]の割合が増えている。|Turmush qurmaganlar ulushi oshyapti.|Доля не состоящих в браке растёт.|2
役目|やくめ|vazifa, burch|обязанность, роль|ごみ出しは私の[役目]だ。|Chiqindini olib chiqish mening vazifam.|Выносить мусор — моя обязанность.|2
幼稚園|ようちえん|bolalar bog'chasi|детский сад|娘は[幼稚園]に通っている。|Qizim bog'chaga boradi.|Дочь ходит в детский сад.|3
地獄|じごく|do'zax|ад|朝の電車は[地獄]のようだ。|Ertalabki poyezd do'zaxning o'zi.|Утренняя электричка — сущий ад.|2
すくすく|すくすく|bo'y cho'zib, sog'lom (o'smoq)|быстро и здоровым (расти)|子供が[すくすく]育つ。|Bola sog'lom o'syapti.|Ребёнок растёт здоровым.|2
申し込み|もうしこみ|ariza, yozilish|заявка|[申し込み]は金曜日までです。|Ariza jumagacha qabul qilinadi.|Заявки принимаются до пятницы.|3
はい|はい|ha|да|[はい]、分かりました。|Ha, tushundim.|Да, понял.|5
いいえ|いいえ|yo'q|нет|[いいえ]、違います。|Yo'q, unday emas.|Нет, это не так.|5
ええ|ええ|ha (yumshoq)|да (мягко)|[ええ]、いいですよ。|Ha, mayli.|Да, хорошо.|5
うん|うん|ha, xo'p|ага, да (разг.)|[うん]、行く。|Ha, boraman.|Ага, пойду.|4
どうぞ|どうぞ|marhamat|пожалуйста (предлагая)|[どうぞ]、入ってください。|Marhamat, kiring.|Пожалуйста, входите.|5
もしもし|もしもし|allo|алло|[もしもし]、田中です。|Allo, bu Tanaka.|Алло, это Танака.|5
ください|ください|bering, iltimos|дайте, пожалуйста|水を[ください]。|Suv bering, iltimos.|Дайте, пожалуйста, воды.|5
失礼|しつれい|odobsizlik; kechirasiz|невежливость; извините|[失礼]ですが、お名前は？|Kechirasiz, ismingiz nima?|Простите, как вас зовут?|4
お礼|おれい|minnatdorchilik, tashakkur|благодарность|先生に[お礼]を言いました。|Ustozga rahmat aytdim.|Я поблагодарил учителя.|4
お祝い|おいわい|tabrik, bayram|поздравление, праздник|結婚の[お祝い]をあげた。|To'y sovg'asi berdim.|Я сделал подарок на свадьбу.|4
お見舞い|おみまい|kasal ko'rish|посещение больного|友達の[お見舞い]に行く。|Kasal do'stimni ko'rgani boraman.|Иду навестить больного друга.|4
お土産|おみやげ|esdalik sovg'a, safar sovg'asi|сувенир из поездки|京都の[お土産]を買った。|Kiotodan sovg'a oldim.|Я купил сувенир в Киото.|4
贈り物|おくりもの|sovg'a, hadya|подарок|母に[贈り物]を送る。|Onamga sovg'a jo'nataman.|Отправляю маме подарок.|4
プレゼント|プレゼント|sovg'a|подарок|誕生日の[プレゼント]をもらった。|Tug'ilgan kunimga sovg'a oldim.|Я получил подарок на день рождения.|4
招待|しょうたい|taklif|приглашение|友達を家に[招待]した。|Do'stimni uyga taklif qildim.|Я пригласил друга домой.|4
遠慮|えんりょ|tortinish, iymanish|стеснение, сдержанность|[遠慮]しないで食べてください。|Tortinmasdan yeng.|Ешьте, не стесняйтесь.|4
挨拶|あいさつ|salomlashish|приветствие|朝、先生に[挨拶]する。|Ertalab ustozga salom beraman.|Утром здороваюсь с учителем.|4
会話|かいわ|suhbat|разговор, беседа|日本語で[会話]をする。|Yaponcha suhbatlashaman.|Беседую по-японски.|4
話|はなし|gap, suhbat, hikoya|разговор, рассказ|先生の[話]を聞く。|Ustozning gapini tinglayman.|Слушаю рассказ учителя.|5
言葉|ことば|so'z, til, nutq|слово, язык|新しい[言葉]を覚える。|Yangi so'z yodlayman.|Учу новое слово.|5
返事|へんじ|javob|ответ|手紙の[返事]を書く。|Xatga javob yozaman.|Пишу ответ на письмо.|4
手紙|てがみ|xat, maktub|письмо|母に[手紙]を書いた。|Onamga xat yozdim.|Я написал письмо маме.|5
葉書|はがき|otkritka, xat kartochkasi|открытка|旅行先から[葉書]を出した。|Safardan otkritka jo'natdim.|Я отправил открытку из поездки.|5
電話|でんわ|telefon|телефон, звонок|後で[電話]します。|Keyin telefon qilaman.|Позвоню позже.|5
名前|なまえ|ism, nom|имя|ここに[名前]を書いてください。|Shu yerga ismingizni yozing.|Напишите здесь имя.|5
友達|ともだち|do'st, o'rtoq|друг|[友達]と映画を見た。|Do'stim bilan kino ko'rdim.|Я посмотрел фильм с другом.|5
パーティー|パーティー|ziyofat, bazm|вечеринка|土曜日に[パーティー]があります。|Shanba kuni bazm bor.|В субботу будет вечеринка.|5
お祭り|おまつり|bayram, festival|фестиваль, праздник|夏に[お祭り]があります。|Yozda bayram bo'ladi.|Летом бывает фестиваль.|4
邪魔|じゃま|xalaqit, to'siq|помеха|仕事の[邪魔]をしないで。|Ishimga xalaqit berma.|Не мешай работать.|4
世話|せわ|g'amxo'rlik, parvarish|забота, уход|犬の[世話]をする。|Itga qarayman.|Ухаживаю за собакой.|4
けんか|けんか|janjal, urish|ссора, драка|弟と[けんか]した。|Ukam bilan urishib qoldim.|Я поссорился с братом.|4
親切|しんせつ|mehribon, xushmuomala|добрый, любезный|駅員は[親切]だった。|Bekat xodimi mehribon ekan.|Работник станции был любезен.|4
丁寧|ていねい|xushmuomala, odobli; puxta|вежливый; тщательный|[丁寧]な言葉で話す。|Odob bilan gapiraman.|Говорю вежливо.|4
承知|しょうち|xabardorlik, rozilik (rasmiy)|согласие; понимать (офиц.)|はい、[承知]しました。|Xo'p bo'ladi, tushundim.|Да, понял вас.|4
拝見|はいけん|ko'rish (kamtarona)|смотреть (скромно)|お手紙を[拝見]しました。|Xatingizni o'qidim.|Я прочёл ваше письмо.|4
ご存じ|ごぞんじ|biladi (hurmat bilan)|знать (вежл.)|田中さんを[ご存じ]ですか。|Janob Tanakani taniysizmi?|Вы знаете господина Танаку?|4
いらっしゃる|いらっしゃる|bo'lmoq, kelmoq, bormoq (hurmat)|быть, приходить, идти (вежл.)|先生は今[いらっしゃいますか]。|Ustoz hozir bormilar?|Учитель сейчас у себя?|4
おっしゃる|おっしゃる|aytmoq (hurmat)|говорить (вежл.)|先生がそう[おっしゃいました]。|Ustoz shunday dedilar.|Так сказал учитель.|4
なさる|なさる|qilmoq (hurmat)|делать (вежл.)|ご注文は何に[なさいますか]。|Nima buyurasiz?|Что будете заказывать?|4
召し上がる|めしあがる|yemoq, ichmoq (hurmat)|есть, пить (вежл.)|どうぞ[召し上がって]ください。|Marhamat, oling.|Угощайтесь, пожалуйста.|4
くださる|くださる|bermoq (hurmat)|давать мне (вежл.)|先生が本を[くださいました]。|Ustoz menga kitob berdilar.|Учитель подарил мне книгу.|4
頂く|いただく|olmoq, yemoq (kamtarona)|получать, есть (скромно)|先生に本を[頂きました]。|Ustozdan kitob oldim.|Я получил книгу от учителя.|4
差し上げる|さしあげる|bermoq (hurmat)|давать (скромно)|お茶を[差し上げましょうか]。|Choy quyib beraymi?|Предложить вам чаю?|4
申す|もうす|aytmoq (kamtar)|говорить, зваться (скромно)|田中と[申します]。|Mening ismim Tanaka.|Меня зовут Танака.|4
申し上げる|もうしあげる|aytmoq (kamtar)|говорить (скромно)|お礼を[申し上げます]。|Minnatdorchilik bildiraman.|Выражаю благодарность.|4
致す|いたす|qilmoq (kamtar)|делать (скромно)|私がお電話[致します]。|O'zim telefon qilaman.|Я сам позвоню.|4
伺う|うかがう|so'ramoq, ziyorat qilmoq (kamtar)|спрашивать, посещать (скромно)|明日お宅に[伺います]。|Ertaga uyingizga boraman.|Завтра я приду к вам.|4
あげる|あげる|bermoq (birovga)|дарить, давать|妹に人形を[あげた]。|Singlimga qo'g'irchoq berdim.|Я подарил сестре куклу.|4
くれる|くれる|bermoq (menga)|давать мне|友達が本を[くれた]。|Do'stim menga kitob berdi.|Друг дал мне книгу.|4
もらう|もらう|olmoq (birovdan)|получать|父から時計を[もらった]。|Otamdan soat oldim.|Я получил часы от отца.|4
褒める|ほめる|maqtamoq|хвалить|先生が私を[褒めた]。|Ustoz meni maqtadi.|Учитель похвалил меня.|4
叱る|しかる|urishmoq, koyimoq|ругать|母が弟を[叱った]。|Onam ukamni koyidi.|Мама отругала брата.|4
いじめる|いじめる|xo'rlamoq, azob bermoq|обижать, травить|動物を[いじめないで]。|Hayvonlarga ozor berma.|Не обижай животных.|4
手伝う|てつだう|yordam bermoq, ko'maklashmoq|помогать|母の仕事を[手伝う]。|Onamga ishida yordam beraman.|Помогаю маме в работе.|4
呼ぶ|よぶ|chaqirmoq|звать, вызывать|タクシーを[呼んで]ください。|Taksi chaqiring.|Вызовите такси.|5
会う|あう|uchrashmoq, ko'rishmoq|встречаться|駅で友達に[会う]。|Bekatda do'stim bilan uchrashaman.|Встречаюсь с другом на станции.|5
頼む|たのむ|iltimos qilmoq, so'ramoq|просить, заказывать|友達に仕事を[頼んだ]。|Do'stimdan ishni iltimos qildim.|Я попросил друга о работе.|5
知らせる|しらせる|xabar bermoq|сообщать|結果を電話で[知らせます]。|Natijani telefonda aytaman.|Сообщу результат по телефону.|4
尋ねる|たずねる|so'ramoq|спрашивать|道を[尋ねる]。|Yo'l so'rayman.|Спрашиваю дорогу.|4
訪ねる|たずねる|ziyorat qilmoq, yo'qlab bormoq|навещать|先生の家を[訪ねた]。|Ustozning uyiga bordim.|Я навестил учителя дома.|4
迎える|むかえる|kutib olmoq|встречать|空港で父を[迎える]。|Aeroportda otamni kutib olaman.|Встречаю отца в аэропорту.|4
別れる|わかれる|ajralmoq, xayrlashmoq|расставаться|駅で友達と[別れた]。|Bekatda do'stim bilan xayrlashdim.|Мы с другом расстались на станции.|4
答える|こたえる|javob bermoq|отвечать|質問に[答えて]ください。|Savolga javob bering.|Ответьте на вопрос.|5
話す|はなす|gapirmoq, so'zlamoq|говорить|日本語を[話します]。|Yaponcha gapiraman.|Говорю по-японски.|5
言う|いう|aytmoq, demoq|говорить, сказать|もう一度[言って]ください。|Yana bir marta ayting.|Скажите ещё раз.|5
ありがとう|ありがとう|rahmat|спасибо|手伝ってくれて[ありがとう]。|Yordam berganing uchun rahmat.|Спасибо, что помог.|5
すみません|すみません|kechirasiz|извините; простите|[すみません]、駅はどこですか。|Kechirasiz, bekat qayerda?|Извините, где станция?|5
ごめんなさい|ごめんなさい|uzr, kechiring|простите меня|遅れて[ごめんなさい]。|Kechikkanim uchun uzr.|Простите, что опоздал.|5
おはようございます|おはようございます|xayrli tong|доброе утро|先生、[おはようございます]。|Ustoz, xayrli tong.|Доброе утро, учитель.|5
こんにちは|こんにちは|salom, xayrli kun|добрый день|皆さん、[こんにちは]。|Hammaga salom.|Всем добрый день.|5
こんばんは|こんばんは|xayrli kech|добрый вечер|田中さん、[こんばんは]。|Janob Tanaka, xayrli kech.|Добрый вечер, господин Танака.|5
さようなら|さようなら|xayr|до свидания|先生、[さようなら]。|Xayr, ustoz.|До свидания, учитель.|5
おやすみなさい|おやすみなさい|xayrli tun|спокойной ночи|もう寝ます。[おやすみなさい]。|Endi yotaman. Xayrli tun.|Я ложусь. Спокойной ночи.|5
はじめまして|はじめまして|tanishganimdan xursandman|приятно познакомиться|[はじめまして]、アリです。|Tanishganimdan xursandman, ismim Ali.|Приятно познакомиться, я Али.|5
お願いします|おねがいします|iltimos|пожалуйста (просьба)|コーヒーを[お願いします]。|Qahva bering, iltimos.|Кофе, пожалуйста.|5
いただきます|いただきます|ovqat oldidan aytiladi (yoqimli ishtaha)|приятного аппетита (перед едой)|[いただきます]と言って食べる。|«Itadakimasu» deb ovqatlanaman.|Говорю «итадакимас» и ем.|5
ごちそうさま|ごちそうさま|ovqatdan keyingi rahmat|спасибо за еду|[ごちそうさま]、おいしかったです。|Rahmat, juda mazali bo'ldi.|Спасибо, было очень вкусно.|5
ご覧になる|ごらんになる|ko'rmoq (hurmat bilan)|смотреть (вежл.)|この写真を[ご覧になりますか]。|Bu suratni ko'rasizmi?|Хотите посмотреть это фото?|4
おいでになる|おいでになる|kelmoq, bo'lmoq (hurmat bilan)|приходить, быть (вежл.)|社長が[おいでになりました]。|Direktor keldilar.|Пришёл директор.|4
# Sog'liq
症状|しょうじょう|kasallik alomati|симптом|どんな[症状]がありますか。|Qanday alomatlar bor?|Какие у вас симптомы?|3
診察|しんさつ|shifokor ko'rigi|осмотр врача|病院で[診察]を受けた。|Kasalxonada ko'rikdan o'tdim.|Я прошёл осмотр в больнице.|3
治療|ちりょう|davolash|лечение|虫歯の[治療]は痛かった。|Tishni davolatish og'riqli bo'ldi.|Лечить кариес было больно.|3
手術|しゅじゅつ|jarrohlik operatsiyasi|операция|父は先週、足の[手術]をした。|Otam o'tgan hafta oyog'ini operatsiya qildirdi.|На прошлой неделе отцу сделали операцию на ноге.|3
健康|けんこう|sog'liq|здоровье|[健康]のために毎朝走っている。|Sog'liq uchun har kuni ertalab yuguraman.|Ради здоровья я бегаю каждое утро.|3
疲れ|つかれ|charchoq|усталость|温泉に入ると[疲れ]が取れる。|Issiq buloqqa tushsang, charchoq chiqadi.|Купание в горячем источнике снимает усталость.|3
睡眠|すいみん|uyqu|сон|[睡眠]不足で頭が痛い。|Uyqusizlikdan boshim og'riyapti.|От недосыпа болит голова.|3
栄養|えいよう|ozuqaviy moddalar|питание, питательные вещества|野菜は[栄養]がたくさんある。|Sabzavotda foydali moddalar ko'p.|В овощах много питательных веществ.|3
予防|よぼう|oldini olish|профилактика|風邪の[予防]には手洗いが大切だ。|Shamollashning oldini olishda qo'l yuvish muhim.|Для профилактики простуды важно мыть руки.|3
薬局|やっきょく|dorixona|аптека|[薬局]で薬をもらって帰った。|Dorixonadan dori olib uyga qaytdim.|Я получил лекарство в аптеке и пошёл домой.|2
怪我|けが|jarohat|травма, рана|サッカーで足を[怪我]した。|Futbolda oyog'imni jarohatladim.|Я повредил ногу, играя в футбол.|4
入院|にゅういん|kasalxonaga yotish|госпитализация|祖母は一か月[入院]していた。|Buvim bir oy kasalxonada yotdi.|Бабушка месяц лежала в больнице.|4
吐き気|はきけ|ko'ngil aynishi|тошнота|朝から[吐き気]がして、何も食べられない。|Ertalabdan ko'nglim aynib, hech narsa yeya olmayapman.|С утра тошнит, ничего не могу есть.|2
回復|かいふく|tuzalish, tiklanish|выздоровление, восстановление|一週間休んで、体力が[回復]した。|Bir hafta dam olib, kuchim tiklandi.|Я отдохнул неделю и восстановил силы.|3
検査|けんさ|tekshiruv, tahlil|обследование, проверка|血液[検査]の結果は来週分かる。|Qon tahlili natijasi kelasi hafta ma'lum bo'ladi.|Результат анализа крови будет известен на следующей неделе.|3
死|し|o'lim|смерть|彼の[死]は無駄ではなかった。|Uning o'limi behuda ketmadi.|Его смерть была не напрасна.|3
患者|かんじゃ|bemor|пациент|[患者]は今や危機を脱した。|Bemor endi xavfdan xoli.|Теперь пациент вне опасности.|3
命|いのち|jon, umr|жизнь|幻想の[命]は短い。|Xomxayolning umri qisqa.|Иллюзии не живут долго.|3
効く|きく|ta'sir qilmoq, foyda bermoq|действовать (о лекарстве)|この薬は風邪に[効きます]。|Bu dori shamollashga foyda qiladi.|Это лекарство хорошо при простуде.|3
胸|むね|ko'krak|грудь|少年は小犬を[胸]に抱き締めた。|Bola kuchukchani bag'riga bosdi.|Мальчик прижимал щенка к груди.|3
痛み|いたみ|og'riq|боль|ここに急性の[痛み]があります。|Bu yerimda o'tkir og'riq bor.|У меня тут острая боль.|3
癌|がん|saraton|рак|叔父の死因は[癌]だったそうです。|Amakim saratondan vafot etgan ekan.|Я слышал, что мой дядя умер от рака.|3
肩|かた|yelka|плечо|父は私の[肩]に手を置いた。|Otam yelkamga qo'lini qo'ydi.|Отец положил руку на моё плечо.|3
身|み|tana, o'zi|тело, сам|彼女の親切が[身]にしみた。|Uning mehribonligi qalbimga yetib bordi.|Её доброта тронула меня до глубины души.|3|Uning mehribonligi badanimga singdi
体重|たいじゅう|vazn|вес (тела)|先週また[体重]が５ポンド増えた。|O'tgan hafta yana besh funt semirdim.|На прошлой неделе я снова набрала 5 фунтов.|3
頭痛|ずつう|bosh og'rig'i|головная боль|[頭痛]に効く薬はありますか。|Bosh og'rig'iga dori bormi?|У вас есть лекарство от головной боли?|3
記憶|きおく|xotira|память|彼女は交通事故で[記憶]を失った。|U avariyada xotirasini yo'qotdi.|Она потеряла память в автокатастрофе.|3
額|ひたい|peshona|лоб|彼は私の[額]にキスをした。|U peshonamdan o'pdi.|Он поцеловал меня в лоб.|3
医師|いし|shifokor|врач|[医師]の言葉はその患者を安心させた。|Shifokorning so'zlari bemorni tinchlantirdi.|Слова доктора успокоили пациента.|3
生命|せいめい|hayot, jon|жизнь|水は[生命]に必要不可欠です。|Suv hayot uchun zarur.|Вода необходима для жизни.|3
傷|きず|yara|рана|[傷]が化膿しました。|Yara yiringladi.|Рана нагноилась.|3
頬|ほお|yuz, yonoq|щека|涙が彼女の[頬]を流れ落ちた。|Yonog'idan yosh oqdi.|Слёзы текли у неё по щекам.|3
骨|ほね|suyak|кость|[骨]がたくさんある魚は嫌いだ。|Suyagi ko'p baliqni yoqtirmayman.|Не люблю костлявую рыбу.|3
息|いき|nafas|дыхание|[息]を止めて鼻をつまみなさい。|Nafasingizni tutib, burningizni qising.|Задержи дыхание и зажми нос.|3
震える|ふるえる|titramoq|дрожать|彼女は寒さに[震えた]。|U sovuqdan titradi.|Она дрожала от холода.|3
心臓|しんぞう|yurak|сердце|[心臓]が興奮でどきどきしていた。|Hayajondan yuragim gupirardi.|Мое сердце громко стучало от волнения.|3
吐く|はく|qusmoq|рвать, тошнить|[吐いて]しまいました。|Qusib yubordim.|Меня вырвало.|3
胃|い|oshqozon|желудок|[胃]がむかむかする。|Oshqozonim bezovta.|Меня подташнивает.|3
肌|はだ|teri|кожа|[肌]がだんだん健康な色になった。|Terim asta-sekin sog'lom tusga kirdi.|Кожа постепенно приобрела здоровый цвет.|3
毒|どく|zahar|яд|ある人の食べ物が別の人には[毒]。|Biriga ovqat, boshqasiga zahar.|Что одному еда, другому - яд.|3
汗|あせ|ter|пот|額から[汗]がぼたぼた落ちていた。|Peshonasidan ter tomchilardi.|Со лба капал пот.|3
食欲|しょくよく|ishtaha|аппетит|今朝はとても[食欲]がありました。|Bugun ertalab ishtaham juda yaxshi edi.|У меня хороший аппетит с утра.|3
苦痛|くつう|azob, og'riq|боль, мучение|彼は[苦痛]のあまり声を上げた。|U og'riqdan ovoz chiqarib yubordi.|Он закричал от боли.|3
身長|しんちょう|bo'y|рост (человека)|私は彼女とほぼ同じ[身長]です。|Bo'yim unikiga deyarli teng.|Мы с ней почти одного роста.|3
感覚|かんかく|sezgi, tuyg'u|чувство, ощущение|あなたは方向[感覚]が鋭い。|Sizning yo'nalish sezgingiz o'tkir.|У тебя острое чувство направления.|3
舌|した|til (a'zo)|язык (орган)|トムは[舌]が肥えている。|Tomning didi nozik (ta'mga).|Том разборчив в еде.|3
皮|かわ|teri, po'st|кожа, шкура, кожура|あいつは羊の[皮]をかぶったおおかみだ。|U qo'y terisini yopingan bo'ri.|Он волк в овечьей шкуре.|3
見舞い|みまい|bemorni ko'rgani borish|посещение больного|友人を[見舞い]に行く所です。|Do'stimni ko'rgani ketyapman.|Я как раз иду навестить больного друга.|3
咳|せき|yo'tal|кашель|[咳]、くしゃみ、あくびをする時は口を手で隠しなさい。|Yo'talganda va aksirganda og'zingizni qo'lingiz bilan yoping.|Прикрывай рот, когда кашляешь, чихаешь или зеваешь.|3
虫歯|むしば|kariyes, chirigan tish|кариес|[虫歯]はよく痛む。|Chirigan tish tez-tez og'riydi.|Кариозные зубы часто болят.|3
体温|たいおん|tana harorati|температура тела|[体温]を計ってみましたが、平熱でした。|Haroratimni o'lchadim, me'yorda ekan.|Я измерил температуру, но она оказалась нормальной.|3
神経|しんけい|asab|нервы|いつも[神経]が高ぶっています。|Asabim doim taranglashgan.|Я всегда очень нервный.|3
裸|はだか|yalang'och|голый|まもなく木々は[裸]になるだろう。|Tez orada daraxtlar yalang'och bo'ladi.|Скоро деревья станут голыми.|3
呼吸|こきゅう|nafas olish; maromini topish|дыхание; сноровка|ついに剣道の[呼吸]をつかんだ。|Nihoyat kendoning maromini topdim.|Наконец я ухватил суть кэндо.|3
骨折|こっせつ|suyak sinishi|перелом|彼は左腕を[骨折]した。|Uning chap qo'li sindi.|Он сломал левую руку.|3
全身|ぜんしん|butun badan|всё тело|彼女は[全身]ずぶぬれだった。|Uning usti-boshi shalabbo edi.|Она промокла до нитки.|3
診る|みる|(shifokor) ko'rmoq|осматривать (о враче)|症状が悪くなったら医者に[診て]もらった方がいいよ。|Ahvoling yomonlashsa, shifokorga ko'ringan ma'qul.|Если симптомы ухудшатся, лучше обратись к врачу.|3
生理|せいり|fiziologiya; hayz|физиология; менструация|[生理]は規則正しくあります。|Hayz muntazam keladi.|У меня регулярные месячные.|3
生やす|はやす|o'stirmoq (soch, soqol)|отращивать|彼は休暇中にあごひげを[生やした]。|U ta'tilda soqol o'stirdi.|На каникулах он отпустил бороду.|3
視覚|しかく|ko'rish sezgisi|зрение|[視覚]は五感の１つである。|Ko'rish — besh sezgidan biri.|Зрение — одно из пяти чувств.|3
渇く|かわく|chanqamoq|пересыхать, хотеть пить|お腹が空いたし、のども[渇いた]。|Ochman, chanqadim ham.|Я хочу есть и пить.|3
足元|あしもと|oyoq osti|под ногами|酒を飲みすぎて[足もと]がふらついた。|Ko'p ichib, oyog'i chalishib qoldi.|Я перебрал спиртного и плохо держался на ногах.|2
唇|くちびる|lab|губа|[唇]にヘルペスができています。|Labimga uchuq toshgan.|У меня простуда на губе.|2
動作|どうさ|harakat (tana)|движение|彼は[動作]がはやい。|Uning harakatlari tez.|Он действует быстро.|2
皮膚|ひふ|teri|кожа|人の[皮膚]は温度の変化に対して非常に敏感である。|Inson terisi harorat o'zgarishiga juda sezgir.|Кожа человека очень чувствительна к колебаниям температуры.|2
死体|したい|jasad|труп|熊は[死体]には触れないものだ。|Ayiq o'likka tegmaydi.|Медведь не прикоснется к трупу.|2
休養|きゅうよう|dam olish, kuch yig'ish|отдых, восстановление|風邪をひいたら、たくさん[休養]を取りなさい。|Shamollasang, ko'p dam ol.|Если вы простыли, вы должны хорошо подлечиться.|2
血圧|けつあつ|qon bosimi|кровяное давление|[血圧]は健康のバロメーターとして重要である。|Qon bosimi sog'liqning muhim ko'rsatkichi.|Кровяное давление важно как барометр здоровья.|2
親指|おやゆび|bosh barmoq|большой палец|彼は過って[親指]を金槌で打ち付けた。|U bexosdan bosh barmog'iga bolg'a urib oldi.|Он нечаянно ударил молотком по большому пальцу.|2
看病|かんびょう|bemorga qarash|уход за больным|彼女は病気の子供を徹夜で[看病]した。|U kasal bolasiga tuni bilan qaradi.|Она всю ночь дежурила у постели больного ребенка.|2
循環|じゅんかん|aylanish (qon)|циркуляция|きついバンドは血液の[循環]を妨げる。|Qattiq bog'ich qon aylanishiga xalaqit beradi.|Тугой ремень мешает кровообращению.|2
小指|こゆび|jimjiloq|мизинец|[小指]がはれました。|Jimjilog'im shishib ketdi.|Мой мизинец опух.|2
美容|びよう|go'zallik parvarishi|красота, уход за собой|間食は[美容]に悪い。|Ovqat orasida yeyish go'zallikka zarar.|Перекусы вредны для фигуры.|2
伝染|でんせん|yuqish (kasallik)|заражение|風邪は[伝染する]。|Shamollash yuqadi.|Простуда заразна.|2
空腹|くうふく|ochlik|голод|[空腹に]まずいものなし。|Och qoringa hamma narsa shirin.|Голод — лучший повар.|1|Och qoringa mazasiz narsa yo'q
負傷|ふしょう|yaralanish|ранение|彼は戦争で[負傷]した。|U urushda yaralandi.|Он был ранен на войне.|1
敏感|びんかん|sezgir|чувствительный|私は寒さに[敏感]だ。|Men sovuqqa sezgirman.|Я очень чувствителен к холоду.|1
悪化|あっか|yomonlashish|ухудшение|彼女の容態は昨日[悪化]した。|Uning ahvoli kecha yomonlashdi.|Её состояние вчера ухудшилось.|1
治まる|おさまる|bosilmoq, tinchimoq|утихать|胃の痛みが[治まった]。|Oshqozon og'rig'i bosildi.|Боль в животе прошла.|1
覚え|おぼえ|eslash, xotira|память, воспоминание|それに同意した[覚え]はないよ。|Bunga rozi bo'lganimni eslamayman.|Не помню, чтобы я на это соглашался.|1
妊娠|にんしん|homiladorlik|беременность|[妊娠]の検査をしましょう。|Homiladorlikni tekshirib ko'raylik.|Давай сделаем тест на беременность.|1
体力|たいりょく|jismoniy kuch|физическая сила|彼の[体力]は弱まりつつある。|Uning kuchi ketib boryapti.|Его сила слабеет.|1
正常|せいじょう|me'yorida|нормальный|血液検査結果は[正常]です。|Qon tahlili natijasi me'yorida.|Анализ крови в норме.|1
尿|にょう|siydik|моча|[尿]の色がピンクです。|Siydigim rangi pushti.|Моя моча розового цвета.|1
乳|ちち|sut, ko'krak|молоко, грудь|うちの牛は全く[乳]が出ない。|Sigirimiz umuman sut bermaydi.|Наша корова совсем не дает молока.|1
出産|しゅっさん|tug'ruq|роды|私は彼に、男子[出産]のお祝いを述べた。|Uni o'g'il ko'rgani bilan tabrikladim.|Я поздравил его с рождением сына.|1
老ける|ふける|qarimoq|стареть|彼は[老けて]見える。|U yoshidan katta ko'rinadi.|Он выглядит старым.|1
介護|かいご|parvarish (keksa, bemor)|уход (за больным, пожилым)|彼らは手の空いた時間の一部を病人の[介護]にあてている。|Ular bo'sh vaqtining bir qismini bemor parvarishiga sarflaydi.|Часть своего свободного времени они посвящают заботе о больных людях.|1
疲労|ひろう|charchoq|утомление|[疲労]が彼の健康をむしばんでいる。|Charchoq uning sog'lig'ini yemiryapti.|Усталость подтачивает его здоровье.|1
細菌|さいきん|bakteriya|бактерия|私の知る限り、この化学薬品は[細菌]の繁殖を防ぐだろう。|Bilishimcha, bu modda bakteriya ko'payishini to'xtatadi.|Насколько мне известно, это химическое вещество препятствует размножению микробов.|1
ふらふら|ふらふら|gandiraklab|шатаясь, бесцельно|夫の死後私はゾンビのように[ふらふら]歩き回っていた。|Erim o'lgach, zombidek kezib yurdim.|После смерти мужа я хожу как зомби.|1
増進|ぞうしん|oshirish, mustahkamlash|улучшение, укрепление|新鮮な野菜は健康を[増進]する。|Yangi sabzavot sog'liqni mustahkamlaydi.|Свежие овощи укрепляют здоровье.|1
目付き|めつき|qarash, nigoh|взгляд, выражение глаз|私は彼の[目つき]で嘘を言っていることがわかった。|Ko'zidan yolg'on gapirayotganini bildim.|По выражению его глаз я понял, что он врёт.|1
体格|たいかく|gavda, qomat|телосложение|彼は立派な[体格]をしている。|Uning qomati kelishgan.|У него великолепное телосложение.|1
唾|つば|tupuk|слюна|吐いた[唾]は飲めぬ。|Tuflagan tupukni qayta yutib bo'lmaydi.|Слово не воробей: вылетит - не поймаешь.|1
発作|ほっさ|xuruj, tutqanoq|приступ|喘息の[発作]が起きました。|Astma xuruji tutdi.|У меня случился приступ астмы.|1
病む|やむ|kasal bo'lmoq|болеть|彼女は痛風を[病んでいる]。|U podagra bilan og'rigan.|Она страдает подагрой.|1
左利き|ひだりきき|chapaqay|левша|僕は[左利き]です。|Men chapaqayman.|Я левша.|1
聴診器|ちょうしんき|stetoskop|стетоскоп|医者は患者の胸に[聴診器]を当てた。|Shifokor bemorning ko'kragiga stetoskop qo'ydi.|Врач приложил стетоскоп к груди пациента.|1
味覚|みかく|ta'm sezgisi|вкусовые ощущения|風邪で彼の[味覚]は鈍くなっていた。|Shamollashdan uning ta'm sezgisi pasaygan edi.|Из-за простуды его вкус притупился.|1
罹る|かかる|(kasallikka) chalinmoq|заболеть (чем-л.)|食中毒に[罹った]ことはありますか。|Ovqatdan zaharlanganmisiz?|У вас когда-нибудь было пищевое отравление?|3
意識|いしき|ong; his qilish|сознание; осознание|彼は彼女の存在を[意識した]。|U qizning borligini sezib turardi.|Он ощущал её присутствие.|3
膝|ひざ|tizza|колено|赤ん坊を[膝]の上であやした。|Chaqaloqni tizzamda o'ynatdim.|Я забавлял малыша у себя на коленях.|3
髪の毛|かみのけ|soch|волосы|どこで[髪の毛]を切ったの。|Sochingni qayerda oldirding?|Где ты подстригся?|3
害|がい|zarar|вред|ワインは本来[害]にならない。|Vino aslida zarar emas.|Вино само по себе не вредно.|3
脇|わき|qo'ltiq, yon|подмышка, бок|彼がブリーフケースを[脇]に抱えてやってくるのが見えた。|Uning portfelini qo'ltiqlab kelayotganini ko'rdim.|Я увидел, как он идёт с портфелем под мышкой.|3
腰|こし|bel|поясница|[腰]に持病があります。|Belimda eski og'riq bor.|У меня хроническая болезнь поясницы.|3
腹|はら|qorin|живот|あの人は口と[腹]が反対だ。|U odamning tili boshqa, dili boshqa.|У того человека на языке одно, а на уме другое.|3|U odamning og'zi va qorni bir-biriga teskari
刺激|しげき|qo'zg'atuvchi, turtki|стимул, раздражение|光が[刺激]となって花が咲く。|Yorug'lik turtki bo'lib gul ochiladi.|Цветы распускаются под воздействием света.|3
死亡|しぼう|vafot etish (rasmiy)|смерть (офиц.)|彼の妻はその事故で[死亡した]。|Uning xotini o'sha avariyada vafot etdi.|Его жена погибла в той аварии.|3
飢える|うえる|och qolmoq|голодать|彼は[飢えた]者に食を与えた。|U ochlarga ovqat berdi.|Он дал еду голодным.|2
筋肉|きんにく|mushak|мышцы|水泳は[筋肉]を発達させる。|Suzish mushaklarni rivojlantiradi.|Плавание развивает мышцы.|3
火傷|やけど|kuyish|ожог|[火傷]した子は火を怖がる。|Kuygan bola olovdan qo'rqadi.|Обжёгшийся ребёнок боится огня.|2
肉体|にくたい|jism, tana|плоть, тело|[肉体]は滅んでいく。|Tana o'tkinchi.|Плоть тленна.|1
肘|ひじ|tirsak|локоть|彼女は私の[肘]をちょっと押した。|U tirsagimni sal turtdi.|Она слегка толкнула меня в локоть.|2
休息|きゅうそく|dam olish|отдых|[休息]をとったほうがいいよ。|Dam olganingiz ma'qul.|Тебе лучше отдохнуть.|3
青白い|あおじろい|rangi oqargan, zahil|бледный|顔が[青白い]けど、大丈夫？|Rangingiz oqarib ketibdi, yaxshimisiz?|Ты бледный, всё в порядке?|2
あくび|あくび|esnash|зевота|会議中に[あくび]が出た。|Majlis paytida esnab yubordim.|На совещании я зевнул.|2
インフルエンザ|インフルエンザ|gripp|грипп|[インフルエンザ]がはやっている。|Gripp tarqalgan.|Ходит грипп.|2
ウイルス|ウイルス|virus|вирус|パソコンが[ウイルス]に感染した。|Kompyuterga virus tushdi.|Компьютер заразился вирусом.|2
衛生的|えいせいてき|toza, gigiyenik|гигиеничный|[衛生的]な台所で料理する。|Toza oshxonada ovqat pishiraman.|Готовлю на чистой кухне.|2
かみそり|かみそり|ustara|бритва|[かみそり]でひげをそる。|Ustara bilan soqol olaman.|Бреюсь бритвой.|2
くし|くし|taroq|расчёска|[くし]で髪をとかす。|Taroq bilan soch tarayman.|Расчёсываю волосы расчёской.|2
くしゃみ|くしゃみ|aksirish|чихание|[くしゃみ]が止まらない。|Aksirishim to'xtamayapti.|Не могу перестать чихать.|2
外科|げか|jarrohlik|хирургия|けがをして[外科]に行った。|Yaralanib jarrohga bordim.|Я поранился и пошёл к хирургу.|2
しびれる|しびれる|uvishmoq|неметь, затекать|正座で足が[しびれた]。|Tiz cho'kib o'tirib oyog'im uvishdi.|От сидения на коленях затекли ноги.|2
しゃがむ|しゃがむ|cho'nqaymoq|присесть на корточки|[しゃがんで]花を見る。|Cho'nqayib gulga qarayman.|Присев, смотрю на цветок.|2
しゃっくり|しゃっくり|hiqichoq|икота|[しゃっくり]が止まらない。|Hiqichog'im to'xtamayapti.|Икота не проходит.|2
消毒|しょうどく|dezinfeksiya|дезинфекция|傷を[消毒]する。|Yarani dezinfeksiya qilaman.|Дезинфицирую рану.|2
白髪|しらが|oq soch|седина|父は[白髪]が増えた。|Otamning oq sochi ko'paydi.|У отца прибавилось седины.|2
診断|しんだん|tashxis|диагноз|医者に風邪と[診断]された。|Shifokor shamollash deb tashxis qo'ydi.|Врач поставил диагноз «простуда».|2
睡眠不足|すいみんぶそく|uyqu yetishmasligi (〜不足: yetishmaslik)|недосып|[睡眠不足]で頭が痛い。|Uyquga to'ymay boshim og'riyapti.|От недосыпа болит голова.|2
せき|せき|yo'tal|кашель|風邪で[せき]が出る。|Shamollab yo'talyapman.|От простуды кашляю.|3
そる|そる|(soqol) olmoq|брить|毎朝ひげを[そる]。|Har kuni ertalab soqol olaman.|Каждое утро бреюсь.|2
とかす|とかす|(soch) taramoq|расчёсывать|髪を[とかして]出かける。|Sochimni tarab chiqaman.|Причёсываюсь и выхожу.|2
内科|ないか|terapiya, ichki kasalliklar|терапия|おなかが痛くて[内科]へ行った。|Qornim og'rib terapevtga bordim.|Заболел живот, и я пошёл к терапевту.|2
ねじる|ねじる|buramoq; qayirmoq|скручивать; вывихнуть|ふたを[ねじって]開ける。|Qopqoqni burab ochaman.|Открываю крышку, поворачивая.|2
寝不足|ねぶそく|uyquga to'ymaslik|недосып|今日は[寝不足]で眠い。|Uyquga to'ymadim, bugun mudrayapman.|Сегодня не выспался и хочу спать.|2
はう|はう|emaklamoq|ползать|赤ちゃんが床を[はって]いる。|Chaqaloq polda emaklayapti.|Малыш ползает по полу.|2
ひげ|ひげ|soqol-mo'ylov|усы, борода|父は[ひげ]を生やしている。|Otam soqol qo'ygan.|Отец носит бороду.|4
ひねる|ひねる|buramoq; qayirib olmoq|повернуть; подвернуть|足首を[ひねって]しまった。|To'pig'imni qayirib oldim.|Я подвернул лодыжку.|2
不規則|ふきそく|tartibsiz|нерегулярный|[不規則]な生活は体に悪い。|Tartibsiz hayot sog'liqqa zarar.|Беспорядочная жизнь вредна для здоровья.|2
ブラシ|ブラシ|cho'tka|щётка|[ブラシ]で髪をとかす。|Cho'tka bilan soch tarayman.|Расчёсываю волосы щёткой.|2
平均気温|へいきんきおん|o'rtacha harorat (平均〜: o'rtacha)|средняя температура|今月の[平均気温]は五度だ。|Bu oy o'rtacha harorat besh daraja.|Средняя температура месяца пять градусов.|2
平均寿命|へいきんじゅみょう|o'rtacha umr|средняя продолжительность жизни|日本人の[平均寿命]は長い。|Yaponlarning o'rtacha umri uzun.|Средняя продолжительность жизни японцев велика.|2
包帯|ほうたい|bint|бинт|けがした手に[包帯]を巻く。|Yaralangan qo'lga bint o'rayman.|Бинтую раненую руку.|2
もむ|もむ|uqalamoq|разминать, массировать|父の肩を[もんだ]。|Otamning yelkasini uqaladim.|Я размял отцу плечи.|2
体|からだ|tana, badan, gavda|тело, здоровье|[体]に気をつけてください。|Sog'lig'ingizni asrang.|Берегите здоровье.|5
頭|あたま|bosh, kalla|голова|[頭]が痛いです。|Boshim og'riyapti.|Болит голова.|5
顔|かお|yuz, bet|лицо|朝、[顔]を洗う。|Ertalab yuzimni yuvaman.|Утром умываюсь.|5
目|め|ko'z|глаз|[目]が疲れた。|Ko'zim charchadi.|Глаза устали.|5
耳|みみ|quloq|ухо|祖父は[耳]が遠い。|Bobomning qulog'i og'ir.|Дедушка плохо слышит.|5
鼻|はな|burun|нос|象は[鼻]が長い。|Filning xartumi uzun.|У слона длинный нос.|5
口|くち|og'iz|рот|[口]を開けてください。|Og'zingizni oching.|Откройте рот.|5
歯|は|tish|зуб|[歯]が痛い。|Tishim og'riyapti.|Болит зуб.|5
手|て|qo'l|рука, кисть|[手]を上げてください。|Qo'lingizni ko'taring.|Поднимите руку.|5
足|あし|oyoq|нога|[足]が長いですね。|Oyog'ingiz uzun ekan.|У вас длинные ноги.|5
お腹|おなか|qorin|живот|[お腹]がすきました。|Qornim ochdi.|Я проголодался.|5
背|せ|bo'y; orqa|рост; спина|兄は[背]が高い。|Akam baland bo'yli.|Брат высокий.|5
声|こえ|ovoz (odam, jonivor)|голос|大きい[声]で話す。|Baland ovozda gapiraman.|Говорю громко.|5
病気|びょうき|kasallik, kasal|болезнь|[病気]で学校を休んだ。|Kasallik tufayli maktabga bormadim.|Я пропустил школу из-за болезни.|5
風邪|かぜ|shamollash|простуда|[風邪]を引きました。|Shamollab qoldim.|Я простудился.|5
薬|くすり|dori|лекарство|[薬]を飲んで寝る。|Dori ichib uxlayman.|Приму лекарство и лягу.|5
元気|げんき|sog'lom, tetik, bardam|здоровый, бодрый|お[元気]ですか。|Yaxshimisiz?|Как поживаете?|5
痛い|いたい|og'riqli, og'riyapti|больной, болит|喉が[痛い]です。|Tomog'im og'riyapti.|Болит горло.|5
疲れる|つかれる|charchamoq|уставать|今日は[疲れました]。|Bugun charchadim.|Сегодня я устал.|5
生まれる|うまれる|tug'ilmoq|рождаться|私は東京で[生まれた]。|Men Tokioda tug'ilganman.|Я родился в Токио.|5
死ぬ|しぬ|o'lmoq, vafot etmoq|умирать|犬が[死んで]悲しい。|Itim o'lib qoldi, xafaman.|Умерла собака, мне грустно.|5
首|くび|bo'yin|шея|きりんは[首]が長い。|Jirafaning bo'yni uzun.|У жирафа длинная шея.|4
喉|のど|tomoq|горло|[喉]が渇いた。|Chanqadim.|Хочу пить.|4
腕|うで|qo'l, bilak|рука|[腕]に時計をする。|Bilagimga soat taqaman.|Ношу часы на руке.|4
指|ゆび|barmoq|палец|[指]を切ってしまった。|Barmog'imni kesib oldim.|Я порезал палец.|4
背中|せなか|orqa, yelka|спина|[背中]がかゆい。|Orqam qichiyapti.|Чешется спина.|4
髪|かみ|soch|волосы|姉は[髪]が長い。|Opamning sochi uzun.|У сестры длинные волосы.|4
毛|け|soch, jun, tuk|волос, шерсть|この犬は[毛]が白い。|Bu itning juni oq.|У этой собаки белая шерсть.|4
血|ち|qon|кровь|指から[血]が出た。|Barmog'imdan qon chiqdi.|Из пальца пошла кровь.|4
力|ちから|kuch, quvvat|сила|父は[力]が強い。|Otam kuchli.|Папа сильный.|4
熱|ねつ|isitma, harorat|температура, жар|[熱]が三十八度ある。|Isitmam o'ttiz sakkiz daraja.|Температура тридцать восемь.|4
注射|ちゅうしゃ|ukol, emlash|укол|[注射]は痛いです。|Ukol og'ritadi.|Уколы болезненны.|4
歯医者|はいしゃ|tish shifokori, stomatolog|зубной врач|[歯医者]に行きたくない。|Tish shifokoriga borgim yo'q.|Не хочу к зубному.|4
看護婦|かんごふ|hamshira (eskicha; hozir 看護師)|медсестра (устар.)|[看護婦]さんは優しかった。|Hamshira mehribon edi.|Медсестра была доброй.|4
退院|たいいん|kasalxonadan chiqish|выписка из больницы|父は昨日[退院]した。|Otam kecha shifoxonadan chiqdi.|Отца вчера выписали.|4
具合|ぐあい|ahvol, holat|состояние, самочувствие|体の[具合]が悪い。|Tobim yo'q.|Я плохо себя чувствую.|4
気分|きぶん|kayfiyat|самочувствие, настроение|[気分]が悪いので帰ります。|Ko'nglim behuzur, uyga ketaman.|Мне нехорошо, я пойду домой.|4
運動|うんどう|jismoniy mashq, harakat|физические упражнения|毎日[運動]をする。|Har kuni jismoniy mashq qilaman.|Каждый день занимаюсь спортом.|4
治る|なおる|tuzalmoq, sog'aymoq|вылечиться|風邪が[治りました]。|Shamollashim o'tdi.|Простуда прошла.|4
痩せる|やせる|ozmoq, oriqlamoq|худеть|三キロ[痩せた]。|Uch kilo ozdim.|Я похудел на три кило.|4
太る|ふとる|semirmoq|толстеть|最近、少し[太った]。|Keyingi paytda sal semirdim.|В последнее время я немного поправился.|4
亡くなる|なくなる|vafot etmoq|скончаться|祖母が去年[亡くなった]。|Buvim o'tgan yili vafot etdi.|Бабушка скончалась в прошлом году.|4
生きる|いきる|yashamoq, tirik bo'lmoq|жить|百歳まで[生きたい]。|Yuz yoshgacha yashagim keladi.|Хочу дожить до ста лет.|4
倒れる|たおれる|yiqilmoq, ag'darilmoq|падать, свалиться|暑さで人が[倒れた]。|Issiqdan bir odam yiqildi.|Человеку стало плохо от жары.|4
# Ta'lim va fan
研究|けんきゅう|tadqiqot|исследование|大学で地震の[研究]をしている。|Universitetda zilzilalarni tadqiq qilaman.|В университете я исследую землетрясения.|4
論文|ろんぶん|ilmiy maqola, dissertatsiya|научная статья, диссертация|卒業[論文]のテーマを決めた。|Bitiruv ishim mavzusini tanladim.|Я выбрал тему дипломной работы.|3
知識|ちしき|bilim|знание|本を読んで[知識]を増やす。|Kitob o'qib bilimimni oshiraman.|Я расширяю знания, читая книги.|3
実験|じっけん|tajriba (ilmiy)|эксперимент|[実験]は何度も失敗した。|Tajriba ko'p marta muvaffaqiyatsiz tugadi.|Эксперимент много раз проваливался.|3
講義|こうぎ|ma'ruza|лекция|先生の[講義]はとても面白い。|O'qituvchining ma'ruzasi juda qiziq.|Лекции преподавателя очень интересные.|4
奨学金|しょうがくきん|stipendiya|стипендия|[奨学金]をもらって日本へ留学した。|Stipendiya olib Yaponiyaga o'qishga bordim.|Получив стипендию, я поехал учиться в Японию.|3
復習|ふくしゅう|takrorlash (darsni)|повторение (материала)|習った言葉はその日に[復習]しよう。|O'rgangan so'zni o'sha kuni takrorlaylik.|Давайте повторять выученные слова в тот же день.|4
暗記|あんき|yod olish|заучивание наизусть|単語を[暗記]するだけでは話せない。|So'z yodlashning o'zi bilan gapirib bo'lmaydi.|Одним заучиванием слов говорить не научишься.|3
卒業|そつぎょう|bitirish (o'qishni)|окончание (учёбы)|大学を[卒業]して十年になる。|Universitetni bitirganimga o'n yil bo'ldi.|Прошло десять лет, как я окончил университет.|4
合格|ごうかく|imtihondan o'tish|сдача (экзамена)|日本語能力試験に[合格]した。|Yapon tili imtihonidan o'tdim.|Я сдал экзамен по японскому языку.|3
資格|しかく|malaka, sertifikat|квалификация|看護師の[資格]を取りたい。|Hamshiralik malakasini olmoqchiman.|Я хочу получить квалификацию медсестры.|3
理解|りかい|tushunish|понимание|説明が難しくて[理解]できなかった。|Tushuntirish murakkab bo'lib, tushuna olmadim.|Объяснение было сложным, и я не понял.|3
翻訳|ほんやく|yozma tarjima|письменный перевод|この小説は二十か国語に[翻訳]された。|Bu roman yigirma tilga tarjima qilingan.|Этот роман переведён на двадцать языков.|4
努力|どりょく|harakat, mehnat|усилие, старание|[努力]すれば、夢はかなう。|Harakat qilsang, orzuing ushaladi.|Если стараться, мечта сбудется.|3
証明|しょうめい|isbotlash|доказательство|彼の考えが正しいと[証明]された。|Uning fikri to'g'ri ekani isbotlandi.|Было доказано, что его идея верна.|3
間違い|まちがい|xato|ошибка|彼の作文には[間違い]がない。|Uning inshosida xato yo'q.|В его сочинении нет ошибок.|3
学ぶ|まなぶ|o'rganmoq, o'qimoq|изучать, учиться|彼は大学で経済を[学んだ]。|U universitetda iqtisodni o'qidi.|Он изучал экономику в университете.|3
遅刻|ちこく|kechikish|опоздание|彼女はよく学校に[遅刻]した。|U maktabga tez-tez kechikardi.|Она часто опаздывала в школу.|3
誤り|あやまり|xato, yanglishuv|ошибка|ついに彼は自分の[誤り]に気付いた。|U nihoyat o'z xatosini payqadi.|В конце концов он обнаружил свою ошибку.|3
言語|げんご|til (lisoniy)|язык|彼は１０の[言語]が話せる。|U o'nta tilda gapira oladi.|Он говорит на десяти языках.|3
発見|はっけん|kashf etish, topish|открытие, обнаружение|私は１０ページに１０個の誤りを[発見]した。|O'n betda o'nta xato topdim.|На десяти страницах я обнаружил десять ошибок.|3
学者|がくしゃ|olim|учёный|先生というよりむしろ[学者]だ。|U o'qituvchidan ko'ra ko'proq olim.|Он скорее ученик, чем учитель.|3
調査|ちょうさ|tekshiruv, so'rov|исследование, расследование|彼らは無人島を[調査]するだろう。|Ular kimsasiz orolni tadqiq qiladi.|Они обследуют необитаемый остров.|3
単語|たんご|so'z|слово|この[単語]の意味は何ですか。|Bu so'zning ma'nosi nima?|Что означает это слово?|3
欠席|けっせき|qatnashmaslik|отсутствие, неявка|彼は[欠席]の言い訳をした。|U kelmagani uchun bahona aytdi.|Он оправдывал своё отсутствие.|3
教授|きょうじゅ|professor|профессор|[教授]は私の研究を励ましてくれた。|Professor tadqiqotimni qo'llab-quvvatladi.|Профессор поощрял моё исследование.|3
表現|ひょうげん|ifoda, ibora|выражение|何てあいまいな[表現]だ。|Qanday mavhum ibora!|Какое двусмысленное выражение!|3
進歩|しんぽ|taraqqiyot|прогресс|その発見は科学の[進歩]とどのように関わっていますか。|Bu kashfiyot ilm-fan taraqqiyoti bilan qanday bog'liq?|Какое отношение имеет это открытие к прогрессу в науке?|3
文|ぶん|gap (grammatik)|предложение|この[文]の時制は現在です。|Bu gapning zamoni hozirgi.|Это предложение в настоящем времени.|3
成績|せいせき|baho, natija|успеваемость, результаты|彼は学校の[成績]が悪かった。|Uning maktabdagi baholari yomon edi.|У него были плохие оценки в школе.|3
留学|りゅうがく|chet elda o'qish|учёба за границей|彼女は[留学]する事に決めた。|U chet elda o'qishga qaror qildi.|Она решила учиться за границей.|3
専攻|せんこう|mutaxassislik (o'qishda)|специализация|彼は社会人類学を[専攻]している。|U ijtimoiy antropologiya yo'nalishida o'qiydi.|Он специализируется в социальной антропологии.|3
生物|せいぶつ|tirik mavjudot; biologiya|живое существо; биология|彼は[生物]がよくできる。|U biologiyani yaxshi biladi.|Он хорошо успевает по биологии.|3
博士|はかせ|fan doktori|доктор наук|ホワイト[博士]が我々の通訳をして下さった。|Doktor Uayt bizga tarjimonlik qildi.|Доктор Уайт любезно выступил в роли нашего переводчика.|3
観察|かんさつ|kuzatish|наблюдение|太陽の黒点を[観察しよう]。|Quyosh dog'larini kuzataylik.|Понаблюдаем за солнечными пятнами.|3
例|れい|misol|пример|[例]を一つ示してください。|Bitta misol keltiring.|Покажите мне пример.|3
詳しい|くわしい|batafsil; yaxshi biladigan|подробный; сведущий|彼がジャズに[詳しい]のは当然だった。|Uning jazni yaxshi bilishi tabiiy edi.|Не было ничего удивительного в том, что он хорошо разбирался в джазе.|3
答案|とうあん|javob varag'i|письменный ответ, работа|時間です。[答案]を出して下さい。|Vaqt tugadi. Javob varaqlarini topshiring.|Время вышло. Сдавайте ваши работы.|3
通学|つうがく|maktabga qatnash|поездки в школу|彼はバス[通学]なんですか？|U maktabga avtobusda qatnaydimi?|Он ездит в школу на автобусе?|3
講演|こうえん|ma'ruza (ommaviy)|лекция, доклад|彼は[講演]を始める前に咳払いをした。|U ma'ruzadan oldin yo'talib oldi.|Перед началом лекции он откашлялся.|3
化学|かがく|kimyo|химия|彼は[化学]に熱心だ。|U kimyoga juda qiziqadi.|Он увлекается химией.|3
教科書|きょうかしょ|darslik|учебник|これはよい[教科書]だ。|Bu yaxshi darslik.|Это хороший учебник.|3
学習|がくしゅう|o'rganish|учёба, изучение|第１３週：絶対運動と相対運動について[学習]する。|13-hafta: mutlaq va nisbiy harakatni o'rganamiz.|13-я неделя: Изучаем абсолютное и относительное движение.|3
科目|かもく|o'quv fani|учебный предмет|数学は面白い[科目]です。|Matematika qiziq fan.|Математика - интересный предмет.|3
集中|しゅうちゅう|diqqatni jamlash|концентрация|あなたは[集中]する力を失ってしまった。|Siz diqqatni jamlash qobiliyatini yo'qotibsiz.|Ты утратил способность концентрироваться.|3
引用|いんよう|iqtibos|цитата|彼はしばしばシェイクスピアから[引用]する。|U tez-tez Shekspirdan iqtibos keltiradi.|Он часто цитирует Шекспира.|3
酸素|さんそ|kislorod|кислород|空気中の[酸素]は水に溶解する。|Havodagi kislorod suvda eriydi.|Атмосферный кислород растворяется в воде.|3
物質|ぶっしつ|modda|вещество|塩は有用な[物質]だ。|Tuz foydali modda.|Соль - полезное вещество.|3
訳す|やくす|tarjima qilmoq|переводить|彼は日本の小説をフランス語に[訳した]。|U yapon romanini fransuzchaga tarjima qildi.|Он перевёл японский роман на французский.|3
学問|がくもん|ilm|наука, учёность|彼はとても[学問]があるが、常識に欠けている。|U juda bilimdon, lekin farosati yetishmaydi.|Он очень образован, но ему не хватает здравого смысла.|3
吸収|きゅうしゅう|yutish, singdirish|поглощение|黒い布は光を[吸収]する。|Qora mato yorug'likni yutadi.|Черная ткань поглощает свет.|3
黒板|こくばん|sinf doskasi|классная доска|君たちの文を[黒板]の文と比較しなさい。|Gaplaringizni doskadagisi bilan solishtiring.|Сравните ваши предложения с предложением на доске.|3
学期|がっき|semestr|семестр|今[学期]は良が２つあった。|Bu semestr ikkita "yaxshi" bahom bor edi.|В этом семестре я получил две «четверки».|3
物理|ぶつり|fizika|физика|[物理]は私の好きな科目だ。|Fizika sevimli fanim.|Физика - мой любимый предмет.|3
通訳|つうやく|og'zaki tarjima, tarjimon|устный перевод|その会合で私は[通訳]を務めた。|Yig'ilishda men tarjimonlik qildim.|На той встрече я работал переводчиком.|3
哲学|てつがく|falsafa|философия|私は、大学で[哲学]を専攻しました。|Universitetda falsafani o'qiganman.|Я специализировался в области философии в университете.|3
気体|きたい|gaz (holat)|газ|液体は[気体]より重い。|Suyuqlik gazdan og'ir.|Жидкости тяжелее газов.|3
級|きゅう|daraja, sinf|уровень, класс|４[級]の漢字をどれだけ覚えていますか。|4-daraja iyerogliflaridan qanchasini bilasiz?|Сколько кандзи четвёртого уровня ты запомнил?|3
問い|とい|savol|вопрос|彼は１０分で全部の[問い]の答えを出した。|U o'n daqiqada barcha savollarga javob topdi.|Он ответил на все вопросы за десять минут.|3
退学|たいがく|maktabdan haydalish|отчисление|トムは校則を破って[退学]になった。|Tom maktab qoidasini buzib haydaldi.|Том нарушил школьные правила и был исключен.|3
寮|りょう|yotoqxona (talabalar)|общежитие|[寮]生活には慣れましたか。|Yotoqxona hayotiga ko'nikdingizmi?|Вы привыкли к жизни в общежитии?|3
体育|たいいく|jismoniy tarbiya|физкультура|僕は[体育]の授業中に怪我をした。|Jismoniy tarbiya darsida jarohat oldim.|Я поранился во время физкультуры.|3
電子|でんし|elektron|электрон|[電子]とは素粒子の一種である。|Elektron — elementar zarraning bir turi.|Электрон — это элементарная частица.|3
転校|てんこう|maktab almashtirish|смена школы|彼は昨年[転校した]。|U o'tgan yili maktabini almashtirdi.|Он поменял школу в прошлом году.|3
年生|ねんせい|...-sinf/kurs o'quvchisi|ученик ...-го класса|私は２[年生]の英語を受け持っています。|Men ikkinchi sinflarga ingliz tilidan dars beraman.|Я веду занятия по английскому для второкурсников.|2
液体|えきたい|suyuqlik|жидкость|スポンジは[液体]を吸い取る。|Shimgich suyuqlikni shimadi.|Губка впитывает жидкость.|2
分類|ぶんるい|tasniflash|классификация|鯨は哺乳類に[分類]される。|Kit sutemizuvchilarga kiradi.|Киты относятся к млекопитающим.|2
史|し|...tarixi|история (чего-л.)|私の専門は中世ヨーロッパ[史]です。|Sohaim — o'rta asrlar Yevropa tarixi.|Моя специальность - история средневековой Европы.|2
満点|まんてん|eng yuqori ball|высший балл|彼は[満点]を取った。|U eng yuqori ball oldi.|Он получил высшую оценку.|2
水素|すいそ|vodorod|водород|水は[水素]と酸素を含む。|Suv tarkibida vodorod va kislorod bor.|Вода состоит из водорода и кислорода.|2
教養|きょうよう|bilimdonlik, madaniyatlilik|образованность, культура|彼は言葉の真の意味において[教養]のある人だった。|U so'zning asl ma'nosida ma'rifatli inson edi.|Он был по-настоящему образованным человеком.|2
見学|けんがく|tanishuv tashrifi (o'rganish uchun)|ознакомительное посещение|その実施[見学]は非常にためになった。|O'sha amaliy tashrif juda foydali bo'ldi.|Эта экскурсия оказалась чрезвычайно полезной.|2
磁石|じしゃく|magnit|магнит|もちろん[磁石]は周りに磁場を持っています。|Albatta, magnitning atrofida magnit maydoni bor.|Конечно, магниты имеют вокруг себя магнитное поле.|2
顕微鏡|けんびきょう|mikroskop|микроскоп|誰が[顕微鏡]を発明したかご存知ですか。|Mikroskopni kim ixtiro qilganini bilasizmi?|Вы знаете, кто изобрёл микроскоп?|2
落第|らくだい|sinfda qolish, yiqilish|провал, второгодничество|[落第]しちゃう！|Yiqilaman endi!|Я завалю экзамен!|2
方言|ほうげん|sheva|диалект|大阪の[方言]は聞き取り難い。|Osaka shevasini tushunish qiyin.|Осакский диалект трудно понять.|2
採点|さいてん|baholash, ball qo'yish|проверка, выставление баллов|先生はすぐにその日の試験の[採点]をしていた。|O'qituvchi o'sha kungi imtihonni darrov tekshirdi.|Учитель в тот же день проставил оценки за экзаменационные работы.|2
観測|かんそく|kuzatuv (ilmiy)|наблюдение (научное)|夜空を[観測する]ために望遠鏡を購入した。|Tungi osmonni kuzatish uchun teleskop oldim.|Я купил телескоп, чтобы наблюдать ночное небо.|2
混合|こんごう|aralashma|смесь|空気は目に見えない気体の[混合]体である。|Havo — ko'rinmas gazlar aralashmasi.|Воздух - это смесь невидимых газов.|2
理科|りか|tabiiy fanlar|естествознание|私は[理科]と数学の両方が好きだ。|Menga tabiiy fan ham, matematika ham yoqadi.|Я люблю и естественные науки, и математику.|2
蒸発|じょうはつ|bug'lanish|испарение|暑い日に水は早く[蒸発する]。|Issiq kunda suv tez bug'lanadi.|В жаркую погоду вода испаряется быстро.|2
記号|きごう|belgi, simvol|знак, символ|＆という[記号]は、ａｎｄを指す。|& belgisi "and"ni bildiradi.|Символ «&» ставится вместо «и».|2
在学|ざいがく|o'qib turish (muassasada)|обучение (числиться)|彼はその大学に[在学している]。|U o'sha universitetda o'qiydi.|Он учится в этом университете.|2
算数|さんすう|arifmetika|арифметика|[算数]では正確さが重要だ。|Arifmetikada aniqlik muhim.|В арифметике важна точность.|2
文脈|ぶんみゃく|kontekst|контекст|それは[文脈]による。|Bu kontekstga bog'liq.|Это зависит от контекста.|2
大学院|だいがくいん|magistratura, aspirantura|магистратура, аспирантура|彼は[大学院]に進学しないだろう。|U magistraturaga kirmasa kerak.|Похоже, он не собирается поступать в аспирантуру.|2
句読点|くとうてん|tinish belgilari|знаки препинания|カンマは[句読点]です。|Vergul tinish belgisidir.|Запятая - это знак препинания.|2
時間割|じかんわり|dars jadvali|расписание уроков|私たちは[時間割]に従って勉強する。|Biz dars jadvali bo'yicha o'qiymiz.|Мы занимаемся согласно расписанию.|2
理論|りろん|nazariya|теория|彼の[理論]は一考に値する。|Uning nazariyasi o'ylab ko'rishga arziydi.|Его теория заслуживает рассмотрения.|1
受かる|うかる|(imtihondan) o'tmoq|сдать (экзамен)|ジョンはたぶん試験に[受かる]だろう。|Jon imtihondan o'tsa kerak.|Джон, вероятно, сдаст экзамен.|1
サボる|サボる|(darsdan, ishdan) qochmoq|прогуливать|かなり多くの学生が学校を[サボった]。|Ancha ko'p talaba darsdan qochdi.|Довольно много учеников прогуляли школу.|1
登校|とうこう|maktabga borish|посещение школы|彼らは普段自転車で[登校]します。|Ular odatda maktabga velosipedda boradi.|Обычно они ездят в школу на велосипеде.|1
新入生|しんにゅうせい|yangi o'quvchi|первокурсник, новичок|[新入生]をからかってはいけません。|Yangi o'quvchilarni masxara qilmang.|Не подшучивайте над новыми студентами.|1
教科|きょうか|o'quv fani|школьный предмет|どの[教科]が得意ですか。|Qaysi fanni yaxshi bilasan?|В какой дисциплине ты силён?|1
手本|てほん|namuna, ibrat|образец|私は母を[手本]にした。|Onamdan ibrat oldim.|Я последовала примеру моей матери.|1
酸|さん|kislota|кислота|アルカリは[酸]を中和する。|Ishqor kislotani neytrallaydi.|Щёлочь нейтрализует кислоту.|1
実践|じっせん|amaliyot|практика|理論と[実践]は相伴うとは限らない。|Nazariya va amaliyot har doim ham birga bo'lavermaydi.|Теория и практика не всегда идут рука об руку.|1
原子|げんし|atom|атом|[原子]は陽子・中性子・電子で構成されている。|Atom proton, neytron va elektrondan iborat.|Атомы состоят из протонов, нейтронов и электронов.|1
学説|がくせつ|ilmiy nazariya|научная теория|生命の起源については数多くの[学説]がある。|Hayot paydo bo'lishi haqida ko'p nazariya bor.|Существует много теорий о происхождении жизни.|1
論理|ろんり|mantiq|логика|我々は彼の[論理]についてゆけなかった。|Uning mantig'ini tushuna olmadik.|Мы не поняли его логики.|1
分子|ぶんし|molekula|молекула|水[分子]は、２個の水素原子と１個の酸素原子からなる。|Suv molekulasi ikki vodorod va bir kislorod atomidan iborat.|Молекула воды состоит из двух атомов водорода и одного атома кислорода.|1
元素|げんそ|kimyoviy element|химический элемент|イリジウムは最も希少な[元素]のひとつだ。|Iridiy — eng nodir elementlardan biri.|Иридий - один из редчайших химических элементов.|1
反射|はんしゃ|aks etish, refleks|отражение, рефлекс|鏡は光を[反射する]。|Ko'zgu yorug'likni qaytaradi.|Зеркало отражает свет.|1
修士|しゅうし|magistr|магистр|彼女は３年前に[修士]の学位をとりました。|U uch yil oldin magistr darajasini oldi.|Она получила степень магистра три года назад.|1
和文|わぶん|yaponcha matn|японский текст|この[和文]をフランス語に訳してください。|Bu yaponcha matnni fransuzchaga tarjima qiling.|Переведите этот японский текст на французский, пожалуйста.|1
解釈|かいしゃく|talqin|толкование|それは２通りに[解釈]できる。|Buni ikki xil talqin qilsa bo'ladi.|Это можно истолковать двояко.|3
分野|ぶんや|soha|область, сфера|彼はこの[分野]では草分けだ。|U bu sohaning asoschisi.|Он первопроходец в этой области.|3
カンニング|カンニング|ko'chirish (imtihonda)|списывание (на экзамене)|彼は生物の試験で[カンニングした]。|U biologiya imtihonida ko'chirdi.|Он списал на экзамене по биологии.|1
上達|じょうたつ|mahorat oshishi|прогресс в умении|彼の英語は著しく[上達した]。|Uning inglizchasi sezilarli yaxshilandi.|Его английский заметно улучшился.|3
諺|ことわざ|maqol|пословица|この[諺]は覚える価値がある。|Bu maqolni eslab qolishga arziydi.|Эту пословицу стоит запомнить.|3
分析|ぶんせき|tahlil|анализ|彼はその問題を徹底的に[分析した]。|U masalani puxta tahlil qildi.|Он тщательно проанализировал проблему.|3
課題|かだい|topshiriq, vazifa|задание, задача|私はとうとうこの[課題]を終えた。|Nihoyat bu topshiriqni tugatdim.|Я наконец закончил это задание.|3
指導|しどう|rahbarlik, yo'l-yo'riq|руководство|正雄は伊藤教授の[指導]のもと歴史を研究している。|Masao professor Ito rahbarligida tarixni o'rganyapti.|Масао изучает историю под руководством профессора Ито.|3
物体|ぶったい|jism|физическое тело, предмет|私は空に不思議な動く[物体]を見た。|Osmonda g'alati harakatlanuvchi jism ko'rdim.|Я увидел в небе странный движущийся объект.|1
望遠鏡|ぼうえんきょう|teleskop|телескоп|彼は[望遠鏡]に目を当てた。|U teleskopga ko'zini tutdi.|Он приложил глаз к телескопу.|2
定義|ていぎ|ta'rif|определение|[定義]するのが難しい語もある。|Ta'riflash qiyin bo'lgan so'zlar ham bor.|Есть слова, которым трудно дать определение.|1
法則|ほうそく|qonuniyat|закон (природы)|あらゆるものは自然の[法則]を受けている。|Hamma narsa tabiat qonuniga bo'ysunadi.|Всё подчиняется законам природы.|2
演習|えんしゅう|amaliy mashg'ulot, seminar|семинар, практикум, учения|午後は[演習]の授業がある。|Tushdan keyin amaliy mashg'ulot bor.|После обеда практическое занятие.|2
学力|がくりょく|bilim darajasi|уровень знаний|[学力]を上げるために勉強する。|Bilimimni oshirish uchun o'qiyman.|Учусь, чтобы повысить уровень знаний.|2
学会|がっかい|ilmiy jamiyat, konferensiya|научное общество, конференция|来月、[学会]で発表する。|Kelasi oy ilmiy konferensiyada chiqaman.|В следующем месяце выступаю на научной конференции.|2
期末試験|きまつしけん|semestr oxiri imtihoni|экзамен в конце семестра|来週から[期末試験]だ。|Kelasi haftadan yakuniy imtihonlar.|Со следующей недели семестровые экзамены.|2
休講|きゅうこう|dars bo'lmasligi|отмена лекции|先生が病気で[休講]になった。|O'qituvchi kasal bo'lib, dars bo'lmadi.|Лекцию отменили из-за болезни преподавателя.|2
教育実習|きょういくじっしゅう|o'qituvchilik amaliyoti|педагогическая практика|母校で[教育実習]をした。|O'zim o'qigan maktabda amaliyot o'tadim.|Я проходил педпрактику в своей школе.|2
教員|きょういん|o'qituvchi (lavozim)|преподаватель|この学校は[教員]が足りない。|Bu maktabda o'qituvchi yetishmaydi.|В этой школе не хватает учителей.|2
教師|きょうし|o'qituvchi (kasb)|учитель|姉は高校の[教師]です。|Opam litsey o'qituvchisi.|Сестра — учитель старшей школы.|3
講師|こうし|o'qituvchi, ma'ruzachi|лектор, преподаватель|大学の[講師]をしている。|Universitetda dars beraman.|Я преподаю в университете.|2
国語|こくご|ona tili (fan)|родной язык (предмет)|[国語]の成績がいい。|Ona tilidan bahosi yaxshi.|У него хорошие оценки по родному языку.|3
国立大学|こくりつだいがく|davlat universiteti|государственный университет|兄は[国立大学]に通っている。|Akam davlat universitetida o'qiydi.|Брат учится в государственном университете.|2
在学中|ざいがくちゅう|o'qish davrida|во время учёбы|[在学中]に資格を取った。|O'qib yurganimda malaka guvohnomasi oldim.|Во время учёбы я получил сертификат.|2
参考書|さんこうしょ|qo'llanma|справочник, пособие|試験のために[参考書]を買った。|Imtihon uchun qo'llanma oldim.|Я купил пособие для экзамена.|2
参考文献|さんこうぶんけん|foydalanilgan adabiyotlar|список литературы|論文の最後に[参考文献]を書く。|Maqola oxirida adabiyotlarni yozaman.|В конце статьи указываю литературу.|2
自然科学|しぜんかがく|tabiiy fanlar|естественные науки|[自然科学]の本を読む。|Tabiiy fanlarga oid kitob o'qiyman.|Читаю книгу по естественным наукам.|2
社会科学|しゃかいかがく|ijtimoiy fanlar|общественные науки|経済学は[社会科学]の一つだ。|Iqtisodiyot ijtimoiy fanlardan biri.|Экономика — одна из общественных наук.|2
私立大学|しりつだいがく|xususiy universitet|частный университет|[私立大学]は学費が高い。|Xususiy universitetda o'qish qimmat.|В частном университете дорогая учёба.|2
進学|しんがく|o'qishni yuqori bosqichda davom ettirish|поступление (на след. ступень)|大学に[進学]するつもりだ。|Universitetga kirmoqchiman.|Собираюсь поступать в университет.|2
人文科学|じんぶんかがく|gumanitar fanlar|гуманитарные науки|大学で[人文科学]を学ぶ。|Universitetda gumanitar fanlarni o'qiyman.|Изучаю гуманитарные науки в университете.|2
生徒|せいと|o'quvchi|ученик|この学校の[生徒]は三百人だ。|Bu maktabda uch yuz o'quvchi bor.|В этой школе триста учеников.|5
説|せつ|nazariya, qarash|теория, точка зрения|この[説]は正しいだろうか。|Bu qarash to'g'rimikan?|Верна ли эта теория?|2
ゼミ|ゼミ|seminar|семинар|[ゼミ]で発表をした。|Seminarda ma'ruza qildim.|Я выступил на семинаре.|2
妥当|だとう|o'rinli, maqbul|обоснованный, уместный|それは[妥当]な判断だ。|Bu o'rinli qaror.|Это обоснованное решение.|2
中間試験|ちゅうかんしけん|oraliq imtihon|промежуточный экзамен|十月に[中間試験]がある。|Oktabrda oraliq imtihon bor.|В октябре промежуточный экзамен.|2
筆記試験|ひっきしけん|yozma imtihon|письменный экзамен|[筆記試験]の後に面接がある。|Yozma imtihondan keyin suhbat bor.|После письменного экзамена собеседование.|2
物理学|ぶつりがく|fizika (〜学: fan)|физика|大学で[物理学]を専攻した。|Universitetda fizikani tanlaganman.|В университете я изучал физику.|2
文学|ぶんがく|adabiyot|литература|日本[文学]に興味がある。|Yapon adabiyotiga qiziqaman.|Интересуюсь японской литературой.|4
文学部|ぶんがくぶ|adabiyot fakulteti|филологический факультет|姉は[文学部]の学生だ。|Opam adabiyot fakulteti talabasi.|Сестра учится на филфаке.|2
自習|じしゅう|mustaqil o'qish|самостоятельные занятия|図書館で[自習]する。|Kutubxonada mustaqil shug'ullanaman.|Занимаюсь самостоятельно в библиотеке.|2
まとめる|まとめる|jamlamoq, umumlashtirmoq|собрать, обобщить|意見を一つに[まとめる]。|Fikrlarni birlashtiraman.|Свожу мнения воедино.|3
学生|がくせい|talaba, o'quvchi|студент, учащийся|兄は大学の[学生]です。|Akam universitet talabasi.|Брат — студент университета.|5
留学生|りゅうがくせい|chet eldagi talaba, xorijiy talaba|иностранный студент|私は[留学生]です。|Men xorijlik talabaman.|Я иностранный студент.|5
先生|せんせい|o'qituvchi, ustoz, muallim|учитель|田中[先生]は優しい。|Tanaka ustoz mehribon.|Учитель Танака добрый.|5
大学|だいがく|universitet|университет|[大学]で経済を勉強する。|Universitetda iqtisodni o'qiyman.|Изучаю экономику в университете.|5
教室|きょうしつ|sinfxona, sinf|класс, аудитория|[教室]に学生が十人いる。|Sinfda o'nta o'quvchi bor.|В классе десять учеников.|5
クラス|クラス|sinf|класс, группа|この[クラス]は二十人です。|Bu sinfda yigirma kishi.|В этом классе двадцать человек.|5
授業|じゅぎょう|dars|урок, занятие|[授業]は九時に始まる。|Dars to'qqizda boshlanadi.|Урок начинается в девять.|5
宿題|しゅくだい|uy vazifasi|домашнее задание|[宿題]を忘れました。|Uy vazifasini unutibman.|Я забыл домашнее задание.|5
勉強|べんきょう|o'qish, dars qilish|учёба, занятия|日本語の[勉強]は楽しい。|Yapon tilini o'rganish maroqli.|Учить японский весело.|5
練習|れんしゅう|mashq|тренировка, упражнение|漢字の[練習]をする。|Iyeroglif mashqini qilaman.|Тренируюсь писать иероглифы.|5
質問|しつもん|savol|вопрос|[質問]はありますか。|Savol bormi?|Есть вопросы?|5
答え|こたえ|javob|ответ|正しい[答え]を選ぶ。|To'g'ri javobni tanlayman.|Выбираю правильный ответ.|4
問題|もんだい|muammo, masala, savol|задача, проблема|この[問題]は易しい。|Bu masala oson.|Эта задача лёгкая.|5
テスト|テスト|test, sinov|тест, контрольная|明日、漢字の[テスト]がある。|Ertaga iyeroglifdan test bor.|Завтра тест по иероглифам.|5
英語|えいご|ingliz tili|английский язык|[英語]で話してください。|Inglizcha gapiring.|Говорите по-английски.|5
漢字|かんじ|iyeroglif, kanji|иероглиф|[漢字]を五つ覚えた。|Beshta iyeroglif yodladim.|Я выучил пять иероглифов.|5
平仮名|ひらがな|hiragana|хирагана|[平仮名]で書いてください。|Hiraganada yozing.|Напишите хираганой.|5
片仮名|かたかな|katakana|катакана|外国の名前は[片仮名]で書く。|Chet el ismlari katakanada yoziladi.|Иностранные имена пишут катаканой.|5
意味|いみ|ma'no|значение, смысл|この言葉の[意味]は何ですか。|Bu so'zning ma'nosi nima?|Что значит это слово?|5
文章|ぶんしょう|matn, yozma nutq|текст|短い[文章]を書く。|Qisqa matn yozaman.|Пишу короткий текст.|5
作文|さくぶん|insho|сочинение|「私の家族」という[作文]を書いた。|«Mening oilam» degan insho yozdim.|Я написал сочинение «Моя семья».|5
辞書|じしょ|lug'at|словарь|[辞書]で調べる。|Lug'atdan qarayman.|Смотрю в словаре.|5
字引|じびき|lug'at|словарь (устар.)|祖父は[字引]を使う。|Bobom lug'atdan foydalanadi.|Дедушка пользуется словарём.|5
本|ほん|kitob|книга|[本]を読むのが好きです。|Kitob o'qishni yaxshi ko'raman.|Люблю читать книги.|5
ノート|ノート|daftar|тетрадь|[ノート]に書いてください。|Daftarga yozing.|Запишите в тетрадь.|5
ページ|ページ|bet, sahifa|страница|十[ページ]を開いてください。|O'ninchi betni oching.|Откройте десятую страницу.|5
鉛筆|えんぴつ|qalam|карандаш|[鉛筆]で名前を書く。|Qalam bilan ism yozaman.|Пишу имя карандашом.|5
ペン|ペン|ruchka|ручка|赤い[ペン]を貸してください。|Qizil ruchkangizni berib turing.|Одолжите красную ручку.|5
ボールペン|ボールペン|ruchka, sharikli ruchka|шариковая ручка|[ボールペン]で書いてください。|Sharikli ruchkada yozing.|Пишите шариковой ручкой.|5
万年筆|まんねんひつ|avtoruchka, siyohli ruchka|перьевая ручка|父の[万年筆]は高い。|Otamning avtoruchkasi qimmat.|Папина перьевая ручка дорогая.|5
医学|いがく|tibbiyot|медицина (наука)|[医学]を勉強している。|Tibbiyotni o'qiyapman.|Изучаю медицину.|4
数学|すうがく|matematika|математика|[数学]は難しい。|Matematika qiyin.|Математика трудная.|4
地理|ちり|geografiya, jug'rofiya|география|[地理]の先生は面白い。|Geografiya o'qituvchisi qiziqarli.|Учитель географии интересный.|4
歴史|れきし|tarix|история|日本の[歴史]を習う。|Yaponiya tarixini o'rganaman.|Изучаю историю Японии.|4
文法|ぶんぽう|grammatika|грамматика|[文法]の本を買った。|Grammatika kitobini oldim.|Я купил книгу по грамматике.|4
発音|はつおん|talaffuz|произношение|彼は[発音]がいい。|Uning talaffuzi yaxshi.|У него хорошее произношение.|4
字|じ|harf, yozuv|буква, иероглиф, почерк|きれいな[字]を書く。|Chiroyli yozaman.|Пишу красивым почерком.|4
試験|しけん|imtihon|экзамен|来週、[試験]を受ける。|Kelasi hafta imtihon topshiraman.|На следующей неделе сдаю экзамен.|4
予習|よしゅう|darsga oldindan tayyorlanish|подготовка к уроку|明日の[予習]をする。|Ertangi darsga tayyorlanaman.|Готовлюсь к завтрашнему уроку.|4
説明|せつめい|tushuntirish, izoh|объяснение|先生の[説明]は分かりやすい。|Ustozning tushuntirishi tushunarli.|Объяснения учителя понятны.|4
辞典|じてん|lug'at|словарь|日本語の[辞典]を借りた。|Yapon tili lug'atini oldim.|Я взял словарь японского языка.|4
テキスト|テキスト|matn, darslik|учебник, текст|[テキスト]の五ページを読む。|Darslikning beshinchi betini o'qiyman.|Читаю пятую страницу учебника.|4
消しゴム|けしゴム|o'chirg'ich|ластик|[消しゴム]で字を消す。|O'chirg'ich bilan harfni o'chiraman.|Стираю букву ластиком.|4
小学校|しょうがっこう|boshlang'ich maktab|начальная школа|弟は[小学校]に通う。|Ukam boshlang'ich maktabga qatnaydi.|Брат ходит в начальную школу.|4
中学校|ちゅうがっこう|o'rta maktab|средняя школа|[中学校]で英語を習った。|O'rta maktabda ingliz tilini o'rgandim.|В средней школе я учил английский.|4
高校|こうこう|yuqori maktab (10–12-sinf)|старшая школа|妹は[高校]の一年生です。|Singlim yuqori maktabning birinchi sinfida.|Сестра в первом классе старшей школы.|4
高校生|こうこうせい|yuqori sinf o'quvchisi|старшеклассник|[高校生]が電車で勉強している。|Yuqori sinf o'quvchisi poyezdda dars qilyapti.|Старшеклассник занимается в поезде.|4
大学生|だいがくせい|talaba, student|студент вуза|姉は[大学生]です。|Opam talaba.|Сестра — студентка.|4
校長|こうちょう|maktab direktori|директор школы|[校長]先生が話をした。|Maktab direktori so'zladi.|Выступил директор школы.|4
入学|にゅうがく|o'qishga kirish|поступление (в школу)|四月に大学に[入学]した。|Aprelda universitetga kirdim.|В апреле я поступил в университет.|4
教育|きょういく|ta'lim, tarbiya|образование|子供の[教育]は大切だ。|Bola tarbiyasi muhim.|Образование детей важно.|4
講堂|こうどう|majlislar zali|актовый зал|[講堂]に学生が集まった。|Majlislar zaliga talabalar yig'ildi.|Студенты собрались в актовом зале.|4
研究室|けんきゅうしつ|laboratoriya, kafedra|кафедра, лаборатория|先生は[研究室]にいる。|Ustoz kafedrada.|Учитель у себя на кафедре.|4
専門|せんもん|mutaxassislik|специальность|私の[専門]は法律です。|Mutaxassisligim — huquq.|Моя специальность — право.|4
習う|ならう|o'rganmoq|учиться (у кого-то)|ピアノを[習って]いる。|Pianino o'rganyapman.|Учусь играть на пианино.|5
教える|おしえる|o'rgatmoq, o'qitmoq|учить, показывать|駅への道を[教えて]ください。|Bekatga yo'lni aytib yuboring.|Подскажите дорогу до станции.|5
覚える|おぼえる|yodlamoq, eslab qolmoq|запоминать|新しい言葉を[覚える]。|Yangi so'zlarni yodlayman.|Запоминаю новые слова.|5
忘れる|わすれる|unutmoq|забывать|傘を[忘れないで]ください。|Soyaboningizni unutmang.|Не забудьте зонт.|5
読む|よむ|o'qimoq|читать|新聞を[読みます]。|Gazeta o'qiyman.|Читаю газету.|5
書く|かく|yozmoq|писать|手紙を[書きました]。|Xat yozdim.|Я написал письмо.|5
分かる|わかる|tushunmoq|понимать|日本語が[分かりますか]。|Yaponchani tushunasizmi?|Вы понимаете по-японски?|5
知る|しる|bilmoq|узнавать, знать|その人を[知って]います。|O'sha odamni bilaman.|Я знаю этого человека.|5
調べる|しらべる|tekshirmoq, o'rganib chiqmoq|выяснять, искать|言葉の意味を[調べる]。|So'zning ma'nosini qarab chiqaman.|Выясняю значение слова.|4
考える|かんがえる|o'ylamoq, fikrlamoq|думать, обдумывать|よく[考えて]答える。|Yaxshi o'ylab javob beraman.|Отвечаю, хорошо подумав.|4
間違える|まちがえる|adashmoq, xato qilmoq|ошибаться|漢字を[間違えた]。|Iyeroglifda adashdim.|Я ошибся в иероглифе.|4
日本語|にほんご|yapon tili|японский язык|[日本語]を勉強しています。|Yapon tilini o'rganyapman.|Изучаю японский язык.|5
出席|しゅっせき|qatnashish|присутствие, участие|会議に[出席]する。|Majlisda qatnashaman.|Участвую в совещании.|4
レポート|レポート|yozma ish, hisobot|реферат, доклад|歴史の[レポート]を書く。|Tarixdan yozma ish yozaman.|Пишу реферат по истории.|4
# Jamiyat va qonun
法律|ほうりつ|qonun|закон|[法律]を守るのは国民の義務だ。|Qonunga rioya qilish fuqaro burchi.|Соблюдать закон — обязанность гражданина.|4
政府|せいふ|hukumat|правительство|[政府]は新しい計画を発表した。|Hukumat yangi rejani e'lon qildi.|Правительство объявило новый план.|3
選挙|せんきょ|saylov|выборы|来月、市長の[選挙]がある。|Kelasi oy shahar hokimi saylovi bo'ladi.|В следующем месяце выборы мэра.|3
事件|じけん|hodisa, jinoyat ishi|происшествие, дело|昨夜、近所で[事件]が起きた。|Kecha tunda qo'shni joyda hodisa yuz berdi.|Прошлой ночью по соседству случилось происшествие.|3
犯人|はんにん|jinoyatchi|преступник|警察は[犯人]を探している。|Politsiya jinoyatchini qidiryapti.|Полиция ищет преступника.|3
権利|けんり|huquq|право|誰にも教育を受ける[権利]がある。|Har kimning ta'lim olish huquqi bor.|Каждый имеет право на образование.|3
義務|ぎむ|majburiyat, burch|обязанность|税金を払うのは[義務]です。|Soliq to'lash majburiyatdir.|Платить налоги — обязанность.|3
人口|じんこう|aholi soni|население|日本の[人口]は減り続けている。|Yaponiya aholisi kamayib boryapti.|Население Японии продолжает сокращаться.|4
影響|えいきょう|ta'sir|влияние|台風の[影響]で電車が止まった。|Tayfun ta'sirida poyezdlar to'xtadi.|Из-за тайфуна остановились поезда.|3
原因|げんいん|sabab|причина|事故の[原因]を調べている。|Avariya sababini tekshirishyapti.|Расследуют причину аварии.|4
解決|かいけつ|hal qilish|решение (проблемы)|話し合いで問題を[解決]した。|Muammoni muhokama bilan hal qildik.|Мы решили проблему путём обсуждения.|3
平等|びょうどう|tenglik, teng|равенство, равный|人はみな[平等]だ。|Hamma insonlar tengdir.|Все люди равны.|3
習慣|しゅうかん|odat, urf|привычка, обычай|国によって[習慣]が違う。|Har mamlakatning odatlari har xil.|В разных странах разные обычаи.|4
伝統|でんとう|an'ana|традиция|この祭りは三百年の[伝統]がある。|Bu bayramning uch yuz yillik an'anasi bor.|У этого праздника трёхсотлетняя традиция.|3
禁止|きんし|taqiq|запрет|ここは駐車[禁止]です。|Bu yerda mashina qo'yish taqiqlangan.|Здесь парковка запрещена.|3
大統領|だいとうりょう|prezident|президент|[大統領]には彼が適任だ。|Prezidentlikka u munosib.|Он подходит на пост президента.|3
演説|えんぜつ|nutq|речь, выступление|フランソアは[演説]をしました。|Fransua nutq so'zladi.|Франсуа произнес речь.|3
敵|てき|dushman|враг|[敵]を知り、自分自身も知れ。|Dushmanni bil, o'zingni ham bil.|Знай врага и знай себя.|3
平和|へいわ|tinchlik|мир|[平和]ほど大切なものはない。|Tinchlikdan muhimroq narsa yo'q.|Нет ничего важнее мира.|3
国民|こくみん|xalq, fuqarolar|народ, нация|彼らは平和を愛する[国民]である。|Ular tinchliksevar xalq.|Они - миролюбивый народ.|3
戦う|たたかう|jang qilmoq|сражаться|彼らは祖国のために[戦った]。|Ular Vatan uchun jang qildi.|Они сражались за родину.|3
奪う|うばう|tortib olmoq|отнимать|彼は私からお金を[奪った]。|U mendan pulimni tortib oldi.|Он отнял у меня деньги.|3
殺す|ころす|o'ldirmoq; (nafasni) tutmoq|убивать; сдерживать|彼女は息を[殺した]。|U nafasini ichiga yutdi.|Она затаила дыхание.|3
議長|ぎちょう|yig'ilish raisi|председатель|彼が[議長]に選出された。|U rais etib saylandi.|Он был избран председателем.|3
罪|つみ|jinoyat, gunoh|преступление, грех|彼は[罪]を白状した。|U aybini tan oldi.|Он признал вину.|3
首相|しゅしょう|bosh vazir|премьер-министр|二人の[首相]は何一つ共通点がなかった。|Ikki bosh vazirning hech bir umumiyligi yo'q edi.|У двух премьер-министров не было ничего общего.|3
犯罪|はんざい|jinoyat|преступление|私はその[犯罪]と何の関係もない。|Mening bu jinoyatga hech aloqam yo'q.|Я не имею никакого отношения к этому преступлению.|3
王|おう|qirol, shoh|король|ライオンは百獣の[王]です。|Sher — hayvonlar shohi.|Лев — царь зверей.|3
逮捕|たいほ|hibsga olish|арест|彼はお金を盗んで[逮捕]された。|U pul o'g'irlab hibsga olindi.|Его арестовали за кражу денег.|3
州|しゅう|shtat|штат|アメリカ合衆国には50の[州]がある。|AQShda 50 ta shtat bor.|В США 50 штатов.|3
独立|どくりつ|mustaqillik|независимость|インドは英国から１９４７年に[独立]した。|Hindiston 1947-yilda Britaniyadan mustaqil bo'ldi.|Индия обрела независимость от Англии в 1947 году.|3
銃|じゅう|miltiq, to'pponcha|ружьё, пистолет|男は刑事に[銃]を向けた。|Erkak izquvarga to'pponcha o'qtaldi.|Мужчина направил ружьё на детектива.|3
強盗|ごうとう|qaroqchi, bosqin|грабитель, ограбление|[強盗]が彼の家に押し入った。|Uning uyiga qaroqchi bostirib kirdi.|В его дом вломился грабитель.|3
公平|こうへい|adolatli|справедливый|それは[公平]ではない。|Bu adolatdan emas.|Так не честно.|3
世の中|よのなか|dunyo, jamiyat|мир, общество|良かれ悪しかれ、テレビは[世の中]を変えた。|Yaxshimi-yomonmi, televizor dunyoni o'zgartirdi.|Хорошо это или плохо, но телевидение изменило мир.|3
法|ほう|qonun|закон|彼は[法]を犯した。|U qonunni buzdi.|Он нарушил закон.|3
訴える|うったえる|shikoyat qilmoq, murojaat etmoq|взывать, подавать в суд|場合によっては腕力に[訴えて]もよい。|Ba'zi hollarda kuch ishlatsa ham bo'ladi.|В некоторых случаях допустимо прибегать к физической силе.|3
宗教|しゅうきょう|din|религия|彼は[宗教]に関することなら何にでも興味をもっている。|U dinga oid hamma narsaga qiziqadi.|Он интересуется всем, что касается религии.|3
戦い|たたかい|jang, kurash|битва, борьба|[戦い]は強い者が勝つとはかぎらない。|Jangda doim kuchli yengavermaydi.|Битвы не обязательно выигрывают сильные.|3
殴る|なぐる|musht tushirmoq|бить кулаком|ジョンは私の頭を[殴った]。|Jon boshimga musht tushirdi.|Джон ударил меня по голове.|3
世間|せけん|jamoatchilik, el|общество, люди|噂が[世間]に広まっている。|Mish-mish elga tarqalyapti.|В народе расходится слух.|3
投票|とうひょう|ovoz berish|голосование|私はケンに[投票した]。|Men Kenga ovoz berdim.|Я голосовал за Кена.|3
軍隊|ぐんたい|qo'shin, armiya|армия, войска|彼は[軍隊]にいる。|U armiyada.|Он в армии.|3
撃つ|うつ|otmoq (qurol)|стрелять|彼は３発[撃った]。|U uch marta o'q uzdi.|Он сделал три выстрела.|3
女王|じょおう|qirolicha|королева|[女王]はバッキンガム宮殿に住んでいる。|Qirolicha Bukingem saroyida yashaydi.|Королева живет в Букингемском дворце.|3
制度|せいど|tizim, tartib|система, институт|彼らは古い[制度]を廃止した。|Ular eski tartibni bekor qildi.|Они отменили старую систему.|3
首都|しゅと|poytaxt|столица|東京は日本の[首都]です。|Tokio — Yaponiya poytaxti.|Столицей Японии является Токио.|3
国家|こっか|davlat|государство|両[国家]は戦争を始めた。|Ikki davlat urush boshladi.|Два государства начали войну.|3
軍|ぐん|armiya|армия|彼は[軍]に召集された。|U armiyaga chaqirildi.|Его призвали в армию.|3
国会|こっかい|parlament|парламент|首相は[国会]を解散した。|Bosh vazir parlamentni tarqatdi.|Премьер-министр распустил парламент.|3
制限|せいげん|cheklov|ограничение|外国貿易に[制限]を加えるべきではない。|Tashqi savdoga cheklov qo'ymaslik kerak.|Не стоит ограничивать внешнюю торговлю.|3
住民|じゅうみん|aholi, istiqomat qiluvchilar|жители|政府が[住民]に問う一般投票を実施しました。|Hukumat aholi o'rtasida referendum o'tkazdi.|Правительство провело референдум среди населения.|3
抵抗|ていこう|qarshilik|сопротивление|誘惑に[抵抗]することは難しい。|Vasvasaga qarshi turish qiyin.|Трудно сопротивляться искушению.|3
信仰|しんこう|e'tiqod|вера|私は自身の[信仰]をなくしてしまった。|Men e'tiqodimni yo'qotdim.|Я потерял веру.|3
火災|かさい|yong'in|пожар|今日の新聞によれば、その市で[火災]があった。|Bugungi gazetaga ko'ra, o'sha shaharda yong'in chiqqan.|Согласно сегодняшней газете, в городе случился пожар.|3
規制|きせい|tartibga solish, cheklov|регулирование|生徒たちは[規制]で縛りつけられている。|O'quvchilar qoidalar bilan bog'lab qo'yilgan.|Ученики ограничены правилами.|3
救助|きゅうじょ|qutqaruv|спасение|彼の努力のおかげで、乗組員全員が[救助]された。|Uning harakati bilan butun ekipaj qutqarildi.|Благодаря его усилиям весь экипаж был спасен.|3
王子|おうじ|shahzoda|принц|妖精は[王子]を猫に変えた。|Pari shahzodani mushukka aylantirdi.|Ведьма превратила принца в кота.|3
知事|ちじ|gubernator|губернатор|[知事]は委員会の反応に驚いた。|Gubernator qo'mita munosabatidan hayron qoldi.|Губернатор был удивлён ответом комиссии.|3
刑事|けいじ|izquvar|сыщик|二人の[刑事]が容疑者をつけた。|Ikki izquvar gumonlanuvchini kuzatdi.|Двое сыщиков преследовали подозреваемого.|3
正式|せいしき|rasmiy|официальный|彼女は夫と[正式]に離婚した。|U eri bilan rasman ajrashdi.|Она официально развелась со своим мужем.|3
相続|そうぞく|meros olish|наследование|私は莫大な遺産を[相続]した。|Menga katta meros qoldi.|Я получил огромное наследство.|3
降伏|こうふく|taslim bo'lish|капитуляция|[降伏する]くらいなら死んだほうが増しだ。|Taslim bo'lgandan ko'ra o'lgan yaxshi.|Я скорее умру, чем сдамся.|3
違反|いはん|qoidabuzarlik|нарушение|彼は我が国の法律に[違反]した。|U mamlakatimiz qonunini buzdi.|Он нарушил закон нашей страны.|3
票|ひょう|ovoz (saylovda)|голос (на выборах)|彼はその提案に賛成[票]を投じた。|U bu taklifga yoqlab ovoz berdi.|Он проголосовал за это предложение.|3
差別|さべつ|kamsitish, diskriminatsiya|дискриминация|彼は階級[差別]の廃止を主張した。|U sinfiy kamsitishni bekor qilishni talab qildi.|Он настаивал на отмене классовой дискриминации.|3
候補|こうほ|nomzod|кандидат|后の[候補]は6名いた。|Malikalikka olti nomzod bor edi.|Было шесть кандидатов в императрицы.|3
発射|はっしゃ|otish, uchirish|выстрел, запуск|ライフルの[発射]音が早朝の静けさを破った。|Miltiq ovozi tonggi sukunatni buzdi.|Звук винтовочного выстрела нарушил покой раннего утра.|3
外交|がいこう|diplomatiya|дипломатия|彼は[外交]官として長年人生を送ってきた。|U ko'p yil diplomat bo'lib ishladi.|Он много лет работал дипломатом.|3
刀|かたな|qilich, katana|меч, катана|彼は鋼を鍛えて[刀]を作った。|U po'latni toblab qilich yasadi.|Он выковал меч из стали.|3
国王|こくおう|qirol|король|[国王]とその家族は王宮に住んでいる。|Qirol va oilasi saroyda yashaydi.|Король и его семья живут в королевском дворце.|2
集会|しゅうかい|yig'in, miting|собрание, митинг|[集会]は７時に解散した。|Yig'in soat yettida tarqaldi.|Собрание было распущено в 7 часов.|2
改正|かいせい|tuzatish, o'zgartirish (qonunga)|пересмотр, поправка|彼は規則の[改正]を唱えている。|U qoidalarni o'zgartirishni yoqlayapti.|Он выступает за пересмотр правил.|2
政党|せいとう|siyosiy partiya|политическая партия|彼はその[政党]の主導権をにぎった。|U o'sha partiya boshqaruvini qo'lga oldi.|Он взял руководство партией в свои руки.|2
王女|おうじょ|malika (qirol qizi)|принцесса|彼女は[王女]様になった夢を見た。|U tushida malika bo'lganini ko'rdi.|Ей снилось, что она была принцессой.|2
総理大臣|そうりだいじん|bosh vazir|премьер-министр|[総理大臣]が昨日辞職した。|Bosh vazir kecha iste'foga chiqdi.|Вчера премьер-министр ушёл в отставку.|2
可決|かけつ|ma'qullash (qonunni)|принятие (законопроекта)|委員会はその議案を[可決]した。|Qo'mita qonun loyihasini ma'qulladi.|Комиссия одобрила законопроект.|2
判事|はんじ|sudya|судья|[判事]は彼に禁固１年を宣告した。|Sudya unga bir yil qamoq berdi.|Судья приговорил его к году тюремного заключения.|2
身分|みぶん|ijtimoiy mavqe|социальное положение|[身分]をわきまえなさい。|O'z mavqeingni bil.|Знай своё место.|2
公衆|こうしゅう|omma, jamoat|публика, общественность|私は[公衆]の面前で演説するのに慣れてない。|Omma oldida nutq so'zlashga ko'nikmaganman.|Я не привык произносить речи на публике.|2
盗難|とうなん|o'g'rilik|кража|彼は[盗難]車を見たと知らせてきた。|U o'g'irlangan mashinani ko'rganini xabar qildi.|Он сообщил, что видел угнанный автомобиль.|2
欧米|おうべい|Yevropa va Amerika|Европа и Америка|医学では日本は[欧米]に追いつきました。|Tibbiyotda Yaponiya G'arbga yetib oldi.|Япония догнала Европу и США в медицине.|2
基地|きち|baza (harbiy)|база|昨日、彼は[基地]に帰らなかった。|Kecha u bazaga qaytmadi.|Он вчера не вернулся на базу.|2
サイレン|サイレン|sirena|сирена|[サイレン]が急変を知らせました。|Sirena favqulodda holatdan xabar berdi.|Сирена сообщила о происшествии.|2
兵士|へいし|askar|солдат|その[兵士]は、私に水をくれた。|O'sha askar menga suv berdi.|Солдат дал мне воды.|1
証拠|しょうこ|dalil|доказательство|彼らはまだ[証拠]を探している。|Ular hali dalil qidiryapti.|Они всё еще ищут доказательства.|1
犯す|おかす|(jinoyat, xato) qilmoq|совершать (преступление)|彼女は重大な失策を[犯した]。|U jiddiy xato qildi.|Она допустила серьезный промах.|1
支持|しじ|qo'llab-quvvatlash|поддержка|僕は君を全面的に[支持]する。|Seni to'liq qo'llab-quvvatlayman.|Я тебя полностью поддерживаю.|1
廃止|はいし|bekor qilish|отмена, упразднение|そんな悪い習慣は[廃止]すべきだ。|Bunday yomon odatni yo'qotish kerak.|От таких жестоких традиций надо избавляться.|1
襲う|おそう|hujum qilmoq|нападать, обрушиваться|台風が東京を[襲った]。|Tayfun Tokioga bostirib keldi.|Тайфун обрушился на Токио.|1
危機|きき|inqiroz, xavf|кризис|彼は[危機]にあっても冷静であった。|U inqirozda ham vazmin edi.|Он сохранял хладнокровие даже в критические моменты.|1
政策|せいさく|siyosat (chora)|политика (курс)|私は政府の教育[政策]には賛成できません。|Hukumatning ta'lim siyosatiga qo'shila olmayman.|Я не могу согласиться с правительственной образовательной политикой.|1
法案|ほうあん|qonun loyihasi|законопроект|会議に出席した人はその[法案]を支持した。|Yig'ilganlar qonun loyihasini qo'llab-quvvatladi.|Присутствовавшие на собрании поддержали законопроект.|1
破壊|はかい|vayron qilish|разрушение|竜巻で村全体が[破壊]された。|Quyun butun qishloqni vayron qildi.|Деревня была полностью разрушена смерчем.|1
緊急|きんきゅう|favqulodda, shoshilinch|экстренный, срочный|[緊急]の場合は、このボタンを押しなさい。|Favqulodda holatda shu tugmani bosing.|В случае чрезвычайной ситуации нажмите кнопку.|1
暴力|ぼうりょく|zo'ravonlik|насилие|彼の[暴力]にもうがまんできない。|Uning zo'ravonligiga ortiq chiday olmayman.|Я больше не могу терпеть его насилие.|1
英雄|えいゆう|qahramon|герой|彼は[英雄]のつもりだ。|U o'zini qahramon deb biladi.|Он считает себя героем.|1
権力|けんりょく|hokimiyat|власть|彼は絶対的な[権力]を持っている。|Unda mutlaq hokimiyat bor.|У него абсолютная власть.|1
名誉|めいよ|sharaf|честь|彼女はクラスの[名誉]だ。|U — sinfimiz sharafi.|Она — гордость своего класса.|1
判決|はんけつ|sud hukmi|приговор|彼女に有罪の[判決]が下った。|Unga aybdor degan hukm chiqdi.|Ей вынесли обвинительный приговор.|1
牧師|ぼくし|pastor|пастор|ボブは[牧師]になりました。|Bob pastor bo'ldi.|Боб стал пастором.|1
偏見|へんけん|xurofot, noxolis fikr|предубеждение|トムは同性愛に[偏見]がある。|Tomning gomoseksuallarga nisbatan noxolis fikri bor.|У Тома предвзятое мнение к однополой любви.|1
革命|かくめい|inqilob|революция|フランス[革命]についての論文を書いています。|Fransuz inqilobi haqida maqola yozyapman.|Я пишу диссертацию о Французской революции.|1
人民|じんみん|xalq|народ|王は[人民]を抑圧した。|Qirol xalqni ezdi.|Король притеснял свой народ.|1
禁じる|きんじる|taqiqlamoq|запрещать|彼女は喫煙を[禁じられた]。|Unga chekish taqiqlandi.|Ей было запрещено курить.|1
階級|かいきゅう|sinf, tabaqa|класс, сословие|彼は中流[階級]の出だ。|U o'rta tabaqadan chiqqan.|Он происходит из среднего класса.|1
移民|いみん|muhojir|иммигрант, иммиграция|アメリカは[移民]の国である。|Amerika — muhojirlar mamlakati.|Америка — страна иммигрантов.|1
矢|や|kamon o'qi|стрела|７歳の時、すでに自ら弓と[矢]を作った。|U yetti yoshida o'zi kamon va o'q yasagan.|В семь лет он уже сделал себе лук и стрелы.|1
改革|かいかく|islohot|реформа|彼は大学教育の[改革]を主張している。|U oliy ta'lim islohotini talab qilyapti.|Он настаивает на реформах в университетском образовании.|1
死刑|しけい|o'lim jazosi|смертная казнь|彼は[死刑]の廃止を主張した。|U o'lim jazosini bekor qilishni talab qildi.|Он настаивал на отмене смертной казни.|1
民族|みんぞく|millat, xalq|народ, этнос|我々は平和を愛する[民族]である。|Biz tinchliksevar xalqmiz.|Мы миролюбивая нация.|1
慣習|かんしゅう|urf-odat|обычай|その[慣習]は守らなくてはならない。|O'sha odatga amal qilish kerak.|Необходимо соблюдать этот обычай.|1
植民地|しょくみんち|mustamlaka|колония|ジンバブエはかつてイギリスの[植民地]だった。|Zimbabve bir paytlar Britaniya mustamlakasi edi.|Зимбабве когда-то было колонией Англии.|1
脅す|おどす|qo'rqitmoq, tahdid qilmoq|угрожать|誰かがその政治家を殺すと[脅した]。|Kimdir o'sha siyosatchini o'ldiraman deb tahdid qildi.|Кто-то угрожал убить этого политика.|1
正義|せいぎ|adolat|справедливость|[正義]のために戦う。|Adolat uchun kurashaman.|Я сражаюсь за справедливость.|1
反乱|はんらん|isyon|мятеж|軍隊は[反乱]を制圧した。|Qo'shin isyonni bostirdi.|Армия подавила бунт.|1
白状|はくじょう|iqror bo'lish|признание (вины)|彼は過ちをあからさまに[白状]した。|U xatosiga ochiq iqror bo'ldi.|Он честно признался в своих ошибках.|1
内閣|ないかく|vazirlar mahkamasi|кабинет министров|[内閣]は辞職するそうだ。|Mahkama iste'foga chiqarmish.|Говорят, что кабинет министров уйдёт в отставку.|1
警戒|けいかい|hushyorlik|настороженность|彼は我々を[警戒]しているようだ。|U bizdan ehtiyot bo'layotganga o'xshaydi.|Похоже, он опасается нас.|1
征服|せいふく|zabt etish|покорение, завоевание|彼はエベレストを[征服]した。|U Everestni zabt etdi.|Он покорил Эверест.|1
当選|とうせん|saylanish; yutib chiqish|избрание; выигрыш|メアリーは宝くじに[当選する]夢を見た。|Meri lotereyada yutganini tushida ko'rdi.|Мэри приснилось, что она выиграла в лотерею.|1
追跡|ついせき|ta'qib|преследование|その警官は泥棒を[追跡した]。|Politsiyachi o'g'rini ta'qib qildi.|Полисмен преследовал вора.|1
不当|ふとう|adolatsiz, noo'rin|несправедливый|そんな[不当な]提案は、拒否すべきだったのに。|Bunday noo'rin taklifni rad etish kerak edi.|Ты должен был отклонить такое несправедливое предложение.|1
特権|とっけん|imtiyoz|привилегия|その[特権]はもっぱらご婦人だけに限られている。|Bu imtiyoz faqat ayollarga berilgan.|Эта привилегия только для женщин.|1
条約|じょうやく|xalqaro shartnoma|договор (межд.)|[条約]の精神が没却されていた。|Shartnomaning mohiyati unutilgan edi.|Дух договора был предан забвению.|1
武装|ぶそう|qurollanish|вооружение|彼らはライフルで[武装]していた。|Ular miltiq bilan qurollangan edi.|Они были вооружены винтовками.|1
逃亡|とうぼう|qochish|побег|盗賊達は待っていた車で[逃亡]した。|O'g'rilar kutib turgan mashinada qochib ketdi.|Грабители скрылись на ожидавшей их машине.|1
協定|きょうてい|kelishuv|соглашение|首相が両国間の貿易[協定]に調印しました。|Bosh vazir ikki davlat savdo kelishuvini imzoladi.|Премьер-министр подписал торговое соглашение между двумя странами.|1
宣言|せんげん|deklaratsiya|декларация, провозглашение|その植民地は独立を[宣言した]。|Mustamlaka mustaqillik e'lon qildi.|Колония провозгласила независимость.|1
捜索|そうさく|qidiruv (yo'qolgan odamni)|розыск, поиски|嵐のため行方不明の子供の[捜索]ができなかった。|Bo'ron tufayli yo'qolgan bolani qidirib bo'lmadi.|Из-за бури мы не могли искать пропавшего ребёнка.|1
訴訟|そしょう|sud da'vosi|судебный иск|法廷はその[訴訟]に判決を下した。|Sud o'sha ish bo'yicha hukm chiqardi.|Суд вынес приговор по этому делу.|1
秩序|ちつじょ|tartib-intizom|порядок|警察は[秩序]を保ちます。|Politsiya tartibni saqlaydi.|Полиция поддерживает порядок.|1
逃走|とうそう|qochib ketish|бегство|[逃走した]囚人はまだ捕まっていない。|Qochgan mahbus hali tutilmadi.|Сбежавший заключенный всё еще не пойман.|1
侵略|しんりゃく|bosqin, agressiya|вторжение, агрессия|ヒトラーは１９３９年にポーランドを[侵略]した。|Gitler 1939-yilda Polshaga bostirib kirdi.|Гитлер вторгся в Польшу в 1939-м году.|1
樹立|じゅりつ|barpo etish|установление, учреждение|我々の究極の目標は世界平和を[樹立]することである。|Pirovard maqsadimiz — dunyo tinchligini barpo etish.|Наша конечная цель - мир во всём мире.|1
移住|いじゅう|ko'chib ketish|переселение|彼女の一家はブラジルへ[移住]して行った。|Uning oilasi Braziliyaga ko'chib ketdi.|Её семья перебралась в Бразилию.|1
滅ぼす|ほろぼす|yo'q qilmoq|губить, уничтожать|彼は酒で身を[滅ぼした]。|U ichkilikdan o'zini xarob qildi.|Алкоголь сгубил его здоровье.|1
奉仕|ほうし|xizmat (beg'araz)|служение|政治家は国民のために[奉仕]すべきだ。|Siyosatchi xalqqa xizmat qilishi kerak.|Политик должен служить народу.|1
捕虜|ほりょ|asir|пленный|彼は[捕虜]になった。|U asir tushdi.|Его взяли в плен.|1
弓|ゆみ|kamon|лук (оружие)|この[弓]は張りが強いです。|Bu kamonning ipi qattiq tortilgan.|Этот лук натянут туго.|1
詐欺|さぎ|firibgarlik|мошенничество|彼のしたことは手っ取り早く言えば[詐欺]だ。|Uning qilgani, qisqasi, firibgarlik.|Короче говоря, то, что он сделал, — обман.|1
領土|りょうど|hudud (davlat)|территория (страны)|彼らは帝国の[領土]を広げた。|Ular imperiya hududini kengaytirdi.|Они расширили владения Империи.|1
人質|ひとじち|garovdagi odam|заложник|遅かれ早かれ、[人質]達は解放されるだろう。|Ertami-kechmi garovdagilar ozod qilinadi.|Рано или поздно заложники будут освобождены.|1
議案|ぎあん|qonun loyihasi, taklif|законопроект|この[議案]は我々の政策に合っている。|Bu loyiha siyosatimizga mos.|Этот законопроект соответствует нашему политическому курсу.|1
会談|かいだん|muzokara (rasmiy)|переговоры|平和[会談]は今週始まる。|Tinchlik muzokaralari shu hafta boshlanadi.|Мирные переговоры начинаются на этой неделе.|1
背く|そむく|qarshi bormoq, buzmoq|нарушать, идти против|彼の行為は法律に[背いている]。|Uning ishi qonunga zid.|Его действия противозаконны.|1
強制|きょうせい|majburlash|принуждение|トムは私に箱を開けるよう[強制した]。|Tom meni qutini ochishga majbur qildi.|Том заставил меня открыть ящик.|1
中立|ちゅうりつ|betaraflik|нейтралитет|日本政府はその件に関しては[中立]の態度をとっている。|Yaponiya hukumati bu masalada betaraf turibdi.|Японское правительство занимает нейтральную позицию по этому делу.|1
侵す|おかす|buzmoq, tajovuz qilmoq|нарушать, посягать|憲法を[侵して]はならない。|Konstitutsiyani buzib bo'lmaydi.|Мы не должны нарушать Конституцию.|1
武力|ぶりょく|harbiy kuch|военная сила|国際紛争解決のために[武力]に訴えてはならない。|Xalqaro nizoni hal qilish uchun kuch ishlatmaslik kerak.|Мы не должны прибегать к оружию для разрешения международных споров.|1
原爆|げんばく|atom bombasi|атомная бомба|[原爆]は人類にとって重大な脅威だ。|Atom bombasi insoniyatga jiddiy tahdid.|Атомная бомба — большая угроза для человечества.|1
皇居|こうきょ|imperator saroyi|императорский дворец|最高裁判所は[皇居]の近くにある。|Oliy sud imperator saroyi yaqinida.|Верховный суд находится возле Императорского дворца.|1
侍|さむらい|samuray|самурай|太郎には[侍]の血が流れている。|Taroning tomirida samuray qoni oqadi.|В Таро течёт кровь самурая.|1
棄権|きけん|voz kechish, ovoz bermaslik|воздержание, отказ|今度の選挙は[棄権する]つもりだ。|Bu saylovda ovoz bermoqchi emasman.|Я не собираюсь голосовать на предстоящих выборах.|1
全滅|ぜんめつ|butunlay yo'q bo'lish|полное уничтожение|部隊は[全滅した]。|Bo'linma butunlay qirildi.|Отряд был полностью уничтожен.|1
失脚|しっきゃく|mavqeidan ayrilish|потеря поста|彼は放漫だったので[失脚]した。|U mas'uliyatsizligi uchun mavqeidan ayrildi.|Он лишился поста из-за своей безответственности.|1
反撃|はんげき|qarshi hujum|контратака|私たち[反撃す]べきだわ。|Biz qarshi hujum qilishimiz kerak.|Мы должны контратаковать.|1
抗争|こうそう|kurash, adovat|борьба, вражда|新聞は２党間の[抗争]を報じた。|Gazeta ikki partiya kurashi haqida yozdi.|Газета сообщила о борьбе между двумя партиями.|1
指令|しれい|buyruq, ko'rsatma|приказ, директива|消防隊は[指令]を受けてから５分以内で現場に来ていた。|O't o'chiruvchilar buyruqdan so'ng besh daqiqada yetib keldi.|Пожарные прибыли на место в течение пяти минут после вызова.|1
略奪|りゃくだつ|talon-toroj|грабёж|政府役人の豪邸が[略奪]された。|Hukumat amaldorining qasri talon-toroj qilindi.|Роскошный дом правительственного чиновника был ограблен.|1
国交|こっこう|diplomatik aloqalar|дипломатические отношения|それ以来カナダとイランの[国交]は断絶している。|O'shandan beri Kanada va Eron aloqalari uzilgan.|С тех пор дипломатические отношения между Канадой и Ираном разорваны.|1
潜入|せんにゅう|yashirin kirib olish|проникновение|彼は農夫に身をやつして城下町に[潜入]した。|U dehqon qiyofasida shaharga yashirin kirdi.|Он проник в призамковый город, переодевшись крестьянином.|1
捕まる|つかまる|qo'lga tushmoq|быть пойманным|泥棒は、現行犯で[捕まった]。|O'g'ri jinoyat ustida qo'lga tushdi.|Вор был пойман с поличным.|3
攻撃|こうげき|hujum|атака|みんなが僕の意見を[攻撃した]。|Hamma mening fikrimga hujum qildi.|Все набросились на моё мнение.|3
抗議|こうぎ|norozilik|протест|私はこれを[抗議]と解釈した。|Men buni norozilik deb tushundim.|Я истолковал это как протест.|1
殺人|さつじん|qotillik|убийство|彼は[殺人]を目撃した。|U qotillikni ko'rib qoldi.|Он стал свидетелем убийства.|1
支配|しはい|hukmronlik|господство, власть|妻は気分に[支配]されやすい。|Xotinim kayfiyatga tez beriladi.|Моя жена легко поддаётся настроению.|3
武器|ぶき|qurol|оружие|記憶のよさが彼の[武器]である。|Xotirasi kuchliligi — uning quroli.|Хорошая память — его оружие.|3
団体|だんたい|tashkilot, guruh|организация, группа|人権擁護[団体]は独裁的な政府に圧力をかけています。|Huquq himoyasi tashkilotlari hukumatga bosim o'tkazyapti.|Правозащитные организации давят на диктаторское правительство.|3
議会|ぎかい|parlament, kengash|парламент, собрание|[議会]はさいごにけんかになった。|Majlis oxiri janjalga aylandi.|Заседание в конце концов переросло в ссору.|3
証言|しょうげん|guvohlik|свидетельские показания|またヨハネは[証言]して言った。|Yuhanno yana guvohlik berib dedi.|И ещё засвидетельствовал Иоанн, говоря.|1
大衆|たいしゅう|keng omma|массы|その問題は[大衆]を当惑させた。|O'sha masala ommani esankiratdi.|Тот вопрос озадачил общественность.|1
文明|ぶんめい|sivilizatsiya|цивилизация|１９世紀は白人[文明]の時代だった。|XIX asr oq tanlilar sivilizatsiyasi davri edi.|XIX век был эпохой цивилизации белых.|3
世論|よろん|jamoatchilik fikri|общественное мнение|[世論]は非常に重要である。|Jamoatchilik fikri juda muhim.|Общественное мнение очень важно.|1
解放|かいほう|ozod qilish|освобождение|リンカーンは奴隷を[解放した]。|Linkoln qullarni ozod qildi.|Линкольн освободил рабов.|2
暴動|ぼうどう|g'alayon|бунт, беспорядки|[暴動]の噂が広まっていた。|G'alayon haqida mish-mish tarqalgan edi.|Ходили слухи о беспорядках.|1
不正|ふせい|adolatsizlik, noqonuniylik|несправедливость, нарушение|[不正]には抗議せざるをえない。|Adolatsizlikka norozilik bildirmay bo'lmaydi.|Нельзя не протестовать против несправедливости.|3
国境|こっきょう|davlat chegarasi|государственная граница|彼らは[国境]を越えて行った。|Ular chegaradan o'tib ketdi.|Они перешли границу.|3
爆弾|ばくだん|bomba|бомба|この[爆弾]はたくさんの人を殺すことができる。|Bu bomba ko'p odamni o'ldirishi mumkin.|Эта бомба может убить много людей.|1
党|とう|partiya; ishqiboz|партия; любитель|彼女は根っからのコーヒー[党]です。|U ashaddiy qahva ishqibozi.|Она заядлая любительница кофе.|3
大臣|だいじん|vazir|министр|私は[大臣]自身と話した。|Vazirning o'zi bilan gaplashdim.|Я говорил с самим министром.|3
デモ|デモ|namoyish|демонстрация|[デモ]に参加しようと思う。|Namoyishda qatnashmoqchiman.|Я думаю участвовать в демонстрации.|3
旗|はた|bayroq|флаг|[旗]を見失わないようにしろ。|Bayroqni ko'zdan qochirma.|Не теряй из виду флаг.|3
権威|けんい|obro', hokimiyat|авторитет|学生たちは[権威]に反抗した。|Talabalar hokimiyatga qarshi chiqdi.|Студенты восстали против власти.|1
紛争|ふんそう|nizo|конфликт|[紛争]のない人間社会はありえない。|Nizosiz jamiyat bo'lmaydi.|Человеческое общество без конфликтов невозможно.|1
儀式|ぎしき|marosim|церемония, обряд|この[儀式]は幾世代にもわたって伝わってきた。|Bu marosim avloddan avlodga o'tib kelgan.|Этот обряд передавался из поколения в поколение.|2
福祉|ふくし|farovonlik, ijtimoiy ta'minot|благосостояние|公共の[福祉]のために働く。|Jamiyat farovonligi uchun ishlayman.|Я работаю ради общественного блага.|1
法廷|ほうてい|sud (zali)|суд, зал суда|[法廷]は彼を死刑に処した。|Sud uni o'limga hukm qildi.|Суд приговорил его к смертной казни.|1
遭う|あう|(yomon narsaga) uchramoq|попасть (в беду), столкнуться|帰り道で事故に[遭った]。|Qaytishda avariyaga uchradim.|По дороге домой я попал в аварию.|2
改める|あらためる|o'zgartirmoq, tuzatmoq|исправить, изменить|悪い習慣を[改めよう]。|Yomon odatni tuzataylik.|Давай исправим вредную привычку.|2
欧州連合|おうしゅうれんごう|Yevropa Ittifoqi (〜連合: ittifoq)|Европейский союз|[欧州連合]の会議が開かれた。|Yevropa Ittifoqi yig'ilishi bo'lib o'tdi.|Состоялось заседание Европейского союза.|2
外交政策|がいこうせいさく|tashqi siyosat (〜政策: siyosat)|внешняя политика|政府の[外交政策]が変わった。|Hukumatning tashqi siyosati o'zgardi.|Внешняя политика правительства изменилась.|2
外務省|がいむしょう|Tashqi ishlar vazirligi (〜省: vazirlik)|министерство иностранных дел|父は[外務省]に勤めている。|Otam Tashqi ishlar vazirligida ishlaydi.|Отец работает в министерстве иностранных дел.|2
外務大臣|がいむだいじん|tashqi ishlar vaziri (〜大臣: vazir)|министр иностранных дел|[外務大臣]が会談に出席した。|Tashqi ishlar vaziri muzokarada qatnashdi.|Министр иностранных дел участвовал во встрече.|2
がけ崩れ|がけくずれ|jar ko'chkisi, qulash|обвал, оползень|大雨で[がけ崩れ]が起きた。|Kuchli yomg'irdan jar quladi.|Из-за ливня произошёл обвал.|2
河川|かせん|daryolar|реки|大雨で[河川]の水が増えた。|Yomg'irdan daryolar suvi ko'paydi.|Из-за дождей вода в реках поднялась.|2
貴族|きぞく|zodagon|аристократ|昔、[貴族]がこの家に住んでいた。|Qadimda bu uyda zodagonlar yashagan.|Раньше в этом доме жили аристократы.|2
救済|きゅうさい|yordam berib qutqarish|помощь, спасение|被災者の[救済]を急ぐ。|Jabrlanganlarga tezroq yordam beramiz.|Спешим помочь пострадавшим.|2
強化|きょうか|kuchaytirish|усиление|警備を[強化]する。|Qo'riqlashni kuchaytiramiz.|Усиливаем охрану.|2
憲法|けんぽう|konstitutsiya|конституция|[憲法]は国の基本の法だ。|Konstitutsiya davlatning asosiy qonuni.|Конституция — основной закон страны.|2
交通事故|こうつうじこ|yo'l-transport hodisasi|ДТП, авария|[交通事故]でけがをした。|Yo'l hodisasida jarohatlandim.|Я пострадал в аварии.|3
強盗事件|ごうとうじけん|talonchilik ishi (〜事件: jinoyat)|дело о грабеже|銀行で[強盗事件]があった。|Bankda talonchilik bo'ldi.|В банке произошло ограбление.|2
国際連合|こくさいれんごう|Birlashgan Millatlar Tashkiloti|Организация Объединённых Наций|[国際連合]は一九四五年にできた。|BMT 1945-yilda tuzilgan.|ООН основана в 1945 году.|2
国連|こくれん|BMT (qisqasi)|ООН|[国連]で演説した。|BMTda nutq so'zladi.|Он выступил в ООН.|2
財政的|ざいせいてき|moliyaviy|финансовый|市は[財政的]に苦しい。|Shahar moliyaviy qiyinchilikda.|Город в трудном финансовом положении.|2
再発防止|さいはつぼうし|takrorlanishining oldini olish (〜防止)|предотвращение повторения|事故の[再発防止]に努める。|Halokat takrorlanmasligi uchun harakat qilamiz.|Стараемся не допустить повторения аварии.|2
裁判|さいばん|sud|суд|[裁判]で無罪になった。|Sudda oqlandi.|Суд его оправдал.|2
財務省|ざいむしょう|Moliya vazirligi|министерство финансов|[財務省]が予算案を出した。|Moliya vazirligi byudjet loyihasini taqdim etdi.|Министерство финансов представило проект бюджета.|2
差し押さえる|さしおさえる|musodara qilmoq, xatlamoq|арестовать (имущество)|裁判所が家を[差し押さえた]。|Sud uyni xatladi.|Суд арестовал дом.|2
定める|さだめる|belgilamoq, o'rnatmoq|установить, определить|法律で税率を[定める]。|Soliq foizi qonun bilan belgilanadi.|Ставка налога устанавливается законом.|2
殺人事件|さつじんじけん|qotillik ishi|дело об убийстве|静かな町で[殺人事件]が起きた。|Tinch shaharchada qotillik yuz berdi.|В тихом городке произошло убийство.|2
次年度|じねんど|kelasi (moliya, o'quv) yil|следующий (учебный, финансовый) год|[次年度]の計画を立てる。|Kelasi yil rejasini tuzamiz.|Составляем план на следующий год.|2
死亡事故|しぼうじこ|o'limli halokat|авария со смертельным исходом|この道で[死亡事故]があった。|Bu yo'lda o'limli halokat bo'lgan.|На этой дороге была авария со смертельным исходом.|2
首脳|しゅのう|davlat rahbari|глава, лидер|各国の[首脳]が集まった。|Davlat rahbarlari to'plandi.|Собрались лидеры стран.|2
庶民|しょみん|oddiy xalq|простой народ|[庶民]の生活は苦しい。|Oddiy xalqning hayoti og'ir.|Простому народу живётся трудно.|2
選挙活動|せんきょかつどう|saylovoldi tashviqoti|предвыборная кампания|候補者が[選挙活動]を始めた。|Nomzod saylov tashviqotini boshladi.|Кандидат начал предвыборную кампанию.|2
捜査|そうさ|tergov, qidiruv|расследование|警察が事件を[捜査]している。|Politsiya ishni tergov qilyapti.|Полиция расследует дело.|2
地方公共団体|ちほうこうきょうだんたい|mahalliy hokimiyat (〜団体: tashkilot)|орган местного самоуправления|市や県は[地方公共団体]だ。|Shahar va viloyat mahalliy hokimiyat hisoblanadi.|Город и префектура — органы самоуправления.|2
駐車違反|ちゅうしゃいはん|noto'g'ri to'xtash (〜違反: qoidabuzarlik)|нарушение правил парковки|[駐車違反]で罰金を払った。|Noto'g'ri to'xtab, jarima to'ladim.|Я заплатил штраф за неправильную парковку.|2
天皇|てんのう|(Yaponiya) imperatori|император (Японии)|[天皇]がお言葉を述べた。|Imperator nutq so'zladi.|Император произнёс речь.|2
統一|とういつ|birlashtirish, bir xillik|объединение, единообразие|文字の大きさを[統一]する。|Harf o'lchamini bir xil qilamiz.|Приводим шрифт к единому размеру.|2
土砂崩れ|どしゃくずれ|ko'chki (〜崩れ: qulash)|оползень|[土砂崩れ]で道が通れない。|Ko'chkidan yo'l yopildi.|Дорога закрыта из-за оползня.|2
取り押さえる|とりおさえる|ushlab olmoq|схватить, задержать|駅員が男を[取り押さえた]。|Bekat xodimi erkakni ushlab oldi.|Служащий станции задержал мужчину.|2
取り組み|とりくみ|sa'y-harakat, ishga kirishish|усилия, меры|環境問題への[取り組み]が進む。|Ekologiya bo'yicha ishlar olg'a siljiyapti.|Продвигается работа над экологическими проблемами.|2
取り締まる|とりしまる|nazorat qilmoq, tartibga chaqirmoq|пресекать, контролировать|警察が違反を[取り締まる]。|Politsiya qoidabuzarlikni nazorat qiladi.|Полиция пресекает нарушения.|2
内閣総理大臣|ないかくそうりだいじん|Bosh vazir|премьер-министр|[内閣総理大臣]は国会で選ばれる。|Bosh vazirni parlament saylaydi.|Премьер-министра избирает парламент.|2
ねらう|ねらう|nishonga olmoq, ko'zlamoq|целиться, метить|優勝を[ねらって]いる。|G'oliblikni ko'zlayapmiz.|Мы метим на победу.|2
はんらん|はんらん|toshqin|наводнение, разлив|大雨で川が[はんらん]した。|Kuchli yomg'irdan daryo toshdi.|От ливня река вышла из берегов.|2
被災者|ひさいしゃ|ofatdan jabrlangan|пострадавший от бедствия|[被災者]に食べ物を送る。|Jabrlanganlarga oziq-ovqat yuboramiz.|Отправляем еду пострадавшим.|2
被災地|ひさいち|ofat bo'lgan hudud (〜地: joy)|зона бедствия|[被災地]でボランティアをした。|Ofat hududida ko'ngilli bo'ldim.|Я был волонтёром в зоне бедствия.|2
非常に|ひじょうに|nihoyatda|чрезвычайно|この問題は[非常に]難しい。|Bu masala nihoyatda qiyin.|Эта задача чрезвычайно трудная.|4
一人暮らし|ひとりぐらし|yolg'iz yashash|жизнь в одиночку|大学から[一人暮らし]を始めた。|Universitetdan beri yolg'iz yashayman.|С университета живу один.|2
避難|ひなん|xavfsiz joyga ko'chish, evakuatsiya|эвакуация|地震の時は公園に[避難]する。|Zilzilada bog'ga chiqamiz.|При землетрясении эвакуируемся в парк.|2
武士|ぶし|samuray, jangchi|самурай, воин|江戸時代の[武士]の生活を調べる。|Edo davri samuraylari hayotini o'rganaman.|Изучаю жизнь самураев эпохи Эдо.|2
復旧|ふっきゅう|qayta tiklash|восстановление|電車は昼に[復旧]した。|Poyezd qatnovi tushda tiklandi.|Движение поездов восстановили к полудню.|2
保険金|ほけんきん|sug'urta puli|страховая выплата|事故の後、[保険金]が下りた。|Halokatdan keyin sug'urta puli berildi.|После аварии выплатили страховку.|2
滅びる|ほろびる|yo'q bo'lmoq, halok bo'lmoq|погибнуть, исчезнуть|恐竜は大昔に[滅びた]。|Dinozavrlar qadimda qirilib ketgan.|Динозавры вымерли в глубокой древности.|2
野党|やとう|muxolifat partiyasi|оппозиционная партия|[野党]が法案に反対した。|Muxolifat qonun loyihasiga qarshi chiqdi.|Оппозиция выступила против законопроекта.|2
行方|ゆくえ|qayerga ketgani, daragi|местонахождение, куда делся|犬の[行方]が分からない。|Itning daragi yo'q.|Неизвестно, куда пропала собака.|2
予算案|よさんあん|byudjet loyihasi (〜案: loyiha)|проект бюджета|国会で[予算案]が通った。|Parlamentda byudjet loyihasi qabul qilindi.|Парламент принял проект бюджета.|2
与党|よとう|hukmron partiya|правящая партия|選挙で[与党]が勝った。|Saylovda hukmron partiya g'olib bo'ldi.|На выборах победила правящая партия.|2
確保|かくほ|ta'minlab qo'yish, band qilish|обеспечение, резервирование|早く行って席を[確保]した。|Erta borib joy band qildim.|Я пришёл пораньше и занял место.|2
スピード違反|スピードいはん|tezlikni oshirish|превышение скорости|[スピード違反]で罰金を取られた。|Tezlikni oshirib, jarima to'ladim.|Меня оштрафовали за превышение скорости.|2
警察|けいさつ|politsiya|полиция|[警察]を呼んでください。|Politsiyani chaqiring.|Вызовите полицию.|4
火事|かじ|yong'in|пожар|近くで[火事]があった。|Yaqin joyda yong'in chiqdi.|Поблизости был пожар.|4
事故|じこ|avariya, falokat|авария|車の[事故]を見た。|Avtohalokatni ko'rdim.|Я видел автомобильную аварию.|4
戦争|せんそう|urush|война|[戦争]はよくない。|Urush yaxshi emas.|Война — это плохо.|4
政治|せいじ|siyosat|политика|[政治]に興味がない。|Siyosatga qiziqmayman.|Политика меня не интересует.|4
社会|しゃかい|jamiyat|общество|[社会]に出て働く。|Jamiyatga qo'shilib ishlayman.|Выхожу в мир и работаю.|4
市民|しみん|fuqaro, shaharlik|горожанин, гражданин|[市民]のための図書館です。|Shaharliklar uchun kutubxona.|Это библиотека для горожан.|4
市|し|shahar|город (адм.)|この[市]は人口が多い。|Bu shaharda aholi ko'p.|В этом городе большое население.|4
国際|こくさい|xalqaro|международный|[国際]電話をかける。|Xalqaro qo'ng'iroq qilaman.|Звоню за границу.|4
世界|せかい|dunyo, jahon, olam|мир|[世界]を旅行したい。|Dunyo bo'ylab sayohat qilgim keladi.|Хочу путешествовать по миру.|4
アジア|アジア|Osiyo|Азия|日本は[アジア]にある。|Yaponiya Osiyoda joylashgan.|Япония находится в Азии.|4
アメリカ|アメリカ|Amerika, AQSH|Америка|[アメリカ]から友達が来た。|Amerikadan do'stim keldi.|Из Америки приехал друг.|4
アフリカ|アフリカ|Afrika|Африка|[アフリカ]には象がいる。|Afrikada fillar bor.|В Африке живут слоны.|4
西洋|せいよう|G'arb, Yevropa|Запад, Европа|[西洋]の音楽を聞く。|G'arb musiqasini tinglayman.|Слушаю западную музыку.|4
規則|きそく|qoida|правило|学校の[規則]を守る。|Maktab qoidasiga rioya qilaman.|Соблюдаю школьные правила.|4
都|と|poytaxt; Tokio (ma'muriy)|столица; г. Токио (адм.)|東京[都]に住んでいます。|Tokio shahrida yashayman.|Живу в Токио.|4
盗む|ぬすむ|o'g'irlamoq|красть|誰かが私の自転車を[盗んだ]。|Kimdir velosipedimni o'g'irlabdi.|Кто-то украл мой велосипед.|4
# Tabiat va ekologiya
環境|かんきょう|atrof-muhit, sharoit|окружающая среда, условия|[環境]を守るために、ごみを減らそう。|Atrof-muhitni asrash uchun chiqindini kamaytiraylik.|Давайте сокращать отходы ради охраны среды.|3
地震|じしん|zilzila|землетрясение|日本は[地震]が多い国だ。|Yaponiya zilzila ko'p bo'ladigan mamlakat.|Япония — страна, где часто бывают землетрясения.|4
洪水|こうずい|suv toshqini|наводнение|大雨で[洪水]が起きた。|Kuchli yomg'irdan suv toshqini bo'ldi.|Из-за ливня случилось наводнение.|1
気候|きこう|iqlim|климат|この島は一年中[気候]が暖かい。|Bu orolning iqlimi yil bo'yi iliq.|На этом острове круглый год тёплый климат.|3
湿度|しつど|namlik|влажность|日本の夏は[湿度]が高い。|Yaponiyada yozda namlik yuqori bo'ladi.|Летом в Японии высокая влажность.|3
資源|しげん|resurs|ресурсы|水は大切な[資源]だ。|Suv qimmatli resursdir.|Вода — ценный ресурс.|3
汚染|おせん|ifloslanish|загрязнение|工場の水で川が[汚染]された。|Zavod suvidan daryo ifloslandi.|Река загрязнена стоками завода.|3
自然|しぜん|tabiat; tabiiy|природа; естественный|休みの日は[自然]の中で過ごしたい。|Dam olish kunini tabiat qo'ynida o'tkazgim keladi.|Выходные хочется проводить на природе.|3
砂漠|さばく|cho'l, sahro|пустыня|[砂漠]では昼と夜の温度差が大きい。|Cho'lda kunduz va tun harorati farqi katta.|В пустыне большая разница между дневной и ночной температурой.|3
枯れる|かれる|qurimoq (o'simlik)|вянуть, засыхать|水をやらなかったので、花が[枯れた]。|Suv quymaganim uchun gul qurib qoldi.|Я не поливал цветы, и они завяли.|2
育てる|そだてる|o'stirmoq, tarbiyalamoq|выращивать, воспитывать|庭でトマトを[育てて]いる。|Hovlida pomidor o'stiraman.|Я выращиваю помидоры в саду.|4
絶滅|ぜつめつ|butunlay qirilib ketish|вымирание|この動物は[絶滅]の危機にある。|Bu hayvon yo'qolib ketish xavfi ostida.|Это животное находится под угрозой вымирания.|3
景色|けしき|manzara|пейзаж, вид|山の上からの[景色]は素晴らしい。|Tog' tepasidan manzara ajoyib.|С вершины горы открывается прекрасный вид.|4
津波|つなみ|sunami|цунами|地震の後は[津波]に注意してください。|Zilziladan keyin sunamidan ehtiyot bo'ling.|После землетрясения остерегайтесь цунами.|1
太陽|たいよう|quyosh|солнце|[太陽]が雲の後ろに隠れた。|Quyosh bulut ortiga yashirindi.|Солнце скрылось за облаками.|3
地球|ちきゅう|Yer shari|Земля, земной шар|[地球]は太陽の周りを回る。|Yer Quyosh atrofida aylanadi.|Земля вращается вокруг Солнца.|3
丘|おか|tepalik|холм|[丘]の上から彼の家が見えた。|Tepalikdan uning uyi ko'rindi.|С вершины холма виднелся его дом.|3
嵐|あらし|bo'ron|буря, шторм|[嵐]のため出発できなかった。|Bo'ron tufayli yo'lga chiqa olmadik.|Из-за бури я не смог выехать.|3
馬|うま|ot|лошадь|[馬]に乗ることができますか？|Ot mina olasizmi?|Вы умеете ездить на лошади?|3
成長|せいちょう|o'sish, ulg'ayish|рост|蝶は[成長]した毛虫である。|Kapalak — voyaga yetgan qurt.|Бабочка - это зрелая гусеница.|3
飼う|かう|(hayvon) boqmoq|держать (животное)|彼は、二匹猫を[飼っている]。|U ikkita mushuk boqadi.|У него два кота.|3
光景|こうけい|ko'rinish, manzara|зрелище, сцена|その[光景]を見てぎょっとした。|O'sha manzarani ko'rib cho'chib tushdim.|Я был в ужасе от увиденного.|3
天候|てんこう|ob-havo|погода|「いつ戻りますか」「[天候]次第です」|"Qachon qaytasiz?" "Ob-havoga bog'liq."|"Когда вы вернётесь?" - "Зависит от погоды".|3
沈む|しずむ|cho'kmoq, botmoq|тонуть, заходить (о солнце)|太陽は東から昇り、西へ[沈む]。|Quyosh sharqdan chiqib, g'arbga botadi.|Солнце встаёт на востоке и садится на западе.|3
植物|しょくぶつ|o'simlik|растение|その毒性のある[植物]から離れているべきです。|O'sha zaharli o'simlikdan uzoqroq turing.|Следует держаться подальше от этого ядовитого растения.|3
氷|こおり|muz|лёд|熱によって[氷]は水に変わる。|Issiqda muz suvga aylanadi.|Под воздействием тепла лёд превращается в воду.|3
種|たね|urug'|семя|リンゴの木が[種]から成長するとは知らなかった。|Olma daraxti urug'dan o'sishini bilmasdim.|Я не знал, что яблони вырастают из семечек.|3
桜|さくら|sakura, olcha guli|сакура|[桜]の花は今が見頃です。|Sakuraning ayni ochilgan payti.|Сейчас самое время любоваться цветами вишни.|3
牛|うし|sigir, qoramol|корова|彼らは[牛]と馬を飼っている。|Ular sigir va ot boqadi.|Они разводят коров и лошадей.|3
宇宙|うちゅう|koinot|космос, вселенная|かつては、地球が[宇宙]の中心であると思われていた。|Bir vaqtlar Yer koinotning markazi deb o'ylangan.|Раньше Земля считалась центром Вселенной.|3
霧|きり|tuman|туман|[霧]のほか、何もみえなかった。|Tumandan boshqa hech narsa ko'rinmadi.|Я не видел ничего, кроме тумана.|3
頂上|ちょうじょう|cho'qqi|вершина|私は富士山の[頂上]に登った。|Men Fudzi cho'qqisiga chiqdim.|Я поднялся на вершину горы Фудзи.|3
岩|いわ|qoya|скала|里さんは[岩]の上に立っていました。|Sato-san qoya ustida turardi.|Сато стоял на вершине скалы.|3
吠える|ほえる|hurmoq|лаять|犬が郵便屋さんに[吠えた]。|It pochtachiga hurdi.|Собака облаяла почтальона.|3
煙|けむり|tutun|дым|部屋には[煙]が充満していた。|Xona tutunga to'lgan edi.|Комната была полна дыма.|3
餌|えさ|yem|корм|動物に[餌]を与えないで下さい。|Hayvonlarga yem bermang.|Пожалуйста, не кормите животных.|3
芝生|しばふ|maysazor|газон|彼らは[芝生]の上に横になっていた。|Ular maysa ustida yotardi.|Они лежали на лужайке.|3
波|なみ|to'lqin|волна|船は[波]にほんろうされている。|Kemani to'lqinlar chayqatyapti.|Корабль был игрушкой волн.|3
凍る|こおる|muzlamoq|замерзать|水は摂氏０度で[凍る]。|Suv 0 darajada muzlaydi.|Вода замерзает при нуле градусов Цельсия.|3
刈る|かる|o'rmoq, qirqmoq|косить, стричь|彼女は髪を短く[刈って]もらった。|U sochini kalta qirqtirdi.|Она коротко постриглась.|3
猿|さる|maymun|обезьяна|その山で少なからぬ[猿]が発見された。|O'sha tog'da ancha maymun topildi.|На горе обнаружили немало обезьян.|3
畑|はたけ|dala, polizlar|поле, огород|[畑]は面積が３００エーカー以上ある。|Dalaning maydoni 300 akrdan ortiq.|Площадь поля составляет более трёхсот акров.|3
陰|かげ|soya, pana|тень, укрытие|彼はその木の[陰]に隠れた。|U daraxt panasiga yashirindi.|Он спрятался за деревом.|3
作物|さくもつ|ekin|урожай, культуры|嵐は[作物]に大損害を与えた。|Bo'ron ekinlarga katta zarar yetkazdi.|Буря нанесла большой ущерб посевам.|3
雷|かみなり|momaqaldiroq|гром, молния|[雷]が鳴ると、雨が降り始めた。|Momaqaldiroq bo'lib, yomg'ir yog'a boshladi.|Грянул гром, и начался дождь.|3
虎|とら|yo'lbars|тигр|[虎]は肉食動物です。|Yo'lbars go'shtxo'r hayvon.|Тигр — плотоядное животное.|3
収穫|しゅうかく|hosil|урожай|その洪水は農作物の[収穫]に多大な損害を与えた。|Toshqin hosilga katta zarar yetkazdi.|Потоп нанес большой урон урожаю.|3
影|かげ|soya|тень|その少女は自分の[影]におびえていた。|Qizcha o'z soyasidan qo'rqardi.|Девушка пугалась собственной тени.|3
眺め|ながめ|manzara, ko'rinish|вид|山頂からの[眺め]は壮観だった。|Tog' cho'qqisidan manzara muhtasham edi.|Вид с вершины горы был грандиозным.|3
気温|きおん|havo harorati|температура воздуха|今日の最低[気温]は３℃だった。|Bugun eng past harorat 3 daraja bo'ldi.|Минимальная температура сегодня составила 3 °C.|3
風景|ふうけい|manzara, peyzaj|пейзаж|この辺りの[風景]はとても美しい。|Bu atrofning manzarasi juda go'zal.|Пейзажи в этой местности очень красивые.|3
生える|はえる|o'smoq, unmoq|расти (о растениях)|大草原には木が[生えない]。|Dashtda daraxt o'smaydi.|Деревья не растут в прериях.|3
保護|ほご|himoya, muhofaza|охрана, защита|鯨は[保護]されなければ、絶滅するだろう。|Kitlar himoya qilinmasa, qirilib ketadi.|Если китов не защищать, они вымрут.|3
香り|かおり|xushbo'y hid|аромат|春の花の[香り]が漂っていた。|Bahor gullarining isi taralardi.|Воздух был полон ароматами весенних цветов.|3
巣|す|uya, in|гнездо|世界は奇人の[巣]だ。|Dunyo g'alati odamlar makoni.|Мир - это клетка для безумных.|3
象|ぞう|fil|слон|[象]は絶滅する危険がある。|Fillar yo'qolib ketish xavfida.|Слонам угрожает вымирание.|3
谷|たに|vodiy|долина|[谷]の間を川が流れている。|Vodiydan daryo oqib o'tadi.|Через долину течёт река.|3
地平線|ちへいせん|ufq|горизонт|太陽が[地平線]の下に沈みつつある。|Quyosh ufqqa botyapti.|Солнце заходит за горизонт.|3
摘む|つむ|termoq (gul)|срывать, собирать|彼女は花を[摘んだ]。|U gul terdi.|Она нарвала цветов.|3
農業|のうぎょう|qishloq xo'jaligi|сельское хозяйство|政府は[農業]にもっと投資するべきだ。|Hukumat qishloq xo'jaligiga ko'proq sarmoya kiritishi kerak.|Правительство должно вкладывать больше денег в сельское хозяйство.|3
尾|お|dum; oxiri|хвост|犬が[尾]を振っている。|It dumini likillatyapti.|Собака виляет хвостом.|3
翼|つばさ|qanot|крыло|天使には一対の[翼]が、悪魔にはしっぽがある。|Farishtaning bir juft qanoti, shaytonning dumi bor.|У ангелов есть пара крыльев, а у дьявола — хвост.|3
大陸|たいりく|qit'a|континент|地球上には７つの[大陸]がある。|Yer yuzida yettita qit'a bor.|На Земле семь континентов.|3
蚊|か|chivin|комар|[蚊]に刺された。|Meni chivin chaqdi.|Меня искусали комары.|3
生き物|いきもの|jonzot|живое существо|人間はいわば感情に左右される[生き物]である。|Inson hissiyotga beriladigan jonzot.|Человек - это существо, находящееся в плену своих страстей, если так можно выразиться.|3
霜|しも|qirov|иней|今朝、地面は[霜]で覆われていた。|Bugun ertalab yerni qirov qoplagan edi.|Этим утром земля была покрыта инеем.|3
梅雨|つゆ|yomg'irli mavsum|сезон дождей|日本では[梅雨]は普通六月に始まる。|Yaponiyada yomg'ir mavsumi odatda iyunda boshlanadi.|В Японии сезон дождей обычно начинается в июне.|3
炎|ほのお|alanga|пламя|硫黄は青い[炎]を上げて燃える。|Oltingugurt ko'k alanga bilan yonadi.|Сера горит синим пламенем.|3
湿気|しっけ|nam, zax|влага, сырость|当地の夏はひどく[湿気]が多い。|Bu yerda yoz juda nam.|Летом здесь очень влажно.|3
衛星|えいせい|yo'ldosh|спутник|月は地球のただ一つの[衛星]である。|Oy — Yerning yagona yo'ldoshi.|Луна - единственный спутник Земли.|3
大気|たいき|atmosfera, havo|атмосфера|[大気]が排気ガスで汚染された。|Havo ishlatilgan gazdan ifloslandi.|Воздух был загрязнен выхлопными газами.|3
灰|はい|kul|пепел|すべては燃えて[灰]となった。|Hammasi yonib kul bo'ldi.|Всё сгорело дотла.|3
陸|りく|quruqlik|суша|[陸]が見えてきた。|Quruqlik ko'rina boshladi.|Показалась суша.|3
蒸し暑い|むしあつい|dim|душный|彼は部屋が[蒸し暑]すぎると文句を言った。|U xona dim deb shikoyat qildi.|Он пожаловался на то, что в комнате слишком душно.|3
野|の|dala|поле|ここに[野]の花がたくさんある。|Bu yerda dala gullari ko'p.|Здесь много полевых цветов.|3
澄む|すむ|tiniq bo'lmoq|быть прозрачным|川の水はとても[澄んでいた]。|Daryo suvi juda tiniq edi.|Вода в реке была очень чистой.|3
予報|よほう|ob-havo prognozi|прогноз|今夜の[予報]は雨である。|Prognozga ko'ra kechqurun yomg'ir.|Сегодня вечером обещают дождь.|3
湾|わん|ko'rfaz|залив|その空港は大阪[湾]にあります。|O'sha aeroport Osaka ko'rfazida.|Аэропорт находится в Осакском заливе.|3
露|つゆ|shudring|роса|[露]は太陽が昇ると蒸発した。|Quyosh chiqqach shudring bug'lanib ketdi.|Когда солнце поднялось, роса испарилась.|3
梅|うめ|olxo'ri (yapon)|японская слива|[梅]の花は今週が見頃です。|Olxo'ri guli shu hafta ayni ochilgan.|Любоваться цветами сливы лучше всего на этой неделе.|3
貝|かい|chig'anoq|моллюск, ракушка|[貝]は好きではない。|Mollyuskni yoqtirmayman.|Не люблю моллюсков.|3
熱帯|ねったい|tropik mintaqa|тропики|[熱帯]の太陽は容赦なくぎらぎら照り付けた。|Tropik quyoshi ayovsiz qizdirdi.|Солнце в тропиках беспощадно слепило.|3
蒔く|まく|sepmoq (urug')|сеять|農夫が畑に種を[蒔いて]いる。|Dehqon dalaga urug' sepyapti.|Крестьянин сеет семена на поле.|3
殻|から|qobiq, po'choq|скорлупа, панцирь|卵の[殻]は壊れやすい。|Tuxum po'chog'i mo'rt.|Яичная скорлупа легко бьется.|3
地面|じめん|yer yuzi|земля, поверхность|[地面]は雪で覆われている。|Yerni qor qoplagan.|Земля покрыта снегом.|2
麓|ふもと|tog' etagi|подножие горы|山の[麓]に日が昇るが早いかただ一人山を登り始めた。|Tog' etagida quyosh chiqishi bilan u yolg'iz yuqoriga yo'l oldi.|Она начала подниматься в гору в одиночку, едва солнце забрезжило над склоном.|2
温泉|おんせん|issiq buloq|горячий источник|その町は[温泉]で有名です。|O'sha shahar issiq buloqlari bilan mashhur.|Этот город известен горячими источниками.|2
群れ|むれ|to'da, suruv|стая, стадо|これらの雲は白い羊の[群れ]のように見える。|Bu bulutlar oq qo'y suruviga o'xshaydi.|Эти облака выглядят как стадо белых барашков.|2
照らす|てらす|yoritmoq|освещать|月の光が湖を[照らしていた]。|Oy nuri ko'lni yoritardi.|Луна освещала озеро.|2
日差し|ひざし|quyosh nuri|солнечные лучи|少年は春の[日差し]を浴びて仰向けに寝ていた。|Bola bahor quyoshida chalqancha yotardi.|Мальчик лежал на спине, купаясь в лучах весеннего солнца.|2
水平線|すいへいせん|ufq (dengizda)|морской горизонт|太陽が[水平線]の下に沈んだ。|Quyosh dengiz ufqiga botdi.|Солнце скрылось за горизонтом.|2
日の出|ひので|quyosh chiqishi|восход солнца|[日の出]はまだです。|Quyosh hali chiqmadi.|Солнце еще не взошло.|2
火山|かざん|vulqon|вулкан|その種は[火山]の噴火後、衰えた。|O'sha tur vulqon otilgach kamayib ketdi.|Эти виды пришли в упадок после извержения вулкана.|2
虹|にじ|kamalak|радуга|[虹]は最も美しい自然現象の１つだ。|Kamalak — eng go'zal tabiat hodisalaridan biri.|Радуга - одно из красивейших природных явлений.|2
吹雪|ふぶき|qor bo'roni|метель|[吹雪]でえらい目に遭った。|Qor bo'ronida boshimga ko'p kun tushdi.|Мы попали в ужасную метель.|2
夕立|ゆうだち|yozgi jala (kechki)|вечерний ливень|[夕立に遭いました]。|Jala ostida qoldik.|Я попал под ливень.|2
紅葉|こうよう|barglarning kuzda qizarishi|покраснение листвы осенью|木の葉は秋に[紅葉する]。|Kuzda daraxt barglari qizaradi.|Осенью листья на деревьях желтеют.|2
牧場|ぼくじょう|yaylov, ferma|пастбище, ранчо|あの[牧場]には乳牛がたくさんいる。|O'sha fermada sog'in sigir ko'p.|На том пастбище много коров.|2
水面|すいめん|suv yuzasi|поверхность воды|１枚の落ち葉が[水面]に浮かんでいた。|Suv yuzida bitta barg suzib yurardi.|Опавший лист плыл по поверхности воды.|2
生存|せいぞん|tirik qolish, yashash|выживание, существование|もし水が無ければ、人間は[生存]できないだろう。|Suv bo'lmasa, inson yashay olmasdi.|Если бы не было воды, существование человечества было бы невозможно.|2
静まる|しずまる|tinchimoq|стихать|嵐は数時間[静まらなかった]。|Bo'ron bir necha soat tinmadi.|Шторм не утихал несколько часов.|2
照る|てる|charaqlamoq|светить, сиять|降っても[照って]も、その試合は行われる。|Yomg'ir yog'sa ham, quyosh chiqsa ham o'yin bo'ladi.|Матч состоится при любой погоде.|2
実る|みのる|meva tugmoq, pishmoq|созревать, плодоносить|[実る]ほど頭の下がる稲穂かな。|Sholi pishgani sari boshini egadi.|Чем умнее, тем скромнее.|2
平野|へいや|tekislik|равнина|私たちは山の上から[平野]を見下ろした。|Tog' tepasidan tekislikka qaradik.|С вершины горы мы посмотрели вниз на равнину.|2
噴火|ふんか|vulqon otilishi|извержение|その火山は突然[噴火し]、多くの人が亡くなった。|Vulqon to'satdan otilib, ko'p odam halok bo'ldi.|Вулкан неожиданно начал извержение, много людей погибло.|2
竹|たけ|bambuk|бамбук|林に[竹]が目立つ。|O'rmonda bambuk ko'zga tashlanadi.|Бамбук выделяется в лесу.|2
茂る|しげる|qalin o'smoq|густо расти|丘には低い木がたくさん[茂っている]。|Tepalikda past daraxtlar qalin o'sgan.|Холм густо зарос низкими деревьями.|2
淡水|たんすい|chuchuk suv|пресная вода|サケは[淡水]で産卵する。|Losos chuchuk suvda uvildiriq tashlaydi.|Лосось мечет икру в пресной воде.|2
快晴|かいせい|ochiq, musaffo havo|ясная погода|１０月には[快晴]の日が多い。|Oktabrda ochiq kunlar ko'p.|В октябре бывает много ясных дней.|2
漁業|ぎょぎょう|baliqchilik|рыболовство|その島には[漁業]を営む人たちが住んでいた。|U orolda baliqchilar yashardi.|На том острове жили люди, занимавшиеся рыбным промыслом.|2
流域|りゅういき|daryo havzasi|бассейн реки|激しい雨がその[流域]に洪水をもたらした。|Kuchli yomg'ir havzada toshqin keltirib chiqardi.|Сильные дожди вызвали разлив реки и наводнение.|2
農場|のうじょう|ferma|ферма|彼は朝から晩まで[農場]で働く。|U ertadan kechgacha fermada ishlaydi.|Он с утра до вечера работает на ферме.|1
惑星|わくせい|sayyora|планета|地球は恒星ではなく[惑星]です。|Yer yulduz emas, sayyora.|Земля - это не звезда, а планета.|1
栽培|さいばい|yetishtirish|выращивание (растений)|彼女は薔薇を[栽培]した。|U atirgul yetishtirdi.|Она выращивала розы.|1
昆虫|こんちゅう|hasharot|насекомое|趣味は[昆虫]を集めることです。|Mashg'ulotim — hasharot yig'ish.|Мое хобби — собирать насекомых.|1
崖|がけ|jar|обрыв, утёс|「その切り立った[崖]には近づかないで」と彼女が叫んだ。|"O'sha tik jarga yaqinlashma!" deb qichqirdi u.|"Не приближайся к тому отвесному обрыву!" - закричала она.|1
浜辺|はまべ|dengiz bo'yi|морской берег|子供たちは[浜辺]で砂の城を作っている。|Bolalar qirg'oqda qumdan qal'a yasayapti.|Дети строят на пляже замки из песка.|1
蝶|ちょう|kapalak|бабочка|私は美しい[蝶]を捕まえた。|Chiroyli kapalak tutdim.|Я поймал красивую бабочку.|1
野生|やせい|yovvoyi|дикий|[野生の]動物たちが草原を歩き回っていた。|Yovvoyi hayvonlar dashtda kezib yurardi.|Дикие животные бродили по равнине.|1
火星|かせい|Mars|Марс|[火星]へ旅行できる日も遠くはあるまい。|Marsga sayohat qiladigan kun ham uzoq bo'lmasa kerak.|Недалёк тот день, когда мы сможем полететь на Марс.|1
日向|ひなた|oftobro'ya|солнечное место|子供達は[日なた]で遊んでいた。|Bolalar oftobda o'ynardi.|Дети играли на солнце.|1
檻|おり|qafas|клетка|動物を[檻]にいれてくれ。|Hayvonni qafasga sol.|Посади животных в клетку.|1
潮|しお|dengiz suvi, suv ko'tarilishi|морская вода, прилив|海に近付いてきたんだね。[潮]の香りがする。|Dengizga yaqinlashdik-a. Dengiz hidi kelyapti.|Мы уже близко к морю. Я чувствую запах морской воды.|1
氾濫|はんらん|daryo toshishi|разлив, наводнение|台風で川が[氾濫した]。|Tayfundan daryo toshdi.|По причине урагана река вышла из берегов.|1
腐敗|ふはい|chirish; korrupsiya|гниение; коррупция|発酵と[腐敗]の違いは何ですか？|Achish bilan chirishning farqi nima?|В чём разница между брожением и разложением?|1
豊作|ほうさく|mo'l hosil|богатый урожай|米作は今年[豊作]だ。|Bu yil sholi hosili mo'l.|В этом году богатый урожай риса.|1
家畜|かちく|chorva|домашний скот|飢饉のために、[家畜]が餓死した。|Ocharchilikdan chorva qirilib ketdi.|Из-за нехватки кормов скот умер от голода.|1
斜面|しゃめん|qiyalik|склон|彼は険しい[斜面]をじっと見た。|U tik qiyalikka tikilib qaradi.|Он пристально посмотрел на крутой склон.|1
暴風|ぼうふう|kuchli shamol, bo'ron|шторм, ураган|[暴風]のため私たちの飛行機は離陸できなかった。|Bo'ron sababli samolyotimiz ucha olmadi.|Наш самолет не смог взлететь из-за шторма.|1
花びら|はなびら|gulbarg|лепесток|薔薇の[花びら]はとても繊細だ。|Atirgul barglari juda nozik.|Лепестки розы очень изящны.|1
満月|まんげつ|to'lin oy|полнолуние|今夜は[満月]が見られる。|Bugun kechasi to'lin oy ko'rinadi.|Сегодня вечером можно будет наблюдать полнолуние.|1
沼|ぬま|botqoq, ko'lmak|болото|その[沼]にはサギがたくさん住んでいる。|O'sha botqoqda qarqaralar ko'p.|На этих болотах живёт много цапель.|1
凶作|きょうさく|yomon hosil|неурожай|米作は今年は[凶作]だ。|Bu yil sholi hosili yomon.|В этом году неурожай риса.|1
天災|てんさい|tabiiy ofat|стихийное бедствие|地震や洪水は[天災]です。|Zilzila va toshqin tabiiy ofatdir.|Землетрясения и наводнения - это стихийные бедствия.|1
漁村|ぎょそん|baliqchilar qishlog'i|рыбацкая деревня|トムは小さな[漁村]に住んでいた。|Tom kichik baliqchilar qishlog'ida yashardi.|Том жил в маленькой рыбацкой деревне.|1
火花|ひばな|uchqun|искра|小さな[火花]はしばしば大きな炎を起こす。|Kichik uchqundan ko'pincha katta alanga chiqadi.|Из маленькой искры загорается большое пламя.|1
兎|うさぎ|quyon|кролик, заяц|次の[兎]の飼育当番は彼らです。|Quyonlarga qarash navbati endi ularniki.|Следующими за кроликами ухаживают они.|3
鼠|ねずみ|sichqon, kalamush|мышь, крыса|この船には[鼠]がいっぱいいる。|Bu kema kalamushga to'la.|На этом корабле полно крыс.|3
羽|はね|pat, qanot|перо, крыло|立派な[羽]が立派な鳥をつくる。|Chiroyli pat chiroyli qush qiladi.|Красивые перья делают красивую птицу.|3
実|み|meva, hosil|плод|木の価値はその[実]でわかる。|Daraxtning qadri mevasidan bilinadi.|Дерево познаётся по плодам.|3
穀物|こくもつ|don|зерно|[穀物]に損害を与えるだろう。|G'allaga zarar yetkazsa kerak.|Вероятно, это нанесёт ущерб зерну.|3
泥|どろ|loy|грязь|川は[泥]で濁っていた。|Daryo loydan loyqa edi.|Река была мутной от грязи.|3
農家|のうか|dehqon xo'jaligi|фермерский дом, крестьянское хозяйство|谷には[農家]が点在していた。|Vodiyda dehqon uylari sochilib yotardi.|По долине были разбросаны фермерские дома.|3
災害|さいがい|ofat|бедствие|嵐は、多くの[災害]を引き起こした。|Bo'ron ko'p falokat keltirdi.|Шторм вызвал множество бедствий.|1
温暖|おんだん|iliq (iqlim)|тёплый (о климате)|島の天候はとても[温暖]です。|Orol ob-havosi juda iliq.|Погода на острове очень мягкая.|3
農民|のうみん|dehqon|крестьянин|私は貧しい[農民]に過ぎない。|Men oddiy kambag'al dehqonman.|Я всего лишь бедный крестьянин.|3
根|ね|ildiz|корень|金銭はすべてのあくの[根]である。|Pul — barcha yovuzlik ildizi.|Деньги — корень всех зол.|3
天|てん|osmon, samo|небо, небеса|縁組は[天]でなされる。|Nikoh ko'kda bitiladi.|Браки заключаются на небесах.|1
岸|きし|qirg'oq|берег|彼らはその船を[岸]にあげた。|Ular kemani qirg'oqqa chiqardi.|Они вытащили судно на берег.|3
獲物|えもの|o'lja|добыча|ワシは[獲物]めがけて急降下した。|Burgut o'ljasiga tashlandi.|Орёл спикировал на добычу.|1
明ける|あける|(tong) otmoq, (davr) tugamoq|рассветать; заканчиваться (о периоде)|もうすぐ夜が[明ける]。|Hademay tong otadi.|Скоро рассветёт.|2
稲|いね|sholi|рис (растение)|秋に[稲]を刈る。|Kuzda sholi o'riladi.|Осенью жнут рис.|2
植える|うえる|ekmoq, o'tqazmoq|сажать (растение)|庭に桜の木を[植えた]。|Hovliga olcha daraxti ekdim.|Я посадил в саду сакуру.|4
薄暗い|うすぐらい|nim qorong'i, g'ira-shira|полутёмный|[薄暗い]部屋で本を読むな。|Nim qorong'i xonada kitob o'qima.|Не читай в полутёмной комнате.|2
えさ|えさ|yem, xo'rak|корм, приманка|鳥に[えさ]をやらないでください。|Qushlarga yem bermang.|Не кормите птиц.|2
沖|おき|ochiq dengiz (qirg'oqdan uzoq)|открытое море|船が[沖]に出た。|Kema ochiq dengizga chiqdi.|Судно вышло в открытое море.|2
雄|おす|erkak (hayvon)|самец|この犬は[雄]です。|Bu it erkak.|Эта собака — самец.|2
及ぼす|およぼす|(ta'sir) ko'rsatmoq, yetkazmoq|оказывать (влияние)|たばこは健康に影響を[及ぼす]。|Chekish sog'liqqa ta'sir ko'rsatadi.|Курение влияет на здоровье.|2
開花|かいか|gullash, ochilish|цветение, расцвет|桜の[開花]は来週です。|Sakura kelasi hafta gullaydi.|Сакура зацветёт на следующей неделе.|2
回収|かいしゅう|yig'ib olish, qaytarib olish|сбор, изъятие|ごみの[回収]は月曜日です。|Chiqindi dushanba kuni yig'iladi.|Мусор собирают по понедельникам.|2
花粉|かふん|gul changi|пыльца|[花粉]で目がかゆい。|Gul changidan ko'zim qichiyapti.|От пыльцы чешутся глаза.|2
環境破壊|かんきょうはかい|atrof-muhitni buzish (〜破壊: buzish)|разрушение окружающей среды|開発による[環境破壊]が問題だ。|Qurilish tufayli tabiat buzilishi muammo.|Разрушение среды из-за застройки — проблема.|2
環境保護|かんきょうほご|atrof-muhitni asrash (〜保護: asrash)|охрана окружающей среды|[環境保護]の活動に参加する。|Tabiatni asrash harakatida qatnashaman.|Участвую в деятельности по охране среды.|2
危害|きがい|zarar, shikast|вред|この犬は人に[危害]を加えない。|Bu it odamga zarar yetkazmaydi.|Эта собака не причинит людям вреда.|2
気候変動|きこうへんどう|iqlim o'zgarishi|изменение климата|[気候変動]が農業に影響する。|Iqlim o'zgarishi dehqonchilikka ta'sir qiladi.|Изменение климата влияет на сельское хозяйство.|2
茎|くき|poya|стебель|花の[茎]を切る。|Gulning poyasini kesaman.|Срезаю стебель цветка.|2
クマ|クマ|ayiq|медведь|山で[クマ]に会った。|Tog'da ayiqqa duch keldim.|В горах я встретил медведя.|2
暮れる|くれる|qorong'i tushmoq, (yil) tugamoq|темнеть; кончаться (о годе)|冬は日が[暮れる]のが早い。|Qishda qorong'i erta tushadi.|Зимой рано темнеет.|4
下水道|げすいどう|kanalizatsiya|канализация|[下水道]の工事をしている。|Kanalizatsiya qurilyapti.|Ведутся работы на канализации.|2
公害|こうがい|sanoat ifloslanishi|загрязнение среды (промышленное)|工場の[公害]が問題になった。|Zavod ifloslantirishi muammo bo'ldi.|Загрязнение от завода стало проблемой.|2
高気圧|こうきあつ|yuqori atmosfera bosimi|антициклон|[高気圧]に覆われて晴れる。|Yuqori bosim tufayli havo ochiq bo'ladi.|Из-за антициклона будет ясно.|2
凍える|こごえる|sovuqdan qotmoq|окоченеть, мёрзнуть|手が[凍えて]字が書けない。|Qo'lim muzlab yoza olmayapman.|Руки окоченели, не могу писать.|2
砂漠化|さばくか|cho'lga aylanish|опустынивание|この地域は[砂漠化]が進んでいる。|Bu hudud cho'lga aylanib boryapti.|В этом регионе идёт опустынивание.|2
自然環境|しぜんかんきょう|tabiiy muhit|природная среда|豊かな[自然環境]を守る。|Boy tabiatni asraymiz.|Бережём богатую природную среду.|2
自然保護|しぜんほご|tabiatni muhofaza qilish|охрана природы|[自然保護]の団体に入った。|Tabiatni muhofaza qilish tashkilotiga kirdim.|Я вступил в организацию по охране природы.|2
自然破壊|しぜんはかい|tabiatni vayron qilish|разрушение природы|道路工事が[自然破壊]につながる。|Yo'l qurilishi tabiatni vayron qiladi.|Строительство дорог разрушает природу.|2
地盤|じばん|yer, zamin (asos)|грунт, основание|この土地は[地盤]が弱い。|Bu yerning zamini bo'sh.|Здесь слабый грунт.|2
深刻化|しんこくか|jiddiylashish|обострение|人手不足が[深刻化]している。|Ishchi yetishmasligi jiddiylashyapti.|Нехватка кадров обостряется.|2
森林|しんりん|o'rmon|лес|[森林]が年々減っている。|O'rmonlar yildan-yilga kamayyapti.|Лесов с каждым годом меньше.|2
砂|すな|qum|песок|靴に[砂]が入った。|Poyabzalimga qum kirdi.|В обувь попал песок.|4
整備|せいび|ta'mirlab sozlash|техобслуживание, обустройство|車を[整備]に出す。|Mashinani sozlashga beraman.|Отдаю машину на техобслуживание.|2
大気汚染|たいきおせん|havo ifloslanishi|загрязнение воздуха|[大気汚染]で空が白い。|Havo iflosligidan osmon oqarib turibdi.|Из-за смога небо белёсое.|2
滝|たき|sharshara|водопад|山の中に大きな[滝]がある。|Tog' ichida katta sharshara bor.|В горах есть большой водопад.|2
地下水|ちかすい|yer osti suvi|подземные воды|[地下水]をくみ上げる。|Yer osti suvini chiqaramiz.|Выкачиваем подземную воду.|2
地球温暖化|ちきゅうおんだんか|global isish|глобальное потепление|[地球温暖化]を防ごう。|Global isishning oldini olaylik.|Остановим глобальное потепление.|2
つぼみ|つぼみ|g'uncha|бутон|桜の[つぼみ]がふくらんだ。|Sakura g'unchalari bo'rtdi.|Бутоны сакуры набухли.|2
なだらか|なだらか|yotiq, qiya emas|пологий|[なだらか]な坂を上る。|Yotiq qiyalikdan chiqaman.|Поднимаюсь по пологому склону.|2
二酸化炭素|にさんかたんそ|karbonat angidrid|углекислый газ|[二酸化炭素]を減らす。|Karbonat angidridni kamaytiramiz.|Сокращаем выбросы углекислого газа.|2
日本列島|にほんれっとう|Yaponiya orollari|Японский архипелаг|[日本列島]は南北に長い。|Yaponiya orollari shimoldan janubga cho'zilgan.|Японский архипелаг вытянут с севера на юг.|2
鶏|にわとり|tovuq|курица|庭で[鶏]を飼っている。|Hovlida tovuq boqaman.|Держу во дворе кур.|2
排出量|はいしゅつりょう|chiqarilish miqdori|объём выбросов|ガスの[排出量]を減らす。|Gaz chiqarish miqdorini kamaytiramiz.|Сокращаем объём выбросов газа.|2
発芽|はつが|unib chiqish|прорастание|種が[発芽]した。|Urug' unib chiqdi.|Семя проросло.|2
初霜|はつしも|birinchi qirov|первый иней|今朝、[初霜]が降りた。|Bugun ertalab birinchi qirov tushdi.|Сегодня утром выпал первый иней.|2
初雪|はつゆき|birinchi qor|первый снег|昨日、[初雪]が降った。|Kecha birinchi qor yog'di.|Вчера выпал первый снег.|2
繁殖|はんしょく|ko'payish|размножение|細菌が[繁殖]する。|Bakteriyalar ko'payadi.|Бактерии размножаются.|2
半島|はんとう|yarimorol|полуостров|伊豆[半島]を旅行した。|Izu yarimorolida sayohat qildim.|Я путешествовал по полуострову Идзу.|2
ヒヨコ|ヒヨコ|jo'ja|цыплёнок|卵から[ヒヨコ]が生まれた。|Tuxumdan jo'ja chiqdi.|Из яйца вылупился цыплёнок.|2
品種|ひんしゅ|nav, zot|сорт, порода|新しい[品種]の米を作る。|Yangi navli guruch yetishtiraman.|Выращиваю рис нового сорта.|2
ふもと|ふもと|tog' etagi|подножие горы|山の[ふもと]に村がある。|Tog' etagida qishloq bor.|У подножия горы есть деревня.|2
古新聞|ふるしんぶん|eski gazeta (古〜: eski)|старые газеты|[古新聞]をひもで縛る。|Eski gazetalarni bog'layman.|Связываю старые газеты.|2
ペットボトル|ペットボトル|plastik idish|пластиковая бутылка|[ペットボトル]をリサイクルする。|Plastik idishni qayta ishlashga beraman.|Сдаю пластиковые бутылки в переработку.|2
変動|へんどう|tebranish, o'zgarish|колебание, изменение|株の値段が[変動]する。|Aksiya narxi o'zgarib turadi.|Цены акций колеблются.|2
盆地|ぼんち|soylik, havza|котловина|京都は[盆地]で夏が暑い。|Kioto soylikda, yozi issiq.|Киото лежит в котловине, лето там жаркое.|2
見誤る|みあやまる|adashib boshqacha ko'rmoq|принять за другое, ошибиться|信号を[見誤って]事故になった。|Svetoforni adashtirib, halokat bo'ldi.|Он не так понял сигнал, и случилась авария.|2
見下ろす|みおろす|yuqoridan pastga qaramoq|смотреть сверху вниз|山の上から町を[見下ろす]。|Tog' ustidan shaharga qarayman.|Смотрю на город с вершины горы.|2
岬|みさき|burun (quruqlikning dengizga chiqqan joyi)|мыс|[岬]から海を眺める。|Burundan dengizga qarayman.|Смотрю на море с мыса.|2
湖|みずうみ|ko'l|озеро|[湖]で魚を釣る。|Ko'lda baliq tutaman.|Ловлю рыбу на озере.|4
見分ける|みわける|farqlamoq, ajratmoq|различать|本物と偽物を[見分ける]。|Asl bilan soxtani ajrataman.|Отличаю подлинник от подделки.|2
雌|めす|urg'ochi|самка|この猫は[雌]です。|Bu mushuk urg'ochi.|Эта кошка — самка.|2
有害|ゆうがい|zararli|вредный|[有害]なガスが出ている。|Zararli gaz chiqyapti.|Выделяется вредный газ.|2
リサイクル|リサイクル|qayta ishlash|переработка|紙を[リサイクル]する。|Qog'ozni qayta ishlashga beramiz.|Перерабатываем бумагу.|2
わく|わく|qaynamoq; otilib chiqmoq|закипеть; бить ключом|お湯が[わいた]。|Suv qaynadi.|Вода закипела.|3
飼育|しいく|hayvon boqish|разведение, содержание (животных)|動物園でパンダを[飼育]している。|Hayvonot bog'ida panda boqiladi.|В зоопарке содержат панду.|2
シーズン|シーズン|mavsum|сезон|今はスキーの[シーズン]だ。|Hozir chang'i mavsumi.|Сейчас лыжный сезон.|2
杉|すぎ|yapon kedri (kriptomeriya)|криптомерия, японский кедр|山には[杉]の木が多い。|Tog'da kriptomeriya ko'p.|В горах много криптомерий.|2
まぶしい|まぶしい|ko'zni qamashtiradigan|слепящий, яркий|太陽が[まぶしい]。|Quyosh ko'zni qamashtiryapti.|Солнце слепит глаза.|2
山|やま|tog'|гора|日曜日に[山]に登る。|Yakshanba kuni toqqa chiqaman.|В воскресенье иду в горы.|5
川|かわ|daryo, soy|река|[川]で魚を釣る。|Daryoda baliq tutaman.|Ловлю рыбу в реке.|5
海|うみ|dengiz|море|[海]は青くて広い。|Dengiz ko'm-ko'k va keng.|Море синее и широкое.|5
空|そら|osmon|небо|[空]に鳥が飛んでいる。|Osmonda qush uchyapti.|В небе летит птица.|5
池|いけ|hovuz, ko'lmak|пруд|[池]に魚がいる。|Hovuzda baliq bor.|В пруду есть рыба.|5
木|き|daraxt; yog'och|дерево|[木]の下で休む。|Daraxt tagida dam olaman.|Отдыхаю под деревом.|5
花|はな|gul|цветок|庭に[花]が咲いた。|Hovlida gul ochildi.|В саду расцвели цветы.|5
雨|あめ|yomg'ir|дождь|[雨]が降っています。|Yomg'ir yog'yapti.|Идёт дождь.|5
雪|ゆき|qor|снег|昨日、[雪]が降りました。|Kecha qor yog'di.|Вчера шёл снег.|5
風|かぜ|shamol|ветер|今日は[風]が強い。|Bugun shamol kuchli.|Сегодня сильный ветер.|5
天気|てんき|ob-havo|погода|今日は[天気]がいい。|Bugun havo yaxshi.|Сегодня хорошая погода.|5
曇り|くもり|bulutli|пасмурно|明日は[曇り]でしょう。|Ertaga bulutli bo'lsa kerak.|Завтра, вероятно, будет пасмурно.|5
晴れ|はれ|ochiq havo|ясная погода|今日は[晴れ]です。|Bugun havo ochiq.|Сегодня ясно.|5
犬|いぬ|it, kuchuk|собака|[犬]と散歩する。|It bilan sayr qilaman.|Гуляю с собакой.|5
猫|ねこ|mushuk|кошка|[猫]が寝ている。|Mushuk uxlayapti.|Кошка спит.|5
鳥|とり|qush|птица|[鳥]の声が聞こえる。|Qush ovozi eshitilyapti.|Слышно пение птиц.|5
動物|どうぶつ|hayvon, jonivor|животное|[動物]が好きです。|Hayvonlarni yaxshi ko'raman.|Люблю животных.|5
ペット|ペット|uy hayvoni|домашнее животное|[ペット]を飼っていますか。|Uy hayvoningiz bormi?|У вас есть домашнее животное?|5
降る|ふる|yog'moq|идти (о дожде, снеге)|午後から雨が[降る]。|Tushdan keyin yomg'ir yog'adi.|После обеда пойдёт дождь.|5
晴れる|はれる|ochilmoq (havo)|проясняться|明日は[晴れる]でしょう。|Ertaga havo ochilsa kerak.|Завтра, наверное, прояснится.|5
曇る|くもる|bulut qoplamoq|заволакиваться облаками|空が[曇って]きた。|Osmonni bulut qoplayapti.|Небо затягивает тучами.|5
吹く|ふく|esmoq; puflamoq|дуть|冷たい風が[吹く]。|Sovuq shamol esyapti.|Дует холодный ветер.|5
咲く|さく|gullamoq, ochilmoq (gul)|цвести|春に桜が[咲く]。|Bahorda sakura gullaydi.|Весной цветёт сакура.|5
飛ぶ|とぶ|uchmoq|летать|鳥が空を[飛ぶ]。|Qush osmonda uchadi.|Птица летит в небе.|5
鳴く|なく|sayramoq (qush, hayvon ovozi)|петь, кричать (о животных)|朝、鳥が[鳴く]。|Ertalab qushlar sayraydi.|Утром поют птицы.|5
月|つき|oy|луна|今夜は[月]がきれいだ。|Bugun oy chiroyli.|Сегодня красивая луна.|5
星|ほし|yulduz|звезда|夜の空に[星]が見える。|Tungi osmonda yulduzlar ko'rinadi.|На ночном небе видны звёзды.|4
雲|くも|bulut|облако|白い[雲]が流れている。|Oq bulut suzib yuribdi.|Плывёт белое облако.|4
空気|くうき|havo|воздух|山の[空気]はおいしい。|Tog' havosi yoqimli.|В горах приятный воздух.|4
森|もり|o'rmon|лес (густой)|[森]の中を歩く。|O'rmon ichida yuraman.|Иду по лесу.|4
林|はやし|o'rmon, daraxtzor|роща|家の後ろに[林]がある。|Uy orqasida daraxtzor bor.|За домом есть роща.|4
葉|は|barg|лист (дерева)|秋に[葉]が赤くなる。|Kuzda barglar qizaradi.|Осенью листья краснеют.|4
枝|えだ|shox, butoq|ветка|鳥が木の[枝]に止まった。|Qush daraxt shoxiga qo'ndi.|Птица села на ветку.|4
草|くさ|o't, maysa|трава|庭の[草]を取る。|Hovlidagi o'tni yulaman.|Выпалываю траву в саду.|4
石|いし|tosh|камень|川で丸い[石]を拾った。|Daryodan dumaloq tosh topdim.|Я подобрал в реке круглый камень.|4
島|しま|orol|остров|船で[島]へ行く。|Kemada orolga boraman.|Плыву на остров.|4
海岸|かいがん|dengiz qirg'og'i, sohil|побережье|[海岸]を散歩した。|Dengiz sohilida sayr qildim.|Я гулял по побережью.|4
火|ひ|olov, o't|огонь|[火]を消してください。|Olovni o'chiring.|Погасите огонь.|4
光|ひかり|nur, yorug'lik|свет, луч|月の[光]が明るい。|Oy nuri yorug'.|Лунный свет яркий.|4
小鳥|ことり|qushcha|птичка|[小鳥]が歌っている。|Qushcha sayrayapti.|Поёт птичка.|4
虫|むし|hasharot, qurt|насекомое|庭に[虫]がたくさんいる。|Hovlida hasharot ko'p.|В саду много насекомых.|4
台風|たいふう|to'fon, tayfun|тайфун|[台風]が近づいている。|To'fon yaqinlashyapti.|Приближается тайфун.|4
天気予報|てんきよほう|ob-havo ma'lumoti|прогноз погоды|テレビで[天気予報]を見る。|Televizorda ob-havo ma'lumotini ko'raman.|Смотрю прогноз погоды по телевизору.|4
花見|はなみ|gul tomoshasi, sakura sayli|любование сакурой|公園で[花見]をした。|Bog'da sakura tomosha qildik.|Мы любовались сакурой в парке.|4
光る|ひかる|porlamoq, yaltiramoq|блестеть, сиять|星が[光って]いる。|Yulduzlar charaqlayapti.|Звёзды сияют.|4
止む|やむ|tinmoq, to'xtamoq|прекращаться (о дожде)|雨が[止みました]。|Yomg'ir tindi.|Дождь прекратился.|4
冷える|ひえる|sovimoq, sovuq qotmoq|остывать, холодать|夜は[冷える]。|Kechasi sovib ketadi.|Ночью холодает.|4
沸く|わく|qaynamoq|закипать|お湯が[沸いた]。|Suv qaynadi.|Вода закипела.|4
揺れる|ゆれる|tebranmoq, silkinmoq|качаться, трястись|地震で家が[揺れた]。|Zilziladan uy silkindi.|Дом затрясло от землетрясения.|4
# Transport va sayohat
渋滞|じゅうたい|tirbandlik|пробка (на дороге)|[渋滞]で一時間も遅れた。|Tirbandlik tufayli bir soat kechikdim.|Из-за пробки я опоздал на целый час.|3
往復|おうふく|borib-kelish|туда и обратно|東京までの[往復]切符を買った。|Tokiogacha borib-kelish chiptasini oldim.|Я купил билет до Токио туда и обратно.|2
乗り換える|のりかえる|boshqasiga o'tib minmoq|делать пересадку|次の駅で地下鉄に[乗り換えて]ください。|Keyingi bekatda metroga o'ting.|На следующей станции пересядьте на метро.|4
予約|よやく|oldindan band qilish|бронирование|ホテルはもう[予約]しました。|Mehmonxonani allaqachon band qildim.|Я уже забронировал отель.|4
到着|とうちゃく|yetib kelish|прибытие|飛行機は定刻に[到着]した。|Samolyot o'z vaqtida yetib keldi.|Самолёт прибыл по расписанию.|3
出発|しゅっぱつ|jo'nash|отправление|朝六時に[出発]しましょう。|Ertalab oltida yo'lga chiqaylik.|Давайте отправимся в шесть утра.|4
運賃|うんちん|yo'l haqi|плата за проезд|来月からバスの[運賃]が上がる。|Kelasi oydan avtobus yo'l haqi oshadi.|Со следующего месяца подорожает проезд в автобусе.|1
荷物|にもつ|yuk|багаж, вещи|重い[荷物]を駅に預けた。|Og'ir yukni bekatga topshirdim.|Я сдал тяжёлый багаж на вокзале.|5
観光|かんこう|sayyohlik|туризм, осмотр достопримечательностей|京都は[観光]で有名な町だ。|Kioto sayyohlik bilan mashhur shahar.|Киото — город, известный туризмом.|3
迷う|まよう|adashmoq; ikkilanmoq|заблудиться; колебаться|初めての町で道に[迷った]。|Notanish shaharda adashib qoldim.|В незнакомом городе я заблудился.|3
混雑|こんざつ|gavjumlik|толчея, скопление людей|朝の電車はひどく[混雑]する。|Ertalabki poyezd nihoyatda gavjum bo'ladi.|Утром в поездах страшная давка.|3
免許|めんきょ|guvohnoma, litsenziya|права, лицензия|十八歳で運転[免許]を取った。|O'n sakkiz yoshda haydovchilik guvohnomasini oldim.|Я получил водительские права в восемнадцать лет.|3
滞在|たいざい|vaqtincha turish|пребывание|日本に二週間[滞在]する予定だ。|Yaponiyada ikki hafta turmoqchiman.|Я планирую пробыть в Японии две недели.|3
交差点|こうさてん|chorraha|перекрёсток|次の[交差点]を右に曲がってください。|Keyingi chorrahadan o'ngga buriling.|На следующем перекрёстке поверните направо.|5
両替|りょうがえ|pul almashtirish|обмен денег|空港でドルを円に[両替]した。|Aeroportda dollarni iyenga almashtirdim.|В аэропорту я обменял доллары на иены.|3
列車|れっしゃ|poyezd|поезд|この[列車]は東京行きです。|Bu poyezd Tokioga boradi.|Этот поезд следует до Токио.|3
道路|どうろ|yo'l|дорога|[道路]で遊んではいけません。|Yo'lda o'ynash mumkin emas.|Не играйте на дороге.|3
訪問|ほうもん|tashrif|визит, посещение|彼は昨年京都を[訪問しました]。|U o'tgan yili Kiotoga tashrif buyurdi.|В прошлом году он был в Киото.|3
海外|かいがい|chet el|заграница|彼は２年前[海外]へ行った。|U ikki yil oldin chet elga ketgan.|Он уехал за границу два года назад.|3
旅|たび|sayohat, safar|путешествие|以前は、人々は歩いて[旅]をしたものだった。|Ilgari odamlar piyoda sayohat qilardi.|Раньше люди путешествовали пешком.|3
乗客|じょうきゃく|yo'lovchi|пассажир|かなり多くの[乗客]が船に乗っていた。|Kemada ancha ko'p yo'lovchi bor edi.|На корабле было довольно много пассажиров.|3
行き|ゆき|...ga boradigan (yo'nalish)|направлением в|この列車はニューヨーク[行き]です。|Bu poyezd Nyu-Yorkka boradi.|Этот поезд идёт в Нью-Йорк.|3
乗せる|のせる|(ulovga) mindirmoq|подвозить, сажать|駅まで[乗せて]くれませんか。|Bekatgacha olib borib qo'ya olasizmi?|Вы не подбросите меня до станции?|3
便|びん|reys|рейс|１２３[便]は到着しましたか。|123-reys yetib keldimi?|Рейс номер 123 уже прибыл?|3
横断|おうだん|kesib o'tish|пересечение|彼女は船で太平洋[横断]に成功した。|U kemada Tinch okeanini kesib o'tdi.|Она смогла пересечь Тихий океан на корабле.|3
見送り|みおくり|kuzatib qo'yish|проводы|２時に空港に[見送り]に行きます。|Soat ikkida aeroportga kuzatgani boraman.|Я приеду в аэропорт, чтобы проводить его, в два часа.|3
横切る|よこぎる|kesib o'tmoq|пересекать|トムは通りを[横切った]。|Tom ko'chani kesib o'tdi.|Том перешел дорогу.|3
航海|こうかい|dengiz safari|плавание|1912年、タイタニック号は処女[航海]中に沈没した。|1912-yilda "Titanik" birinchi safarida cho'kib ketdi.|В 1912 году «Титаник» затонул во время своего первого рейса.|3
駐車|ちゅうしゃ|mashina qo'yish|парковка|ここに[駐車]してもよろしいですか。|Bu yerga mashina qo'ysam bo'ladimi?|Можно здесь припарковаться?|3
衝突|しょうとつ|to'qnashuv|столкновение|車がトラックに[衝突]した。|Mashina yuk mashinasi bilan to'qnashdi.|Автомобиль столкнулся с грузовиком.|3
通り過ぎる|とおりすぎる|yonidan o'tib ketmoq|проходить мимо|彼らは挨拶もしないで[通り過ぎた]。|Ular salom ham bermay o'tib ketdi.|Они прошли мимо даже не поздоровавшись.|3
信号|しんごう|signal, svetofor|сигнал, светофор|レーダーで謎の[信号]を探知した。|Radarda sirli signal aniqlandi.|Я обнаружил с помощью радара загадочный сигнал.|3
鉄道|てつどう|temir yo'l|железная дорога|今日ではイギリス中に[鉄道]が走っている。|Hozir temir yo'l butun Angliyani qamragan.|Сегодня железные дороги проходят по всей Англии.|3
ぶつかる|ぶつかる|urilmoq, to'qnashmoq|сталкиваться, врезаться|彼は木に[ぶつかった]。|U daraxtga urildi.|Он налетел на дерево.|3
座席|ざせき|o'rindiq|сиденье, место|彼らはお互いに[座席]を交換した。|Ular bir-biri bilan joy almashdi.|Они поменялись местами друг с другом.|3
経由|けいゆ|orqali (yo'l)|через, транзитом|私たちは香港[経由]で帰ってきた。|Biz Gonkong orqali qaytdik.|Мы вернулись через Гонконг.|3
上京|じょうきょう|Tokioga borish|поездка в Токио|彼は明日[上京]する予定だ。|U ertaga Tokioga bormoqchi.|Завтра он планирует приехать в Токио.|3
停留所|ていりゅうじょ|bekat (avtobus)|остановка|バスの[停留所]まで競争しよう。|Avtobus bekatigacha poyga qilaylik.|Давай наперегонки до автобусной остановки.|3
歩道|ほどう|trotuar, piyodalar yo'lagi|тротуар|[歩道]を歩きなさい。|Trotuardan yur.|Ходи по тротуару.|3
通行|つうこう|yo'ldan o'tish, qatnov|проход, движение|右側[通行]をしなさい。|O'ng tomondan yuring.|Держитесь правой стороны.|3
すれ違う|すれちがう|yonma-yon o'tib ketmoq|разминуться|通りで少年と[すれ違った]。|Ko'chada bir bola bilan yonma-yon o'tib ketdik.|На улице я прошёл мимо мальчика.|3
下り|くだり|pastga tushish yo'li|спуск|ここの[下り]も手掛かりがないので危険だ。|Bu yerdan tushish ham xavfli, ushlaydigan joy yo'q.|На этом спуске тоже не за что ухватиться, поэтому опасно.|3
見送る|みおくる|kuzatib qo'ymoq|провожать|両親は空港まで私を[見送って]くれた。|Ota-onam meni aeroportgacha kuzatib qo'ydi.|Родители проводили меня до аэропорта.|2
時速|じそく|soatlik tezlik|скорость в час|この飛行機は[時速]８００マイルで飛べる。|Bu samolyot soatiga 800 mil ucha oladi.|Этот самолет летает со скоростью 800 миль в час.|2
輸送|ゆそう|tashish, transport|перевозка|[輸送]中に箱が拉げて中身がとび出した。|Tashish vaqtida quti ezilib, ichidagisi chiqib qoldi.|Во время перевозки коробку раздавили, и содержимое вывалилось.|2
脱線|だっせん|izdan chiqish|сход с рельсов|列車が[脱線して]、約30名の乗客が死傷した。|Poyezd izdan chiqib, 30 ga yaqin yo'lovchi jabrlandi.|В результате схода поезда с рельсов пострадало примерно 30 человек.|2
乗り換え|のりかえ|boshqa transportga o'tish|пересадка|[乗り換え]は必要ですか。|Boshqasiga o'tib minish kerakmi?|Мне нужно сделать пересадку?|2
運河|うんが|kanal|канал|パナマ[運河]は大西洋と太平洋をつないでいる。|Panama kanali Atlantika va Tinch okeanini bog'laydi.|Панамский канал связывает Атлантический океан с Тихим.|2
出迎え|でむかえ|kutib olish|встреча (прибывающих)|[出迎え]にきてくださってありがとう。|Kutib olgani chiqqaningiz uchun rahmat.|Спасибо, что пришли встретить меня.|2
来日|らいにち|Yaponiyaga kelish|приезд в Японию|ボブがいつ[来日]したか分からない。|Bob Yaponiyaga qachon kelganini bilmayman.|Я не знаю, когда Боб приехал в Японию.|2
加速|かそく|tezlashish|ускорение|彼は車を[加速]し、私に追いついた。|U mashinani tezlatib, menga yetib oldi.|Он добавил машине скорости и догнал меня.|2
片道|かたみち|bir tomonga (chipta)|в один конец|往復ですか、[片道]ですか。|Borib-kelishgami yoki bir tomonga?|Туда и обратно или в одну сторону?|2
終点|しゅうてん|oxirgi bekat|конечная остановка|車がいかれるかと思ったころ[終点]に着きました。|Mashina buziladi deganda oxirgi bekatga yetdik.|Когда мне показалось, что машина вот-вот откажет, мы достигли пункта назначения.|2
線路|せんろ|rels yo'li|рельсы, железнодорожный путь|鉄道の[線路]を歩くのは危険だ。|Temir yo'l bo'ylab yurish xavfli.|Ходить по железнодорожным путям опасно.|2
日帰り|ひがえり|bir kunlik (sayohat)|однодневная (поездка)|彼は[日帰り]旅行に行った。|U bir kunlik sayohatga ketdi.|Он отправился в путешествие на один день.|2
開通|かいつう|(yo'l) ochilishi|открытие (дороги)|橋は[開通している]。|Ko'prik ochilgan.|Мост открыт для движения.|2
立ち寄る|たちよる|yo'l-yo'lakay kirmoq|заходить по пути|彼は私の家に[立ち寄った]。|U uyimga kirib o'tdi.|Он зашел ко мне домой.|1
乗り込む|のりこむ|chiqmoq (transportga)|садиться (в транспорт)|彼らはボートに[乗り込んだ]。|Ular qayiqqa o'tirdi.|Они сели в лодку.|1
始発|しはつ|birinchi reys|первый рейс|私は[始発]列車に乗りたかった。|Birinchi poyezdga chiqmoqchi edim.|Я хотел сесть на первый поезд.|1
徒歩|とほ|piyoda|пешком|学校へは[徒歩]で３０分かかる。|Maktabgacha piyoda 30 daqiqa.|Пешком до школы идти полчаса.|1
探検|たんけん|ekspeditsiya, kashfiyot|экспедиция, исследование|彼らは北極[探検]に出た。|Ular Shimoliy qutb ekspeditsiyasiga chiqdi.|Они отправились в экспедицию на Северный полюс.|1
時刻表|じこくひょう|harakat jadvali|расписание (транспорта)|[時刻表]を見せてください。|Harakat jadvalini ko'rsating.|Покажите, пожалуйста, расписание.|1
荷|に|yuk|груз|この仕事、私には[荷]が重いよ。|Bu ish menga og'irlik qiladi.|Эта работа мне не по силам.|1
沈没|ちんぼつ|cho'kish (kema)|затопление|船は乗務員全員を乗せたまま[沈没した]。|Kema butun ekipaji bilan cho'kib ketdi.|Корабль затонул вместе со всем экипажем.|1
赴く|おもむく|yo'l olmoq, bormoq|отправляться|しばしば、彼女は自ら[赴か]ねばならなかった。|Ko'pincha u o'zi borishiga to'g'ri kelardi.|Часто ей приходилось идти самой.|1
移動|いどう|ko'chish, harakatlanish|перемещение|台風は西の方向に[移動した]。|Tayfun g'arbga qarab ko'chdi.|Тайфун сместился на запад.|3
速度|そくど|tezlik|скорость|その男は一定の[速度]で車を運転した。|O'sha erkak bir xil tezlikda mashina haydadi.|Тот мужчина вёл машину с постоянной скоростью.|3
通過|つうか|o'tib ketish|прохождение|その法案は国会を[通過した]。|O'sha qonun loyihasi parlamentdan o'tdi.|Тот законопроект прошёл через парламент.|3
着陸|ちゃくりく|qo'nish|посадка (самолёта)|飛行機は無事[着陸した]。|Samolyot eson-omon qo'ndi.|Самолёт благополучно приземлился.|1
宿泊|しゅくはく|tunash, joylashish|ночлег, проживание|６人[宿泊]させて欲しい。|Olti kishi tunamoqchi edik.|Мы хотели бы остановиться вшестером.|3
発車|はっしゃ|jo'nash (transport)|отправление|バスは五分後に[発車]します。|Avtobus besh daqiqadan keyin jo'naydi.|Автобус отправляется через пять минут.|3
大通り|おおどおり|katta ko'cha|большая улица, проспект|[大通り]に出ると駅が見える。|Katta ko'chaga chiqsangiz, bekat ko'rinadi.|Выйдете на проспект — увидите станцию.|2
回数券|かいすうけん|bir necha martalik chipta (〜券: chipta)|билет на несколько поездок|[回数券]を買うと安い。|Ko'p martalik chipta olsangiz arzon.|Билет на несколько поездок выгоднее.|2
下車|げしゃ|(poyezddan) tushish|высадка|次の駅で[下車]する。|Keyingi bekatda tushaman.|Выхожу на следующей станции.|2
航空券|こうくうけん|samolyot chiptasi|авиабилет|ネットで[航空券]を予約した。|Internetda samolyot chiptasini band qildim.|Я забронировал авиабилет в интернете.|2
高速バス|こうそくバス|shaharlararo tez avtobus|скоростной автобус|[高速バス]で東京へ行く。|Tokioga tez avtobusda boraman.|Еду в Токио на скоростном автобусе.|2
交通機関|こうつうきかん|transport vositalari (〜機関: tizim)|транспорт|雪で[交通機関]が止まった。|Qordan transport to'xtadi.|Из-за снега остановился транспорт.|2
指定|してい|belgilash, ko'rsatish|указание, назначение|[指定]の場所に集まってください。|Belgilangan joyda to'planing.|Соберитесь в указанном месте.|2
乗車|じょうしゃ|(poyezdga) chiqish|посадка (в транспорт)|並んでご[乗車]ください。|Navbat bilan chiqing.|Садитесь в порядке очереди.|2
税関|ぜいかん|bojxona|таможня|空港の[税関]を通る。|Aeroport bojxonasidan o'taman.|Прохожу таможню в аэропорту.|2
発つ|たつ|yo'lga chiqmoq|отбыть, отправиться|明日の朝、東京を[発つ]。|Ertaga ertalab Tokiodan jo'nayman.|Завтра утром выезжаю из Токио.|2
団体競技|だんたいきょうぎ|jamoaviy sport (団体〜: jamoa)|командный вид спорта|サッカーは[団体競技]だ。|Futbol — jamoaviy sport.|Футбол — командный вид спорта.|2
団体旅行|だんたいりょこう|guruh sayohati|групповая поездка|[団体旅行]は安くて楽だ。|Guruh sayohati arzon va oson.|Групповой тур дешёвый и удобный.|2
定員|ていいん|belgilangan o'rin soni|лимит мест|このバスの[定員]は五十人だ。|Bu avtobus ellik kishilik.|Вместимость автобуса пятьдесят человек.|2
停車|ていしゃ|(transport) to'xtashi|остановка (транспорта)|急行はこの駅に[停車]しません。|Tezyurar poyezd bu bekatda to'xtamaydi.|Экспресс на этой станции не останавливается.|2
出迎える|でむかえる|kutib olmoq|встречать|空港で友人を[出迎えた]。|Aeroportda do'stimni kutib oldim.|Я встретил друга в аэропорту.|2
都心|としん|shahar markazi|центр столицы|[都心]は家賃が高い。|Shahar markazida ijara qimmat.|В центре города высокая аренда.|2
日程|にってい|kun tartibi, jadval|расписание по дням|旅行の[日程]が決まった。|Sayohat kunlari belgilandi.|Определено расписание поездки.|2
売店|ばいてん|kiosk, do'koncha|киоск|駅の[売店]で水を買う。|Bekat do'konchasidan suv olaman.|Покупаю воду в станционном киоске.|2
パスポート|パスポート|pasport|паспорт|空港で[パスポート]を見せる。|Aeroportda pasport ko'rsataman.|Показываю паспорт в аэропорту.|3
広場|ひろば|maydon|площадь|駅前の[広場]で待ち合わせる。|Bekat oldidagi maydonda uchrashamiz.|Встречаемся на площади у станции.|2
踏切|ふみきり|temir yo'l kesishmasi|железнодорожный переезд|[踏切]で電車を待つ。|Kesishmada poyezd o'tishini kutaman.|Жду поезд на переезде.|2
プラン|プラン|reja|план|旅行の[プラン]を立てる。|Sayohat rejasini tuzaman.|Составляю план поездки.|2
別荘|べっそう|dala hovli|дача|夏は山の[別荘]で過ごす。|Yozni tog'dagi dala hovlida o'tkazamiz.|Лето проводим на даче в горах.|2
ホーム|ホーム|perron|платформа|[ホーム]で電車を待つ。|Perronda poyezd kutaman.|Жду поезд на платформе.|3
待ち合わせる|まちあわせる|kelishib uchrashmoq|встретиться по договорённости|駅で友達と[待ち合わせる]。|Do'stim bilan bekatda uchrashaman.|Встречаюсь с другом на станции.|2
回る|まわる|aylanmoq|вращаться, обходить|月は地球の周りを[回る]。|Oy Yer atrofida aylanadi.|Луна вращается вокруг Земли.|4
名所|めいしょ|diqqatga sazovor joy|достопримечательность|京都の[名所]を回る。|Kiotoning diqqatga sazovor joylarini aylanaman.|Объезжаю достопримечательности Киото.|2
巡る|めぐる|aylanib chiqmoq|объезжать, обходить|温泉を[巡る]旅に出た。|Issiq buloqlarni aylanish sayohatiga chiqdim.|Я отправился в тур по горячим источникам.|2
免税店|めんぜいてん|bojsiz do'kon|магазин дьюти-фри|空港の[免税店]で香水を買った。|Aeroportdagi bojsiz do'kondan atir oldim.|Я купил духи в дьюти-фри.|2
モノレール|モノレール|monorels|монорельс|空港まで[モノレール]で行く。|Aeroportgacha monorelsda boraman.|Еду в аэропорт на монорельсе.|2
ラッシュアワー|ラッシュアワー|tig'iz vaqt|час пик|[ラッシュアワー]を避けて出かける。|Tig'iz vaqtdan qochib chiqaman.|Выезжаю, избегая часа пик.|2
駅|えき|bekat, vokzal, stansiya|станция|[駅]まで歩いて行く。|Bekatgacha piyoda boraman.|До станции иду пешком.|5
電車|でんしゃ|elektr poyezd, poyezd|электричка, поезд|[電車]で会社へ行く。|Ishga poyezdda boraman.|Езжу на работу на поезде.|5
地下鉄|ちかてつ|metro|метро|[地下鉄]は便利です。|Metro qulay.|Метро удобное.|5
バス|バス|avtobus|автобус|[バス]が来ました。|Avtobus keldi.|Автобус пришёл.|5
タクシー|タクシー|taksi|такси|[タクシー]に乗りましょう。|Taksiga o'tiraylik.|Давайте возьмём такси.|5
車|くるま|mashina, avtomobil|машина|[車]を運転する。|Mashina haydayman.|Вожу машину.|5
自動車|じどうしゃ|avtomobil, mashina|автомобиль|父は[自動車]の会社で働く。|Otam avtomobil kompaniyasida ishlaydi.|Отец работает в автокомпании.|5
自転車|じてんしゃ|velosiped|велосипед|[自転車]で学校へ行く。|Maktabga velosipedda boraman.|Езжу в школу на велосипеде.|5
飛行機|ひこうき|samolyot|самолёт|[飛行機]は速いです。|Samolyot tez uchadi.|Самолёт быстрый.|5
オートバイ|オートバイ|mototsikl|мотоцикл|兄は[オートバイ]が好きだ。|Akam mototsiklni yoqtiradi.|Брат любит мотоциклы.|4
汽車|きしゃ|poyezd, parovoz|поезд, паровоз|昔は[汽車]で旅をした。|Ilgari parovozda sayohat qilishgan.|Раньше путешествовали на паровозе.|4
舟|ふね|qayiq|лодка|[舟]で川を渡る。|Qayiqda daryodan o'taman.|Переплываю реку на лодке.|4
乗り物|のりもの|transport, ulov|транспорт|子供は[乗り物]が好きだ。|Bolalar transportga qiziqadi.|Дети любят транспорт.|4
道|みち|yo'l|дорога|この[道]をまっすぐ行ってください。|Shu yo'ldan to'g'ri boring.|Идите прямо по этой дороге.|5
通り|とおり|ko'cha|улица|[通り]に車が多い。|Ko'chada mashina ko'p.|На улице много машин.|4
橋|はし|ko'prik|мост|[橋]を渡って右です。|Ko'prikdan o'tib, o'ngda.|Перейдите мост, и справа.|5
角|かど|burchak; muyulish|угол|次の[角]を曲がる。|Keyingi muyulishdan burilaman.|Поверну на следующем углу.|5
坂|さか|qiyalik, nishablik|склон, подъём|学校は[坂]の上にある。|Maktab tepalikda.|Школа на вершине подъёма.|4
切符|きっぷ|chipta, bilet|билет|[切符]を二枚買った。|Ikkita chipta oldim.|Я купил два билета.|5
地図|ちず|xarita|карта|[地図]を見て行く。|Xaritaga qarab boraman.|Иду по карте.|5
旅行|りょこう|sayohat, safar|путешествие|夏に[旅行]をします。|Yozda sayohat qilaman.|Летом поеду путешествовать.|5
エレベーター|エレベーター|lift|лифт|[エレベーター]で五階へ行く。|Liftda beshinchi qavatga chiqaman.|Еду на лифте на пятый этаж.|5
エスカレーター|エスカレーター|eskalator|эскалатор|[エスカレーター]で上がる。|Eskalatorda chiqaman.|Поднимаюсь на эскалаторе.|4
空港|くうこう|aeroport|аэропорт|[空港]までバスで行く。|Aeroportga avtobusda boraman.|До аэропорта еду на автобусе.|4
飛行場|ひこうじょう|aerodrom, aeroport|аэродром|町の外に[飛行場]がある。|Shahar tashqarisida aerodrom bor.|За городом есть аэродром.|4
港|みなと|port, bandargoh|порт|[港]に船が着いた。|Portga kema keldi.|Корабль прибыл в порт.|4
駐車場|ちゅうしゃじょう|avtoturargoh, parkovka|стоянка|[駐車場]に車を止める。|Mashinani avtoturargohga qo'yaman.|Ставлю машину на стоянку.|4
急行|きゅうこう|tezyurar poyezd|скорый поезд|[急行]に乗れば早く着く。|Tezyurar poyezdga chiqsangiz, erta yetasiz.|На скором поезде доедете быстрее.|4
特急|とっきゅう|ekspress poyezd|экспресс|[特急]の切符を買った。|Ekspress chiptasini oldim.|Я купил билет на экспресс.|4
運転|うんてん|haydash (mashina)|вождение|姉は車の[運転]ができる。|Opam mashina hayday oladi.|Сестра умеет водить.|4
運転手|うんてんしゅ|haydovchi|водитель|バスの[運転手]に聞く。|Avtobus haydovchisidan so'rayman.|Спрошу водителя автобуса.|4
ガソリン|ガソリン|benzin|бензин|[ガソリン]が高くなった。|Benzin qimmatladi.|Бензин подорожал.|4
ガソリンスタンド|ガソリンスタンド|yoqilg'i quyish shoxobchasi, zapravka|автозаправка|[ガソリンスタンド]に寄る。|Zapravkaga kirib o'taman.|Заеду на заправку.|4
交通|こうつう|transport qatnovi, yo'l harakati|транспорт, движение|ここは[交通]が便利だ。|Bu yerda transport qulay.|Здесь удобный транспорт.|4
案内|あんない|yo'l ko'rsatish, ma'lumot|сопровождение, показ|町を[案内]します。|Shaharni ko'rsataman.|Покажу вам город.|4
見物|けんぶつ|tomosha|осмотр, экскурсия|京都を[見物]した。|Kiotoni tomosha qildim.|Я осмотрел Киото.|4
帰り|かえり|qaytish|возвращение|今日は[帰り]が遅い。|Bugun kech qaytaman.|Сегодня вернусь поздно.|4
行く|いく|bormoq, ketmoq|идти, ехать|明日、東京へ[行きます]。|Ertaga Tokioga boraman.|Завтра еду в Токио.|5
来る|くる|kelmoq|приходить|友達が家に[来ます]。|Do'stim uyimga keladi.|Друг придёт ко мне.|5
帰る|かえる|uyga qaytmoq, qaytmoq|возвращаться домой|六時に家へ[帰る]。|Soat oltida uyga qaytaman.|Возвращаюсь домой в шесть.|5
出かける|でかける|chiqib ketmoq, yo'lga chiqmoq|уходить, выходить|母は買い物に[出かけた]。|Onam xaridga chiqib ketdi.|Мама ушла за покупками.|5
乗る|のる|minmoq, o'tirmoq (transport)|садиться (в транспорт)|駅で電車に[乗る]。|Bekatda poyezdga chiqaman.|Сажусь в поезд на станции.|5
降りる|おりる|tushmoq (transportdan)|выходить (из транспорта)|次でバスを[降ります]。|Keyingisida avtobusdan tushaman.|Выхожу на следующей.|5
着く|つく|yetib kelmoq, yetib bormoq|прибывать|電車は九時に[着く]。|Poyezd to'qqizda yetib keladi.|Поезд прибывает в девять.|5
曲がる|まがる|burilmoq|поворачивать|信号を左に[曲がる]。|Svetofordan chapga burilaman.|На светофоре поверну налево.|5
渡る|わたる|kesib o'tmoq, o'tmoq|переходить|道を[渡る]時は気をつけて。|Yo'ldan o'tayotganda ehtiyot bo'l.|Осторожно, когда переходишь дорогу.|5
歩く|あるく|yurmoq, piyoda yurmoq|ходить пешком|毎日三十分[歩く]。|Har kuni o'ttiz daqiqa piyoda yuraman.|Каждый день хожу пешком полчаса.|5
走る|はしる|yugurmoq, chopmoq|бежать|公園を[走ります]。|Bog'da yuguraman.|Бегаю в парке.|5
止まる|とまる|to'xtamoq|останавливаться|バスが[止まりました]。|Avtobus to'xtadi.|Автобус остановился.|5
通る|とおる|o'tmoq|проходить, проезжать|毎日この道を[通る]。|Har kuni shu yo'ldan o'taman.|Каждый день хожу этой дорогой.|4
通う|かよう|qatnamoq|ходить регулярно|電車で大学に[通う]。|Universitetga poyezdda qatnayman.|Езжу в университет на поезде.|4
泊まる|とまる|tunamoq, to'xtamoq (mehmonxona)|останавливаться на ночь|友達の家に[泊まった]。|Do'stimnikida tunadim.|Я переночевал у друга.|4
遅れる|おくれる|kechikmoq|опаздывать|授業に[遅れました]。|Darsga kechikdim.|Я опоздал на урок.|4
急ぐ|いそぐ|shoshilmoq|спешить|[急いで]ください。|Tezroq bo'ling.|Поторопитесь.|4
間に合う|まにあう|ulgurmoq|успевать|電車に[間に合った]。|Poyezdga ulgurdim.|Я успел на поезд.|4
戻る|もどる|qaytmoq|возвращаться|席に[戻って]ください。|Joyingizga qayting.|Вернитесь на место.|4
寄る|よる|kirib o'tmoq, yaqinlashmoq|заходить по пути|帰りに本屋に[寄る]。|Qaytishda kitob do'koniga kirib o'taman.|По пути домой зайду в книжный.|4
進む|すすむ|oldinga yurmoq, ilgarilamoq|продвигаться|前に[進んで]ください。|Oldinga yuring.|Проходите вперёд.|4
# Uy va kundalik hayot
家賃|やちん|ijara haqi|арендная плата|東京は[家賃]がとても高い。|Tokioda ijara haqi juda qimmat.|В Токио очень высокая арендная плата.|3
引っ越す|ひっこす|ko'chmoq (uyni)|переезжать|来週、新しいアパートに[引っ越す]。|Kelasi hafta yangi kvartiraga ko'chaman.|На следующей неделе я переезжаю в новую квартиру.|4
片付ける|かたづける|yig'ishtirmoq|прибирать|寝る前に部屋を[片付けた]。|Uxlashdan oldin xonani yig'ishtirdim.|Перед сном я прибрал комнату.|4
家事|かじ|uy yumushlari|домашние дела|[家事]は二人で分けている。|Uy yumushlarini ikkovimiz bo'lib olganmiz.|Домашние дела мы делим на двоих.|3
近所|きんじょ|qo'shnichilik, yaqin atrof|окрестности, соседство|[近所]に新しいスーパーができた。|Yaqin atrofda yangi supermarket ochildi.|По соседству открылся новый супермаркет.|4
生ごみ|なまごみ|oziq-ovqat chiqindisi|пищевые отходы|[生ごみ]は月曜日と木曜日に出します。|Oziq-ovqat chiqindisi dushanba va payshanbada chiqariladi.|Пищевые отходы выносят по понедельникам и четвергам.|0
家具|かぐ|mebel|мебель|部屋に大きな[家具]は置けない。|Xonaga katta mebel sig'maydi.|В комнату не поставить крупную мебель.|3
沸かす|わかす|qaynatmoq (suv)|кипятить|お茶を入れるためにお湯を[沸かした]。|Choy damlash uchun suv qaynatdim.|Я вскипятил воду, чтобы заварить чай.|4
冷ます|さます|sovutmoq|остужать|スープを少し[冷まして]から飲む。|Sho'rvani biroz sovutib ichaman.|Я ем суп, немного остудив его.|3
賞味期限|しょうみきげん|yaroqlilik muddati|срок годности|この牛乳は[賞味期限]が切れている。|Bu sutning yaroqlilik muddati o'tgan.|У этого молока истёк срок годности.|0
買い物|かいもの|xarid|покупки|母と[買い物]に行ってきた。|Onam bilan xaridga borib keldim.|Мы с мамой сходили за покупками.|5
停電|ていでん|chiroq o'chishi|отключение электричества|雷で一時間[停電]した。|Chaqmoqdan bir soat chiroq o'chdi.|Из-за грозы на час отключилось электричество.|3
留守|るす|uyda yo'qlik|отсутствие дома|[留守]の間に荷物が届いた。|Uyda yo'qligimda jo'natma keldi.|Посылка пришла, пока меня не было дома.|4
掃除機|そうじき|changyutgich|пылесос|[掃除機]の音がうるさい。|Changyutgichning ovozi baland.|Пылесос громко шумит.|0
暮らす|くらす|yashamoq, kun kechirmoq|жить, проживать|今は一人で[暮らして]いる。|Hozir yolg'iz yashayman.|Сейчас я живу один.|3
過ごす|すごす|(vaqtni) o'tkazmoq|проводить (время)|彼は一日を遊んで[過ごした]。|U kunni o'yin-kulgi bilan o'tkazdi.|Он целый день валял дурака.|3
外出|がいしゅつ|tashqariga chiqish|выход из дома|仕事をしたあとで[外出]した。|Ishni qilib bo'lib, tashqariga chiqdim.|Закончив свою работу, он вышел.|3
帰宅|きたく|uyga qaytish|возвращение домой|彼はいつもより遅く[帰宅]した。|U uyga odatdagidan kech qaytdi.|Он вернулся домой позже обычного.|3
騒音|そうおん|shovqin|шум|あの[騒音]には我慢できない。|U shovqinga chidab bo'lmaydi.|Я не могу выносить этот шум.|3
明かり|あかり|yorug'lik, chiroq|свет, освещение|たった今[明かり]が消えた。|Hozirgina chiroq o'chdi.|Огни погасли только сейчас.|3
禁煙|きんえん|chekish taqiqi|запрет курения|この部屋は[禁煙]です。|Bu xonada chekilmaydi.|В этой комнате курить запрещено.|3
暮らし|くらし|turmush|быт, жизнь|彼らは[暮らし]に余裕がない。|Ularning turmushi tor.|Они не могут жить привольно.|3
快適|かいてき|qulay, rohat|комфортный|私は[快適な]生活がしたい。|Qulay hayot kechirishni istayman.|Я хочу жить в уюте.|3
埃|ほこり|chang|пыль|雨で[埃]がおさまった。|Yomg'irdan chang bosildi.|Пыль прибило дождём.|3
毛布|もうふ|ko'rpa, adyol|одеяло|枕と[毛布]を下さい。|Yostiq va adyol bering.|Подушку и одеяло, пожалуйста.|3
書斎|しょさい|kabinet (uyda)|кабинет|彼女は[書斎]から本を盗まれた。|Uning kabinetidan kitob o'g'irlashdi.|У неё из кабинета украли книгу.|3
居眠り|いねむり|mudrash|дремота|彼は[居眠り]をした。|U mudrab qoldi.|Он дремал.|3
清潔|せいけつ|toza, ozoda|чистый|彼は[清潔な]ズボンを履いていた。|U toza shim kiygan edi.|Он был в чистых штанах.|3
汚す|よごす|iflos qilmoq|пачкать|寝具も土埃で[汚して]しまいました。|Ko'rpani ham chang qilib qo'ydim.|Даже постель была в пыли.|3
整理|せいり|tartibga keltirish|приведение в порядок|彼は部屋をきちんと[整理]した。|U xonasini yaxshilab tartibga keltirdi.|Он тщательно прибрался в комнате.|3
暖まる|あたたまる|isimoq|согреваться|この部屋は[暖まり]やすい。|Bu xona tez isiydi.|Эта комната легко нагревается.|3
畳む|たたむ|taxlamoq|складывать|ケンは毛布を二つに[畳んだ]。|Ken adyolni ikkiga buklab taxladi.|Кэн сложил одеяло пополам.|3
覚める|さめる|uyg'onmoq|просыпаться|その音で彼女は眠りから[覚めた]。|O'sha tovushdan u uyg'onib ketdi.|Звук разбудил её от сна.|3
乾かす|かわかす|quritmoq|сушить|彼女は皿を洗い、それから[乾かした]。|U likoplarni yuvib, keyin quritdi.|Она помыла тарелки, затем высушила их.|3
掃く|はく|supurmoq|подметать|私は枯葉を[掃き]集めた。|Quruq barglarni supurib yig'dim.|Я смёл сухую листву в одну кучу.|3
洗剤|せんざい|yuvish vositasi|моющее средство|誤って[洗剤]を飲んでしまいました。|Adashib yuvish vositasini ichib qo'ydim.|Он по ошибке выпил моющее средство.|3
騒がしい|さわがしい|shovqinli|шумный|彼は彼らを[騒がしい]とたしなめた。|U shovqin uchun ularga tanbeh berdi.|Он отругал их за шум.|2
一休み|ひとやすみ|birpas dam|передышка|[一休み]しませんか。|Birpas dam olmaymizmi?|Может, сделаем передышку?|2
剃る|そる|qirmoq (soqol)|брить|今朝、髭を[剃ってて]、顔を切ってしまった。|Bugun ertalab soqol olayotib yuzimni kesib oldim.|Я порезался утром во время бритья.|2
手入れ|ていれ|parvarish|уход (за чем-л.)|歯をきちんと[手入れ]していれば虫歯にはならない。|Tishga yaxshi qarasa, kariyes bo'lmaydi.|Если тщательно ухаживать за зубами, то кариеса не будет.|2
枕|まくら|yostiq|подушка|彼女は頭を[枕]にのせた。|U boshini yostiqqa qo'ydi.|Она положила голову на подушку.|2
散らかる|ちらかる|sochilib yotmoq|быть в беспорядке|部屋は[散らかり]放題だった。|Xona juda betartib edi.|Комната была в полном беспорядке.|2
引っ越し|ひっこし|ko'chish|переезд|彼は私の[引っ越し]を手伝ってくれた。|U ko'chishimga yordam berdi.|Он помог мне с переездом.|2
干す|ほす|quritmoq (osib)|сушить, вывешивать|蒲団を[干して]下さい。|Ko'rpani oftobga yoying.|Просушите футон, пожалуйста.|2
昼寝|ひるね|kunduzgi uyqu|дневной сон|すぐに諦めて[昼寝]をするかも知れない。|Darrov voz kechib, uxlab qolishim ham mumkin.|Я, может, скоро сдамся и вместо этого пойду вздремну.|2
朝寝坊|あさねぼう|kech turish|поздний подъём|彼は[朝寝坊]して学校に遅れた。|U uxlab qolib, maktabga kechikdi.|Он проспал и опоздал в школу.|2
移転|いてん|ko'chib o'tish (manzil)|перемещение, переезд|ご[移転]の際はお知らせ下さい。|Ko'chganingizda xabar bering.|Если вы переедете, сообщите мне, пожалуйста.|2
櫛|くし|taroq|расчёска|外出する前に髪を[櫛]でときなさい。|Chiqishdan oldin sochingni tara.|Перед выходом из дома расчеши волосы.|2
起床|きしょう|o'rindan turish|подъём (с постели)|私は６時に[起床]することにしている。|Men soat oltida turaman.|Я взял за правило вставать в 6 часов.|2
ぴかぴか|ぴかぴか|yarqirab|сверкающий|彼女の車は[ぴかぴか]に磨いてある。|Uning mashinasi yarqiratib artilgan.|Её машина отполирована до блеска.|2
蛇口|じゃぐち|jo'mrak|водопроводный кран|水道の[蛇口]が壊れていて使えなかった。|Jo'mrak buzilib, ishlatib bo'lmadi.|Я не смог воспользоваться краном, так как он был сломан.|2
歯磨き|はみがき|tish yuvish|чистка зубов|[歯磨き]をしなさい。|Tishingni yuv.|Почисти зубы.|2
衣食住|いしょくじゅう|kiyim, ovqat va uy-joy|одежда, еда и жильё|私達が生きていくためには[衣食住]が必要です。|Yashashimiz uchun kiyim, ovqat va uy-joy kerak.|Для жизни нам нужны одежда, еда и жильё.|2
清掃|せいそう|tozalash|уборка|美術館の東の陳列棟は[清掃]のため閉鎖されていた。|Muzeyning sharqiy zali tozalash uchun yopiq edi.|Восточный зал художественной галереи закрыли на уборку.|2
断水|だんすい|suv o'chishi|отключение воды|[断水]しました。|Suv o'chib qoldi.|Воду перекрыли.|2
座布団|ざぶとん|o'tirish uchun yostiqcha|подушка для сидения|この[座布団]を干して下さい。|Bu yostiqchani oftobga qo'ying.|Проветрите этот дзабутон, пожалуйста.|2
留守番|るすばん|uyga qarab turish|присмотр за домом|[留守番してて]ね。|Uyga qarab turgin.|Присмотри за домом, пока нас не будет, ладно?|2
整える|ととのえる|tartibga solmoq|приводить в порядок|身なりを[整え]なさい。|Kiyim-boshingni tartibga sol.|Приведи себя в приличный вид.|1
入浴|にゅうよく|vannaga tushish|принятие ванны|私はたいてい夕食後に[入浴]する。|Odatda kechki ovqatdan keyin vannaga tushaman.|После ужина я обычно принимаю ванну.|1
寝かせる|ねかせる|uxlatmoq, yotqizmoq|укладывать спать|子供達を[寝かせ]なさい。|Bolalarni uxlat.|Уложи детей спать.|1
眠たい|ねむたい|uyqusi kelgan|сонный|[眠たい]ときに勉強するのは時間の無駄だ。|Uyqu kelganda o'qish vaqtni behuda sarflash.|Учиться в сонном состоянии - это пустая трата времени.|1
手伝い|てつだい|yordam (ishda)|помощь (в деле)|台所でお母さんの[手伝い]をしていたの。|Oshxonada onamga yordam berayotgandim.|Я помогал маме на кухне.|4
目覚める|めざめる|uyg'onmoq|пробуждаться|その音で私は[目覚めた]。|O'sha tovushdan uyg'onib ketdim.|Я проснулся от того звука.|1
拭く|ふく|artmoq|вытирать|彼女はタオルで顔を[拭いた]。|U yuzini sochiqqa artdi.|Она вытерла лицо полотенцем.|3
ぶらぶら|ぶらぶら|bekor sayr qilib|слоняясь, гуляя|暇潰しに街を[ぶらぶら]した。|Vaqt o'tkazish uchun shaharda sayr qildim.|Я слонялся по городу, чтобы убить время.|1
処分|しょぶん|yo'q qilish, chiqarib tashlash|избавление, утилизация|古いコートを[処分した]。|Eski paltoni tashlab yubordim.|Я избавился от старого пальто.|1
余暇|よか|bo'sh vaqt|досуг|ユリコは[余暇]に花を生ける。|Yuriko bo'sh vaqtida gul bezaydi.|Юрико на досуге занимается икебаной.|1
暴れる|あばれる|to'polon qilmoq, quturmoq|буянить, бушевать|酔った客が店で[暴れた]。|Mast mijoz do'konda to'polon qildi.|Пьяный клиент буянил в магазине.|2
編む|あむ|to'qimoq|вязать, плести|母がセーターを[編んで]くれた。|Onam menga sviter to'qib berdi.|Мама связала мне свитер.|2
おんぶ|おんぶ|orqasiga opichlash|нести на спине|父は子供を[おんぶ]した。|Ota bolani opichlab oldi.|Отец понёс ребёнка на спине.|2
加熱|かねつ|qizdirish|нагревание|よく[加熱]して食べてください。|Yaxshi qizdirib yeng.|Перед едой хорошо прогрейте.|2
かび|かび|mog'or|плесень|パンに[かび]が生えた。|Non mog'orlab qoldi.|Хлеб заплесневел.|2
構う|かまう|e'tibor bermoq, parvo qilmoq|обращать внимание, заботиться|私に[構わないで]ください。|Menga e'tibor bermang.|Не обращайте на меня внимания.|4
柄|がら|gul, naqsh (matoda)|узор, рисунок (ткани)|花の[柄]のスカートを買った。|Gulli yubka sotib oldim.|Я купила юбку с цветочным узором.|2
着せる|きせる|kiydirmoq|одевать (кого-то)|子供にコートを[着せた]。|Bolaga palto kiydirdim.|Я надел на ребёнка пальто.|2
毛糸|けいと|jun ip|шерстяная пряжа|[毛糸]で帽子を編む。|Jun ipdan qalpoq to'qiyman.|Вяжу шапку из шерсти.|2
焦がす|こがす|kuydirib qo'ymoq|подпалить, пережечь|魚を[焦がして]しまった。|Baliqni kuydirib qo'ydim.|Я пережарил рыбу до черноты.|2
こぼす|こぼす|to'kib yubormoq|пролить, рассыпать|コーヒーを[こぼした]。|Qahvani to'kib yubordim.|Я пролил кофе.|2
こぼれる|こぼれる|to'kilmoq|проливаться|涙が[こぼれた]。|Ko'z yoshim to'kildi.|Слёзы полились.|2
献立|こんだて|taomnoma, menyu|меню (план блюд)|夕食の[献立]を考える。|Kechki ovqatga nima pishirishni o'ylayman.|Обдумываю меню ужина.|2
しま模様|しまもよう|yo'l-yo'l naqsh|полосатый узор|[しま模様]のシャツを着る。|Yo'l-yo'l ko'ylak kiyaman.|Ношу полосатую рубашку.|2
しわ|しわ|ajin; g'ijim|морщина; складка|シャツの[しわ]を伸ばす。|Ko'ylakning g'ijimini tekislayman.|Разглаживаю складки на рубашке.|2
炊事|すいじ|oshxona ishi|приготовление пищи|夫が[炊事]を担当する。|Oshxona ishi erimning zimmasida.|За готовку отвечает муж.|2
栓|せん|tiqin|пробка, затычка|ワインの[栓]を抜く。|Vino tiqinini ochaman.|Откупориваю вино.|2
ぞうきん|ぞうきん|pol yoki stol artadigan latta|тряпка (для уборки)|[ぞうきん]で床をふく。|Latta bilan pol artaman.|Протираю пол тряпкой.|2
倉庫|そうこ|ombor|склад|荷物を[倉庫]にしまう。|Yukni omborga qo'yaman.|Убираю груз на склад.|2
炊く|たく|(guruch) pishirmoq|варить (рис)|毎朝ご飯を[炊く]。|Har tong guruch pishiraman.|Каждое утро варю рис.|2
だっこ|だっこ|qo'lga olib ko'tarish|взять на руки|赤ちゃんを[だっこ]する。|Chaqaloqni qo'lga olaman.|Беру малыша на руки.|2
縮む|ちぢむ|kirishmoq, qisqarmoq|сжиматься, садиться (о ткани)|洗ったらセーターが[縮んだ]。|Yuvsam, sviter kirishib qoldi.|После стирки свитер сел.|2
つるす|つるす|osmoq, osib qo'ymoq|подвесить|窓に風鈴を[つるす]。|Derazaga qo'ng'iroqcha osaman.|Подвешиваю колокольчик на окно.|2
溶かす|とかす|eritmoq|растопить, растворить|バターを[溶かして]混ぜる。|Sariyog'ni eritib aralashtiraman.|Растапливаю масло и смешиваю.|2
どける|どける|chetga olib qo'ymoq|убрать в сторону|その荷物を[どけて]ください。|O'sha yukni chetga oling.|Уберите этот багаж в сторону.|2
なでる|なでる|silamoq|гладить (рукой)|猫の頭を[なでる]。|Mushukning boshini silayman.|Глажу кошку по голове.|2
熱する|ねっする|qizdirmoq|нагревать|フライパンを[熱して]油を入れる。|Tovani qizdirib yog' solaman.|Нагреваю сковороду и лью масло.|2
ふきん|ふきん|idish artadigan sochiq|кухонное полотенце|[ふきん]で皿をふく。|Sochiq bilan likop artaman.|Вытираю тарелки полотенцем.|2
ふく|ふく|artmoq|вытирать|テーブルを[ふいて]ください。|Stolni arting.|Вытрите стол.|3
ほうき|ほうき|supurgi|метла|[ほうき]で庭を掃く。|Hovlini supuraman.|Подметаю двор метлой.|2
水玉模様|みずたまもよう|nuqta-nuqta naqsh (〜模様: naqsh)|узор в горошек|[水玉模様]の傘を買った。|Nuqta-nuqta gulli soyabon oldim.|Я купил зонт в горошек.|2
蒸す|むす|bug'da pishirmoq; dim bo'lmoq|готовить на пару|野菜を[蒸して]食べる。|Sabzavotni bug'da pishirib yeyman.|Ем овощи, приготовленные на пару.|2
ゆでる|ゆでる|suvda qaynatib pishirmoq|варить в воде|卵を十分[ゆでる]。|Tuxumni o'n daqiqa qaynataman.|Варю яйцо десять минут.|2
仕上がる|しあがる|bitmoq, tayyor bo'lmoq|быть законченным|レポートが[仕上がった]。|Hisobot bitdi.|Отчёт готов.|2
模様|もよう|naqsh, gul|узор|きれいな[模様]の皿を買った。|Chiroyli naqshli likop oldim.|Я купил тарелку с красивым узором.|2
生活|せいかつ|hayot, turmush, yashash|жизнь, быт|日本の[生活]に慣れた。|Yaponiyadagi hayotga ko'nikdim.|Я привык к жизни в Японии.|4
掃除|そうじ|tozalash, supurish|уборка|部屋を[掃除]する。|Xonani tozalayman.|Убираю комнату.|5
洗濯|せんたく|kir yuvish|стирка|日曜日に[洗濯]をする。|Yakshanba kuni kir yuvaman.|Стираю в воскресенье.|5
電気|でんき|elektr, tok; chiroq|электричество, свет|[電気]を消してください。|Chiroqni o'chiring.|Выключите свет.|5
水道|すいどう|vodoprovod, suv quvuri|водопровод|[水道]の水を飲む。|Vodoprovod suvini ichaman.|Пью воду из-под крана.|4
ガス|ガス|gaz|газ|[ガス]を止めてください。|Gazni o'chiring.|Выключите газ.|4
暖房|だんぼう|isitish|отопление|冬は[暖房]をつける。|Qishda isitishni yoqaman.|Зимой включаю отопление.|4
冷房|れいぼう|sovutish, konditsioner|охлаждение, кондиционер|暑いので[冷房]をつけた。|Issiq bo'lgani uchun konditsionerni yoqdim.|Было жарко, и я включил кондиционер.|4
起きる|おきる|uyg'onmoq, turmoq|вставать, просыпаться|毎朝七時に[起きます]。|Har tong yettida turaman.|Каждое утро встаю в семь.|5
寝る|ねる|uxlamoq, yotmoq|спать, ложиться|十一時に[寝ます]。|O'n birda uxlayman.|Ложусь в одиннадцать.|5
食べる|たべる|yemoq, ovqatlanmoq|есть|魚を[食べます]。|Baliq yeyman.|Ем рыбу.|5
飲む|のむ|ichmoq|пить|水を[飲みます]。|Suv ichaman.|Пью воду.|5
洗う|あらう|yuvmoq|мыть|食べる前に手を[洗う]。|Ovqatdan oldin qo'l yuvaman.|Мою руки перед едой.|5
磨く|みがく|tozalamoq, yaltiratmoq|чистить, полировать|歯を[磨きます]。|Tishimni yuvaman.|Чищу зубы.|5
浴びる|あびる|cho'milmoq (dush), quyinmoq|принимать (душ)|シャワーを[浴びた]。|Dush qabul qildim.|Я принял душ.|5
着る|きる|kiymoq|надевать (на тело)|コートを[着て]ください。|Paltongizni kiying.|Наденьте пальто.|5
脱ぐ|ぬぐ|yechmoq (kiyim)|снимать (одежду)|ここで靴を[脱ぎます]。|Oyoq kiyim shu yerda yechiladi.|Обувь снимают здесь.|5
はく|はく|kiymoq (shim, oyoq kiyim)|надевать (обувь, брюки)|新しい靴を[はいて]いる。|Yangi tufli kiyganman.|На мне новые туфли.|5
かぶる|かぶる|kiymoq (bosh kiyim)|надевать (на голову)|帽子を[かぶって]出かけた。|Shapka kiyib chiqdim.|Я надел шапку и вышел.|5
締める|しめる|bog'lamoq, taranglamoq|завязывать, затягивать|ネクタイを[締める]。|Galstuk bog'layman.|Завязываю галстук.|5
開ける|あける|ochmoq|открывать|窓を[開けて]もいいですか。|Derazani ochsam maylimi?|Можно открыть окно?|5
閉める|しめる|yopmoq|закрывать|ドアを[閉めて]ください。|Eshikni yoping.|Закройте дверь.|5
つける|つける|yoqmoq (chiroq); biriktirmoq|включать; прикреплять|テレビを[つける]。|Televizorni yoqaman.|Включаю телевизор.|5
消す|けす|o'chirmoq|выключать; стирать|寝る前に電気を[消す]。|Uxlashdan oldin chiroqni o'chiraman.|Выключаю свет перед сном.|5
支度|したく|hozirlik, tayyorgarlik|приготовления|食事の[支度]をする。|Ovqat hozirligini ko'raman.|Готовлюсь к обеду.|4
用意|ようい|tayyorgarlik|подготовка|旅行の[用意]ができた。|Safar tayyorgarligi bitdi.|Всё готово к поездке.|4
準備|じゅんび|tayyorgarlik|подготовка|会議の[準備]をする。|Majlisga tayyorgarlik ko'raman.|Готовлюсь к совещанию.|4
用事|ようじ|ish, yumush|дело|[用事]があるので帰ります。|Ishim bor, ketaman.|У меня дела, я пойду.|4
用|よう|ish, yumush|дело, надобность|何か[用]ですか。|Biror ishingiz bormi?|Вы по какому-то делу?|4
寝坊|ねぼう|ko'p uxlab qolish|проспать|今朝、[寝坊]した。|Bugun ertalab uxlab qolibman.|Сегодня утром я проспал.|4
下宿|げしゅく|ijara xona|съёмная комната|大学の近くに[下宿]している。|Universitet yaqinida ijarada turaman.|Снимаю комнату рядом с университетом.|4
日記|にっき|kundalik|дневник|毎晩[日記]を書く。|Har oqshom kundalik yozaman.|Каждый вечер пишу дневник.|4
うち|うち|uy (o'z uyi)|(мой) дом|[うち]に遊びに来てください。|Uyimizga mehmonga keling.|Приходите к нам в гости.|5
家庭|かてい|oila, xonadon|семья, домашний очаг|明るい[家庭]で育った。|Quvnoq oilada ulg'aydim.|Я вырос в весёлой семье.|5
# Muhim fe'llar
比べる|くらべる|solishtirmoq|сравнивать|二つの商品を[比べて]みた。|Ikkita mahsulotni solishtirib ko'rdim.|Я сравнил два товара.|4
続ける|つづける|davom ettirmoq|продолжать|毎日少しずつ[続ける]ことが大切だ。|Har kuni oz-ozdan davom ettirish muhim.|Важно продолжать каждый день понемногу.|4
避ける|さける|chetlab o'tmoq, qochmoq|избегать|混んでいる時間を[避けて]出かける。|Gavjum vaqtdan qochib yo'lga chiqaman.|Я выезжаю, избегая часа пик.|3
認める|みとめる|tan olmoq|признавать|彼は自分のミスを[認めた]。|U o'z xatosini tan oldi.|Он признал свою ошибку.|3
含む|ふくむ|o'z ichiga olmoq|включать в себя|この値段は税金を[含んで]います。|Bu narx soliqni o'z ichiga oladi.|Эта цена включает налог.|3
増やす|ふやす|ko'paytirmoq|увеличивать|言葉の数を毎日[増やして]いる。|So'z boyligimni har kuni oshiryapman.|Я каждый день увеличиваю словарный запас.|3
減らす|へらす|kamaytirmoq|уменьшать|砂糖の量を[減らした]ほうがいい。|Shakar miqdorini kamaytirgan ma'qul.|Лучше уменьшить количество сахара.|3
探す|さがす|qidirmoq|искать|なくした鍵を[探して]いる。|Yo'qotgan kalitimni qidiryapman.|Я ищу потерянный ключ.|4
選ぶ|えらぶ|tanlamoq|выбирать|好きな色を[選んで]ください。|Yoqtirgan rangingizni tanlang.|Выберите цвет, который вам нравится.|4
防ぐ|ふせぐ|oldini olmoq, to'smoq|предотвращать|事故を[防ぐ]ために、ゆっくり走る。|Avariyaning oldini olish uchun sekin yuraman.|Чтобы предотвратить аварию, я езжу медленно.|3
支える|ささえる|tirab turmoq, qo'llab-quvvatlamoq|поддерживать|家族がいつも私を[支えて]くれた。|Oilam doim meni qo'llab-quvvatladi.|Семья всегда поддерживала меня.|3
諦める|あきらめる|umid uzmoq, voz kechmoq|сдаваться, отказываться|最後まで[諦めないで]ください。|Oxirigacha taslim bo'lmang.|Не сдавайтесь до конца.|3
確かめる|たしかめる|tekshirib ishonch hosil qilmoq|удостоверяться, проверять|鍵をかけたかどうか[確かめた]。|Eshikni qulflagan-qulflamaganimni tekshirdim.|Я проверил, запер ли дверь.|3
慣れる|なれる|ko'nikmoq|привыкать|日本の生活にもう[慣れました]。|Yaponiyadagi hayotga ko'nikib qoldim.|Я уже привык к жизни в Японии.|4
求める|もとめる|talab qilmoq, izlamoq|требовать, искать|客は安くて良い品を[求めて]いる。|Mijozlar arzon va yaxshi mahsulot izlaydi.|Покупатели хотят дешёвых и хороших товаров.|3
起こる|おこる|sodir bo'lmoq|происходить, случаться|彼に何が[起こった]のですか。|Unga nima bo'ldi?|Что с ним случилось?|3
信じる|しんじる|ishonmoq|верить|私は神を[信じます]。|Men Xudoga ishonaman.|Я верю в Бога.|3
与える|あたえる|bermoq, yetkazmoq|давать, предоставлять|蜜蜂は私達に蜜を[与えて]くれる。|Asalarilar bizga asal beradi.|Пчёлы дают нам мёд.|3
終える|おえる|tugatmoq|заканчивать|手紙を書き[終えました]。|Xatni yozib tugatdim.|Я дописал письмо.|3
助ける|たすける|qutqarmoq, yordam bermoq|спасать, помогать|誰も私を[助け]にこなかった。|Hech kim menga yordamga kelmadi.|Никто не пришёл мне на помощь.|3
付ける|つける|taqmoq, biriktirmoq|прикреплять|トムは凧に糸を[付けた]。|Tom varrakka ip bog'ladi.|Том привязал к воздушному змею нитку.|5
失う|うしなう|yo'qotmoq|терять|僕はテレビに出る唯一の機会を[失った]。|Televizorga chiqishning yagona imkoniyatini boy berdim.|Я потерял единственный шанс появиться на телевидении.|3
気付く|きづく|sezmoq, payqamoq|замечать|彼は危険に[気づいている]はずだ。|U xavfni sezgan bo'lishi kerak.|Он должен осознавать опасность.|3
守る|まもる|himoya qilmoq, saqlamoq|защищать, соблюдать|あなたの秘密は[守る]わ。|Siringizni saqlayman.|Я сохраню твой секрет.|3
付く|つく|yopishmoq; (ajrata) olmoq|прикрепляться; появляться|彼は善悪の区別が[付かない]。|U yaxshi-yomonni ajrata olmaydi.|Он не различает добро и зло.|3
受け取る|うけとる|qabul qilib olmoq|получать|彼は賄賂を[受け取っていた]と認めた。|U pora olganini tan oldi.|Он признал, что брал взятки.|3
離れる|はなれる|uzoqlashmoq, tark etmoq|покидать, отдаляться|彼は４月に日本を[離れる]。|U aprelda Yaponiyani tark etadi.|Он уедет из Японии в апреле.|3
現れる|あらわれる|paydo bo'lmoq|появляться|月が雲の後ろから[現れた]。|Oy bulut ortidan chiqdi.|Луна вышла из-за облаков.|3
解く|とく|yechmoq, bartaraf qilmoq|решать, развеивать|誤解を[解いて]くださってありがとう。|Tushunmovchilikni bartaraf etganingiz uchun rahmat.|Спасибо, что разрешили недоразумение.|3
示す|しめす|ko'rsatmoq, bildirmoq|показывать, означать|赤信号は、「止まれ」を[示す]。|Qizil chiroq "to'xta" degan ma'noni bildiradi.|Красный сигнал светофора означает "стоп".|3
従う|したがう|bo'ysunmoq, ergashmoq|подчиняться, следовать|両親には[従わねばなりません]。|Ota-onaga itoat qilish kerak.|Ты должен слушаться своих родителей.|3
当たる|あたる|tegmoq, urilmoq|попадать, ударяться|ボールはポストに[当たった]。|To'p ustunga tegdi.|Мяч попал в штангу.|3
表す|あらわす|ifodalamoq|выражать, обозначать|地図の青い線は川を[表す]。|Xaritadagi ko'k chiziqlar daryolarni bildiradi.|Синие линии на карте обозначают реки.|3
切れる|きれる|kesmoq (o'tkir bo'lmoq); uzilmoq|резать(ся), обрываться|そのナイフはよく[切れる]。|O'sha pichoq yaxshi kesadi.|Этот нож хорошо режет.|3
向ける|むける|yo'naltirmoq|направлять|彼は今朝東京へ[向けて]出発した。|U bugun ertalab Tokioga qarab jo'nadi.|Сегодня утром он отправился в Токио.|3
関する|かんする|...ga oid bo'lmoq|касаться, относиться к|私はつりに[関する]本を持っている。|Menda baliq oviga oid kitob bor.|У меня есть книга про рыбалку.|3
越える|こえる|oshib o'tmoq|превышать, переходить|彼は３０歳を[越えている]。|Uning yoshi o'ttizdan oshgan.|Ему за тридцать.|3
掴む|つかむ|ushlab olmoq|хватать|溺れる者は藁をも[掴む]。|Cho'kayotgan odam xasga ham yopishadi.|Утопающий и за соломинку хватается.|3|Cho'kayotgan odam somonga ham yopishadi
隠す|かくす|yashirmoq|прятать|私は母がケーキを[隠す]のを見た。|Onam tortni yashirayotganini ko'rib qoldim.|Я видела, как моя мама спрятала торт.|3
残す|のこす|qoldirmoq|оставлять|アイス[残しといて]ね。|Menga muzqaymoq qoldirib qo'y.|Оставь мне мороженого.|3
異なる|ことなる|farq qilmoq|отличаться|キリスト教とイスラム教は[異なった]２つの宗教だ。|Xristianlik va islom ikki xil din.|Христианство и ислам - это две разные религии.|3
達する|たっする|yetmoq (darajaga)|достигать|彼の借金は２００万ドルに[達している]。|Uning qarzi ikki million dollarga yetdi.|Его долг достигает двух миллионов долларов.|3
去る|さる|ketmoq, tark etmoq|уходить, покидать|一難[去って]また一難。|Bir balo ketsa, boshqasi keladi.|Из огня да в полымя.|3|Bir falokat ketib, yana bir falokat
覆う|おおう|qoplamoq|покрывать|山頂は雪で[覆われている]。|Tog' cho'qqisi qor bilan qoplangan.|Вершина горы покрыта снегом.|3
備える|そなえる|tayyorlanib qo'ymoq|готовиться, запасаться|まさかの時に[備えて]おくのは賢明だ。|Qora kunga tayyorlanib qo'ygan oqilona.|Это мудро, иметь запасы на чёрный день.|3
燃える|もえる|yonmoq|гореть|彼女は怒りに[燃えていた]。|U g'azabdan yonardi.|Она пылала злобой.|3
叩く|たたく|urmoq, taqillatmoq|стучать, бить|戸を[叩く]音がした。|Eshik taqillagan ovoz eshitildi.|Я услышал стук в дверь.|3
抱く|だく|quchoqlamoq|обнимать|めんどりは巣で卵を[抱いて]いた。|Tovuq uyada tuxum bosib yotardi.|Курочка высиживала яйца в гнезде.|3
合わせる|あわせる|moslashtirmoq, birlashtirmoq|приспосабливать, соединять|彼女は教え方を学習の遅い生徒に[合わせた]。|U o'qitish usulini sust o'quvchilarga mosladi.|Она адаптировала методику обучения к отстающим ученикам.|3
流れる|ながれる|oqmoq|течь|川が町の中を[流れている]。|Daryo shahar ichidan oqib o'tadi.|Река протекает через город.|3
伸ばす|のばす|cho'zmoq, uzatmoq|вытягивать, удлинять|腕をまっすぐ[伸ばし]なさい。|Qo'lingizni to'g'ri cho'zing.|Вытяните свои руки вперёд.|3
割る|わる|sindirmoq, bo'lmoq|разбивать, делить|灰皿を[割って]しまいました。|Kuldonni sindirib qo'ydim.|Я разбил пепельницу.|3
通す|とおす|o'tkazmoq, kiritmoq|пропускать, проводить|もし彼がきたら、私の部屋に[通して]ください。|U kelsa, xonamga kiriting.|Если он придет, проводите его в мою комнату, пожалуйста.|3
届く|とどく|yetib kelmoq|доходить, доставляться|郵便が[届いた]。|Pochta keldi.|Почта пришла.|3
触れる|ふれる|tegmoq, tegib ketmoq|касаться|花に[触れないで]下さい。|Gullarga tegmang.|Не трогайте цветы, пожалуйста.|3
輝く|かがやく|porlamoq|сиять|何千もの星が空に[輝いていた]。|Osmonda minglab yulduz porlardi.|В небе сияли тысячи звезд.|3
解ける|とける|yechilmoq|решаться|今までにこの問題が[解けた]者はひとりもいない。|Hozirgacha bu masalani hech kim yechmagan.|До сих пор нет никого, кто решил бы эту задачу.|3
立ち上がる|たちあがる|o'rnidan turmoq; ishga tushmoq|вставать; загружаться|パソコンが[立ち上がらなく]なりました。|Kompyuterim yonmay qoldi.|Компьютер перестал загружаться.|3
動かす|うごかす|qimirlatmoq, yurgizmoq|двигать, приводить в движение|車を[動かして]ください。|Mashinani surib qo'ying.|Передвиньте машину, пожалуйста.|3
救う|すくう|qutqarmoq|спасать|彼らは危険から彼を[救った]。|Ular uni xavfdan qutqardi.|Они спасли его от опасности.|3
分ける|わける|bo'lmoq, ajratmoq|делить|ケーキをあなた方２人で[分け]なさい。|Tortni ikkovingiz bo'lib oling.|Раздели пирог между вами двоими.|3
用いる|もちいる|ishlatmoq|использовать|ラクダは砂漠を旅するのに屡々[用いられている]。|Tuyalar ko'pincha cho'lda sayohat qilishda ishlatiladi.|Верблюдов часто используют для путешествия по пустыне.|3
欠ける|かける|yetishmaslik; uchmoq|не хватать; откалываться|彼は判断力に[欠けている]。|Unda mulohaza yetishmaydi.|Ему не хватает рассудительности.|3
済ませる|すませる|bitirmoq, kifoyalanmoq|заканчивать, обходиться|彼らはサンドイッチとコーヒーで昼食を[済ませた]。|Ular tushlikni sendvich va qahva bilan bitirdi.|Они пообедали сэндвичами с кофе.|3
閉じる|とじる|yopmoq, yummoq|закрывать|彼は目を[閉じました]。|U ko'zlarini yumdi.|Он закрыл глаза.|3
抱える|かかえる|quchog'ida tutmoq, (muammosi) bo'lmoq|держать; иметь (проблемы)|私は今たくさんの問題を[抱えている]。|Hozir muammolarim ko'p.|Сейчас у меня много проблем.|3
溺れる|おぼれる|cho'kmoq (odam)|тонуть|ビルは[溺れている]子供を助けるために川に飛び込んだ。|Bill cho'kayotgan bolani qutqarish uchun daryoga sakradi.|Билл бросился в реку, чтобы спасти тонущего ребенка.|3
転ぶ|ころぶ|yiqilmoq|падать|彼女は[転んで]けがをした。|U yiqilib jarohatlandi.|Она поранилась при падении.|3
繰り返す|くりかえす|takrorlamoq|повторять|彼女は同じ間違いを[繰り返している]。|U bir xil xatoni takrorlayapti.|Она продолжает совершать одни и те же ошибки.|3
隠れる|かくれる|yashirinmoq|прятаться|私はテーブルの下に[隠れた]。|Men stol tagiga yashirindim.|Я спрятался под столом.|3
当てる|あてる|topmoq (taxminlab), tegizmoq|угадывать, попадать|彼が何て言ったか、[当てて]みて。|Uning nima deganini top-chi.|Догадайся, что он сказал.|3
減る|へる|kamaymoq|уменьшаться|この市の人口は[減った]。|Bu shahar aholisi kamaydi.|Население этого города сократилось.|3
降ろす|おろす|tushirmoq|спускать, снимать|彼女は棚から本を一冊[降ろした]。|U tokchadan bitta kitob oldi.|Она взяла книгу с полки.|3
破る|やぶる|yirtmoq, buzmoq|рвать, нарушать|私は封筒を[破って]開けた。|Konvertni yirtib ochdim.|Я вскрыл конверт.|3
持ち上げる|もちあげる|ko'tarmoq|поднимать|彼は[持ち上げられなかった]。|U ko'tara olmadi.|Он не мог подняться.|3
広がる|ひろがる|yoyilmoq|распространяться|子供の明るい笑い声が森の中に[広がった]。|Bolalarning quvnoq kulgisi o'rmonga yoyildi.|Звонкий смех детей разлетелся по лесу.|3
加わる|くわわる|qo'shilmoq|присоединяться|彼らのほとんどがその陰謀に[加わった]と思う。|Menimcha, ularning ko'pi fitnaga qo'shilgan.|Я думаю, почти все они присоединились к заговору.|3
伸びる|のびる|uzaymoq|удлиняться|日本人の平均寿命は大いに[伸びた]。|Yaponlarning o'rtacha umri ancha uzaydi.|Средняя продолжительность жизни японцев сильно возросла.|3
広まる|ひろまる|tarqalmoq|распространяться|うわさは町中に[広まった]。|Mish-mish butun shaharga tarqaldi.|Слухи распространились по всему городу.|3
囲む|かこむ|o'ramoq|окружать|その家は木立に[囲まれている]。|O'sha uy daraxtlar bilan o'ralgan.|Этот дом окружён деревьями.|3
組む|くむ|chalishtirmoq, birlashmoq|скрещивать, объединяться|ジョンは腕を[組んで]座った。|Jon qo'llarini chalishtirib o'tirdi.|Джон сидел, скрестив руки.|3
握る|にぎる|mahkam ushlamoq|сжимать, держать|あまりしっかりうなぎを[握る]と、かえって逃げられる。|Ilonbaliqni qattiq siqsang, aksincha qochib ketadi.|Если схватить угря слишком крепко, то он выскользнет.|3
満ちる|みちる|to'lmoq|наполняться|彼は野心に[満ちている]。|U shuhratparastlikka to'la.|Он полон честолюбия.|3
飛び出す|とびだす|otilib chiqmoq|выскакивать|猫が部屋から[飛び出した]。|Mushuk xonadan otilib chiqdi.|Кот вылетел из комнаты.|3
除く|のぞく|olib tashlamoq, istisno qilmoq|исключать, убирать|一人の老婦人を[除けば]バスはがらがらだった。|Bir kampirdan tashqari avtobus bo'm-bo'sh edi.|Если не считать одной пожилой женщины, автобус был пуст.|3
適する|てきする|mos bo'lmoq|подходить|この靴は走るのに[適していない]。|Bu poyabzal yugurishga mos emas.|Эта обувь не подходит для бега.|3
抜く|ぬく|sug'urib olmoq|выдёргивать|彼女は庭の雑草を[抜いた]。|U bog'dagi begona o'tlarni yuldi.|Она прополола сад.|3
追う|おう|quvmoq|преследовать, гнаться|あの車を[追って]くれ。|O'sha mashina ortidan quving.|Следуй за той машиной.|3
試す|ためす|sinab ko'rmoq|пробовать, испытывать|彼はあまりに慎重なために新しいことは何も[試せない]。|U haddan ortiq ehtiyotkor, yangi narsani sinab ko'ra olmaydi.|Он слишком осторожен, чтобы попробовать что-либо новое.|3
取り上げる|とりあげる|olmoq, ko'rib chiqmoq|поднимать (вопрос), отнимать|会議で彼の提案が[取り上げられた]。|Majlisda uning taklifi ko'rib chiqildi.|Его предложение было принято на совещании.|3
詰める|つめる|tiqmoq, to'ldirmoq|набивать, наполнять|彼はびんに水を[詰めた]。|U shishaga suv to'ldirdi.|Он наполнил бутылку водой.|3
戻す|もどす|joyiga qaytarmoq|возвращать на место|おもちゃを箱に[戻して]棚に上げなさい。|O'yinchoqlarni qutiga solib, tokchaga qo'y.|Положи игрушки обратно в коробку и поставь на полку.|3
抜ける|ぬける|tushib qolmoq, chiqib ketmoq|выпадать|歯が１本[抜けた]。|Bitta tishim tushdi.|У меня выпал зуб.|3
引っ張る|ひっぱる|tortmoq|тянуть|彼は息子の耳を[引っ張った]。|U o'g'lining qulog'idan tortdi.|Он потянул сына за ухо.|3
飛ばす|とばす|uchirmoq|запускать, сдувать|風で帽子を[飛ばされた]んだ。|Shlyapamni shamol uchirib ketdi.|Мою шляпу сорвало ветром.|3
広げる|ひろげる|kengaytirmoq, yoymoq|расширять|よい映画は人の視野を[広げる]。|Yaxshi film dunyoqarashni kengaytiradi.|Хорошие кинофильмы расширяют горизонт.|3
放す|はなす|qo'yib yubormoq|отпускать|その犬を[放して]はいけない。|O'sha itni qo'yib yuborma.|Не выпускай эту собаку.|3
沿う|そう|...bo'ylab bormoq|следовать вдоль|私は川に[沿って]歩いた。|Men daryo bo'ylab yurdim.|Я шёл вдоль реки.|3
分かれる|わかれる|bo'linmoq|разделяться|ついたてで部屋が２つに[分かれている]。|Xona to'siq bilan ikkiga bo'lingan.|Ширма делит комнату на две части.|3
刺す|さす|sanchmoq|колоть, втыкать|彼は針で指を[刺した]。|U barmog'iga igna sanchib oldi.|Он уколол палец иголкой.|3
狂う|くるう|aqldan ozmoq; buzilmoq|сходить с ума; сбиваться|大雨のせいで予定がすっかり[狂って]しまった。|Kuchli yomg'irdan rejalar butunlay buzildi.|Из-за проливного дождя мои планы оказались совершенно нарушены.|3
伝わる|つたわる|yetib bormoq, o'tmoq|передаваться, стекать|涙がほおを[伝わり]落ちた。|Yonog'idan yosh oqib tushdi.|Слеза скатилась по щеке.|3
蹴る|ける|tepmoq|пинать|彼は吠える犬を激しく[蹴った]。|U hurayotgan itni qattiq tepdi.|Он сильно пнул лающего пса.|3
溶ける|とける|erimoq|таять, растворяться|氷が[溶けて]しまった。|Muz erib ketdi.|Лёд растаял.|3
挙げる|あげる|ko'tarmoq; o'tkazmoq (to'y)|поднимать; проводить|私は先月結婚式を[挙げました]。|O'tgan oy to'y qildim.|В прошлом месяце у меня была свадьба.|3
助かる|たすかる|qutulmoq, yordami tegmoq|спасаться, выручать|大変[助かりました]。|Katta yordam bo'ldi, rahmat.|Вы мне очень помогли.|3
前進|ぜんしん|oldinga yurish|продвижение вперёд|軍隊は丘の上へ[前進]した。|Qo'shin tepalikka qarab yurdi.|Войска продвигались к вершине холма.|3
省く|はぶく|tejamoq, tushirib qoldirmoq|экономить, опускать|機械は多くの人手を[省く]。|Mashinalar ko'p ishchi kuchini tejaydi.|Машины приводят к сокращению большого количества рабочих рук.|3
積む|つむ|ortmoq, yig'moq|грузить, накапливать|そのトラックは家具を[積んでいる]。|Yuk mashinasiga mebel ortilgan.|Тот грузовик перевозит мебель.|3
至る|いたる|yetib bormoq, olib bormoq|вести к, доходить|この道は公園に[至る]。|Bu yo'l bog'ga olib boradi.|Эта дорога ведет в парк.|3
暖める|あたためる|isitmoq|согревать|この手袋が彼女の手を[暖める]。|Bu qo'lqop uning qo'llarini isitadi.|В перчатках ее рукам теплее.|3
図る|はかる|rejalamoq, urinmoq|замышлять, пытаться|彼は逃亡を[図った]。|U qochishga urindi.|Он планировал побег.|3
進める|すすめる|ilgari surmoq|продвигать|私は時計を２分[進め]なければならない。|Soatimni ikki daqiqa oldinga surishim kerak.|Я должен подвести часы на 2 минуты вперед.|3
築く|きずく|qurmoq, barpo etmoq|возводить, создавать|彼は戦後に莫大な財産を[築いた]。|U urushdan keyin katta boylik orttirdi.|После войны он сколотил огромное состояние.|3
覗く|のぞく|mo'ralamoq|заглядывать|雲間から太陽が[覗いて]います。|Bulutlar orasidan quyosh mo'ralayapti.|Сквозь облака проглядывает солнце.|3
掻く|かく|qashimoq|чесать|熊は木の皮で背中を[掻く]習性がある。|Ayiq orqasini daraxt po'stlog'iga ishqalab qashiydi.|Медведи имеют обыкновение чесать спину о кору деревьев.|3
巻く|まく|o'ramoq|наматывать|彼は尻尾を[巻いて]逃げた。|U dumini qisib qochdi.|Он сбежал, поджав хвост.|3
混ぜる|まぜる|aralashtirmoq|смешивать|ぶどう酒に水を[混ぜて]はいけません。|Vinoga suv qo'shmang.|Вы не должны разбавлять вино водой.|3
燃やす|もやす|yoqmoq, kuydirmoq|сжигать|そのスパイは書類を[燃やした]。|Josus hujjatlarni yoqib yubordi.|Шпион сжёг документы.|3
高まる|たかまる|kuchaymoq|усиливаться|冷戦の緊張が[高まった]。|Sovuq urush keskinligi kuchaydi.|Напряженность холодной войны повысилась.|3
積もる|つもる|yig'ilib qolmoq|накапливаться|塵も[積もれば]山となる。|Toma-toma ko'l bo'lur.|По капле и море собирается.|3|Chang ham yig'ilsa, tog' bo'ladi
争う|あらそう|talashmoq|бороться, соперничать|私は１等賞を得ようと彼と[争った]。|Birinchi mukofotni u bilan talashdim.|Я боролся с ним за первый приз.|3
寄せる|よせる|yaqinlashtirmoq|придвигать|いすをもっと火の近くに[寄せ]なさい。|Stulni olovga yaqinroq sur.|Пододвинь стул поближе к огню.|3
揚げる|あげる|(varrak) uchirmoq; qovurmoq|запускать; жарить во фритюре|彼はたこを[揚げた]。|U varrak uchirdi.|Он запускал змея.|3
溜める|ためる|to'plamoq|копить|新しいパソコンを買うつもりで金を[溜めている]んだ。|Yangi kompyuterga pul yig'yapman.|Я коплю деньги на покупку нового персонального компьютера.|3
埋まる|うまる|ko'milmoq, to'lmoq|быть занятым, зарытым|公園のベンチは全部[埋まって]いた。|Bog'dagi barcha o'rindiqlar band edi.|Все скамейки в парке были заняты.|3
追いかける|おいかける|quvlamoq|гнаться за|猟犬たちはそのキツネを[追いかけている]。|Tozilar tulkini quvlayapti.|Гончие преследуют лисицу.|2
飛び込む|とびこむ|o'zini urmoq, sakrab kirmoq|влетать, прыгать в|彼女は部屋に[飛び込んだ]。|U xonaga otilib kirdi.|Она ворвалась в комнату.|2
取り出す|とりだす|chiqarib olmoq|вынимать|ジョンはポケットから鍵を[取り出した]。|Jon cho'ntagidan kalitini chiqardi.|Джон вынул из кармана ключ.|2
立ち止まる|たちどまる|to'xtab qolmoq|останавливаться|私はタバコを吸うために[立ち止まった]。|Men chekish uchun to'xtadim.|Я остановился, чтобы прикурить.|2
掘る|ほる|qazimoq|копать|彼は庭に穴を[掘った]。|U bog'da chuqur qazidi.|Он выкопал в саду яму.|2
妨げる|さまたげる|to'sqinlik qilmoq|мешать, препятствовать|われわれの前進を[妨げる]障害がやっと取り除かれた。|Bizga to'siq bo'lgan narsa nihoyat bartaraf qilindi.|Наконец, были устранены препятствия на пути нашего прогресса.|2
振り向く|ふりむく|orqaga o'girilmoq|оборачиваться|彼女は突然[振り向いた]。|U to'satdan o'girildi.|Она внезапно обернулась.|2
刻む|きざむ|o'ymoq, mayda to'g'ramoq|вырезать, шинковать|少年は木に自分の名前を[刻んだ]。|Bola daraxtga ismini o'yib yozdi.|Мальчик вырезал своё имя на дереве.|2
絞る|しぼる|siqmoq|выжимать|彼女は数個のオレンジからジュースを[絞り]取った。|U bir nechta apelsin sharbatini siqdi.|Она выжала сок из нескольких апельсинов.|2
荒れる|あれる|to'polonli tus olmoq|бушевать, становиться бурным|この話題になるといつも[荒れる]。|Bu mavzu chiqsa, doim janjal bo'ladi.|Когда доходит до этой темы, я всегда выхожу из себя.|2
突っ込む|つっこむ|chuqur kirmoq, tiqmoq|вникать; засовывать|彼は古代史の分野で[突っ込んだ]研究をしている。|U qadimgi tarixda chuqur tadqiqot olib boryapti.|Он проводит глубокое исследование в области истории древнего мира.|2
裏返す|うらがえす|ag'darmoq, teskari qilmoq|выворачивать, переворачивать|彼はコートを[裏返し]にした。|U paltosini teskari ag'dardi.|Он вывернул пальто наизнанку.|2
引き出す|ひきだす|chiqarib olmoq|извлекать, вытягивать|彼はその調査から結論を[引き出した]。|U tekshiruvdan xulosa chiqardi.|Он сделал выводы из этого исследования.|2
詰まる|つまる|tiqilmoq, tutilib qolmoq|застревать, запинаться|私は言葉に[詰まった]。|Gapga tutilib qoldim.|У меня нет слов.|2
挟む|はさむ|qistirmoq|зажимать, вставлять между|彼は耳に鉛筆を[挟んだ]。|U qulog'iga qalam qistirdi.|Он заложил карандаш за ухо.|2
響く|ひびく|yangramoq; ta'sir qilmoq|звучать; сказываться|気苦労が彼の体に[響いた]。|Asabiylik uning sog'lig'iga ta'sir qildi.|Тревоги сказались на его здоровье.|2
曲げる|まげる|bukmoq|сгибать, искажать|誰がなんと言おうと彼女は自説を[曲げない]。|Kim nima desa ham, u fikridan qaytmaydi.|Кто бы что ни говорил, она не изменит своего мнения.|2
砕ける|くだける|maydalanib sinmoq|разбиваться вдребезги|花瓶は粉々に[砕けた]。|Guldon chil-chil sindi.|Ваза разбилась вдребезги.|2
這う|はう|emaklamoq, o'rmalamoq|ползти|彼は足に何かが[這い]上がってくるのを感じた。|U oyog'iga nimadir o'rmalayotganini sezdi.|Он почувствовал, что по ноге что-то ползет.|2
固まる|かたまる|qotmoq, qattiqlashmoq|затвердевать|卵の白身はゆでれば[固まります]。|Tuxum oqi qaynatilsa qotadi.|Белок яйца затвердевает при варке.|2
近寄る|ちかよる|yaqin bormoq|приближаться|その犬に[近寄って]はならない。|O'sha itga yaqinlashma.|Не подходи к собаке.|2
捕る|とる|tutmoq (ov)|ловить|きのう魚を３匹[捕った]。|Kecha uchta baliq tutdim.|Я вчера поймал три рыбы.|2
腰掛ける|こしかける|o'tirmoq|присаживаться|彼女は[腰掛けて]足を組んだ。|U o'tirib, oyoqlarini chalishtirdi.|Она села и закинула ногу за ногу.|2
担ぐ|かつぐ|yelkaga olmoq|нести на плече|彼は肩に銃を[担いだ]。|U yelkasiga miltiq osdi.|Он нес на плече винтовку.|2
真似る|まねる|taqlid qilmoq|подражать|オウムは人の声を[真似る]ことができる。|To'tiqush odam ovoziga taqlid qila oladi.|Попугаи могут подражать голосу человека.|2
引っ込む|ひっこむ|chekinmoq, ichkariga kirmoq|отступать, убираться|無理が通れば道理が[引っ込む]。|Zo'ravonlik kelsa, haqiqat chekinadi.|Где правит грубая сила, оттуда уходит разум.|2|Nohaqlik o'tsa, haqiqat chekinadi
砕く|くだく|maydalamoq, sindirmoq|дробить, разбивать|愛は人の心を[砕く]こともできるのさ。|Sevgi inson qalbini sindirishi ham mumkin.|Любовь может разбить твоё сердце.|2
盛る|もる|to'ldirib solmoq|накладывать (еду), подмешивать|警察は、トムがメアリーに毒を[盛った]と考えている。|Politsiya Tom Meriga zahar bergan deb o'ylayapti.|Полиция думает, что Том Мэри отравил.|2
訪れる|おとずれる|tashrif buyurmoq, kelmoq|посещать, наступать|春は冬と夏の間に[訪れる]。|Bahor qish bilan yoz orasida keladi.|Весна приходит между зимой и летом.|1
尽くす|つくす|bor kuchini sarflamoq|исчерпывать, отдавать всё|彼はニューヨークを知り[尽くしている]。|U Nyu-Yorkni besh qo'lday biladi.|Он знает Нью-Йорк вдоль и поперёк.|1
取り戻す|とりもどす|qaytarib olmoq|возвращать себе|一休みしたら彼女は生気を[取り戻した]。|Biroz dam olib, u kuchini tikladi.|После небольшой передышки бодрость вернулась к ней.|1
果たす|はたす|ado etmoq|выполнять (долг, цель)|彼はついに目的を[果たした]。|U nihoyat maqsadiga yetdi.|В конце концов он достиг своей цели.|1
引き起こす|ひきおこす|keltirib chiqarmoq|вызывать, причинять|タバコの煙はガンを[引き起こす]。|Tamaki tutuni saraton keltirib chiqaradi.|Табачный дым вызывает рак.|1
取り除く|とりのぞく|olib tashlamoq|устранять, убирать|屋根の雪を[取り除いた]。|Tomdagi qorni kuradim.|Я почистил крышу от снега.|1
保つ|たもつ|saqlamoq, tutib turmoq|сохранять, поддерживать|私たちは世界平和を[保つ]ためにあらゆる努力をすべきだ。|Dunyo tinchligini saqlashga bor kuchimizni sarflashimiz kerak.|Мы должны приложить все усилия для поддержания мира в мире.|1
捧げる|ささげる|bag'ishlamoq|посвящать|彼は国のために一生を[捧げた]。|U umrini vataniga bag'ishladi.|Он отдал свою жизнь за свою страну.|1
立ち去る|たちさる|tark etmoq|уходить прочь|この町から[立ち去り]なさい。|Bu shahardan ket.|Убирайся из этого города!|1
試みる|こころみる|urinib ko'rmoq|пытаться|彼はその川を泳いで渡ろうと[試みた]が失敗した。|U daryoni suzib o'tmoqchi bo'ldi, lekin uddalay olmadi.|Его попытка переплыть реку не увенчалась успехом.|1
逃げ出す|にげだす|qochib ketmoq|сбегать|彼らは刑務所から[逃げ出した]。|Ular qamoqdan qochdi.|Они сбежали из тюрьмы.|1
振り返る|ふりかえる|orqaga qaramoq, eslamoq|оглядываться|カルロスは[振り返った]。|Karlos orqasiga qaradi.|Карлос обернулся.|1
逃れる|のがれる|qutulib qolmoq|избежать, спастись|トムは危険から[逃れた]。|Tom xavfdan qutulib qoldi.|Том избежал опасности.|1
控える|ひかえる|o'zini tiymoq; yaqin turmoq|воздерживаться; предстоять|彼女は入試を[控えて]神経質になっていた。|Imtihon yaqinlashib, u asabiylashgan edi.|Она нервничала перед вступительным экзаменом.|1
免れる|まぬがれる|qutulib qolmoq|избежать|われわれはかろうじて事故を[免れた]。|Biz avariyadan zo'rg'a qutulib qoldik.|Мы едва избежали аварии.|1
生かす|いかす|foydalanmoq, tirik qoldirmoq|использовать, сохранять жизнь|[生かして]はおかぬ。|Uni tirik qo'ymayman.|Он не должен жить.|1
見渡す|みわたす|atrofni ko'zdan kechirmoq|обозревать|屋上からは、何マイルも[見渡せる]。|Tomdan bir necha milgacha ko'rinadi.|С крыши видно на несколько миль вперёд.|1
害する|がいする|zarar yetkazmoq|вредить, портить|彼女はつまらない事ですぐ気分を[害する]。|U arzimas narsadan darrov xafa bo'ladi.|Она легко расстраивается по пустякам.|1
衰える|おとろえる|susaymoq|ослабевать|日の光がだんだん[衰えてきた]。|Kun yorug'i asta-sekin so'ndi.|Солнечный свет постепенно слабел.|1
漏れる|もれる|sizib chiqmoq, oshkor bo'lmoq|просачиваться, утекать|秘密が外部に[漏れた]。|Sir tashqariga chiqib ketdi.|Секрет просочился наружу.|1
済ます|すます|bitirmoq|покончить, обойтись|電話で[済まそう]と思いました。|Telefonda hal qilaman deb o'ylagandim.|Я думал уладить это по телефону.|1
尽きる|つきる|tugamoq, tamom bo'lmoq|иссякать|遅かれ早かれ、彼の運は[尽きる]だろう。|Ertami-kechmi uning omadi tugaydi.|Рано или поздно его удача иссякнет.|1
逃す|のがす|qo'ldan chiqarmoq|упускать|この好機を[逃す]な。|Bu qulay imkoniyatni boy berma.|Не упусти этот шанс.|1
到達|とうたつ|yetib borish|достижение (места)|いままで誰もその山頂に[到達]できていない。|Hozirgacha hech kim o'sha cho'qqiga yeta olmagan.|До сих пор никому не удалось достичь вершины этой горы.|1
差し出す|さしだす|uzatmoq|протягивать|彼女は握手をしようと手を[差し出した]。|U qo'l berib ko'rishish uchun qo'lini uzatdi.|Она протянула мне руку для рукопожатия.|1
遂げる|とげる|erishmoq|достигать, совершать|姉は注目すべき英語の進歩を[遂げた]。|Opam ingliz tilida katta yutuqqa erishdi.|Сестра добилась заметных успехов в изучении английского языка.|1
指差す|ゆびさす|barmoq bilan ko'rsatmoq|указывать пальцем|彼はあそこの塔を[指さした]。|U anavi minorani barmog'i bilan ko'rsatdi.|Он указал на находящуюся там башню.|1
飲み込む|のみこむ|yutmoq|проглатывать|洪水がその村を[飲み込んで]しまった。|Toshqin o'sha qishloqni yutib yubordi.|Наводнение затопило всю деревню.|1
和らげる|やわらげる|yengillashtirmoq|смягчать|その薬は彼の苦痛を[和らげた]。|Dori uning og'rig'ini yengillashtirdi.|Лекарство смягчило его боль.|1
漂う|ただよう|taralmoq, suzib yurmoq|витать, дрейфовать|バラの香りが[漂っている]。|Atirgul hidi taralyapti.|В воздухе витает аромат роз.|1
固める|かためる|mustahkamlamoq|укреплять|基礎を[固める]ことは大切です。|Poydevorni mustahkamlash muhim.|Важно укрепить фундамент.|1
貫く|つらぬく|teshib o'tmoq; oxirigacha tutmoq|пронзать; придерживаться до конца|トムは生涯独身を[貫いた]。|Tom umrining oxirigacha uylanmadi.|Том всю жизнь прожил холостяком.|1
施す|ほどこす|bermoq, xayr qilmoq|оказывать, подавать|己の欲せざる所は人に[施す]勿れ。|O'zingga ravo ko'rmaganni birovga qilma.|Не делай другим того, чего не желаешь себе.|1|O'zing istamagan narsani birovga qilma
鍛える|きたえる|toblamoq, chiniqtirmoq|закалять, тренировать|鍛冶屋になるのは，鉄を[鍛え]ながらだ。|Temir toblay-toblay temirchi bo'ladi.|Чтобы научиться, надо делать.|1|Temirchi bo'lish temir toblash bilan bo'ladi
寄り掛かる|よりかかる|suyanmoq|прислоняться|この壁に[寄りかかって]はいけない。|Bu devorga suyanmang.|Не прислоняйся к этой стене.|1
掲げる|かかげる|baland ko'tarmoq|поднимать, вывешивать|トムはランタンを[掲げた]。|Tom fonarni baland ko'tardi.|Том вывесил фонарь.|1
募る|つのる|kuchayib bormoq; to'plamoq|усиливаться; набирать|社会保険庁や厚生労働省への不信感は[募る]一方である。|Vazirlikka ishonchsizlik tobora kuchayyapti.|Недоверие к Агентству социального страхования и к Министерству здравоохранения, труда и благосостояния только растет.|1
引っ掻く|ひっかく|tirnamoq|царапать|猫が窓を[引っかいている]のが聞こえる。|Mushuk derazani tirnayotgani eshitilyapti.|Я слышу, как кошка скребется в окно.|1
傾ける|かたむける|og'dirmoq; (kuch) sarflamoq|наклонять; вкладывать (силы)|彼女はその仕事に精力を[傾けた]。|U o'sha ishga kuchini berdi.|Она вложила все свои силы в эту работу.|1
転落|てんらく|qulash|падение|地獄への[転落]は容易である。|Do'zaxga qulash oson.|В ад попасть легко.|1
引きずる|ひきずる|sudramoq|тащить, волочить|私は重い荷物を空港まで[引きずって]行った。|Og'ir yukni aeroportgacha sudrab bordim.|Я тащил тяжёлый багаж в аэропорт.|1
引き上げる|ひきあげる|ko'tarmoq; qaytib ketmoq|поднимать; удаляться|彼は夕食後自室に[引き上げた]。|U ovqatdan keyin xonasiga ketdi.|После ужина он ушёл в свою комнату.|1
追い込む|おいこむ|qisib qo'ymoq|загонять (в угол)|結局、法案は提出断念に[追い込まれた]のだった。|Oxiri qonun loyihasidan voz kechishga majbur bo'lishdi.|В конце концов законопроект был вынужденно отменен.|1
押し込む|おしこむ|tiqib qo'ymoq|запихивать|彼はそのハンカチをポケットに[押し込んだ]。|U dastro'molni cho'ntagiga tiqdi.|Он засунул носовой платок в карман.|1
見合わせる|みあわせる|bir-biriga qaramoq; qoldirmoq|переглядываться; откладывать|トムとメアリーは顔を[見合わせて]笑った。|Tom va Meri bir-biriga qarab kulishdi.|Том с Мэри переглянулись и засмеялись.|1
休める|やすめる|dam bermoq|давать отдых|この仕事がすんだらたっぷり[休める]。|Bu ish tugasa, bemalol dam olaman.|Когда я закончу эту работу, смогу хорошенько отдохнуть.|1
操る|あやつる|boshqarmoq, o'ynatmoq|манипулировать, управлять|儲けようとする投機筋に[操られている]のです。|Ularni foyda istagan chayqovchilar boshqaryapti.|Этим манипулируют спекулянты, пытающиеся получить прибыль.|1
備え付ける|そなえつける|o'rnatmoq (jihoz)|оборудовать, устанавливать|職場に、自動販売機を[備え付ける]。|Ish joyiga savdo avtomati o'rnatamiz.|На работе поставили торговый автомат.|1
垂れる|たれる|tommoq, osilib turmoq|капать, свисать|彼の服からしずくが[垂れていた]。|Kiyimidan suv tomardi.|Капли стекали с его одежды.|1
繕う|つくろう|yamamoq, tuzatmoq|чинить, приводить в порядок|猿たちは互いに毛[繕い]し合っている。|Maymunlar bir-birining yungini tozalayapti.|Обезьяны ухаживают друг за другом.|1
群がる|むらがる|to'planmoq, g'uj bo'lmoq|толпиться|群衆が現場に[群がった]。|Olomon voqea joyiga to'plandi.|На месте преступления столпились зеваки.|1
染める|そめる|bo'yamoq|красить (ткань, волосы)|彼女は何年も前から髪を黒く[染めています]。|U ko'p yildan beri sochini qoraga bo'yaydi.|Она уже много лет красит волосы в черный цвет.|1
促す|うながす|undamoq|побуждать|医者はその患者に禁煙するよう[促した]。|Shifokor bemorni chekishni tashlashga undadi.|Врач настоял на том, чтобы пациент бросил курить.|1
遠ざかる|とおざかる|uzoqlashib ketmoq|удаляться|暗闇の中、俺は[遠ざかる]後姿に必死に手を伸ばす。|Qorong'ida uzoqlashayotgan sharpaga jon-jahdim bilan qo'l uzataman.|Во тьме я отчаянно тянусь к удаляющейся фигуре.|1
投げ出す|なげだす|tashlab ketmoq (yarim yo'lda)|бросать (дело)|わたしは[投げ出したくない]んです。|Men yarim yo'lda tashlab ketishni istamayman.|Я не хочу всё бросать.|1
打ち切る|うちきる|to'xtatmoq, uzmoq|прекращать|両国は友好関係を[打ち切った]。|Ikki davlat do'stona aloqani uzdi.|Две страны разорвали дружеские отношения между собой.|1
剥げる|はげる|ko'chib tushmoq (bo'yoq)|облезать|壁からペンキが[剥げ]始めていた。|Devordan bo'yoq ko'cha boshlagan edi.|Со стен начала облупляться краска.|1
噛み切る|かみきる|tishlab uzmoq|откусывать|サメがその男の足を[噛み切った]。|Akula erkakning oyog'ini uzib oldi.|Акула откусила этому мужчине ногу.|1
揺らぐ|ゆらぐ|tebranmoq, ikkilanmoq|колебаться|メアリーは過剰な自信と劣等感との間で[揺らいで]いる。|Meri o'ta ishonch bilan pastkashlik hissi orasida ikkilanadi.|Мэри колеблется между излишней самоуверенностью и комплексом неполноценности.|1
取れる|とれる|olinmoq; chiqib ketmoq|быть полученным; отрываться|やっと免許が[取れました]。|Nihoyat guvohnoma oldim.|Наконец-то я получил права.|3
眺める|ながめる|tomosha qilmoq, qarab turmoq|смотреть, созерцать|彼は遠くから[眺めていた]。|U uzoqdan qarab turardi.|Он наблюдал издалека.|3
繋ぐ|つなぐ|bog'lamoq, ulamoq|связывать, соединять|犬が噛み付かないように鎖で[繋いだ]方がいいですよ。|It tishlamasligi uchun zanjirga bog'lagan ma'qul.|Лучше посадить собаку на цепь, чтобы не кусалась.|3
結ぶ|むすぶ|bog'lamoq, tuzmoq|завязывать, заключать|彼らは自由党と手を[結んだ]。|Ular liberal partiya bilan birlashdi.|Они объединились с либеральной партией.|3
振る|ふる|silkitmoq, sepmoq|махать, посыпать|お肉に少し塩を[振って]。|Go'shtga ozgina tuz sep.|Посыпь мясо щепоткой соли.|3
狙う|ねらう|nishonga olmoq, ko'zlamoq|целиться, метить|警官は拳銃でその男を[狙った]。|Politsiyachi to'pponchani o'sha erkakka qaratdi.|Полицейский навёл пистолет на того мужчину.|2
満たす|みたす|to'ldirmoq|наполнять|バケツを水で[満たし]なさい。|Chelakni suvga to'ldir.|Наполни ведро водой.|1
外す|はずす|yechib olmoq, chiqarib tashlamoq|снимать, исключать|私は野球チームから[外された]。|Meni beysbol jamoasidan chiqarishdi.|Меня исключили из бейсбольной команды.|3
蓄える|たくわえる|g'amlab qo'ymoq|запасать|干し草を納屋に[蓄えた]。|Pichanni omborga g'amlab qo'ydim.|Я запас сено в сарае.|2
外れる|はずれる|chiqib ketmoq; to'g'ri kelmaslik|отсоединяться; не попадать|彼はけがでチームから[外れた]。|U jarohat tufayli jamoadan chiqdi.|Он выбыл из команды из-за травмы.|3
押さえる|おさえる|bosib turmoq, ushlamoq|прижимать, удерживать|警察はその強盗の首を[押さえた]。|Politsiyachi qaroqchining bo'ynidan ushladi.|Полицейский схватил грабителя за шею.|2
繋がる|つながる|ulanmoq|соединяться|胃は小腸に[繋がっている]。|Oshqozon ingichka ichakka ulangan.|Желудок соединён с тонкой кишкой.|3
見逃す|みのがす|ko'rmay qolmoq, kechirmoq|упускать; закрывать глаза на|今回は[見逃して]あげますよ。|Bu safar kechiraman.|На этот раз я вас прощу.|1
倒す|たおす|ag'darmoq, qulatmoq|валить, опрокидывать|多くの木が台風で[倒された]。|Tayfun ko'p daraxtni qulatdi.|Тайфун повалил много деревьев.|3
流す|ながす|oqizmoq, tarqatmoq|лить, распространять|新聞は大衆に情報を[流す]。|Gazeta ommaga axborot tarqatadi.|Газеты распространяют информацию в массы.|3
溜まる|たまる|to'planib qolmoq|накапливаться|水の淀む所には汚物が[溜る]。|Suv turib qolgan joyda iflos narsa to'planadi.|Где вода стоит, там скапливается грязь.|3
欠く|かく|sindirib uchirmoq; yetishmaslik|откалывать; испытывать недостаток|コップを[欠いて]しまった。|Stakanning chetini uchirib qo'ydim.|Я отколол край стакана.|3
突く|つく|sanchmoq, turtmoq|колоть, толкать|針で親指を[突いて]しまった。|Bosh barmog'imga igna sanchib oldim.|Я уколол большой палец иглой.|3
埋める|うめる|ko'mmoq|закапывать|犬はよく骨を地面に[埋める]。|It ko'pincha suyakni yerga ko'madi.|Собаки часто закапывают кости в землю.|3
鳴らす|ならす|chalmoq, jiringlatmoq|звонить (в звонок)|火事の時はベルを[鳴らせ]よ。|Yong'in chiqsa, qo'ng'iroqni chal.|При пожаре звони в колокол.|3
込める|こめる|solmoq, joylamoq|заряжать, вкладывать|彼はこの銃に弾丸を[込めた]ままにしている。|U bu miltiqni o'qlangan holda saqlaydi.|Он держит это ружьё заряженным.|1
抜け出す|ぬけだす|sezdirmay chiqib ketmoq|ускользать|トムは教室を[抜け出した]。|Tom sinfdan sekin chiqib ketdi.|Том ускользнул из класса.|1
塞ぐ|ふさぐ|to'smoq, berkitmoq|преграждать, закрывать|嵐の後、道路は倒れた木で[塞がれた]。|Bo'rondan keyin yo'lni yiqilgan daraxtlar to'sib qoldi.|После бури дорогу преградили упавшие деревья.|2
見上げる|みあげる|yuqoriga qaramoq|смотреть вверх|彼女はその高い木を[見上げました]。|U baland daraxtga qaradi.|Она посмотрела вверх на то высокое дерево.|2
揃える|そろえる|to'plab tayyorlamoq, tekislamoq|собирать полностью, выравнивать|インコを飼うために必要なものを[揃えましょう]。|To'tiqush boqish uchun kerakli narsalarni yig'aylik.|Давайте подготовим всё нужное для содержания попугайчика.|3
遊び回る|あそびまわる|o'ynab yurmoq, sang'imoq|гулять, развлекаться повсюду|夏休みは毎日[遊び回って]いた。|Yozgi ta'tilda har kuni o'ynab yurdim.|На летних каникулах я каждый день гулял.|2
温め直す|あたためなおす|qayta isitmoq|разогреть заново|スープを[温め直しましょう]。|Sho'rvani qayta isitaylik.|Давайте разогреем суп.|2
あてはめる|あてはめる|(qoidaga) moslab qo'llamoq|применить (к случаю), подставить|自分の場合に[あてはめて]考える。|O'z holimga solib ko'raman.|Примеряю это на свой случай.|2
歩き出す|あるきだす|yura boshlamoq|пойти, зашагать|赤ちゃんが急に[歩き出した]。|Chaqaloq birdan yura boshladi.|Малыш вдруг пошёл.|2
歩き回る|あるきまわる|kezib yurmoq|расхаживать, бродить|一日中、町を[歩き回った]。|Kun bo'yi shaharni kezib yurdim.|Я весь день бродил по городу.|2
言い合う|いいあう|aytishmoq, tortishmoq|спорить, обмениваться мнениями|意見を[言い合う]のは大切だ。|Bir-biriga fikr bildirish muhim.|Важно обмениваться мнениями.|2
言い出す|いいだす|birinchi bo'lib aytmoq|заговорить первым, предложить|誰が[言い出した]の？|Buni birinchi bo'lib kim aytdi?|Кто это первый предложил?|2
痛み出す|いたみだす|og'riy boshlamoq|заболеть (начать болеть)|急におなかが[痛み出した]。|Birdan qornim og'riy boshladi.|Вдруг заболел живот.|2
色違い|いろちがい|rangi boshqacha xili|другая расцветка|これの[色違い]はありますか。|Buning boshqa rangi bormi?|Есть такой же другого цвета?|2
色遣い|いろづかい|rang tanlash, rang ishlatish|использование цвета|この絵は[色遣い]が美しい。|Bu rasmda ranglar chiroyli ishlatilgan.|В этой картине прекрасно использован цвет.|2
受け持つ|うけもつ|mas'uliyatini olmoq, rahbar bo'lmoq|вести, отвечать за|三年生のクラスを[受け持って]いる。|Uchinchi sinfga rahbarlik qilaman.|Я веду третий класс.|2
歌い出す|うたいだす|kuylay boshlamoq|запеть|みんなが急に[歌い出した]。|Hamma birdan kuylay boshladi.|Все вдруг запели.|2
打ち合わせる|うちあわせる|oldindan kelishib olmoq|договариваться заранее|日程を電話で[打ち合わせた]。|Kunlarni telefonda kelishib oldik.|Мы согласовали график по телефону.|2
訴えかける|うったえかける|murojaat qilmoq, qalbiga yetib bormoq|взывать, обращаться|この歌は心に[訴えかけて]くる。|Bu qo'shiq qalbga yetib boradi.|Эта песня взывает к сердцу.|2
追い越す|おいこす|quvib o'tmoq|обогнать|トラックがバスを[追い越した]。|Yuk mashinasi avtobusni quvib o'tdi.|Грузовик обогнал автобус.|2
追い出す|おいだす|haydab chiqarmoq|выгнать|猫を部屋から[追い出した]。|Mushukni xonadan haydab chiqardim.|Я выгнал кошку из комнаты.|2
追い付く|おいつく|yetib olmoq|догнать|走って友達に[追い付いた]。|Yugurib do'stimga yetib oldim.|Я бегом догнал друга.|2
怒り出す|おこりだす|birdan jahli chiqmoq|рассердиться вдруг|父が突然[怒り出した]。|Otam birdan jahl qila boshladi.|Отец вдруг рассердился.|2
抑える|おさえる|tiymoq, bosib turmoq|сдерживать, подавлять|怒りを[抑えて]話した。|Jahlimni bosib gapirdim.|Я говорил, сдерживая гнев.|2
解決済み|かいけつずみ|hal qilingan (〜済み: ... bo'lgan)|уже решённый|その問題は[解決済み]です。|Bu muammo hal qilingan.|Эта проблема уже решена.|2
顔つき|かおつき|yuz ifodasi, bashara|выражение лица, черты|真剣な[顔つき]で話した。|Jiddiy yuz bilan gapirdi.|Он говорил с серьёзным лицом.|2
書き直す|かきなおす|qayta yozmoq|переписать|作文を[書き直した]。|Inshoni qayta yozdim.|Я переписал сочинение.|2
駆け込む|かけこむ|yugurib kirmoq|вбежать|閉まる直前に電車に[駆け込んだ]。|Eshik yopilishidan oldin poyezdga yugurib kirdim.|Я вбежал в поезд перед самым закрытием.|2
貸し出す|かしだす|ijaraga bermoq, vaqtincha bermoq|выдавать (напрокат)|図書館は本を[貸し出す]。|Kutubxona kitob beradi.|Библиотека выдаёт книги.|2
家族連れ|かぞくづれ|oilasi bilan kelganlar (〜連れ: ... bilan)|люди с семьёй|公園は[家族連れ]でにぎやかだ。|Bog' oilasi bilan kelganlardan gavjum.|В парке многолюдно от семей.|2
傾く|かたむく|qiyshaymoq, og'moq|наклоняться|地震で家が[傾いた]。|Zilziladan uy qiyshayib qoldi.|От землетрясения дом накренился.|2
金遣い|かねづかい|pul sarflash odati (〜遣い: ishlatish)|манера тратить деньги|兄は[金遣い]が荒い。|Akam pulni sovuradi.|Брат сорит деньгами.|2
体つき|からだつき|qaddi-qomat|телосложение|彼はがっしりした[体つき]だ。|Uning qomati baquvvat.|У него крепкое телосложение.|2
川沿い|かわぞい|daryo bo'yi (〜沿い: ... bo'ylab)|вдоль реки|[川沿い]の道を散歩する。|Daryo bo'yidagi yo'lda sayr qilaman.|Гуляю по дороге вдоль реки.|2
考え直す|かんがえなおす|qayta o'ylab ko'rmoq|передумать, обдумать заново|もう一度[考え直して]ください。|Yana bir bor o'ylab ko'ring.|Подумайте ещё раз.|2
崩す|くずす|buzmoq; (sog'liqni) yo'qotmoq; (pulni) maydalamoq|разрушить; подорвать; разменять|体調を[崩して]休んだ。|Sog'lig'im buzilib, dam oldim.|Я приболел и взял выходной.|2
組み合わせる|くみあわせる|birlashtirmoq, moslab qo'shmoq|сочетать, комбинировать|二つの色を[組み合わせる]。|Ikki rangni birlashtiraman.|Сочетаю два цвета.|2
暮らしぶり|くらしぶり|yashash tarzi (〜ぶり: tarz)|образ жизни|田舎の[暮らしぶり]を紹介する。|Qishloqdagi yashash tarzini ko'rsatamiz.|Рассказываем о деревенском образе жизни.|2
計算違い|けいさんちがい|hisobda adashish (〜違い: xato)|ошибка в расчётах|[計算違い]でお金が足りない。|Hisobda adashib, pul yetmay qoldi.|Из-за ошибки в расчётах не хватает денег.|2
言葉遣い|ことばづかい|gapirish odobi|манера речи|[言葉遣い]に気をつけなさい。|Gapingga ehtiyot bo'l.|Следи за своей речью.|2
子供連れ|こどもづれ|bola bilan kelgan kishi|с ребёнком, с детьми|[子供連れ]の客が多い。|Bolasi bilan kelgan mijoz ko'p.|Много клиентов с детьми.|2
殺し合う|ころしあう|bir-birini o'ldirmoq|убивать друг друга|人間が[殺し合う]戦争は悲しい。|Odamlar bir-birini o'ldiradigan urush — fojia.|Война, где люди убивают друг друга, — трагедия.|2
探し回る|さがしまわる|hamma yoqdan qidirmoq|искать повсюду|鍵を[探し回った]。|Kalitni hamma yoqdan qidirdim.|Я повсюду искал ключ.|2
差し引く|さしひく|chegirib tashlamoq|вычесть|給料から税金を[差し引く]。|Maoshdan soliq ushlab qolinadi.|Из зарплаты вычитают налоги.|2
縛る|しばる|bog'lamoq|связывать|新聞をひもで[縛る]。|Gazetalarni ip bilan bog'layman.|Связываю газеты верёвкой.|2
染み込む|しみこむ|shimilmoq|впитаться|味が肉に[染み込んで]いる。|Ta'm go'shtga singib ketgan.|Мясо пропиталось вкусом.|2
染みる|しみる|shimilmoq; achishtirmoq|просачиваться; щипать|薬が傷に[染みる]。|Dori yarani achishtiryapti.|Лекарство щиплет рану.|2
使用済み|しようずみ|ishlatib bo'lingan|использованный|[使用済み]の切手を集める。|Ishlatilgan markalarni yig'aman.|Собираю гашёные марки.|2
信じ込む|しんじこむ|qattiq ishonib qolmoq|уверовать|彼は噂を[信じ込んで]いる。|U mish-mishga qattiq ishonib olgan.|Он искренне верит слухам.|2
炊き上がる|たきあがる|(guruch) pishib bo'lmoq (〜上がる: bitmoq)|свариться (о рисе)|ご飯が[炊き上がった]。|Guruch pishdi.|Рис сварился.|2
助け合う|たすけあう|bir-biriga yordam bermoq (〜合う: o'zaro)|помогать друг другу|困った時は[助け合おう]。|Qiyin paytda bir-birimizga yordam beraylik.|В беде давайте помогать друг другу.|2
建て直す|たてなおす|qayta qurmoq (〜直す: qayta)|перестроить|古い家を[建て直した]。|Eski uyni buzib qayta qurdik.|Мы перестроили старый дом.|2
黙り込む|だまりこむ|jim bo'lib qolmoq (〜込む: butunlay)|замолчать|彼は急に[黙り込んだ]。|U birdan jim bo'lib qoldi.|Он вдруг замолчал.|2
つぶす|つぶす|ezmoq|раздавить|空き缶を足で[つぶす]。|Bo'sh bankani oyoq bilan ezaman.|Сминаю пустую банку ногой.|2
詰め込む|つめこむ|tiqib joylamoq|втиснуть, набить|かばんに服を[詰め込んだ]。|Sumkaga kiyim tiqdim.|Я набил сумку одеждой.|2
連れ出す|つれだす|tashqariga olib chiqmoq|вывести (на улицу)|祖母を散歩に[連れ出した]。|Buvimni sayrga olib chiqdim.|Я вывел бабушку на прогулку.|2
出来上がる|できあがる|tayyor bo'lmoq|быть готовым|料理が[出来上がった]。|Ovqat tayyor bo'ldi.|Блюдо готово.|2
出来立て|できたて|yangi tayyorlangan, issiqqina|свежеприготовленный|[出来立て]のパンはおいしい。|Yangi yopilgan non mazali.|Свежеиспечённый хлеб вкусный.|2
問いかける|といかける|savol bilan murojaat qilmoq|обратиться с вопросом|先生が学生に[問いかけた]。|O'qituvchi talabalarga savol berdi.|Преподаватель обратился к студентам с вопросом.|2
登録済み|とうろくずみ|ro'yxatdan o'tgan|уже зарегистрирован|この番号は[登録済み]です。|Bu raqam ro'yxatdan o'tgan.|Этот номер уже зарегистрирован.|2
通りかかる|とおりかかる|yonidan o'tib qolmoq|проходить мимо|店の前を[通りかかった]。|Do'kon oldidan o'tib qoldim.|Я проходил мимо магазина.|2
溶く|とく|suvda aralashtirmoq, eritmoq|развести (в жидкости)|小麦粉を水で[溶く]。|Unni suvda qoraman.|Развожу муку водой.|2
飛び回る|とびまわる|uchib yurmoq; tinmay kezmoq|летать; носиться|社長は世界中を[飛び回って]いる。|Direktor dunyoni kezib yuribdi.|Директор летает по всему миру.|2
捕らえる|とらえる|tutmoq, ushlamoq|поймать|警察が犯人を[捕らえた]。|Politsiya jinoyatchini tutdi.|Полиция поймала преступника.|2
とらえる|とらえる|anglamoq; rom etmoq|уловить, ухватить|話の要点を[とらえる]。|Gapning mag'zini ilg'ayman.|Улавливаю суть разговора.|2
取り入れる|とりいれる|joriy qilmoq, qabul qilmoq|внедрить, перенять|新しい方法を[取り入れた]。|Yangi usulni joriy qildik.|Мы внедрили новый метод.|2
取り替える|とりかえる|almashtirmoq|заменить|電池を[取り替えて]ください。|Batareyani almashtiring.|Замените батарейку.|4
とれたて|とれたて|yangi uzilgan, yangi tutilgan|свежесобранный|[とれたて]の野菜を売っている。|Yangi uzilgan sabzavot sotilyapti.|Продают свежесобранные овощи.|2
泣き出す|なきだす|yig'lab yubormoq|заплакать|子供が急に[泣き出した]。|Bola birdan yig'lab yubordi.|Ребёнок вдруг заплакал.|2
逃げ回る|にげまわる|qochib yurmoq|бегать, скрываться|犯人は全国を[逃げ回った]。|Jinoyatchi butun mamlakat bo'ylab qochib yurdi.|Преступник скрывался по всей стране.|2
にらむ|にらむ|o'qrayib qaramoq|сверлить взглядом|先生に[にらまれた]。|O'qituvchi menga o'qraydi.|Учитель сердито на меня посмотрел.|2
抜き出す|ぬきだす|tanlab ajratib olmoq|выписать, извлечь|文から大切な言葉を[抜き出す]。|Gapdan muhim so'zlarni ajratib olaman.|Выписываю из текста важные слова.|2
眠り込む|ねむりこむ|qattiq uxlab qolmoq|крепко заснуть|電車で[眠り込んで]しまった。|Poyezdda qattiq uxlab qolibman.|Я крепко заснул в поезде.|2
走り回る|はしりまわる|yugurib yurmoq|бегать туда-сюда|犬が庭を[走り回る]。|It hovlida yugurib yuribdi.|Собака носится по двору.|2
話しかける|はなしかける|gap qotmoq (〜かける: ...ga yo'naltirmoq)|заговорить (с кем-то)|知らない人に[話しかけられた]。|Notanish odam menga gap qotdi.|Со мной заговорил незнакомец.|2
話し込む|はなしこむ|gapga berilib ketmoq|заговориться|友達と夜中まで[話し込んだ]。|Do'stim bilan yarim kechagacha gaplashib qoldik.|Мы с другом заговорились до полуночи.|2
話し出す|はなしだす|gapira boshlamoq|начать говорить|彼女は静かに[話し出した]。|U sekin gapira boshladi.|Она тихо заговорила.|2
話しぶり|はなしぶり|gapirish ohangi|манера говорить|彼の[話しぶり]では本当らしい。|Gapirishidan rostga o'xshaydi.|Судя по его тону, это правда.|2
跳ねる|はねる|sakramoq|прыгать, подскакивать|ウサギがぴょんと[跳ねた]。|Quyon hop etib sakradi.|Кролик подпрыгнул.|2
はねる|はねる|(mashina) urib ketmoq|сбить (машиной)|車が自転車を[はねた]。|Mashina velosipedni urib ketdi.|Машина сбила велосипед.|2
はまる|はまる|joyiga tushmoq; mukkasidan ketmoq|подходить по размеру; увлечься|最近ゲームに[はまって]いる。|Keyingi paytda o'yinga mukkamdan ketganman.|В последнее время я увлёкся играми.|2
引き受ける|ひきうける|zimmasiga olmoq|взять на себя|大事な仕事を[引き受けた]。|Muhim ishni zimmamga oldim.|Я взял на себя важную работу.|2
引き止める|ひきとめる|ketishiga qo'ymaslik|удерживать|帰ろうとする客を[引き止めた]。|Ketmoqchi bo'lgan mehmonni olib qoldim.|Я удержал гостя, собравшегося уходить.|2
引き取る|ひきとる|qabul qilib olmoq; asrab olmoq|забрать; взять на попечение|捨て犬を[引き取った]。|Tashlandiq itni asrab oldim.|Я взял к себе брошенную собаку.|2
引っかかる|ひっかかる|ilinib qolmoq|зацепиться|シャツが木の枝に[引っかかった]。|Ko'ylagim shoxga ilinib qoldi.|Рубашка зацепилась за ветку.|2
引っかける|ひっかける|ildirmoq|зацепить, повесить|くぎに服を[引っかけた]。|Kiyimimni mixga ildirib oldim.|Я зацепился одеждой за гвоздь.|2
人違い|ひとちがい|birovga o'xshatib yuborish|обознаться|すみません、[人違い]でした。|Kechirasiz, adashtirib yuboribman.|Извините, я обознался.|2
膨らむ|ふくらむ|shishmoq, bo'rtmoq|надуваться, набухать|パンが[膨らんだ]。|Non ko'tarildi.|Хлеб поднялся.|2
ふさがる|ふさがる|to'silmoq, band bo'lmoq|быть закрытым, занятым|両手が[ふさがって]いる。|Ikki qo'lim band.|Обе руки заняты.|2
混ぜ込む|まぜこむ|aralashtirib yubormoq|вмешать, примешать|生地に野菜を[混ぜ込む]。|Xamirga sabzavot qo'shib qoraman.|Вмешиваю овощи в тесто.|2
見かける|みかける|ko'zi tushmoq|увидеть мельком|駅で先生を[見かけた]。|Bekatda o'qituvchimga ko'zim tushdi.|Я случайно увидел учителя на станции.|2
見つめる|みつめる|tikilib qaramoq|пристально смотреть|母は私の顔を[見つめた]。|Onam yuzimga tikildi.|Мама пристально посмотрела мне в лицо.|2
見つめ合う|みつめあう|bir-biriga tikilmoq|смотреть друг на друга|二人は静かに[見つめ合った]。|Ikkovi jimgina bir-biriga tikildi.|Они молча смотрели друг на друга.|2
見直す|みなおす|qayta ko'rib chiqmoq|пересмотреть|計画を[見直す]必要がある。|Rejani qayta ko'rib chiqish kerak.|Нужно пересмотреть план.|2
見習う|みならう|ibrat olmoq|брать пример|お姉さんを[見習いなさい]。|Opangdan ibrat ol.|Бери пример с сестры.|2
見慣れる|みなれる|ko'zi o'rganmoq|привыкнуть (видеть)|[見慣れた]景色も今日で最後だ。|Ko'zim o'rgangan manzarani bugun oxirgi bor ko'ryapman.|Сегодня я в последний раз вижу привычный пейзаж.|2
見回る|みまわる|aylanib nazorat qilmoq|обходить, патрулировать|警備員が夜、建物を[見回る]。|Qo'riqchi kechasi binoni aylanib chiqadi.|Охранник ночью обходит здание.|2
持ち込む|もちこむ|olib kirmoq|пронести с собой|館内に飲み物を[持ち込まないで]ください。|Bino ichiga ichimlik olib kirmang.|Не проносите напитки в помещение.|2
持ち出す|もちだす|olib chiqmoq|вынести|資料を外に[持ち出す]な。|Hujjatni tashqariga olib chiqma.|Не выноси документы.|2
焼き立て|やきたて|yangi yopilgan, issiq (〜立て: endigina)|свежеиспечённый|[焼き立て]のパンを買った。|Yangi yopilgan non oldim.|Я купил свежеиспечённый хлеб.|2
焼き上がる|やきあがる|pishib tayyor bo'lmoq|испечься|ケーキが[焼き上がった]。|Tort pishdi.|Торт испёкся.|2
休み明け|やすみあけ|dam olishdan keyingi kun (〜明け: ...dan keyin)|после выходных|[休み明け]は仕事が多い。|Dam olishdan keyin ish ko'p bo'ladi.|После выходных много работы.|2
読み直す|よみなおす|qayta o'qimoq|перечитать|手紙を三回[読み直した]。|Xatni uch marta qayta o'qidim.|Я трижды перечитал письмо.|2
笑いかける|わらいかける|kulib qaramoq|улыбнуться (кому-то)|赤ちゃんが私に[笑いかけた]。|Chaqaloq menga qarab kuldi.|Малыш улыбнулся мне.|2
乗り遅れる|のりおくれる|(poyezdga) kechikmoq|опоздать (на поезд)|最終電車に[乗り遅れた]。|Oxirgi poyezdga kechikdim.|Я опоздал на последний поезд.|2
乗り越える|のりこえる|yengib o'tmoq|преодолеть|困難を[乗り越えた]。|Qiyinchilikni yengib o'tdik.|Мы преодолели трудности.|2
乗り越す|のりこす|bekatdan o'tib ketmoq|проехать свою остановку|寝ていて駅を[乗り越した]。|Uxlab, bekatimdan o'tib ketibman.|Я уснул и проехал свою станцию.|2
する|する|qilmoq|делать|宿題を[する]時間がない。|Uy vazifasini qilishga vaqt yo'q.|Нет времени делать уроки.|5
やる|やる|qilmoq; bermoq|делать (разг.)|宿題を[やって]から寝る。|Vazifani qilib, keyin uxlayman.|Сделаю уроки и лягу.|5
なる|なる|bo'lmoq, aylanmoq|становиться|春に[なりました]。|Bahor keldi.|Наступила весна.|5
ある|ある|bor (jonsiz narsa)|быть, иметься (о неживом)|机の上に本が[あります]。|Stol ustida kitob bor.|На столе есть книга.|5
いる|いる|bor bo'lmoq (jonli)|быть (о живом)|部屋に猫が[います]。|Xonada mushuk bor.|В комнате кошка.|5
できる|できる|qila olmoq; bitmoq|мочь, уметь; быть готовым|日本語が[できます]。|Yaponchani bilaman.|Умею говорить по-японски.|5
見る|みる|ko'rmoq, qaramoq|смотреть, видеть|テレビを[見ます]。|Televizor ko'raman.|Смотрю телевизор.|5
見せる|みせる|ko'rsatmoq|показывать|写真を[見せて]ください。|Suratni ko'rsating.|Покажите фото.|5
見える|みえる|ko'rinmoq|быть видным|窓から海が[見える]。|Derazadan dengiz ko'rinadi.|Из окна видно море.|4
聞く|きく|eshitmoq, tinglamoq; so'ramoq|слушать; спрашивать|先生に[聞きました]。|Ustozdan so'radim.|Я спросил учителя.|5
聞こえる|きこえる|eshitilmoq|быть слышным|隣から歌が[聞こえる]。|Qo'shnidan qo'shiq eshitilyapti.|От соседей слышно пение.|4
立つ|たつ|turmoq, tik turmoq|стоять, вставать|ドアの前に[立って]いる。|Eshik oldida turibman.|Стою у двери.|5
座る|すわる|o'tirmoq|садиться, сидеть|椅子に[座って]ください。|Stulga o'tiring.|Сядьте на стул.|5
入る|はいる|kirmoq|входить|部屋に[入ります]。|Xonaga kiraman.|Вхожу в комнату.|5
入れる|いれる|solmoq, kiritmoq|вкладывать|コーヒーに牛乳を[入れる]。|Qahvaga sut quyaman.|Наливаю молоко в кофе.|5
出る|でる|chiqmoq|выходить|家を八時に[出る]。|Uydan sakkizda chiqaman.|Выхожу из дома в восемь.|5
出す|だす|chiqarmoq|вынимать; отправлять|かばんから本を[出す]。|Sumkadan kitob olaman.|Достаю книгу из сумки.|5
持つ|もつ|ushlamoq, ega bo'lmoq|держать, иметь|荷物を[持ちましょうか]。|Yukingizni ko'tarib beraymi?|Помочь вам с багажом?|5
待つ|まつ|kutmoq|ждать|駅で友達を[待つ]。|Bekatda do'stimni kutaman.|Жду друга на станции.|5
取る|とる|olmoq|брать|塩を[取って]ください。|Tuzni olib bering.|Передайте соль.|5
置く|おく|qo'ymoq|класть, ставить|ここに荷物を[置いて]ください。|Yukni shu yerga qo'ying.|Положите вещи сюда.|5
使う|つかう|ishlatmoq, foydalanmoq|использовать|辞書を[使って]もいいですか。|Lug'atdan foydalansam bo'ladimi?|Можно пользоваться словарём?|5
作る|つくる|yasamoq, tayyorlamoq|делать, готовить|夕飯を[作ります]。|Kechki ovqat tayyorlayman.|Готовлю ужин.|5
切る|きる|kesmoq, to'g'ramoq|резать|野菜を[切って]ください。|Sabzavotni to'g'rang.|Нарежьте овощи.|5
貼る|はる|yopishtirmoq|наклеивать|封筒に切手を[貼る]。|Konvertga marka yopishtiraman.|Наклеиваю марку на конверт.|5
押す|おす|bosmoq, itarmoq|нажимать, толкать|ボタンを[押す]。|Tugmani bosaman.|Нажимаю кнопку.|5
渡す|わたす|bermoq, topshirmoq|передавать|先生に作文を[渡した]。|Ustozga inshoni topshirdim.|Я отдал сочинение учителю.|5
並べる|ならべる|terib qo'ymoq, tizmoq|расставлять|本を棚に[並べる]。|Kitoblarni javonga teraman.|Расставляю книги на полке.|5
無くす|なくす|yo'qotmoq|терять|財布を[無くした]。|Hamyonimni yo'qotdim.|Я потерял кошелёк.|5
始まる|はじまる|boshlanmoq|начинаться|映画は七時に[始まる]。|Kino yettida boshlanadi.|Фильм начинается в семь.|5
始める|はじめる|boshlamoq|начинать|授業を[始めましょう]。|Darsni boshlaymiz.|Начнём урок.|4
終わる|おわる|tugamoq|заканчиваться|仕事が[終わりました]。|Ish tugadi.|Работа закончилась.|5
休む|やすむ|dam olmoq|отдыхать; пропускать|少し[休みましょう]。|Biroz dam olaylik.|Давайте немного отдохнём.|5
開く|あく|ochilmoq|открываться|ドアが[開きます]。|Eshik ochiladi.|Двери открываются.|5
閉まる|しまる|yopilmoq|закрываться|店は九時に[閉まる]。|Do'kon to'qqizda yopiladi.|Магазин закрывается в девять.|5
消える|きえる|o'chmoq; yo'qolmoq|гаснуть, исчезать|電気が[消えた]。|Chiroq o'chdi.|Свет погас.|5
住む|すむ|yashamoq|жить, проживать|東京に[住んで]います。|Tokioda yashayman.|Живу в Токио.|5
要る|いる|kerak bo'lmoq|быть нужным|お金が[要ります]。|Pul kerak.|Нужны деньги.|5
違う|ちがう|boshqacha bo'lmoq, farq qilmoq; noto'g'ri|отличаться; быть неверным|私の傘と[違います]。|Bu mening soyabonim emas.|Это не мой зонт.|5
かかる|かかる|ketmoq (vaqt, pul)|занимать, требоваться|駅まで十分[かかる]。|Bekatgacha o'n daqiqa ketadi.|До станции десять минут.|5
差す|さす|ochmoq (soyabon); tushmoq (nur)|раскрывать (зонт); светить|雨なので傘を[差す]。|Yomg'ir, soyabon ochaman.|Идёт дождь, раскрываю зонт.|5
吸う|すう|chekmoq; so'rmoq, nafas olmoq|курить; вдыхать|父はたばこを[吸わない]。|Otam chekmaydi.|Папа не курит.|5
上げる|あげる|ko'tarmoq|поднимать|手を[上げました]。|Qo'limni ko'tardim.|Я поднял руку.|5
上がる|あがる|ko'tarilmoq, chiqmoq|подниматься|熱が[上がった]。|Isitma ko'tarildi.|Температура поднялась.|4
下げる|さげる|pasaytirmoq, tushirmoq|понижать, опускать|値段を[下げて]ください。|Narxini tushiring.|Снизьте цену.|4
下がる|さがる|pasaymoq|понижаться|熱が[下がりました]。|Isitma tushdi.|Температура спала.|4
下りる|おりる|pastga tushmoq|спускаться|階段を[下りる]。|Zinadan tushaman.|Спускаюсь по лестнице.|4
落ちる|おちる|tushmoq, yiqilmoq|падать|木から葉が[落ちる]。|Daraxtdan barg tushadi.|С дерева падают листья.|4
落とす|おとす|tushirib yubormoq|ронять|財布を[落とした]。|Hamyonimni tushirib qoldiribman.|Я обронил кошелёк.|4
決める|きめる|qaror qilmoq, belgilamoq|решать|会う時間を[決める]。|Uchrashuv vaqtini belgilayman.|Назначаю время встречи.|4
決まる|きまる|hal bo'lmoq, belgilanmoq|быть решённым|旅行の日が[決まった]。|Safar kuni aniq bo'ldi.|День поездки назначен.|4
変える|かえる|o'zgartirmoq|менять|髪の色を[変えた]。|Soch rangini o'zgartirdim.|Я сменил цвет волос.|4
変わる|かわる|o'zgarmoq|меняться|町が[変わりました]。|Shahar o'zgardi.|Город изменился.|4
続く|つづく|davom etmoq|продолжаться|雨の日が[続いて]いる。|Yomg'irli kunlar davom etyapti.|Продолжаются дождливые дни.|4
残る|のこる|qolmoq|оставаться|会社に[残って]働く。|Kompaniyada qolib ishlayman.|Остаюсь работать в офисе.|4
増える|ふえる|ko'paymoq|увеличиваться|体重が[増えた]。|Vaznim oshdi.|Вес увеличился.|4
足りる|たりる|yetmoq, yetarli bo'lmoq|хватать|お金が[足りません]。|Pul yetmaydi.|Денег не хватает.|4
無くなる|なくなる|yo'qolmoq, tugamoq|пропадать, кончаться|牛乳が[無くなった]。|Sut tugadi.|Молоко кончилось.|4
見つける|みつける|topmoq|находить|鍵を[見つけました]。|Kalitni topdim.|Я нашёл ключ.|4
見つかる|みつかる|topilmoq|находиться|仕事が[見つかった]。|Ish topildi.|Нашлась работа.|4
集める|あつめる|yig'moq, to'plamoq|собирать|切手を[集めて]いる。|Marka yig'aman.|Собираю марки.|4
集まる|あつまる|yig'ilmoq, to'planmoq|собираться|駅の前に[集まって]ください。|Bekat oldida yig'iling.|Соберитесь у станции.|4
直す|なおす|tuzatmoq, to'g'rilamoq|чинить, исправлять|時計を[直して]もらった。|Soatni tuzattirdim.|Мне починили часы.|4
直る|なおる|tuzalmoq, to'g'rilanmoq|исправляться|テレビが[直りました]。|Televizor tuzaldi.|Телевизор починен.|4
壊す|こわす|buzmoq, sindirmoq|ломать|弟がおもちゃを[壊した]。|Ukam o'yinchoqni sindirdi.|Брат сломал игрушку.|4
壊れる|こわれる|buzilmoq, sinmoq|ломаться|パソコンが[壊れた]。|Kompyuter buzildi.|Компьютер сломался.|4
割れる|われる|sinmoq, yorilmoq|разбиваться|コップが[割れました]。|Stakan sindi.|Стакан разбился.|4
折る|おる|sindirmoq; buklamoq|ломать, складывать|紙を二つに[折る]。|Qog'ozni ikkiga buklayman.|Складываю бумагу пополам.|4
折れる|おれる|sinmoq|ломаться|風で枝が[折れた]。|Shamoldan shox sindi.|Ветка сломалась от ветра.|4
汚れる|よごれる|kir bo'lmoq, iflos bo'lmoq|пачкаться|服が[汚れて]いる。|Kiyim kir bo'libdi.|Одежда испачкана.|4
濡れる|ぬれる|ho'l bo'lmoq|намокать|雨で靴が[濡れた]。|Yomg'irda tuflim ho'l bo'ldi.|Туфли промокли под дождём.|4
乾く|かわく|qurimoq|сохнуть|洗濯物が[乾いた]。|Yuvilgan kir quridi.|Бельё высохло.|4
焼く|やく|qovurmoq, pishirmoq; kuydirmoq|жарить, печь|パンを[焼きました]。|Non yopdim.|Я испёк хлеб.|4
焼ける|やける|kuymoq, pishmoq|жариться; гореть|魚が[焼けました]。|Baliq pishdi.|Рыба пожарилась.|4
塗る|ぬる|bo'yamoq, surtmoq|мазать, красить|壁に白いペンキを[塗る]。|Devorni oq bo'yoqqa bo'yayman.|Крашу стену в белый цвет.|4
飾る|かざる|bezamoq|украшать|部屋に花を[飾る]。|Xonani gul bilan bezayman.|Украшаю комнату цветами.|4
包む|つつむ|o'ramoq|заворачивать|プレゼントを紙で[包む]。|Sovg'ani qog'ozga o'rayman.|Заворачиваю подарок в бумагу.|4
捨てる|すてる|tashlamoq (axlat)|выбрасывать|古い靴を[捨てた]。|Eski tuflini tashladim.|Я выбросил старые туфли.|4
拾う|ひろう|yerdan olmoq, terib olmoq|подбирать|道でお金を[拾った]。|Yo'lda pul topib oldim.|Я подобрал на дороге деньги.|4
投げる|なげる|otmoq, uloqtirmoq|бросать|ボールを[投げて]ください。|To'pni oting.|Бросьте мяч.|4
打つ|うつ|urmoq|ударять, бить|ボールを強く[打つ]。|To'pni qattiq uraman.|Сильно бью по мячу.|4
踏む|ふむ|bosmoq (oyoq bilan), tepmoq|наступать|足を[踏まないで]ください。|Oyog'imni bosmang.|Не наступайте мне на ногу.|4
触る|さわる|tegmoq, ushlamoq|трогать|絵に[触らないで]ください。|Rasmga tegmang.|Не трогайте картину.|4
噛む|かむ|tishlamoq, chaynamoq|кусать, жевать|よく[噛んで]食べる。|Yaxshi chaynab yeyman.|Ем, хорошо пережёвывая.|4
運ぶ|はこぶ|tashimoq|переносить|机を二階に[運ぶ]。|Stolni ikkinchi qavatga olib chiqaman.|Несу стол на второй этаж.|4
送る|おくる|jo'natmoq, yubormoq, kuzatmoq|посылать; провожать|荷物を国へ[送った]。|Vatanga posilka jo'natdim.|Я отправил посылку на родину.|4
届ける|とどける|yetkazib bermoq|доставлять|花を家に[届けます]。|Gulni uyga yetkazib beraman.|Доставлю цветы на дом.|4
連れる|つれる|birga olib bormoq|брать с собой (кого-то)|子供を[連れて]出かける。|Bolani olib chiqaman.|Ухожу вместе с ребёнком.|4
起こす|おこす|uyg'otmoq|будить; поднимать|六時に[起こして]ください。|Meni oltida uyg'oting.|Разбудите меня в шесть.|4
動く|うごく|qimirlamoq, harakatlanmoq|двигаться|時計が[動かない]。|Soat yurmayapti.|Часы не идут.|4
止める|とめる|to'xtatmoq|останавливать|車を[止めて]ください。|Mashinani to'xtating.|Остановите машину.|4
逃げる|にげる|qochmoq|убегать|猫が[逃げました]。|Mushuk qochib ketdi.|Кошка убежала.|4
捕まえる|つかまえる|tutmoq, ushlamoq|ловить|警官が泥棒を[捕まえた]。|Politsiyachi o'g'rini tutdi.|Полицейский поймал вора.|4
滑る|すべる|sirpanmoq, toymoq|скользить|雪の道で[滑った]。|Qorli yo'lda sirpandim.|Я поскользнулся на снегу.|4
騒ぐ|さわぐ|shovqin qilmoq|шуметь|教室で[騒がないで]。|Sinfda shovqin qilma.|Не шуми в классе.|4
鳴る|なる|jiringlamoq, ovoz chiqarmoq|звонить, звучать|電話が[鳴って]いる。|Telefon jiringlayapti.|Звонит телефон.|4
過ぎる|すぎる|o'tib ketmoq, oshib ketmoq|проходить; превышать|もう十二時を[過ぎた]。|Allaqachon o'n ikkidan o'tdi.|Уже больше двенадцати.|4
済む|すむ|tugamoq, bitmoq|заканчиваться|食事が[済んだら]出かけよう。|Ovqatlanib bo'lgach chiqamiz.|Поедим и пойдём.|4
移る|うつる|ko'chmoq, o'tmoq|переезжать, переходить|広い部屋に[移った]。|Keng xonaga ko'chdim.|Я переехал в просторную комнату.|4
写す|うつす|ko'chirmoq, nusxa olmoq|списывать, копировать|ノートを[写させて]ください。|Daftaringizdan ko'chirib olay.|Дайте списать конспект.|4
立てる|たてる|tikmoq, o'rnatmoq|ставить стоймя; строить (план)|計画を[立てましょう]。|Reja tuzaylik.|Давайте составим план.|4
点く|つく|yonmoq (chiroq)|зажигаться|電気が[点きました]。|Chiroq yondi.|Свет загорелся.|4
漬ける|つける|tuzlamoq, botirmoq|мариновать, замачивать|野菜を塩に[漬ける]。|Sabzavotni tuzlayman.|Засаливаю овощи.|4
似る|にる|o'xshamoq|быть похожим|妹は母に[似て]いる。|Singlim onamga o'xshaydi.|Сестра похожа на маму.|4
合う|あう|mos kelmoq|подходить|この靴は足に[合わない]。|Bu tufli oyog'imga to'g'ri kelmaydi.|Эти туфли мне не подходят.|4
込む|こむ|gavjum bo'lmoq, tiqilmoq|быть переполненным|朝の電車は[込んで]いる。|Ertalabki poyezd tiqilinch.|Утренние поезда переполнены.|4
空く|あく|bo'shamoq|освобождаться|席が一つ[空きました]。|Bitta joy bo'shadi.|Освободилось одно место.|4
受ける|うける|qabul qilmoq; topshirmoq (imtihon)|получать; сдавать (экзамен)|明日、試験を[受ける]。|Ertaga imtihon topshiraman.|Завтра сдаю экзамен.|4
行う|おこなう|o'tkazmoq, bajarmoq|проводить|会議を東京で[行う]。|Majlisni Tokioda o'tkazamiz.|Проводим совещание в Токио.|4
役に立つ|やくにたつ|foyda bermoq, asqotmoq|быть полезным|この辞書は[役に立つ]。|Bu lug'at asqotadi.|Этот словарь полезен.|4
回す|まわす|aylantirmoq|вращать|鍵を右に[回す]。|Kalitni o'ngga burayman.|Поворачиваю ключ вправо.|4
# Ravishlar
必ず|かならず|albatta, shubhasiz|обязательно|明日は[必ず]来てください。|Ertaga albatta keling.|Завтра обязательно приходите.|4
なるべく|なるべく|iloji boricha|по возможности|[なるべく]早く返事をください。|Iloji boricha tezroq javob bering.|Ответьте, пожалуйста, как можно скорее.|4
せっかく|せっかく|shuncha ovora bo'lib|специально, с таким трудом|[せっかく]作ったのに、誰も食べなかった。|Shuncha ovora bo'lib pishirsam ham, hech kim yemadi.|Я так старался, готовил, а никто не поел.|0
わざと|わざと|ataylab|нарочно|彼は[わざと]負けた。|U ataylab yutqazdi.|Он нарочно проиграл.|3
ようやく|ようやく|nihoyat|наконец-то|長い冬が終わり、[ようやく]春が来た。|Uzoq qish tugab, nihoyat bahor keldi.|Долгая зима закончилась, и наконец пришла весна.|0
実は|じつは|aslida, ochig'i|на самом деле|[実は]、私も初めてなんです。|Ochig'i, men uchun ham birinchi marta.|На самом деле я тоже впервые.|3
突然|とつぜん|to'satdan|внезапно|[突然]雨が降り出した。|To'satdan yomg'ir yog'ib yubordi.|Внезапно пошёл дождь.|3
徐々に|じょじょに|asta-sekin|постепенно|体の調子が[徐々に]よくなってきた。|Ahvolim asta-sekin yaxshilanyapti.|Самочувствие постепенно улучшается.|3
たまに|たまに|ahyon-ahyonda|изредка|[たまに]一人で映画を見に行く。|Ahyon-ahyonda yolg'iz kinoga boraman.|Изредка я хожу в кино один.|4
とにかく|とにかく|nima bo'lganda ham|в любом случае, как бы то ни было|[とにかく]やってみよう。|Nima bo'lganda ham, qilib ko'raylik.|Как бы то ни было, давай попробуем.|3
むしろ|むしろ|aksincha, ...dan ko'ra|скорее, наоборот|暑いというより、[むしろ]痛いくらいだ。|Issiq deyishdan ko'ra, kuydiryapti desa bo'ladi.|Это не просто жарко, а скорее даже больно.|0
相変わらず|あいかわらず|hamon, odatdagidek|по-прежнему|彼は[相変わらず]忙しそうだ。|U hamon band ko'rinadi.|Он, похоже, по-прежнему занят.|3
つい|つい|o'zi bilmay, beixtiyor|невольно, нечаянно|おいしくて、[つい]食べ過ぎてしまった。|Mazali ekan, o'zim bilmay ko'p yeb qo'yibman.|Было так вкусно, что я невольно переел.|0
ほぼ|ほぼ|deyarli|почти|準備は[ほぼ]終わりました。|Tayyorgarlik deyarli tugadi.|Подготовка почти закончена.|3
例えば|たとえば|masalan|например|果物、[例えば]りんごやバナナが好きだ。|Mevalarni, masalan, olma va bananni yaxshi ko'raman.|Я люблю фрукты, например яблоки и бананы.|4
全く|まったく|mutlaqo, butunlay|совершенно, полностью|彼の言うことは[全く]正しい。|Uning aytgani mutlaqo to'g'ri.|Он совершенно прав.|3
ずっと|ずっと|ancha; uzluksiz|намного; всё время|[ずっと]遠くに船が見える。|Ancha uzoqda kema ko'rinyapti.|Вдалеке виднеется корабль.|3
違いない|ちがいない|shubhasiz, ... bo'lsa kerak|несомненно, должно быть|その子が窓を割ったに[違いない]。|Derazani o'sha bola sindirgani aniq.|Я не сомневаюсь, что окно разбил этот ребёнок.|3
どんなに|どんなに|qanchalik ... bo'lmasin|как бы ни...|[どんなに]速く走っても、君は勝てない。|Qanchalik tez yugursang ham, yuta olmaysan.|Как бы ты быстро ни бежал, всё равно не победишь.|3
結局|けっきょく|oxir-oqibat|в конце концов|[結局]その日は天気になった。|Oxir-oqibat o'sha kuni havo ochildi.|В конце концов день разгулялся.|3
当然|とうぜん|tabiiyki|естественно, разумеется|彼女は[当然]私たちの結婚式にくるものと思っていた。|U to'yimizga albatta keladi deb o'ylagandim.|Я принял как должное, что она приедет на нашу свадьбу.|3
大いに|おおいに|juda, rosa|очень, вовсю|パーティでは[大いに]歌い踊りました。|Bazmda rosa kuylab, raqsga tushdik.|На вечеринке мы много пели и танцевали.|3
偶然|ぐうぜん|tasodifan|случайно|僕は[偶然]温泉を見つけた。|Men tasodifan issiq buloq topib oldim.|Я случайно нашел горячий источник.|3
一体|いったい|o'zi, axir (savolda)|вообще-то, же (в вопросе)|[一体]君は英語が話せるのかね。|O'zi inglizcha gapira olasanmi?|Ты вообще говоришь по-английски?|3
少しも|すこしも|zarracha ham (emas)|нисколько (не)|事態は[少しも]変わっていない。|Vaziyat zarracha ham o'zgarmadi.|Ситуация ничуть не изменилась.|3
実際|じっさい|amalda, haqiqatan|на самом деле, действительно|[実際]、彼は信念の人だ。|Haqiqatan ham u e'tiqodli odam.|Он, в действительности, человек убеждений.|3
急に|きゅうに|birdan|внезапно|彼は[急に]泣き出した。|U birdan yig'lab yubordi.|Он внезапно заплакал.|3
既に|すでに|allaqachon|уже|彼女は[既に]その話を知っていた。|U bu gapni allaqachon bilardi.|Она уже знала про это.|3
滅多に|めったに|kamdan-kam|редко (с отриц.)|彼は[滅多に]教会に行かない。|U cherkovga kamdan-kam boradi.|Он редко ходит в церковь.|3
必ずしも|かならずしも|har doim ham (emas)|не обязательно|金持ちが[必ずしも]幸福とは限らない。|Boylar har doim ham baxtli bo'lavermaydi.|Богатые не всегда счастливы.|3
万一|まんいち|mabodo|на случай, если вдруг|[万一]天気なら私は行きます。|Mabodo havo ochiq bo'lsa, boraman.|Если будет хорошая погода, я пойду.|3
常に|つねに|doimo|всегда, постоянно|美しいことが良いことと[常に]同じとは限らない。|Go'zallik doimo yaxshilik degani emas.|Красивое - не значит хорошее.|3
再び|ふたたび|yana, qaytadan|снова|森の中は[再び]静かになった。|O'rmon yana jim bo'lib qoldi.|В лесу снова стало тихо.|3
実に|じつに|haqiqatan, juda|поистине, действительно|今日は[実に]よい天気だ。|Bugun havo juda ajoyib.|Сегодня действительно хорошая погода.|3
きちんと|きちんと|tartibli, to'g'ri|аккуратно, как следует|私の時計は[きちんと]動いている。|Soatim to'g'ri yuryapti.|Мои часы идут точно.|3
まあ|まあ|mayli, hay|ну, ладно|[まあ]落ち着け。|Hay, tinchlan.|Так, успокойся.|3
直ちに|ただちに|darhol|немедленно|私達は[直ちに]彼を病院に送った。|Biz uni darhol kasalxonaga yubordik.|Мы немедленно отправили его в больницу.|3
あんなに|あんなに|shunchalik|настолько|彼女が[あんなに]急いでいたのは変だと思わないかい？|Uning shunchalik shoshilgani g'alati emasmi?|Тебе не кажется странным, что она так спешила?|3
ちゃんと|ちゃんと|yaxshilab, tartib bilan|как следует|彼はいつだって[ちゃんと]勉強している。|U doim yaxshilab o'qiydi.|Он всегда учится с прилежанием.|3
何で|なんで|nega|почему|0.3のシャー芯って[何で]あんなに高いのですか？|0,3 lik qalam o'zagi nega bunchalik qimmat?|Почему стержни цанговых карандашей толщиной 0,3 миллиметра такие дорогие?|3
次々|つぎつぎ|birin-ketin|один за другим|[次々]に動物が死んだ。|Hayvonlar birin-ketin o'ldi.|Животные умерли одно за одним.|3
絶対|ぜったい|mutlaqo, albatta|абсолютно|彼女と一緒にいると[絶対]退屈しないよ。|U bilan bo'lsang, hech zerikmaysan.|С ней никогда не скучно.|3
ぐっすり|ぐっすり|qattiq (uxlash)|крепко (спать)|赤ちゃんは[ぐっすり]寝ている。|Chaqaloq qattiq uxlayapti.|Младенец сладко спит.|3
ぴったり|ぴったり|yopishib, aniq mos|плотно, точь-в-точь|濡れた服はからだに[ぴったり]ひっつく。|Ho'l kiyim badanga yopishib turadi.|Мокрая одежда прилипает к телу.|3
さっぱり|さっぱり|umuman (tushunmaslik)|совершенно (не)|ドイツ語が[さっぱり]分からない。|Nemis tilini umuman tushunmayman.|Я совершенно не понимаю по-немецки.|3
別に|べつに|alohida; unchalik (emas)|отдельно; не особенно|ソースを[別に]ください。|Qaylani alohida bering.|Соус отдельно, пожалуйста.|3
今にも|いまにも|hozir-hozir|вот-вот|[今にも]雨が降るかもしれない。|Hozir yomg'ir yog'ib yuborishi mumkin.|В любой момент может пойти дождь.|3
そっくり|そっくり|juda o'xshash, quyib qo'ygandek|точь-в-точь похожий|あなたはお母さんに[そっくり]ね。|Siz onangizga juda o'xshaysiz-a.|Ты похож на свою мать.|3
主に|おもに|asosan|в основном|日本人は[主に]米を食べる。|Yaponlar asosan guruch yeydi.|Японцы в основном едят рис.|3
要するに|ようするに|qisqasi|короче говоря|[要するに]私は首になったのだ。|Qisqasi, meni ishdan bo'shatishdi.|Короче говоря, меня уволили.|3
思わず|おもわず|beixtiyor|невольно|女の子が転ぶのを見て、私は[思わず]駆け寄った。|Qizchaning yiqilganini ko'rib, beixtiyor yugurib bordim.|Заметив, что девушка падает, я невольно подбежал к ней.|3
にっこり|にっこり|jilmayib|с улыбкой|老婆はほっと息をついて[にっこり]笑った。|Kampir yengil nafas olib, jilmaydi.|Старушка облегченно вздохнула и приветливо улыбнулась.|3
そっと|そっと|ohista|тихонько|彼は彼女の肩に[そっと]手を置いた。|U qizning yelkasiga ohista qo'lini qo'ydi.|Он мягко положил руку на её плечо.|3
単に|たんに|shunchaki, faqat|просто, только|彼が成功したのは[単に]幸運のおかげだ。|Uning muvaffaqiyati shunchaki omaddan.|Он добился успеха лишь благодаря удаче.|3
ざっと|ざっと|taxminan, yuzaki|примерно, бегло|[ざっと]見積もって、その仕事は二週間かかるだろう。|Chamalaganda, bu ish ikki hafta oladi.|По приблизительной оценке, работа займёт две недели.|3
たっぷり|たっぷり|mo'l-ko'l, yetarlicha|вдоволь|まだ[たっぷり]時間はあります。|Hali vaqt bemalol.|У нас еще уйма времени.|3
ぼんやり|ぼんやり|parishon, xira|рассеянно, смутно|利口な人でも時には[ぼんやり]することがある。|Aqlli odam ham ba'zan parishon bo'ladi.|Даже умные люди иногда бывают рассеянны.|3
だが|だが|lekin, biroq|но, однако|[だが]すでに、賽は投げられた。|Biroq qur'a allaqachon tashlangan.|Но кости уже были брошены.|3
ばったり|ばったり|kutilmaganda (uchrashish)|случайно, неожиданно|彼は駅で英語の先生に[ばったり]会った。|U bekatda ingliz tili o'qituvchisini uchratib qoldi.|Он случайно встретил на станции своего учителя английского языка.|3
大して|たいして|unchalik (emas)|не особенно|私は彼の能力を[大して]信頼していない。|Uning qobiliyatiga unchalik ishonmayman.|Я не слишком доверяю его способностям.|2
大層|たいそう|g'oyat, juda|чрезвычайно|ロシア語は[大層]学びにくい。|Rus tilini o'rganish g'oyat qiyin.|Русский язык очень труден в изучении.|2
絶えず|たえず|to'xtovsiz|непрерывно|彼のお母さんはそのことで[絶えず]愚痴をこぼしています。|Uning onasi bundan to'xtovsiz noliydi.|Его мать постоянно ворчит по этому поводу.|2
さっさと|さっさと|tez-tez, darrov|быстро, живо|[さっさと]宿題をやりなさい。|Vazifangni tezroq qil.|А ну, быстро за домашнее задание!|2
どうせ|どうせ|baribir|всё равно, раз уж|[どうせ]やるなら上手にやれ。|Baribir qilar ekansan, yaxshi qil.|Раз уж взялся, сделай хорошо.|2
せっせと|せっせと|tinimsiz, tirishib|усердно|アリは夏じゅう[せっせと]はたらく。|Chumoli butun yoz tinimsiz ishlaydi.|Муравьи усердно трудятся всё лето.|2
せめて|せめて|hech bo'lmasa|хотя бы|[せめて]謝ってくれてもいいのに。|Hech bo'lmasa uzr so'rasang bo'lardi.|Он мог бы, по крайней мере, извиниться.|2
果たして|はたして|rostdan ham, chindanmi|действительно ли|あなたの言う事が[果たして]事実なのか調べてみよう。|Aytganing rostmi-yo'qmi, tekshirib ko'raylik.|Посмотрим, правду ли вы говорите.|2
ぎっしり|ぎっしり|liq to'la|битком|引き出しはがらくたで[ぎっしり]詰まっている。|Tortma keraksiz narsalarga liq to'la.|Выдвижной ящик набит до отказа всякой всячиной.|2
一通り|ひととおり|boshdan oxir, umuman|вкратце, в целом|僕は彼に事件のいきさつを[一通り]話した。|Unga voqeani boshidan oxirigacha aytib berdim.|Я вкратце рассказал ему о деталях происшествия.|2
それなのに|それなのに|shunga qaramay|несмотря на это|彼は若い、[それなのに]分別がある。|U yosh, shunga qaramay mulohazali.|Он молод, но всё же благоразумен.|2
割と|わりと|nisbatan, ancha|довольно, сравнительно|トムって[割と]早口だね。|Tom ancha tez gapiradi-a.|Том говорит сравнительно быстро.|2
一斉|いっせい|baravariga|одновременно, разом|教会の鐘が[一斉]に鳴り出した。|Cherkov qo'ng'iroqlari baravariga chalindi.|Церковные колокола зазвонили все разом.|2
にも関わらず|にもかかわらず|...ga qaramay|несмотря на|彼は大雪[にもかかわらず]来ました。|U qalin qorga qaramay keldi.|Он пришел, несмотря на сильный снегопад.|1
だったら|だったら|agar ... bo'lsa|если (так)|週休３日[だったら]いいのにな。|Haftada uch kun dam bo'lsa edi.|Было бы здорово, если бы в неделе было три выходных дня.|1
なんか|なんか|...ga o'xshagan narsa (mensimay)|какой-то, вроде|犬[なんか]ちっとも恐くない。|Itdan zarracha qo'rqmayman.|Я нисколько не боюсь каких-то там собак.|1
どうにか|どうにか|amallab|кое-как|[どうにか]その本を読み終えた。|O'sha kitobni amallab o'qib tugatdim.|Мне удалось закончить книгу.|1
一目|ひとめ|bir qarashda|один взгляд|彼は[一目]で娘が泣いていたことがわかった。|U qizi yig'laganini bir qarashda bildi.|Он с первого взгляда понял, что его дочь плакала.|1
きっぱり|きっぱり|qat'iyan|решительно, наотрез|これを最後に[きっぱり]酒をやめます。|Shu bilan ichishni qat'iyan tashlayman.|Я брошу пить насовсем.|1
どうやら|どうやら|chamasi|похоже, по-видимому|[どうやら]食べ過ぎたみたいだ。|Chamasi, ko'p yeb qo'yganga o'xshayman.|Что-то я объелся.|1
じっくり|じっくり|shoshmasdan, puxta|основательно, не спеша|私達はその問題について[じっくり]考えなくてはならない。|Biz bu masalani puxta o'ylashimiz kerak.|Мы должны как следует обдумать этот вопрос.|1
一切|いっさい|hech ham; hammasi|совсем (не); всё|彼は私に食べ物を[一切]くれなかった。|U menga umuman ovqat bermadi.|Он совсем не давал мне еды.|1
一見|いっけん|bir ko'rish; bir qarashda|один взгляд; на первый взгляд|百聞は[一見]に如かず。|Yuz eshitgandan bir ko'rgan afzal.|Лучше один раз увидеть, чем сто раз услышать.|1|Yuz marta eshitish bir marta ko'rishga yetmaydi
誠に|まことに|chin dildan (rasmiy)|искренне (вежл.)|遅れまして、[誠に]申し訳ありません。|Kechikkanim uchun chin dildan uzr so'rayman.|Мне очень жаль, что я опоздал.|1
何だか|なんだか|negadir|почему-то|[何だか]疲れました。|Negadir charchadim.|Я что-то устал.|1
即座に|そくざに|shu zahoti|тут же|彼は[即座に]口答えした。|U shu zahoti gap qaytardi.|Он немедленно возразил.|1
ちらっと|ちらっと|bir nazar|мельком|彼女は私を[ちらっと]さえ見なかった。|U menga bir nazar ham tashlamadi.|Она на меня и мельком не взглянула.|1
やけに|やけに|g'alati darajada, juda|чересчур, ужасно|彼は今日、[やけに]親切だな。|U bugun negadir juda mehribon-a.|Он сегодня ужасно добрый.|1
突如|とつじょ|to'satdan|внезапно (книжн.)|[突如]その職員がキレた。|O'sha xodim to'satdan portlab ketdi.|Внезапно сотрудник вышел из себя.|1
遂に|ついに|nihoyat|наконец|彼は[遂に]仕事をやり遂げました。|U nihoyat ishini tugatdi.|Он наконец завершил работу.|3
何とか|なんとか|amallab, bir iloj qilib|как-нибудь|[何とか]できると思うよ。|Bir iloj qilsa bo'ladi deb o'ylayman.|Думаю, как-нибудь справимся.|3
更に|さらに|yana-da|ещё больше|この木は高いがあの木は[更に]高い。|Bu daraxt baland, lekin unisi yana-da baland.|Это дерево высокое, но то ещё выше.|3
一層|いっそう|battar, yanada|ещё более|彼は事態を[一層]悪くした。|U vaziyatni battar yomonlashtirdi.|Он ещё больше ухудшил ситуацию.|3
恐らく|おそらく|ehtimol|вероятно|[恐らく]明日は晴れでしょう。|Ertaga havo ochiq bo'lsa kerak.|Завтра, вероятно, будет ясно.|3
極めて|きわめて|nihoyatda|крайне, чрезвычайно|彼女が怒るのは[極めて]当然だ。|Uning jahli chiqishi nihoyatda tabiiy.|Её гнев вполне закономерен.|1
自ら|みずから|shaxsan o'zi|лично, сам|大統領[自ら]我々に話しかけた。|Prezidentning o'zi biz bilan gaplashdi.|С нами заговорил сам президент.|2
言わば|いわば|ta'bir joiz bo'lsa|так сказать|その老人は[言わば]生き字引だ。|O'sha chol, ta'bir joiz bo'lsa, tirik lug'at.|Тот старик — так сказать, ходячая энциклопедия.|3
ですから|ですから|shuning uchun|поэтому|[ですから]信じることです。|Shuning uchun ishonish kerak.|Поэтому нужно верить.|3
直に|じかに|bevosita|напрямую|英国大使は大統領と[直に]会見することを要求した。|Britaniya elchisi prezident bilan bevosita uchrashishni talab qildi.|Британский посол потребовал личной встречи с президентом.|3
共に|ともに|birga; ikkalasi ham|вместе; оба|水と石油は[共に]液体である。|Suv ham, neft ham suyuqlik.|И вода, и нефть — жидкости.|3
何とも|なんとも|hech (ta'riflab bo'lmaydi)|никак, невыразимо|[何とも]言いようがないなあ。|Nima deyishni ham bilmayman.|Даже не знаю, что сказать.|2
及び|および|va, hamda (rasmiy)|и, а также|試験中は、全てのドア[及び]窓を開放してください。|Imtihon paytida barcha eshik va derazalarni ochiq qoldiring.|Во время экзамена держите все двери и окна открытыми.|1
敢えて|あえて|ataylab, jur'at qilib|намеренно, осмелившись|私は危険を犯して[敢えて]ソニーの株を５００株買った。|Tavakkal qilib Sony aksiyasidan 500 ta oldim.|Я рискнул и купил 500 акций Sony.|1
断然|だんぜん|mutlaqo, shak-shubhasiz|решительно, несомненно|彼の作文は[断然]一番よい。|Uning inshosi shubhasiz eng yaxshisi.|Его сочинение, безусловно, лучшее.|1
のんびり|のんびり|bemalol, xotirjam|неторопливо, расслабленно|日曜日は[のんびり]しています。|Yakshanba kuni bemalol dam olaman.|По воскресеньям я отдыхаю не спеша.|3
うっかり|うっかり|bexosdan, unutib|по рассеянности|[うっかり]それを忘れるところだったわ。|Sal bo'lmasa esimdan chiqibdi.|Я чуть по рассеянности об этом не забыла.|3
どっと|どっと|gurillab, birdan|разом, хлынув|学童たちは[どっと]笑った。|O'quvchilar gurillab kulib yubordi.|Школьники разом рассмеялись.|2
相次いで|あいついで|ketma-ket, birin-ketin|один за другим|地震が[相次いで]起きた。|Birin-ketin zilzila bo'ldi.|Землетрясения произошли одно за другим.|2
あいにく|あいにく|afsuski, baxtga qarshi|к сожалению, как назло|[あいにく]の雨で花見は中止だ。|Baxtga qarshi yomg'ir yog'ib, gul sayli bekor bo'ldi.|Как назло, пошёл дождь, и любование сакурой отменили.|2
あいまい|あいまい|noaniq, mujmal|неясный, расплывчатый|[あいまい]な返事をしないでください。|Mujmal javob bermang.|Не отвечайте расплывчато.|2
あくまで|あくまで|oxirigacha; faqat (…, xolos)|до конца; всего лишь|これは[あくまで]私の意見です。|Bu faqat mening shaxsiy fikrim, xolos.|Это всего лишь моё личное мнение.|2
あたかも|あたかも|go'yo, xuddi|как будто, словно|[あたかも]自分が見たように話す。|Go'yo o'zi ko'rgandek gapiradi.|Рассказывает, словно сам видел.|2
厚かましい|あつかましい|surbet, andishasiz|наглый, бесцеремонный|[厚かましい]お願いですが、手伝ってください。|Andishasizlik bo'lsa ham iltimos qilaman, yordam bering.|Простите за наглость, но помогите, пожалуйста.|2
危うい|あやうい|xavf ostida, qil ustida|опасный, под угрозой|チームの優勝が[危うい]。|Jamoaning g'olibligi qil ustida turibdi.|Победа команды под угрозой.|2
改めて|あらためて|qaytadan, boshqa safar|заново, в другой раз|また[改めて]お電話します。|Keyinroq qayta qo'ng'iroq qilaman.|Я перезвоню вам позже.|2
あらゆる|あらゆる|har qanday, barcha|всевозможный, всякий|[あらゆる]方法を試した。|Barcha usulni sinab ko'rdim.|Я испробовал всевозможные способы.|2
あれこれ|あれこれ|u-bu, har xil|то да сё, и так и этак|[あれこれ]考えすぎないで。|U-bu narsani ko'p o'ylayverma.|Не думай слишком много о том о сём.|2
安易|あんい|yengil-yelpi, oson yo'l|лёгкий, необдуманный|[安易]に引き受けてはいけない。|O'ylamay zimmaga olib bo'lmaydi.|Нельзя браться необдуманно.|2
案外|あんがい|kutilganidan ko'ra, kutilmaganda|неожиданно, вопреки ожиданиям|試験は[案外]やさしかった。|Imtihon kutganimdan oson chiqdi.|Экзамен оказался неожиданно лёгким.|2
案の定|あんのじょう|kutilganidek, aytganday|как и ожидалось|[案の定]、彼は遅刻した。|Kutilganidek, u kechikib keldi.|Как и ожидалось, он опоздал.|2
いきなり|いきなり|birdaniga, to'satdan|вдруг, внезапно|[いきなり]犬が飛び出してきた。|To'satdan it sakrab chiqdi.|Внезапно выскочила собака.|2
いくら|いくら|qancha (narx); (〜ても bilan) qancha ... ham|сколько (о цене); сколько бы ни|これは[いくら]ですか。|Bu qancha turadi?|Сколько это стоит?|5
いくらか|いくらか|bir oz, birmuncha|несколько, немного|薬を飲んだら[いくらか]楽になった。|Dori ichgach, bir oz yengillashdim.|После лекарства мне стало немного легче.|2
いずれ|いずれ|ertami-kechmi, bir kun|рано или поздно, когда-нибудь|[いずれ]分かる日が来る。|Ertami-kechmi tushunadigan kuning keladi.|Рано или поздно ты поймёшь.|2
依然|いぜん|hamon, avvalgidek|по-прежнему|問題は[依然]として残っている。|Muammo hamon hal bo'lmagan.|Проблема по-прежнему остаётся.|2
一応|いちおう|har ehtimolga qarshi, nomiga|на всякий случай, в общем-то|[一応]、確認しておきます。|Har ehtimolga qarshi tekshirib qo'yaman.|На всякий случай проверю.|2
一段と|いちだんと|yanada, ancha|ещё больше, заметно|今日は[一段と]寒い。|Bugun yanada sovuq.|Сегодня ещё холоднее.|2
いつの間に|いつのまに|qachon ulgurib|когда только успел|[いつの間に]こんな時間になったの？|Qachon bu vaqt bo'lib qoldi?|Когда это успело стать так поздно?|2
今に|いまに|hali, tez orada|скоро, вот увидишь|[今に]後悔するよ。|Hali pushaymon bo'lasan.|Ещё пожалеешь.|2
いよいよ|いよいよ|nihoyat, mana endi|наконец-то, вот-вот|[いよいよ]明日は結婚式だ。|Nihoyat, ertaga to'y.|Ну вот, завтра наконец свадьба.|2
内気|うちき|tortinchoq, uyatchan|застенчивый|妹は[内気]で、あまり話さない。|Singlim tortinchoq, kam gapiradi.|Сестра застенчивая и мало говорит.|2
うんと|うんと|juda ko'p, rosa|очень много, как следует|[うんと]食べて大きくなれ。|Rosa ko'p yeb, katta bo'l.|Ешь побольше и расти большой.|2
大げさ|おおげさ|bo'rttirilgan, lofli|преувеличенный|彼はいつも[大げさ]に話す。|U doim bo'rttirib gapiradi.|Он всегда рассказывает с преувеличением.|2
オーバー|オーバー|oshib ketish; bo'rttirish|превышение; преувеличение|予算を[オーバー]してしまった。|Byudjetdan oshib ketdik.|Мы превысили бюджет.|2
お互いに|おたがいに|bir-biriga, o'zaro|взаимно, друг друга|[お互いに]助け合おう。|Bir-birimizga yordam beraylik.|Давайте помогать друг другу.|3
思いがけない|おもいがけない|kutilmagan|неожиданный|[思いがけない]手紙が届いた。|Kutilmagan xat keldi.|Пришло неожиданное письмо.|2
思い切って|おもいきって|jur'at qilib, dangal|решившись, набравшись смелости|[思い切って]彼女に告白した。|Jur'at qilib, unga sevgimni izhor qildim.|Набравшись смелости, я признался ей.|2
思い切り|おもいきり|kuch boricha, maza qilib|изо всех сил, вволю|[思い切り]走った。|Kuchim boricha yugurdim.|Я бежал изо всех сил.|2
思いのほか|おもいのほか|kutilganidan ko'ra|сверх ожидания|仕事は[思いのほか]早く終わった。|Ish kutilganidan tez tugadi.|Работа закончилась раньше, чем думали.|2
およそ|およそ|taxminan|приблизительно|駅まで[およそ]十分です。|Bekatgacha taxminan o'n daqiqa.|До станции примерно десять минут.|2
かえって|かえって|aksincha, battar|наоборот, скорее|薬を飲んだら[かえって]悪くなった。|Dori ichsam, aksincha battar bo'ldim.|От лекарства стало, наоборот, хуже.|2
活発|かっぱつ|faol, harakatchan|активный, живой|娘は[活発]な子です。|Qizim harakatchan bola.|Моя дочь — живой ребёнок.|2
決まって|きまって|har safar, albatta|всегда, неизменно|日曜は[決まって]雨だ。|Yakshanba kuni har safar yomg'ir yog'adi.|По воскресеньям неизменно дождь.|2
結構|けっこう|ancha, durustgina|довольно, весьма|この店は[結構]おいしい。|Bu yerning ovqati ancha mazali.|Здесь довольно вкусно.|5
強引|ごういん|zo'ravon, majburlab|напористый, силой|[強引]に誘われた。|Meni zo'rlab taklif qilishdi.|Меня настойчиво затащили.|2
再三|さいさん|qayta-qayta|неоднократно|[再三]注意したが、直らない。|Qayta-qayta ogohlantirdim, tuzalmadi.|Я неоднократно предупреждал, но без толку.|2
差し支えない|さしつかえない|zarari yo'q, mumkin|можно, не помешает|[差し支えなければ]理由を教えてください。|Malol kelmasa, sababini ayting.|Если не возражаете, назовите причину.|2
早速|さっそく|darrov, o'sha zahoti|сразу же|[早速]返事を書いた。|Darrov javob yozdim.|Я сразу же написал ответ.|2
至急|しきゅう|zudlik bilan|срочно|[至急]連絡してください。|Zudlik bilan bog'laning.|Срочно свяжитесь со мной.|2
しきりに|しきりに|tez-tez, tinmay|то и дело, настойчиво|犬が[しきりに]ほえている。|It tinmay hurayapti.|Собака то и дело лает.|2
次第に|しだいに|asta-sekin, tobora|постепенно|空が[次第に]明るくなった。|Osmon asta-sekin yorishdi.|Небо постепенно посветлело.|2
しばしば|しばしば|tez-tez|часто|彼は[しばしば]学校を休む。|U tez-tez darsga kelmaydi.|Он часто пропускает школу.|2
シャイ|シャイ|uyatchan|застенчивый|弟は[シャイ]で人前に出ない。|Ukam uyatchan, odamlar oldiga chiqmaydi.|Брат застенчив и избегает публики.|2
若干|じゃっかん|bir oz, sal|немного, несколько|予定が[若干]変わりました。|Reja sal o'zgardi.|План немного изменился.|2
終始|しゅうし|boshidan oxirigacha|от начала до конца|会議は[終始]静かだった。|Majlis boshidan oxirigacha jim o'tdi.|Совещание от начала до конца прошло тихо.|2
従来|じゅうらい|avvalgi, shu paytgacha|прежний, до сих пор|[従来]の方法では時間がかかる。|Avvalgi usul ko'p vaqt oladi.|Прежний способ занимает много времени.|2
ずうずうしい|ずうずうしい|surbet|нахальный|列に割り込むなんて[ずうずうしい]。|Navbatga suqilish — surbetlik.|Лезть без очереди — нахальство.|2
スムーズ|スムーズ|silliq, muammosiz|гладкий, беспроблемный|交渉は[スムーズ]に進んだ。|Muzokara silliq o'tdi.|Переговоры прошли гладко.|2
せいぜい|せいぜい|ko'pi bilan|самое большее|参加者は[せいぜい]十人だ。|Qatnashchilar ko'pi bilan o'n kishi.|Участников самое большее десять.|2
相互に|そうごに|o'zaro|взаимно|[相互に]理解することが大切だ。|O'zaro tushunish muhim.|Важно взаимно понимать друг друга.|2
続々|ぞくぞく|ketma-ket|один за другим|客が[続々]と入ってきた。|Mijozlar ketma-ket kirib keldi.|Посетители входили один за другим.|2
そのうち|そのうち|yaqin orada, hali|вскоре, как-нибудь|[そのうち]会いましょう。|Yaqin orada uchrashaylik.|Как-нибудь встретимся.|2
ただの|ただの|oddiy, shunchaki|просто, обычный|それは[ただの]噂だ。|Bu shunchaki mish-mish.|Это просто слух.|2
たちまち|たちまち|bir zumda|мигом, тотчас|チケットは[たちまち]売り切れた。|Chiptalar bir zumda sotilib ketdi.|Билеты мигом раскупили.|2
たった|たった|bor-yo'g'i|всего лишь|財布には[たった]百円しかない。|Hamyonimda bor-yo'g'i yuz iyena bor.|В кошельке всего сто иен.|2
たとえ|たとえ|hatto (…sa ham)|даже если|[たとえ]反対されても行く。|Hatto qarshi bo'lishsa ham boraman.|Даже если будут против, я поеду.|2
たびたび|たびたび|tez-tez, qayta-qayta|часто, не раз|[たびたび]すみません。|Qayta-qayta bezovta qilganim uchun uzr.|Извините, что снова беспокою.|2
近く|ちかく|yaqin orada; yaqinida|вскоре; поблизости|[近く]新しい店ができる。|Yaqin orada yangi do'kon ochiladi.|Вскоре откроется новый магазин.|5
近々|ちかぢか|yaqin kunlarda|на днях, скоро|[近々]引っ越す予定です。|Yaqin kunlarda ko'chmoqchiman.|На днях собираюсь переехать.|2
ちっとも|ちっとも|hech, sira|нисколько|この本は[ちっとも]おもしろくない。|Bu kitob sira qiziq emas.|Эта книга нисколько не интересна.|4
ちょうど|ちょうど|rosa, ayni|ровно, как раз|今、[ちょうど]十二時だ。|Hozir rosa soat o'n ikki.|Сейчас ровно двенадцать.|4
とうとう|とうとう|nihoyat, oxir-oqibat|в конце концов|彼は[とうとう]来なかった。|U oxir-oqibat kelmadi.|Он так и не пришёл.|4
当分|とうぶん|hozircha, bir muddat|на какое-то время|[当分]休ませてください。|Bir muddat dam olishimga ruxsat bering.|Разрешите мне какое-то время отдохнуть.|2
どうも|どうも|(rahmat, uzr oldida) juda; nimagadir|весьма (со спасибо, извините); что-то|[どうも]ありがとうございます。|Katta rahmat.|Большое спасибо.|5
とっくに|とっくに|allaqachon|давным-давно|彼は[とっくに]帰ったよ。|U allaqachon ketgan.|Он давным-давно ушёл.|2
とても|とても|juda; (inkor bilan) hech ham|очень; (с отрицанием) никак|この本は[とても]面白い。|Bu kitob juda qiziq.|Эта книга очень интересная.|5
とりあえず|とりあえず|hozircha, avvalo|пока что, для начала|[とりあえず]ビールをください。|Hozircha pivo bering.|Для начала пиво, пожалуйста.|2
なお|なお|yanada; hanuz|ещё более; всё ещё|薬を飲めば[なお]いい。|Dori ichsangiz, yanada yaxshi.|Если выпить лекарство — ещё лучше.|2
なおさら|なおさら|ayniqsa, battar|тем более|だめと言われると[なおさら]見たい。|Mumkin emas deyishsa, battar ko'rgim keladi.|Когда говорят «нельзя», хочется ещё больше.|2
中でも|なかでも|ayniqsa, orasida|в особенности|果物の[中でも]桃が好きだ。|Mevalar orasida ayniqsa shaftolini yaxshi ko'raman.|Из фруктов особенно люблю персики.|2
なかなか|なかなか|ancha; (inkor bilan) sira|довольно; никак (с отрицанием)|バスが[なかなか]来ない。|Avtobus sira kelmayapti.|Автобус всё никак не идёт.|4
長年|ながねん|uzoq yillar|долгие годы|[長年]の夢がかなった。|Ko'p yillik orzum ushaldi.|Сбылась многолетняя мечта.|2
何より|なにより|hammadan ham|прежде всего, лучше всего|健康が[何より]大切だ。|Sog'liq hammadan muhim.|Здоровье важнее всего.|2
にわかに|にわかに|birdan|внезапно|空が[にわかに]暗くなった。|Osmon birdan qoraydi.|Небо внезапно потемнело.|2
恥ずかしがり|はずかしがり|uyatchan (odam)|стеснительный|娘は[恥ずかしがり]で、すぐ隠れる。|Qizim uyatchan, darrov yashirinadi.|Дочь стеснительная и сразу прячется.|2
はるか|はるか|ancha uzoq; ancha|далеко; намного|[はるか]遠くに山が見える。|Ancha uzoqda tog' ko'rinadi.|Далеко-далеко видны горы.|2
ひとまず|ひとまず|hozircha, avvaliga|пока, для начала|[ひとまず]休憩しよう。|Hozircha dam olaylik.|Давайте пока передохнём.|2
ひょっとしたら|ひょっとしたら|balki, ehtimol|может быть|[ひょっとしたら]間に合うかも。|Balki ulgurarmiz.|Может, и успеем.|2
ひょっとすると|ひょっとすると|mabodo, balki|возможно, чего доброго|[ひょっとすると]彼は知らないのだろう。|Balki u bilmasa kerak.|Возможно, он не знает.|2
ふと|ふと|beixtiyor, birdan|вдруг, случайно|[ふと]昔のことを思い出した。|Birdan eski kunlar esimga tushdi.|Мне вдруг вспомнилось прошлое.|2
ほうぼう|ほうぼう|har tomonda|повсюду|[ほうぼう]探したが見つからない。|Har tomondan qidirdim, topilmadi.|Искал повсюду, но не нашёл.|2
ほんの|ほんの|atigi, ozgina|всего лишь|[ほんの]少しだけ残っている。|Atigi ozgina qoldi.|Осталось совсем чуть-чуть.|2
まさか|まさか|nahotki|неужели|[まさか]彼が犯人だとは。|Nahotki u jinoyatchi bo'lsa.|Неужели преступник — он?|2
まさに|まさに|aynan|именно|これは[まさに]私が欲しかった物だ。|Bu aynan men xohlagan narsa.|Это именно то, что я хотел.|2
まして|まして|u yoqda tursin; ayniqsa|тем более, не говоря о|大人も難しいのに、[まして]子供には無理だ。|Kattalarga ham qiyin, bolalarni aytmasa ham bo'ladi.|И взрослым трудно, а детям тем более.|2
万が一|まんがいち|mabodo|в крайнем случае, не дай бог|[万が一]のために保険に入る。|Har ehtimolga qarshi sug'urta qilaman.|На всякий случай страхуюсь.|2
みっともない|みっともない|uyat, xunuk|неприличный, стыдный|人前で泣くなんて[みっともない]。|Odamlar oldida yig'lash uyat.|Плакать на людях — стыдно.|2
めっきり|めっきり|sezilarli darajada|заметно|[めっきり]寒くなった。|Sezilarli sovib qoldi.|Заметно похолодало.|2
めったに|めったに|(inkor bilan) kamdan-kam|редко (с отрицанием)|父は[めったに]怒らない。|Otam kamdan-kam jahl qiladi.|Отец редко сердится.|2
もしかしたら|もしかしたら|balki, ehtimol|может быть|[もしかしたら]雪が降るかもしれない。|Balki qor yog'ar.|Может быть, пойдёт снег.|3
もしかすると|もしかすると|ehtimol|возможно|[もしかすると]明日は休みかもしれない。|Ehtimol, ertaga dam olish kunidir.|Возможно, завтра выходной.|2
もはや|もはや|endi (allaqachon)|уже, больше не|[もはや]手遅れだ。|Endi kech bo'ldi.|Уже слишком поздно.|2
厄介|やっかい|mashmashali, bosh og'riq|хлопотный, проблемный|[厄介]な問題が起きた。|Bosh og'riq muammo chiqdi.|Возникла неприятная проблема.|2
やむをえず|やむをえず|noilojlikdan|вынужденно|雨で[やむをえず]中止した。|Yomg'ir tufayli noiloj bekor qildik.|Из-за дождя вынужденно отменили.|2
やむをえない|やむをえない|iloji yo'q, majburiy|неизбежный, ничего не поделаешь|遅れても[やむをえない]。|Kechiksa ham, iloji yo'q.|Если опоздает, ничего не поделаешь.|2
やや|やや|bir oz|немного|今日は[やや]寒い。|Bugun bir oz sovuq.|Сегодня немного холодно.|2
予想通り|よそうどおり|kutilganidek|как и ожидалось|結果は[予想通り]だった。|Natija kutilganidek chiqdi.|Результат был ожидаемым.|2
よっぽど|よっぽど|ancha, juda ham|гораздо; сильно|家で食べたほうが[よっぽど]おいしい。|Uyda yegan ancha mazali.|Дома гораздо вкуснее.|2
よほど|よほど|juda, rosa|весьма, должно быть очень|[よほど]疲れたのだろう。|Rosa charchagan bo'lsa kerak.|Должно быть, он очень устал.|2
わざわざ|わざわざ|atay, ovora bo'lib|специально (утруждая себя)|[わざわざ]来てくれてありがとう。|Ovora bo'lib kelganing uchun rahmat.|Спасибо, что специально пришёл.|2
割合|わりあい|ulush, nisbat|доля, соотношение|女性の[割合]が増えた。|Ayollar ulushi oshdi.|Доля женщин выросла.|4
ぐっと|ぐっと|keskin, ancha|намного, резко|今朝は[ぐっと]寒くなった。|Bugun ertalab keskin sovidi.|Сегодня утром резко похолодало.|2
まったく|まったく|butunlay; (inkor bilan) umuman|совершенно; совсем не|意味が[まったく]分からない。|Ma'nosini umuman tushunmayapman.|Совершенно не понимаю смысла.|3
まるで|まるで|xuddi, go'yo|словно, будто|[まるで]夢のようだ。|Xuddi tushdagidek.|Словно во сне.|3
よく|よく|yaxshi; tez-tez|хорошо; часто|[よく]図書館へ行く。|Kutubxonaga tez-tez boraman.|Часто хожу в библиотеку.|5
いつも|いつも|doim, har doim, hamisha|всегда|[いつも]七時に起きる。|Doim yettida turaman.|Всегда встаю в семь.|5
時々|ときどき|ba'zan, goho|иногда|[時々]自分で料理する。|Ba'zan o'zim ovqat qilaman.|Иногда готовлю сам.|5
もう|もう|allaqachon, endi|уже; больше не|宿題は[もう]終わりました。|Vazifa allaqachon tugadi.|Домашнее задание уже сделано.|5
まだ|まだ|hali|ещё (не)|朝ご飯は[まだ]です。|Hali nonushta qilmadim.|Я ещё не завтракал.|5
また|また|yana, tag'in|опять, снова|[また]来てください。|Yana keling.|Приходите ещё.|5
もっと|もっと|yana, ko'proq|ещё более|[もっと]ゆっくり話してください。|Sekinroq gapiring.|Говорите помедленнее.|5
少し|すこし|ozgina, biroz, sal|немного|日本語が[少し]分かる。|Yaponchani ozgina tushunaman.|Немного понимаю по-японски.|5
ちょっと|ちょっと|biroz, ozgina, sal|чуть-чуть, немного|[ちょっと]待ってください。|Biroz kutib turing.|Подождите немного.|5
たくさん|たくさん|ko'p|много|本が[たくさん]あります。|Kitob ko'p.|Много книг.|5
あまり|あまり|unchalik (inkor bilan)|не очень (с отрицанием)|テレビは[あまり]見ません。|Televizorni unchalik ko'rmayman.|Я не очень часто смотрю телевизор.|5
すぐに|すぐに|darhol, darrov, tezda|сразу|[すぐに]行きます。|Darrov boraman.|Сейчас же приду.|5
ゆっくり|ゆっくり|sekin, shoshmasdan|медленно, не спеша|[ゆっくり]歩きましょう。|Sekin yuraylik.|Пойдёмте не спеша.|5
まっすぐ|まっすぐ|to'g'ri|прямо|この道を[まっすぐ]行く。|Shu yo'ldan to'g'ri boraman.|Иду прямо по этой дороге.|5
一緒|いっしょ|birga, birgalikda|вместе|[一緒]に帰りましょう。|Birga qaytaylik.|Пойдём домой вместе.|5
初めて|はじめて|birinchi marta|впервые|[初めて]日本へ来ました。|Yaponiyaga birinchi marta keldim.|Я впервые приехал в Японию.|5
多分|たぶん|balki, ehtimol|наверное|彼は[多分]来ないでしょう。|U kelmasa kerak.|Он, наверное, не придёт.|5
段々|だんだん|asta-sekin|постепенно|[段々]寒くなってきた。|Asta-sekin sovib boryapti.|Постепенно холодает.|5
本当|ほんとう|rost, haqiqat, chindan|правда|その話は[本当]ですか。|Bu gap rostmi?|Это правда?|5
色々|いろいろ|har xil, turli|разный, всякий|店に[色々]な物がある。|Do'konda har xil narsa bor.|В магазине есть всякие вещи.|5
それから|それから|undan keyin, so'ngra|потом, затем|顔を洗って、[それから]朝ご飯を食べる。|Yuvinaman, keyin nonushta qilaman.|Умываюсь, потом завтракаю.|5
そして|そして|va, so'ng|и, затем|この店は安い。[そして]おいしい。|Bu joy arzon va mazali.|Здесь дёшево и вкусно.|5
しかし|しかし|lekin, ammo, biroq|однако|走った。[しかし]、間に合わなかった。|Yugurdim. Lekin ulgurmadim.|Я бежал. Однако не успел.|5
でも|でも|lekin, ammo|но|行きたい。[でも]時間がない。|Borgim bor. Lekin vaqt yo'q.|Хочу пойти. Но нет времени.|5
では|では|xo'sh, unda|итак, ну|[では]、始めましょう。|Xo'sh, boshladik.|Итак, начнём.|5
じゃあ|じゃあ|bo'pti, unda|ну, тогда|[じゃあ]、また明日。|Bo'pti, ertagacha.|Ну, до завтра.|5
それでは|それでは|unday bo'lsa, xo'sh|в таком случае|[それでは]、また来週。|Unday bo'lsa, kelasi haftagacha.|Тогда до следующей недели.|5
ああ|ああ|o, voy (undov)|ах, о|[ああ]、きれいな花ですね。|Voy, qanday chiroyli gul!|Ах, какой красивый цветок!|5
さあ|さあ|qani|ну, давай|[さあ]、行きましょう。|Qani, ketdik.|Ну, пойдём.|5
あ|あ|e, ha (esga tushganda)|о! (вспомнив)|[あ]、財布を忘れた。|E, hamyonim qolibdi.|Ой, я забыл кошелёк.|4
すっと|すっと|birdan, yengil|быстро, легко|痛みが[すっと]消えた。|Og'riq birdan yo'qoldi.|Боль сразу прошла.|4
大抵|たいてい|odatda, ko'pincha|обычно|日曜日は[大抵]家にいる。|Yakshanbada odatda uydaman.|По воскресеньям я обычно дома.|4
しっかり|しっかり|mahkam, puxta|крепко, как следует|手を[しっかり]持って。|Qo'limni mahkam ushla.|Держись за руку крепко.|4
もし|もし|agar, mabodo|если|[もし]雨なら、行きません。|Agar yomg'ir bo'lsa, bormayman.|Если будет дождь, не пойду.|4
ほとんど|ほとんど|deyarli|почти|宿題は[ほとんど]終わった。|Vazifa deyarli tugadi.|Домашнее задание почти готово.|4
一生懸命|いっしょうけんめい|jon-jahdi bilan, astoydil|изо всех сил|[一生懸命]働く。|Jon-jahdim bilan ishlayman.|Работаю изо всех сил.|4
すると|すると|shunda|и тут, тогда|窓を開けた。[すると]鳥が入ってきた。|Derazani ochdim. Shunda qush kirib keldi.|Я открыл окно. И тут влетела птица.|4
それに|それに|bundan tashqari, ustiga|к тому же|安いし、[それに]おいしい。|Arzon, ustiga mazali.|Дёшево и к тому же вкусно.|4
だから|だから|shuning uchun|поэтому|雨だ。[だから]出かけない。|Yomg'ir. Shuning uchun chiqmayman.|Дождь. Поэтому я не выйду.|4
それで|それで|shuning uchun, shunda|поэтому, и тогда|熱があった。[それで]休んだ。|Isitmam bor edi. Shuning uchun bormadim.|Была температура. Поэтому я не пошёл.|4
けれど|けれど|lekin, biroq|но, хотя|行きたい[けれど]、忙しい。|Borgim bor, lekin bandman.|Хочу пойти, но занят.|4
または|または|yoki|или|電話[または]メールで知らせてください。|Telefon yoki xat orqali xabar bering.|Сообщите по телефону или по почте.|4
やっと|やっと|nihoyat, zo'rg'a|наконец-то|[やっと]仕事が終わった。|Nihoyat ish tugadi.|Наконец-то работа закончена.|4
どんどん|どんどん|tez-tez, ketma-ket|быстро, вовсю|水が[どんどん]増える。|Suv tobora ko'payyapti.|Вода быстро прибывает.|4
もちろん|もちろん|albatta|конечно|[もちろん]、私も行きます。|Albatta, men ham boraman.|Конечно, я тоже пойду.|4
すっかり|すっかり|butunlay|совсем, полностью|風邪は[すっかり]治った。|Shamollashim butunlay o'tib ketdi.|Простуда совсем прошла.|4
はっきり|はっきり|aniq, ravshan|ясно, чётко|[はっきり]言ってください。|Aniq ayting.|Скажите ясно.|4
随分|ずいぶん|ancha, juda|весьма, довольно|今日は[随分]寒いですね。|Bugun ancha sovuq ekan.|Сегодня довольно холодно.|4
しばらく|しばらく|biroz vaqt, anchagina|некоторое время|[しばらく]ここで待ってください。|Biroz shu yerda kutib turing.|Подождите здесь некоторое время.|4
特に|とくに|ayniqsa|особенно|果物は[特に]りんごが好きだ。|Mevalardan ayniqsa olmani yoqtiraman.|Из фруктов особенно люблю яблоки.|4
ぜひ|ぜひ|albatta|обязательно, непременно|[ぜひ]遊びに来てください。|Albatta mehmonga keling.|Непременно приходите в гости.|4
きっと|きっと|albatta, shubhasiz|наверняка|明日は[きっと]晴れる。|Ertaga albatta havo ochiladi.|Завтра наверняка будет ясно.|4
まず|まず|avvalo|прежде всего|[まず]手を洗いましょう。|Avvalo qo'lni yuvaylik.|Прежде всего помоем руки.|4
大体|だいたい|taxminan, umuman|примерно, в основном|話は[大体]分かった。|Gapni umuman tushundim.|В основном я понял.|4
それほど|それほど|unchalik|настолько, не так уж|今日は[それほど]寒くない。|Bugun unchalik sovuq emas.|Сегодня не так уж холодно.|4
そんなに|そんなに|unchalik, bunchalik|так, настолько|[そんなに]急がないで。|Bunchalik shoshilma.|Не спеши так.|4
そろそろ|そろそろ|vaqti bo'ldi, endi|пора бы, скоро|[そろそろ]帰りましょう。|Endi qaytsak ham bo'lar.|Пора домой.|4
なるほど|なるほど|tushunarli, ha-a|понятно, вот оно что|[なるほど]、よく分かりました。|Tushunarli, yaxshi angladim.|Вот оно что, теперь понятно.|4
最も|もっとも|eng|наиболее, самый|世界で[最も]高い山に登る。|Dunyodagi eng baland toqqa chiqaman.|Поднимаюсь на самую высокую гору мира.|4
全然|ぜんぜん|umuman, mutlaqo|совсем не|お酒は[全然]飲みません。|Spirtli ichimlikni umuman ichmayman.|Я совсем не пью спиртного.|4
久しぶり|ひさしぶり|ko'pdan beri, anchadan keyin|давно не (виделись)|[久しぶり]に友達に会った。|Do'stim bilan anchadan beri endi ko'rishdim.|Я впервые за долгое время увиделся с другом.|4
大分|だいぶ|ancha|значительно, порядком|日本語が[大分]上手になった。|Yaponcham ancha yaxshilandi.|Мой японский заметно улучшился.|4
一杯|いっぱい|to'la; bir stakan|полно; один стакан|箱に本が[一杯]入っている。|Quti kitobga to'la.|Коробка полна книг.|4
やはり|やはり|baribir, kutilganidek|всё-таки, как и думал|[やはり]彼は来なかった。|Kutganimdek, u kelmadi.|Как я и думал, он не пришёл.|4
# Texnologiya va media
情報|じょうほう|ma'lumot, axborot|информация|インターネットで[情報]を集める。|Internetdan ma'lumot yig'aman.|Я собираю информацию в интернете.|3
検索|けんさく|qidiruv (internetda)|поиск (в интернете)|分からない言葉をスマホで[検索]した。|Tushunmagan so'zimni telefonda qidirdim.|Я поискал незнакомое слово в телефоне.|0
登録|とうろく|ro'yxatdan o'tish|регистрация|まず名前とメールを[登録]してください。|Avval ism va pochtangizni ro'yxatdan o'tkazing.|Сначала зарегистрируйте имя и почту.|1
保存|ほぞん|saqlash|сохранение|ファイルを[保存]するのを忘れた。|Faylni saqlashni unutibman.|Я забыл сохранить файл.|3
削除|さくじょ|o'chirib tashlash|удаление|古い写真を[削除]した。|Eski rasmlarni o'chirib tashladim.|Я удалил старые фотографии.|2
画面|がめん|ekran|экран|スマホの[画面]が割れてしまった。|Telefonimning ekrani sinib qoldi.|У телефона разбился экран.|0
更新|こうしん|yangilash|обновление|アプリを最新版に[更新]してください。|Ilovani eng so'nggi versiyaga yangilang.|Обновите приложение до последней версии.|0
通信|つうしん|aloqa|связь|山の中では[通信]ができない。|Tog'da aloqa ishlamaydi.|В горах нет связи.|3
発明|はつめい|ixtiro|изобретение|電話は誰が[発明]しましたか。|Telefonni kim ixtiro qilgan?|Кто изобрёл телефон?|3
記事|きじ|maqola|статья|この[記事]は多くの人に読まれている。|Bu maqolani ko'p odam o'qiyapti.|Эту статью читают многие.|3
放送|ほうそう|efirga uzatish|вещание, трансляция|その番組は毎週土曜日に[放送]される。|O'sha dastur har shanba efirga uzatiladi.|Эта программа выходит каждую субботу.|4
広告|こうこく|reklama|реклама|駅に大きな[広告]が出ている。|Bekatda katta reklama osilgan.|На станции висит большая реклама.|3
充電|じゅうでん|quvvatlash|зарядка|寝る前に携帯を[充電]する。|Uxlashdan oldin telefonni quvvatlayman.|Перед сном я заряжаю телефон.|0
設定|せってい|sozlama|настройка|言語の[設定]を日本語に変えた。|Til sozlamasini yaponchaga o'zgartirdim.|Я изменил настройку языка на японский.|1
便利|べんり|qulay|удобный|このアプリはとても[便利]だ。|Bu ilova juda qulay.|Это приложение очень удобное.|5
知らせ|しらせ|xabar, darak|известие, весть|その[知らせ]に彼女は青ざめた。|Bu xabardan uning rangi oqarib ketdi.|Услышав новость, она побледнела.|3
便り|たより|xat, darak|письмо, весточка|彼は彼女に[便り]を出した。|U qizga xat yubordi.|Он послал ей весточку.|3
人気|にんき|mashhurlik|популярность|サッカーは野球より[人気]だ。|Futbol beysboldan mashhurroq.|Футбол популярнее бейсбола.|3
通じる|つうじる|ulanmoq, tushunarli bo'lmoq|соединяться, быть понятым|電話が[通じません]。|Telefon ulanmayapti.|Телефон не работает.|3
流行|りゅうこう|moda|мода|[流行]はすぐ変わります。|Moda tez o'zgaradi.|Мода быстро меняется.|3
評判|ひょうばん|obro', nom chiqarish|репутация|彼は学生の間で[評判]がよい。|Talabalar orasida uning obro'si yaxshi.|У него хорошая репутация среди студентов.|3
出版|しゅっぱん|nashr qilish|издание, публикация|彼の新しい小説が来月[出版]される。|Uning yangi romani kelasi oy nashr etiladi.|Его новый роман выйдет в печать в следующем месяце.|3
伝言|でんごん|og'zaki xabar|сообщение, послание|私に何か[伝言]はありますか。|Menga biror gap qoldirishdimi?|Есть какие-нибудь сообщения для меня?|3
配達|はいたつ|yetkazib berish|доставка|日曜日に[配達]していますか。|Yakshanba kuni yetkazib berasizlarmi?|Вы осуществляете доставку по воскресеньям?|3
書物|しょもつ|kitob (rasmiy)|книга|ヒトは[書物]を書く唯一の動物である。|Inson kitob yozadigan yagona jonzot.|Человек - единственное животное, которое пишет книги.|3
郵便|ゆうびん|pochta|почта|それを[郵便]で送ってくれ。|Buni pochta orqali yubor.|Отправь это по почте.|3
著者|ちょしゃ|muallif|автор|私はその[著者]と知り合いである。|Men o'sha muallifni taniyman.|Я знаком с автором.|3
発行|はっこう|nashr, chiqarish|выпуск, издание|戦争の資金を調達するために公債が[発行]された。|Urushga mablag' yig'ish uchun obligatsiya chiqarildi.|Для финансирования войны были выпущены облигации.|3
宣伝|せんでん|reklama, targ'ibot|реклама, пропаганда|彼らは新型車をテレビで[宣伝]した。|Ular yangi mashinani televizorda reklama qildi.|Они рекламировали по телевизору новую модель автомобиля.|3
章|しょう|bob|глава|退屈な[章]を飛ばして読む。|Zerikarli bobni tashlab o'qiyman.|Я читаю, пропуская скучные главы.|3
携帯|けいたい|yonda olib yurish; mobil telefon|ношение с собой; мобильный|イギリスは警官が銃を[携帯]しない国です。|Angliyada politsiyachilar qurol olib yurmaydi.|Англия — это страна, в которой полицейские не носят оружие.|3
原稿|げんこう|qo'lyozma|рукопись|編集者は[原稿]にさっと目を通した。|Muharrir qo'lyozmani tez ko'zdan kechirdi.|Редактор пробежал глазами рукопись.|2
書店|しょてん|kitob do'koni|книжный магазин|私はこの本を丸善[書店]で買った。|Bu kitobni Maruzen kitob do'konidan oldim.|Я купил эту книгу в книжном магазине Марузэн.|2
普及|ふきゅう|ommalashish|распространение|電子商取引が急速に[普及]し始めた。|Elektron savdo tez ommalasha boshladi.|Электронная торговля начала быстро распространяться.|2
百科事典|ひゃっかじてん|ensiklopediya|энциклопедия|この[百科事典]は検索に便利である。|Bu ensiklopediya qidirishga qulay.|В этой энциклопедии удобно находить информацию.|2
受話器|じゅわき|telefon go'shagi|телефонная трубка|彼女は黙って[受話器]を置いた。|U indamay go'shakni qo'ydi.|Она молча повесила трубку.|2
公表|こうひょう|ommaga e'lon qilish|обнародование|彼は彼女との婚約を[公表した]。|U unashtirilganini e'lon qildi.|Он официально объявил о помолвке с ней.|2
書籍|しょせき|kitoblar|книги|私は[書籍]売り場を担当している。|Men kitob bo'limiga mas'ulman.|Я заведую книжным отделом.|2
表紙|ひょうし|muqova|обложка|彼女は[表紙]がボロボロの本をかかえていた。|U muqovasi titilgan kitob ko'tarib yurardi.|В руке она держала книгу в изодранной обложке.|2
速達|そくたつ|tezkor pochta|срочная почта|これを[速達]で出してください。|Buni tezkor pochtada jo'nating.|Отправьте это экспресс-почтой, пожалуйста.|2
船便|ふなびん|kema pochtasi|морская почта|[船便]で出してください。|Kema orqali jo'nating.|Отправьте это морской почтой.|2
接続|せつぞく|ulanish|соединение, подключение|インターネットの[接続]が遮断された。|Internet uzilib qoldi.|Моё соединение с Интернетом прервалось.|2
複写|ふくしゃ|nusxa ko'chirish|копирование|エジソンは[複写]の装置を発明した。|Edison nusxa ko'chirish qurilmasini ixtiro qilgan.|Эдисон изобрел копировальный аппарат.|2
報道|ほうどう|matbuot xabari|сообщение СМИ|この[報道]はまだ確かではない。|Bu xabar hali aniq emas.|Пока что эта информация не подтверждена.|1
著書|ちょしょ|yozgan kitobi|(чья-л.) книга|彼は私の[著書]に言及した。|U mening kitobimni tilga oldi.|Он упомянул о моём произведении.|1
好評|こうひょう|yaxshi baho|хорошие отзывы|劇の批評はおしなべて[好評]だった。|Spektakl taqrizlari umuman ijobiy bo'ldi.|Отзывы о пьесе были в целом благоприятными.|1
購読|こうどく|obuna|подписка|うちは新聞を[購読]しています。|Biz gazetaga obunamiz.|Мы выписываем газету.|1
改訂|かいてい|qayta ishlangan nashr|переработка (издания)|この辞書の[改訂]には６年かかった。|Bu lug'atni qayta ishlashga olti yil ketdi.|Пересмотр этого словаря занял шесть лет.|1
長編|ちょうへん|uzun asar, roman|крупное произведение|カフカは[長篇]より短篇の方が好きです。|Kafkaning romanidan ko'ra hikoyalari yoqadi.|У Кафки короткие произведения мне нравятся больше, чем длинные.|1
宛|あて|...nomiga (xat)|адресовано (кому-л.)|その手紙は私[宛に]来た。|O'sha xat mening nomimga keldi.|То письмо пришло на моё имя.|1
小包|こづつみ|kichik jo'natma|посылка|この[小包]をすぐ送りたい。|Bu jo'natmani darrov yubormoqchiman.|Я хочу сразу отправить эту посылку.|3
載る|のる|bosilib chiqmoq (matbuotda)|быть напечатанным|どの新聞にも彼の詳しい人相書きが[載った]。|Uning batafsil tasviri barcha gazetalarda chiqdi.|Его подробные приметы напечатали все газеты.|3
記者|きしゃ|muxbir|журналист, репортёр|[記者]は話されたことはすべて書き留めた。|Muxbir aytilganlarning hammasini yozib oldi.|Репортёр записал всё сказанное.|3
聖書|せいしょ|Injil|Библия|君は[聖書]に手をのせて誓うべきだ。|Injilga qo'lingni qo'yib qasam ichishing kerak.|Тебе следует поклясться, положив руку на Библию.|1
流行る|はやる|urf bo'lmoq|быть в моде|今何が[流行っています]か。|Hozir nima urfda?|Что сейчас в моде?|3
行|ぎょう|qator (matnda)|строка|彼は１０[行]に１０個の間違いをした。|U o'n qatorda o'nta xato qildi.|Он сделал десять ошибок в десяти строках.|2
印刷|いんさつ|chop etish|печать|この本は英国で[印刷]された。|Bu kitob Angliyada chop etilgan.|Эта книга напечатана в Англии.|3
通知|つうち|xabarnoma|уведомление|おって[通知]があるまで待て。|Xabar kelguncha kuting.|Ждите до дальнейшего уведомления.|2
意義深い|いぎぶかい|chuqur ma'noli, ahamiyatli|глубоко значимый|[意義深い]一日になった。|Bu kun juda ahamiyatli bo'ldi.|День получился значимым.|2
インストール|インストール|(dastur) o'rnatish|установка (программы)|アプリを[インストール]する。|Ilovani o'rnataman.|Устанавливаю приложение.|2
インタビュー|インタビュー|intervyu, suhbat|интервью|選手に[インタビュー]した。|Sportchidan intervyu oldim.|Я взял интервью у спортсмена.|2
ウェブサイト|ウェブサイト|veb-sayt|веб-сайт|会社の[ウェブサイト]を見てください。|Kompaniya saytini ko'ring.|Посмотрите веб-сайт компании.|2
映像|えいぞう|tasvir, video|изображение, видеоряд|ニュースで事故の[映像]を見た。|Yangiliklarda avariya tasvirini ko'rdim.|В новостях я видел кадры аварии.|2
大まか|おおまか|umumiy, taxminiy|приблизительный, в общих чертах|計画を[大まか]に説明した。|Rejani umumiy tushuntirdim.|Я объяснил план в общих чертах.|2
主|おも|asosiy|основной, главный|[主]な原因は不注意だ。|Asosiy sabab ehtiyotsizlik.|Основная причина — невнимательность.|2
音声|おんせい|ovoz, tovush|звук, голос|[音声]が聞こえません。|Ovoz eshitilmayapti.|Звука не слышно.|2
オンラインショップ|オンラインショップ|onlayn do'kon (オンライン〜: onlayn)|интернет-магазин|[オンラインショップ]で靴を買った。|Onlayn do'kondan poyabzal oldim.|Я купил обувь в интернет-магазине.|2
起動|きどう|ishga tushirish (kompyuter)|запуск|パソコンの[起動]が遅い。|Kompyuter sekin ishga tushyapti.|Компьютер медленно запускается.|2
興味深い|きょうみぶかい|qiziqarli, e'tiborga loyiq|интересный, любопытный|[興味深い]話を聞いた。|Qiziqarli gap eshitdim.|Я услышал любопытную историю.|2
くだらない|くだらない|arzimas, bema'ni|глупый, пустяковый|[くだらない]ことで怒るな。|Arzimas narsaga jahl qilma.|Не злись из-за пустяков.|2
グラフ|グラフ|grafik, diagramma|график|売上を[グラフ]にする。|Savdoni grafikka solaman.|Представляю продажи в виде графика.|2
広告費|こうこくひ|reklama xarajati (〜費: xarajat)|расходы на рекламу|[広告費]を減らす。|Reklama xarajatini kamaytiramiz.|Сокращаем расходы на рекламу.|2
コピー|コピー|nusxa|копия|資料を[コピー]してください。|Hujjatdan nusxa oling.|Скопируйте материалы.|4
コマーシャル|コマーシャル|televizion reklama|рекламный ролик|テレビの[コマーシャル]で見た。|Televizor reklamasida ko'rdim.|Я видел это в телерекламе.|2
再インストール|さいインストール|qayta o'rnatish (再〜: qayta)|переустановка|ソフトを[再インストール]した。|Dasturni qayta o'rnatdim.|Я переустановил программу.|2
再起動|さいきどう|qayta ishga tushirish|перезагрузка|パソコンを[再起動]する。|Kompyuterni qayta ishga tushiraman.|Перезагружаю компьютер.|2
再放送|さいほうそう|qayta namoyish|повторный показ|ドラマの[再放送]を見る。|Serialning qayta namoyishini ko'raman.|Смотрю повтор сериала.|2
撮影|さつえい|suratga olish|съёмка|館内での[撮影]は禁止です。|Bino ichida suratga olish taqiqlanadi.|Съёмка в помещении запрещена.|2
ジャーナリスト|ジャーナリスト|jurnalist|журналист|[ジャーナリスト]として世界を回る。|Jurnalist sifatida dunyoni kezaman.|Езжу по миру как журналист.|2
縮小|しゅくしょう|kichraytirish|уменьшение|写真を[縮小]して印刷する。|Rasmni kichraytirib chop etaman.|Печатаю фото, уменьшив его.|2
取材|しゅざい|material yig'ish (jurnalist)|сбор материала, репортаж|記者が事件を[取材]する。|Muxbir voqea bo'yicha material yig'adi.|Журналист собирает материал о происшествии.|2
受信|じゅしん|qabul qilish (xabar)|приём (сообщения)|メールを[受信]した。|Elektron xat keldi.|Я получил электронное письмо.|2
消去|しょうきょ|o'chirib tashlash|удаление, стирание|古いデータを[消去]した。|Eski ma'lumotni o'chirdim.|Я удалил старые данные.|2
衝撃的|しょうげきてき|larzaga soluvchi|шокирующий|[衝撃的]なニュースだった。|Larzaga soladigan yangilik bo'ldi.|Это была шокирующая новость.|2
ショッキング|ショッキング|dahshatli, larzali|шокирующий|[ショッキング]な映像が流れた。|Dahshatli tasvir ko'rsatildi.|Показали шокирующие кадры.|2
図|ず|chizma, rasm|рисунок, схема|[図]を見て組み立てる。|Chizmaga qarab yig'aman.|Собираю, глядя на схему.|3
制作|せいさく|(asar) yaratish|создание (произведения)|テレビ番組を[制作]する。|Teleko'rsatuv tayyorlayman.|Создаю телепередачу.|2
送受信|そうじゅしん|yuborish va qabul qilish|отправка и приём|メールの[送受信]ができない。|Elektron xat yuborib ham, olib ham bo'lmayapti.|Почта не отправляется и не принимается.|2
送信|そうしん|yuborish (xabar)|отправка (сообщения)|間違えてメールを[送信]した。|Xatni adashib yuborib qo'ydim.|Я по ошибке отправил письмо.|2
挿入|そうにゅう|joylashtirish, qo'yish|вставка|文に写真を[挿入]する。|Matnga rasm qo'yaman.|Вставляю фото в текст.|2
そのまま|そのまま|o'z holicha|как есть, без изменений|[そのまま]で食べられます。|O'zini shundoq yesa bo'ladi.|Можно есть прямо так.|3
ソフト|ソフト|dastur|программа (софт)|新しい[ソフト]を入れた。|Yangi dastur o'rnatdim.|Я установил новую программу.|2
タイトル|タイトル|sarlavha, nom|название, заголовок|本の[タイトル]を忘れた。|Kitobning nomini unutdim.|Я забыл название книги.|2
ダウンロード|ダウンロード|yuklab olish|скачивание|アプリを[ダウンロード]した。|Ilovani yuklab oldim.|Я скачал приложение.|2
立ち上げる|たちあげる|tashkil etmoq, ishga tushirmoq|основать; запустить|友達と会社を[立ち上げた]。|Do'stim bilan kompaniya tuzdik.|Мы с другом основали компанию.|2
旅番組|たびばんぐみ|sayohat ko'rsatuvi (〜番組: ko'rsatuv)|передача о путешествиях|日曜に[旅番組]を見る。|Yakshanbada sayohat ko'rsatuvini ko'raman.|По воскресеньям смотрю передачу о путешествиях.|2
朝刊|ちょうかん|ertalabki gazeta|утренняя газета|父は毎朝[朝刊]を読む。|Otam har tong gazeta o'qiydi.|Отец каждое утро читает утреннюю газету.|2
著名人|ちょめいじん|taniqli shaxs|знаменитость|式に[著名人]が集まった。|Marosimga taniqli shaxslar yig'ildi.|На церемонии собрались знаменитости.|2
通信速度|つうしんそくど|aloqa tezligi (通信〜: aloqa)|скорость связи|[通信速度]が遅い。|Aloqa tezligi past.|Медленная скорость связи.|2
データ|データ|ma'lumot|данные|[データ]を保存してください。|Ma'lumotni saqlang.|Сохраните данные.|2
添付|てんぷ|ilova qilish|прикрепление (файла)|メールに写真を[添付]する。|Xatga rasm ilova qilaman.|Прикрепляю фото к письму.|2
ドラマ|ドラマ|serial|сериал, драма|毎晩[ドラマ]を見る。|Har kecha serial ko'raman.|Каждый вечер смотрю сериал.|3
入手|にゅうしゅ|qo'lga kiritish|приобретение|貴重な情報を[入手]した。|Qimmatli ma'lumotni qo'lga kiritdim.|Я получил ценную информацию.|2
表|ひょう|jadval|таблица|結果を[表]にまとめる。|Natijani jadvalga solaman.|Свожу результаты в таблицу.|3
ファイル|ファイル|fayl; papka|файл; папка|[ファイル]を開いてください。|Faylni oching.|Откройте файл.|2
フォント|フォント|shrift|шрифт|[フォント]を大きくする。|Shriftni kattalashtiraman.|Увеличиваю шрифт.|2
不適切|ふてきせつ|noo'rin|неуместный|[不適切]な発言を謝った。|Noo'rin gapi uchun uzr so'radi.|Он извинился за неуместное высказывание.|2
不適当|ふてきとう|mos kelmaydigan|неподходящий|この場所は会議に[不適当]だ。|Bu joy majlisga mos emas.|Это место не подходит для собрания.|2
プリントアウト|プリントアウト|bosib chiqarish|распечатка|地図を[プリントアウト]する。|Xaritani bosib chiqaraman.|Распечатываю карту.|2
プログラム|プログラム|dastur|программа|音楽会の[プログラム]をもらう。|Konsert dasturini olaman.|Беру программу концерта.|2
ホームページ|ホームページ|bosh sahifa, sayt|сайт, главная страница|詳しくは[ホームページ]をご覧ください。|Batafsil saytimizda.|Подробности смотрите на сайте.|2
本格的|ほんかくてき|haqiqiy, jiddiy|настоящий, полномасштабный|[本格的]なイタリア料理を食べた。|Haqiqiy italyancha ovqat yedim.|Я поел настоящей итальянской еды.|2
マスコミ|マスコミ|OAV, matbuot|СМИ|事件が[マスコミ]に出た。|Voqea matbuotga chiqdi.|Происшествие попало в СМИ.|2
見出し|みだし|sarlavha (gazeta)|заголовок|新聞の[見出し]だけ読む。|Gazetaning faqat sarlavhalarini o'qiyman.|Читаю только заголовки газет.|2
魅力的|みりょくてき|jozibali|привлекательный|彼女の笑顔は[魅力的]だ。|Uning tabassumi jozibali.|У неё привлекательная улыбка.|2
メール|メール|elektron xat|электронное письмо|後で[メール]を送ります。|Keyin xat yuboraman.|Позже отправлю письмо.|4
メディア|メディア|OAV, media|медиа|[メディア]の影響は大きい。|Media ta'siri katta.|Влияние медиа велико.|2
モニター|モニター|monitor|монитор|[モニター]が急に消えた。|Monitor birdan o'chib qoldi.|Монитор вдруг погас.|2
夕刊|ゆうかん|kechki gazeta|вечерняя газета|[夕刊]に事故の記事が出た。|Kechki gazetada halokat haqida yozildi.|В вечерней газете написали об аварии.|2
有名人|ゆうめいじん|mashhur odam|знаменитость|町で[有名人]を見た。|Ko'chada mashhur odamni ko'rdim.|Я видел на улице знаменитость.|2
テレビ|テレビ|televizor|телевизор|[テレビ]でニュースを見る。|Televizorda yangilik ko'raman.|Смотрю новости по телевизору.|5
ラジオ|ラジオ|radio|радио|[ラジオ]で日本語を聞く。|Radioda yaponcha tinglayman.|Слушаю японский по радио.|5
新聞|しんぶん|gazeta|газета|父は朝、[新聞]を読む。|Otam ertalab gazeta o'qiydi.|Отец утром читает газету.|5
雑誌|ざっし|jurnal|журнал|駅で[雑誌]を買った。|Bekatda jurnal oldim.|Я купил журнал на станции.|5
ニュース|ニュース|yangilik, xabar|новости|今朝の[ニュース]を聞きましたか。|Ertalabki yangilikni eshitdingizmi?|Вы слышали утренние новости?|5
カメラ|カメラ|fotoapparat, kamera|фотоаппарат|新しい[カメラ]が欲しい。|Yangi fotoapparat xohlayman.|Хочу новый фотоаппарат.|5
フィルム|フィルム|plyonka|плёнка|古いカメラに[フィルム]を入れる。|Eski kameraga plyonka solaman.|Вставляю плёнку в старый фотоаппарат.|5
レコード|レコード|plastinka; rekord|пластинка; рекорд|父は古い[レコード]を聞く。|Otam eski plastinka tinglaydi.|Отец слушает старые пластинки.|5
テープレコーダー|テープレコーダー|magnitofon|магнитофон|[テープレコーダー]で声をとる。|Ovozni magnitofonga yozaman.|Записываю голос на магнитофон.|5
パソコン|パソコン|kompyuter|персональный компьютер|[パソコン]でメールを書く。|Kompyuterda xat yozaman.|Пишу письмо на компьютере.|4
コンピューター|コンピューター|kompyuter|компьютер|[コンピューター]が動かない。|Kompyuter ishlamayapti.|Компьютер не работает.|4
ワープロ|ワープロ|matn yozish qurilmasi (eski)|текстовый процессор (устар.)|昔は[ワープロ]で書いた。|Ilgari matnni maxsus qurilmada yozishgan.|Раньше печатали на текстовом процессоре.|4
ファックス|ファックス|faks|факс|書類を[ファックス]で送る。|Hujjatni faksda jo'nataman.|Отправляю документ факсом.|4
ステレオ|ステレオ|stereo|стереосистема|[ステレオ]で音楽を聞く。|Stereoda musiqa tinglayman.|Слушаю музыку на стереосистеме.|4
スクリーン|スクリーン|ekran|экран|大きい[スクリーン]で映画を見る。|Katta ekranda kino ko'raman.|Смотрю фильм на большом экране.|4
番組|ばんぐみ|ko'rsatuv, dastur|передача, программа|好きな[番組]は何ですか。|Qaysi ko'rsatuvni yoqtirasiz?|Какая ваша любимая передача?|4
アナウンサー|アナウンサー|diktor, boshlovchi|диктор|妹は[アナウンサー]になりたい。|Singlim diktor bo'lmoqchi.|Сестра хочет стать диктором.|4
電報|でんぽう|telegramma|телеграмма|昔は[電報]を打った。|Ilgari telegramma yuborishgan.|Раньше посылали телеграммы.|4
新聞社|しんぶんしゃ|gazeta tahririyati|редакция газеты|兄は[新聞社]で働く。|Akam gazeta tahririyatida ishlaydi.|Брат работает в редакции газеты.|4
技術|ぎじゅつ|texnika, texnologiya, mahorat|технология, техника|日本の[技術]は高い。|Yaponiya texnologiyasi yuqori.|В Японии высокие технологии.|4
ベル|ベル|qo'ng'iroq|звонок|[ベル]が鳴りました。|Qo'ng'iroq chalindi.|Прозвенел звонок.|4
# Vaqt va miqdor
全て|すべて|hammasi, barchasi|все, всё|人間は[全て]平等である。|Barcha insonlar tengdir.|Все люди равны.|3
以前|いぜん|ilgari|раньше, прежде|[以前]ここに古い寺があった。|Ilgari bu yerda eski ibodatxona bor edi.|Раньше здесь был старинный храм.|3
数|かず|son, miqdor|число, количество|パンを常食にする日本人の[数]は増えた。|Asosan non yeydigan yaponlar soni ko'paydi.|Количество японцев, в нормальный рацион которых входит хлеб, возросло.|3
年間|ねんかん|yil davomida|в течение ... лет|私は三[年間]日記をつけ続けた。|Uch yil uzluksiz kundalik yuritdim.|Я три года вела дневник.|3
現在|げんざい|hozirgi vaqt|настоящее время, сейчас|[現在]は舞子に住んでいません。|Hozir Mayko shahrida yashamayman.|В настоящее время я не живу в Майго.|3
年齢|ねんれい|yosh|возраст|彼の[年齢]は彼女の倍である。|Uning yoshi qiznikidan ikki baravar katta.|Он вдвое старше её.|3
約|やく|taxminan|примерно|中国の人口は日本の[約]8倍です。|Xitoy aholisi Yaponiyanikidan taxminan 8 baravar ko'p.|Население Китая примерно в восемь раз больше населения Японии.|3
経つ|たつ|(vaqt) o'tmoq|проходить (о времени)|時間がどんどん[経った]。|Vaqt tez o'taverdi.|Время пролетело быстро.|3
過去|かこ|o'tmish|прошлое|[過去]のことをくよくよするな。|O'tgan ishga kuyinaverma.|Не беспокойся о прошлом.|3
当時|とうじ|o'sha paytda|в то время|[当時]彼は音楽に没頭していた。|O'sha paytda u musiqaga berilgan edi.|В то время он посвящал всего себя музыке.|3
先日|せんじつ|yaqinda, o'tgan kuni|на днях|僕は[先日]この本を買った。|Bu kitobni yaqinda sotib oldim.|Я купил эту книгу недавно.|3
際|さい|...gan paytda|в случае, во время|火事の[際]は１１９番に電話してください。|Yong'in chiqqanda 119 ga qo'ng'iroq qiling.|При пожаре звонить 119.|3
大部分|だいぶぶん|katta qismi|большая часть|[大部分]の日本車は信頼できる。|Yapon mashinalarining ko'pi ishonchli.|В основном японские машины сделаны надёжно.|3
増加|ぞうか|ko'payish|увеличение|交通事故の数は[増加]しつつあるようだ。|Yo'l hodisalari soni ko'payayotganga o'xshaydi.|Количество дорожно-транспортных происшествий, похоже, растет.|3
正午|しょうご|tush payti (soat 12)|полдень|彼は[正午]まで来なかった。|U tushgacha kelmadi.|До полудня он не пришёл.|3
現代|げんだい|hozirgi zamon|современность|彼は[現代の]ショパンである。|U — zamonamizning Shopeni.|Он Шопен наших дней.|3
加える|くわえる|qo'shmoq|добавлять|３に５を[加える]と８になる。|Uchga beshni qo'shsa, sakkiz bo'ladi.|Три плюс пять будет восемь.|3
以来|いらい|...dan beri|с тех пор|彼は妻が死んで[以来]酒を飲む癖がついた。|Xotini vafot etgandan beri u ichishga o'rgandi.|После смерти жены он пристрастился к алкоголю.|3
全体|ぜんたい|butun|целое, весь|町[全体]が停電になった。|Butun shaharda chiroq o'chdi.|По всему городу отключилось электричество.|3
近頃|ちかごろ|so'nggi paytda|в последнее время|彼女は[近頃]太ってきた。|U so'nggi paytda semiryapti.|Она в последнее время набрала вес.|3
一生|いっしょう|butun umr|вся жизнь|彼は[一生]を研究にささげた。|U butun umrini tadqiqotga bag'ishladi.|Он посвятил свою жизнь исследованиям.|3
最終|さいしゅう|oxirgi|последний|[最終]の列車にちょうど間に合った。|Oxirgi poyezdga zo'rg'a ulgurdim.|Мы как раз успели на последнюю электричку.|3
世紀|せいき|asr|век|１９[世紀]には産業革命が起こった。|19-asrda sanoat inqilobi yuz berdi.|В 19-ом веке произошла промышленная революция.|3
部分|ぶぶん|qism|часть|１８世紀の流行は胸の[部分]を強調していた。|18-asr modasi ko'krak qismini bo'rttirib ko'rsatardi.|Мода восемнадцатого века подчеркивала линию груди.|3
無し|なし|yo'q, ...siz|без, нет|備えあれば患い[無し]。|Ehtiyot bo'lganni Xudo asraydi.|Бережёного бог бережёт.|3|Tayyorgarlik bo'lsa, tashvish yo'q
計算|けいさん|hisoblash|вычисление, счёт|彼は[計算]が得意だ。|U hisob-kitobga usta.|Арифметика - его сильная сторона.|3
全|ぜん|barcha, butun|весь, целый|核兵器は[全]人類への脅威である。|Yadro quroli butun insoniyatga tahdiddir.|Ядерное оружие - угроза всему человечеству.|3
数える|かぞえる|sanamoq|считать|１から１０まで[数え]なさい。|Birdan o'ngacha sanang.|Сосчитай от одного до десяти.|3
量|りょう|miqdor|количество|彼女はかなりの[量]の酒を飲んだ。|U ancha ko'p ichdi.|Она выпила довольно много.|3
計る|はかる|o'lchamoq (harorat, vaqt)|измерять|まず体温を[計りましょう]。|Avval haroratingizni o'lchaylik.|Первым делом мы померим тебе температуру.|3
今後|こんご|bundan buyon|впредь|[今後]気をつけなくてはなりません。|Bundan buyon ehtiyot bo'lish kerak.|Впредь будьте осторожны.|3
残り|のこり|qolgani|остаток, остальные|５人の囚人は捕まったが、[残り]３人は今も逃走中だ。|Besh mahbus tutildi, qolgan uchtasi hali qochib yuribdi.|Пятеро заключенных были пойманы, но трое оставшихся до сих пор в бегах.|3
少々|しょうしょう|biroz, ozgina|немного (вежл.)|[少々]お待ちいただけますか。|Biroz kutib tura olasizmi?|Вы не могли бы немного подождать?|3
時期|じき|davr, payt|период, время|それが私の人生の中で最も悲しい[時期]でした。|Bu hayotimning eng g'amgin davri edi.|Это было самое печальное время в моей жизни.|3
生涯|しょうがい|umr bo'yi, umr|жизнь (вся)|彼は幸せな[生涯]を送った。|U baxtli umr kechirdi.|Он прожил счастливую жизнь.|3
未来|みらい|kelajak|будущее|教育は[未来]への投資である。|Ta'lim — kelajakka sarmoya.|Образование - это вложение в будущее.|3
永遠|えいえん|abadiylik|вечность|麗しの友よ、私にとってあなたは[永遠]に若いのだ。|Go'zal do'stim, men uchun siz abadiy yoshsiz.|Для меня, дорогой друг, ты всегда будешь молодым.|3
遅れ|おくれ|kechikish|задержка|私達は多少の[遅れ]を考慮に入れなければいけません。|Biroz kechikishni hisobga olishimiz kerak.|Мы должны принять в расчет и небольшую задержку по времени.|3
平均|へいきん|o'rtacha|среднее|彼女は週[平均]１０ポンド稼ぐ。|U haftasiga o'rtacha 10 funt topadi.|Она зарабатывает в среднем десять фунтов в неделю.|3
多少|たしょう|ozmi-ko'pmi, biroz|более-менее, немного|[多少]あとが残るかもしれません。|Biroz iz qolishi mumkin.|Могут остаться несколько шрамов.|3
時刻|じこく|vaqt, soat|время, час|そろそろ寝る[時刻]だ。|Uxlaydigan vaqt bo'ldi.|Пора спать.|3
永久|えいきゅう|mangu, butunlay|навечно|彼は[永久に]アフリカを去った。|U Afrikani butunlay tark etdi.|Он навсегда покинул Африку.|3
数字|すうじ|raqam|цифра|彼はその[数字]を合計した。|U raqamlarni jamladi.|Он подвёл итог.|3
等しい|ひとしい|teng|равный|１ドルは１００セントに[等しい]。|Bir dollar 100 sentga teng.|Доллар равен ста центам.|3
大半|たいはん|ko'pchiligi|большая часть|法律用語の[大半]は素人にはわかりにくい。|Huquqiy atamalarning ko'pi oddiy odamga tushunarsiz.|Юридическая терминология непонятна для большинства непрофессионалов.|3
単位|たんい|birlik; kredit (o'qishda)|единица; зачётный балл|卵は１ダース[単位]で売られる。|Tuxum o'n ikkitalab sotiladi.|Яйца продаются дюжинами.|3
一度に|いちどに|bir yo'la|за один раз|彼は[一度に]６個の箱を運んだ。|U bir yo'la oltita quti ko'tardi.|Он нес шесть коробок разом.|3
期間|きかん|muddat, davr|период, срок|どのくらいの[期間]英語を勉強しているのですか。|Ingliz tilini qancha vaqtdan beri o'rganyapsiz?|Как долго Вы изучаете английский?|3
途端|とたん|...gan zahoti|как только|先生が教室から離れた[途端]、ガヤガヤと騒がしくなった。|O'qituvchi sinfdan chiqqan zahoti shovqin boshlandi.|Как только учитель вышел из аудитории, начался жуткий галдёж.|3
減少|げんしょう|kamayish|уменьшение|この村の人口は[減少]した。|Bu qishloq aholisi kamaydi.|Население деревни сократилось.|3
開始|かいし|boshlanish|начало|試合[開始]は午後２時です。|O'yin soat 14 da boshlanadi.|Игра начнется в 2 часа дня.|3
普段|ふだん|odatda|обычно|私は[普段]６時に目が覚める。|Odatda soat oltida uyg'onaman.|Обычно я просыпаюсь в шесть.|3
末|まつ|oxiri (davr)|конец (периода)|結婚式は十月[末]に行われる。|To'y oktabr oxirida bo'ladi.|Свадьба состоится в конце октября.|3
差|さ|farq|разница|彼の馬は３馬身の[差]で勝った。|Uning oti uch ot bo'yi farq bilan yutdi.|Его лошадь опередила других на три корпуса.|3
徹夜|てつや|tuni bilan uxlamaslik|бессонная ночь (за делом)|私はよく[徹夜]する。|Men tez-tez tuni bilan uxlamay chiqaman.|Я часто не сплю всю ночь.|3
夜明け|よあけ|tong|рассвет|[夜明け]前が一番暗い。|Tong oldi eng qorong'i payt.|Перед рассветом темнее всего.|3
連続|れんぞく|ketma-ketlik|непрерывность, подряд|チームは５年間[連続]して優勝した。|Jamoa besh yil ketma-ket chempion bo'ldi.|Команда завоёвывала первенство пять лет подряд.|3
夜中|よなか|yarim tun|середина ночи|僕らは[夜中]の２時まで話していた。|Biz tungi ikkigacha gaplashib o'tirdik.|Мы проговорили до двух часов ночи.|3
記念|きねん|xotira, yubiley|память, годовщина|今年タイ航空は５０周年[記念]を祝います。|Thai Airways bu yil 50 yilligini nishonlaydi.|В этом году «Тайские авиалинии» отмечают пятидесятилетие.|3
続き|つづき|davomi|продолжение|話の[続き]は明日にします。|Gapning davomini ertaga aytaman.|Продолжение истории я расскажу вам завтра.|3
年月|ねんげつ|yillar, uzoq vaqt|годы|１０年というのは、長い[年月]だ。|O'n yil — uzoq muddat.|Десять лет - это долгий срок.|3
年中|ねんじゅう|yil bo'yi|круглый год|君と一緒なら、[年中]サマーさ。|Sen bilan yil bo'yi yoz.|Когда я с тобой, весь год - лето.|3
組|くみ|juft, guruh|пара, группа|私は手袋を１[組]買った。|Bir juft qo'lqop sotib oldim.|Я купил пару перчаток.|3
期限|きげん|muddat, chegara vaqt|срок|彼はそれを[期限]内に仕上げるのが精いっぱいだった。|U ishni muddatida zo'rg'a tugatdi.|Он изо всех сил старался уложиться в срок.|3
盛り|さかり|ayni avj payti|расцвет, разгар|彼は今男[盛り]だ。|U hozir ayni kuchga to'lgan payti.|Сейчас он мужчина в полном расцвете сил.|3
秒|びょう|soniya|секунда|私の時計は１日に５[秒]進みます。|Soatim kuniga besh soniya oldin ketadi.|Мои часы спешат на пять секунд в день.|3
切れ|きれ|bo'lak, parcha|кусок|私はその犬に肉を２[切れ]やった。|O'sha itga ikki bo'lak go'sht berdim.|Я дал собаке два куска мяса.|3
位|くらい|daraja, mansab|ранг, положение|皇帝の[位]は神から授かったものだと信じられていた。|Imperatorlik mansabi Xudodan deb ishonilgan.|Считалось, что императорский престол был дарован богами.|3
間もなく|まもなく|tez orada|вскоре|雨は[間もなく]止むでしょう。|Yomg'ir tez orada to'xtaydi.|Дождь скоро прекратится.|2
少なくとも|すくなくとも|kamida|по меньшей мере|彼女は[少なくとも]３０歳だ。|U kamida o'ttiz yoshda.|Ей по меньшей мере тридцать.|2
だらけ|だらけ|...ga to'la (yomon narsa)|полный (чего-то плохого)|この本は間違い[だらけ]だ。|Bu kitob xatoga to'la.|Эта книга полна ошибок.|2
その他|そのほか|qolganlari, boshqa|прочее|蜘蛛は蝿や[その他]の昆虫を食べる。|O'rgimchak pashsha va boshqa hasharotlarni yeydi.|Пауки едят мух и прочих насекомых.|2
幾分|いくぶん|bir oz|отчасти, немного|この問題は私にとっては[幾分]難しい。|Bu masala men uchun biroz qiyin.|Этот вопрос для меня немного сложен.|2
遡る|さかのぼる|borib taqalmoq (o'tmishga)|восходить к (прошлому)|剣道は、武士の時代に[遡る]日本古来の武術です。|Kendo samuraylar davriga borib taqaladigan jang san'ati.|Кэндо - это древнее японское боевое искусство, восходящее к эпохе самураев.|2
以降|いこう|...dan keyin, ...dan boshlab|начиная с, после|梅雨入りは来週[以降]になりそうだ。|Yomg'ir mavsumi kelasi haftadan keyin boshlanadiganga o'xshaydi.|Похоже, сезон дождей начнётся со следующей недели.|2
比較的|ひかくてき|nisbatan|относительно|彼女は[比較的]早口だ。|U nisbatan tez gapiradi.|Она говорит довольно быстро.|2
低下|ていか|pasayish|снижение|この国では出生率が急速に[低下している]。|Bu mamlakatda tug'ilish tez pasayyapti.|Рождаемость в этой стране быстро падает.|2
増大|ぞうだい|ortish, ko'payish|возрастание|アジア諸国からの輸入品は近年[増大]している。|Osiyodan import so'nggi yillarda ortyapti.|В последние годы увеличивается импорт товаров из стран Азии.|2
無数|むすう|son-sanoqsiz|бесчисленный|宇宙には[無数の]星がある。|Koinotda son-sanoqsiz yulduz bor.|Во Вселенной неисчислимое количество звезд.|2
直後|ちょくご|darhol keyin|сразу после|夏休みの[直後]に試験です。|Yozgi ta'tildan so'ng darrov imtihon.|Сразу же после летних каникул будут экзамены.|2
直角|ちょっかく|to'g'ri burchak|прямой угол|[直角]は９０度である。|To'g'ri burchak — 90 daraja.|Прямой угол составляет 90 градусов.|2
先程|さきほど|hozirgina, boya|недавно, только что|彼は[先程]家に帰ってきた。|U boya uyga qaytdi.|Он недавно вернулся домой.|2
予備|よび|zaxira|запасной|ところで、[予備の]電池はあるの？|Aytgancha, zaxira batareya bormi?|Кстати, у тебя есть запасные батарейки?|2
未満|みまん|...dan kam|менее|クッキーは５歳[未満]だ。|Kukining yoshi beshga to'lmagan.|Куки нет пяти лет.|2
明け方|あけがた|sahar|перед рассветом|僕らは[明け方]に起きるために早く寝た。|Saharda turish uchun erta yotdik.|Мы легли спать рано, чтобы встать на рассвете.|2
正方形|せいほうけい|kvadrat|квадрат|[正方形]には四つの辺がある。|Kvadratning to'rt tomoni bor.|У квадрата четыре стороны.|2
長引く|ながびく|cho'zilib ketmoq|затягиваться|今年の梅雨は[長引き]そうですね。|Bu yil yomg'ir mavsumi cho'ziladiganga o'xshaydi.|Сезон дождей в этом году, похоже, затягивается.|2
祭日|さいじつ|bayram kuni|праздничный день|今度の[祭日]は日曜日と重なります。|Keyingi bayram yakshanbaga to'g'ri keladi.|Следующий праздник выпадает на воскресенье.|2
桁|けた|raqam xonasi|разряд (числа)|この２[桁]は省くべきだ。|Bu ikki xonani tushirib qoldirish kerak.|Эти две цифры следует опустить.|2
小数|しょうすう|o'nli kasr|десятичная дробь|次の分数を[小数]に直しなさい。|Quyidagi kasrlarni o'nli kasrga aylantiring.|Преобразуйте следующую обыкновенную дробь в десятичную.|2
上昇|じょうしょう|ko'tarilish, o'sish|рост, подъём|物価がどんどん[上昇]してきている。|Narxlar tobora oshib boryapti.|Цены постоянно растут.|1
時折|ときおり|ahyon-ahyonda|время от времени|講演者は[時折]メモを参照した。|Ma'ruzachi ahyonda qaydlariga qarab qo'yardi.|Лектор иногда обращался к своим заметкам.|1
しょっちゅう|しょっちゅう|hadeb, tez-tez|постоянно|彼は[しょっちゅう]私にお金を借りていた。|U hadeb mendan qarz olardi.|Он постоянно занимал у меня деньги.|1
古代|こだい|qadim zamon|древность|[古代]では疫病でたくさんの人が死んだ。|Qadimda ko'p odam vabodan o'lgan.|В древние времена от эпидемий умирало много людей.|1
頻繁|ひんぱん|tez-tez|частый|メアリーは、もっと[頻繁に]母親を手伝うと約束した。|Meri onasiga ko'proq yordam berishga va'da berdi.|Мэри пообещала, что будет чаще помогать матери.|1
早急|さっきゅう|zudlik bilan|незамедлительно|会合をできる限り[早急に]開催することを我々は要求する。|Yig'ilishni imkon qadar tez o'tkazishni talab qilamiz.|Мы требовали, чтобы встречу провели как можно скорее.|1
きっかり|きっかり|roppa-rosa|ровно|１０時[きっかり]に来なさい。|Soat roppa-rosa o'nda kel.|Приходи ровно в десять.|1
遅くとも|おそくとも|kechi bilan|самое позднее|[遅くとも]午前０時までには家に帰る。|Kechi bilan yarim tungacha uyga qaytaman.|Я буду дома не позже полуночи.|1
交互|こうご|navbatma-navbat|поочерёдно|昼と夜が[交互]にくる。|Kun va tun almashib keladi.|День сменяет ночь.|1
日取り|ひどり|belgilangan kun|назначенная дата|彼らは結婚の[日取り]を新聞に発表した。|Ular to'y kunini gazetada e'lon qildi.|Они объявили о дате свадьбы в газете.|1
長々|ながなが|cho'zilib, uzundan-uzoq|очень долго, пространно|彼の[長々と]した話に我々はうんざりした。|Uning uzundan-uzoq gapi jonimizga tegdi.|Он утомил нас своими длинными рассказами.|1
今更|いまさら|endi (kech)|теперь уже (поздно)|[今さら]謝っても遅いよ。|Endi uzr so'rasang ham kech.|Теперь уже поздно просить прощения.|1
増し|まし|oshish, qo'shimcha|прибавка|非会員は50ドル[増し]となります。|A'zo bo'lmaganlarga 50 dollar qo'shiladi.|Для нечленов надбавка 50 долларов.|1
連休|れんきゅう|ketma-ket dam olish kunlari|несколько выходных подряд|来週の月曜と火曜は[連休]だ。|Kelasi dushanba va seshanba ketma-ket dam.|Следующий понедельник и вторник — выходные.|1
終日|しゅうじつ|kun bo'yi|весь день|[終日]雨が降ったりやんだりしていた。|Kun bo'yi yomg'ir goh yog'ib, goh tindi.|Весь день дождь то шел, то прекращался.|1
夕暮れ|ゆうぐれ|oqshom|сумерки|或る[夕暮]私はこの丘の上に立ったことがある。|Bir oqshom shu tepalikda turgan edim.|Я стоял на этом холме однажды вечером.|1
一部分|いちぶぶん|kichik bir qism|малая часть|我々の世界は宇宙のほんの小さな[一部分]に過ぎない。|Dunyomiz koinotning juda kichik bir qismi xolos.|Наш мир не более, чем маленькая часть Вселенной.|1
目方|めかた|og'irlik|вес|彼女は[目方]がふえつつある。|Uning vazni ortib boryapti.|Она набирает вес.|1
未だ|いまだ|hanuz, hali ham|до сих пор, ещё|彼女は[未だ]ここに来てない。|U hanuz bu yerga kelgani yo'q.|Она до сих пор сюда не пришла.|1
僅か|わずか|ozgina, atigi|немногие, лишь|その列車の乗客はほんの[僅か]しかいない。|O'sha poyezdda yo'lovchi juda kam.|В том поезде совсем мало пассажиров.|3
今回|こんかい|bu safar|на этот раз|[今回]はしくじれないぞ。|Bu safar xato qilib bo'lmaydi.|На этот раз ошибиться нельзя.|3
相当|そうとう|ancha, talaygina|значительный|彼の収入は[相当な]ものだ。|Uning daromadi ancha katta.|У него весьма приличный доход.|3
程度|ていど|daraja, miqdor|степень, уровень|この[程度]のお金じゃ長くは持たないだろう。|Bunchalik pul uzoqqa yetmasa kerak.|Таких денег надолго не хватит.|3
前もって|まえもって|oldindan|заранее|[前もって]準備しておけよ。|Oldindan tayyorlab qo'y.|Подготовься заранее.|3
一旦|いったん|bir oz, vaqtincha|на время, однажды|列車は[一旦]停車した。|Poyezd vaqtincha to'xtadi.|Поезд ненадолго остановился.|2
合計|ごうけい|jami, yig'indi|сумма, итог|この数字の列を[合計し]なさい。|Bu ustundagi raqamlarni qo'shing.|Сложите числа в этом столбце.|3
迫る|せまる|yaqinlashmoq|приближаться|時間が刻々と[迫っている]。|Vaqt daqiqama-daqiqa yaqinlashyapti.|Время неумолимо приближается.|2
莫大|ばくだい|juda katta miqdorda|огромный (о количестве)|その洪水で作物は[莫大な]被害を受けた。|Toshqindan ekinlar juda katta zarar ko'rdi.|Наводнение нанесло урожаю огромный ущерб.|3
増す|ます|ortmoq|увеличиваться|その知らせで彼の不安が[増した]。|Bu xabardan uning xavotiri ortdi.|От этой новости его тревога возросла.|3
年代|ねんだい|yillar, davr|годы, эпоха|１９９０[年代]は湾岸戦争で始まった。|1990-yillar Ko'rfaz urushi bilan boshlandi.|Девяностые начались с войны в Заливе.|3
瞬間|しゅんかん|lahza, on|мгновение|見た[瞬間]、彼女だとわかった。|Ko'rgan onimda uni tanidim.|Я узнал её в то же мгновение.|3
通常|つうじょう|odatdagi|обычный|彼は[通常の]料金の２倍払った。|U odatdagi haqning ikki barobarini to'ladi.|Он заплатил вдвое больше обычного.|1
各|かく|har bir|каждый|[各]会員は会費を払うべし。|Har bir a'zo badal to'lashi shart.|Каждый член обязан платить взносы.|2
最中|さいちゅう|ayni ... payti|в разгар, во время|コンサートの[最中]に喋るのは無作法である。|Konsert paytida gaplashish odobsizlik.|Разговаривать во время концерта невежливо.|3
一時|いちじ|bir muddat|временно, одно время|彼は[一時]ここに住んでいた。|U bir muddat shu yerda yashagan.|Одно время он жил здесь.|3
半ば|なかば|o'rtasi, yarmi|середина|彼女は４０代[半ば]で再婚した。|U qirq beshlar atrofida qayta turmush qurdi.|Она снова вышла замуж в середине пятого десятка.|3
一瞬|いっしゅん|bir lahza|миг|それは私にとってはらはらする[一瞬]だった。|Bu men uchun hayajonli bir lahza bo'ldi.|Для меня это был волнительный миг.|3
余分|よぶん|ortiqcha|лишний, дополнительный|私たちは[余分に]１０ドル必要だ。|Bizga qo'shimcha o'n dollar kerak.|Нам нужно лишних десять долларов.|3
予め|あらかじめ|oldindan|заранее|休暇の計画を[予め]立てている。|Ta'til rejasini oldindan tuzyapman.|Я заранее планирую отпуск.|1
長期|ちょうき|uzoq muddat|длительный срок|医者は私に[長期]の休暇を取るように勧めた。|Shifokor menga uzoq ta'til olishni maslahat berdi.|Врач посоветовал мне взять длительный отпуск.|3
一斉に|いっせいに|birdaniga, baravariga|все разом|鳥が[一斉に]飛び立った。|Qushlar baravariga uchib ketdi.|Птицы разом взлетели.|2
一定|いってい|ma'lum, o'zgarmas|определённый, постоянный|部屋の温度を[一定]に保つ。|Xona haroratini bir xil saqlaymiz.|Поддерживаем в комнате постоянную температуру.|2
いつでも|いつでも|istalgan payt|в любое время|[いつでも]遊びに来てください。|Istalgan payt mehmonga keling.|Приходите в гости в любое время.|3
いつまでも|いつまでも|abadiy, to'xtovsiz|вечно, без конца|[いつまでも]お元気で。|Doim sog'-salomat bo'ling.|Будьте всегда здоровы.|3
円|えん|aylana; iyena|круг; иена|紙に[円]をかく。|Qog'ozga aylana chizaman.|Рисую на бумаге круг.|3
大幅|おおはば|keskin, katta miqdorda|значительный, резкий|料金が[大幅]に上がった。|Narx keskin oshdi.|Тариф значительно вырос.|2
補う|おぎなう|to'ldirmoq, o'rnini qoplamoq|восполнять|サプリで栄養を[補う]。|Qo'shimchalar bilan ozuqani to'ldiraman.|Восполняю питание добавками.|2
掛け算|かけざん|ko'paytirish amali|умножение|娘は[掛け算]を習っている。|Qizim ko'paytirishni o'rganyapti.|Дочь учит умножение.|2
掛ける|かける|ilmoq, osmoq; ko'paytirmoq|вешать; умножать|壁に絵を[掛けた]。|Devorga rasm osdim.|Я повесил картину на стену.|5
風邪気味|かぜぎみ|shamollayotgandek (〜気味: ... alomati bor)|лёгкая простуда|今日は[風邪気味]なので早く寝る。|Shamollayotganga o'xshayman, erta yotaman.|Кажется, простываю, лягу пораньше.|2
かつて|かつて|bir vaqtlar, ilgari|некогда, когда-то|ここは[かつて]海だった。|Bu yer bir vaqtlar dengiz bo'lgan.|Когда-то здесь было море.|2
間隔|かんかく|oraliq|интервал, промежуток|バスは十分[間隔]で来る。|Avtobus har o'n daqiqada keladi.|Автобус ходит с интервалом десять минут.|2
期間中|きかんちゅう|davr mobaynida (〜中: ... davomida)|в течение периода|セールの[期間中]は安い。|Chegirma davrida arzon.|В период распродажи дёшево.|2
規模|きぼ|ko'lam, miqyos|масштаб|工事の[規模]が大きい。|Qurilishning ko'lami katta.|Масштаб строительства большой.|2
距離|きょり|masofa|расстояние|家から駅までの[距離]は短い。|Uydan bekatgacha masofa qisqa.|Расстояние от дома до станции небольшое.|2
経過|けいか|(vaqt) o'tishi, kechishi|течение, ход|手術後の[経過]は順調だ。|Operatsiyadan keyingi ahvol yaxshi kechyapti.|Послеоперационный период идёт хорошо.|2
下旬|げじゅん|oyning oxirgi o'n kuni|последняя декада месяца|七月の[下旬]に帰国する。|Iyul oxirlarida vatanga qaytaman.|В конце июля возвращаюсь на родину.|2
月末|げつまつ|oy oxiri|конец месяца|[月末]は仕事が忙しい。|Oy oxirida ish ko'p.|В конце месяца много работы.|2
最高気温|さいこうきおん|eng yuqori harorat|максимальная температура|今日の[最高気温]は三十五度だ。|Bugun eng yuqori harorat o'ttiz besh daraja.|Сегодня максимум тридцать пять градусов.|2
最低気温|さいていきおん|eng past harorat|минимальная температура|明日の[最低気温]は零度です。|Ertaga eng past harorat nol daraja.|Завтра минимальная температура ноль градусов.|2
最大|さいだい|eng katta|наибольший|日本[最大]の湖は琵琶湖だ。|Yaponiyaning eng katta ko'li — Bivako.|Самое большое озеро Японии — Бива.|2
事前|じぜん|oldindan|заранее|[事前]に予約してください。|Oldindan band qiling.|Забронируйте заранее.|2
周期|しゅうき|davr, sikl|период, цикл|月は約二十九日の[周期]で満ちる。|Oy taxminan yigirma to'qqiz kunda to'ladi.|Луна проходит цикл примерно за двадцать девять дней.|2
周辺|しゅうへん|atrof|окрестности|駅の[周辺]は店が多い。|Bekat atrofida do'kon ko'p.|В окрестностях станции много магазинов.|2
従来通り|じゅうらいどおり|avvalgidek (〜通り: ...dek)|как и прежде|店は[従来通り]営業します。|Do'kon avvalgidek ishlaydi.|Магазин работает как и прежде.|2
上旬|じょうじゅん|oyning birinchi o'n kuni|первая декада месяца|四月[上旬]に桜が咲く。|Aprel boshida sakura gullaydi.|Сакура цветёт в начале апреля.|2
初旬|しょじゅん|oy boshi|начало месяца|来月[初旬]に引っ越す。|Kelasi oy boshida ko'chaman.|Переезжаю в начале следующего месяца.|2
図形|ずけい|geometrik shakl|геометрическая фигура|紙に[図形]をかく。|Qog'ozga shakl chizaman.|Рисую на бумаге фигуру.|2
ずらりと|ずらりと|qator-qator tizilib|рядами, вереницей|店に商品が[ずらりと]並ぶ。|Do'konda mollar qator tizilgan.|В магазине товары выстроены рядами.|2
前後|ぜんご|oldi-orqa; atrofida|до и после; около|三十歳[前後]の男性だ。|O'ttiz yoshlar atrofidagi erkak.|Мужчина лет тридцати.|2
早朝|そうちょう|erta tong|раннее утро|[早朝]に散歩する。|Erta tongda sayr qilaman.|Гуляю ранним утром.|2
大規模|だいきぼ|yirik ko'lamli (大〜: katta)|крупномасштабный|[大規模]な工事が始まった。|Yirik qurilish boshlandi.|Началось масштабное строительство.|2
体積|たいせき|hajm|объём|箱の[体積]を計算する。|Qutining hajmini hisoblayman.|Вычисляю объём коробки.|2
大多数|だいたすう|mutlaq ko'pchilik|подавляющее большинство|[大多数]の人が賛成した。|Mutlaq ko'pchilik rozi bo'ldi.|Подавляющее большинство согласилось.|2
タイミング|タイミング|qulay payt|момент (подходящий)|話す[タイミング]が悪かった。|Noqulay paytda gapiribman.|Я заговорил в неподходящий момент.|2
大量|たいりょう|katta miqdor|большое количество|[大量]のごみが出た。|Juda ko'p chiqindi chiqdi.|Образовалось огромное количество мусора.|2
足し算|たしざん|qo'shish amali|сложение|一年生で[足し算]を習う。|Birinchi sinfda qo'shishni o'rganamiz.|Сложение учат в первом классе.|2
足す|たす|qo'shmoq|прибавить, добавить|塩を少し[足して]ください。|Ozgina tuz qo'shing.|Добавьте немного соли.|4
たつ|たつ|(vaqt) o'tmoq|проходить (о времени)|日本に来て三年が[たった]。|Yaponiyaga kelganimga uch yil bo'ldi.|Прошло три года, как я приехал в Японию.|2
中旬|ちゅうじゅん|oy o'rtasi|вторая декада месяца|五月[中旬]に試験がある。|May o'rtalarida imtihon bor.|В середине мая экзамен.|2
長方形|ちょうほうけい|to'g'ri to'rtburchak|прямоугольник|[長方形]の机を買った。|To'g'ri to'rtburchak stol oldim.|Я купил прямоугольный стол.|2
疲れ気味|つかれぎみ|charchagandek|подуставший|最近[疲れ気味]だ。|Keyingi paytda charchab yuribman.|В последнее время я немного устал.|2
月日|つきひ|kunlar, vaqt|время, дни и месяцы|[月日]がたつのは早い。|Vaqt tez o'tadi.|Время летит быстро.|2
テクニック|テクニック|mahorat, usul|техника, приём|プロの[テクニック]を学ぶ。|Ustalarning usulini o'rganaman.|Учусь приёмам профессионалов.|2
所々|ところどころ|u yer-bu yerda|местами|壁が[所々]汚れている。|Devorning u yer-bu yeri kir.|Стена местами грязная.|2
乏しい|とぼしい|kam, yetarsiz|скудный|この国は資源が[乏しい]。|Bu mamlakatda resurs kam.|Эта страна бедна ресурсами.|2
トン|トン|tonna|тонна|このトラックは四[トン]積める。|Bu yuk mashinasi to'rt tonna ko'taradi.|Этот грузовик берёт четыре тонны.|2
並ぶ|ならぶ|saf tortmoq, tizilmoq|стоять в ряд|人が店の前に[並んで]いる。|Do'kon oldida odamlar navbatda turibdi.|Люди стоят в очереди перед магазином.|5
日中|にっちゅう|kunduzi|днём, в дневное время|[日中]は暑いので出かけない。|Kunduzi issiq bo'lgani uchun chiqmayman.|Днём жарко, поэтому не выхожу.|2
配置|はいち|joylashtirish|расстановка|机の[配置]を変える。|Stollar joylashuvini o'zgartiraman.|Меняю расстановку столов.|2
引き算|ひきざん|ayirish amali|вычитание|娘は[引き算]が苦手だ。|Qizim ayirishda qiynaladi.|Дочери трудно даётся вычитание.|2
引く|ひく|tortmoq; ayirmoq|тянуть; вычитать|十から三を[引く]と七だ。|O'ndan uchni ayirsa yetti.|Из десяти вычесть три будет семь.|5
日ごろ|ひごろ|kundalik, odatda|обычно, повседневно|[日ごろ]から運動している。|Odatda sport bilan shug'ullanaman.|Я постоянно занимаюсь спортом.|2
ビタミン|ビタミン|vitamin|витамин|果物は[ビタミン]が多い。|Mevada vitamin ko'p.|Во фруктах много витаминов.|2
微量|びりょう|juda oz miqdor|микроскопическое количество|水から[微量]の薬品が見つかった。|Suvdan juda oz miqdorda kimyoviy modda topildi.|В воде нашли следы химикатов.|2
ぶかぶか|ぶかぶか|shalvirab turgan, keng|болтающийся (об одежде)|この靴は[ぶかぶか]だ。|Bu poyabzal katta kelyapti.|Эти ботинки велики и болтаются.|2
不足分|ふそくぶん|yetmagan qism (〜分: qism)|недостающая часть|[不足分]は私が払います。|Yetmaganini men to'layman.|Недостающее заплачу я.|2
向かう|むかう|yo'l olmoq|направляться|今、駅に[向かって]います。|Hozir bekatga ketyapman.|Я сейчас еду на станцию.|4
メンバー|メンバー|a'zo|участник, член|チームの[メンバー]を紹介する。|Jamoa a'zolarini tanishtiraman.|Представляю членов команды.|2
元|もと|asl holat; sobiq|исходное состояние; бывший|使ったら[元]の場所に戻してください。|Ishlatgach, joyiga qo'ying.|После использования верните на место.|2
役立つ|やくだつ|asqotmoq|пригодиться|この本は仕事に[役立つ]。|Bu kitob ishda asqotadi.|Эта книга полезна в работе.|3
夕暮れ時|ゆうぐれどき|shom payti|сумерки|[夕暮れ時]の海は美しい。|Shom paytida dengiz go'zal.|Море в сумерках прекрасно.|2
予定通り|よていどおり|rejadagidek|по плану|飛行機は[予定通り]着いた。|Samolyot rejadagidek qo'ndi.|Самолёт прибыл по расписанию.|2
立体|りったい|uch o'lchamli shakl|объёмное тело, 3D|[立体]の模型を作る。|Uch o'lchamli maket yasayman.|Делаю объёмный макет.|2
立方体|りっぽうたい|kub|куб|さいころは[立方体]だ。|O'yin toshi kub shaklida.|Игральная кость — куб.|2
割り勘|わりかん|hisobni teng bo'lish|платить поровну|今日は[割り勘]にしよう。|Bugun hisobni teng bo'laylik.|Давай сегодня заплатим поровну.|2
割り算|わりざん|bo'lish amali|деление|[割り算]は三年生で習う。|Bo'lishni uchinchi sinfda o'rganamiz.|Деление проходят в третьем классе.|2
スペース|スペース|joy, bo'sh joy|место, пространство|車を止める[スペース]がない。|Mashina qo'yishga joy yo'q.|Нет места, чтобы поставить машину.|2
今|いま|hozir|сейчас|[今]、何時ですか。|Hozir soat necha?|Который сейчас час?|5
今日|きょう|bugun|сегодня|[今日]は暑いです。|Bugun issiq.|Сегодня жарко.|5
明日|あした|ertaga|завтра|[明日]、試験があります。|Ertaga imtihon bor.|Завтра экзамен.|5
昨日|きのう|kecha|вчера|[昨日]、映画を見ました。|Kecha kino ko'rdim.|Вчера я смотрел фильм.|5
明後日|あさって|indin, indinga|послезавтра|[明後日]帰ります。|Indinga qaytaman.|Вернусь послезавтра.|5
一昨日|おととい|o'tgan kuni, avvalgi kuni|позавчера|[一昨日]、雪が降った。|O'tgan kuni qor yog'di.|Позавчера шёл снег.|5
毎日|まいにち|har kuni|каждый день|[毎日]日本語を勉強する。|Har kuni yapon tilini o'rganaman.|Каждый день учу японский.|5
朝|あさ|ertalab, tong|утро|[朝]六時に起きる。|Ertalab oltida turaman.|Утром встаю в шесть.|5
昼|ひる|kunduzi, tush payti|день, полдень|[昼]は暖かいです。|Kunduzi iliq.|Днём тепло.|5
晩|ばん|kech, oqshom, kechqurun|вечер|[晩]に本を読む。|Kechqurun kitob o'qiyman.|Вечером читаю книгу.|5
夜|よる|tun, kecha, kechasi|ночь, вечер|[夜]は静かです。|Tun sokin.|Ночью тихо.|5
夕方|ゆうがた|kechqurun, oqshom|вечер, сумерки|[夕方]、雨が降った。|Oqshomga yaqin yomg'ir yog'di.|Под вечер пошёл дождь.|5
今朝|けさ|bugun ertalab|сегодня утром|[今朝]、パンを食べた。|Bugun ertalab non yedim.|Сегодня утром я ел хлеб.|5
今晩|こんばん|bugun kechqurun|сегодня вечером|[今晩]、電話します。|Bugun kechqurun telefon qilaman.|Позвоню сегодня вечером.|5
今夜|こんや|bugun kechasi|сегодня ночью, вечером|[今夜]は星がきれいだ。|Bugun kechasi yulduzlar chiroyli.|Сегодня ночью красивые звёзды.|4
昨夜|ゆうべ|kecha kechqurun|вчера вечером|[昨夜]はよく寝た。|Kecha tunda yaxshi uxladim.|Прошлой ночью я хорошо спал.|5
毎朝|まいあさ|har kuni ertalab|каждое утро|[毎朝]牛乳を飲む。|Har tong sut ichaman.|Каждое утро пью молоко.|5
毎晩|まいばん|har kecha|каждый вечер|[毎晩]音楽を聞く。|Har oqshom musiqa tinglayman.|Каждый вечер слушаю музыку.|5
毎週|まいしゅう|har hafta|каждую неделю|[毎週]プールへ行く。|Har hafta basseynga boraman.|Каждую неделю хожу в бассейн.|5
毎月|まいつき|har oy|каждый месяц|[毎月]本を一冊買う。|Har oy bitta kitob olaman.|Каждый месяц покупаю книгу.|5
毎年|まいとし|har yili|каждый год|[毎年]海へ行く。|Har yili dengizga boraman.|Каждый год езжу на море.|5
今週|こんしゅう|bu hafta|эта неделя|[今週]は忙しい。|Bu hafta bandman.|На этой неделе я занят.|5
先週|せんしゅう|o'tgan hafta|прошлая неделя|[先週]、京都へ行った。|O'tgan hafta Kiotoga bordim.|На прошлой неделе я ездил в Киото.|5
来週|らいしゅう|kelasi hafta|следующая неделя|[来週]、友達が来る。|Kelasi hafta do'stim keladi.|На следующей неделе приедет друг.|5
再来週|さらいしゅう|kelasi haftadan keyingi hafta|через две недели|[再来週]から夏休みだ。|Ikki haftadan keyin yozgi ta'til.|Через две недели каникулы.|4
今月|こんげつ|bu oy|этот месяц|[今月]は雨が多い。|Bu oy yomg'ir ko'p.|В этом месяце много дождей.|5
先月|せんげつ|o'tgan oy|прошлый месяц|[先月]、車を買った。|O'tgan oy mashina oldim.|В прошлом месяце я купил машину.|5
来月|らいげつ|kelasi oy|следующий месяц|[来月]、国へ帰る。|Kelasi oy vatanga qaytaman.|В следующем месяце еду на родину.|5
再来月|さらいげつ|kelasi oydan keyingi oy|через два месяца|[再来月]、子供が生まれる。|Ikki oydan keyin farzandimiz tug'iladi.|Через два месяца родится ребёнок.|4
今年|ことし|bu yil|этот год|[今年]は二十歳になる。|Bu yil yigirmaga to'laman.|В этом году мне исполнится двадцать.|5
去年|きょねん|o'tgan yil, bultur|прошлый год|[去年]、日本に来た。|O'tgan yili Yaponiyaga keldim.|Я приехал в Японию в прошлом году.|5
来年|らいねん|kelasi yil|следующий год|[来年]、大学に入る。|Kelasi yil universitetga kiraman.|В следующем году поступлю в университет.|5
一昨年|おととし|o'tgan yildan oldingi yil|позапрошлый год|[一昨年]、結婚した。|Ikki yil oldin uylandim.|Я женился в позапрошлом году.|5
再来年|さらいねん|kelasi yildan keyingi yil|через два года|[再来年]、卒業する。|Ikki yildan keyin bitiraman.|Закончу учёбу через два года.|5
年|とし|yil; yosh|год; возраст|父は[年]を取った。|Otam qarib qoldi.|Отец постарел.|5
日|ひ|kun; quyosh|день; солнце|雨の[日]は家にいる。|Yomg'irli kuni uyda o'tiraman.|В дождливый день сижу дома.|5
春|はる|bahor|весна|[春]は花が咲く。|Bahorda gullar ochiladi.|Весной цветут цветы.|5
夏|なつ|yoz|лето|[夏]は海で泳ぐ。|Yozda dengizda cho'milaman.|Летом купаюсь в море.|5
秋|あき|kuz|осень|[秋]は涼しい。|Kuzda salqin.|Осенью прохладно.|5
冬|ふゆ|qish|зима|[冬]は雪が降る。|Qishda qor yog'adi.|Зимой идёт снег.|5
季節|きせつ|fasl, mavsum|время года, сезон|私の好きな[季節]は春です。|Yoqtirgan faslim — bahor.|Моё любимое время года — весна.|4
月曜日|げつようび|dushanba|понедельник|[月曜日]に会議がある。|Dushanba kuni majlis bor.|В понедельник совещание.|5
火曜日|かようび|seshanba|вторник|[火曜日]は休みです。|Seshanba dam olish kuni.|Во вторник выходной.|5
水曜日|すいようび|chorshanba|среда|[水曜日]に友達と会う。|Chorshanba kuni do'stim bilan uchrashaman.|В среду встречаюсь с другом.|5
木曜日|もくようび|payshanba|четверг|テストは[木曜日]です。|Test payshanba kuni.|Тест в четверг.|5
金曜日|きんようび|juma|пятница|[金曜日]の夜は楽しい。|Juma oqshomi maroqli.|Вечер пятницы весёлый.|5
土曜日|どようび|shanba|суббота|[土曜日]に買い物をする。|Shanba kuni xarid qilaman.|В субботу хожу за покупками.|5
日曜日|にちようび|yakshanba|воскресенье|[日曜日]は家で休む。|Yakshanba uyda dam olaman.|В воскресенье отдыхаю дома.|5
一日|いちにち|bir kun (oyning 1-kuni ついたち deb o'qiladi)|один день (первое число: ついたち)|[一日]に三回薬を飲む。|Dorini kuniga uch marta ichaman.|Принимаю лекарство три раза в день.|5
二日|ふつか|oyning ikkinchi kuni; ikki kun|второе число; два дня|[二日]休みました。|Ikki kun dam oldim.|Я отдыхал два дня.|5
三日|みっか|oyning uchinchi kuni; uch kun|третье число; три дня|旅行は[三日]です。|Safar uch kunlik.|Поездка на три дня.|5
四日|よっか|oyning to'rtinchi kuni; to'rt kun|четвёртое число; четыре дня|四月[四日]に会いましょう。|To'rtinchi aprelda uchrashaylik.|Встретимся четвёртого апреля.|5
五日|いつか|oyning beshinchi kuni; besh kun|пятое число; пять дней|[五日]は子供の日です。|Beshinchi (may) — Bolalar kuni.|Пятое — День детей.|5
六日|むいか|oyning oltinchi kuni; olti kun|шестое число; шесть дней|[六日]の朝に着く。|Oltinchi kuni ertalab yetib boraman.|Приеду шестого утром.|5
七日|なのか|oyning yettinchi kuni; yetti kun|седьмое число; семь дней|七月[七日]は七夕です。|Yettinchi iyul — Tanabata bayrami.|Седьмое июля — Танабата.|5
八日|ようか|oyning sakkizinchi kuni; sakkiz kun|восьмое число; восемь дней|[八日]から学校が始まる。|Maktab sakkizinchidan boshlanadi.|Школа начинается восьмого.|5
九日|ここのか|oyning to'qqizinchi kuni|девятое число; девять дней|今日は[九日]です。|Bugun to'qqizinchi.|Сегодня девятое.|5
十日|とおか|oyning o'ninchi kuni; o'n kun|десятое число; десять дней|[十日]かかりました。|O'n kun ketdi.|Это заняло десять дней.|5
二十日|はつか|oyning yigirmanchi kuni|двадцатое число|[二十日]は父の誕生日だ。|Yigirmanchi — otamning tug'ilgan kuni.|Двадцатого день рождения отца.|5
二十歳|はたち|yigirma yosh|двадцать лет (возраст)|姉は[二十歳]です。|Opam yigirma yoshda.|Сестре двадцать лет.|5
誕生日|たんじょうび|tug'ilgan kun|день рождения|[誕生日]おめでとう。|Tug'ilgan kuning bilan!|С днём рождения!|5
時間|じかん|vaqt, soat|время; час|[時間]がありません。|Vaqt yo'q.|Нет времени.|5
午前|ごぜん|tushdan oldin|до полудня|銀行は[午前]九時に開く。|Bank ertalab to'qqizda ochiladi.|Банк открывается в девять утра.|5
午後|ごご|tushdan keyin|после полудня|[午後]から雨が降る。|Tushdan keyin yomg'ir yog'adi.|После обеда будет дождь.|5
半|はん|yarim|половина|今、八時[半]です。|Hozir sakkiz yarim.|Сейчас половина девятого.|5
半分|はんぶん|yarmi, yarim|половина|りんごを[半分]食べた。|Olmaning yarmini yedim.|Я съел половину яблока.|5
前|まえ|old, oldin; avval|перед; до, назад|寝る[前]に歯を磨く。|Uxlashdan oldin tish yuvaman.|Чищу зубы перед сном.|5
後|あと|keyin, so'ng; orqa|после; потом|授業の[後]で遊ぶ。|Darsdan keyin o'ynayman.|После урока играю.|5
先|さき|oldin, avval; uchi|раньше, впереди|お[先]にどうぞ。|Avval siz marhamat.|Проходите первым.|5
次|つぎ|keyingi, navbatdagi|следующий|[次]の駅で降ります。|Keyingi bekatda tushaman.|Выхожу на следующей станции.|5
昔|むかし|qadimda, ilgari|давно, в старину|[昔]、ここに川があった。|Ilgari bu yerda daryo bo'lgan.|Раньше здесь была река.|4
最近|さいきん|so'nggi paytlarda, yaqinda|в последнее время|[最近]、とても忙しい。|So'nggi paytda juda bandman.|В последнее время я очень занят.|4
この頃|このごろ|shu kunlarda|в эти дни, теперь|[この頃]、雨が多い。|Shu kunlarda yomg'ir ko'p.|В эти дни часто дожди.|4
この間|このあいだ|yaqinda, o'tgan kuni|на днях, недавно|[この間]、先生に会った。|Yaqinda ustozni ko'rdim.|На днях я встретил учителя.|4
さっき|さっき|boya, hozirgina|только что, недавно|[さっき]ご飯を食べた。|Boya ovqat yedim.|Я только что поел.|4
今度|こんど|bu safar; keyingi safar|в следующий раз; на этот раз|[今度]一緒に行きましょう。|Keyingi safar birga boraylik.|В следующий раз пойдём вместе.|4
これから|これから|bundan keyin, endi|сейчас, с этого момента|[これから]出かけます。|Endi chiqib ketyapman.|Сейчас ухожу.|4
もうすぐ|もうすぐ|tez orada, hademay|скоро|[もうすぐ]春です。|Yaqinda bahor.|Скоро весна.|4
昼間|ひるま|kunduzi|дневное время|[昼間]は家にいません。|Kunduzi uyda bo'lmayman.|Днём меня нет дома.|4
正月|しょうがつ|Yangi yil|Новый год|[正月]に家族が集まる。|Yangi yilda oila yig'iladi.|На Новый год собирается семья.|4
時代|じだい|davr, zamon|эпоха, время|学生[時代]は楽しかった。|Talabalik davrim maroqli edi.|Студенческие годы были весёлыми.|4
将来|しょうらい|kelajak|будущее|[将来]、医者になりたい。|Kelajakda shifokor bo'lmoqchiman.|В будущем хочу стать врачом.|4
最初|さいしょ|birinchi, dastlabki|начало, первый|[最初]は難しかった。|Boshida qiyin bo'ldi.|Сначала было трудно.|4
最後|さいご|oxirgi, so'nggi|конец, последний|[最後]の問題が難しい。|Oxirgi savol qiyin.|Последний вопрос трудный.|4
終わり|おわり|oxir, tamom|конец|今日の授業はこれで[終わり]です。|Bugungi dars shu bilan tugadi.|На сегодня урок окончен.|4
初め|はじめ|boshi, avvali|начало|四月の[初め]に桜が咲く。|Aprel boshida sakura gullaydi.|В начале апреля цветёт сакура.|5
途中|とちゅう|yo'lda, yarim yo'lda|по пути, на полпути|学校へ行く[途中]で友達に会った。|Maktabga ketayotib do'stimni uchratdim.|По пути в школу я встретил друга.|4
間|あいだ|oraliq, ora|промежуток, между|銀行と駅の[間]に店がある。|Bank bilan bekat orasida do'kon bor.|Между банком и станцией есть магазин.|4
昼休み|ひるやすみ|tushlik tanaffusi|обеденный перерыв|[昼休み]に散歩する。|Tushlik tanaffusida sayr qilaman.|В обеденный перерыв гуляю.|4
夏休み|なつやすみ|yozgi ta'til|летние каникулы|[夏休み]に国へ帰る。|Yozgi ta'tilda vatanga boraman.|На летние каникулы еду домой.|5
休み|やすみ|dam olish, ta'til|выходной, отпуск|明日は[休み]です。|Ertaga dam olish kuni.|Завтра выходной.|5
一|いち|bir|один|[一]から十まで数える。|Birdan o'ngacha sanayman.|Считаю от одного до десяти.|5
二|に|ikki|два|[二]に三を足すと五です。|Ikkiga uchni qo'shsa besh.|Два плюс три — пять.|5
三|さん|uch|три|答えは[三]です。|Javob — uch.|Ответ — три.|5
四|よん|to'rt|четыре|部屋の番号は[四]です。|Xona raqami — to'rt.|Номер комнаты — четыре.|5
五|ご|besh|пять|[五]番のバスに乗る。|Beshinchi avtobusga chiqaman.|Сажусь на пятый автобус.|5
六|ろく|olti|шесть|[六]時に起きます。|Soat oltida turaman.|Встаю в шесть часов.|5
七|なな|yetti|семь|[七]は私の好きな数字だ。|Yetti — yoqtirgan raqamim.|Семь — моё любимое число.|5
八|はち|sakkiz|восемь|店は[八]時に閉まる。|Do'kon sakkizda yopiladi.|Магазин закрывается в восемь.|5
九|きゅう|to'qqiz|девять|[九]番の部屋です。|To'qqizinchi xona.|Комната номер девять.|5
十|じゅう|o'n|десять|[十]まで数えてください。|O'ngacha sanang.|Посчитайте до десяти.|5
百|ひゃく|yuz (100)|сто|この本は[百]ページある。|Bu kitob yuz bet.|В этой книге сто страниц.|5
千|せん|ming|тысяча|[千]円で買いました。|Ming iyenaga oldim.|Купил за тысячу иен.|5
万|まん|o'n ming|десять тысяч|一[万]円を払った。|O'n ming iyena to'ladim.|Я заплатил десять тысяч иен.|5
億|おく|yuz million|сто миллионов|日本の人口は約一[億]人だ。|Yaponiya aholisi yuz millionga yaqin.|Население Японии — около ста миллионов.|4
ゼロ|ゼロ|nol|ноль|[ゼロ]から始める。|Noldan boshlayman.|Начинаю с нуля.|5
零|れい|nol|ноль|気温は[零]度です。|Harorat nol daraja.|Температура ноль градусов.|5
一つ|ひとつ|bitta|один (предмет)|りんごを[一つ]ください。|Bitta olma bering.|Дайте одно яблоко.|5
二つ|ふたつ|ikkita|два (предмета)|卵を[二つ]使う。|Ikkita tuxum ishlataman.|Использую два яйца.|5
三つ|みっつ|uchta|три (предмета)|かばんが[三つ]ある。|Uchta sumka bor.|Есть три сумки.|5
四つ|よっつ|to'rtta|четыре (предмета)|椅子が[四つ]あります。|To'rtta stul bor.|Есть четыре стула.|5
五つ|いつつ|beshta|пять (предметов)|みかんを[五つ]買った。|Beshta mandarin oldim.|Я купил пять мандаринов.|5
六つ|むっつ|oltita|шесть (предметов)|箱が[六つ]ある。|Oltita quti bor.|Есть шесть коробок.|5
七つ|ななつ|yettita|семь (предметов)|質問が[七つ]あります。|Yettita savol bor.|Есть семь вопросов.|5
八つ|やっつ|sakkizta|восемь (предметов)|ケーキを[八つ]に切る。|Tortni sakkizga bo'laman.|Режу торт на восемь частей.|5
九つ|ここのつ|to'qqizta|девять (предметов)|卵が[九つ]残っている。|To'qqizta tuxum qoldi.|Осталось девять яиц.|5
番号|ばんごう|raqam, nomer|номер|電話[番号]を教えてください。|Telefon raqamingizni ayting.|Скажите ваш номер телефона.|5
グラム|グラム|gramm|грамм|肉を二百[グラム]買う。|Ikki yuz gramm go'sht olaman.|Покупаю двести граммов мяса.|5
キロ|キロ|kilogramm; kilometr|килограмм; километр|米を五[キロ]買った。|Besh kilo guruch oldim.|Я купил пять кило риса.|5
メートル|メートル|metr|метр|プールは二十五[メートル]です。|Basseyn yigirma besh metr.|Бассейн двадцать пять метров.|5
一番|いちばん|eng; birinchi|самый; первый|日本で[一番]高い山は富士山だ。|Yaponiyadagi eng baland tog' — Fudzi.|Самая высокая гора в Японии — Фудзи.|5
倍|ばい|ikki baravar, barobar|вдвое, раз|値段が[倍]になった。|Narx ikki baravar bo'ldi.|Цена выросла вдвое.|4
以上|いじょう|dan ortiq, yuqorida|не менее, свыше|二十歳[以上]の人だけ入れる。|Faqat yigirma va undan katta yoshlilar kira oladi.|Вход только с двадцати лет.|4
以下|いか|dan kam, quyidagi|не более, ниже|千円[以下]の本を探す。|Ming iyenadan oshmaydigan kitob qidiryapman.|Ищу книгу не дороже тысячи иен.|4
以内|いない|ichida, dan oshmagan|в пределах|一時間[以内]に帰ります。|Bir soat ichida qaytaman.|Вернусь в течение часа.|4
以外|いがい|dan tashqari|кроме|日曜日[以外]は働く。|Yakshanbadan boshqa kuni ishlayman.|Работаю все дни, кроме воскресенья.|4
全部|ぜんぶ|hammasi, barchasi|всё|宿題は[全部]終わった。|Uy vazifasi hammasi tugadi.|Всё домашнее задание сделано.|5
点|てん|nuqta; ball|балл; точка|テストで九十[点]を取った。|Testdan to'qson ball oldim.|Я получил девяносто баллов за тест.|4
両方|りょうほう|ikkalasi|оба|犬と猫の[両方]が好きです。|It ham, mushuk ham yoqadi.|Люблю и собак, и кошек.|4
一度|いちど|bir marta|один раз|[一度]日本へ行きたい。|Bir marta Yaponiyaga borgim keladi.|Хочу хоть раз съездить в Японию.|4
一枚|いちまい|bir varaq (yupqa narsa)|один лист (плоское)|紙を[一枚]ください。|Bir varaq qog'oz bering.|Дайте один лист бумаги.|5
一本|いっぽん|bitta (uzun narsa)|одна штука (длинное)|鉛筆を[一本]借りた。|Bitta qalam oldim.|Я одолжил один карандаш.|5
一冊|いっさつ|bitta (kitob)|одна (книга)|本を[一冊]読んだ。|Bitta kitob o'qidim.|Я прочёл одну книгу.|5
一匹|いっぴき|bitta (kichik hayvon)|один (о животном)|猫が[一匹]いる。|Bitta mushuk bor.|Есть одна кошка.|5
一台|いちだい|bitta (mashina, texnika)|одна (о технике)|車が[一台]止まっている。|Bitta mashina turibdi.|Стоит одна машина.|5
一個|いっこ|bir dona|одна штука|消しゴムを[一個]買った。|Bitta o'chirg'ich oldim.|Я купил один ластик.|5
一回|いっかい|bir marta|один раз|週に[一回]泳ぐ。|Haftada bir marta suzaman.|Плаваю раз в неделю.|5
一月|いちがつ|yanvar|январь|[一月]は寒いです。|Yanvarda sovuq.|В январе холодно.|5
二月|にがつ|fevral|февраль|[二月]は二十八日までです。|Fevral yigirma sakkiz kunlik.|В феврале двадцать восемь дней.|5
三月|さんがつ|mart|март|[三月]に学校が終わる。|Maktab martda tugaydi.|Учебный год кончается в марте.|5
四月|しがつ|aprel|апрель|[四月]に桜が咲く。|Aprelda sakura gullaydi.|В апреле цветёт сакура.|5
五月|ごがつ|may|май|[五月]は休みが多い。|Mayda dam olish kunlari ko'p.|В мае много выходных.|5
六月|ろくがつ|iyun|июнь|[六月]は雨が多い。|Iyunda yomg'ir ko'p.|В июне много дождей.|5
七月|しちがつ|iyul|июль|[七月]から夏休みです。|Iyuldan yozgi ta'til.|С июля каникулы.|5
八月|はちがつ|avgust|август|[八月]はとても暑い。|Avgust juda issiq.|Август очень жаркий.|5
九月|くがつ|sentabr|сентябрь|[九月]に学校が始まる。|Maktab sentabrda boshlanadi.|Школа начинается в сентябре.|5
十月|じゅうがつ|oktabr|октябрь|[十月]は涼しいです。|Oktabrda salqin.|В октябре прохладно.|5
十一月|じゅういちがつ|noyabr|ноябрь|[十一月]に京都へ行く。|Noyabrda Kiotoga boraman.|В ноябре еду в Киото.|5
十二月|じゅうにがつ|dekabr|декабрь|[十二月]に雪が降った。|Dekabrda qor yog'di.|В декабре выпал снег.|5
何時|なんじ|soat necha|который час|今、[何時]ですか。|Hozir soat necha?|Который сейчас час?|5
一分|いっぷん|bir daqiqa|одна минута|[一分]待ってください。|Bir daqiqa kutib turing.|Подождите одну минуту.|5
一年|いちねん|bir yil|один год|日本に[一年]住んでいる。|Yaponiyada bir yildan beri yashayman.|Живу в Японии один год.|5
一か月|いっかげつ|bir oy (muddat)|один месяц (срок)|[一か月]休みたい。|Bir oy dam olgim keladi.|Хочу отдохнуть месяц.|5
一週間|いっしゅうかん|bir hafta|одна неделя|旅行は[一週間]です。|Safar bir haftalik.|Поездка на неделю.|5
一歳|いっさい|bir yosh|один год (возраст)|娘は[一歳]になった。|Qizim bir yoshga to'ldi.|Дочке исполнился год.|5
一階|いっかい|birinchi qavat|первый этаж|受付は[一階]です。|Qabulxona birinchi qavatda.|Регистратура на первом этаже.|5
週末|しゅうまつ|dam olish kunlari|выходные|[週末]に友達と会う。|Dam olish kuni do'stim bilan uchrashaman.|В выходные встречаюсь с другом.|5
# Odamlar va oila
少年|しょうねん|o'smir bola|мальчик, подросток|その[少年]はうれしくて叫んだ。|O'sha bola xursandligidan qichqirib yubordi.|Мальчик радостно вскрикнул.|3
人間|にんげん|inson|человек|犬は[人間]よりも速く走れる。|It odamdan tezroq yuguradi.|Собака бегает быстрее, чем человек.|3
少女|しょうじょ|qizcha|девочка|その[少女]は楽しそうに笑った。|O'sha qizcha quvnoq kuldi.|Девочка радостно засмеялась.|3
母親|ははおや|ona|мать|その女の子は彼女の[母親]と似ている。|O'sha qizcha onasiga o'xshaydi.|Девочка похожа на свою мать.|3
他人|たにん|begona, boshqa odam|посторонний, другой человек|[他人]を軽蔑してはいけない。|Boshqalarni mensimaslik yaramaydi.|Не относись к другим с пренебрежением.|3
父親|ちちおや|ota|отец|ジャックは[父親]に似ている。|Jek otasiga o'xshaydi.|Джек похож на своего отца.|3
老人|ろうじん|keksa odam|старик, пожилой человек|[老人]が突然私に話しかけた。|Bir keksa odam to'satdan menga gap qotdi.|Внезапно старик заговорил со мной.|3
名|な|nom, ism|имя|彼の[名]は世界中で知られている。|Uning nomi butun dunyoga ma'lum.|Его имя известно по всему миру.|3
全員|ぜんいん|hamma a'zolar|все (люди)|私は事実を友達[全員]に知らせた。|Bu haqiqatni barcha do'stlarimga bildirdim.|Я поведал всем друзьям о реальном положении вещей.|3
姿|すがた|qiyofa, ko'rinish|облик, фигура|彼女はトラの[姿]を見て気絶した。|U yo'lbarsni ko'rib hushidan ketdi.|Увидев тигра, она упала в обморок.|3
出身|しゅっしん|kelib chiqish joyi|родом из|彼はイギリス[出身]である。|U angliyalik.|Он из Англии.|3
美人|びじん|go'zal ayol|красавица|彼女は本当に[美人]だ。|U haqiqatan ham go'zal.|Она настоящая красавица.|3
仲間|なかま|o'rtoq, sherik|товарищ, компания|[仲間]に入りませんか。|Bizga qo'shilasizmi?|Будешь за компанию?|3
人類|じんるい|insoniyat|человечество|核兵器は[人類]にとって脅威だ。|Yadro quroli insoniyatga tahdiddir.|Ядерное оружие - это угроза человечеству.|3
育つ|そだつ|o'smoq, ulg'aymoq|расти|私は横浜で[育った]。|Men Yokohamada ulg'ayganman.|Я вырос в Иокогаме.|3
婦人|ふじん|ayol, xonim|дама|車の中に一人の[婦人]と２匹の犬がいます。|Mashinada bir ayol va ikkita it bor.|В машине находится женщина и две собаки.|3
人物|じんぶつ|shaxs|личность, человек|確かに彼はその仕事に最適の[人物]だ。|Haqiqatan u bu ishga eng mos odam.|Он определенно самый подходящий для этой работы человек.|3
自身|じしん|o'zi|сам|ジェーン[自身]がこの手紙を書いた。|Bu xatni Jeynning o'zi yozgan.|Джейн сама написала это письмо.|3
様子|ようす|ahvol, ko'rinish|состояние, вид|彼が君の[様子]を尋ねていた。|U sening ahvolingni so'ragandi.|Он спрашивал о тебе.|3
夫人|ふじん|rafiqa, xonim|супруга, госпожа|招待客の中には市長とその[夫人]がいた。|Mehmonlar orasida shahar hokimi va rafiqasi bor edi.|Среди приглашённых были мэр и его жена.|3
夫婦|ふうふ|er-xotin|супруги|[夫婦]は別れた後、二度と会う事はなかった。|Er-xotin ajrashgach, qayta ko'rishmadi.|Супруги развелись и больше никогда не виделись.|3
生まれ|うまれ|tug'ilgan (yil, joy)|рождение, родом|私は１９６０年[生まれ]だ。|Men 1960-yilda tug'ilganman.|Я родился в 1960 году.|3
個人|こじん|shaxs, shaxsiy|личность, личный|彼は社長の[個人]秘書だ。|U direktorning shaxsiy kotibi.|Он личный секретарь директора.|3
双子|ふたご|egizaklar|близнецы|ジーンとケートは[双子]だ。|Jin va Keyt — egizaklar.|Джейн и Кейт — близнецы.|3
離婚|りこん|ajrashish|развод|彼は先月妻と[離婚]した。|U o'tgan oy xotini bilan ajrashdi.|Он развелся с женой в прошлом месяце.|3
姉妹|しまい|opa-singil|сёстры|彼の[姉妹]は二人とも美人です。|Uning ikkala opa-singlisi ham chiroyli.|Обе его сестры - красавицы.|3
幼い|おさない|yosh, go'dak|маленький, юный|まだ[幼い]時に歌を始めました。|Yoshligimda kuylay boshlaganman.|Я начал петь еще в раннем детстве.|3
青年|せいねん|yigit|юноша|トムは逞しい[青年]だ。|Tom baquvvat yigit.|Том — крепкий юноша.|3
一人一人|ひとりひとり|har bir kishi|каждый|女王は試合後に選手の[一人一人]と握手をした。|Qirolicha o'yindan keyin har bir o'yinchi bilan qo'l berib ko'rishdi.|После матча королева пожала руки каждому игроку.|3
婚約|こんやく|unashtirilish|помолвка|彼は私のいとこと[婚約]した。|U jiyanim bilan unashtirildi.|Он обручился с моей двоюродной сестрой.|3
独身|どくしん|bo'ydoq, turmush qurmagan|холостой|彼は一生[独身]で過ごした。|U umrini bo'ydoq o'tkazdi.|Он прожил всю жизнь холостяком.|3
成人|せいじん|voyaga yetgan odam|взрослый|その映画は[成人]向きだ。|O'sha film kattalar uchun.|Этот фильм - для взрослых.|3
主婦|しゅふ|uy bekasi|домохозяйка|[主婦]は家庭の仕事がたくさんある。|Uy bekasining uy ishlari ko'p.|У домохозяйки много работы по дому.|3
親戚|しんせき|qarindosh|родственник|キュウリはスイカの[親戚]だ。|Bodring — tarvuzning qarindoshi.|Огурцы - родственники арбузов.|3
恋人|こいびと|sevgili|возлюбленный|[恋人]よ、我に帰れ。|Sevgilim, qaytgin menga.|Любимый, вернись ко мне.|3
亡くす|なくす|(yaqinidan) judo bo'lmoq|потерять (близкого)|私は１４歳のときに、父をくも膜下出血で[亡くした]。|O'n to'rt yoshimda otamdan judo bo'lganman.|Когда мне было четырнадцать лет, мой папа умер от субарахноидального кровоизлияния.|3
本人|ほんにん|o'zi (aynan shu odam)|сам человек|彼[本人]がやってきた。|Uning o'zi keldi.|Он пришел лично.|3
誕生|たんじょう|tug'ilish|рождение|生命はいつ[誕生した]のですか。|Hayot qachon paydo bo'lgan?|Когда зародилась жизнь?|3
墓|はか|qabr|могила|トムはメアリーの[墓]に花を供えた。|Tom Merining qabriga gul qo'ydi.|Том возложил цветы на могилу Мэри.|3
孫|まご|nevara|внук, внучка|彼らは[孫]を誉めた。|Ular nevarasini maqtashdi.|Они хвалили своего внука.|3
迷子|まいご|adashib qolgan bola|потерявшийся ребёнок|その[迷子]の女の子は泣きじゃくりながら名前を言った。|Adashgan qizcha hiqillab yig'lab ismini aytdi.|Потерявшаяся девочка выдавила сквозь слезы свое имя.|3
姓|せい|familiya|фамилия|彼女は結婚前スミス[姓]だった。|Turmushga chiqqunga qadar familiyasi Smit edi.|До замужества она была Смит.|3
従姉妹|いとこ|amakivachcha, xolavachcha (qiz)|двоюродная сестра|彼の[従姉妹]は、名前は忘れたが、看護婦だった。|Uning ismi esimda yo'q amakivachchasi hamshira edi.|Его двоюродная сестра, не помню её имени, была сиделкой.|3
児童|じどう|bola (maktab yoshidagi)|ребёнок, школьник|[児童]はみんなその新しい先生が好きになった。|Bolalarning hammasi yangi o'qituvchini yaxshi ko'rib qoldi.|Все дети полюбили нового учителя.|3
叔父|おじ|amaki, tog'a|дядя|彼は[叔父]を訪れるつもりだ。|U amakisini ko'rgani bormoqchi.|Я собираюсь навестить дядю.|2
叔母|おば|amma, xola|тётя|彼の[叔母]は猫を３匹飼っている。|Uning xolasi uchta mushuk boqadi.|У его тётки три кошки.|2
主人|しゅじん|er; xo'jayin|муж; хозяин|[主人]は料理がとても上手です。|Erim ovqatni juda yaxshi pishiradi.|Мой муж очень хорошо готовит.|2
夫妻|ふさい|er-xotin (hurmat bilan)|супруги (вежл.)|ウィリアムズ[夫妻]は、両親が死んだ子供を養子にした。|Uilyamslar oilasi yetim bolani asrab oldi.|Супруги Уильямс усыновили ребенка, родители которого умерли.|2
自宅|じたく|o'z uyi|свой дом|彼はイギリスのケンブリッジの[自宅]にいた。|U Angliyada, Kembrijdagi uyida edi.|Он находился в своём доме в Кембридже, что находится в Англии.|2
甘やかす|あまやかす|erkalatib yubormoq|баловать|若い親はしばしば子どもを[甘やかす]。|Yosh ota-onalar ko'pincha bolani erkalatib yuboradi.|Молодые родители часто балуют своих детей.|2
祖先|そせん|ajdod|предок|私たちは[祖先]をうやまうべきだ。|Ajdodlarimizni hurmat qilishimiz kerak.|Мы должны уважать наших предков.|2
葬式|そうしき|dafn marosimi|похороны|その婦人の[葬式]は地元の教会で行われた。|Ayolning dafn marosimi mahalliy cherkovda o'tdi.|Похороны женщины проходили в местной церкви.|2
親類|しんるい|qarindoshlar|родня|遠くの[親類]より近くの他人。|Uzoqdagi qarindoshdan yaqindagi qo'shni yaxshi.|Близкий сосед лучше дальнего родственника.|2|Uzoqdagi qarindoshdan ko'ra yaqindagi begona
育児|いくじ|bola parvarishi|уход за ребёнком|[育児]のために仕事を辞めようと考えたことはありますか？|Bola parvarishi uchun ishdan ketishni o'ylaganmisiz?|Вы никогда не думали оставить работу ради воспитания детей?|2
末っ子|すえっこ|kenja farzand|младший ребёнок|私は[末っ子]です。|Men kenja farzandman.|Я младший ребёнок в семье.|2
父母|ふぼ|ota va ona|отец и мать|私の[父母]は、そこに大きな農場を持っている。|Ota-onamning o'sha yerda katta fermasi bor.|У моих родителей там большая ферма.|2
孝行|こうこう|ota-onaga g'amxo'rlik|почтение к родителям|敬老の日には祖父母を訪ねて[孝行します]。|Keksalar kuni bobo-buvimni ko'rgani boraman.|В День уважения к старшим мы посещаем своих бабушек и дедушек и делаем для них хорошие вещи.|2
紳士|しんし|janob, jentlmen|джентльмен|彼はどこから見ても[紳士]だ。|U har tomondan jentlmen.|Он джентльмен, как ни посмотри.|1
養う|やしなう|boqmoq (oilani)|содержать, кормить (семью)|彼には[養う]べき家族がいる。|Uning boqishi kerak bo'lgan oilasi bor.|Ему нужно содержать семью.|1
群衆|ぐんしゅう|olomon|толпа|私は[群衆]の中で彼女を見つけた。|Uni olomon ichidan topdim.|Я нашёл её среди толпы.|1
世代|せだい|avlod|поколение|彼らは年上の[世代]と何の共通点もない。|Ularning katta avlod bilan hech umumiyligi yo'q.|У них нет ничего общего со старшим поколением.|1
孤児|こじ|yetim|сирота|彼はその[孤児]を養子にした。|U yetim bolani asrab oldi.|Он усыновил сироту.|1
自立|じりつ|mustaqillik (shaxsiy)|самостоятельность|君は両親に頼りすぎだよ。もっと[自立]しなくちゃ。|Ota-onangga ko'p suyanasan. Mustaqilroq bo'lishing kerak.|Ты слишком полагаешься на своих родителей. Ты должен быть более независимым.|1
育ち|そだち|tarbiya, ulg'ayish|воспитание|彼女は[育ち]がよい。|U tarbiyali.|Она хорошо воспитана.|1
家出|いえで|uydan qochish|уход из дома (побег)|彼は[家出]をした。|U uydan qochib ketdi.|Он убежал из дому.|1
一同|いちどう|hamma (guruh)|все присутствующие|おばあちゃんが突然死んで家族[一同]驚いた。|Buvim to'satdan vafot etib, butun oila esankirab qoldi.|Вся семья была потрясена скоропостижной кончиной бабушки.|1
同い年|おないどし|tengdosh|ровесник|ジョンは私と[同い年]です。|Jon men bilan tengdosh.|Мы с Джоном - одногодки.|1
お袋|おふくろ|onam (erkaklar tilida)|мать (разг.)|[お袋]の前ではそのことに触れるな。|Onamning oldida bu haqda og'iz ochma.|Не упоминай об этом при моей матери.|1
墓地|ぼち|qabriston|кладбище|Ｊ．Ｆ．ケネディはアーリントン[墓地]に埋葬された。|J. F. Kennedi Arlington qabristoniga dafn etilgan.|Дж. Ф. Кеннеди был похоронен на Арлингтонском кладбище.|1
故郷|こきょう|ona yurt|родной край|雪を見ると[故郷]を思い出す。|Qorni ko'rsam, ona yurtim esimga tushadi.|Когда вижу снег, вспоминаю родные края.|3
一家|いっか|oila, xonadon|семья|ジョンソン[一家]はパーティーをするのが大好きだ。|Jonsonlar oilasi bazm qilishni juda yaxshi ko'radi.|Семья Джонсонов обожает вечеринки.|3
不在|ふざい|joyida yo'qlik|отсутствие (на месте)|私は彼女が[不在]なので失望した。|U yo'qligidan hafsalam pir bo'ldi.|Я расстроился, что её не было на месте.|1
女子|じょし|qizlar|девушки, девочки|このクラスには１５人の男子と２８人の[女子]がいる。|Bu sinfda 15 o'g'il va 28 qiz bor.|В этом классе 15 мальчиков и 28 девочек.|3
連中|れんちゅう|to'da, ulfatlar|компания, шайка|あの[連中]には近づいてはいけないよ。|Ularga yaqinlashma.|Не приближайся к этой компании.|1
集団|しゅうだん|guruh, jamoa|группа, коллектив|君はいまやエリート[集団]の一員だ。|Endi sen elita guruhining a'zosisan.|Теперь ты член элитной группы.|3
人種|じんしゅ|irq|раса|世界にはいろいろな[人種]がいる。|Dunyoda turli irqlar bor.|В мире есть разные расы.|3
自己|じこ|o'zlik, o'zi|сам, эго|彼は[自己]を没却する男ではない。|U o'zligini yo'qotadigan erkak emas.|Он не из тех, кто теряет себя.|3
集まり|あつまり|yig'in, to'planish|собрание, встреча|今夜、家族の[集まり]がある。|Bugun kechqurun oilaviy yig'in bor.|Сегодня вечером семейная встреча.|2
お母様|おかあさま|onangiz (hurmat bilan)|ваша матушка|[お母様]はお元気ですか。|Onangiz sog'mi?|Как здоровье вашей матушки?|3
お父様|おとうさま|otangiz (hurmat bilan)|ваш батюшка|[お父様]によろしくお伝えください。|Otangizga salom ayting.|Передайте привет вашему отцу.|3
奥様|おくさま|rafiqangiz (hurmat bilan)|ваша супруга|[奥様]もご一緒にどうぞ。|Rafiqangiz bilan birga keling.|Приходите вместе с супругой.|3
坊ちゃん|ぼっちゃん|o'g'lingiz (hurmat bilan), boyvachcha|ваш сынок; барчук|かわいい[坊ちゃん]ですね。|O'g'lingiz juda shirin ekan.|Какой у вас милый сынок.|2
親孝行|おやこうこう|ota-onaga mehribonlik|сыновняя почтительность|旅行に連れて行って[親孝行]した。|Sayohatga olib borib, ota-onamni xursand qildim.|Я порадовал родителей поездкой.|2
気遣い|きづかい|g'amxo'rlik, e'tibor|забота, внимание|温かい[気遣い]に感謝します。|Mehribon e'tiboringiz uchun rahmat.|Спасибо за тёплую заботу.|2
後輩|こうはい|quyi kursdosh, kichik hamkasb|младший коллега, младшекурсник|[後輩]に仕事を教える。|Kichik hamkasbimga ish o'rgataman.|Учу работе младшего коллегу.|2
コミュニケーション|コミュニケーション|muloqot|общение, коммуникация|家族との[コミュニケーション]は大切だ。|Oila bilan muloqot muhim.|Общение с семьёй важно.|2
子孫|しそん|avlod|потомки|美しい自然を[子孫]に残したい。|Go'zal tabiatni avlodlarga qoldirmoqchimiz.|Хочу сохранить природу для потомков.|2
実家|じっか|ota-ona uyi|родительский дом|正月に[実家]へ帰る。|Yangi yilda ota-onamning uyiga boraman.|На Новый год еду к родителям.|2
先輩|せんぱい|yuqori kursdosh, katta hamkasb|старший коллега, старшекурсник|[先輩]にご飯をおごってもらった。|Katta hamkasbim ovqatga taklif qildi.|Старший коллега угостил меня обедом.|4
祖父母|そふぼ|bobo-buvi|дедушка и бабушка|[祖父母]は田舎に住んでいる。|Bobom bilan buvim qishloqda yashaydi.|Дедушка с бабушкой живут в деревне.|2
知人|ちじん|tanish|знакомый|[知人]の紹介で就職した。|Tanishim tavsiyasi bilan ishga kirdim.|Я устроился по рекомендации знакомого.|2
年上|としうえ|yoshi katta|старше (по возрасту)|夫は私より三つ[年上]だ。|Erim mendan uch yosh katta.|Муж старше меня на три года.|2
年下|としした|yoshi kichik|младше (по возрасту)|[年下]の友達に教わった。|Yoshi kichik do'stimdan o'rgandim.|Я научился у младшего друга.|2
一人っ子|ひとりっこ|yolg'iz farzand|единственный ребёнок|私は[一人っ子]です。|Men yolg'iz farzandman.|Я единственный ребёнок в семье.|2
目下|めした|o'zidan kichik, tobe|младший по положению|[目下]の人にも丁寧に話す。|Kichiklarga ham hurmat bilan gapiraman.|Вежливо говорю и с младшими.|2
人|ひと|odam, inson, kishi|человек|あの[人]は先生です。|U kishi o'qituvchi.|Тот человек — учитель.|5
一人|ひとり|bir kishi, yolg'iz|один человек; один|[一人]で旅行した。|Yolg'iz sayohat qildim.|Я путешествовал один.|5
二人|ふたり|ikki kishi|двое|子供が[二人]います。|Ikki farzandim bor.|У меня двое детей.|5
大勢|おおぜい|ko'pchilik, ko'p odam|много людей|公園に人が[大勢]いる。|Bog'da odam ko'p.|В парке много людей.|5
家族|かぞく|oila|семья|[家族]は五人です。|Oilamiz besh kishi.|Нас в семье пятеро.|5
両親|りょうしん|ota-ona|родители|[両親]は田舎に住んでいる。|Ota-onam qishloqda yashaydi.|Родители живут в деревне.|5
父|ちち|ota|(мой) отец|[父]は会社員です。|Otam kompaniyada ishlaydi.|Мой отец — служащий.|5
母|はは|ona|(моя) мама|[母]は料理が上手です。|Onam pazanda.|Мама хорошо готовит.|5
お父さん|おとうさん|ota, dada|папа, отец|[お父さん]はお元気ですか。|Otangiz yaxshimilar?|Как поживает ваш отец?|5
お母さん|おかあさん|ona, oyi|мама|[お母さん]、ただいま。|Oyi, men keldim.|Мама, я дома.|5
兄|あに|aka|(мой) старший брат|[兄]は大学生です。|Akam talaba.|Мой старший брат — студент.|5
姉|あね|opa|(моя) старшая сестра|[姉]は銀行で働いている。|Opam bankda ishlaydi.|Сестра работает в банке.|5
弟|おとうと|uka|младший брат|[弟]は十歳です。|Ukam o'n yoshda.|Младшему брату десять лет.|5
妹|いもうと|singil|младшая сестра|[妹]と買い物に行く。|Singlim bilan xaridga boraman.|Иду за покупками с сестрой.|5
お兄さん|おにいさん|aka|старший брат (вежл.)|[お兄さん]は何歳ですか。|Akangiz necha yoshda?|Сколько лет вашему брату?|5
お姉さん|おねえさん|opa|старшая сестра (вежл.)|[お姉さん]は学生ですか。|Opangiz talabami?|Ваша сестра студентка?|5
兄弟|きょうだい|aka-uka, tug'ishganlar|братья и сёстры|[兄弟]は三人です。|Uch aka-ukamiz.|Нас трое братьев.|5
おじいさん|おじいさん|bobo; qariya|дедушка; старик|[おじいさん]は毎朝散歩する。|Bobom har tong sayr qiladi.|Дедушка гуляет каждое утро.|5
おばあさん|おばあさん|buvi; kampir|бабушка; старушка|[おばあさん]の家へ行く。|Buvimning uyiga boraman.|Еду к бабушке.|5
おじさん|おじさん|amaki, tog'a|дядя|[おじさん]は東京にいます。|Amakim Tokioda.|Дядя в Токио.|5
おばさん|おばさん|xola, amma|тётя|[おばさん]にお菓子をもらった。|Xolam shirinlik berdi.|Тётя дала мне сладости.|5
奥さん|おくさん|xotin, rafiqa|(ваша) жена|田中さんの[奥さん]は医者です。|Tanakaning rafiqasi shifokor.|Жена Танаки — врач.|5
子供|こども|bola, farzand|ребёнок|[子供]が公園で遊ぶ。|Bolalar bog'da o'ynaydi.|Дети играют в парке.|5
男|おとこ|erkak|мужчина|[男]の人が立っている。|Bir erkak turibdi.|Стоит мужчина.|5
女|おんな|ayol, xotin|женщина|[女]の人が歌っている。|Bir ayol qo'shiq aytyapti.|Поёт женщина.|5
男の子|おとこのこ|o'g'il bola|мальчик|[男の子]が生まれた。|O'g'il tug'ildi.|Родился мальчик.|5
女の子|おんなのこ|qiz bola|девочка|[女の子]が笑っている。|Qizcha kulyapti.|Девочка смеётся.|5
大人|おとな|katta odam, voyaga yetgan|взрослый|切符は[大人]二枚です。|Kattalarga ikkita chipta.|Два взрослых билета.|5
外国人|がいこくじん|chet ellik, xorijlik, ajnabiy|иностранец|この町は[外国人]が多い。|Bu shaharda chet elliklar ko'p.|В этом городе много иностранцев.|5
警官|けいかん|politsiyachi|полицейский|[警官]が来た。|Politsiyachi keldi.|Пришёл полицейский.|5
医者|いしゃ|shifokor, doktor, vrach|врач|兄は[医者]です。|Akam shifokor.|Мой брат — врач.|5
結婚|けっこん|nikoh, turmush qurish, uylanish|брак, женитьба|姉は去年[結婚]した。|Opam o'tgan yili turmushga chiqdi.|Сестра вышла замуж в прошлом году.|5
祖父|そふ|bobo, buva|(мой) дедушка|[祖父]は八十歳です。|Bobom sakson yoshda.|Дедушке восемьдесят лет.|4
祖母|そぼ|buvi|(моя) бабушка|[祖母]は元気です。|Buvim bardam.|Бабушка здорова.|4
親|おや|ota-ona|родитель|[親]に電話する。|Ota-onamga telefon qilaman.|Звоню родителям.|4
夫|おっと|er, turmush o'rtoq|(мой) муж|[夫]は今仕事です。|Erim hozir ishda.|Муж сейчас на работе.|4
妻|つま|xotin, rafiqa|(моя) жена|[妻]と買い物に行った。|Xotinim bilan xaridga bordim.|Мы с женой ходили за покупками.|4
家内|かない|xotinim|(моя) жена|[家内]は料理が好きです。|Xotinim ovqat pishirishni yaxshi ko'radi.|Жена любит готовить.|4
ご主人|ごしゅじん|eringiz, xo'jayin|(ваш) муж|[ご主人]はお元気ですか。|Eringiz yaxshimilar?|Как поживает ваш муж?|4
息子|むすこ|o'g'il|сын|[息子]は小学生です。|O'g'lim boshlang'ich maktabda o'qiydi.|Сын учится в начальной школе.|4
娘|むすめ|qiz (farzand)|дочь|[娘]はピアノを習っている。|Qizim pianino o'rganyapti.|Дочь учится играть на пианино.|4
お子さん|おこさん|farzandingiz|(ваш) ребёнок|[お子さん]は何歳ですか。|Farzandingiz necha yoshda?|Сколько лет вашему ребёнку?|4
お嬢さん|おじょうさん|qizingiz, qiz|(ваша) дочь, барышня|[お嬢さん]は大学生ですか。|Qizingiz talabami?|Ваша дочь студентка?|4
子|こ|bola, farzand|ребёнок|いい[子]ですね。|Yaxshi bola ekan.|Хороший ребёнок.|4
赤ちゃん|あかちゃん|chaqaloq, go'dak|младенец|[赤ちゃん]が寝ている。|Chaqaloq uxlayapti.|Малыш спит.|4
赤ん坊|あかんぼう|chaqaloq, go'dak|младенец|[赤ん坊]が泣き出した。|Go'dak yig'lab yubordi.|Младенец заплакал.|4
男性|だんせい|erkak|мужчина (офиц.)|三十歳の[男性]です。|O'ttiz yoshli erkak.|Это мужчина тридцати лет.|4
女性|じょせい|ayol|женщина (офиц.)|[女性]の社長が増えた。|Ayol rahbarlar ko'paydi.|Стало больше женщин-директоров.|4
お金持ち|おかねもち|boy, badavlat|богач|[お金持ち]になりたい。|Boy bo'lishni xohlayman.|Хочу стать богатым.|4
客|きゃく|mehmon; mijoz|гость; клиент|店に[客]が多い。|Do'konda mijoz ko'p.|В магазине много клиентов.|4
泥棒|どろぼう|o'g'ri|вор|[泥棒]が入った。|O'g'ri kiribdi.|Забрался вор.|4
すり|すり|cho'ntakkesar, kissavur|карманник|電車で[すり]に気をつけて。|Poyezdda cho'ntakkesardan ehtiyot bo'l.|В поезде берегись карманников.|4
おまわりさん|おまわりさん|politsiyachi|полицейский (разг.)|[おまわりさん]に道を聞く。|Politsiyachidan yo'l so'rayman.|Спрашиваю дорогу у полицейского.|5
日本人|にほんじん|yapon (kishi)|японец|友達は[日本人]です。|Do'stim yapon.|Мой друг — японец.|5
会社員|かいしゃいん|kompaniya xodimi|служащий фирмы|父は[会社員]です。|Otam kompaniya xodimi.|Мой отец — служащий.|5
何人|なんにん|necha kishi|сколько человек|家族は[何人]ですか。|Oilangiz necha kishi?|Сколько человек в вашей семье?|5
パパ|パパ|dada|папа|[パパ]、早く帰ってきてね。|Dada, tezroq qayting.|Папа, возвращайся скорее.|4
ママ|ママ|oyi|мама|[ママ]と公園へ行った。|Oyim bilan bog'ga bordim.|Я ходил с мамой в парк.|4
# Mavhum tushunchalar
考え|かんがえ|fikr, o'y|мысль, идея|あなたの[考え]を言ってください。|Fikringizni ayting.|Скажи, пожалуйста, что ты думаешь.|3
事実|じじつ|fakt|факт|これは証明済みの[事実]だ。|Bu isbotlangan fakt.|Это доказанный факт.|3
人生|じんせい|hayot, umr|жизнь|できるうちに[人生]を楽しめ。|Imkon borida hayotdan zavqlan.|Наслаждайся жизнью, пока можешь.|3
行動|こうどう|harakat, xatti-harakat|действие, поступок|彼はばかげた[行動]をした。|U ahmoqona ish qildi.|Он поступил глупо.|3
価値|かち|qiymat, qadr|ценность, стоимость|この映画は見る[価値]がある。|Bu filmni ko'rsa arziydi.|Этот фильм стоит посмотреть.|3
方法|ほうほう|usul|способ, метод|私たちは別の[方法]を採用した。|Biz boshqa usulni tanladik.|Мы воспользовались другим методом.|3
困難|こんなん|qiyinchilik; qiyin|трудность; трудный|彼の言ってる事を理解するのは[困難]だ。|Uning gapini tushunish qiyin.|Сложно понять то, что он говорит.|3
決心|けっしん|qat'iy qaror|решимость, решение|彼女は医者になろうと[決心]した。|U shifokor bo'lishga qat'iy qaror qildi.|Она решила стать врачом.|3
目的|もくてき|maqsad|цель|彼の[目的]はそのテストに合格することです。|Uning maqsadi o'sha testdan o'tish.|Его цель - сдать этот экзамен.|3
件|けん|masala, ish|дело, вопрос|僕はその[件]と何も関係がない。|Mening bu ishga hech qanday aloqam yo'q.|Я не имею к этому делу никакого отношения.|3
神|かみ|xudo|бог|私たちは[神]の存在を信じる。|Biz Xudoning borligiga ishonamiz.|Мы верим в существование Бога.|3
判断|はんだん|hukm chiqarish, baholash|суждение, решение|決して見かけで[判断]するな。|Hech qachon tashqi ko'rinishga qarab hukm chiqarma.|Не надо судить по внешности.|3
存在|そんざい|mavjudlik|существование|神は[存在]すると思いますか。|Sizningcha, Xudo mavjudmi?|Как вы думаете, Бог существует?|3
決定|けってい|qaror|решение|その[決定]は最終的なものではない。|Bu qaror yakuniy emas.|Это неокончательное решение.|3
次第|しだい|...ga bog'liq|зависит от...|私の幸せはあなた[次第]です。|Mening baxtim sizga bog'liq.|Моё счастье зависит от вас.|3
状況|じょうきょう|vaziyat|ситуация|以前と比べると[状況]は随分良くなった。|Avvalgiga qaraganda vaziyat ancha yaxshilandi.|Ситуация значительно улучшилась по сравнению с тем, что было.|3
状態|じょうたい|holat|состояние|彼は三日間無意識の[状態]だ。|U uch kundan beri behush holatda.|Он был без сознания три дня.|3
変化|へんか|o'zgarish|изменение|何か、[変化]に気づきましたか。|Biror o'zgarish sezdingizmi?|Вы заметили какие-нибудь перемены?|3
種類|しゅるい|tur, xil|вид, сорт|どんな[種類]の花が好きですか。|Qanaqa gullarni yoqtirasiz?|Какие цветы Вам нравятся?|3
傾向|けいこう|moyillik, tendensiya|тенденция|列車の旅は減る[傾向]にある。|Poyezdda sayohat qilish kamayib boryapti.|Поездки на поезде теряют популярность.|3
違い|ちがい|farq; xato|разница; ошибка|番号[違い]のようですが。|Raqamda adashganga o'xshaysiz.|Похоже, Вы ошиблись номером.|3
手段|しゅだん|vosita|средство, способ|言葉はコミュニケーションのひとつの[手段]である。|So'z — muloqotning bir vositasi.|Язык - это одно из средств общения.|3
実現|じつげん|ro'yobga chiqish|осуществление|私の夢はもうすぐ[実現]する。|Orzuim tez orada ushaladi.|Моя мечта скоро осуществится.|3
一致|いっち|mos kelish|совпадение|それは彼の言ったことと[一致]しない。|Bu uning aytganiga mos kelmaydi.|Это не согласуется с тем, что он сказал.|3
物事|ものごと|narsalar, ishlar|вещи, дела|年をとったので、[物事]が違って見えるようになりました。|Yoshim o'tib, narsalarni boshqacha ko'ra boshladim.|Я стал старше, поэтому я стал смотреть на вещи по-другому.|3
想像|そうぞう|tasavvur|воображение|私は月での生活を[想像]してみた。|Oydagi hayotni tasavvur qilib ko'rdim.|Я пытался представить жизнь на Луне.|3
評価|ひょうか|baholash|оценка|我々は君の発明品を高く[評価]している。|Biz ixtiroingizni yuqori baholaymiz.|У нас хорошее мнение о вашем изобретении.|3
考慮|こうりょ|e'tiborga olish|рассмотрение, учёт|彼らに同行しようかと[考慮]中です。|Ular bilan borsammikan, deb o'ylab turibman.|Я подумываю о том, чтобы пойти с ними.|3
結論|けつろん|xulosa|вывод|我々は彼に力を貸そうという[結論]になった。|Biz unga yordam berish kerak degan xulosaga keldik.|Мы пришли к выводу, что ему нужно помочь.|3
同様|どうよう|xuddi shunday|так же, подобно|かなづち[同様]、ボブは全く泳げない。|Bob boltadek cho'kadi, umuman suza olmaydi.|Боб плавает как топор.|3
調子|ちょうし|holat, maromi|состояние, ход|このエンジンは[調子]よく動く。|Bu dvigatel bir maromda ishlaydi.|Этот двигатель работает отлично.|3
可能|かのう|imkoni bor, mumkin|возможный|自分の母国語を忘れ去ることは[可能な]のでしょうか？|Ona tilini butunlay unutish mumkinmi?|Возможно ли полностью забыть свой родной язык?|3
基づく|もとづく|asoslanmoq|основываться|これは事実に[基づいている]。|Bu faktga asoslangan.|Это основывается на фактах.|3
予想|よそう|taxmin|прогноз, ожидание|あなたはどんな結果を[予想]していますか。|Qanday natija kutyapsiz?|Каких результатов вы ожидаете?|3
目標|もくひょう|maqsad, nishon|цель|彼は望んでいた[目標]を達成した。|U ko'zlagan maqsadiga erishdi.|Он достиг желаемой цели.|3
現実|げんじつ|haqiqat, voqelik|реальность|それが[現実]だ。|Haqiqat shu.|Такова реальность.|3
限る|かぎる|...dan yaxshisi yo'q; cheklanmoq|лучше всего; ограничиваться|暑い日は冷たいビールに[限る]。|Issiq kunda sovuq pivodan yaxshisi yo'q.|В жаркий день нет ничего лучше холодного пива.|3
内容|ないよう|mazmun|содержание|これはメニューに書かれてあった[内容]とちがっています。|Bu menyuda yozilganidan farq qiladi.|Это не то, что было написано в меню.|3
事情|じじょう|holat, sabab|обстоятельства|[事情]は後で説明する。|Vaziyatni keyin tushuntiraman.|Я тебе потом объясню ситуацию.|3
区別|くべつ|farqlash|различение|良い英語と、悪い英語はどのようにして[区別]できますか。|To'g'ri va xato ingliz tilini qanday farqlash mumkin?|Как отличить хороший английский от плохого?|3
チャンス|チャンス|imkoniyat|шанс|彼は就職の[チャンス]をつかんだ。|U ishga kirish imkoniyatini qo'lga kiritdi.|Он не упустил шанс трудоустроиться.|3
流れ|ながれ|oqim|течение, ход|[流れ]を渡っている間に馬を取り替えるな。|Ishning o'rtasida yo'lingni o'zgartirma.|Коней на переправе не меняют.|3|Oqimdan kechayotganda otni almashtirma
構成|こうせい|tuzilish, tarkib|состав, структура|１チームは１１人の選手で[構成]されている。|Bir jamoa 11 o'yinchidan iborat.|Команда состоит из одиннадцати игроков.|3
直接|ちょくせつ|bevosita|прямо, непосредственно|大統領に[直接]会える人はごくわずかだ。|Prezident bilan bevosita uchrasha oladiganlar juda kam.|Крайне мало людей могут встретиться с президентом лично.|3
謎|なぞ|sir, jumboq|загадка|これが[謎の]全てを解く鍵だ。|Bu sirning hammasini ochadigan kalit.|Это ключ к решению всей загадки.|3
魅力|みりょく|joziba|обаяние, очарование|その絵には独特の[魅力]がある。|Bu suratning o'ziga xos jozibasi bor.|Эта картина по-своему привлекательна.|3
覚悟|かくご|(yomonga) tayyor turish|готовность (к худшему)|私は地位を捨てる[覚悟]をしている。|Mavqeimdan voz kechishga tayyorman.|Я готов оставить свой пост.|3
比較|ひかく|taqqoslash|сравнение|彼はその模造品を本物と[比較]した。|U nusxani asli bilan taqqosladi.|Он сравнил подделку с оригиналом.|3
被害|ひがい|zarar, talafot|ущерб|台風は多大の[被害]を与えた。|Tayfun katta zarar yetkazdi.|Тайфун причинил огромный ущерб.|3
疑問|ぎもん|savol, shubha|сомнение, вопрос|[疑問]が氷解しました！|Shubham tarqaldi!|Мои сомнения рассеялись!|3
混乱|こんらん|tartibsizlik, sarosima|хаос, путаница|その[混乱]実に名状すべからず。|Bu tartibsizlikni ta'riflab bo'lmaydi.|Этот беспорядок не поддаётся описанию.|3
要素|ようそ|unsur, omil|элемент, фактор|教育は重要な[要素]である。|Ta'lim muhim omildir.|Образование — важный фактор.|3
印|しるし|belgi|знак, метка|分からない言葉に[印]を付けなさい。|Bilmagan so'zlaringizga belgi qo'ying.|Помечай слова, которые не знаешь.|3
納得|なっとく|rozi bo'lish, ishonch hosil qilish|согласие, убеждённость|私は彼の説明で[納得した]。|Uning izohidan qanoatlandim.|Его объяснение меня убедило.|3
効果|こうか|samara, ta'sir|эффект|転地があなたにとって[効果]があるでしょう。|Havo almashtirish sizga foyda qiladi.|Смена обстановки пошла тебе на пользу.|3
適用|てきよう|qo'llash|применение|この方法は[適用]範囲が広い。|Bu usul keng qo'llanadi.|У этого метода широкая область применения.|3
当たり前|あたりまえ|o'z-o'zidan ma'lum, tabiiy|само собой разумеющийся|そんなことは[当たり前]のことだ。|Bu tabiiy hol.|Такие вещи — обычное дело.|3
主義|しゅぎ|prinsip, -izm|принцип|お金を借りる事は私の[主義]に反する。|Qarz olish prinsipimga zid.|Брать деньги в долг против моих правил.|3
維持|いじ|saqlab turish|поддержание|我々は日米間の友好関係を[維持]しなければならない。|Yaponiya–AQSh do'stona aloqalarini saqlab turishimiz kerak.|Мы должны поддерживать дружественные отношения между Японией и Америкой.|3
障害|しょうがい|to'siq; nogironlik|препятствие; инвалидность|彼は予期せぬ[障害]に出会った。|U kutilmagan to'siqqa duch keldi.|Он столкнулся с неожиданным препятствием.|3
一種|いっしゅ|bir turi|разновидность|「椎茸」はキノコの[一種]だ。|Siitake — qo'ziqorinning bir turi.|"Сиитакэ" - это вид грибов.|3
克服|こくふく|yengib o'tish|преодоление|彼は多くの困難を[克服]した。|U ko'p qiyinchiliklarni yengdi.|Он преодолел множество трудностей.|3
常識|じょうしき|umumiy bilim, aql-farosat|здравый смысл|メアリーには[常識]が欠けている。|Merida farosat yetishmaydi.|Мэри не хватает здравого смысла.|3
関連|かんれん|bog'liqlik|связь, отношение|この事実はお互いに[関連]し合っている。|Bu faktlar o'zaro bog'liq.|Эти факты взаимосвязаны.|3
共通|きょうつう|umumiy|общий|見知らぬ人に吠え掛かるのは多くの犬に[共通の]習慣です。|Notanishga hurish ko'p itlarga xos odat.|У многих собак в привычке гавкать на незнакомцев.|3
質|しつ|sifat|качество|翻訳の[質]が良くなった。|Tarjima sifati yaxshilandi.|Качество перевода улучшилось.|3
発達|はったつ|rivojlanish|развитие|嵐は[発達して]台風になった。|Bo'ron kuchayib, tayfunga aylandi.|Буря разрослась в тайфун.|3
逆|ぎゃく|teskari|обратный|１０から０まで[逆に]数えなさい。|O'ndan nolgacha teskari sanang.|Посчитай в обратном порядке от десяти до нуля.|3
連想|れんそう|bog'lab eslash, assotsiatsiya|ассоциация|私はイチゴと言うとショートケーキを[連想]する。|Qulupnay desa, menga tort eslanadi.|Клубника ассоциируется у меня с шорткейком.|3
見解|けんかい|qarash, nuqtai nazar|мнение, взгляд|私個人の[見解]を述べさせて下さい。|Shaxsiy fikrimni aytishga ijozat bering.|Разрешите высказать вам мое личное мнение.|3
一般|いっぱん|umumiy, odatiy|общий, обычный|子供は[一般]には菓子が好きだ。|Bolalar odatda shirinlikni yaxshi ko'radi.|Дети, как правило, любят сласти.|3
重視|じゅうし|muhim deb bilish|придавать значение|彼らは私の意見を[重視]しなかった。|Ular fikrimga ahamiyat bermadi.|Они не придавали большого значения моему мнению.|3
理想|りそう|ideal|идеал|彼は私にとって[理想]の夫です。|U men uchun ideal er.|Он - идеальный муж для меня.|3
策|さく|chora, tadbir|мера, план|正直は必ずしも最上の[策]とは限らない。|Halollik har doim ham eng yaxshi chora emas.|Честность не всегда лучшая политика.|3
特徴|とくちょう|xususiyat|особенность|熱情が彼女の[特徴]の一つだ。|Jo'shqinlik uning xususiyatlaridan biri.|Страстность - одна из ее отличительных черт.|3
悪魔|あくま|shayton|дьявол|彼女は[悪魔]に取り付かれている。|Uni shayton chalgan.|Она одержима дьяволом.|3
限界|げんかい|chegara, had|предел|あらゆるものに[限界]がある。|Hamma narsaning chegarasi bor.|Всему есть предел.|3
活気|かっき|jonlilik|оживление|原宿は東京の中で最も[活気]のある場所の一つである。|Xarajuku Tokioning eng gavjum joylaridan biri.|Харадзюку - одно из оживленнейших мест в Токио.|3
現状|げんじょう|hozirgi ahvol|нынешнее положение|この規則は[現状]に合わない。|Bu qoida hozirgi vaziyatga mos emas.|Это правило не подходит для создавшегося положения.|3
起源|きげん|kelib chiqish|происхождение|ダーウィンは「種の[起源]」を書いた。|Darvin "Turlarning kelib chiqishi"ni yozgan.|Дарвин написал "Происхождение видов".|3
予期|よき|oldindan kutish|ожидание, предвидение|今日この話題になるとは全く[予期]していませんでした。|Bugun bu mavzu chiqishini umuman kutmagandim.|Я совершенно не ожидал, что мы будем обсуждать эту тему сегодня.|3
真理|しんり|haqiqat|истина|彼が言う事にも一面の[真理]がある。|Uning gapida ham bir haqiqat bor.|В том, что он говорит, тоже есть доля правды.|3
例外|れいがい|istisno|исключение|どの規則にも[例外]がある。|Har bir qoidaning istisnosi bor.|У каждого правила есть исключение.|3
創造|そうぞう|yaratish|создание, творение|神は自分の形に人を[創造]された。|Xudo insonni o'z qiyofasida yaratdi.|Бог создал человека по своему подобию.|3
仮定|かてい|faraz|предположение|彼女がここにいると[仮定して]みよう。|U shu yerda deb faraz qilaylik.|Предположим, она здесь.|3
典型|てんけい|tipik namuna|типичный пример|彼女はあらゆる婦徳の[典型]である。|U ayollik fazilatlarining namunasi.|Она образец всех женских добродетелей.|3
契機|けいき|turtki, sabab|повод, толчок|退職を[契機]に茶道を始めた。|Nafaqaga chiqish turtki bo'lib, choy marosimini boshladim.|После отставки я увлёкся чайной церемонией.|3
限り|かぎり|...modomiki, ... ekan|пока, поскольку|話しかけない[限り]めったに話さない人もいる。|Gap qotmaguncha deyarli gapirmaydigan odamlar bor.|Есть люди, которые ничего не рассказывают, пока ты не заговоришь первым.|2
当てはまる|あてはまる|mos kelmoq, taalluqli bo'lmoq|подходить, относиться|その規則は我々外国人にも[当てはまります]か。|Bu qoida biz chet elliklarga ham taalluqlimi?|К нам, иностранцам, это правило тоже применимо?|2
仕方がない|しかたがない|iloj yo'q|ничего не поделаешь|彼は逃げるよりほか[仕方がなかった]。|Uning qochishdan boshqa iloji yo'q edi.|Ему ничего не оставалось, как сбежать.|2
目指す|めざす|ko'zlamoq, intilmoq|стремиться к|マユコはいつも完璧を[目指している]。|Mayuko doim mukammallikka intiladi.|Маюко всегда стремится к совершенству.|2
向け|むけ|...uchun mo'ljallangan|предназначенный для|これは子供[向け]の楽しい番組です。|Bu bolalar uchun mo'ljallangan qiziqarli dastur.|Это детская развлекательная программа.|2
目立つ|めだつ|ko'zga tashlanmoq|выделяться|スーツを着て彼は[目立っていた]。|Kostyumda u ko'zga tashlanardi.|Он привлекал внимание своим костюмом.|2
属する|ぞくする|tegishli bo'lmoq|принадлежать|彼は上流階級に[属する]。|U yuqori tabaqaga mansub.|Он принадлежит к высшему классу.|2
怪しい|あやしい|shubhali|подозрительный|「[怪しい]」僕は彼に言った。|"Shubhali", dedim men unga.|"Подозрительно" - сказал я ему.|2
非|ひ|ayb, xato|вина, неправота|彼はどうしても[非]を認めなかった。|U aybini sira tan olmadi.|Он никак не признал свою вину.|2
過失|かしつ|xato, ehtiyotsizlik|ошибка, оплошность|私は自分の[過失]を認めます。|Men o'z xatomni tan olaman.|Я признаю свою ошибку.|2
本来|ほんらい|asliy, tabiatan|изначально, по сути|それが彼[本来の]性格なのだ。|Uning asl fe'li shunday.|Это черта его характера.|2
矛盾|むじゅん|ziddiyat|противоречие|彼の昨日の発言は先週の発言と[矛盾]していた。|Uning kechagi gapi o'tgan haftagisiga zid edi.|Его вчерашние слова противоречат тому, что он говорил на прошлой неделе.|2
空想|くうそう|xayol|фантазия, мечты|彼は時々たわいもない[空想]にふける。|U ba'zan bo'lmag'ur xayollarga beriladi.|Он временами предаётся глупым фантазиям.|2
成立|せいりつ|yuzaga kelish|становление, возникновение|男女間の友情って[成立する]と思いますか？|Sizningcha, erkak va ayol o'rtasida do'stlik bo'ladimi?|Вы думаете, может между мужчиной и женщиной возникнуть дружба?|2
思い込む|おもいこむ|qattiq ishonib qolmoq (xato)|вбить себе в голову|メアリーはトムに好かれてるって[思い込んでる]んだ。|Meri Tomga yoqaman deb o'ylab yuribdi.|Мэри убеждена, что нравится Тому.|2
形式|けいしき|shakl, format|форма, формат|人数が多いですから、今日は立食[形式]にしたんです。|Odam ko'p, shuning uchun bugun furshet qildik.|Поскольку людей много, мы решили устроить фуршет.|2
災難|さいなん|falokat|бедствие, беда|彼はかろうじて[災難]を免れた。|U falokatdan zo'rg'a qutuldi.|Он едва избежал беды.|2
基盤|きばん|asos, poydevor|основа, база|家は堅固なセメントの[基盤]の上に建てられる。|Uy mustahkam sement poydevor ustiga quriladi.|Дом построен на фундаменте из прочного цемента.|2
分布|ぶんぷ|tarqalish (hududiy)|распределение|その植物はヨーロッパの北から南まで[分布している]。|Bu o'simlik Yevropaning shimolidan janubigacha tarqalgan.|Это растение распространено от севера Европы до юга.|2
特色|とくしょく|o'ziga xoslik|характерная черта|湿気の多い気候はその半島の[特色]です。|Nam iqlim o'sha yarim orolning xususiyatidir.|Влажный климат — характерная черта этого полуострова.|2
並行|へいこう|yonma-yon, parallel|параллельно|その道路は川と[並行している]。|O'sha yo'l daryoga parallel.|Дорога идёт параллельно реке.|2
真実|しんじつ|haqiqat|правда, истина|私はそれを[真実]だと認める。|Buning haqiqat ekanini tan olaman.|Я признаю, что это правда.|1
確信|かくしん|qat'iy ishonch|уверенность|私は彼の無実を[確信]している。|Uning aybsizligiga ishonchim komil.|Я убежден в его невиновности.|1
行為|こうい|qilmish, harakat|поступок, деяние|彼は自分の[行為]を正当化しようとしている。|U o'z qilmishini oqlamoqchi.|Он пытается оправдать свой поступок.|1
勝る|まさる|ustun bo'lmoq|превосходить|今日の卵は明日の鶏に[勝る]。|Nasiya go'shtdan naqd o'pka yaxshi.|Лучше яйцо сегодня, чем курицу завтра.|1|Bugungi tuxum ertangi tovuqdan ustun
見込み|みこみ|umid, ehtimol|перспектива, вероятность|彼は回復の[見込み]が無い。|Uning tuzalishiga umid yo'q.|У него нет шансов на выздоровление.|1
運命|うんめい|taqdir|судьба|彼は自分の[運命]に立ち向かう覚悟ができていた。|U taqdiriga yuzma-yuz chiqishga tayyor edi.|Он был готов взглянуть своей судьбе в глаза.|1
直面|ちょくめん|yuzma-yuz kelish|столкновение (с проблемой)|彼は危険に[直面]しても冷静だった。|U xavfga duch kelganda ham vazmin edi.|Он оставался спокойным даже перед лицом опасности.|1
犠牲|ぎせい|qurbon|жертва|彼は彼の命を[犠牲]にしてその少女を救助した。|U o'z jonini qurbon qilib qizchani qutqardi.|Он спас девочку ценой своей жизни.|1
余地|よち|joy, imkon|место, возможность|これらの事実には反駁の[余地]がない。|Bu faktlarni inkor etib bo'lmaydi.|Нет ни единого сомнения в их истинности.|1
見なす|みなす|deb hisoblamoq|считать (чем-л.)|不注意は重大な欠点と[見なされた]。|Ehtiyotsizlik jiddiy kamchilik deb hisoblandi.|Невнимательность считалась серьезным недостатком.|1
値する|あたいする|arzimoq, loyiq bo'lmoq|заслуживать|その問題は考慮に[値しない]。|Bu masala e'tiborga arzimaydi.|Этот вопрос не заслуживает внимания.|1
幽霊|ゆうれい|arvoh|привидение|あなたは[幽霊]を信じますか。|Arvohlarga ishonasizmi?|Вы верите в приведений?|1
詳細|しょうさい|tafsilot|подробности|その計画の[詳細]がだんだん明らかになってきた。|Reja tafsilotlari asta-sekin oydinlashyapti.|Постепенно детали плана становились яснее.|1
富む|とむ|boy bo'lmoq|быть богатым (чем-л.)|彼は機知に[富んだ]人だ。|U hozirjavob odam.|Он находчивый человек.|1
真相|しんそう|asl haqiqat|истинное положение дел|僕に[真相]を話してくれ。|Menga bor haqiqatni aytib ber.|Скажите мне правду!|1
扱い|あつかい|muomala, ishlatish|обращение (с чем-л.)|彼は馬の[扱い]がうまい。|U otlar bilan ishlashga usta.|Он умело обращается с лошадьми.|1
発生|はっせい|kelib chiqish, yuzaga kelish|возникновение|伝染病が[発生]した。|Yuqumli kasallik tarqaldi.|Вспыхнула эпидемия.|1
反応|はんのう|reaksiya, javob|реакция|発熱は体の防御[反応]の一つだ。|Isitma — tananing himoya reaksiyalaridan biri.|Повышение температуры - одна из защитных реакций тела.|1
成り立つ|なりたつ|tashkil topmoq, asosli bo'lmoq|состоять из, быть обоснованным|君の理論は[成り立たない]と思う。|Menimcha, nazariyang asosli emas.|Я думаю, твоя теория несостоятельна.|1
過ち|あやまち|xato, gunoh|ошибка, проступок|[過ち]のない者は何も作り出せない。|Xato qilmagan odam hech narsa yarata olmaydi.|Не ошибается тот, кто ничего не делает.|1
類|るい|tur, toifa|род, вид|アルコール[類]は控えてください。|Spirtli ichimliklardan tiyiling.|Пожалуйста, воздержитесь от алкоголя.|1
動き|うごき|harakat|движение|母はいつも忙しく[動き]まわっている。|Onam doim ivirsib yuradi.|У моей мамы полно дел, так что она всегда в движении.|1
体験|たいけん|(shaxsan) boshdan kechirish|личный опыт, переживание|ボブは戦争中多くの危険を[体験]した。|Bob urushda ko'p xavfni boshidan kechirdi.|На войне Боб прошёл через множество опасностей.|1
不可欠|ふかけつ|ajralmas, zarur|необходимый, неотъемлемый|教師にとって忍耐力は[不可欠]だ。|O'qituvchiga sabr zarur.|Учителю жизненно необходимо терпение.|1
対応|たいおう|moslik, munosabat bildirish|соответствие, реагирование|Windows95[対応]のゲームを動かしたいのです。|Windows 95 ga mos o'yinni ishga tushirmoqchiman.|Я хочу запустить игру, которую поддерживает Windows 95.|1
根拠|こんきょ|asos, dalil|основание, довод|そのうわさにはなんの[根拠]もない。|O'sha mish-mishning hech qanday asosi yo'q.|Та сплетня не имеет под собой никаких оснований.|1
適応|てきおう|moslashish|адаптация|君は様々な状況に[適応]しなければならない。|Sen har xil vaziyatga moslashishing kerak.|Ему приходится адаптироваться к разнообразным ситуациям.|1
要する|ようする|talab etmoq|требовать, нуждаться|良酒は看板を[要せず]。|Yaxshi vinoga lavha kerak emas.|Хороший товар сам себя хвалит.|1
伴う|ともなう|birga kelmoq, ergashmoq|сопровождаться|権力には責任が[伴う]。|Hokimiyat mas'uliyat bilan keladi.|С силой приходит ответственность.|1
決意|けつい|qat'iy ahd|решимость|父は禁煙を[決意した]。|Otam chekishni tashlashga ahd qildi.|Отец решил бросить курить.|1
反する|はんする|zid bo'lmoq|противоречить|彼の話は事実に[反する]。|Uning gapi haqiqatga zid.|Его слова противоречат действительности.|1
当て|あて|mo'ljal, umid|цель, расчёт на что-л.|街を[当て]もなく歩いた。|Ko'chada bemaqsad kezdim.|Я бесцельно прогуливался по улице.|1
調和|ちょうわ|uyg'unlik|гармония|白いカーテンは黒い壁とは[調和]しない。|Oq parda qora devorga uyg'un emas.|Белые шторы не гармонируют с чёрными стенами.|1
魂|たましい|ruh, jon|душа|[魂]の吐息を感じ始めた。|Qalb nafasini his qila boshladim.|Я чувствую дыхание жизни.|1
向上|こうじょう|yuksalish, yaxshilanish|повышение, улучшение|生活水準の[向上]が急務である。|Turmush darajasini oshirish shoshilinch vazifa.|Существует насущная необходимость повышения уровня жизни.|1
試み|こころみ|urinish, sinov|попытка|人工干潟を造成する[試み]が全国的に展開されている。|Sun'iy qirg'oq yaratish urinishlari butun mamlakatda ketyapti.|По всей стране предпринимаются попытки сооружения искусственных отмелей.|1
理性|りせい|aql-idrok|разум|人間は[理性]の動物である。|Inson aqlli jonzot.|Человек — разумное животное.|1
混同|こんどう|chalkashtirish|смешение, путаница|公私を[混同して]はいけない。|Shaxsiy va xizmat ishini aralashtirmaslik kerak.|Ты не должен смешивать общественное и личное.|1
見地|けんち|nuqtai nazar|точка зрения|物事を実際的な[見地]から見ようとしなければならない。|Narsalarga amaliy nuqtai nazardan qarashga harakat qilish kerak.|Ты должен стараться смотреть на вещи с практической точки зрения.|1
教訓|きょうくん|saboq|урок, мораль|その[教訓]は覚えておく価値がある。|O'sha saboqni eslab qolishga arziydi.|Стоит запомнить это наставление.|1
象徴|しょうちょう|timsol, ramz|символ|オリーブの枝は平和を[象徴]している。|Zaytun shoxi tinchlik ramzidir.|Оливковая ветвь символизирует мир.|1
密接|みっせつ|chambarchas|тесный (о связи)|両国はお互いに[密接な]関係がある。|Ikki davlat bir-biri bilan chambarchas bog'liq.|Обе страны тесно связаны друг с другом.|1
良心|りょうしん|vijdon|совесть|[良心]が彼を苦しめた。|Uni vijdoni qiynadi.|Его мучила совесть.|1
視野|しや|dunyoqarash, ko'rish doirasi|кругозор, поле зрения|彼は広い[視野]をもっている。|Uning dunyoqarashi keng.|У него широкий кругозор.|1
境遇|きょうぐう|sharoit, ahvol|обстоятельства (жизни)|私は今あなたを助けられる[境遇]ではない。|Hozir sizga yordam beradigan ahvolda emasman.|Сейчас я не в том положении, чтобы тебе помогать.|1
排除|はいじょ|bartaraf etish, chiqarib tashlash|устранение|我々はあらゆる障害を[排除]して進まなければならない。|Barcha to'siqlarni yengib oldinga yurishimiz kerak.|Мы должны двигаться вперёд, преодолевая все препятствия.|1
不明|ふめい|noma'lum|неизвестный|彼がそれをした時間は[不明]である。|U buni qilgan vaqt noma'lum.|Время, когда он это сделал, неизвестно.|1
除外|じょがい|istisno qilish|исключение|彼はクラブから[除外]された。|U klubdan chiqarildi.|Его исключили из клуба.|1
恵み|めぐみ|ne'mat, marhamat|благодать, дар|彼らに神の[恵み]がありますように。|Ularga Xudoning marhamati bo'lsin.|Да пребудет с ними благодать Божия.|1
帯びる|おびる|ega bo'lmoq (tus, vazifa)|нести (миссию), иметь оттенок|彼は極秘の使命を[帯びていた]。|Unga o'ta maxfiy vazifa yuklangan edi.|Ему поручили сверхсекретную миссию.|1
相応|そうおう|munosib, mos|соответствующий|年齢[相応に]振る舞うようにしなさい。|Yoshingga munosib tut o'zingni.|Веди себя в соответствии с возрастом!|1
専用|せんよう|maxsus, shaxsiy foydalanish|для личного пользования|私[専用]の部屋があればいいのですが。|O'zimning alohida xonam bo'lsa edi.|Вот бы у меня была личная комната.|1
復活|ふっかつ|tirilish, qayta tiklanish|воскрешение, возрождение|クリスト[復活]！|Iso tirildi!|Христос воскрес!|1
使命|しめい|burch, missiya|миссия|私は重大[使命]をおびている。|Menda muhim missiya bor.|На меня возложена важная миссия.|1
奨励|しょうれい|rag'batlantirish|поощрение|私たちは想像力を使うように[奨励]されています。|Bizni xayolot kuchidan foydalanishga undashadi.|Нас поощряют использовать силу нашего воображения.|1
固有|こゆう|xos, azaliy|присущий, исконный|日本は北方領土を日本[固有]のものにしたがっている。|Yaponiya Shimoliy hududlarni azaldan o'ziniki qilmoqchi.|Япония претендует на острова в южной части Курильской гряды.|1
究極|きゅうきょく|pirovard, oliy|конечный, предельный|教育の[究極の]目標とは何だろうか。|Ta'limning pirovard maqsadi nima?|В чём заключается конечная цель образования?|1
圧倒|あっとう|ezib o'tish, ustunlik|подавляющее превосходство|零細なパン屋はスーパーマーケットに[圧倒]された。|Kichik novvoyxonani supermarket siqib qo'ydi.|Маленькие пекарни были вытеснены супермаркетами.|1
不吉|ふきつ|yomonlik belgisi bo'lgan|зловещий|１３日の金曜日は[不吉な]日だと言われている。|13-juma xosiyatsiz kun deyishadi.|Говорят, что пятница тринадцатое - несчастливый день.|1
方式|ほうしき|usul, tizim|метод, система|彼は新しい[方式]を編み出した。|U yangi usul o'ylab topdi.|Он разработал новый метод.|1
予感|よかん|oldindan sezish|предчувствие|雨の降る[予感]がする。|Yomg'ir yog'adiganga o'xshaydi.|У меня ощущение, что пойдёт дождь.|1
逆転|ぎゃくてん|vaziyat o'nglanishi, teskarisiga burilish|перелом, разворот|形勢は[逆転した]。|Vaziyat teskarisiga burildi.|Ситуация резко изменилась.|1
軽減|けいげん|yengillashtirish|облегчение|ヨガはストレス[軽減]に役立つ。|Yoga stressni kamaytirishga yordam beradi.|Йога помогает снять стресс.|1
あべこべ|あべこべ|ters, teskari|шиворот-навыворот|あれ？並べる順番が[あべこべ]だけど、いいの？|Ie, tartibi teskari-ku, mayli-mi?|Ой! Я расставил все ровно да наоборот, но, может, и так ничего?|1
増強|ぞうきょう|kuchaytirish|наращивание, усиление|語彙力を[増強]したい。|So'z boyligimni oshirmoqchiman.|Я хочу расширить свой словарный запас.|1
不調|ふちょう|yaxshi bormaslik|плохое состояние, неполадки|商売は先月ちょっと[不調]だった。|O'tgan oy savdo sal yurishmadi.|Торговля шла не очень хорошо в прошлом месяце.|1
模索|もさく|izlanish|поиск (решения)|より簡単な解決策を[模索して]いる。|Soddaroq yechim izlayapman.|Я ищу более простое решение.|1
出来事|できごと|voqea, hodisa|событие|このようのしてその[出来事]は起こった。|O'sha voqea shunday yuz berdi.|Вот так и произошло то событие.|3
一方|いっぽう|bir tomon; boshqa tomondan|одна сторона; с другой стороны|直美は鞄をもう[一方]の手に移した。|Naomi sumkani ikkinchi qo'liga oldi.|Наоми переложила сумку в другую руку.|3
生じる|しょうじる|kelib chiqmoq|возникать|事故は不注意から[生じる]。|Baxtsiz hodisa ehtiyotsizlikdan kelib chiqadi.|Несчастные случаи возникают из-за неосторожности.|3
発展|はってん|taraqqiyot, rivoj|развитие|事態はさらに複雑な問題に[発展した]。|Vaziyat yanada murakkab muammoga aylandi.|Ситуация переросла в ещё более сложную проблему.|3
思想|しそう|g'oya, tafakkur|мысль, идеология|我々は言葉によって[思想]を表現する。|Biz fikrimizni so'z bilan ifodalaymiz.|Мы выражаем мысли словами.|3
選択|せんたく|tanlov|выбор|[選択]は全く君次第だ。|Tanlash butunlay senga bog'liq.|Выбор полностью за тобой.|3
及ぶ|およぶ|yetib bormoq, qamramoq|достигать, охватывать|君は靴を脱ぐには[及ばない]。|Poyabzalingni yechishing shart emas.|Тебе не обязательно разуваться.|1
事柄|ことがら|ish, masala|дело, вопрос|君の関する[事柄]ではない。|Bu senga aloqador ish emas.|Это не твоё дело.|1
順調|じゅんちょう|silliq, muvaffaqiyatli|благополучно, гладко|すべてが[順調に]いっている。|Hammasi joyida ketyapti.|Всё идёт гладко.|3
行い|おこない|qilmish, xulq|поступок, поведение|彼は勇気ある[行い]をした。|U jasur ish qildi.|Он совершил смелый поступок.|1
占める|しめる|egallamoq|занимать (место)|彼は会社で重要な地位を[占めている]。|U kompaniyada muhim o'rinni egallaydi.|Он занимает важную должность в компании.|3
機|き|qulay fursat|удобный случай|私たちはその[機]を最大限に利用した。|Biz o'sha fursatdan to'liq foydalandik.|Мы максимально использовали тот случай.|2
悟る|さとる|anglab yetmoq|осознавать, постигать|いつかは君も貯蓄の重要さを[悟る]ようになるだろう。|Bir kun sen ham jamg'arma muhimligini anglaysan.|Когда-нибудь и ты поймёшь важность сбережений.|1
対象|たいしょう|ob'ekt, mo'ljaldagi guruh|объект, целевая группа|この歴史書は高校生を[対象]に書かれている。|Bu tarix kitobi maktab o'quvchilariga mo'ljallangan.|Эта книга по истории написана для старшеклассников.|3
後者|こうしゃ|keyingisi (ikkitadan)|последний (из двух)|このうち大事なのは[後者]の方です。|Bulardan muhimi — keyingisi.|Из этих двух важнее последнее.|3
要点|ようてん|asosiy nuqta|суть, главный пункт|彼はその[要点]を理解させようとした。|U o'sha asosiy fikrni tushuntirmoqchi bo'ldi.|Он пытался донести эту суть.|3
予測|よそく|bashorat, prognoz|прогноз|何が起こるか[予測]できない。|Nima bo'lishini oldindan aytib bo'lmaydi.|Невозможно предсказать, что случится.|3
意図|いと|niyat, maqsad|намерение, замысел|[意図]していたものとかけ離れた結果となった。|Natija ko'zlanganidan butunlay boshqacha chiqdi.|Результат оказался далёк от задуманного.|1
依存|いぞん|qaramlik, bog'liqlik|зависимость|それはすべて天候に[依存]している。|Bularning hammasi ob-havoga bog'liq.|Всё это зависит от погоды.|1
役割|やくわり|rol, vazifa|роль|彼は自分の[役割]を十二分に生かしていますよ。|U o'z rolini to'la-to'kis bajaryapti.|Он сполна использует свою роль.|3
活用|かつよう|foydalanish; tuslanish|применение; спряжение|この動詞の[活用]は難しいです。|Bu fe'lning tuslanishi qiyin.|Спряжение этого глагола трудное.|3
決断|けつだん|qat'iy qaror|решение, решимость|それはいい[決断]だ。|Bu yaxshi qaror.|Это хорошее решение.|1
動機|どうき|motiv, sabab|мотив|あの人の[動機]が信用できなかった。|O'sha odamning niyatiga ishonmadim.|Я не доверял мотивам того человека.|1
推測|すいそく|taxmin|предположение|あなたも同意見だと[推測]します。|Siz ham shu fikrda deb taxmin qilaman.|Полагаю, вы того же мнения.|1
前者|ぜんしゃ|oldingisi (ikkitadan)|первый (из двух)|[前者]より後者の方がいい。|Oldingisidan keyingisi yaxshiroq.|Второй лучше первого.|3
安定|あんてい|barqarorlik|стабильность|今日の政治状況はそれほど[安定]していない。|Bugungi siyosiy vaziyat unchalik barqaror emas.|Нынешняя политическая ситуация не очень стабильна.|3
観点|かんてん|nuqtai nazar|точка зрения|彼は私を違った[観点]から見るようになった。|U menga boshqa tomondan qaray boshladi.|Он стал смотреть на меня с другой точки зрения.|1
特有|とくゆう|o'ziga xos|характерный, присущий|その臭いはニンニク[特有の]ものだ。|Bu hid sarimsoqqa xos.|Этот запах характерен для чеснока.|1
性質|せいしつ|xususiyat, tabiat|свойство, натура|彼は[性質]が頑固だ。|U tabiatan qaysar.|Он по натуре упрям.|3
悪|あく|yovuzlik|зло|善と[悪]を見分けるのは必ずしもやさしいことではない。|Yaxshini yomondan ajratish har doim ham oson emas.|Не всегда легко отличить добро от зла.|3
挑戦|ちょうせん|sinov, da'vat|вызов|私は一か八か彼の[挑戦]を受けてみた。|Tavakkal qilib, uning da'vatini qabul qildim.|Я рискнул и принял его вызов.|3
例える|たとえる|o'xshatmoq|сравнивать, уподоблять|人生はしばしば旅に[例えられる]。|Hayotni ko'pincha sayohatga o'xshatishadi.|Жизнь часто сравнивают с путешествием.|2
基本|きほん|asos, negiz|основа|メアドは[基本]変えないからな。|Pochta manzilimni, asosan, o'zgartirmayman.|Свой адрес почты я, как правило, не меняю.|3
認識|にんしき|anglash|осознание, понимание|私たちは状況の重大さを十分に[認識しています]。|Vaziyat jiddiyligini to'la anglaymiz.|Мы полностью осознаём серьёзность ситуации.|1
背景|はいけい|fon, orqa ko'rinish|фон, предыстория|写真の[背景]にいる男は誰ですか？|Suratda orqada turgan erkak kim?|Кто этот мужчина на заднем плане фотографии?|1
現象|げんしょう|hodisa|явление|この[現象]に関してはまだ物理的な説明がなされていない。|Bu hodisaning hali fizik izohi yo'q.|Физического объяснения этому явлению пока нет.|3
祈り|いのり|ibodat, duo|молитва|彼女はひざまずいて神に[祈り]をささげた。|U tiz cho'kib Xudoga ibodat qildi.|Она преклонила колени и помолилась Богу.|1
見通し|みとおし|istiqbol, prognoz|перспектива, прогноз|その法案は今会期中に成立する[見通し]である。|Qonun loyihasi shu sessiyada qabul qilinishi kutilyapti.|Ожидается, что законопроект примут на этой сессии.|1
アイデア|アイデア|g'oya, fikr|идея|いい[アイデア]が浮かんだ。|Miyamga yaxshi g'oya keldi.|Мне пришла в голову хорошая идея.|3
あがる|あがる|hayajonlanib o'zini yo'qotmoq|волноваться, теряться (на сцене)|人の前に立つと[あがって]しまう。|Odamlar oldiga chiqsam, hayajonlanib o'zimni yo'qotib qo'yaman.|Перед людьми я теряюсь от волнения.|2
温かみ|あたたかみ|iliqlik, mehr|теплота|手紙には[温かみ]がある。|Qo'lda yozilgan xatda iliqlik bor.|В письмах есть теплота.|2
頭に来る|あたまにくる|g'azabi qaynamoq, jahli chiqmoq|взбеситься, выйти из себя|彼の失礼な態度に[頭に来た]。|Uning qo'pol muomalasidan g'azabim qaynadi.|Его грубость меня взбесила.|2
頭を冷やす|あたまをひやす|o'zini bosib olmoq|остыть, успокоиться|少し[頭を冷やして]考えなさい。|O'zingni bosib olib, o'ylab ko'r.|Остынь и подумай.|2
厚み|あつみ|qalinlik|толщина|この板は[厚み]が三センチある。|Bu taxtaning qalinligi uch santimetr.|Толщина этой доски три сантиметра.|2
甘み|あまみ|shirinlik (ta'm)|сладость (вкус)|このトマトは[甘み]がある。|Bu pomidorda shirinlik bor.|В этом помидоре есть сладость.|2
怪しむ|あやしむ|shubhalanmoq|подозревать|警察はその男を[怪しんで]いる。|Politsiya o'sha odamdan shubhalanyapti.|Полиция подозревает того мужчину.|2
ありがたさ|ありがたさ|qadr, ne'mat ekani|ценность (того, за что благодарен)|病気になって健康の[ありがたさ]が分かった。|Kasal bo'lib, sog'liqning qadriga yetdim.|Заболев, я понял, как ценно здоровье.|2
言い張る|いいはる|gapida turib olmoq|настаивать, твердить|彼は自分が正しいと[言い張った]。|U o'zini haq deb turib oldi.|Он упорно твердил, что прав.|2
痛む|いたむ|og'rimoq|болеть, ныть|昨日から歯が[痛む]。|Kechadan beri tishim og'riyapti.|Со вчерашнего дня болит зуб.|2
薄まる|うすまる|suyulmoq, kuchi kamaymoq|разбавляться, ослабевать|氷が解けて味が[薄まった]。|Muz erib, ta'mi suyulib qoldi.|Лёд растаял, и вкус разбавился.|2
薄める|うすめる|suyultirmoq|разбавлять|ジュースを水で[薄める]。|Sharbatga suv qo'shib suyultiraman.|Разбавляю сок водой.|2
打ち合わせ|うちあわせ|oldindan kelishuv, ish majlisi|рабочее совещание, обсуждение|三時から[打ち合わせ]がある。|Soat uchda ish majlisi bor.|В три часа рабочее совещание.|2
打ち消す|うちけす|inkor etmoq, yo'qqa chiqarmoq|опровергать, отрицать|彼は噂を[打ち消した]。|U mish-mishni inkor etdi.|Он опроверг слухи.|2
うらやむ|うらやむ|havas qilmoq, hasad qilmoq|завидовать|人を[うらやんで]も仕方がない。|Boshqalarga hasad qilishdan foyda yo'q.|Нет смысла завидовать другим.|2
惜しむ|おしむ|ayamoq; achinmoq|жалеть, скупиться|努力を[惜しまない]。|Kuchini ayamaydi.|Он не жалеет усилий.|2
落ち込む|おちこむ|tushkunlikka tushmoq|пасть духом, расстроиться|試験に落ちて[落ち込んで]いる。|Imtihondan yiqilib, tushkunlikka tushgan.|Он провалил экзамен и расстроен.|2
各々|おのおの|har biri|каждый|[各々]の意見を書いてください。|Har biringiz o'z fikringizni yozing.|Пусть каждый напишет своё мнение.|2
面白み|おもしろみ|qiziq joyi|интересность, изюминка|この話には[面白み]がない。|Bu hikoyaning qiziq joyi yo'q.|В этой истории нет изюминки.|2
重み|おもみ|og'irlik, salmoq|вес, весомость|彼の言葉には[重み]がある。|Uning so'zida salmoq bor.|В его словах есть вес.|2
お詫び|おわび|uzr, kechirim|извинение|心から[お詫び]いたします。|Chin dildan uzr so'rayman.|Приношу искренние извинения.|2
悲しみ|かなしみ|qayg'u (〜み: sifatdan ot)|печаль, горе|[悲しみ]を乗り越えた。|Qayg'uni yengib o'tdi.|Он преодолел горе.|2
かゆみ|かゆみ|qichishish|зуд|薬を塗ると[かゆみ]が止まった。|Malham surtsam, qichishish to'xtadi.|Намазал мазью, и зуд прошёл.|2
辛み|からみ|achchiqlik|острота (вкуса)|この大根は[辛み]が強い。|Bu turp juda achchiq.|У этой редьки сильная острота.|2
きっかけ|きっかけ|sabab, turtki|повод, толчок|旅行が日本語を学ぶ[きっかけ]になった。|Sayohat yapon tilini o'rganishimga turtki bo'ldi.|Поездка стала толчком к изучению японского.|2
苦情|くじょう|shikoyat|жалоба|隣の人から[苦情]が来た。|Qo'shnidan shikoyat keldi.|От соседа поступила жалоба.|2
くたびれる|くたびれる|charchamoq, toliqmoq|устать, вымотаться|歩きすぎて[くたびれた]。|Ko'p yurib toliqdim.|Я устал от долгой ходьбы.|2
くつろぐ|くつろぐ|yayrab dam olmoq|расслабиться|家で[くつろぐ]のが一番だ。|Uyda yayrab dam olishga nima yetsin.|Лучше всего расслабиться дома.|2
苦しみ|くるしみ|azob|страдание|病気の[苦しみ]は本人にしか分からない。|Kasallik azobini faqat bemorning o'zi biladi.|Муки болезни понятны только самому больному.|2
くるむ|くるむ|o'ramoq|завернуть|赤ちゃんを毛布で[くるむ]。|Chaqaloqni adyolga o'rayman.|Заворачиваю малыша в одеяло.|2
クレーム|クレーム|e'tiroz, shikoyat (mijozdan)|претензия|客から[クレーム]が来た。|Mijozdan shikoyat tushdi.|Поступила претензия от клиента.|2
コントロール|コントロール|nazorat, boshqarish|контроль, управление|感情を[コントロール]する。|Hissiyotimni boshqaraman.|Контролирую эмоции.|2
寂しさ|さびしさ|yolg'izlik hissi (〜さ: -lik)|одиночество, тоска|一人暮らしの[寂しさ]を感じる。|Yolg'iz yashashning g'amginligini his qilaman.|Чувствую тоску одинокой жизни.|2
サポート|サポート|qo'llab-quvvatlash|поддержка|家族が私を[サポート]してくれた。|Oilam meni qo'llab-quvvatladi.|Семья меня поддержала.|2
サンプル|サンプル|namuna|образец|無料の[サンプル]をもらった。|Bepul namuna oldim.|Я получил бесплатный образец.|2
試供品|しきょうひん|sinov namunasi (bepul)|пробник|化粧品の[試供品]を配る。|Kosmetika namunasi tarqatiladi.|Раздают пробники косметики.|2
静める|しずめる|tinchlantirmoq|успокоить, утихомирить|先生は教室を[静めた]。|O'qituvchi sinfni tinchlantirdi.|Учитель утихомирил класс.|2
親しみ|したしみ|yaqinlik, mehr|близость, симпатия|新しい先生に[親しみ]を感じる。|Yangi o'qituvchi menga yaqin tuyuladi.|Чувствую симпатию к новому учителю.|2
親しむ|したしむ|yaqin bo'lmoq, ko'nikmoq|сблизиться, приобщиться|子供の時から本に[親しんで]きた。|Bolaligimdan kitobga mehr qo'yganman.|С детства дружу с книгами.|2
ジャンル|ジャンル|janr|жанр|どんな[ジャンル]の音楽が好きですか。|Qanday janrdagi musiqani yoqtirasiz?|Какой жанр музыки вы любите?|2
スケジュール|スケジュール|jadval, reja|расписание, график|来週の[スケジュール]を確認する。|Kelasi hafta jadvalini tekshiraman.|Проверяю график на следующую неделю.|2
正確さ|せいかくさ|aniqlik|точность|仕事には[正確さ]が必要だ。|Ishda aniqlik kerak.|В работе нужна точность.|2
背負う|せおう|orqalamoq, zimmasiga olmoq|нести на спине; взвалить на себя|重い荷物を[背負って]歩く。|Og'ir yukni orqalab yuraman.|Иду с тяжёлым грузом на спине.|2
それぞれ|それぞれ|har biri o'zicha|каждый по-своему|人には[それぞれ]の考えがある。|Har kimning o'z fikri bor.|У каждого своё мнение.|3
高める|たかめる|oshirmoq, ko'tarmoq|повышать|技術を[高める]努力をする。|Mahoratni oshirishga harakat qilaman.|Стараюсь повысить мастерство.|2
楽しみ|たのしみ|zavq, intiqlik bilan kutish|удовольствие, предвкушение|旅行を[楽しみ]にしている。|Sayohatni intiqlik bilan kutyapman.|С нетерпением жду поездки.|4
使い道|つかいみち|ishlatish yo'li|применение|ボーナスの[使い道]を考える。|Mukofotni nimaga ishlatishni o'ylayman.|Думаю, на что потратить премию.|2
強まる|つよまる|kuchaymoq|усиливаться|風がだんだん[強まって]きた。|Shamol asta-sekin kuchaydi.|Ветер постепенно усилился.|2
強み|つよみ|kuchli tomon|сильная сторона|語学が彼の[強み]だ。|Til bilish uning kuchli tomoni.|Знание языков — его сильная сторона.|2
強める|つよめる|kuchaytirmoq|усиливать|火を[強めて]ください。|Olovni kuchaytiring.|Сделайте огонь сильнее.|2
でたらめ|でたらめ|bo'lmag'ur, uydirma|чепуха, выдумка|[でたらめ]を言うな。|Bo'lmag'ur gap gapirma.|Не говори чепухи.|2
転居|てんきょ|ko'chish|переезд|[転居]のお知らせを送る。|Ko'chganim haqida xabar yuboraman.|Рассылаю извещение о переезде.|2
トレーニング|トレーニング|mashg'ulot|тренировка|毎朝[トレーニング]をしている。|Har tong mashq qilaman.|Каждое утро тренируюсь.|2
苦み|にがみ|achchiq ta'm (qahvadagidek)|горечь|このコーヒーは[苦み]が強い。|Bu qahva ancha achchiq.|У этого кофе сильная горечь.|2
早まる|はやまる|ertaga surilmoq (oldinga)|переноситься на раньше|会議の時間が[早まった]。|Majlis vaqti oldinga surildi.|Совещание перенесли на более раннее время.|2
早める|はやめる|oldinga surmoq|перенести на раньше|出発を一時間[早める]。|Jo'nashni bir soat oldinga suramiz.|Переносим отъезд на час раньше.|2
速まる|はやまる|tezlashmoq|ускоряться|緊張で呼吸が[速まる]。|Hayajondan nafas tezlashadi.|От волнения учащается дыхание.|2
速める|はやめる|tezlatmoq|ускорять|足を[速めて]駅へ向かう。|Qadamimni tezlatib bekatga boraman.|Ускоряю шаг и иду к станции.|2
腹が立つ|はらがたつ|jahli chiqmoq|злиться|彼の言い方に[腹が立った]。|Uning gapirishidan jahlim chiqdi.|Меня разозлил его тон.|2
引き返す|ひきかえす|orqaga qaytmoq|повернуть назад|雪がひどくて[引き返した]。|Qor qalin bo'lib, orqaga qaytdik.|Из-за снегопада мы повернули назад.|2
広める|ひろめる|tarqatmoq, yoymoq|распространять|日本文化を世界に[広める]。|Yapon madaniyatini dunyoga yoyamiz.|Распространяем японскую культуру в мире.|2
深まる|ふかまる|chuqurlashmoq|углубляться|話し合って理解が[深まった]。|Suhbatlashib, bir-birimizni yaxshi tushundik.|После беседы понимание углубилось.|2
深み|ふかみ|chuqurlik, teranlik|глубина|この小説には[深み]がある。|Bu romanda teranlik bor.|В этом романе есть глубина.|2
深める|ふかめる|chuqurlashtirmoq|углублять|交流を[深める]。|Aloqani mustahkamlaymiz.|Углубляем связи.|2
へこむ|へこむ|pachoq bo'lmoq; ruhi tushmoq|вмяться; приуныть|車のドアが[へこんだ]。|Mashina eshigi pachoq bo'ldi.|Дверь машины помялась.|2
報じる|ほうじる|xabar bermoq (OAV)|сообщать (о СМИ)|新聞が事故を[報じた]。|Gazeta halokat haqida yozdi.|Газета сообщила об аварии.|2
参る|まいる|bormoq (kamtarona); holi qolmaslik|идти (скромно); измучиться|この暑さには[参った]。|Bu issiqdan holim qolmadi.|Эта жара меня доконала.|4
負かす|まかす|yengmoq|победить|兄を将棋で[負かした]。|Akamni shogida yengdim.|Я обыграл брата в сёги.|2
丸める|まるめる|dumaloqlamoq|скатать, смять в шарик|紙を[丸めて]捨てる。|Qog'ozni g'ijimlab tashlayman.|Комкаю бумагу и выбрасываю.|2
ミーティング|ミーティング|yig'ilish|митинг, совещание|朝九時に[ミーティング]がある。|Ertalab to'qqizda yig'ilish bor.|В девять утра совещание.|2
メッセージ|メッセージ|xabar|сообщение|[メッセージ]を残してください。|Xabar qoldiring.|Оставьте сообщение.|3
持ち直す|もちなおす|o'nglanmoq|поправиться, восстановиться|祖父の病状が[持ち直した]。|Bobomning ahvoli o'nglandi.|Состояние дедушки улучшилось.|2
用途|ようと|ishlatilish maqsadi|назначение, применение|この道具は[用途]が広い。|Bu asbob ko'p ishga yaraydi.|У этого инструмента широкое применение.|2
弱まる|よわまる|susaymoq|ослабевать|風が[弱まって]きた。|Shamol susaydi.|Ветер ослабевает.|2
弱み|よわみ|zaif tomon|слабое место|相手に[弱み]を見せるな。|Raqibga zaif tomoningni ko'rsatma.|Не показывай сопернику слабость.|2
弱める|よわめる|susaytirmoq|ослабить|火を[弱めて]十分煮る。|Olovni pasaytirib, o'n daqiqa qaynataman.|Убавляю огонь и варю десять минут.|2
リラックス|リラックス|bo'shashib dam olish|расслабление|お風呂で[リラックス]する。|Vannada maza qilib dam olaman.|Расслабляюсь в ванне.|2
レジャー|レジャー|hordiq, ko'ngilochar mashg'ulot|досуг, отдых|休日は[レジャー]を楽しむ。|Dam olish kuni hordiq chiqaraman.|В выходные наслаждаюсь отдыхом.|2
涼む|すずむ|salqinlamoq|прохлаждаться|木の下で[涼む]。|Daraxt tagida salqinlayman.|Сижу в прохладе под деревом.|2
マナー|マナー|odob, muomala qoidasi|манеры|食事の[マナー]を守る。|Dasturxon odobiga rioya qilaman.|Соблюдаю правила поведения за столом.|2
丸まる|まるまる|g'uj bo'lmoq|свернуться клубком|猫がこたつで[丸まって]いる。|Mushuk g'uj bo'lib yotibdi.|Кошка свернулась клубком.|2
丸み|まるみ|dumaloqlik|округлость|[丸み]のある机を選んだ。|Burchaklari yumaloq stol tanladim.|Я выбрал стол с округлыми краями.|2
事|こと|ish, narsa, voqea|дело, вещь (абстр.)|大事な[事]を忘れた。|Muhim narsani unutibman.|Я забыл важную вещь.|4
意見|いけん|fikr|мнение|あなたの[意見]を聞きたい。|Fikringizni eshitmoqchiman.|Хочу услышать ваше мнение.|4
理由|りゆう|sabab|причина|遅れた[理由]を話す。|Kechikkanim sababini aytaman.|Объясняю причину опоздания.|4
訳|わけ|sabab; ma'no|причина; смысл|泣いている[訳]を聞いた。|Yig'layotganining sababini so'radim.|Я спросил, почему он плачет.|4
場合|ばあい|hol, holat|случай|雨の[場合]は休みです。|Yomg'ir yog'gan taqdirda dam olamiz.|В случае дождя отменяется.|4
機会|きかい|imkoniyat, fursat|возможность, случай|話す[機会]が少ない。|Gaplashish imkoniyati kam.|Мало возможностей поговорить.|4
関係|かんけい|aloqa, munosabat|отношение, связь|私はその話に[関係]がない。|Mening bu gapga aloqam yo'q.|Я к этому не имею отношения.|4
注意|ちゅうい|diqqat, ehtiyot, ogohlantirish|внимание, предупреждение|車に[注意]してください。|Mashinalardan ehtiyot bo'ling.|Осторожно, машины.|4
失敗|しっぱい|muvaffaqiyatsizlik, xato|неудача, провал|料理に[失敗]した。|Ovqatim o'xshamadi.|Блюдо не удалось.|4
利用|りよう|foydalanish|использование|図書館を[利用]する。|Kutubxonadan foydalanaman.|Пользуюсь библиотекой.|4
仕方|しかた|usul, yo'l|способ|料理の[仕方]を習う。|Ovqat pishirish usulini o'rganaman.|Учусь готовить.|4
つもり|つもり|niyat|намерение|来年、結婚する[つもり]です。|Kelasi yil turmush qurmoqchiman.|В следующем году собираюсь жениться.|4
はず|はず|shunday bo'lishi kerak|должно быть|彼はもう着いた[はず]です。|U allaqachon yetib borgan bo'lishi kerak.|Он уже должен был приехать.|4
ため|ため|uchun; foyda|ради, для; из-за|家族の[ため]に働く。|Oilam uchun ishlayman.|Работаю ради семьи.|4
よう|よう|ko'rinish, tarz|вид, подобие|まるで夢の[よう]だ。|Xuddi tushdagidek.|Словно сон.|4
ほど|ほど|daraja, chamasi|степень; примерно|二時間[ほど]待ちました。|Ikki soatcha kutdim.|Я ждал часа два.|4
代わり|かわり|o'rniga, o'rinbosar|замена|父の[代わり]に私が行く。|Otamning o'rniga men boraman.|Вместо отца пойду я.|4
おかげ|おかげ|sharofat, yordam|благодаря|先生の[おかげ]で合格した。|Ustozning sharofati bilan o'tdim.|Я сдал благодаря учителю.|4
音|おと|tovush, ovoz|звук|雨の[音]が聞こえる。|Yomg'ir ovozi eshitilyapti.|Слышен шум дождя.|4
匂い|におい|hid|запах|パンのいい[匂い]がする。|Nonning yaxshi hidi kelyapti.|Приятно пахнет хлебом.|4
うそ|うそ|yolg'on|ложь|[うそ]をつかないでください。|Yolg'on gapirmang.|Не лгите.|4
別|べつ|boshqa, alohida|другой, отдельный|[別]の店に行きましょう。|Boshqa do'konga boraylik.|Пойдёмте в другой магазин.|4
タイプ|タイプ|tur, xil|тип|どんな[タイプ]の車がいいですか。|Qanday turdagi mashina yoqadi?|Машина какого типа вам нравится?|4
格好|かっこう|ko'rinish, kiyinish|внешний вид, облик|変な[格好]で出かけた。|G'alati kiyinib chiqib ketdi.|Он вышел в странном виде.|4
縦|たて|bo'yi, tik|длина, вертикаль|[縦]に線を引く。|Tik chiziq chizaman.|Провожу вертикальную линию.|5
# Sifatlar
重要|じゅうよう|muhim|важный|君が行くかどうかは[重要]ではない。|Borish-bormasliging muhim emas.|Неважно, пойдешь ты или нет.|3
激しい|はげしい|kuchli, shiddatli|сильный, яростный|三日間雨が[激しく]降った。|Uch kun kuchli yomg'ir yog'di.|Три дня дождь лил как из ведра.|3
偉大|いだい|buyuk|великий|ラジオは[偉大な]発明品である。|Radio — buyuk ixtiro.|Радио — великое изобретение.|3
完全|かんぜん|to'liq, mukammal|полный, совершенный|戦争の勃発で彼らの計画は[完全に]つぶれた。|Urush boshlanib, ularning rejasi butunlay barbod bo'ldi.|Их план полностью развалился, когда вспыхнула война.|3
優れる|すぐれる|a'lo, ustun bo'lmoq|превосходить, быть отличным|葵さんは[優れた]ダンサーです。|Aoi-san ajoyib raqqosa.|Аои - превосходная танцовщица.|3
正確|せいかく|aniq|точный|私の時計は君のより[正確]だ。|Mening soatim senikidan aniqroq.|Мои часы точнее твоих.|3
明らか|あきらか|ravshan, aniq|очевидный|彼女は[明らかに]病気だ。|Uning kasalligi aniq.|Она явно больна.|3
最高|さいこう|eng yaxshi, oliy|наилучший, высший|私は[最高に]幸せだ。|Men cheksiz baxtliman.|Я на седьмом небе от счастья.|3
不思議|ふしぎ|g'alati, sirli|удивительный, загадочный|この曲を聞いてると、[不思議]と眠くなる。|Bu kuyni eshitsam, negadir uyqum keladi.|Удивительно, почему-то, когда я слышу это мелодию, начинаю засыпать.|3
容易|ようい|oson|лёгкий, простой|チャールズはいつも一番[容易な]方法をとる。|Charlz doim eng oson yo'lni tanlaydi.|Чарльз всегда выбирает самый лёгкий путь.|3
奇妙|きみょう|g'alati|странный|彼らはそこで[奇妙な]動物を見た。|Ular o'sha yerda g'alati hayvonni ko'rdi.|Там они увидели удивительное животное.|3
楽|らく|oson, yengil|лёгкий, комфортный|この車はとても運転が[楽]だ。|Bu mashinani haydash juda oson.|Этой машиной очень легко управлять.|3
硬い|かたい|qattiq|твёрдый|卵は[硬く]ゆでてください。|Tuxumni qattiq qilib qaynating.|Пожалуйста, свари яйца вкрутую.|4
様々|さまざま|turli-tuman|разнообразный|庭には[様々な]花が咲き乱れていた。|Bog'da turli xil gullar ochilib yotardi.|В саду тут и там цвели самые разные цветы.|3
唯一|ゆいいつ|yagona|единственный|日本は[唯一]の被爆国である。|Yaponiya atom bombasi tashlangan yagona davlat.|Япония - единственная страна, подвергшаяся ядерной бомбардировке.|3
無事|ぶじ|eson-omon|благополучно|船は[無事に]目的地に着いた。|Kema manzilga eson-omon yetib bordi.|Корабль без происшествий достиг пункта назначения.|3
大した|たいした|unchalik (emas); zo'r|значительный; не особо|２つの意見に[大した]差はない。|Ikki fikrda unchalik farq yo'q.|Между двумя мнениями нет особого различия.|3
深刻|しんこく|jiddiy|серьёзный|人口の増加が[深刻な]問題になっている。|Aholi o'sishi jiddiy muammoga aylanyapti.|Рост населения стал серьёзной проблемой.|3
重大|じゅうだい|jiddiy, muhim|важный, серьёзный|大統領には[重大な]責任がある。|Prezidentning mas'uliyati katta.|На президенте лежит большая ответственность.|3
きつい|きつい|qattiq, tor|тугой, тяжёлый|この帽子は[きつ]すぎる。|Bu shapka juda tor.|Эта шляпа слишком тесная.|3
本物|ほんもの|asl, haqiqiy|подлинный|私はその文書が[本物]かを疑う。|Bu hujjatning asl ekaniga shubham bor.|Я сомневаюсь в подлинности документа.|3
新た|あらた|yangi|новый|[新たな]入植者達がその広大な広野を開墾した。|Yangi ko'chmanchilar bepoyon yerlarni o'zlashtirdi.|Новые колонисты вспахали эти широкие степи.|3
貴重|きちょう|qimmatli|ценный|時間ほど[貴重な]物はない。|Vaqtdan qimmatli narsa yo'q.|Нет ничего дороже времени.|3
急速|きゅうそく|tez, jadal|быстрый, стремительный|世界はますます[急速に]変化している。|Dunyo tobora tez o'zgaryapti.|Мир меняется все быстрее и быстрее.|3
濃い|こい|quyuq, to'q|густой, тёмный (о цвете)|私は[濃い]赤色の方が好きだ。|Menga to'q qizil rang ko'proq yoqadi.|Мне больше нравится тёмно-красный.|3
有利|ゆうり|foydali, ustun|выгодный|彼女は私より[有利]だ。|U mendan ko'ra ustunroq holatda.|У неё есть преимущество надо мной.|3
鋭い|するどい|o'tkir|острый, резкий|突然[鋭い]叫び声が聞こえた。|To'satdan o'tkir qichqiriq eshitildi.|Внезапно я услышал пронзительный крик.|3
穏やか|おだやか|sokin, mo''tadil|спокойный, мягкий|日本の気候は[穏やか]である。|Yaponiya iqlimi mo''tadil.|Климат Японии умеренный.|3
巨大|きょだい|ulkan|огромный|北部には[巨大な]山々がある。|Shimolda ulkan tog'lar bor.|На севере находятся огромные горы.|3
独特|どくとく|o'ziga xos|своеобразный|この花は[独特の]香りがする。|Bu gulning o'ziga xos hidi bor.|У этого цветка своеобразный аромат.|3
異常|いじょう|g'ayritabiiy|ненормальный|子供は欲しくありません。それって[異常な]ことですか。|Men farzand istamayman. Bu g'ayritabiiymi?|Я не хочу иметь детей. Это ненормально?|3
真っ赤|まっか|qip-qizil|ярко-красный|そいつは[真っ赤な]うそだ。|Bu g'irt yolg'on.|Это наглая ложь.|3|U qip-qizil yolg'on
単なる|たんなる|oddiy, shunchaki|простой, всего лишь|それは[単なる]偶然だと思う。|Menimcha, bu oddiy tasodif.|Я думаю, это простое совпадение.|3
非常|ひじょう|favqulodda, nihoyatda|чрезвычайный|私は[非常な]危険に直面している。|Men o'ta xavfli ahvoldaman.|Я стою перед лицом чрезвычайной опасности.|3
妙|みょう|g'alati|странный|[妙な]音が聞こえた。|G'alati tovush eshitildi.|Я услышал странный звук.|3
微妙|びみょう|nozik, arang seziladigan|тонкий, едва уловимый|その２つの絵には[微妙な]違いがある。|O'sha ikki suratda nozik farq bor.|Между этими двумя картинами есть едва заметное различие.|3
最低|さいてい|eng past, eng yomon|худший, минимум|私は[最低]２マイルは歩ける。|Kamida ikki mil yura olaman.|Я могу пройти как минимум две мили.|3
上等|じょうとう|oliy navli, a'lo|высококачественный|この机はあの机と同じくらい[上等]です。|Bu stol ham unisidek a'lo.|Этот стол так же хорош, как и тот.|3
余計|よけい|ortiqcha|лишний|こんな[余計な]機能なんでつけたんだろう。|Bunday ortiqcha funksiyani nega qo'shishgan ekan.|Зачем, интересно, они добавили такую бесполезную функцию?|2
高度|こうど|yuksak daraja; balandlik|высокий уровень; высота|この仕事は[高度]の熟練を必要とする。|Bu ish yuksak mahorat talab qiladi.|Эта работа требует высокого мастерства.|2
灰色|はいいろ|kulrang|серый|道路はほこりで[灰色]になっていた。|Yo'l changdan kulrang tusga kirgan edi.|Дорога была серой от пыли.|2
真っ青|まっさお|ko'm-ko'k; rangi oqargan|ярко-синий; мертвенно-бледный|彼女を見たとたんに、彼は[真っ青]になった。|Uni ko'rishi bilan rangi oqarib ketdi.|Он побледнел, когда увидел её.|2
真っ暗|まっくら|zim-ziyo|кромешно тёмный|部屋は[真っ暗]だった。|Xona zim-ziyo edi.|В комнате было совершенно темно.|2
高級|こうきゅう|yuqori sinf, hashamatli|высококлассный|私にはこんな[高級]レストランで食事をする余裕はない。|Bunday hashamatli restoranga pulim yetmaydi.|Я не могу позволить себе есть в таком дорогом ресторане.|2
的確|てきかく|aniq, to'g'ri|точный, меткий|彼の答えは[的確だ]。|Uning javobi aniq.|Его ответ точен.|2
真っ黒|まっくろ|qop-qora|совершенно чёрный|あーあ、トーストが[真っ黒に]焦げてしまっているよ。|Eh, tost qop-qora bo'lib kuyib ketibdi.|Эх, тост подгорел.|2
透明|とうめい|shaffof|прозрачный|この[透明な]液体には毒が含まれている。|Bu shaffof suyuqlikda zahar bor.|В этой прозрачной жидкости содержится яд.|2
茶色い|ちゃいろい|jigarrang|коричневый|あの[茶色い]のも私のです。|Anavi jigarrang ham meniki.|Тот коричневый тоже мой.|2
素早い|すばやい|chaqqon|проворный, быстрый|彼は[素早く]フランス語を習得した。|U fransuz tilini tez o'zlashtirdi.|Он овладел французским быстро.|1
独自|どくじ|o'ziga xos|своеобразный, собственный|スウェーデンには[独自の]言語がある。|Shvetsiyaning o'z tili bor.|В Швеции есть свой ​​собственный язык.|1
滑らか|なめらか|silliq, ravon|гладкий, плавный|彼女は[滑らか]に英語を話す。|U inglizchada ravon gapiradi.|Она бегло говорит по-английски.|1
単調|たんちょう|bir xil, zerikarli|монотонный|私は[単調な]生活に飽きた。|Bir xil hayot jonimga tegdi.|Я устал от монотонной жизни.|1
鮮やか|あざやか|yorqin|яркий|布は[鮮やかな]赤色に染められた。|Mato yorqin qizil rangga bo'yaldi.|Ткань окрашена в ярко-красный цвет.|1
有望|ゆうぼう|istiqbolli|перспективный|彼は将来[有望な]若手事業家だ。|U istiqbolli yosh tadbirkor.|Он многообещающий молодой бизнесмен.|1
良質|りょうしつ|sifatli|высококачественный|ブラジルは世界に[良質]のコーヒー豆を供給しています。|Braziliya dunyoga sifatli qahva yetkazib beradi.|Бразилия снабжает весь мир кофейными зернами отличного качества.|1
あっさり|あっさり|oddiy, sodda|простой, лёгкий|彼女はとても[あっさりした]性格だ。|Uning fe'li juda sodda.|У неё очень лёгкий характер.|1
無意味|むいみ|ma'nosiz|бессмысленный|それはまったく[無意味]だ。|Bu mutlaqo ma'nosiz.|Это совершенно бессмысленно.|1
緩やか|ゆるやか|yumshoq, sekin|плавный, пологий|Ｖの角度が広ければ広いほど、スピードは[緩やか]になる。|V burchagi qancha keng bo'lsa, tezlik shuncha sekin.|Чем шире угол между рядами цилиндров, тем медленнее скорость.|1
尊い|とうとい|muqaddas, qadrli|драгоценный, священный|愛より[尊い]物はない。|Sevgidan qadrliroq narsa yo'q.|Нет ничего ценнее любви.|1
頑丈|がんじょう|mustahkam, baquvvat|крепкий|彼は[頑丈]で健康そうに見える。|U baquvvat va sog'lom ko'rinadi.|Он выглядит сильным и здоровым.|1
壮大|そうだい|ulug'vor|грандиозный|[壮大な]眺めですね。|Ulug'vor manzara-ya.|Замечательный вид, правда?|1
ややこしい|ややこしい|chigal|запутанный|あの５人の関係は、[ややこしい]。|O'sha besh kishining munosabati chigal.|У тех пятерых людей сложные взаимоотношения.|1
紛らわしい|まぎらわしい|chalkash, adashtiradigan|сбивающий с толку|今回の試験は、難しかった上に質問も[紛らわしかった]。|Bu imtihon qiyin, ustiga savollari ham chalkash edi.|В этот раз экзамен был не только сложным, но и вопросы были двусмысленными.|1
確実|かくじつ|aniq, ishonchli|верный, надёжный|これは遅いけど[確実な]方法だ。|Bu sekin, lekin ishonchli usul.|Это медленный, но верный способ.|3
適切|てきせつ|o'rinli, mos|уместный|それは討論に[適切な]論題ではない。|Bu munozaraga mos mavzu emas.|Это неподходящая тема для дискуссии.|3
臭い|くさい|sassiq|вонючий|あいつが[臭い]。|Undan yomon hid kelyapti.|От него воняет.|3
主要|しゅよう|asosiy|главный|日本の[主要]作物は米である。|Yaponiyaning asosiy ekini — sholi.|Основная культура Японии — рис.|3
不利|ふり|noqulay, zararli|невыгодный|この証拠は彼にとって[不利]だった。|Bu dalil uning zarariga edi.|Эта улика была не в его пользу.|3
見事|みごと|ajoyib, qoyilmaqom|великолепный|彼のスイングは実に[見事]だ。|Uning zarbasi qoyilmaqom.|Его удар просто великолепен.|3
稀|まれ|nodir|редкий|ピカソのような画家は[稀]だ。|Pikassodek rassom kam uchraydi.|Художники вроде Пикассо — редкость.|2
明確|めいかく|aniq-ravshan|чёткий|この語を[明確に]定義できますか。|Bu so'zni aniq ta'riflay olasizmi?|Можете чётко определить это слово?|3
明白|めいはく|ayon|очевидный|彼が間違っているのは[明白]だ。|Uning xato qilayotgani ayon.|Очевидно, что он ошибается.|1
意外|いがい|kutilmagan|неожиданный|その映画は[意外と]面白かった。|O'sha film kutilmaganda qiziq chiqdi.|Фильм оказался неожиданно интересным.|3
最善|さいぜん|eng yaxshi (chora)|наилучший|それが私たちが今できる[最善]の方法だ。|Hozir qila oladigan eng yaxshi yo'limiz shu.|Это лучшее, что мы сейчас можем сделать.|1
単純|たんじゅん|oddiy|простой|彼の話は[単純]そのものだった。|Uning gapi juda oddiy edi.|Его рассказ был предельно прост.|3
粗末|そまつ|sifatsiz; behurmat|грубый, небрежный|食べ物を[粗末に]するな！|Ovqatni xor qilma!|Не разбрасывайся едой!|3
有益|ゆうえき|foydali|полезный|日光は植物に[有益]である。|Quyosh nuri o'simlikka foydali.|Солнечный свет полезен растениям.|1
適度|てきど|me'yordagi|умеренный|健康は適切な食事と[適度な]運動にある。|Sog'liq to'g'ri ovqat va me'yordagi harakatda.|Здоровье — в правильном питании и умеренных нагрузках.|3
急激|きゅうげき|keskin|резкий|株価の[急激な]下落があった。|Aksiya narxi keskin tushdi.|Произошло резкое падение акций.|3
生き生き|いきいき|jonli, tetik|живой, бодрый|彼は[生き生きと]した想像力を持っている。|Uning xayoloti jonli.|У него живое воображение.|2
簡潔|かんけつ|qisqa va lo'nda|краткий|言い分を[簡潔に]述べよ。|Fikringni lo'nda ayt.|Изложи свои доводы кратко.|1
醜い|みにくい|xunuk|уродливый|彼女は[醜い]ドレスを着ていました。|U xunuk ko'ylak kiygan edi.|На ней было уродливое платье.|2
極端|きょくたん|o'ta, haddan oshgan|крайний, чрезмерный|君の言うことは[極端]じゃないか。|Gaping haddan oshib ketmadimi?|Не слишком ли крайне ты выражаешься?|1
あきらめる|あきらめる|voz kechmoq, umidni uzmoq|сдаться, отказаться (от мечты)|夢を[あきらめないで]ください。|Orzuyingizdan voz kechmang.|Не отказывайтесь от мечты.|2
あきれる|あきれる|hayron qolib hafsalasi pir bo'lmoq|поражаться (неприятно), диву даваться|彼の言い訳には[あきれた]。|Uning bahonasiga hayron qoldim, hafsalam pir bo'ldi.|Его оправдания меня просто поразили.|2
あこがれる|あこがれる|havas qilmoq, orzu qilmoq|восхищаться, мечтать (быть как)|子供の時、歌手に[あこがれて]いた。|Bolaligimda qo'shiqchilarga havas qilardim.|В детстве я мечтал быть певцом.|2
荒い|あらい|qo'pol, shiddatli|грубый, бурный|今日は波が[荒い]。|Bugun to'lqin shiddatli.|Сегодня волны бурные.|2
粗い|あらい|yirik, dag'al, nozik emas|крупный, грубый (о фактуре)|目の[粗い]布を使う。|To'qilishi siyrak matodan foydalanaman.|Использую ткань с крупным плетением.|2
慌ただしい|あわただしい|shoshilinch, tig'iz|суетливый, спешный|年末は[慌ただしい]。|Yil oxiri tig'iz bo'ladi.|Конец года суетливый.|2
未だに|いまだに|hanuzgacha|до сих пор|[未だに]返事が来ない。|Hanuzgacha javob kelmadi.|До сих пор нет ответа.|2
今や|いまや|hozirda, endilikda|теперь уже|スマホは[今や]生活に欠かせない。|Endilikda smartfonsiz yashab bo'lmaydi.|Смартфон теперь незаменим в жизни.|2
裏|うら|orqa tomon, teskari tomon|обратная сторона, изнанка|紙の[裏]に名前を書く。|Qog'ozning orqasiga ismimni yozaman.|Пишу имя на обороте листа.|4
改築|かいちく|qayta qurish (binoni)|перестройка здания|古い家を[改築]した。|Eski uyni qayta qurdik.|Мы перестроили старый дом.|2
改良|かいりょう|yaxshilash, takomillashtirish|усовершенствование|米の品種を[改良]する。|Guruch navini yaxshilaymiz.|Улучшаем сорт риса.|2
形|かたち|shakl|форма|雲の[形]がおもしろい。|Bulutning shakli qiziq.|У облака интересная форма.|4
勝手|かって|o'zboshimcha|самовольный|[勝手]に人の物を使うな。|Birovning narsasini so'ramay ishlatma.|Не пользуйся чужими вещами без спроса.|2
気軽|きがる|tortinmay, bemalol|непринуждённый, запросто|[気軽]に質問してください。|Bemalol savol bering.|Спрашивайте запросто.|2
気まぐれ|きまぐれ|injiq, kayfiyatga qarab|капризный, переменчивый|猫は[気まぐれ]だ。|Mushuk injiq bo'ladi.|Кошки капризны.|2
気まずい|きまずい|noqulay, xijolatli|неловкий|けんかの後は[気まずい]。|Urishgandan keyin noqulay bo'ladi.|После ссоры неловко.|2
休業|きゅうぎょう|do'kon yopiqligi, faoliyat to'xtashi|временное закрытие (магазина)|店は本日[休業]です。|Do'kon bugun yopiq.|Магазин сегодня закрыт.|2
気楽|きらく|bemalol, tashvishsiz|беззаботный, непринуждённый|一人暮らしは[気楽]だ。|Yolg'iz yashash bemalol.|Жить одному беззаботно.|2
くどい|くどい|ezma; (ta'mi) og'ir|нудный; тяжёлый (о вкусе)|説明が[くどい]。|Tushuntirishi ezma.|Объяснение слишком нудное.|2
険しい|けわしい|tik; qovog'i soliq|крутой; суровый|山道が[険しく]なった。|Tog' yo'li tiklashdi.|Горная дорога стала крутой.|2
純粋|じゅんすい|sof, beg'ubor|чистый, искренний|子供の心は[純粋]だ。|Bola qalbi beg'ubor.|Детская душа чиста.|2
たくましい|たくましい|baquvvat, chidamli|крепкий, стойкий|息子は[たくましく]育った。|O'g'lim baquvvat bo'lib o'sdi.|Сын вырос крепким.|2
頼もしい|たのもしい|ishonchli, suyansa bo'ladigan|надёжный|彼は[頼もしい]先輩だ。|U suyansa bo'ladigan katta hamkasb.|Он надёжный старший коллега.|2
適当|てきとう|mos; naridan-beri|подходящий; кое-как|[適当]な答えを選びなさい。|Mos javobni tanlang.|Выберите подходящий ответ.|4
何しろ|なにしろ|nima bo'lganda ham, axir|как-никак, ведь|[何しろ]忙しくて寝る時間もない。|Axir shunchalik bandmanki, uxlashga vaqt yo'q.|Ведь я так занят, что спать некогда.|2
何となく|なんとなく|nimagadir, shunchaki|почему-то, как-то|今日は[何となく]元気がない。|Bugun nimagadir kayfiyat yo'q.|Сегодня почему-то нет настроения.|2
鈍い|にぶい|o'tmas; sust|тупой; медлительный|このナイフは切れ味が[鈍い]。|Bu pichoq o'tmas.|Этот нож тупой.|2
評論|ひょうろん|tanqidiy maqola|критика, рецензия|映画の[評論]を書く。|Film haqida taqriz yozaman.|Пишу рецензию на фильм.|2
やかましい|やかましい|shovqinli; injiq, talabchan|шумный; придирчивый|隣の部屋が[やかましい]。|Qo'shni xona juda shovqin.|В соседней комнате шумно.|2
有力|ゆうりょく|kuchli, nufuzli|влиятельный, вероятный|彼は[有力]な候補だ。|U kuchli nomzod.|Он сильный кандидат.|2
大きい|おおきい|katta|большой|[大きい]家ですね。|Katta uy ekan.|Какой большой дом!|5
大きな|おおきな|katta|большой (перед сущ.)|[大きな]木の下で休む。|Katta daraxt tagida dam olaman.|Отдыхаю под большим деревом.|5
小さい|ちいさい|kichik, kichkina|маленький|この靴は[小さい]。|Bu tufli kichik.|Эти туфли малы.|5
小さな|ちいさな|kichik, kichkina|маленький (перед сущ.)|[小さな]店で買った。|Kichkina do'kondan oldim.|Купил в маленьком магазине.|5
新しい|あたらしい|yangi|новый|[新しい]車を買う。|Yangi mashina olaman.|Покупаю новую машину.|5
古い|ふるい|eski, qadimiy|старый (о вещах)|[古い]お寺を見た。|Qadimiy ibodatxonani ko'rdim.|Я видел старый храм.|5
いい|いい|yaxshi|хороший|今日は天気が[いい]。|Bugun havo yaxshi.|Сегодня хорошая погода.|5
悪い|わるい|yomon|плохой|昨日は天気が[悪かった]。|Kecha havo yomon edi.|Вчера была плохая погода.|5
多い|おおい|ko'p|многочисленный, много|東京は人が[多い]。|Tokioda odam ko'p.|В Токио много людей.|5
少ない|すくない|kam, oz|мало|この町は店が[少ない]。|Bu shaharda do'kon kam.|В этом городе мало магазинов.|5
長い|ながい|uzun|длинный|[長い]手紙を書いた。|Uzun xat yozdim.|Я написал длинное письмо.|5
短い|みじかい|qisqa, kalta|короткий|冬は昼が[短い]。|Qishda kunduz qisqa.|Зимой день короткий.|5
低い|ひくい|past|низкий|[低い]椅子に座る。|Past stulga o'tiraman.|Сажусь на низкий стул.|5
広い|ひろい|keng|широкий, просторный|[広い]部屋に住みたい。|Keng xonada yashagim keladi.|Хочу жить в просторной комнате.|5
狭い|せまい|tor|тесный, узкий|この道は[狭い]。|Bu yo'l tor.|Эта дорога узкая.|5
太い|ふとい|yo'g'on|толстый (о длинном)|[太い]木が立っている。|Yo'g'on daraxt turibdi.|Стоит толстое дерево.|5
細い|ほそい|ingichka|тонкий (о длинном)|[細い]道を歩く。|Tor yo'lakdan yuraman.|Иду по узкой тропе.|5
厚い|あつい|qalin|толстый (о плоском)|[厚い]本を読んでいる。|Qalin kitob o'qiyapman.|Читаю толстую книгу.|5
薄い|うすい|yupqa; och (rang)|тонкий; слабый (о вкусе)|[薄い]紙に書く。|Yupqa qog'ozga yozaman.|Пишу на тонкой бумаге.|5
重い|おもい|og'ir|тяжёлый|この荷物は[重い]。|Bu yuk og'ir.|Этот багаж тяжёлый.|5
軽い|かるい|yengil|лёгкий|[軽い]かばんが欲しい。|Yengil sumka xohlayman.|Хочу лёгкую сумку.|5
強い|つよい|kuchli|сильный|このチームは[強い]。|Bu jamoa kuchli.|Эта команда сильная.|5
弱い|よわい|kuchsiz, zaif|слабый|私は寒さに[弱い]。|Sovuqqa chidamsizman.|Я плохо переношу холод.|5
速い|はやい|tez|быстрый|この電車は[速い]。|Bu poyezd tez.|Этот поезд быстрый.|5
早い|はやい|erta, barvaqt|ранний|朝[早い]電車に乗る。|Ertalabki barvaqt poyezdga chiqaman.|Еду ранним поездом.|5
遅い|おそい|sekin; kech|медленный; поздний|弟は足が[遅い]。|Ukam sekin yuguradi.|Брат медленно бегает.|5
近い|ちかい|yaqin|близкий|駅は家から[近い]。|Bekat uydan yaqin.|Станция близко от дома.|5
遠い|とおい|uzoq, olis|далёкий|学校は少し[遠い]。|Maktab sal uzoq.|Школа далековато.|5
明るい|あかるい|yorug', yorqin; quvnoq|светлый; весёлый|[明るい]部屋ですね。|Yorug' xona ekan.|Какая светлая комната!|5
暗い|くらい|qorong'i, to'q|тёмный|外はもう[暗い]。|Tashqari allaqachon qorong'i.|На улице уже темно.|5
暑い|あつい|issiq (havo)|жаркий (о погоде)|日本の夏は[暑い]。|Yaponiyada yoz issiq.|Лето в Японии жаркое.|5
寒い|さむい|sovuq (havo)|холодный (о погоде)|今日はとても[寒い]。|Bugun juda sovuq.|Сегодня очень холодно.|5
暖かい|あたたかい|iliq|тёплый|春は[暖かい]です。|Bahor iliq.|Весной тепло.|5
涼しい|すずしい|salqin|прохладный|夜は[涼しい]。|Kechasi salqin.|Ночью прохладно.|5
熱い|あつい|issiq, qaynoq|горячий|[熱い]お茶をください。|Issiq choy bering.|Дайте горячего чаю.|5
冷たい|つめたい|sovuq, muzdek|холодный (на ощупь)|[冷たい]水が飲みたい。|Muzdek suv ichgim keladi.|Хочу холодной воды.|5
ぬるい|ぬるい|iliq, ilimiliq|тепловатый, чуть тёплый|お茶が[ぬるく]なった。|Choy ilimiliq bo'lib qoldi.|Чай остыл.|5
おいしい|おいしい|mazali, shirin|вкусный|母の料理は[おいしい]。|Onamning ovqati mazali.|Мамина еда вкусная.|5
まずい|まずい|bemaza; noqulay|невкусный|このスープは[まずい]。|Bu sho'rva bemaza.|Этот суп невкусный.|5
甘い|あまい|shirin|сладкий|[甘い]物が好きです。|Shirinlikni yaxshi ko'raman.|Люблю сладкое.|5
辛い|からい|achchiq|острый|このカレーは[辛い]。|Bu karri achchiq.|Это карри острое.|5
苦い|にがい|achchiq, taxir|горький|この薬は[苦い]。|Bu dori taxir.|Это лекарство горькое.|4
赤い|あかい|qizil|красный|[赤い]りんごを買った。|Qizil olma oldim.|Я купил красное яблоко.|5
青い|あおい|ko'k, moviy|синий, голубой|[青い]空がきれいだ。|Ko'm-ko'k osmon chiroyli.|Красивое синее небо.|5
白い|しろい|oq|белый|[白い]犬がいる。|Oq it bor.|Есть белая собака.|5
黒い|くろい|qora|чёрный|[黒い]靴をはく。|Qora tufli kiyaman.|Надеваю чёрные туфли.|5
黄色い|きいろい|sariq|жёлтый|[黄色い]花が咲いた。|Sariq gul ochildi.|Расцвёл жёлтый цветок.|5
赤|あか|qizil|красный цвет|信号が[赤]になった。|Svetofor qizil bo'ldi.|Загорелся красный свет.|5
青|あお|ko'k, moviy|синий цвет|[青]のペンで書く。|Ko'k ruchkada yozaman.|Пишу синей ручкой.|5
白|しろ|oq|белый цвет|[白]と黒の写真です。|Oq-qora surat.|Это чёрно-белая фотография.|5
黒|くろ|qora|чёрный цвет|[黒]の上着を着る。|Qora kamzul kiyaman.|Надеваю чёрный пиджак.|5
黄色|きいろ|sariq|жёлтый цвет|[黄色]は明るい色だ。|Sariq — yorqin rang.|Жёлтый — яркий цвет.|5
緑|みどり|yashil|зелёный цвет|春は山が[緑]になる。|Bahorda tog'lar yashil tusga kiradi.|Весной горы зеленеют.|5
茶色|ちゃいろ|jigarrang|коричневый цвет|[茶色]の犬を飼っている。|Jigarrang it boqaman.|У меня коричневая собака.|5
色|いろ|rang|цвет|好きな[色]は何ですか。|Qaysi rangni yoqtirasiz?|Какой ваш любимый цвет?|5
丸い|まるい|yumaloq, dumaloq|круглый|[丸い]テーブルを買った。|Dumaloq stol oldim.|Я купил круглый стол.|5
難しい|むずかしい|qiyin|трудный|漢字は[難しい]。|Iyeroglif qiyin.|Иероглифы трудные.|5
易しい|やさしい|oson|лёгкий, простой|[易しい]日本語で話す。|Oson yaponchada gapiraman.|Говорю простым японским.|5
面白い|おもしろい|qiziq, qiziqarli|интересный|この映画は[面白い]。|Bu kino qiziq.|Этот фильм интересный.|5
楽しい|たのしい|quvnoq, maroqli, zavqli|весёлый, приятный|旅行は[楽しかった]。|Sayohat maroqli o'tdi.|Поездка была весёлой.|5
つまらない|つまらない|zerikarli, qiziqmas|скучный|その話は[つまらない]。|U hikoya zerikarli.|Та история скучная.|5
忙しい|いそがしい|band, ishi ko'p|занятой|今週は[忙しい]です。|Bu hafta bandman.|На этой неделе я занят.|5
危ない|あぶない|xavfli, xatarli|опасный|[危ない]から触らないで。|Xavfli, tegma.|Опасно, не трогай.|5
汚い|きたない|iflos, kir|грязный|[汚い]手で食べないで。|Kir qo'l bilan yema.|Не ешь грязными руками.|5
きれい|きれい|chiroyli, go'zal; toza|красивый; чистый|[きれい]な花ですね。|Chiroyli gul ekan.|Какой красивый цветок!|5
可愛い|かわいい|yoqimtoy, shirin (bola)|милый|[可愛い]猫がいる。|Yoqimtoy mushuk bor.|Есть милая кошка.|5
うるさい|うるさい|shovqinli; xirapashsha|шумный, надоедливый|隣の部屋が[うるさい]。|Qo'shni xona shovqinli.|В соседней комнате шумно.|5
静か|しずか|tinch, sokin, jim|тихий|図書館は[静か]です。|Kutubxona tinch.|В библиотеке тихо.|5
にぎやか|にぎやか|gavjum, serqatnov|оживлённый|祭りの町は[にぎやか]だ。|Bayramdagi shahar gavjum.|Город в праздник оживлён.|5
有名|ゆうめい|mashhur, taniqli|известный|この店は[有名]です。|Bu do'kon mashhur.|Этот магазин известный.|5
立派|りっぱ|ajoyib, hashamatli|великолепный|[立派]な家を建てた。|Hashamatli uy qurdi.|Он построил великолепный дом.|5
若い|わかい|yosh, navqiron|молодой|母は[若く]見える。|Onam yosh ko'rinadi.|Мама выглядит молодо.|5
上手|じょうず|usta, mohir|умелый, хорошо умеющий|彼は料理が[上手]だ。|U ovqatni yaxshi pishiradi.|Он хорошо готовит.|5
下手|へた|uquvsiz, no'noq|неумелый|私は歌が[下手]です。|Qo'shiqni yomon aytaman.|Я плохо пою.|5
好き|すき|yaxshi ko'rmoq, yoqtirmoq|нравиться, любить|私は犬が[好き]です。|Men itni yaxshi ko'raman.|Я люблю собак.|5
大好き|だいすき|juda yaxshi ko'rmoq|очень любить|母の料理が[大好き]です。|Onamning ovqatini juda yaxshi ko'raman.|Обожаю мамину еду.|5
嫌い|きらい|yomon ko'rmoq, yoqtirmaslik|не нравиться|弟は野菜が[嫌い]だ。|Ukam sabzavotni yomon ko'radi.|Брат не любит овощи.|5
嫌|いや|yoqimsiz, istamaslik|неприятный|雨の日は[嫌]です。|Yomg'irli kun yoqmaydi.|Не люблю дождливые дни.|5
大切|たいせつ|muhim, qadrli|важный, дорогой|家族は[大切]です。|Oila — qadrli.|Семья — это важно.|5
大丈夫|だいじょうぶ|hechqisi yo'q, yaxshi, bexavotir|всё в порядке|一人で[大丈夫]ですか。|Yolg'iz o'zingiz eplaysizmi?|Вы справитесь один?|5
大変|たいへん|og'ir, qiyin; juda|трудный, тяжёлый|子供の世話は[大変]だ。|Bola boqish og'ir ish.|Ухаживать за детьми тяжело.|5
暇|ひま|bo'sh vaqt, bekorchilik|свободное время|明日は[暇]ですか。|Ertaga bo'shmisiz?|Вы завтра свободны?|5
同じ|おなじ|bir xil, o'sha|одинаковый, тот же|私達は[同じ]クラスです。|Biz bir sinfdamiz.|Мы в одном классе.|5
欲しい|ほしい|xohlamoq, istamoq|хотеть (вещь)|新しい靴が[欲しい]。|Yangi tufli xohlayman.|Хочу новые туфли.|5
ない|ない|yo'q|нет, не иметься|時間が[ない]。|Vaqt yo'q.|Нет времени.|5
柔らかい|やわらかい|yumshoq|мягкий|[柔らかい]パンが好きだ。|Yumshoq nonni yoqtiraman.|Люблю мягкий хлеб.|4
深い|ふかい|chuqur|глубокий|この川は[深い]。|Bu daryo chuqur.|Эта река глубокая.|4
浅い|あさい|sayoz|мелкий, неглубокий|[浅い]所で泳ぐ。|Sayoz joyda suzaman.|Плаваю на мелководье.|4
美しい|うつくしい|go'zal, chiroyli|красивый, прекрасный|[美しい]山が見える。|Go'zal tog' ko'rinadi.|Видна прекрасная гора.|4
素晴らしい|すばらしい|ajoyib, zo'r|великолепный|[素晴らしい]音楽だった。|Ajoyib musiqa bo'ldi.|Это была великолепная музыка.|4
すごい|すごい|zo'r, dahshatli|потрясающий, ужасный|[すごい]雨が降った。|Dahshatli yomg'ir yog'di.|Был страшный ливень.|4
珍しい|めずらしい|noyob, kamyob|редкий|[珍しい]鳥を見た。|Noyob qush ko'rdim.|Я видел редкую птицу.|4
正しい|ただしい|to'g'ri|правильный|[正しい]字を書いてください。|Harflarni to'g'ri yozing.|Пишите правильно.|4
細かい|こまかい|mayda, batafsil|мелкий; подробный|[細かい]字は読みにくい。|Mayda yozuvni o'qish qiyin.|Мелкий шрифт трудно читать.|4
眠い|ねむい|uyqusi kelgan|сонный|昼ご飯の後は[眠い]。|Tushlikdan keyin uyqu keladi.|После обеда хочется спать.|4
ひどい|ひどい|dahshatli, juda yomon|ужасный|昨日は[ひどい]雨だった。|Kecha dahshatli yomg'ir bo'ldi.|Вчера был ужасный дождь.|4
うまい|うまい|mazali; mohir|вкусный; умелый|この魚は[うまい]。|Bu baliq mazali.|Эта рыба вкусная.|4
おかしい|おかしい|g'alati; kulgili|странный; смешной|時計の音が[おかしい]。|Soatning ovozi g'alati.|Часы как-то странно тикают.|4
簡単|かんたん|oson, oddiy|простой, лёгкий|[簡単]な料理を作る。|Oson ovqat qilaman.|Готовлю простое блюдо.|4
複雑|ふくざつ|murakkab|сложный|この問題は[複雑]だ。|Bu masala murakkab.|Эта проблема сложная.|4
不便|ふべん|noqulay|неудобный|駅が遠くて[不便]だ。|Bekat uzoq, noqulay.|Станция далеко, неудобно.|4
必要|ひつよう|zarur, kerak|необходимый|旅行にパスポートが[必要]だ。|Sayohatga pasport kerak.|Для поездки нужен паспорт.|4
大事|だいじ|muhim, qadrli|важный|[大事]な話があります。|Muhim gapim bor.|У меня важный разговор.|4
危険|きけん|xavf, xavfli|опасность, опасный|この川は[危険]です。|Bu daryo xavfli.|Эта река опасна.|4
安全|あんぜん|xavfsiz, xavfsizlik|безопасный|[安全]な所に逃げる。|Xavfsiz joyga qochaman.|Бегу в безопасное место.|4
普通|ふつう|oddiy, odatdagi|обычный|[普通]の日は七時に起きる。|Odatdagi kunlari yettida turaman.|В обычные дни встаю в семь.|4
特別|とくべつ|maxsus, alohida|особенный|今日は[特別]な日だ。|Bugun alohida kun.|Сегодня особенный день.|4
自由|じゆう|erkin, ozod, erkinlik|свободный|[自由]な時間が少ない。|Bo'sh vaqtim kam.|Мало свободного времени.|4
変|へん|g'alati|странный|[変]な音がする。|G'alati ovoz kelyapti.|Слышен странный звук.|4
急|きゅう|shoshilinch, to'satdan|внезапный, срочный|[急]な用事ができた。|Shoshilinch ish chiqib qoldi.|Появилось срочное дело.|4
熱心|ねっしん|g'ayratli, ishtiyoqli|усердный|彼は仕事に[熱心]だ。|U ishiga berilgan.|Он увлечён работой.|4
盛ん|さかん|rivojlangan, avjida|процветающий, популярный|この国はサッカーが[盛ん]だ。|Bu mamlakatda futbol ommalashgan.|В этой стране популярен футбол.|4
確か|たしか|aniq, ishonchli|точный, верный|この話は[確か]です。|Bu gap aniq.|Это точно.|4
無理|むり|imkonsiz, bo'lmaydi|невозможный|一日で読むのは[無理]だ。|Bir kunda o'qib bo'lmaydi.|Прочесть за день невозможно.|4
だめ|だめ|mumkin emas, bo'lmaydi|нельзя|ここで泳いでは[だめ]です。|Bu yerda cho'milish mumkin emas.|Здесь нельзя купаться.|4
十分|じゅうぶん|yetarli|достаточный|時間は[十分]あります。|Vaqt yetarli.|Времени достаточно.|4
よろしい|よろしい|yaxshi, mayli|хорошо, можно (вежл.)|入っても[よろしい]ですか。|Kirsam maylimi?|Можно войти?|4
# San'at va sport
休暇|きゅうか|ta'til|отпуск, каникулы|[休暇]はいつもあっけなく終わる。|Ta'til doim ko'z ochib yumguncha tugaydi.|Выходные всегда заканчиваются слишком быстро.|3
読書|どくしょ|kitob o'qish|чтение (книг)|私の祖父は[読書]が大好きだ。|Bobom kitob o'qishni juda yaxshi ko'radi.|Мой дедушка обожает чтение.|3
詩|し|she'r|стихи|彼女の[詩]をどう思いますか。|Uning she'rlari haqida nima deb o'ylaysiz?|Что вы думаете о её стихах?|3
歌手|かしゅ|qo'shiqchi|певец|その[歌手]は皆に知られている。|O'sha qo'shiqchini hamma taniydi.|Этот певец известен всем.|3
描く|かく|chizmoq|рисовать|地図を[描いて]いただけませんか。|Xaritani chizib bera olasizmi?|Вы не нарисуете мне карту?|3
詩人|しじん|shoir|поэт|彼は生まれながらの[詩人]だ。|U tug'ma shoir.|Он прирожденный поэт.|3
選手|せんしゅ|sportchi, o'yinchi|спортсмен, игрок|[選手]達はボールを奪い合った。|O'yinchilar to'p talashdi.|Игроки боролись за мяч.|3
作家|さっか|yozuvchi|писатель|好きな[作家]は誰ですか？|Sevimli yozuvchingiz kim?|Кто твой любимый писатель?|3
勝ち|かち|g'alaba|победа|負けるが[勝ち]。|Yutqazish ham g'alaba.|Уступив, победишь.|3|Yengilish — g'alaba
物語|ものがたり|hikoya|рассказ, история|私はその[物語]に深く感動した。|O'sha hikoyadan chuqur ta'sirlandim.|Я был глубоко тронут этим рассказом.|3
作品|さくひん|asar|произведение|私はピカソの[作品]が好きです。|Men Pikassoning asarlarini yoqtiraman.|Мне нравятся работы Пикассо.|3
女優|じょゆう|aktrisa|актриса|彼女は[女優]として有名です。|U aktrisa sifatida mashhur.|Она известна как актриса.|3
博物館|はくぶつかん|muzey|музей|この町に[博物館]はありますか。|Bu shaharda muzey bormi?|В этом городе есть музей?|3
劇場|げきじょう|teatr|театр|[劇場]の前であいましょう。|Teatr oldida uchrashaylik.|Давайте встретимся у театра.|3
劇|げき|pyesa, drama|пьеса, драма|[劇]は残念なくらい早く終わった。|Spektakl afsuski tez tugadi.|К сожалению, спектакль закончился слишком быстро.|3
記録|きろく|rekord, qayd|рекорд, запись|彼は[記録]を破った。|U rekordni yangiladi.|Он побил рекорд.|3
優勝|ゆうしょう|chempionlik, birinchi o'rin|победа (в турнире)|彼が[優勝]しそうだ。|U birinchi o'rinni oladiganga o'xshaydi.|Похоже, что он победит.|3
賞|しょう|mukofot|приз, награда|彼はその[賞]に値する。|U o'sha mukofotga loyiq.|Он заслуживает этот приз.|3
俳優|はいゆう|aktyor|актёр|彼は有名な[俳優]になりました。|U mashhur aktyor bo'ldi.|Он стал известным актёром.|3
画家|がか|rassom|художник|彼は小説家兼[画家]である。|U ham yozuvchi, ham rassom.|Он - писатель и художник.|3
演奏|えんそう|ijro (musiqa)|исполнение (музыки)|バイオリンを[演奏]するには、多くの練習が必要だ。|Skripka chalish uchun ko'p mashq kerak.|Игра на скрипке требует много практики.|3
舞台|ぶたい|sahna|сцена|僕は[舞台]の上であがった。|Sahnada hayajonlanib ketdim.|Я волновался на сцене.|3
芝居|しばい|spektakl|спектакль|それはどんな[芝居]ですか。|Bu qanday spektakl?|Что это за пьеса?|3
役|やく|rol, vazifa|роль, обязанность|彼はリヤ王の[役]を演じた。|U Qirol Lir rolini o'ynadi.|Он сыграл роль короля Лира.|3
冒険|ぼうけん|sarguzasht|приключение|素敵に面白い[冒険]物語。|Ajoyib va qiziq sarguzasht qissasi.|Прекрасная и захватывающая история о приключении.|3
観客|かんきゃく|tomoshabin|зритель|[観客]は退屈しているように見えた。|Tomoshabinlar zerikkandek ko'rindi.|Зрители выглядели скучающими.|3
監督|かんとく|murabbiy, rejissyor|тренер, режиссёр|[監督]は選手を運動場に集めた。|Murabbiy o'yinchilarni maydonga yig'di.|Тренер собрал игроков на поле.|3
拍手|はくしゅ|qarsak|аплодисменты|全部観客が立ち上がって[拍手]し始めた。|Barcha tomoshabinlar turib qarsak chala boshladi.|Все зрители встали и начали аплодировать.|3
大会|たいかい|musobaqa, qurultoy|турнир, съезд|毎年、浜松で凧揚げ[大会]が開かれる。|Har yili Hamamatsuda varrak uchirish musobaqasi o'tadi.|Каждый год в Хамамацу проводится фестиваль воздушных змеев.|3
絵画|かいが|rassomlik asari|картина, живопись|その[絵画]は見に行く価値がない。|O'sha suratni borib ko'rishga arzimaydi.|Эта картина не стоит того, чтобы идти смотреть на нее.|3
悲劇|ひげき|fojia|трагедия|概して私は[悲劇]よりも喜劇が好きだ。|Umuman, men fojiadan ko'ra komediyani yoqtiraman.|В принципе, я больше люблю комедии, чем трагедии.|3
審判|しんぱん|hakam|судья (спорт.)|私はその試合の[審判]をするように頼まれた。|Mendan o'yinga hakamlik qilishni so'rashdi.|Мне поручено быть судьей на этом спортивном мероприятии.|3
手品|てじな|fokus|фокус (трюк)|彼は[手品]を使って帽子からウサギをとりだした。|U fokus ko'rsatib shlyapadan quyon chiqardi.|Используя ловкость рук, он достал из шляпы кролика.|3
幕|まく|parda|занавес, акт|この歌劇は５[幕]ものです。|Bu opera besh pardadan iborat.|В этой опере пять актов.|3
応援|おうえん|qo'llab-quvvatlash|поддержка, боление|彼らは皆その候補者を[応援]した。|Hammasi o'sha nomzodni qo'llab-quvvatladi.|Они все поддержали кандидата.|3
負け|まけ|mag'lubiyat|поражение|彼は[負け]を認めた。|U mag'lubiyatini tan oldi.|Он признал своё поражение.|3
笛|ふえ|hushtak, nay|свисток, флейта|警官は[笛]を携帯している。|Politsiyachilar hushtak olib yuradi.|Полицейский носит свисток.|3
筋|すじ|syujet; tomir|сюжет; жила|その小説の[筋]はわからない。|Romanning syujetini tushunmadim.|Сюжет этого рассказа непонятен.|3
筆|ふで|mo'yqalam|кисть (для письма)|彼は[筆]で生計を立てている。|U qalami bilan tirikchilik qiladi.|Он зарабатывает на хлеб пером.|3
童謡|どうよう|bolalar qo'shig'i|детская песня|彼は、オペラはもちろんのこと、[童謡]すら歌えない。|Opera u yoqda tursin, bolalar qo'shig'ini ham ayta olmaydi.|Он не может спеть даже детскую песню, не говоря уж об опере.|3
登場|とうじょう|sahnaga chiqish, paydo bo'lish|появление (на сцене)|次の歌手が[登場]したとき、雨が降り出した。|Keyingi qo'shiqchi chiqqanda yomg'ir boshlandi.|Когда следующий певец вышел на сцену, начался дождь.|2
花火|はなび|mushak(bozlik)|фейерверк|暗くなったらすぐに[花火]がはじまるよ。|Qorong'i tushishi bilan mushakbozlik boshlanadi.|Фейерверк начнётся, как только стемнеет.|2
傑作|けっさく|shoh asar|шедевр|わははは！そりゃ[傑作]だ！|Ha-ha-ha! Bu zo'r-ku!|Хахаха! Это обалденно!|2
役者|やくしゃ|aktyor (sahna)|актёр|その[役者]の事は聞いたことが無い。|Bu aktyor haqida eshitmaganman.|Я никогда не слышал об этом актёре.|2
娯楽|ごらく|ko'ngilochar mashg'ulot|развлечение|トランプは人気のある[娯楽]だ。|Karta — ommabop ermak.|Карты - популярное развлечение.|2
生け花|いけばな|ikebana|икебана|ジェーンは[生け花]に興味をもっている。|Jeyn ikebanaga qiziqadi.|Джейн интересуется икебаной.|2
鑑賞|かんしょう|san'atdan bahra olish|восприятие искусства|彼は文学を正しく[鑑賞]できるようになった。|U adabiyotdan chinakam bahra oladigan bo'ldi.|Он научился ценить литературу.|2
引き分け|ひきわけ|durang|ничья|試合は[引き分け]になった。|O'yin durang tugadi.|Матч закончился вничью.|2
稽古|けいこ|mashq (san'at, sport)|репетиция, тренировка|彼女は[稽古]を休んだ。|U mashqqa kelmadi.|Она пропустила занятия.|2
工芸|こうげい|badiiy hunarmandchilik|художественное ремесло|腕のいい[工芸]師は自分の作品に誇りを持っている。|Mohir hunarmand o'z ishi bilan faxrlanadi.|Хороший мастер гордится своей работой.|2
名作|めいさく|mashhur asar|шедевр, знаменитое произведение|この映画はまさしく不朽の[名作]である。|Bu film chinakam o'lmas asar.|Этот фильм поистине шедевр на века.|2
勝利|しょうり|g'alaba|победа|[勝利]の見込みは全く無くなった。|G'alabaga umid butunlay so'ndi.|Все надежды на победу иссякли.|1
演じる|えんじる|rol o'ynamoq|играть роль|彼はハムレットの役を[演じた]。|U Hamlet rolini o'ynadi.|Он играл Гамлета.|1
収集|しゅうしゅう|yig'ish, kolleksiya|сбор, коллекционирование|腕時計の[収集]が趣味だ。|Mashg'ulotim — qo'l soati yig'ish.|Коллекционирование наручных часов - моё хобби.|1
伝説|でんせつ|afsona|легенда|日本には多くの[伝説]がある。|Yaponiyada afsonalar ko'p.|В Японии много легенд.|1
観衆|かんしゅう|tomoshabinlar|зрители|昨夜、約８万人の[観衆]がスタジアムをうずめた。|Kecha 80 mingga yaqin tomoshabin stadionni to'ldirdi.|Прошлой ночью примерно 80 тысяч человек заполнили стадион.|1
描写|びょうしゃ|tasvirlash|описание|彼はそこで起きたことを正確に[描写した]。|U o'sha yerda bo'lganini aniq tasvirladi.|Он точно описал, что там произошло.|1
芸|げい|hunar, san'at|искусство, мастерство|[芸]は身を助ける。|Hunar kishini boqadi.|Любое мастерство поможет в жизни.|1|San'at insonga yordam beradi
喜劇|きげき|komediya|комедия|私は悲劇より[喜劇]の方が好きです。|Fojiadan ko'ra komediya yaxshi.|Комедии нравятся мне больше, чем трагедии.|1
主人公|しゅじんこう|bosh qahramon|главный герой|彼ほど平々凡々たる[主人公]は珍しい。|U singari oddiy bosh qahramon kam uchraydi.|Такие заурядные главные герои, как он, - редкость.|1
入賞|にゅうしょう|sovrinli o'rin olish|призовое место|彼は三位に[入賞した]。|U uchinchi o'rinni oldi.|Он получил приз за третье место.|1
逆立ち|さかだち|qo'lda tik turish|стойка на руках|私は試しに[逆立ち]してみた。|Sinab ko'rish uchun qo'lda tik turdim.|Я попробовал постоять на голове.|1
音色|ねいろ|ohang, tembr|тембр, звучание|バイオリンの[音色]はとても美しい。|Skripka ohangi juda go'zal.|У скрипки очень красивый тембр.|1
油絵|あぶらえ|moybo'yoqli rasm|картина маслом|彼女は[油絵]を始めた。|U moybo'yoqda chiza boshladi.|Она начала писать картины маслом.|1
仏像|ぶつぞう|Budda haykali|статуя Будды|彼は木から[仏像]を彫った。|U yog'ochdan Budda haykalini o'ydi.|Он вырезал из дерева статую Будды.|1
駆けっこ|かけっこ|yugurishda poyga|бег наперегонки|居酒屋まで[駆けっこしましょう]！|Pivoxonagacha poyga qilamiz!|Устроим забег до кабака!|1
脚本|きゃくほん|ssenariy|сценарий|彼は[脚本]を書いている。|U ssenariy yozyapti.|Он пишет сценарий.|1
宙返り|ちゅうがえり|salto|сальто|彼は[宙返り]をした。|U salto qildi.|Он сделал сальто.|1
芸術|げいじゅつ|san'at|искусство|歌舞伎は古くからの日本の[芸術]だ。|Kabuki — Yaponiyaning qadimiy san'ati.|Кабуки — старинное искусство Японии.|3
競技|きょうぎ|musobaqa|соревнование|[競技]は予定どおりに進行した。|Musobaqa rejadagidek o'tdi.|Соревнования прошли по плану.|3
美|び|go'zallik|красота|私は[美]を愛する人間である。|Men go'zallikni sevadigan odamman.|Я человек, любящий красоту.|1
美術|びじゅつ|tasviriy san'at|изобразительное искусство|トムは現代[美術]を見る目がある。|Tom zamonaviy san'atni tushunadi.|Том разбирается в современном искусстве.|1
像|ぞう|haykal, tasvir|статуя, образ|その[像]は型に入れられて作られた。|O'sha haykal qolipga quyib yasalgan.|Та статуя отлита в форме.|3
場面|ばめん|sahna, vaziyat|сцена, эпизод|その[場面]は彼の記憶の底に留まっていた。|O'sha manzara xotirasida o'rnashib qolgan edi.|Та сцена осталась в глубине его памяти.|3
演技|えんぎ|ijro, o'yin (aktyor)|игра (актёрская)|彼の[演技]は完璧だった。|Uning ijrosi benuqson edi.|Его игра была безупречна.|3
台詞|せりふ|aktyor matni|реплика (актёра)|役者は[台詞]を暗記しなければならない。|Aktyor matnini yod olishi kerak.|Актёр должен выучить свой текст.|2
編み物|あみもの|to'qish, to'qima ish|вязание|祖母の趣味は[編み物]だ。|Buvimning sevimli mashg'uloti to'qish.|Хобби бабушки — вязание.|2
粗筋|あらすじ|qisqacha mazmun|краткое содержание|映画の[粗筋]を教えて。|Filmning qisqacha mazmunini aytib ber.|Расскажи краткое содержание фильма.|2
印象的|いんしょうてき|esda qoladigan, ta'sirli|впечатляющий|彼女の笑顔が[印象的]だった。|Uning tabassumi esimda qoldi.|Её улыбка была запоминающейся.|2
演劇|えんげき|teatr san'ati, spektakl|театральное искусство, спектакль|大学で[演劇]を学んだ。|Universitetda teatr san'atini o'rgandim.|В университете я изучал театральное искусство.|2
解説|かいせつ|sharh, izoh|комментарий, разъяснение|専門家がニュースを[解説]する。|Mutaxassis yangilikni sharhlaydi.|Эксперт комментирует новости.|2
活躍|かつやく|faol ishlab ko'zga ko'rinish|успешная деятельность, блистать|彼は世界で[活躍]する選手だ。|U jahonda tanilgan sportchi.|Он спортсмен, блистающий на мировой арене.|2
客席|きゃくせき|tomoshabin o'rinlari|зрительские места|[客席]から拍手が起きた。|Tomoshabinlar qarsak chaldi.|Из зала раздались аплодисменты.|2
曲|きょく|kuy, qo'shiq|мелодия, песня|この[曲]が大好きだ。|Bu qo'shiqni juda yaxshi ko'raman.|Обожаю эту песню.|3
現代語|げんだいご|hozirgi til|современный язык|古典を[現代語]に訳す。|Klassik asarni hozirgi tilga o'giraman.|Перевожу классику на современный язык.|2
コーチ|コーチ|murabbiy|тренер|サッカーの[コーチ]になった。|Futbol murabbiyi bo'ldim.|Я стал тренером по футболу.|2
古典|こてん|mumtoz adabiyot|классика|日本の[古典]を読む。|Yapon mumtoz adabiyotini o'qiyman.|Читаю японскую классику.|2
古典的|こてんてき|mumtoz, klassik|классический|[古典的]な方法だが、効果がある。|Eski, klassik usul, lekin foydali.|Метод классический, но действенный.|2
裁縫|さいほう|tikuvchilik|шитьё|祖母は[裁縫]が得意だ。|Buvim tikishga usta.|Бабушка хорошо шьёт.|2
索引|さくいん|ko'rsatkich, indeks (kitobda)|указатель, индекс|本の[索引]で言葉を探す。|Kitob ko'rsatkichidan so'z qidiraman.|Ищу слово в указателе книги.|2
出場|しゅつじょう|musobaqada qatnashish|участие (в соревновании)|オリンピックに[出場]したい。|Olimpiadada qatnashmoqchiman.|Хочу участвовать в Олимпиаде.|2
賞金|しょうきん|mukofot puli|денежный приз|優勝して[賞金]をもらった。|G'olib bo'lib, mukofot puli oldim.|Я победил и получил денежный приз.|2
勝敗|しょうはい|g'alaba-mag'lubiyat|победа или поражение|[勝敗]は最後まで分からない。|Kim yutishi oxirigacha noma'lum.|Исход неясен до самого конца.|2
賞品|しょうひん|sovrin|приз|[賞品]は自転車だった。|Sovrin velosiped edi.|Призом был велосипед.|2
勝負|しょうぶ|bellashuv|состязание, поединок|正々堂々と[勝負]しよう。|Halol bellashaylik.|Давай состязаться честно.|2
随筆|ずいひつ|esse|эссе|有名な作家の[随筆]を読む。|Mashhur yozuvchining essesini o'qiyman.|Читаю эссе известного писателя.|2
ステージ|ステージ|sahna|сцена|歌手が[ステージ]に立った。|Xonanda sahnaga chiqdi.|Певец вышел на сцену.|2
攻める|せめる|hujum qilmoq|атаковать|後半は[攻めて]二点取った。|Ikkinchi bo'limda hujum qilib, ikki ochko oldik.|Во втором тайме мы атаковали и забили дважды.|2
筆者|ひっしゃ|muallif (matn)|автор (текста)|[筆者]の意見を読み取る。|Muallif fikrini tushunaman.|Понимаю мнение автора.|2
文芸作品|ぶんげいさくひん|adabiy asar|литературное произведение|多くの[文芸作品]が映画になった。|Ko'p adabiy asar film qilingan.|Многие литературные произведения экранизированы.|2
ベテラン|ベテラン|tajribali usta|ветеран, опытный специалист|彼は二十年の[ベテラン]だ。|U yigirma yillik tajribali usta.|Он опытный специалист с двадцатилетним стажем.|2
彫る|ほる|o'ymoq|вырезать, гравировать|木に名前を[彫る]。|Yog'ochga ism o'yaman.|Вырезаю имя на дереве.|2
満員|まんいん|odamga liq to'la|переполненный людьми|[満員]の電車で通勤する。|Liq to'la poyezdda ishga boraman.|Езжу на работу в переполненной электричке.|2
目次|もくじ|mundarija|оглавление|まず本の[目次]を見る。|Avval kitob mundarijasini ko'raman.|Сначала смотрю оглавление.|2
敗れる|やぶれる|yengilmoq|потерпеть поражение|決勝で[敗れた]。|Finalda yengildik.|Мы проиграли в финале.|2
綿|わた|paxta|вата, хлопок|布団に[綿]が入っている。|Ko'rpaga paxta solingan.|В одеяле вата.|2
歌|うた|qo'shiq, ashula|песня|この[歌]が大好きです。|Bu qo'shiqni juda yaxshi ko'raman.|Обожаю эту песню.|5
歌う|うたう|kuylamoq, qo'shiq aytmoq|петь|みんなで[歌いましょう]。|Hammamiz birga kuylaylik.|Давайте споём вместе.|5
音楽|おんがく|musiqa|музыка|[音楽]を聞きながら歩く。|Musiqa tinglab yuraman.|Хожу, слушая музыку.|5
絵|え|rasm, surat|картина, рисунок|妹は[絵]が上手です。|Singlim rasmni yaxshi chizadi.|Сестра хорошо рисует.|5
映画|えいが|kino, film|фильм|週末に[映画]を見る。|Dam olish kuni kino ko'raman.|На выходных смотрю кино.|5
写真|しゃしん|surat, fotosurat, rasm|фотография|ここで[写真]を撮ってもいいですか。|Bu yerda suratga olsam bo'ladimi?|Здесь можно фотографировать?|5
ギター|ギター|gitara|гитара|兄は[ギター]が上手だ。|Akam gitarani yaxshi chaladi.|Брат хорошо играет на гитаре.|5
スポーツ|スポーツ|sport|спорт|好きな[スポーツ]はサッカーです。|Yoqtirgan sportim — futbol.|Мой любимый спорт — футбол.|5
散歩|さんぽ|sayr|прогулка|朝の[散歩]は気持ちがいい。|Tonggi sayr yoqimli.|Утренняя прогулка приятна.|5
泳ぐ|およぐ|suzmoq|плавать|海で[泳ぎました]。|Dengizda suzdim.|Я плавал в море.|5
登る|のぼる|chiqmoq, tirmashmoq (tog')|подниматься (в гору)|富士山に[登りたい]。|Fudzi tog'iga chiqmoqchiman.|Хочу подняться на Фудзи.|5
弾く|ひく|chalmoq (pianino, gitara)|играть (на пианино, гитаре)|ピアノを[弾きます]。|Pianino chalaman.|Играю на пианино.|5
撮る|とる|suratga olmoq|фотографировать|花の写真を[撮った]。|Gulni suratga oldim.|Я сфотографировал цветок.|5
遊ぶ|あそぶ|o'ynamoq; dam olmoq|играть, гулять|子供が庭で[遊んで]いる。|Bolalar hovlida o'ynayapti.|Дети играют во дворе.|5
テニス|テニス|tennis|теннис|日曜日に[テニス]をする。|Yakshanba kuni tennis o'ynayman.|В воскресенье играю в теннис.|4
柔道|じゅうどう|dzyudo|дзюдо|弟は[柔道]を習っている。|Ukam dzyudo o'rganyapti.|Брат занимается дзюдо.|4
水泳|すいえい|suzish|плавание|[水泳]は体にいい。|Suzish sog'liq uchun foydali.|Плавание полезно для здоровья.|4
試合|しあい|o'yin, musobaqa|матч|明日、サッカーの[試合]がある。|Ertaga futbol o'yini bor.|Завтра футбольный матч.|4
ピアノ|ピアノ|pianino, fortepiano|пианино|[ピアノ]の音が聞こえる。|Pianino ovozi eshitilyapti.|Слышен звук пианино.|4
コンサート|コンサート|konsert|концерт|[コンサート]の切符を買った。|Konsert chiptasini oldim.|Я купил билет на концерт.|4
展覧会|てんらんかい|ko'rgazma|выставка|絵の[展覧会]に行く。|Rasm ko'rgazmasiga boraman.|Иду на выставку картин.|4
漫画|まんが|manga, komiks|манга, комикс|弟は[漫画]ばかり読む。|Ukam nuqul manga o'qiydi.|Брат читает одну мангу.|4
小説|しょうせつ|roman, hikoya|роман, повесть|日本の[小説]を読みたい。|Yapon romanini o'qigim keladi.|Хочу прочесть японский роман.|4
趣味|しゅみ|qiziqish, xobbi|хобби|[趣味]は写真です。|Xobbim — fotosurat.|Моё хобби — фотография.|4
踊り|おどり|raqs|танец|彼女は[踊り]が上手だ。|U raqsga usta.|Она хорошо танцует.|4
踊る|おどる|raqsga tushmoq, o'ynamoq|танцевать|音楽に合わせて[踊る]。|Musiqaga raqsga tushaman.|Танцую под музыку.|4
遊び|あそび|o'yin|игра, развлечение|子供の[遊び]を教える。|Bolalarga o'yin o'rgataman.|Учу детской игре.|4
釣る|つる|baliq tutmoq, ovlamoq|ловить рыбу|父が大きい魚を[釣った]。|Otam katta baliq tutdi.|Папа поймал большую рыбу.|4
勝つ|かつ|yutmoq, yengmoq, g'alaba qilmoq|побеждать|試合に[勝ちました]。|O'yinda yutdik.|Мы выиграли матч.|4
負ける|まける|yutqazmoq, yengilmoq|проигрывать|一点で[負けた]。|Bir ochko farqi bilan yutqazdik.|Мы проиграли одно очко.|4
文化|ぶんか|madaniyat|культура|日本の[文化]に興味がある。|Yapon madaniyatiga qiziqaman.|Интересуюсь японской культурой.|4
サッカー|サッカー|futbol|футбол|友達と[サッカー]をする。|Do'stlarim bilan futbol o'ynayman.|Играю с друзьями в футбол.|5
ボール|ボール|to'p|мяч|[ボール]で遊ぶ。|To'p o'ynayman.|Играю с мячом.|5
# Ovqat va kiyim
ドレス|ドレス|ko'ylak (ayollar)|платье|彼女は[ドレス]を花で飾った。|U ko'ylagini gullar bilan bezadi.|Она украсила платье цветами.|3
昼食|ちゅうしょく|tushlik|обед|今日は[昼食]をとる時間がない。|Bugun tushlik qilishga vaqt yo'q.|Сегодня у меня нет времени на обед.|3
酒|さけ|spirtli ichimlik, sake|алкоголь, сакэ|父は[酒]を飲むのをやめた。|Otam ichishni tashladi.|Отец бросил пить.|3
似合う|にあう|yarashmoq|быть к лицу|あのドレスは彼女によく[似合う]。|O'sha ko'ylak unga juda yarashadi.|То платье ей очень идёт.|3
腐る|くさる|chirimoq, aynimoq|гнить, портиться|りんごの半分が[腐っている]。|Olmalarning yarmi chirigan.|Половина яблок сгнила.|3
皿|さら|likop, tarelka|тарелка|誰かがこの[皿]を割りました。|Kimdir bu likopni sindirib qo'yibdi.|Кто-то разбил эту тарелку.|3
食料|しょくりょう|oziq-ovqat|продукты питания|[食料]はまだいくらでもある。|Oziq-ovqat hali yetarli.|У нас еще полно еды.|3
食物|しょくもつ|ozuqa, yegulik|пища|[食物]は生きるために必要だ。|Yashash uchun ozuqa zarur.|Пища необходима для жизни.|3
瓶|びん|shisha idish|бутылка|彼は[瓶]に水をいっぱい入れた。|U shishaga to'ldirib suv quydi.|Он наполнил бутылку водой.|3
服装|ふくそう|kiyim, kiyinish|одежда|彼は[服装]には無頓着です。|U kiyinishga e'tiborsiz.|Ему безразлично, что он носит.|3
新鮮|しんせん|yangi, sarxil|свежий|[新鮮な]果物は健康に良い。|Yangi uzilgan meva sog'liqqa foydali.|Свежие фрукты хороши для Вашего здоровья.|3
宝石|ほうせき|qimmatbaho tosh, taqinchoq|драгоценность|彼女は昨夜、[宝石]を盗まれた。|Kecha tunda uning taqinchoqlarini o'g'irlab ketishdi.|Вчера ночью у неё украли драгоценные камни.|3
酔う|よう|mast bo'lmoq|пьянеть|彼は、少し[酔っている]。|U biroz mast.|Он немного пьян.|3
油|あぶら|yog', moy|масло|彼はたくさんの小麦粉と[油]を買い込んだ。|U ko'p un va yog' sotib oldi.|Он накупил муки и масла.|3
食卓|しょくたく|dasturxon, ovqat stoli|обеденный стол|[食卓]で身をかがめないで。|Ovqat stolida bukchayib o'tirma.|Не наклоняйся над столом.|3
布|ぬの|mato|ткань|この[布]はなめらかである。|Bu mato silliq.|Эта ткань гладкая.|3
生|なま|xom|сырой|[生の]魚は私の口には合いません。|Xom baliq menga yoqmaydi.|Мне не по вкусу сырая рыба.|3
小麦|こむぎ|bug'doy|пшеница|カナダは良質の[小麦]を生産する。|Kanada sifatli bug'doy yetishtiradi.|Канада производит хорошую пшеницу.|3
化粧|けしょう|pardoz|макияж|こってり[化粧した]顔は異様である。|Quyuq pardozlangan yuz g'alati ko'rinadi.|Густо накрашенное лицо выглядит странно.|3
生地|きじ|gazlama; xamir|ткань; тесто|少女は[生地]の切れ端で人形を作った。|Qizcha gazlama parchasidan qo'g'irchoq yasadi.|Девушка сделала куклу из обрезков ткани.|3
食品|しょくひん|oziq-ovqat mahsuloti|продукты питания|彼は[食品]会社に就職した。|U oziq-ovqat kompaniyasiga ishga kirdi.|Он устроился на работу в продуктовую компанию.|3
冷める|さめる|sovimoq|остывать|料理が[冷めて]しまっています。|Ovqat sovib qoldi.|Пища остыла.|3
茹でる|ゆでる|qaynatmoq (suvda pishirmoq)|варить|卵を一つ[茹でて]よ。|Bitta tuxum qaynat.|Свари одно яйцо.|3
弁当|べんとう|bento, idishda olib yuriladigan ovqat|бэнто, обед с собой|私達は正午に[弁当]を食べた。|Tushda bento yedik.|Мы поели в обед.|3
冷やす|ひやす|sovutmoq|охлаждать|ワインをもっと[冷やし]たいんだ。|Vinoni yana sovutmoqchiman.|Я хочу еще сильнее охладить вино.|3
派手|はで|yarqiroq, ko'zga tashlanadigan|яркий, броский|このネクタイは[派手]すぎますよ。|Bu galstuk haddan tashqari yarqiroq.|Этот галстук слишком кричащий.|3
缶|かん|banka (temir)|банка (жестяная)|ビールをもう１[缶]いただけますか。|Yana bir banka pivo bering.|Можно мне еще баночку пива?|3
煮る|にる|qaynatib pishirmoq|варить, тушить|君に豆を[煮て]あげよう。|Senga loviya qaynatib beraman.|Я сварю тебе бобы.|3
衣料|いりょう|kiyim-kechak|одежда|その店ではくつと[衣料]が売られている。|O'sha do'konda poyabzal va kiyim sotiladi.|В этом магазине продаются обувь и одежда.|3
煮える|にえる|qaynab pishmoq|вариться|スープがなべでぐつぐつ[煮えている]。|Qozonda sho'rva biqirlab qaynayapti.|В кастрюльке булькает варящийся в ней суп.|3
地味|じみ|oddiy, ko'zga tashlanmaydigan|скромный, неброский|僕的にはもっと[地味]ってか渋い服が欲しいんですけどね。|Menga soddaroq kiyim kerak edi.|Мне больше по вкусу более простая, мужественная одежда.|3
温かい|あたたかい|iliq, issiq|тёплый|何か[温かい]飲み物がほしい。|Biror issiq ichimlik ichgim kelyapti.|Хочется попить чего-нибудь тёпленького.|3
帯|おび|belbog' (kimono)|пояс (кимоно)|彼女の着物と[帯]の取り合わせはおつだね。|Kimonosi bilan belbog'i chiroyli mos tushibdi.|Её кимоно и оби превосходно подходят друг другу, не так ли?|3
味わう|あじわう|tatib ko'rmoq, mazasini olmoq|пробовать на вкус|こんなおいしいスープを[味わった]ことがありますか。|Bunday mazali sho'rvani tatib ko'rganmisiz?|Вы пробовали когда-нибудь такой вкусный суп?|2
果実|かじつ|meva|плод, фрукт|[果実]は天日で乾燥させます。|Mevalar oftobda quritiladi.|Плоды сушат на солнце.|2
乾杯|かんぱい|qadah so'zi, "sog'liq uchun!"|тост, «за здоровье!»|あなたに[乾杯]！|Siz uchun!|За вас!|2
食器|しょっき|idish-tovoq|посуда|彼女は[食器]を洗うのを嫌がらなかった。|U idish yuvishdan og'rinmasdi.|Она не питала отвращения к мытью посуды.|2
縫う|ぬう|tikmoq|шить|彼女はドレスを[縫っている]。|U ko'ylak tikyapti.|Она шьёт платье.|2
水着|みずぎ|suzish kiyimi|купальник|私は新しい[水着]が気に入っている。|Yangi suzish kiyimim menga yoqadi.|Мне нравится мой новый купальник.|2
着替える|きがえる|kiyim almashtirmoq|переодеваться|私はもう[着替えました]。|Men allaqachon kiyimimni almashtirdim.|Я уже переоделся.|2
焦げる|こげる|kuymoq (ovqat)|подгорать|何かが[焦げてる]匂いがする。|Nimadir kuygan hid kelyapti.|Чем-то горелым пахнет.|2
緩い|ゆるい|bo'sh, keng|свободный, слабый|メグの靴は少し[緩い]。|Megning poyabzali biroz bo'sh.|Обувь Мэг немного велика.|2
お代わり|おかわり|yana bir porsiya|добавка|コーヒーの[おかわり]はいかがですか。|Yana qahva ichasizmi?|Не хотите ли еще чашечку кофе?|2
包丁|ほうちょう|oshxona pichog'i|кухонный нож|[包丁]で指を切りました。|Pichoqda barmog'imni kesib oldim.|Я порезал палец кухонным ножом.|2
フライパン|フライパン|tova|сковорода|私は[フライパン]で野菜を炒めた。|Sabzavotni tovada qovurdim.|Я пожарил овощи на сковороде.|2
ふわふわ|ふわふわ|mayin, momiq|пушистый, мягкий|雪は柔らかくて[ふわふわしてた]。|Qor yumshoq va momiq edi.|Снег был мягкий и пушистый.|2
瀬戸物|せともの|chinni idish|керамика, фарфор|この店は[瀬戸物]を売っている。|Bu do'konda chinni idish sotiladi.|В этом магазине продаётся фарфор.|2
扇子|せんす|yelpig'ich|веер|犬が腕時計と[扇子]を食った。|It qo'l soati bilan yelpig'ichni yeb qo'ydi.|Пёс сожрал наручные часы и веер.|2
制服|せいふく|forma, uniforma|форма (одежда)|私たちは[制服]を支給された。|Bizga forma berildi.|Нам выдали униформу.|1
沸騰|ふっとう|qaynash|кипение|彼女はやかんを[沸騰]させたまま台所を出た。|U choynakni qaynab turganicha qoldirib, oshxonadan chiqdi.|Она вышла из кухни с кипящим чайником.|1
真珠|しんじゅ|marvarid|жемчуг|[真珠]の収穫高は少なかった。|Marvarid kam yig'ildi.|Урожай жемчуга был невелик.|1
刃|は|tig', dam|лезвие|このナイフの[刃]はするどくてよく切れる。|Bu pichoqning tig'i o'tkir, yaxshi kesadi.|Лезвие этого ножа острое и режет хорошо.|1
主食|しゅしょく|asosiy yegulik|основная пища|日本では米が[主食]です。|Yaponiyada asosiy yegulik — guruch.|Рис является основным продуктом питания в Японии.|1
織物|おりもの|to'qilgan mato|тканые изделия|あの店には[織物]類が置いてありますか。|O'sha do'konda mato bormi?|В том магазине можно купить текстиль?|1
調理|ちょうり|ovqat tayyorlash|приготовление пищи|卵はどのように[調理]いたしましょうか。|Tuxumni qanday tayyorlab beray?|Как Вам приготовить яйца?|1
裏返し|うらがえし|teskari (ichi tashida)|наизнанку|シャツ、[裏返し]よ。|Ko'ylaging teskari-ku.|У тебя рубашка наизнанку.|1
研ぐ|とぐ|charxlamoq|точить|彼はナイフを[研いでいました]。|U pichoq charxlayotgan edi.|Он точил нож.|1
盛装|せいそう|yasanib-tusanish|нарядная одежда|彼女はパーティーに出かけるために[盛装]した。|U bazmga borish uchun yasandi.|Она принарядилась для похода на вечеринку.|1
昼飯|ひるめし|tushlik (so'zlashuvda)|обед (разг.)|僕たちは[昼飯]にピザとチキンをたらふく食べた。|Tushlikda pitsa va tovuqni to'yib yedik.|В обед мы досыта наелись пиццей и курицей.|1
覆面|ふくめん|niqob|маска|[覆面]をした男達が旅客を襲って金を奪った。|Niqobli erkaklar yo'lovchilarga hujum qilib, pulini oldi.|Люди в масках напали на пассажиров и отняли у них деньги.|1
被る|かぶる|kiymoq (boshga)|надевать (на голову)|学校に行くときは帽子を[被ります]。|Maktabga borganda shapka kiyaman.|В школу я хожу в шапке.|3
注ぐ|つぐ|quymoq|наливать|彼にビールを一杯[注いで]あげてください。|Unga bir stakan pivo quyib bering.|Налейте ему стакан пива.|3
衣服|いふく|kiyim|одежда|彼らは[衣服]をほとんど着用しない。|Ular deyarli kiyim kiymaydi.|Они почти не носят одежды.|3
食う|くう|yemoq (dag'al)|жрать, поглощать|大型車はガソリンを[食う]。|Katta mashina benzinni ko'p yeydi.|Большая машина жрёт бензин.|3
食糧|しょくりょう|oziq-ovqat zaxirasi|продовольствие|[食糧]が不足している。|Oziq-ovqat yetishmayapti.|Не хватает продовольствия.|3
鍋|なべ|qozon; qozonda pishgan taom|кастрюля; набэ|夏に[鍋]なんか食べたくない。|Yozda nabe yegim kelmaydi.|Летом не хочется есть набэ.|3
身なり|みなり|kiyinish, ust-bosh|внешний вид, одежда|こんな[身なり]で外出するのは気が引ける。|Bu ahvolda ko'chaga chiqishga uyalaman.|Мне неловко выходить в таком виде.|1
味付け|あじつけ|ta'm berish, ziravor solish|приправа, вкус (блюда)|この料理は[味付け]が濃い。|Bu ovqatga ziravor ko'p solingan.|Это блюдо сильно приправлено.|2
宴会|えんかい|ziyofat, bazm|банкет, застолье|会社の[宴会]に出る。|Kompaniya ziyofatiga boraman.|Иду на корпоративный банкет.|2
お盆|おぼん|patnis; Obon (ajdodlarni yodlash) bayrami|поднос; праздник Обон|[お盆]でお茶を運ぶ。|Patnisda choy tashiyman.|Несу чай на подносе.|2
帰す|かえす|(uyiga) qaytarib yubormoq|отпустить домой|子供たちを早く[帰した]。|Bolalarni erta uyiga jo'natdik.|Детей рано отпустили домой.|2
かぐ|かぐ|hidlamoq|нюхать|犬が靴のにおいを[かいで]いる。|It poyabzalni hidlayapti.|Собака нюхает обувь.|2
かじる|かじる|tishlamoq, kemirmoq|грызть, откусывать|りんごを[かじった]。|Olmani tishladim.|Я откусил яблоко.|2
歓迎会|かんげいかい|kutib olish ziyofati|приветственная вечеринка|新入社員の[歓迎会]を開く。|Yangi xodimlar uchun ziyofat beramiz.|Устраиваем вечеринку для новых сотрудников.|2
行列|ぎょうれつ|navbat, qator|очередь|店の前に[行列]ができている。|Do'kon oldida navbat turibdi.|Перед магазином очередь.|2
原産|げんさん|asl vatani (o'simlik)|происхождение (растений)|トマトは南米[原産]だ。|Pomidorning asl vatani Janubiy Amerika.|Томаты родом из Южной Америки.|2
こしょう|こしょう|murch|перец (молотый)|スープに[こしょう]を入れる。|Sho'rvaga murch solaman.|Добавляю в суп перец.|2
刺身|さしみ|sashimi, xom baliq|сасими|新鮮な[刺身]を食べた。|Yangi uzilgan baliqdan sashimi yedim.|Я поел свежего сасими.|3
さめる|さめる|sovimoq (ovqat)|остывать|スープが[さめない]うちにどうぞ。|Sho'rva sovumasidan iching.|Ешьте суп, пока не остыл.|2
塩辛い|しおからい|sho'r|солёный|この漬物は[塩辛い]。|Bu tuzlama juda sho'r.|Эти соленья слишком солёные.|2
しつこい|しつこい|yopishqoq, shilqim; (ta'mi) og'ir|назойливый; тяжёлый (о еде)|[しつこい]セールスの電話が来る。|Shilqim savdo qo'ng'iroqlari bo'ladi.|Звонят назойливые продавцы.|2
しゃぶる|しゃぶる|so'rmoq|сосать|赤ちゃんが指を[しゃぶって]いる。|Chaqaloq barmog'ini so'ryapti.|Малыш сосёт палец.|2
消化|しょうか|hazm qilish|переваривание|うどんは[消化]がいい。|Udon oson hazm bo'ladi.|Удон легко усваивается.|2
しょう油|しょうゆ|soya sousi|соевый соус|刺身に[しょう油]をつける。|Sashimini soya sousiga botiraman.|Макаю сасими в соевый соус.|3
しょっぱい|しょっぱい|sho'r (so'zlashuvda)|солёный (разг.)|このスープは[しょっぱい]。|Bu sho'rva sho'r ekan.|Этот суп пересолен.|2
新年会|しんねんかい|yangi yil ziyofati|новогодняя вечеринка|会社の[新年会]に出る。|Kompaniyaning yangi yil ziyofatiga boraman.|Иду на корпоративный новогодний вечер.|2
酢|す|sirka|уксус|サラダに[酢]をかける。|Salatga sirka quyaman.|Заправляю салат уксусом.|2
ぜいたく|ぜいたく|hashamat, isrof|роскошь|[ぜいたく]な食事をした。|To'kin ovqat yedik.|Мы роскошно поели.|2
送別会|そうべつかい|xayrlashuv ziyofati|прощальная вечеринка|課長の[送別会]を開いた。|Bo'lim boshlig'iga xayrlashuv ziyofati berdik.|Мы устроили прощальный вечер начальнику.|2
調味料|ちょうみりょう|ziravorlar|приправа|塩は基本の[調味料]だ。|Tuz asosiy ziravor.|Соль — основная приправа.|2
追加|ついか|qo'shimcha|дополнение|料理を[追加]で注文した。|Qo'shimcha ovqat buyurdim.|Я дозаказал блюда.|2
つまむ|つまむ|chimchilab olmoq|взять щепоткой|お菓子を[つまんで]食べた。|Shirinlikdan chimdib yedim.|Я взял и съел сладость.|2
天然|てんねん|tabiiy|природный, натуральный|[天然]の魚は高い。|Tabiiy sharoitdagi baliq qimmat.|Дикая рыба дорогая.|2
日本産|にほんさん|Yaponiyada yetishtirilgan (〜産: ...dan)|японского производства (о продуктах)|[日本産]の牛肉は高い。|Yapon mol go'shti qimmat.|Японская говядина дорогая.|2
保存料|ほぞんりょう|konservant|консервант|[保存料]の入っていない食品だ。|Konservantsiz mahsulot.|Продукт без консервантов.|2
飯|めし|ovqat (erkakcha, dag'al)|еда (грубовато)|[飯]を食いに行こう。|Yur, ovqat yeymiz.|Пошли поедим.|2
めまい|めまい|bosh aylanishi|головокружение|急に立つと[めまい]がする。|Birdan tursam, boshim aylanadi.|Когда резко встаю, кружится голова.|2
もたれる|もたれる|suyanmoq; oshqozonga og'ir botmoq|прислониться; лежать тяжестью|壁に[もたれて]立つ。|Devorga suyanib turaman.|Стою, прислонившись к стене.|2
湯飲み|ゆのみ|piyola (yaponcha choy uchun)|чашка для чая|[湯飲み]にお茶を入れる。|Piyolaga choy quyaman.|Наливаю чай в чашку.|2
酔い|よい|mastlik|опьянение|風に当たって[酔い]をさます。|Shabadada mastlikni tarqataman.|Трезвею на ветру.|2
洋食|ようしょく|yevropacha ovqat|европейская кухня|今夜は[洋食]にしよう。|Bugun yevropacha ovqat yeylik.|Сегодня вечером поедим европейское.|2
洋風|ようふう|yevropacha uslub|в западном стиле|[洋風]の家に住みたい。|Yevropacha uyda yashagim bor.|Хочу жить в доме западного стиля.|2
和風|わふう|yaponcha uslub|в японском стиле|[和風]のドレッシングが好きだ。|Yaponcha sousni yoqtiraman.|Люблю заправку в японском стиле.|2
酔っ払い|よっぱらい|mast odam|пьяница|駅に[酔っ払い]がいた。|Bekatda mast odam bor edi.|На станции был пьяный.|2
和食|わしょく|yapon taomi|японская кухня|朝は[和食]を食べる。|Ertalab yapon taomi yeyman.|По утрам ем японскую еду.|2
さます|さます|sovitmoq|остудить|お茶を少し[さまして]飲む。|Choyni bir oz sovitib ichaman.|Пью чай, немного остудив.|2
好き嫌い|すききらい|tanlab yeyish; yoqtirish-yoqtirmaslik|разборчивость (в еде), вкусы|[好き嫌い]しないで食べなさい。|Tanlamasdan ye.|Ешь, не привередничай.|2
酸っぱい|すっぱい|nordon|кислый|このレモンは[酸っぱい]。|Bu limon nordon.|Этот лимон кислый.|3
ご飯|ごはん|ovqat, guruch oshi|еда; варёный рис|[ご飯]を食べましょう。|Ovqatlanaylik.|Давайте поедим.|5
朝ご飯|あさごはん|nonushta|завтрак|[朝ご飯]はパンと卵です。|Nonushtaga non va tuxum.|На завтрак хлеб и яйца.|5
昼ご飯|ひるごはん|tushlik|обед|[昼ご飯]を一緒に食べる。|Tushlikni birga qilamiz.|Обедаем вместе.|5
晩ご飯|ばんごはん|kechki ovqat|ужин|[晩ご飯]は七時です。|Kechki ovqat yettida.|Ужин в семь.|5
夕飯|ゆうはん|kechki ovqat|ужин|母が[夕飯]を作る。|Onam kechki ovqat tayyorlaydi.|Мама готовит ужин.|5
食べ物|たべもの|yegulik, ovqat, taom|еда|好きな[食べ物]は何ですか。|Qaysi taomni yoqtirasiz?|Какая ваша любимая еда?|5
飲み物|のみもの|ichimlik|напиток|冷たい[飲み物]がほしい。|Muzdek ichimlik xohlayman.|Хочу холодный напиток.|5
お茶|おちゃ|choy|чай|熱い[お茶]を飲む。|Issiq choy ichaman.|Пью горячий чай.|5
紅茶|こうちゃ|qora choy|чёрный чай|[紅茶]に砂糖を入れる。|Qora choyga shakar solaman.|Кладу сахар в чёрный чай.|5
コーヒー|コーヒー|qahva, kofe|кофе|朝は[コーヒー]を飲む。|Ertalab qahva ichaman.|Утром пью кофе.|5
牛乳|ぎゅうにゅう|sut|молоко|[牛乳]は冷蔵庫にある。|Sut muzlatkichda.|Молоко в холодильнике.|5
お酒|おさけ|aroq, sake, spirtli ichimlik|спиртное, сакэ|父は[お酒]を飲まない。|Otam spirtli ichimlik ichmaydi.|Отец не пьёт спиртного.|5
水|みず|suv|вода|[水]を一杯ください。|Bir stakan suv bering.|Дайте стакан воды.|5
お湯|おゆ|issiq suv|горячая вода|[お湯]を沸かす。|Suv qaynataman.|Кипячу воду.|4
パン|パン|non|хлеб|[パン]にバターを塗る。|Nonga sariyog' surtaman.|Мажу хлеб маслом.|5
バター|バター|sariyog'|сливочное масло|[バター]を少し入れる。|Ozgina sariyog' solaman.|Добавляю немного масла.|5
卵|たまご|tuxum|яйцо|[卵]を三つ買った。|Uchta tuxum oldim.|Я купил три яйца.|5
肉|にく|go'sht|мясо|[肉]を焼いて食べる。|Go'shtni qovurib yeyman.|Ем жареное мясо.|5
牛肉|ぎゅうにく|mol go'shti|говядина|[牛肉]は少し高い。|Mol go'shti sal qimmat.|Говядина дороговата.|5
豚肉|ぶたにく|cho'chqa go'shti|свинина|私は[豚肉]を食べません。|Men cho'chqa go'shtini yemayman.|Я не ем свинину.|5
鶏肉|とりにく|tovuq go'shti|курятина|[鶏肉]でスープを作る。|Tovuq go'shtidan sho'rva pishiraman.|Варю суп из курицы.|5
魚|さかな|baliq|рыба|[魚]を焼きました。|Baliq pishirdim.|Я пожарил рыбу.|5
野菜|やさい|sabzavot|овощи|[野菜]をたくさん食べる。|Sabzavotni ko'p yeyman.|Ем много овощей.|5
果物|くだもの|meva|фрукты|[果物]の中でりんごが好きだ。|Mevalardan olmani yoqtiraman.|Из фруктов люблю яблоки.|5
砂糖|さとう|shakar|сахар|[砂糖]は入れないでください。|Shakar solmang.|Не кладите сахар.|5
塩|しお|tuz|соль|[塩]を取ってください。|Tuzni uzatib yuboring.|Передайте соль.|5
醤油|しょうゆ|soya sousi|соевый соус|魚に[醤油]をかける。|Baliqqa soya sousi quyaman.|Поливаю рыбу соевым соусом.|5
お菓子|おかし|shirinlik|сладости|子供に[お菓子]をあげる。|Bolaga shirinlik beraman.|Даю ребёнку сладости.|5
飴|あめ|konfet, qand|конфета, леденец|[飴]を一つ食べた。|Bitta konfet yedim.|Я съел одну конфету.|5
カレー|カレー|karri|карри|今日の昼は[カレー]だ。|Bugun tushlikka karri.|Сегодня на обед карри.|5
お弁当|おべんとう|tushlik qutisi, bento|бэнто, обед с собой|公園で[お弁当]を食べた。|Bog'da olib borgan tushligimizni yedik.|Мы съели бэнто в парке.|5
料理|りょうり|taom, pishirish, pazandalik|блюдо, готовка|日本[料理]が好きです。|Yapon taomlarini yoqtiraman.|Люблю японскую кухню.|5
服|ふく|kiyim|одежда|新しい[服]を買った。|Yangi kiyim oldim.|Я купил новую одежду.|5
洋服|ようふく|kiyim, yevropacha kiyim|(европейская) одежда|この[洋服]は安かった。|Bu kiyim arzon edi.|Эта одежда была дешёвой.|5
上着|うわぎ|kamzul, ustki kiyim|пиджак, верхняя одежда|暑いから[上着]を脱ぐ。|Issiq, kamzulimni yechaman.|Жарко, сниму пиджак.|5
シャツ|シャツ|ko'ylak|рубашка|白い[シャツ]を着る。|Oq ko'ylak kiyaman.|Надеваю белую рубашку.|5
ワイシャツ|ワイシャツ|oq ko'ylak, erkaklar ko'ylagi|мужская сорочка|父の[ワイシャツ]を洗う。|Otamning ko'ylagini yuvaman.|Стираю папину сорочку.|5
ズボン|ズボン|shim|брюки|この[ズボン]は長い。|Bu shim uzun.|Эти брюки длинные.|5
スカート|スカート|yubka|юбка|赤い[スカート]をはく。|Qizil yubka kiyaman.|Надеваю красную юбку.|5
セーター|セーター|sviter|свитер|寒いので[セーター]を着た。|Sovuq bo'lgani uchun sviter kiydim.|Было холодно, и я надел свитер.|5
コート|コート|palto|пальто|冬の[コート]は重い。|Qishki palto og'ir.|Зимнее пальто тяжёлое.|5
背広|せびろ|kostyum|мужской костюм|父は[背広]で会社へ行く。|Otam ishga kostyumda boradi.|Отец ходит на работу в костюме.|5
ネクタイ|ネクタイ|galstuk, bo'yinbog'|галстук|青い[ネクタイ]をする。|Ko'k galstuk taqaman.|Надеваю синий галстук.|5
靴|くつ|oyoq kiyim, tufli|обувь, туфли|[靴]を脱いでください。|Oyoq kiyimingizni yeching.|Снимите обувь.|5
靴下|くつした|paypoq|носки|[靴下]をはく。|Paypoq kiyaman.|Надеваю носки.|5
帽子|ぼうし|shapka, bosh kiyim, do'ppi|шапка, шляпа|外では[帽子]をかぶる。|Tashqarida shapka kiyaman.|На улице надеваю шапку.|5
眼鏡|めがね|ko'zoynak|очки|本を読む時、[眼鏡]をかける。|Kitob o'qiganda ko'zoynak taqaman.|Читаю в очках.|5
ハンカチ|ハンカチ|dastro'mol, ro'molcha|носовой платок|[ハンカチ]で手をふく。|Dastro'molga qo'limni artaman.|Вытираю руки платком.|5
ポケット|ポケット|cho'ntak|карман|鍵は[ポケット]の中です。|Kalit cho'ntakda.|Ключ в кармане.|5
ボタン|ボタン|tugma|кнопка; пуговица|この[ボタン]を押してください。|Shu tugmani bosing.|Нажмите эту кнопку.|5
味|あじ|ta'm, maza|вкус|このスープは[味]がいい。|Bu sho'rvaning ta'mi yaxshi.|У этого супа хороший вкус.|4
味噌|みそ|miso, soya pastasi|мисо|[味噌]でスープを作る。|Misodan sho'rva tayyorlayman.|Готовлю суп из мисо.|4
米|こめ|guruch|рис (крупа)|日本人は[米]をよく食べる。|Yaponlar guruchni ko'p yeydi.|Японцы часто едят рис.|4
ぶどう|ぶどう|uzum|виноград|[ぶどう]はとても甘い。|Uzum juda shirin.|Виноград очень сладкий.|4
ケーキ|ケーキ|tort, pirojniy|торт, пирожное|母と[ケーキ]を作った。|Onam bilan tort pishirdik.|Мы с мамой испекли торт.|4
サラダ|サラダ|salat|салат|野菜の[サラダ]を食べる。|Sabzavotli salat yeyman.|Ем овощной салат.|4
サンドイッチ|サンドイッチ|sendvich|сэндвич|昼は[サンドイッチ]にします。|Tushlikka sendvich yeyman.|На обед возьму сэндвич.|4
ステーキ|ステーキ|bifshteks|стейк|レストランで[ステーキ]を頼んだ。|Restoranda bifshteks buyurdim.|В ресторане я заказал стейк.|4
ハンバーグ|ハンバーグ|kotlet|котлета|子供は[ハンバーグ]が好きだ。|Bolalar kotletni yaxshi ko'radi.|Дети любят котлеты.|4
ジャム|ジャム|murabbo|варенье, джем|パンに[ジャム]をつける。|Nonga murabbo surtaman.|Мажу хлеб джемом.|4
アルコール|アルコール|spirt, alkogol|алкоголь|車を運転する日は[アルコール]を飲まない。|Mashina haydaydigan kuni spirtli ichimlik ichmayman.|Когда я за рулём, не пью алкоголь.|4
ごちそう|ごちそう|ziyofat, mazali taom|угощение, пир|母が[ごちそう]を作ってくれた。|Onam mazali taomlar tayyorladi.|Мама приготовила угощение.|4
食料品|しょくりょうひん|oziq-ovqat|продукты|スーパーで[食料品]を買う。|Supermarketdan oziq-ovqat olaman.|Покупаю продукты в супермаркете.|4
食事|しょくじ|ovqat, ovqatlanish|еда, приём пищи|家族で[食事]をする。|Oilaviy ovqatlanamiz.|Едим всей семьёй.|4
着物|きもの|kimono|кимоно|祭りの日に[着物]を着る。|Bayram kuni kimono kiyaman.|В день праздника надеваю кимоно.|4
下着|したぎ|ichki kiyim|нижнее бельё|旅行に[下着]を三枚持って行く。|Safarga uchta ichki kiyim olaman.|Беру в поездку три смены белья.|4
手袋|てぶくろ|qo'lqop|перчатки|寒いので[手袋]をする。|Sovuq, qo'lqop kiyaman.|Холодно, надеваю перчатки.|4
スーツ|スーツ|kostyum|костюм|面接に[スーツ]を着て行く。|Suhbatga kostyumda boraman.|На собеседование иду в костюме.|4
サンダル|サンダル|sandal, shippak|сандалии|夏は[サンダル]をはく。|Yozda sandal kiyaman.|Летом ношу сандалии.|4
指輪|ゆびわ|uzuk|кольцо|母に[指輪]をあげた。|Onamga uzuk sovg'a qildim.|Я подарил маме кольцо.|4
アクセサリー|アクセサリー|taqinchoq|украшение, аксессуар|姉は[アクセサリー]が好きだ。|Opam taqinchoqni yaxshi ko'radi.|Сестра любит украшения.|4
絹|きぬ|ipak|шёлк|この着物は[絹]です。|Bu kimono ipakdan.|Это кимоно из шёлка.|4
木綿|もめん|paxta (mato)|хлопок|[木綿]のシャツは涼しい。|Paxta ko'ylak salqin bo'ladi.|В хлопковой рубашке прохладно.|4
糸|いと|ip|нитка|赤い[糸]でボタンをつける。|Tugmani qizil ip bilan tikaman.|Пришиваю пуговицу красной ниткой.|4
りんご|りんご|olma|яблоко|[りんご]を二つ買った。|Ikkita olma oldim.|Я купил два яблока.|5
スープ|スープ|sho'rva|суп|熱い[スープ]を飲む。|Issiq sho'rva ichaman.|Ем горячий суп.|5
トマト|トマト|pomidor|помидор|[トマト]を切ってください。|Pomidorni to'g'rang.|Нарежьте помидоры.|5
# Joy va buyumlar
都市|とし|shahar|город|ニューヨークは巨大な[都市]だ。|Nyu-York ulkan shahar.|Нью-Йорк - огромный город.|3
地域|ちいき|hudud|район, регион|この[地域]は雨が続くでしょう。|Bu hududda yomg'ir davom etadi.|Дожди продолжатся в этой области.|3
街|まち|shahar, ko'cha|город, улица|きょうの午後、ぼくが[街]を案内してあげよう。|Bugun tushdan keyin senga shaharni ko'rsataman.|Давай я проведу тебя по городу сегодня днём.|3
辺り|あたり|atrof, tevarak|окрестности|この[辺り]には人家がない。|Bu atrofda uylar yo'q.|Здесь вокруг нет домов.|3
地方|ちほう|viloyat, o'lka|регион, провинция|日本のこの[地方]にもやっと春が来ました。|Yaponiyaning bu o'lkasiga ham nihoyat bahor keldi.|Наконец-то весна пришла и в эту часть Японии.|3
穴|あな|teshik, chuqur|дыра, яма|私達は地面に[穴]を掘った。|Yerda chuqur qazidik.|Мы вырыли в земле яму.|3
人込み|ひとごみ|olomon, tiqilinch|толпа|私は[人混み]の中で彼の姿をちらりと見た。|Olomon ichida uni bir ko'rib qoldim.|Я мельком заметил его в толпе.|3
都会|とかい|katta shahar|большой город|私は[都会]の騒音に慣れていない。|Shahar shovqiniga ko'nikmaganman.|Я не привык к городскому шуму.|3
周囲|しゅうい|atrof|окружение, окрестности|[周囲]の丘がその町を守った。|Atrofdagi tepaliklar shaharni himoya qildi.|Город защищали окружавшие его холмы.|3
籠|かご|savat|корзина|[籠]の中のリンゴの数を数えなさい。|Savatdagi olmalarni sanang.|Сосчитай яблоки в корзине.|3
物音|ものおと|shovqin, tovush|шум, звук|図書館では[物音]を立ててはいけない。|Kutubxonada shovqin qilish mumkin emas.|В библиотеке нельзя шуметь.|3
玉|たま|shar, soqqa|шар|ガリレオは二つの鉄の[玉]を塔のてっぺんから落とした。|Galiley minora tepasidan ikkita temir shar tashladi.|Галилео сбросил с вершины башни два железных шара.|3
中心|ちゅうしん|markaz|центр|その店は町の[中心]にあるそうですね。|O'sha do'kon shahar markazida ekan-a.|Говорят, этот магазин находится в центре города.|3
範囲|はんい|doira, ko'lam|диапазон, рамки|その問題は私の理解の[範囲]を越えている。|Bu masala mening tushuncham doirasidan tashqarida.|Этот вопрос выходит за рамки моего понимания.|3
袋|ふくろ|qop, xalta|мешок, пакет|彼はその[袋]を運ばなければならなかった。|U o'sha qopni ko'tarishi kerak edi.|Он должен был нести свою сумку.|3
針|はり|igna, mil|игла, стрелка|彼女は時計の[針]を１０分進ませた。|U soat milini 10 daqiqa oldinga surdi.|Она передвинула стрелки часов на десять минут вперед.|3
位置|いち|joylashuv|положение|彼の事務所は町の中心部に[位置]している。|Uning ofisi shahar markazida joylashgan.|Его офис находится в центре города.|3
表面|ひょうめん|sirt, yuza|поверхность|突然の風で池の[表面]が波立った。|To'satdan turgan shamoldan hovuz yuzi mavjlandi.|Поверхность пруда пошла волнами от внезапного ветра.|3
棒|ぼう|tayoq, xoda|палка, прут|彼は素手で鉄の[棒]を曲げられる。|U temir xodani yalang qo'li bilan buka oladi.|Он может голыми руками согнуть железный прут.|3
左右|さゆう|chap va o'ng|лево и право|彼は[左右]を見回した。|U chapu o'ngga qaradi.|Он огляделся по сторонам.|3
底|そこ|tub|дно|彼は奈落の[底]に落ちた。|U tubsiz jarga quladi.|Он упал в бездну.|3
入場|にゅうじょう|kirish (joyga)|вход|子どもは[入場]お断りです。|Bolalarning kirishi mumkin emas.|Детям вход воспрещён.|3
地区|ちく|tuman, hudud|район, округ|その[地区]には猟鳥が多い。|O'sha hududda ovlanadigan qushlar ko'p.|В этом районе много пернатой дичи.|3
中央|ちゅうおう|markaz, o'rta|центр|公園の[中央]に池がある。|Bog' o'rtasida hovuz bor.|В центре парка есть пруд.|3
幅|はば|kenglik, en|ширина|北海道の道路は[幅]が広い。|Xokkaydo yo'llari keng.|Улицы на Хоккайдо широкие.|3
跡|あと|iz, qoldiq|след, остатки|ここは城の[跡]です。|Bu yer — qal'a xarobasi.|Это развалины замка.|3
平ら|たいら|tekis, yassi|плоский, ровный|昔、地球は[平ら]なものだと考えられていた。|Qadimda Yer yassi deb o'ylangan.|В древности считалось, что Земля плоская.|3
向かい|むかい|ro'para|напротив|両親はうちの[向かい]に住んでいる。|Ota-onam uyimiz ro'parasida yashaydi.|Наши родители живут напротив нас.|3
縁|ふち|chet, qirra|край|彼らは水瓶を[縁]まで一杯にした。|Ular ko'zani labigacha to'ldirdi.|Они наполнили кувшины до краёв.|3
鐘|かね|qo'ng'iroq (cherkov)|колокол|教会の[鐘]が鳴っている。|Cherkov qo'ng'irog'i chalinyapti.|Звенят церковные колокола.|3
包み|つつみ|o'ram, tugun|свёрток|[包み]を開けて下さい。|Mana bu o'ramni oching.|Откройте пакет, пожалуйста.|3
地下|ちか|yer osti|подземный|彼は今[地下]に眠っている。|U endi yer ostida mangu uyquda.|Теперь он покоится в могиле.|3
境|さかい|chegara|граница|隣の家との[境]を示す柵がある。|Qo'shni uy bilan chegarani bildiruvchi panjara bor.|Есть забор, который обозначает границу между нашим домом и соседним.|3
容器|ようき|idish|сосуд, контейнер|[容器]を見ずに中身を見よ。|Idishiga emas, ichidagiga qara.|Не судите о книге по обложке.|3
束|たば|bog'lam|связка, пучок|彼は古い手紙を[束]にした。|U eski xatlarni bog'lam qilib bog'ladi.|Он связал старые письма в пачку.|3
四角|しかく|to'rtburchak|квадрат, четырёхугольник|箱の形は普通[四角]です。|Quti odatda to'rtburchak bo'ladi.|Обычно коробки - четырёхугольной формы.|3
広さ|ひろさ|kenglik, maydon|простор, площадь|彼の部屋は私の部屋の倍の[広さ]だ。|Uning xonasi menikidan ikki baravar keng.|Его комната вдвое больше моей.|2
蓋|ふた|qopqoq|крышка|[蓋]が開けられないんです。|Qopqog'ini ocholmayapman.|Крышка не открывается.|2
足跡|あしあと|oyoq izi|след (ноги)|我々は砂の上に[足跡]を見つけた。|Biz qumda oyoq izlarini topdik.|Мы обнаружили следы на песке.|2
上下|じょうげ|yuqori va past, ko'tarilib-tushish|верх и низ; колебание|人間の体温は37度付近で[上下して]いる。|Inson harorati 37 daraja atrofida o'zgarib turadi.|Температура человеческого тела колеблется около 37 градусов Цельсия.|2
空中|くうちゅう|havoda|в воздухе|ダチョウは[空中]を飛ばない。|Tuyaqush havoda uchmaydi.|Страусы не летают.|2
先頭|せんとう|bosh, old qism|голова (очереди), впереди|彼女が列の[先頭]です。|U navbatning boshida.|Она первая в очереди.|2
沿い|ぞい|...bo'ylab|вдоль|彼は海岸[沿い]に歩いた。|U dengiz qirg'og'i bo'ylab yurdi.|Он шёл вдоль берега.|2
破片|はへん|siniq, parcha|осколок|鏡の[破片]が床に散乱していた。|Polda oyna siniqlari sochilib yotardi.|Осколки зеркала были разбросаны на полу.|2
待合室|まちあいしつ|kutish zali|зал ожидания|彼は[待合室]に座っています。|U kutish zalida o'tiribdi.|Он сидит в зале ожидания.|2
隔てる|へだてる|ajratib turmoq|отделять|日本海は日本とアジア大陸を[隔てている]。|Yaponiya dengizi Yaponiyani Osiyodan ajratib turadi.|Японское море отделяет Японию от Азиатского континента.|2
通路|つうろ|o'tish yo'li, yo'lak|проход|２番[通路]です。|Ikkinchi yo'lakda.|Второй проход.|2
斜め|ななめ|qiya, qiyshiq|наклонный, косой|彼は帽子を[斜め]にかぶっていた。|U shlyapasini qiyshiq kiygan edi.|Он носил шляпу набекрень.|2
点々|てんてん|nuqtalar, u yer-bu yerda|точки, тут и там|地図上のこの[点々]は何を表しているのですか。|Xaritadagi bu nuqtalar nimani bildiradi?|Что означают эти точки на карте?|2
東西|とうざい|sharq va g'arb|восток и запад|この国では[東西]の文化が交じり合っている。|Bu mamlakatda Sharq va G'arb madaniyati aralashgan.|В этой стране смешаны культуры Востока и Запада.|2
円周|えんしゅう|aylana uzunligi|окружность|[円周]から直径を求めることは可能ですか？|Aylana uzunligidan diametrni topsa bo'ladimi?|Возможно ли определить диаметр исходя из окружности?|2
粉々|こなごな|chil-parchin|вдребезги|彼女は金づちで鏡を[粉々]にしました。|U ko'zguni bolg'a bilan chil-chil sindirdi.|Она разбила зеркало на мелкие куски молотком.|1
手元|てもと|qo'l ostida|под рукой|その辞書を[手元]に置いておきなさい。|O'sha lug'atni qo'l ostingda saqla.|Держи словарь под рукой.|1
地元|じもと|mahalliy joy, tug'ilgan yer|местный, родные места|[地元の]チームは勝った。|Mahalliy jamoa yutdi.|Победила местная команда.|1
面する|めんする|...ga qaragan bo'lmoq|выходить на, быть обращённым к|日本は東は太平洋に[面する]。|Yaponiya sharqda Tinch okeaniga qaragan.|С востока Японию омывает Тихий океан.|1
遠方|えんぽう|olis joy|даль|[遠方]に街が見えた。|Olisda shahar ko'rindi.|Вдали виднелся город.|1
背後|はいご|orqa tomon|за спиной, задний план|殺人事件の[背後]に潜むミステリーを解き明かせ。|Qotillik ortidagi sirni oching.|Раскройте тайну, стоящую за этим убийством.|1
上空|じょうくう|osmon, yuqorida|в небе над|私たちは太平洋の[上空]を飛んでいます。|Biz Tinch okeani uzra uchyapmiz.|Мы пролетаем над Тихим океаном.|1
内部|ないぶ|ichki qism|внутренняя часть|この図解は地球の深い[内部]を示している。|Bu rasm Yerning chuqur ichki qismini ko'rsatadi.|На схеме показаны недра Земли.|1
空間|くうかん|bo'shliq, fazo|пространство|光の波は[空間]や様々な種類の物質の中を通って進む。|Yorug'lik to'lqini fazo va turli moddalar orqali o'tadi.|Световые волны проходят сквозь пространство и всевозможные виды материи.|1
人影|ひとかげ|odam sharpasi|силуэт человека|暗闇の中に[人影]が見えた。|Qorong'ida odam sharpasi ko'rindi.|Во мраке показалась чья-то фигура.|1
取り巻く|とりまく|qurshamoq|окружать|老年は死に[取り巻かれている]島である。|Qarilik — o'lim qurshagan orol.|Старость — это остров, окружённый смертью.|1
手近|てぢか|yaqin, qo'l yetadigan|близкий, под рукой|私はいつも[手近に]辞書を置いている。|Men lug'atni doim yonimda saqlayman.|Я всегда держу словарь под рукой.|1
真下|ました|naq tagida|прямо под|私の部屋はこの[真下]です。|Xonam shuning naq tagida.|Моя комната прямо внизу.|1
丈|たけ|uzunlik, bo'y (kiyim)|длина (одежды)|[丈]の長いコートは、ほとんどくるぶしまで届いていた。|Uzun palto deyarli to'pig'igacha tushib turardi.|Длинное пальто доходило почти до щиколоток.|1
面|めん|yuz, tomon|лицо, сторона|二人の男が[面]と向かい合った。|Ikki erkak yuzma-yuz turdi.|Двое мужчин стояли лицом к лицу.|3
方向|ほうこう|yo'nalish|направление|チーズの棚はどちらの[方向]にありますか。|Pishloq tokchasi qaysi tomonda?|В какой стороне полка с сыром?|3
列|れつ|qator, navbat|ряд, очередь|彼は少女たちを３[列]に分けた。|U qizlarni uch qatorga bo'ldi.|Он разделил девочек на три ряда.|3
一面|いちめん|butun yuza; bir tomoni|вся поверхность; один аспект|地面は[一面]の雪に覆われていた。|Yerni boshdan-oyoq qor qoplagan edi.|Вся земля была покрыта снегом.|1
紐|ひも|ip, bog'ich|верёвка, шнурок|彼女は洗濯物を[紐]にかけた。|U kirni arqonga osdi.|Она повесила бельё на верёвку.|3
場|ば|joy, sharoit|место, обстановка|このネクタイはこのような[場]にふさわしくありません。|Bu galstuk bunday joyga mos emas.|Этот галстук не подходит к такой обстановке.|3
端|はし|chet, uch|край, конец|こっちの[端]を持っててくれる？|Bu uchidan ushlab tura olasanmi?|Подержишь за этот конец?|3
家|いえ|uy|дом|[家]に帰ります。|Uyga qaytaman.|Иду домой.|5
部屋|へや|xona|комната|私の[部屋]は二階です。|Xonam ikkinchi qavatda.|Моя комната на втором этаже.|5
台所|だいどころ|oshxona|кухня|[台所]で料理をする。|Oshxonada ovqat qilaman.|Готовлю на кухне.|5
玄関|げんかん|dahliz, kirish eshigi|прихожая, вход|[玄関]で靴を脱ぐ。|Dahlizda oyoq kiyimni yechaman.|Снимаю обувь в прихожей.|5
階段|かいだん|zina, zinapoya|лестница|[階段]を上がってください。|Zinadan chiqing.|Поднимитесь по лестнице.|5
廊下|ろうか|yo'lak, koridor|коридор|[廊下]を走らないで。|Yo'lakda yugurma.|Не бегай в коридоре.|5
窓|まど|deraza|окно|[窓]を開けてください。|Derazani oching.|Откройте окно.|5
戸|と|eshik|дверь (раздвижная)|[戸]を閉めました。|Eshikni yopdim.|Я закрыл дверь.|5
ドア|ドア|eshik|дверь|[ドア]の前に犬がいる。|Eshik oldida it bor.|Перед дверью собака.|5
門|もん|darvoza|ворота|学校の[門]は八時に開く。|Maktab darvozasi sakkizda ochiladi.|Школьные ворота открываются в восемь.|5
庭|にわ|hovli, bog'|сад, двор|[庭]に花を植えた。|Hovliga gul ekdim.|Я посадил цветы в саду.|5
トイレ|トイレ|hojatxona|туалет|[トイレ]はどこですか。|Hojatxona qayerda?|Где туалет?|5
お手洗い|おてあらい|hojatxona|туалет (вежл.)|[お手洗い]をお借りします。|Hojatxonangizdan foydalansam.|Можно воспользоваться туалетом?|5
お風呂|おふろ|vanna, hammom|ванна|[お風呂]に入ってから寝る。|Vannaga tushib, keyin uxlayman.|Принимаю ванну и ложусь спать.|5
シャワー|シャワー|dush|душ|朝、[シャワー]を浴びる。|Ertalab dush qabul qilaman.|Утром принимаю душ.|5
プール|プール|basseyn, suzish havzasi|бассейн|[プール]で泳いだ。|Basseynda suzdim.|Я плавал в бассейне.|5
学校|がっこう|maktab|школа|[学校]は家から近い。|Maktab uyga yaqin.|Школа недалеко от дома.|5
病院|びょういん|kasalxona, shifoxona|больница|風邪で[病院]へ行った。|Shamollab shifoxonaga bordim.|Я ходил в больницу с простудой.|5
銀行|ぎんこう|bank|банк|[銀行]でお金を下ろす。|Bankdan pul olaman.|Снимаю деньги в банке.|5
郵便局|ゆうびんきょく|pochta|почта|[郵便局]で切手を買う。|Pochtadan marka olaman.|Покупаю марки на почте.|5
図書館|としょかん|kutubxona|библиотека|[図書館]で本を借りる。|Kutubxonadan kitob olaman.|Беру книги в библиотеке.|5
映画館|えいがかん|kinoteatr|кинотеатр|駅前に[映画館]がある。|Bekat oldida kinoteatr bor.|Перед станцией есть кинотеатр.|5
大使館|たいしかん|elchixona|посольство|[大使館]でビザを取る。|Elchixonadan viza olaman.|Получаю визу в посольстве.|5
交番|こうばん|politsiya posti|полицейский пост|[交番]で道を聞いた。|Politsiya postidan yo'l so'radim.|Я спросил дорогу на полицейском посту.|5
公園|こうえん|bog', istirohat bog'i, park|парк|[公園]を散歩する。|Bog'da sayr qilaman.|Гуляю в парке.|5
店|みせ|do'kon|магазин|この[店]は安い。|Bu do'kon arzon.|Этот магазин дешёвый.|5
デパート|デパート|univermag, savdo markazi|универмаг|[デパート]で靴を買った。|Univermagdan tufli oldim.|Я купил туфли в универмаге.|5
八百屋|やおや|sabzavot do'koni|овощная лавка|[八百屋]でトマトを買う。|Sabzavot do'konidan pomidor olaman.|Покупаю помидоры в овощной лавке.|5
レストラン|レストラン|restoran|ресторан|[レストラン]で食事する。|Restoranda ovqatlanaman.|Ем в ресторане.|5
喫茶店|きっさてん|kafe, choyxona|кафе|[喫茶店]で友達と話す。|Kafeda do'stim bilan suhbatlashaman.|Болтаю с другом в кафе.|5
食堂|しょくどう|oshxona|столовая|学校の[食堂]は安い。|Maktab oshxonasi arzon.|Школьная столовая дешёвая.|5
ホテル|ホテル|mehmonxona|гостиница|駅の近くの[ホテル]に泊まる。|Bekat yaqinidagi mehmonxonada turaman.|Остановлюсь в гостинице у станции.|5
アパート|アパート|kvartira, ko'p qavatli uy|квартира, многоквартирный дом|[アパート]の三階に住んでいる。|Ko'p qavatli uyning uchinchi qavatida yashayman.|Живу на третьем этаже.|5
建物|たてもの|bino, imorat|здание|あの高い[建物]は何ですか。|Anavi baland bino nima?|Что это за высокое здание?|5
町|まち|shahar, shaharcha|город, городок|静かな[町]に住んでいる。|Tinch shaharchada yashayman.|Живу в тихом городке.|5
村|むら|qishloq|деревня|祖父の[村]は山の中だ。|Bobomning qishlog'i tog'da.|Деревня дедушки в горах.|5
国|くに|mamlakat, davlat|страна|どの[国]から来ましたか。|Qaysi mamlakatdan keldingiz?|Из какой вы страны?|5
外国|がいこく|chet el, xorij|заграница|[外国]で働きたい。|Chet elda ishlamoqchiman.|Хочу работать за границей.|5
所|ところ|joy|место|静かな[所]で勉強する。|Tinch joyda dars qilaman.|Занимаюсь в тихом месте.|5
入口|いりぐち|kirish joyi, kirish|вход|[入口]で待っています。|Kirish joyida kutaman.|Жду у входа.|5
出口|でぐち|chiqish joyi, chiqish|выход|[出口]はどちらですか。|Chiqish qaysi tomonda?|Где выход?|5
上|うえ|ust, tepa, yuqori|верх, на|机の[上]に本がある。|Stol ustida kitob bor.|На столе книга.|5
下|した|past, ost, tag|низ, под|椅子の[下]に猫がいる。|Stul tagida mushuk bor.|Под стулом кошка.|5
中|なか|ichi, ichida; o'rta|внутри|箱の[中]に何がありますか。|Quti ichida nima bor?|Что в коробке?|5
外|そと|tashqari|снаружи, улица|[外]は寒いです。|Tashqari sovuq.|На улице холодно.|5
後ろ|うしろ|orqa, orqasida|сзади, позади|私の[後ろ]に座った。|Orqamga o'tirdi.|Он сел позади меня.|5
右|みぎ|o'ng|право|次の角を[右]に曲がる。|Keyingi burchakdan o'ngga burilaman.|На следующем углу поверну направо.|5
左|ひだり|chap|лево|[左]の手で書く。|Chap qo'lda yozaman.|Пишу левой рукой.|5
隣|となり|qo'shni, yonidagi|рядом; сосед|[隣]の家に犬がいる。|Qo'shni uyda it bor.|У соседей есть собака.|5
横|よこ|yon; eni|бок, сбоку|本棚の[横]に机を置く。|Kitob javoni yoniga stol qo'yaman.|Ставлю стол сбоку от полки.|5
辺|へん|atrof, shu yaqin|окрестность, край|この[辺]に銀行はありますか。|Shu atrofda bank bormi?|Здесь поблизости есть банк?|5
そば|そば|yon, yaqin|рядом, возле|駅の[そば]に住んでいる。|Bekat yonida yashayman.|Живу возле станции.|5
向こう|むこう|narigi tomon|та сторона|川の[向こう]に山が見える。|Daryoning narigi tomonida tog' ko'rinadi.|За рекой видна гора.|5
東|ひがし|sharq|восток|日は[東]から出る。|Quyosh sharqdan chiqadi.|Солнце встаёт на востоке.|5
西|にし|g'arb|запад|日は[西]に沈む。|Quyosh g'arbga botadi.|Солнце садится на западе.|5
南|みなみ|janub|юг|[南]の島へ行きたい。|Janubiy orolga borgim keladi.|Хочу на южный остров.|5
北|きた|shimol|север|[北]の町は寒い。|Shimoldagi shahar sovuq.|В северном городе холодно.|5
机|つくえ|parta, yozuv stoli|письменный стол|[机]で宿題をする。|Yozuv stolida vazifa qilaman.|Делаю уроки за столом.|5
椅子|いす|stul, kursi|стул|この[椅子]は軽い。|Bu stul yengil.|Этот стул лёгкий.|5
テーブル|テーブル|stol|стол|[テーブル]に皿を並べる。|Stolga likoplarni teraman.|Расставляю тарелки на столе.|5
ベッド|ベッド|karavot, krovat|кровать|[ベッド]で寝る。|Karavotda uxlayman.|Сплю на кровати.|5
本棚|ほんだな|kitob javoni|книжная полка|[本棚]に辞書がある。|Kitob javonida lug'at bor.|На полке есть словарь.|5
冷蔵庫|れいぞうこ|muzlatkich, sovutkich|холодильник|[冷蔵庫]に水を入れる。|Muzlatkichga suv qo'yaman.|Ставлю воду в холодильник.|5
ストーブ|ストーブ|pechka, isitgich|печка, обогреватель|寒いから[ストーブ]をつける。|Sovuq, isitgichni yoqaman.|Холодно, включаю обогреватель.|5
箱|はこ|quti|коробка|大きい[箱]を開けた。|Katta qutini ochdim.|Я открыл большую коробку.|5
鍵|かぎ|kalit; qulf|ключ; замок|[鍵]をなくしました。|Kalitni yo'qotdim.|Я потерял ключ.|5
傘|かさ|soyabon, zontik|зонт|[傘]を持って行く。|Soyabon olib ketaman.|Беру с собой зонт.|5
かばん|かばん|sumka|сумка|[かばん]に本を入れる。|Sumkaga kitob solaman.|Кладу книгу в сумку.|5
財布|さいふ|hamyon|кошелёк|[財布]を忘れた。|Hamyonimni unutibman.|Я забыл кошелёк.|5
時計|とけい|soat (asbob)|часы|この[時計]は五分早い。|Bu soat besh daqiqa oldinda.|Эти часы спешат на пять минут.|5
花瓶|かびん|guldon|ваза|[花瓶]に花を入れる。|Guldonga gul solaman.|Ставлю цветы в вазу.|5
灰皿|はいざら|kuldon|пепельница|[灰皿]はありますか。|Kuldon bormi?|Есть пепельница?|5
カレンダー|カレンダー|kalendar, taqvim|календарь|[カレンダー]に予定を書く。|Taqvimga rejani yozaman.|Записываю планы в календарь.|5
コップ|コップ|stakan|стакан|[コップ]で水を飲む。|Stakanda suv ichaman.|Пью воду из стакана.|5
カップ|カップ|finjon, kosa, chashka|чашка|[カップ]にお茶を入れる。|Finjonga choy quyaman.|Наливаю чай в чашку.|5
茶碗|ちゃわん|piyola, kosa|чашка для риса|[茶碗]にご飯を入れる。|Kosaga guruch solaman.|Кладу рис в чашку.|5
お皿|おさら|likop, tarelka|тарелка|[お皿]を洗ってください。|Likoplarni yuving.|Помойте тарелки.|5
箸|はし|tayoqcha, yog'och cho'p (ovqat uchun)|палочки для еды|[箸]で食べます。|Tayoqcha bilan yeyman.|Ем палочками.|5
スプーン|スプーン|qoshiq|ложка|[スプーン]でスープを飲む。|Sho'rvani qoshiqda ichaman.|Ем суп ложкой.|5
フォーク|フォーク|sanchqi, vilka|вилка|[フォーク]を使って食べる。|Sanchqi bilan yeyman.|Ем вилкой.|5
ナイフ|ナイフ|pichoq|нож|[ナイフ]でパンを切る。|Pichoq bilan non kesaman.|Режу хлеб ножом.|5
石鹸|せっけん|sovun|мыло|[石鹸]で手を洗う。|Qo'lni sovun bilan yuvaman.|Мою руки с мылом.|5
マッチ|マッチ|gugurt|спички|[マッチ]で火をつける。|Gugurt bilan olov yoqaman.|Зажигаю огонь спичкой.|5
たばこ|たばこ|sigaret, tamaki|сигарета, табак|ここで[たばこ]を吸わないで。|Bu yerda chekma.|Не кури здесь.|5
ポスト|ポスト|pochta qutisi|почтовый ящик|手紙を[ポスト]に入れる。|Xatni pochta qutisiga tashlayman.|Бросаю письмо в почтовый ящик.|5
切手|きって|marka (pochta)|почтовая марка|[切手]を三枚ください。|Uchta marka bering.|Дайте три марки.|5
封筒|ふうとう|konvert|конверт|手紙を[封筒]に入れた。|Xatni konvertga soldim.|Я положил письмо в конверт.|5
紙|かみ|qog'oz|бумага|[紙]に名前を書く。|Qog'ozga ism yozaman.|Пишу имя на бумаге.|5
物|もの|narsa, buyum|вещь|大切な[物]をなくした。|Qadrli narsamni yo'qotdim.|Я потерял важную вещь.|5
お宅|おたく|uyingiz|(ваш) дом|先生の[お宅]はどちらですか。|Ustoz, uyingiz qayerda?|Где вы живёте, учитель?|4
屋上|おくじょう|tom, uy tomi|крыша|[屋上]から海が見える。|Tomdan dengiz ko'rinadi.|С крыши видно море.|4
壁|かべ|devor|стена|[壁]に絵を掛ける。|Devorga rasm ilaman.|Вешаю картину на стену.|4
畳|たたみ|tatami, bo'yra|татами|[畳]の部屋で寝る。|Tatamili xonada uxlayman.|Сплю в комнате с татами.|4
押し入れ|おしいれ|devor shkafi|стенной шкаф|布団を[押し入れ]に入れる。|Ko'rpani devor shkafiga solaman.|Убираю футон в стенной шкаф.|4
引き出し|ひきだし|tortma, yashik|выдвижной ящик|鍵は[引き出し]にある。|Kalit tortmada.|Ключ в ящике стола.|4
棚|たな|tokcha, javon|полка|[棚]から箱を取る。|Tokchadan quti olaman.|Беру коробку с полки.|4
カーテン|カーテン|parda|занавеска|朝、[カーテン]を開ける。|Ertalab pardani ochaman.|Утром раздвигаю шторы.|4
鏡|かがみ|ko'zgu, oyna|зеркало|[鏡]を見て髪を直す。|Oynaga qarab sochimni tuzataman.|Поправляю волосы перед зеркалом.|4
布団|ふとん|ko'rpa, to'shak|футон, одеяло|[布団]で寝る。|To'shakda uxlayman.|Сплю на футоне.|4
電灯|でんとう|elektr chiroq|электрическая лампа|部屋の[電灯]が消えた。|Xonaning chirog'i o'chdi.|В комнате погас свет.|4
ガラス|ガラス|shisha, oyna|стекло|[ガラス]の皿が割れた。|Shisha likop sindi.|Разбилась стеклянная тарелка.|4
おもちゃ|おもちゃ|o'yinchoq|игрушка|子供が[おもちゃ]で遊ぶ。|Bola o'yinchoq o'ynaydi.|Ребёнок играет с игрушкой.|4
人形|にんぎょう|qo'g'irchoq|кукла|妹は[人形]が大好きだ。|Singlim qo'g'irchoqni juda yaxshi ko'radi.|Сестра обожает кукол.|4
道具|どうぐ|asbob, qurol|инструмент, утварь|料理の[道具]を買う。|Oshxona anjomlarini olaman.|Покупаю кухонную утварь.|4
品物|しなもの|mol, buyum|товар, вещь|この店は[品物]が多い。|Bu do'konda mol ko'p.|В этом магазине много товаров.|4
忘れ物|わすれもの|unutilgan narsa|забытая вещь|電車に[忘れ物]をした。|Poyezdda narsamni unutib qoldirdim.|Я забыл вещь в поезде.|4
スーツケース|スーツケース|chamadon, jomadon|чемодан|[スーツケース]に服を入れる。|Jomadonga kiyim solaman.|Кладу одежду в чемодан.|4
ごみ|ごみ|axlat, chiqindi|мусор|[ごみ]を捨てる。|Axlatni tashlayman.|Выбрасываю мусор.|4
床屋|とこや|sartaroshxona, sartarosh|парикмахерская|[床屋]で髪を切った。|Sartaroshxonada soch oldirdim.|Я подстригся в парикмахерской.|4
旅館|りょかん|yaponcha mehmonxona|японская гостиница|古い[旅館]に泊まった。|Qadimiy yaponcha mehmonxonada tunadik.|Мы остановились в старом рёкане.|4
美術館|びじゅつかん|san'at muzeyi|художественный музей|[美術館]で絵を見る。|San'at muzeyida rasm ko'raman.|Смотрю картины в музее.|4
動物園|どうぶつえん|hayvonot bog'i|зоопарк|子供と[動物園]へ行く。|Bolam bilan hayvonot bog'iga boraman.|Иду с ребёнком в зоопарк.|4
教会|きょうかい|cherkov|церковь|日曜日に[教会]へ行く。|Yakshanba kuni cherkovga boraman.|В воскресенье хожу в церковь.|4
寺|てら|ibodatxona (buddaviylik)|буддийский храм|京都には[寺]が多い。|Kiotoda ibodatxona ko'p.|В Киото много храмов.|4
神社|じんじゃ|sinto ibodatxonasi|синтоистский храм|正月に[神社]へ行く。|Yangi yilda sinto ibodatxonasiga boraman.|На Новый год хожу в святилище.|4
会場|かいじょう|yig'ilish joyi, zal|место проведения, зал|パーティーの[会場]はどこですか。|Bazm qayerda bo'ladi?|Где проходит вечеринка?|4
受付|うけつけ|qabulxona|приёмная, регистратура|[受付]で名前を言う。|Qabulxonada ismimni aytaman.|Называю имя в регистратуре.|4
売り場|うりば|savdo bo'limi, rasta|отдел магазина|靴の[売り場]は三階です。|Oyoq kiyim bo'limi uchinchi qavatda.|Отдел обуви на третьем этаже.|4
スーパー|スーパー|supermarket|супермаркет|[スーパー]で卵を買った。|Supermarketdan tuxum oldim.|Я купил яйца в супермаркете.|4
ビル|ビル|bino, ko'p qavatli bino|здание, высотка|会社はあの[ビル]の中です。|Kompaniya anavi binoda.|Фирма в том здании.|4
場所|ばしょ|joy, o'rin|место|会う[場所]を決めよう。|Uchrashadigan joyni kelishaylik.|Давай решим, где встретимся.|4
住所|じゅうしょ|manzil|адрес|[住所]を教えてください。|Manzilingizni ayting.|Скажите ваш адрес.|4
真ん中|まんなか|o'rta, markaz|середина|部屋の[真ん中]にテーブルがある。|Xona o'rtasida stol bor.|Посреди комнаты стоит стол.|4
隅|すみ|burchak (xona)|угол (внутренний)|部屋の[隅]に椅子を置く。|Xona burchagiga stul qo'yaman.|Ставлю стул в углу комнаты.|4
周り|まわり|atrof|окружение, вокруг|家の[周り]に木が多い。|Uy atrofida daraxt ko'p.|Вокруг дома много деревьев.|4
内|うち|ich, ichki|внутри, среди|十人の[内]、三人が休んだ。|O'n kishidan uchtasi kelmadi.|Из десяти человек трое отсутствовали.|4
遠く|とおく|uzoq, olisda|далеко, даль|[遠く]に山が見える。|Uzoqda tog' ko'rinadi.|Вдали видна гора.|4
郊外|こうがい|shahar cheti, shahar atrofi|пригород|[郊外]に家を買った。|Shahar chetidan uy oldim.|Я купил дом в пригороде.|4
田舎|いなか|qishloq joy|деревня, провинция|夏は[田舎]で過ごす。|Yozni qishloqda o'tkazaman.|Лето провожу в деревне.|4
線|せん|chiziq|линия|紙に[線]を引く。|Qog'ozga chiziq chizaman.|Провожу линию на бумаге.|4
テープ|テープ|lenta, tasma|лента, скотч|[テープ]で紙を貼る。|Qog'ozni lenta bilan yopishtiraman.|Приклеиваю бумагу скотчем.|5
日本|にほん|Yaponiya|Япония|[日本]に行きたいです。|Yaponiyaga borgim keladi.|Хочу поехать в Японию.|5
本屋|ほんや|kitob do'koni|книжный магазин|[本屋]で辞書を買った。|Kitob do'konidan lug'at oldim.|Я купил словарь в книжном.|5
側|がわ|tomon|сторона|道の右[側]を歩く。|Yo'lning o'ng tomonidan yuraman.|Иду по правой стороне дороги.|4
# Iboralar
足を運ぶ|あしをはこぶ|o'zi borib kelmoq, qadam ranjida qilmoq|наведаться лично, сходить|何度も役所に[足を運んだ]。|Mahkamaga necha marta qatnadim.|Я много раз лично ходил в мэрию.|2
足を引っ張る|あしをひっぱる|xalaqit bermoq, orqaga tortmoq|тянуть назад, мешать (команде)|私のミスでチームの[足を引っ張った]。|Xatoim bilan jamoani orqaga tortdim.|Своей ошибкой я подвёл команду.|2
足を延ばす|あしをのばす|yo'l-yo'lakay uzoqroqqa ham o'tmoq|заодно съездить подальше|京都から奈良まで[足を延ばした]。|Kiotodan Naragacha ham o'tib keldik.|Из Киото мы заодно съездили в Нару.|2
頭が上がらない|あたまがあがらない|oldida bosh ko'tara olmaslik (qarzdorlikdan)|быть в долгу, не сметь возразить|父は母に[頭が上がらない]。|Otam onamning oldida bosh ko'tara olmaydi.|Отец не смеет перечить матери.|2
頭が痛い|あたまがいたい|boshi og'rimoq, tashvishlanmoq|болеть (о голове); ломать голову|借金のことを考えると[頭が痛い]。|Qarzni o'ylasam, boshim og'riydi.|Как подумаю о долге, голова болит.|2
頭が固い|あたまがかたい|o'jar, fikri qotib qolgan|твердолобый, негибкий|部長は[頭が固くて]話が通じない。|Boshliqning fikri qotib qolgan, gap uqtirib bo'lmaydi.|Начальник твердолобый, ему ничего не объяснишь.|2
頭を下げる|あたまをさげる|bosh egmoq, uzr so'ramoq|склонить голову, извиниться|[頭を下げて]頼んだ。|Bosh egib iltimos qildim.|Я попросил, склонив голову.|2
息が合う|いきがあう|bir-birini tushunib, hamohang ishlamoq|действовать слаженно|二人は[息が合って]いる。|Ular ikkovi hamohang ishlaydi.|Эти двое действуют слаженно.|2
息が切れる|いきがきれる|nafasi qaytmoq, hansiramoq|запыхаться|階段を上ると[息が切れる]。|Zinadan chiqsam, nafasim qaytadi.|Поднимаясь по лестнице, я запыхиваюсь.|2
息が長い|いきがながい|uzoq davom etadigan|долговременный, долго живущий|この番組は[息が長い]。|Bu ko'rsatuv uzoq yillardan beri davom etadi.|Эта передача долго живёт в эфире.|2
腕が上がる|うでがあがる|mahorati oshmoq|улучшаться (о мастерстве)|最近、料理の[腕が上がった]ね。|Keyingi paytda oshpazlik mahorating oshibdi.|В последнее время ты стал лучше готовить.|2
腕がいい|うでがいい|qo'li gul, mohir|умелый, мастеровитый|あの大工は[腕がいい]。|Anavi duradgorning qo'li gul.|Тот плотник — умелый мастер.|2
腕を上げる|うでをあげる|mahoratini oshirmoq|повысить мастерство|毎日練習して[腕を上げた]。|Har kuni mashq qilib, mahoratini oshirdi.|Ежедневно тренируясь, он повысил мастерство.|2
顔が広い|かおがひろい|tanish-bilishi ko'p|иметь широкие связи|彼は業界で[顔が広い]。|Uning bu sohada tanish-bilishi ko'p.|У него широкие связи в отрасли.|2
肩を落とす|かたをおとす|hafsalasi pir bo'lib yelkasi tushmoq|сникнуть, опустить плечи|試合に負けて[肩を落とした]。|O'yinda yutqazib, yelkasi tushib ketdi.|Проиграв матч, он сник.|2
気が合う|きがあう|fe'li mos kelmoq|сходиться характерами|彼とはとても[気が合う]。|U bilan fe'limiz juda mos.|Мы с ним отлично ладим.|2
気が多い|きがおおい|bir narsada turmaydigan, ko'ngli ko'p|непостоянный в увлечениях|姉は[気が多くて]、趣味がよく変わる。|Opamning ko'ngli ko'p, qiziqishi tez-tez o'zgaradi.|Сестра непостоянна, хобби часто меняются.|2
気が重い|きがおもい|ko'ngli g'ash, istaksiz|тяжело на душе|明日の面接を思うと[気が重い]。|Ertangi suhbatni o'ylasam, ko'nglim g'ash.|При мысли о завтрашнем собеседовании тяжело на душе.|2
気が利く|きがきく|farosatli, topqir|сообразительный, внимательный|お茶を出すなんて[気が利く]ね。|Choy olib kelibsan, farosating bor ekan.|Чай принёс — какой ты внимательный.|2
気が進まない|きがすすまない|ko'ngli chopmaslik|не хотеться, душа не лежит|パーティーに行くのは[気が進まない]。|Bazmga borishga ko'nglim chopmayapti.|Мне не хочется идти на вечеринку.|2
気が済む|きがすむ|ko'ngli joyiga tushmoq|успокоиться, удовлетвориться|自分で確かめないと[気が済まない]。|O'zim tekshirmasam, ko'nglim joyiga tushmaydi.|Не успокоюсь, пока сам не проверю.|2
気が小さい|きがちいさい|yuraksiz, jur'atsiz|робкий, малодушный|私は[気が小さくて]、文句が言えない。|Yuraksizman, e'tiroz bildirolmayman.|Я робкий и не могу жаловаться.|2
気が散る|きがちる|diqqati bo'linmoq|отвлекаться|テレビの音で[気が散る]。|Televizor ovozidan diqqatim bo'linyapti.|Звук телевизора меня отвлекает.|2
気が早い|きがはやい|shoshqaloq|торопыга, забегающий вперёд|もう来年の準備？[気が早い]ね。|Kelasi yilga tayyorgarlikmi? Shoshqaloq ekansan.|Уже готовишься к следующему году? Рано торопишься.|2
気が短い|きがみじかい|jahli tez, sabrsiz|вспыльчивый, нетерпеливый|祖父は[気が短い]。|Bobomning jahli tez.|Дедушка вспыльчивый.|2
気が向く|きがむく|ko'ngli tortmoq, xohlab qolmoq|захотеться, быть в настроении|[気が向いたら]来てください。|Ko'nglingiz tortsa, keling.|Приходите, если будет настроение.|2
気に掛かる|きにかかる|ko'ngildan ketmaslik, tashvishga solmoq|беспокоить, не выходить из головы|母の病気が[気に掛かる]。|Onamning kasalligi ko'nglimdan ketmayapti.|Меня беспокоит болезнь матери.|2
気に食わない|きにくわない|yoqmaslik, g'ashiga tegmoq|не нравиться, быть не по душе|彼の態度が[気に食わない]。|Uning muomalasi g'ashimga tegadi.|Мне не по душе его поведение.|2
気にする|きにする|ko'ngliga olmoq, parvo qilmoq|переживать, принимать к сердцу|失敗を[気にするな]。|Xatoni ko'nglingga olma.|Не переживай из-за неудачи.|3
気を落とす|きをおとす|tushkunlikka tushmoq|падать духом|そんなに[気を落とさないで]。|Buncha tushkunlikka tushma.|Не падай так духом.|2
気を遣う|きをつかう|izzat-ikrom qilmoq, andisha qilmoq|проявлять внимание, стесняться|私に[気を遣わないで]ください。|Men uchun ovora bo'lmang.|Не беспокойтесь обо мне.|2
気を取られる|きをとられる|chalg'ib qolmoq|отвлечься|スマホに[気を取られて]転んだ。|Telefonga chalg'ib yiqildim.|Отвлёкся на телефон и упал.|2
口がうまい|くちがうまい|gapga usta, tilyog'lama|сладкоречивый|あの店員は[口がうまい]。|Anavi sotuvchi gapga usta.|У того продавца язык подвешен.|2
口が重い|くちがおもい|kamgap|неразговорчивый|父は[口が重い]。|Otam kamgap.|Отец неразговорчив.|2
口に出す|くちにだす|ovoz chiqarib aytmoq|высказать вслух|思ったことを[口に出して]言う。|O'ylaganimni ochiq aytaman.|Говорю вслух то, что думаю.|2
口を出す|くちをだす|gapga aralashmoq|вмешиваться (в разговор)|人の話に[口を出すな]。|Birovning gapiga aralashma.|Не вмешивайся в чужой разговор.|2
首にする|くびにする|ishdan haydamoq|уволить|社長は彼を[首にした]。|Direktor uni ishdan haydadi.|Директор его уволил.|2
首になる|くびになる|ishdan haydalmoq|быть уволенным|遅刻が多くて[首になった]。|Ko'p kechikib, ishdan haydaldi.|Его уволили за частые опоздания.|2
心が狭い|こころがせまい|ichi tor|мелочный, нетерпимый|許せないなんて[心が狭い]よ。|Kechirolmasang, iching tor ekan.|Не можешь простить — значит, мелочный.|2
心が広い|こころがひろい|bag'ri keng|великодушный|彼女は[心が広い]。|Uning bag'ri keng.|Она великодушна.|2
心を痛める|こころをいためる|yuragi ezilmoq|болеть душой, скорбеть|事故の知らせに[心を痛めた]。|Halokat xabaridan yuragim ezildi.|Весть об аварии ранила мне сердце.|2
心を込める|こころをこめる|chin dildan qilmoq|вкладывать душу|[心を込めて]料理を作る。|Mehr bilan ovqat pishiraman.|Готовлю с душой.|2
力を入れる|ちからをいれる|kuch bermoq, e'tibor qaratmoq|уделять силы|この学校は英語に[力を入れて]いる。|Bu maktab ingliz tiliga katta e'tibor beradi.|Эта школа делает упор на английский.|2
手が空く|てがあく|qo'li bo'shamoq|освободиться|[手が空いたら]手伝って。|Qo'ling bo'shasa, yordam ber.|Освободишься — помоги.|2
手が掛かる|てがかかる|ko'p mehnat talab qilmoq|требовать много хлопот|小さい子は[手が掛かる]。|Yosh bolaga ko'p qarash kerak.|С маленьким ребёнком много хлопот.|2
手が足りない|てがたりない|ishchi qo'l yetishmaslik|не хватает рук|忙しくて[手が足りない]。|Ish ko'p, qo'l yetishmayapti.|Работы много, рук не хватает.|2
手が出ない|てがでない|qurbi yetmaslik|не по карману, не по силам|高すぎて[手が出ない]。|Juda qimmat, qurbim yetmaydi.|Слишком дорого, мне не по карману.|2
手が離せない|てがはなせない|ishdan bosh ko'tara olmaslik|не мочь оторваться от дела|今、[手が離せない]んです。|Hozir ishdan bosh ko'tara olmayman.|Я сейчас не могу оторваться.|2
手につかない|てにつかない|ishga qo'li bormaslik|всё валится из рук|心配で仕事が[手につかない]。|Xavotirdan ishga qo'lim bormayapti.|От волнения работа валится из рук.|2
手を貸す|てをかす|yordam qo'lini cho'zmoq|помочь|ちょっと[手を貸して]ください。|Bir oz yordam bering.|Помогите немного, пожалуйста.|2
手を借りる|てをかりる|yordam olmoq|прибегнуть к помощи|近所の人の[手を借りた]。|Qo'shnilar yordamini oldim.|Я обратился за помощью к соседям.|2
手を組む|てをくむ|birga ishlamoq, hamkorlik qilmoq|объединиться|二つの会社が[手を組んだ]。|Ikki kompaniya hamkorlik qildi.|Две компании объединили усилия.|2
手を出す|てをだす|qo'l urmoq, aralashmoq|ввязаться, взяться|兄は株に[手を出した]。|Akam aksiya savdosiga qo'l urdi.|Брат ввязался в игру на бирже.|2
手をつける|てをつける|ishni boshlamoq|приступить|まだ宿題に[手をつけて]いない。|Hali uy vazifasini boshlaganim yo'q.|Я ещё не приступал к домашней работе.|2
鼻が高い|はながたかい|boshi osmonda, faxrlanmoq|гордиться|息子が合格して[鼻が高い]。|O'g'lim imtihondan o'tdi, boshim osmonda.|Сын поступил, и я горжусь.|2
鼻で笑う|はなでわらう|kalaka qilib kulmoq|презрительно усмехнуться|私の案を[鼻で笑った]。|Taklifimni kalaka qildi.|Он посмеялся над моим предложением.|2
腹が決まる|はらがきまる|qat'iy qarorga kelmoq|решиться|やっと[腹が決まった]。|Nihoyat, qat'iy qarorga keldim.|Наконец я решился.|2
腹を決める|はらをきめる|ahd qilmoq|твёрдо решить|会社を辞めようと[腹を決めた]。|Ishdan ketishga ahd qildim.|Я твёрдо решил уйти из компании.|2
腹を立てる|はらをたてる|jahl qilmoq|рассердиться|父は弟に[腹を立てて]いる。|Otam ukamdan jahli chiqqan.|Отец сердится на брата.|2
骨が折れる|ほねがおれる|juda qiyin, mashaqqatli|быть трудным, стоить труда|この翻訳は[骨が折れる]。|Bu tarjima juda mashaqqatli.|Этот перевод требует большого труда.|2
身が入る|みがはいる|berilib ishlamoq|увлечься, сосредоточиться|勉強に[身が入らない]。|O'qishga ko'nglim chopmayapti.|Не могу сосредоточиться на учёбе.|2
身につける|みにつける|egallamoq; taqmoq|усвоить; надеть|外国語を[身につける]。|Chet tilini egallayman.|Овладеваю иностранным языком.|2
耳が痛い|みみがいたい|haq gap achchiq tegmoq|неприятно слышать (правду)|母の注意は[耳が痛い]。|Onamning tanbehi menga og'ir botadi.|Мамины замечания неприятны, но справедливы.|2
耳が早い|みみがはやい|xabarni tez eshitadigan|узнаёт всё первым|もう知っているの？[耳が早い]ね。|Bilib ulguribsanmi? Qulog'ing ding ekan.|Уже знаешь? Быстро до тебя доходит.|2
耳にする|みみにする|eshitib qolmoq|услышать краем уха|悪い噂を[耳にした]。|Yomon mish-mish eshitib qoldim.|До меня дошёл дурной слух.|2
耳を貸す|みみをかす|quloq solmoq|выслушать, прислушаться|彼は誰の意見にも[耳を貸さない]。|U hech kimning fikriga quloq solmaydi.|Он ни к чьему мнению не прислушивается.|2
虫の居所が悪い|むしのいどころがわるい|kayfiyati yo'q, arzimasga jahli chiqadi|встать не с той ноги|今日の父は[虫の居所が悪い]。|Bugun otamning kayfiyati yo'q.|Отец сегодня не в духе.|2
胸が一杯になる|むねがいっぱいになる|yuragi to'lib ketmoq|переполниться чувствами|別れの時、[胸が一杯になった]。|Xayrlashuvda yuragim to'lib ketdi.|При прощании меня переполнили чувства.|2
胸を打つ|むねをうつ|yurakka ta'sir qilmoq|тронуть сердце|彼の話は人々の[胸を打った]。|Uning hikoyasi odamlarni ta'sirlantirdi.|Его рассказ тронул людей.|2
胸を張る|むねをはる|ko'kragini kerib, g'urur bilan|гордо расправить плечи|[胸を張って]帰ってきなさい。|Boshingni baland tutib qayt.|Возвращайся с гордо поднятой головой.|2
胸に納める|むねにおさめる|ichida saqlamoq|хранить в душе|この話は[胸に納めて]おく。|Bu gapni ichimda saqlayman.|Сохраню этот разговор в тайне.|2
目がない|めがない|o'lib qolgudek yaxshi ko'rmoq|быть без ума от, обожать|私は甘い物に[目がない]。|Shirinlikni o'lib qolgudek yaxshi ko'raman.|Я обожаю сладкое.|2
目に浮かぶ|めにうかぶ|ko'z oldiga kelmoq|встать перед глазами|故郷の景色が[目に浮かぶ]。|Vatan manzarasi ko'z oldimga keladi.|Перед глазами встаёт родной пейзаж.|2
目に付く|めにつく|ko'zga tashlanmoq|бросаться в глаза|駅で赤い看板が[目に付いた]。|Bekatda qizil lavha ko'zimga tashlandi.|На станции мне бросилась в глаза красная вывеска.|2
目を付ける|めをつける|ko'z tikmoq, nishonga olmoq|положить глаз, приметить|前から[目を付けて]いた靴を買った。|Ko'pdan ko'z tikib yurgan poyabzalimni oldim.|Я купил обувь, на которую давно положил глаз.|2
目を通す|めをとおす|ko'zdan kechirmoq|просмотреть|会議の前に資料に[目を通す]。|Majlisdan oldin hujjatni ko'zdan kechiraman.|Просматриваю материалы перед совещанием.|2
顔を貸す|かおをかす|bir oz yonimga kel (gap bor)|уделить минуту (выйти поговорить)|ちょっと[顔を貸して]くれ。|Bir oz yonimga kel, gap bor.|Отойдём на минутку, есть разговор.|2
顔を出す|かおをだす|ko'rinib o'tmoq, bir kirib o'tmoq|показаться, заглянуть|パーティーに少しだけ[顔を出した]。|Bazmga bir kirib o'tdim.|Я ненадолго заглянул на вечеринку.|2
口が堅い|くちがかたい|sir saqlaydigan|умеющий хранить секреты|彼女は[口が堅い]から話せる。|U sir saqlaydi, bemalol aytsa bo'ladi.|Она умеет хранить секреты, ей можно рассказать.|2
口が軽い|くちがかるい|og'zi bo'sh|болтливый, не держит секретов|弟は[口が軽い]。|Ukamning og'zi bo'sh.|Брат не умеет держать язык за зубами.|2
口が滑る|くちがすべる|og'zidan chiqib ketmoq|проговориться|つい[口が滑って]秘密を話した。|Beixtiyor og'zimdan sir chiqib ketdi.|Я нечаянно проговорился.|2
口に合う|くちにあう|ta'bga yoqmoq|прийтись по вкусу|日本の料理は[口に合いますか]。|Yapon taomi ta'bingizga yoqadimi?|Вам по вкусу японская еда?|2
口にする|くちにする|og'ziga olmoq, tilga olmoq|взять в рот; упомянуть|朝から何も[口にして]いない。|Ertalabdan beri og'zimga hech narsa olmadim.|С утра у меня ни крошки во рту не было.|2
# So'z yasalishi
アドレス帳|アドレスちょう|manzillar daftari|адресная книга|[アドレス帳]に番号を登録した。|Raqamni manzillar daftariga kiritdim.|Я занёс номер в адресную книгу.|2
安全性|あんぜんせい|xavfsizlik (darajasi)|безопасность|車の[安全性]を調べる。|Mashinaning xavfsizligini tekshiramiz.|Проверяем безопасность автомобиля.|2
異業種|いぎょうしゅ|boshqa soha|другая отрасль|[異業種]に転職した。|Boshqa sohaga ishga o'tdim.|Я перешёл работать в другую отрасль.|2
異民族|いみんぞく|boshqa millat|другой народ, инородцы|[異民族]の文化を尊重する。|Boshqa millat madaniyatini hurmat qilamiz.|Уважаем культуру других народов.|2
医療用|いりょうよう|tibbiy maqsaddagi (〜用: ... uchun)|медицинского назначения|[医療用]のマスクを買った。|Tibbiy niqob sotib oldim.|Я купил медицинскую маску.|2
宇宙飛行士|うちゅうひこうし|kosmonavt|космонавт|将来は[宇宙飛行士]になりたい。|Kelajakda kosmonavt bo'lmoqchiman.|В будущем хочу стать космонавтом.|2
温暖化|おんだんか|iqlimning isishi (〜化: ...lanish)|глобальное потепление|地球の[温暖化]が進んでいる。|Yer iqlimi isib bormoqda.|Глобальное потепление продолжается.|2
会員証|かいいんしょう|a'zolik kartasi (〜証: guvohnoma)|членский билет|入口で[会員証]を見せる。|Kirishda a'zolik kartasini ko'rsataman.|На входе показываю членский билет.|2
会計士|かいけいし|buxgalter, auditor (〜士: malakali mutaxassis)|бухгалтер, аудитор|[会計士]の試験を受ける。|Buxgalterlik imtihonini topshiraman.|Сдаю экзамен на бухгалтера.|2
外交官|がいこうかん|diplomat (〜官: davlat xodimi)|дипломат|彼女は[外交官]として働いている。|U diplomat bo'lib ishlaydi.|Она работает дипломатом.|2
海水浴場|かいすいよくじょう|dengiz cho'milish joyi (〜場: joy)|морской пляж|[海水浴場]は人でいっぱいだ。|Plyaj odamga to'la.|Морской пляж полон людей.|2
改訂版|かいていばん|qayta ishlangan nashr (〜版: nashr)|переработанное издание|辞書の[改訂版]が出た。|Lug'atning qayta ishlangan nashri chiqdi.|Вышло переработанное издание словаря.|2
科学者|かがくしゃ|olim (〜者: shaxs)|учёный|[科学者]が新しい星を発見した。|Olim yangi yulduz kashf etdi.|Учёный открыл новую звезду.|2
看護師|かんごし|hamshira (〜師: mutaxassis)|медсестра, медбрат|[看護師]が熱を測ってくれた。|Hamshira haroratimni o'lchadi.|Медсестра измерила мне температуру.|3
危機感|ききかん|xavf hissi (〜感: his)|чувство опасности|会社の将来に[危機感]を持つ。|Kompaniya kelajagidan xavotirdaman.|Чувствую тревогу за будущее компании.|2
危険性|きけんせい|xavflilik (〜性: xususiyat)|опасность, риск|この薬には[危険性]がある。|Bu dorining xavfi bor.|В этом лекарстве есть риск.|2
寄付金|きふきん|xayriya puli (〜金: pul)|пожертвование|[寄付金]を集めて学校を建てた。|Xayriya puli yig'ib maktab qurdik.|На пожертвования построили школу.|2
急上昇|きゅうじょうしょう|keskin ko'tarilish (急〜: keskin)|резкий рост|人気が[急上昇]している。|Mashhurligi keskin oshyapti.|Популярность резко растёт.|2
旧姓|きゅうせい|turmushgacha bo'lgan familiya (旧〜: eski)|девичья фамилия|仕事では[旧姓]を使っている。|Ishda avvalgi familiyamni ishlataman.|На работе я пользуюсь девичьей фамилией.|2
急ブレーキ|きゅうブレーキ|keskin tormoz|резкое торможение|バスが[急ブレーキ]をかけた。|Avtobus keskin tormoz berdi.|Автобус резко затормозил.|2
競技場|きょうぎじょう|stadion|стадион|新しい[競技場]が完成した。|Yangi stadion bitdi.|Построен новый стадион.|2
競争率|きょうそうりつ|raqobat darajasi (〜率: foiz)|конкурс (уровень)|その大学は[競争率]が高い。|U universitetda raqobat kuchli.|В тот университет высокий конкурс.|2
許可証|きょかしょう|ruxsatnoma|пропуск, разрешение|[許可証]がないと入れません。|Ruxsatnomasiz kirib bo'lmaydi.|Без пропуска нельзя войти.|2
金属製|きんぞくせい|metalldan yasalgan (〜製: ...dan)|металлический|[金属製]の箱に入れる。|Metall qutiga solaman.|Кладу в металлическую коробку.|2
緊張感|きんちょうかん|taranglik hissi|напряжённость|試合には[緊張感]があった。|O'yinda taranglik bor edi.|В матче чувствовалось напряжение.|2
具体性|ぐたいせい|aniqlik|конкретность|この案には[具体性]がない。|Bu taklifda aniqlik yo'q.|В этом предложении нет конкретности.|2
具体的|ぐたいてき|aniq, konkret|конкретный|[具体的]に説明してください。|Aniq misol bilan tushuntiring.|Объясните конкретно.|2
警備員|けいびいん|qo'riqchi (〜員: xodim)|охранник|入口に[警備員]が立っている。|Kirishda qo'riqchi turibdi.|У входа стоит охранник.|2
血圧計|けつあつけい|qon bosimi o'lchagich (〜計: o'lchagich)|тонометр|[血圧計]で毎朝測る。|Har tong bosimimni o'lchayman.|Каждое утро измеряю давление тонометром.|2
現時点|げんじてん|hozirgi payt (現〜: hozirgi)|настоящий момент|[現時点]では何も言えない。|Hozircha hech narsa deya olmayman.|На данный момент ничего не могу сказать.|2
建設業|けんせつぎょう|qurilish sohasi (〜業: soha)|строительная отрасль|父は[建設業]で働いている。|Otam qurilish sohasida ishlaydi.|Отец работает в строительстве.|2
建築家|けんちくか|me'mor (〜家: ijodkor)|архитектор|有名な[建築家]が設計した。|Mashhur me'mor loyihalagan.|Спроектировал известный архитектор.|2
建築士|けんちくし|litsenziyali me'mor|дипломированный архитектор|[建築士]の資格を取りたい。|Me'morlik litsenziyasini olmoqchiman.|Хочу получить лицензию архитектора.|2
限定版|げんていばん|cheklangan nashr|ограниченное издание|[限定版]のCDを手に入れた。|Cheklangan nashrdagi diskni qo'lga kiritdim.|Я достал диск ограниченного выпуска.|2
好印象|こういんしょう|yaxshi taassurot (好〜: yaxshi)|хорошее впечатление|面接で[好印象]を与えた。|Suhbatda yaxshi taassurot qoldirdi.|На собеседовании он произвёл хорошее впечатление.|2
高学歴|こうがくれき|oliy ma'lumotli (高〜: yuqori)|высокий уровень образования|[高学歴]でも仕事がない人がいる。|Oliy ma'lumotli bo'lsa ham ishsizlar bor.|Есть безработные и с высоким образованием.|2
好奇心|こうきしん|qiziquvchanlik (〜心: ko'ngil)|любопытство|子供は[好奇心]が強い。|Bolalar juda qiziquvchan.|Дети очень любопытны.|2
高機能|こうきのう|ko'p imkoniyatli|многофункциональный|[高機能]なカメラを買った。|Imkoniyati ko'p kamera oldim.|Я купил многофункциональную камеру.|2
高血圧|こうけつあつ|qon bosimi yuqoriligi|высокое давление|父は[高血圧]で薬を飲んでいる。|Otam bosimi yuqoriligi uchun dori ichadi.|Отец пьёт лекарства от высокого давления.|2
降水量|こうすいりょう|yog'ingarchilik miqdori (〜量: miqdor)|количество осадков|六月は[降水量]が多い。|Iyunda yog'ingarchilik ko'p.|В июне много осадков.|2
高性能|こうせいのう|yuqori unumli|высокопроизводительный|[高性能]のパソコンが欲しい。|Kuchli kompyuter olgim bor.|Хочу мощный компьютер.|2
光熱費|こうねつひ|elektr-gaz to'lovi|плата за свет и газ|冬は[光熱費]が高い。|Qishda elektr va gaz to'lovi qimmat.|Зимой плата за свет и газ высокая.|2
高齢化|こうれいか|aholining qarishi|старение населения|日本では[高齢化]が進んでいる。|Yaponiyada aholi qarib boryapti.|В Японии население стареет.|2
今世紀|こんせいき|shu asr (今〜: shu)|нынешний век|[今世紀]最大の発見だ。|Bu asrning eng katta kashfiyoti.|Это величайшее открытие века.|2
今年度|こんねんど|shu o'quv (moliya) yili|текущий учебный (финансовый) год|[今年度]の予算が決まった。|Shu yilgi byudjet tasdiqlandi.|Утверждён бюджет на текущий год.|2
最前列|さいぜんれつ|eng oldingi qator (最〜: eng)|первый ряд|[最前列]でライブを見た。|Konsertni eng oldingi qatordan ko'rdim.|Я смотрел концерт из первого ряда.|2
裁判官|さいばんかん|sudya|судья|[裁判官]が判決を述べた。|Sudya hukmni o'qidi.|Судья огласил приговор.|2
裁判所|さいばんしょ|sud binosi (〜所: joy)|здание суда|[裁判所]に呼ばれた。|Meni sudga chaqirishdi.|Меня вызвали в суд.|2
最優先|さいゆうせん|birinchi navbatdagi|высший приоритет|安全を[最優先]にする。|Xavfsizlikni birinchi o'ringa qo'yamiz.|Безопасность — высший приоритет.|2
撮影所|さつえいじょ|kinostudiya|киностудия|映画の[撮影所]を見学した。|Kinostudiyani tomosha qildik.|Мы посетили киностудию.|2
失業率|しつぎょうりつ|ishsizlik darajasi|уровень безработицы|[失業率]が下がった。|Ishsizlik darajasi pasaydi.|Уровень безработицы снизился.|2
実用化|じつようか|amaliyotga joriy etish|практическое внедрение|新技術が[実用化]された。|Yangi texnologiya amaliyotga joriy etildi.|Новую технологию внедрили в практику.|2
収穫量|しゅうかくりょう|hosil miqdori|урожай (объём)|今年は米の[収穫量]が多い。|Bu yil guruch hosili ko'p.|В этом году большой урожай риса.|2
住宅街|じゅうたくがい|turar joy mavzesi (〜街: ko'cha, mavze)|жилой район|静かな[住宅街]に住んでいる。|Tinch mavzeda yashayman.|Живу в тихом жилом районе.|2
充電器|じゅうでんき|quvvatlagich (〜器: asbob)|зарядное устройство|スマホの[充電器]を忘れた。|Telefon quvvatlagichini unutdim.|Я забыл зарядку для телефона.|2
重労働|じゅうろうどう|og'ir mehnat (重〜: og'ir)|тяжёлый труд|引っ越しは[重労働]だ。|Ko'chish og'ir mehnat.|Переезд — тяжёлый труд.|2
宿泊料|しゅくはくりょう|tunash haqi (〜料: haq)|плата за проживание|[宿泊料]は一泊一万円です。|Bir kecha tunash o'n ming iyena.|Проживание стоит десять тысяч иен за ночь.|2
主原料|しゅげんりょう|asosiy xomashyo (主〜: asosiy)|основное сырьё|豆腐の[主原料]は大豆だ。|Tofuning asosiy xomashyosi soya.|Основное сырьё для тофу — соя.|2
主産地|しゅさんち|asosiy yetishtiriladigan joy|основной район производства|青森はりんごの[主産地]だ。|Aomori — olmaning asosiy makoni.|Аомори — главный район выращивания яблок.|2
主成分|しゅせいぶん|asosiy tarkib|основной компонент|この薬の[主成分]は何ですか。|Bu dorining asosiy tarkibi nima?|Каков основной компонент этого лекарства?|2
消火器|しょうかき|o't o'chirgich|огнетушитель|廊下に[消火器]がある。|Yo'lakda o't o'chirgich bor.|В коридоре есть огнетушитель.|2
商店街|しょうてんがい|savdo ko'chasi|торговая улица|駅前の[商店街]で買い物する。|Bekat oldidagi savdo ko'chasidan xarid qilaman.|Делаю покупки на торговой улице у станции.|2
消防士|しょうぼうし|o't o'chiruvchi|пожарный|[消防士]が子供を助けた。|O't o'chiruvchi bolani qutqardi.|Пожарный спас ребёнка.|2
消防署|しょうぼうしょ|o't o'chirish bo'limi (〜署: bo'lim)|пожарная часть|近くに[消防署]がある。|Yaqinda o't o'chirish bo'limi bor.|Рядом есть пожарная часть.|2
少量|しょうりょう|oz miqdor (少〜: oz)|небольшое количество|[少量]の塩を加える。|Ozgina tuz qo'shaman.|Добавляю небольшое количество соли.|2
諸事情|しょじじょう|turli sabablar (諸〜: turli)|различные обстоятельства|[諸事情]により中止します。|Turli sabablarga ko'ra bekor qilamiz.|Отменяем по ряду обстоятельств.|2
進学率|しんがくりつ|o'qishga kirish foizi|доля поступающих|大学[進学率]が上がった。|Universitetga kirish foizi oshdi.|Доля поступающих в вузы выросла.|2
新学期|しんがっき|yangi o'quv semestri (新〜: yangi)|новый семестр|四月に[新学期]が始まる。|Aprelda yangi semestr boshlanadi.|В апреле начинается новый семестр.|2
新商品|しんしょうひん|yangi mahsulot|новинка (товар)|[新商品]が今日発売される。|Yangi mahsulot bugun sotuvga chiqadi.|Новинка поступает в продажу сегодня.|2
新製品|しんせいひん|yangi ishlab chiqarilgan mahsulot|новое изделие|会社が[新製品]を発表した。|Kompaniya yangi mahsulotini taqdim etdi.|Компания представила новое изделие.|2
新年度|しんねんど|yangi o'quv (moliya) yili|новый учебный (финансовый) год|日本の[新年度]は四月からだ。|Yaponiyada yangi o'quv yili apreldan boshlanadi.|Новый учебный год в Японии начинается с апреля.|2
信用度|しんようど|ishonchlilik darajasi (〜度: daraja)|степень доверия|この情報は[信用度]が低い。|Bu ma'lumotning ishonchliligi past.|У этой информации низкая достоверность.|2
生産量|せいさんりょう|ishlab chiqarish hajmi|объём производства|車の[生産量]が世界一だ。|Mashina ishlab chiqarish bo'yicha dunyoda birinchi.|По объёму выпуска машин — первое место в мире.|2
製造業|せいぞうぎょう|ishlab chiqarish sanoati|обрабатывающая промышленность|[製造業]で働く人が減った。|Ishlab chiqarishda ishlovchilar kamaydi.|Работников в промышленности стало меньше.|2
正比例|せいひれい|to'g'ri mutanosiblik (正〜: to'g'ri)|прямая пропорциональность|距離は時間に[正比例]する。|Masofa vaqtga to'g'ri mutanosib.|Расстояние прямо пропорционально времени.|2
税務署|ぜいむしょ|soliq idorasi|налоговая инспекция|[税務署]に書類を出した。|Soliq idorasiga hujjat topshirdim.|Я подал документы в налоговую.|2
生命力|せいめいりょく|hayotiy kuch (〜力: kuch)|жизненная сила|雑草は[生命力]が強い。|Begona o't yashovchan.|У сорняков сильная жизненная сила.|2
宣伝費|せんでんひ|targ'ibot xarajati|расходы на рекламу|映画の[宣伝費]は高い。|Film targ'iboti qimmatga tushadi.|Расходы на рекламу фильма высоки.|2
洗面器|せんめんき|tos|тазик|[洗面器]に水を入れる。|Tosga suv quyaman.|Наливаю воду в тазик.|2
洗面所|せんめんじょ|yuvinish xonasi|умывальная комната|[洗面所]で手を洗う。|Yuvinish xonasida qo'l yuvaman.|Мою руки в умывальной.|2
専門家|せんもんか|mutaxassis|специалист, эксперт|[専門家]に相談する。|Mutaxassis bilan maslahatlashaman.|Советуюсь со специалистом.|2
退職届|たいしょくとどけ|ishdan bo'shash arizasi (〜届: ariza)|заявление об увольнении|会社に[退職届]を出した。|Ishdan bo'shash arizasini berdim.|Я подал заявление об увольнении.|2
多国籍|たこくせき|ko'p millatli (多〜: ko'p)|многонациональный|[多国籍]の企業で働く。|Ko'p millatli kompaniyada ishlayman.|Работаю в многонациональной компании.|2
多方面|たほうめん|ko'p soha|разные области|彼女は[多方面]で活躍している。|U ko'p sohada faol.|Она успешна во многих областях.|2
多用途|たようと|ko'p maqsadli|многоцелевой|[多用途]のナイフが便利だ。|Ko'p maqsadli pichoq qulay.|Многофункциональный нож удобен.|2
多量|たりょう|ko'p miqdor|большое количество|[多量]の出血があった。|Ko'p qon ketdi.|Была большая потеря крови.|2
中華風|ちゅうかふう|xitoycha uslub (〜風: uslub)|в китайском стиле|[中華風]のスープを作る。|Xitoycha sho'rva pishiraman.|Готовлю суп по-китайски.|2
注射器|ちゅうしゃき|shprits|шприц|看護師が[注射器]を準備する。|Hamshira shprits tayyorlaydi.|Медсестра готовит шприц.|2
超一流|ちょういちりゅう|eng oliy daraja (超〜: o'ta)|экстра-класса|彼は[超一流]の選手だ。|U eng oliy darajadagi sportchi.|Он спортсмен экстра-класса.|2
超高層ビル|ちょうこうそうビル|osmono'par bino|небоскрёб|駅前に[超高層ビル]が建った。|Bekat oldiga osmono'par bino qurildi.|У станции построили небоскрёб.|2
挑戦状|ちょうせんじょう|bellashuvga chaqiruv xati (〜状: xat)|вызов (письменный)|相手に[挑戦状]を送る。|Raqibga chaqiruv xati yuboraman.|Посылаю сопернику вызов.|2
釣り具|つりぐ|baliq ovi anjomlari (〜具: anjom)|рыболовные снасти|[釣り具]を持って海へ行く。|Anjom olib dengizga boraman.|Еду на море со снастями.|2
低カロリー|ていカロリー|kam kaloriyali (低〜: past)|низкокалорийный|[低カロリー]の食品を選ぶ。|Kam kaloriyali ovqat tanlayman.|Выбираю низкокалорийные продукты.|2
手品師|てじなし|fokuschi|фокусник|[手品師]が帽子から鳥を出した。|Fokuschi shlyapadan qush chiqardi.|Фокусник достал из шляпы птицу.|2
手数料|てすうりょう|vositachilik haqi, komissiya|комиссия, сбор|振り込みに[手数料]がかかる。|Pul o'tkazishga komissiya olinadi.|За перевод берут комиссию.|2
天皇制|てんのうせい|imperatorlik tuzumi (〜制: tuzum)|императорская система|[天皇制]の歴史を調べる。|Imperatorlik tuzumi tarixini o'rganaman.|Изучаю историю императорской системы.|2
同業者|どうぎょうしゃ|hamkasb (bir sohadagi)|коллега по отрасли|[同業者]と情報を交換する。|Sohadoshlar bilan ma'lumot almashamiz.|Обмениваемся информацией с коллегами по отрасли.|2
同世代|どうせだい|tengdosh (同〜: bir xil)|одно поколение|[同世代]の友達が多い。|Tengdosh do'stlarim ko'p.|У меня много друзей-ровесников.|2
同程度|どうていど|bir xil daraja|одинаковая степень|二人の実力は[同程度]だ。|Ikkovining kuchi teng.|Их силы примерно равны.|2
独立心|どくりつしん|mustaqillik hissi|чувство независимости|妹は[独立心]が強い。|Singlim mustaqil bo'lishga intiladi.|У сестры сильное стремление к независимости.|2
生演奏|なまえんそう|jonli ijro (生〜: jonli)|живое исполнение|店でピアノの[生演奏]を聞いた。|Kafeda jonli pianino eshitdim.|В кафе я слушал живую игру на пианино.|2
年賀状|ねんがじょう|yangi yil tabriknomasi|новогодняя открытка|友達に[年賀状]を書く。|Do'stlarimga yangi yil tabrigi yozaman.|Пишу друзьям новогодние открытки.|2
初公開|はつこうかい|ilk namoyish (初〜: ilk)|первый показ|この絵は日本[初公開]です。|Bu rasm Yaponiyada ilk bor namoyish etilyapti.|Эту картину впервые показывают в Японии.|2
初出場|はつしゅつじょう|ilk qatnashish|первое участие|[初出場]で優勝した。|Birinchi qatnashishidayoq g'olib bo'ldi.|Он победил при первом же участии.|2
発電所|はつでんしょ|elektr stansiyasi|электростанция|海の近くに[発電所]がある。|Dengiz yaqinida elektr stansiyasi bor.|У моря есть электростанция.|2
初舞台|はつぶたい|sahnaga ilk chiqish|дебют на сцене|五歳で[初舞台]を踏んだ。|Besh yoshida sahnaga ilk bor chiqqan.|В пять лет он дебютировал на сцене.|2
半永久的|はんえいきゅうてき|deyarli abadiy (半〜: yarim)|почти вечный|この素材は[半永久的]に使える。|Bu material deyarli abadiy xizmat qiladi.|Этот материал служит почти вечно.|2
半世紀|はんせいき|yarim asr|полвека|戦後[半世紀]が過ぎた。|Urushdan keyin yarim asr o'tdi.|После войны прошло полвека.|2
半そで|はんそで|kalta yeng|короткий рукав|暑いから[半そで]を着る。|Issiq, kalta yengli kiyaman.|Жарко, надену короткий рукав.|2
半透明|はんとうめい|yarim shaffof|полупрозрачный|[半透明]の袋にごみを入れる。|Chiqindini yarim shaffof xaltaga solaman.|Кладу мусор в полупрозрачный пакет.|2
反比例|はんぴれい|teskari mutanosiblik (反〜: teskari)|обратная пропорциональность|速さと時間は[反比例]する。|Tezlik va vaqt teskari mutanosib.|Скорость и время обратно пропорциональны.|2
非公式|ひこうしき|norasmiy (非〜: no-)|неофициальный|[非公式]の会談が行われた。|Norasmiy uchrashuv bo'ldi.|Состоялась неофициальная встреча.|2
非公開|ひこうかい|yopiq, ommaga ochilmagan|закрытый (для публики)|裁判は[非公開]で行われた。|Sud yopiq o'tdi.|Суд прошёл в закрытом режиме.|2
筆記具|ひっきぐ|yozuv quroli|письменные принадлежности|試験に[筆記具]を持ってくること。|Imtihonga ruchka-qalam olib keling.|Принесите на экзамен ручки и карандаши.|2
美容師|びようし|sartarosh (ayollar)|парикмахер|[美容師]に髪を切ってもらう。|Sartaroshga soch oldiraman.|Стригусь у парикмахера.|2
表面化|ひょうめんか|yuzaga chiqish|выход наружу (о проблеме)|会社の問題が[表面化]した。|Kompaniya muammosi yuzaga chiqdi.|Проблемы компании вышли наружу.|2
評論家|ひょうろんか|tanqidchi|критик|有名な[評論家]がほめた。|Mashhur tanqidchi maqtadi.|Известный критик похвалил.|2
不可能|ふかのう|imkonsiz (不〜: -siz, no-)|невозможный|一日で終えるのは[不可能]だ。|Bir kunda tugatish imkonsiz.|Закончить за день невозможно.|2
不気味|ぶきみ|vahimali|жуткий|森から[不気味]な音がする。|O'rmondan vahimali tovush kelyapti.|Из леса доносится жуткий звук.|2
普及率|ふきゅうりつ|tarqalish darajasi|степень распространения|スマホの[普及率]は九割を超えた。|Smartfon tarqalishi to'qson foizdan oshdi.|Распространённость смартфонов превысила девяносто процентов.|2
不器用|ぶきよう|qo'lidan ish kelmaydigan|неуклюжий, неумелый|私は手先が[不器用]だ。|Qo'lim nozik ishga kelishmaydi.|У меня неумелые руки.|2
副作用|ふくさよう|nojo'ya ta'sir (副〜: yondosh)|побочное действие|この薬は[副作用]が少ない。|Bu dorining nojo'ya ta'siri kam.|У этого лекарства мало побочных действий.|2
不作法|ぶさほう|odobsizlik|невоспитанность|食事中に[不作法]なことをするな。|Ovqat paytida odobsizlik qilma.|Не веди себя невоспитанно за едой.|2
変更届|へんこうとどけ|o'zgarish haqida ariza|заявление об изменении|住所の[変更届]を出す。|Manzil o'zgargani haqida ariza beraman.|Подаю заявление о смене адреса.|2
弁護士|べんごし|advokat|адвокат|[弁護士]に相談した。|Advokat bilan maslahatlashdim.|Я посоветовался с адвокатом.|2
編集者|へんしゅうしゃ|muharrir|редактор|雑誌の[編集者]になりたい。|Jurnal muharriri bo'lmoqchiman.|Хочу стать редактором журнала.|2
保育所|ほいくしょ|bolalar bog'chasi|детский сад, ясли|子供を[保育所]に預けて働く。|Bolani bog'chaga berib ishlayman.|Работаю, отдав ребёнка в садик.|2
保健所|ほけんじょ|sog'liqni saqlash markazi|санитарная служба, центр здоровья|[保健所]が食堂を検査する。|Sog'liqni saqlash markazi oshxonani tekshiradi.|Санслужба проверяет столовую.|2
保証金|ほしょうきん|kafolat puli|залог|部屋を借りる時、[保証金]を払う。|Uy ijaraga olganda kafolat puli to'lanadi.|При аренде вносят залог.|2
未完成|みかんせい|tugallanmagan (未〜: hali ...magan)|незаконченный|この絵は[未完成]だ。|Bu rasm tugallanmagan.|Эта картина не закончена.|2
未発表|みはっぴょう|hali e'lon qilinmagan|неопубликованный|作家の[未発表]の作品が見つかった。|Yozuvchining e'lon qilinmagan asari topildi.|Нашли неопубликованное произведение писателя.|2
身分証|みぶんしょう|shaxsni tasdiqlovchi hujjat|удостоверение личности|[身分証]を見せてください。|Shaxsingizni tasdiqlovchi hujjatni ko'rsating.|Покажите удостоверение личности.|2
無気力|むきりょく|lanj, g'ayratsiz|апатичный (без сил)|試験に落ちて[無気力]になった。|Imtihondan yiqilib, hech narsaga xohishim qolmadi.|Провалив экзамен, я впал в апатию.|2
無許可|むきょか|ruxsatsiz (無〜: -siz)|без разрешения|[無許可]で写真を撮るな。|Ruxsatsiz suratga olma.|Не снимай без разрешения.|2
無反応|むはんのう|javobsiz, befarq|отсутствие реакции|呼んでも[無反応]だった。|Chaqirsam ham javob bermadi.|Я звал, но реакции не было.|2
名曲|めいきょく|mashhur kuy (名〜: mashhur)|знаменитая мелодия|これは時代を超えた[名曲]だ。|Bu zamonlar osha yashaydigan kuy.|Это вечная мелодия.|2
名場面|めいばめん|esda qolarli sahna|знаменитая сцена|映画の[名場面]を思い出す。|Filmning mashhur sahnasini eslayman.|Вспоминаю знаменитую сцену из фильма.|2
名勝負|めいしょうぶ|unutilmas bellashuv|легендарный поединок|昨日の試合は[名勝負]だった。|Kechagi o'yin unutilmas bo'ldi.|Вчерашний матч был легендарным.|2
免許証|めんきょしょう|guvohnoma (haydovchilik)|водительские права|[免許証]を家に忘れた。|Haydovchilik guvohnomamni uyda qoldiribman.|Я забыл права дома.|2
優先度|ゆうせんど|muhimlik darajasi|приоритет|[優先度]の高い仕事から始める。|Eng muhim ishdan boshlayman.|Начинаю с самых приоритетных задач.|2
湯沸かし器|ゆわかしき|suv isitgich|водонагреватель|[湯沸かし器]が壊れた。|Suv isitgich buzildi.|Сломался водонагреватель.|2
予防法|よぼうほう|oldini olish usuli (〜法: usul)|способ профилактики|風邪の[予防法]を教えてください。|Shamollashning oldini olish usulini ayting.|Расскажите, как предупредить простуду.|2
学生証|がくせいしょう|talabalik guvohnomasi|студенческий билет|[学生証]を見せると安くなる。|Talabalik guvohnomasini ko'rsatsangiz arzon bo'ladi.|По студенческому билету дешевле.|2
各分野|かくぶんや|har bir soha (各〜: har bir)|каждая область|[各分野]の専門家が集まった。|Har sohaning mutaxassislari yig'ildi.|Собрались специалисты разных областей.|2
小遣い帳|こづかいちょう|cho'ntak puli daftari|тетрадь карманных расходов|娘は[小遣い帳]をつけている。|Qizim cho'ntak puli hisobini yozib boradi.|Дочь ведёт тетрадь карманных расходов.|2
自営業|じえいぎょう|o'z biznesi, yakka tadbirkorlik|собственное дело, самозанятость|父は[自営業]で、店を持っている。|Otam tadbirkor, o'z do'koni bor.|Отец — предприниматель, у него свой магазин.|2
年代別|ねんだいべつ|yosh guruhlari bo'yicha (〜別: ... bo'yicha)|по возрастным группам|結果を[年代別]に比べる。|Natijani yosh guruhlari bo'yicha solishtiraman.|Сравниваю результаты по возрастным группам.|2
真向かい|まむかい|ro'parasi (真〜: ayni)|прямо напротив|駅の[真向かい]にホテルがある。|Bekatning naq ro'parasida mehmonxona bor.|Прямо напротив станции есть отель.|2
# Taqlid so'zlar
いらいら|いらいら|asabiylashish, jahl|раздражение, нервничать|渋滞で[いらいら]した。|Tirbandlikdan asabim buzildi.|Пробка меня раздражала.|2
おっとり|おっとり|og'ir-bosiq, xotirjam|спокойный, неторопливый|彼女は[おっとり]した性格だ。|Uning fe'li og'ir-bosiq.|У неё спокойный характер.|2
きびきび|きびきび|chaqqon, epchil|проворно, бойко|店員が[きびきび]と働いている。|Sotuvchi chaqqon ishlayapti.|Продавец проворно работает.|2
くたくた|くたくた|holdan toygan|измотанный|今日は[くたくた]に疲れた。|Bugun charchab holdan toydim.|Сегодня я совсем измотан.|2
ぐちゃぐちゃ|ぐちゃぐちゃ|ivirsigan, ezilgan|вперемешку, всмятку|引き出しの中が[ぐちゃぐちゃ]だ。|Tortmaning ichi ivirsib yotibdi.|В ящике полный беспорядок.|2
くよくよ|くよくよ|siqilib, ezilib|переживать, терзаться|小さいことで[くよくよ]するな。|Mayda narsaga siqilma.|Не терзайся из-за мелочей.|2
こつこつ|こつこつ|sekin-asta, tinmay|упорно, шаг за шагом|毎日[こつこつ]勉強する。|Har kuni tinmay o'qiyman.|Каждый день упорно занимаюсь.|2
しっとり|しっとり|namchil, mayin|слегка влажный, мягкий|[しっとり]した肌になる。|Teri mayin va namchil bo'ladi.|Кожа становится мягкой и увлажнённой.|2
しみじみ|しみじみ|chuqur his qilib|глубоко, проникновенно|親のありがたさを[しみじみ]感じる。|Ota-onaning qadrini chuqur his qilaman.|Глубоко ощущаю, как дороги родители.|2
じめじめ|じめじめ|zax, nam|сыро|梅雨は[じめじめ]して気持ち悪い。|Yomg'ir mavsumi zax bo'lib, yoqimsiz.|В сезон дождей сыро и неприятно.|2
すんなり|すんなり|osongina, qarshiliksiz|легко, без возражений|提案は[すんなり]通った。|Taklif osongina o'tdi.|Предложение прошло легко.|2
そわそわ|そわそわ|betoqat, bezovta|беспокойно, ёрзая|発表の前で[そわそわ]している。|Natija oldidan betoqat bo'lib turibdi.|Он нервничает перед объявлением результатов.|2
つくづく|つくづく|chuqur, chin dildan|глубоко, всерьёз|仕事が[つくづく]いやになった。|Ishdan butunlay ko'nglim qoldi.|Работа мне вконец опротивела.|2
てきぱき|てきぱき|chaqqon, tez-tez|расторопно|彼女は[てきぱき]と仕事をする。|U ishni chaqqon bajaradi.|Она работает расторопно.|2
どっさり|どっさり|uyum-uyum, juda ko'p|целая куча|宿題が[どっさり]出た。|Bir dunyo uy vazifasi berildi.|Задали целую кучу уроков.|2
にやにや|にやにや|tirjayib|ухмыляясь|何を[にやにや]しているの？|Nega tirjayyapsan?|Чего ухмыляешься?|2
のびのび|のびのび|erkin, yayrab|привольно, свободно|子供は田舎で[のびのび]育った。|Bola qishloqda erkin o'sdi.|Ребёнок рос на деревенском приволье.|2
のろのろ|のろのろ|sudralib, imillab|еле-еле, медленно|渋滞で車が[のろのろ]進む。|Tirbandlikda mashinalar imillab yuradi.|В пробке машины еле ползут.|2
はきはき|はきはき|dona-dona, dadil|чётко, бойко|[はきはき]と答えなさい。|Dona-dona qilib javob ber.|Отвечай чётко.|2
びっしょり|びっしょり|shalabbo|насквозь мокрый|汗で[びっしょり]になった。|Terdan shalabbo bo'ldim.|Я насквозь промок от пота.|2
びっしり|びっしり|g'ij-g'ij to'la|вплотную, битком|予定が[びっしり]入っている。|Jadvalim g'ij-g'ij to'la.|Расписание забито под завязку.|2
ひっそり|ひっそり|jimjit|тихо, безлюдно|夜の町は[ひっそり]している。|Tunda shahar jimjit.|Ночью в городе тихо.|2
ひやひや|ひやひや|yurak hovuchlab|в страхе, на нервах|落ちないかと[ひやひや]した。|Yiqilib tushmasin deb yurak hovuchladim.|Я весь извёлся: не упадёт ли.|2
ひんやり|ひんやり|salqin, muzdekkina|прохладно|部屋が[ひんやり]して気持ちいい。|Xona salqin, yoqimli.|В комнате приятная прохлада.|2
へとへと|へとへと|holdan toyib|без сил|一日中働いて[へとへと]だ。|Kun bo'yi ishlab, holdan toydim.|Работал весь день и без сил.|2
ぽかぽか|ぽかぽか|iliqqina|тепло, приятно греет|今日は[ぽかぽか]と暖かい。|Bugun iliqqina, yoqimli.|Сегодня приятно тепло.|2
ほやほや|ほやほや|issiqqina, endigina|тёпленький, новоиспечённый|二人は新婚[ほやほや]だ。|Ikkovi endigina turmush qurgan.|Они только-только поженились.|2
ぼろぼろ|ぼろぼろ|titilib ketgan|изорванный, ветхий|辞書が[ぼろぼろ]になった。|Lug'at titilib ketdi.|Словарь истрепался.|2
むかむか|むかむか|ko'ngli aynib; g'azabi qaynab|тошнит; злость берёт|食べすぎて胸が[むかむか]する。|Ko'p yeb, ko'nglim ayniyapti.|Я переел, и меня мутит.|2
めちゃくちゃ|めちゃくちゃ|ostin-ustun; juda ham|полный беспорядок; ужасно|地震で部屋が[めちゃくちゃ]になった。|Zilziladan xona ostin-ustun bo'ldi.|После землетрясения в комнате полный хаос.|2
くっきり|くっきり|aniq-tiniq (ko'rinish)|отчётливо|今日は富士山が[くっきり]見える。|Bugun Fudzi tog'i aniq ko'rinyapti.|Сегодня Фудзи видна отчётливо.|2
ぐったり|ぐったり|holsiz, shalpayib|обессиленно|暑さで犬が[ぐったり]している。|Issiqdan it shalpayib yotibdi.|От жары собака лежит без сил.|2
ずっしり|ずっしり|zil-zambil|увесисто|かばんは[ずっしり]重い。|Sumka zil-zambil og'ir.|Сумка увесистая.|2
ずばり|ずばり|aniq-ravshan, dangal|прямо, метко|彼は欠点を[ずばり]指摘した。|U kamchilikni dangal aytdi.|Он прямо указал на недостаток.|2
すれすれ|すれすれ|tegay-tegay deb, zo'rg'a|впритирку, на грани|車が壁[すれすれ]を通った。|Mashina devorga tegay deb o'tdi.|Машина прошла впритирку к стене.|2
# Olmosh va so'roq
これ|これ|bu, mana bu|это|[これ]は私の本です。|Bu mening kitobim.|Это моя книга.|5
それ|それ|o'sha, u, shu|то (у собеседника)|[それ]は何ですか。|U (sizdagi) nima?|Что это у вас?|5
あれ|あれ|u, anavi|вон то|[あれ]は学校です。|Anavi maktab.|Вон то — школа.|5
どれ|どれ|qaysi biri|который|[どれ]がいいですか。|Qaysi biri yaxshi?|Какой лучше?|5
この|この|bu|этот|[この]本は面白いです。|Bu kitob qiziq.|Эта книга интересная.|5
その|その|o'sha, shu|тот (у собеседника)|[その]かばんはきれいですね。|O'sha sumkangiz chiroyli ekan.|Красивая у вас сумка.|5
あの|あの|anavi, u|вон тот|[あの]人は誰ですか。|Anavi odam kim?|Кто вон тот человек?|5
どの|どの|qaysi|какой, который|[どの]人が田中さんですか。|Tanaka qaysi kishi?|Кто из них Танака?|5
ここ|ここ|bu yer, shu yer|здесь, это место|[ここ]は教室です。|Bu yer sinfxona.|Здесь класс.|5
そこ|そこ|o'sha yer, u yer|там (у собеседника)|[そこ]に座ってください。|O'sha yerga o'tiring.|Садитесь там.|5
あそこ|あそこ|ana u yer, u yerda|вон там|トイレは[あそこ]です。|Hojatxona ana u yerda.|Туалет вон там.|5
どこ|どこ|qayer, qayerda|где, куда|駅は[どこ]ですか。|Bekat qayerda?|Где станция?|5
こちら|こちら|bu tomon, bu yoq|сюда, здесь (вежл.)|[こちら]へどうぞ。|Bu yoqqa marhamat.|Сюда, пожалуйста.|5
そちら|そちら|o'sha tomon|там у вас (вежл.)|[そちら]は寒いですか。|U tomonda sovuqmi?|У вас там холодно?|5
あちら|あちら|u tomon, u yoq|вон там (вежл.)|出口は[あちら]です。|Chiqish ana u tomonda.|Выход вон там.|5
どちら|どちら|qaysi tomon, qaysi biri|который из двух; где (вежл.)|[どちら]が好きですか。|Qaysi biri yoqadi?|Что из двух вам нравится?|5
こっち|こっち|bu yoq|сюда (разг.)|[こっち]に来て。|Bu yoqqa kel.|Иди сюда.|5
そっち|そっち|o'sha yoq|туда, к тебе (разг.)|今[そっち]へ行くよ。|Hozir o'sha yoqqa boraman.|Сейчас приду к тебе.|5
あっち|あっち|u yoq, u tomon|туда (разг.)|子供は[あっち]で遊んでいる。|Bolalar u yoqda o'ynayapti.|Дети играют вон там.|5
どっち|どっち|qaysi biri|какой из двух (разг.)|[どっち]がいい？|Qaysi biri yaxshi?|Какой лучше?|5
こんな|こんな|bunday|такой, как этот|[こんな]家に住みたい。|Bunday uyda yashashni xohlayman.|Хочу жить в таком доме.|5
そんな|そんな|unday, bunday|такой|[そんな]話は知りません。|Unday gapdan xabarim yo'q.|Я о таком не слышал.|4
あんな|あんな|unday, anaqa|такой, как тот|[あんな]車が欲しい。|O'shanaqa mashina xohlayman.|Хочу такую машину, как та.|4
どんな|どんな|qanday, qanaqa|какой|[どんな]音楽が好きですか。|Qanaqa musiqa yoqadi?|Какую музыку вы любите?|5
何|なに|nima|что|[何]を食べますか。|Nima yeysiz?|Что будете есть?|5
誰|だれ|kim|кто|[誰]が来ましたか。|Kim keldi?|Кто пришёл?|5
誰か|だれか|kimdir|кто-то|外に[誰か]います。|Tashqarida kimdir bor.|На улице кто-то есть.|5
どなた|どなた|kim (hurmat bilan)|кто (вежл.)|[どなた]ですか。|Kimsiz? (hurmat bilan)|Кто там?|5
いつ|いつ|qachon|когда|[いつ]日本へ来ましたか。|Yaponiyaga qachon keldingiz?|Когда вы приехали в Японию?|5
いくつ|いくつ|nechta, necha|сколько; сколько лет|りんごは[いくつ]ありますか。|Nechta olma bor?|Сколько яблок?|5
なぜ|なぜ|nega, nima uchun|почему|[なぜ]学校を休みましたか。|Nega maktabga kelmadingiz?|Почему вы пропустили школу?|5
どうして|どうして|nega, nima uchun|почему, отчего|[どうして]泣いているの？|Nega yig'layapsan?|Почему ты плачешь?|5
どう|どう|qanday|как|日本の生活は[どう]ですか。|Yaponiyadagi hayot qalay?|Как вам жизнь в Японии?|5
いかが|いかが|qanday, qalay|как (вежл.); не хотите ли|お茶は[いかが]ですか。|Choy ichasizmi?|Не хотите ли чаю?|5
私|わたし|men|я|[私]は学生です。|Men talabaman.|Я студент.|5
あなた|あなた|siz, sen|вы, ты|これは[あなた]の傘ですか。|Bu sizning soyaboningizmi?|Это ваш зонт?|5
僕|ぼく|men (erkaklar)|я (мужской)|[僕]も一緒に行くよ。|Men ham birga boraman.|Я тоже пойду.|4
君|きみ|sen|ты|[君]の名前は？|Sening isming nima?|Как тебя зовут?|4
彼|かれ|u (erkak)|он|[彼]は医者です。|U shifokor.|Он врач.|4
彼女|かのじょ|u (ayol); sevgili qiz|она; девушка|[彼女]は歌が上手です。|U ashulani yaxshi aytadi.|Она хорошо поёт.|4
彼ら|かれら|ular|они|[彼ら]は毎日練習する。|Ular har kuni mashq qiladi.|Они тренируются каждый день.|4
皆さん|みなさん|hammangiz (murojaat)|все вы, дамы и господа|[皆さん]、おはようございます。|Hammangizga xayrli tong!|Всем доброе утро!|5
みんな|みんな|hamma, barcha|все|[みんな]で写真を撮りましょう。|Hammamiz birga suratga tushaylik.|Давайте все вместе сфотографируемся.|5
皆|みな|hamma, barcha|все|家族は[皆]元気です。|Oilamda hamma sog'-salomat.|В семье все здоровы.|4
自分|じぶん|o'zi, o'zim|сам, себя|[自分]で料理を作ります。|Ovqatni o'zim tayyorlayman.|Готовлю сам.|5
そう|そう|shunday, ha shunday|так|はい、[そう]です。|Ha, shunday.|Да, это так.|5
こう|こう|bunday, shunday|так, таким образом|漢字は[こう]書きます。|Bu iyeroglif mana bunday yoziladi.|Иероглиф пишется вот так.|4
`;
const WORDS = [];
{ let cat; for (const l of RAW.trim().split('\n')) {
  if (l.startsWith('# ')) cat = l.slice(2);
  else { const [w, r, uz, ru, ex, exUz, exRu, lv, lit] = l.split('|'); WORDS.push({ w, r, uz, ru, ex, exUz, exRu, cat, lv: +lv, lit }); }
} }
