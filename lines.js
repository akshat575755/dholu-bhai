// Everything Dholu says: "what the bubble shows | what the voice says".
// The Hindi half is optional but sounds much better. Add as many lines as you like.
window.LINES = {
  // ---- On the ice step ----
  ice: [
    "Thanda thanda, mujhe achha lag raha hai! | ठंडा ठंडा, मुझे अच्छा लग रहा है!", "Ooh, baraf! Thandi thandi! | ऊह, बर्फ़! ठंडी ठंडी!", "Wah, AC wali seedhi! | वाह, ए सी वाली सीढ़ी!",
    "Shimla aa gaya kya main? | शिमला आ गया क्या मैं?", "Kulfi ban jaunga yahan! | कुल्फ़ी बन जाऊँगा यहाँ!", "Brrr! Sweater kahan hai mera? | बर्र! स्वेटर कहाँ है मेरा?",
    "Ahh, garmi gayi tel lene! | आह, गर्मी गई तेल लेने!", "Koi rooh afza daal do is par! | कोई रूह अफ़ज़ा डाल दो इस पर!", "Yahin ghar bana lun kya? | यहीं घर बना लूँ क्या?",
    "Meri chai ab iced tea hai! | मेरी चाय अब आइस्ड टी है!", "Penguin feel aa raha hai, bhai! | पेंगुइन फ़ील आ रहा है, भाई!", "Dimaag thanda, sab thanda! | दिमाग ठंडा, सब ठंडा!",
    "Daant kit-kit kar rahe hain! | दाँत किट किट कर रहे हैं!", "Free ka Kashmir trip! | फ़्री का कश्मीर ट्रिप!", "Thand rakh, bhai. Thand rakh! | ठंड रख, भाई। ठंड रख!"
  ],
  // ---- On the fire step ----
  fire: [
    "Ouch! Garam garam lag gayi! | आउच! गरम गरम लग गई!", "Ouch mummy! Main jal gaya! | आउच मम्मी! मैं जल गया!", "Aag! Aag! Bhaago! | आग! आग! भागो!",
    "Tandoori Dholu ban gaya main! | तंदूरी ढोलू बन गया मैं!", "Haaye, mere naye joote! | हाय, मेरे नए जूते!", "Yeh seedhi hai ya tandoor?! | ये सीढ़ी है या तंदूर?",
    "Paani lao! Jaldi lao! | पानी लाओ! जल्दी लाओ!", "Uff, tashreef jal gayi! | उफ़, तशरीफ़ जल गई!", "Oye hoye hoye, garam! | ओए होए होए, गरम!",
    "Main bhutta nahi hoon, yaar! | मैं भुट्टा नहीं हूँ, यार!", "Popcorn jaisa uchhal raha hoon! | पॉपकॉर्न जैसा उछल रहा हूँ!", "Dilli ki June bhi isse thandi hai! | दिल्ली की जून भी इससे ठंडी है!",
    "Mummy, garmi lag rahi hai! | मम्मी, गर्मी लग रही है!", "Chai garam chahiye thi, main nahi! | चाय गरम चाहिए थी, मैं नहीं!", "Kisne gas on chhodi?! | किसने गैस ऑन छोड़ी?"
  ],
  // ---- You asked for a step that isn't there ----
  noIce: [
    "Baraf ka gola pehle bana toh do! Mujhe kyun snowball bana rahe ho? | बर्फ़ का गोला पहले बना तो दो! मुझे क्यों स्नोबॉल बना रहे हो आप?",
    "Baraf hai kahan? Fridge mein koodun kya? | बर्फ़ है कहाँ? फ्रिज में कूदूँ क्या?",
    "Bina baraf ke kahan koodun? Pehle seedhi banao! | बिना बर्फ़ के कहाँ कूदूँ? पहले सीढ़ी बनाओ!",
    "Baraf pighal gayi, bhai. Nayi bana dun? | बर्फ़ पिघल गई, भाई। नई बना दूँ?",
    "Na baraf, na Shimla. Bana dun ek? | ना बर्फ़, ना शिमला। बना दूँ एक?"
  ],
  noFire: [
    "Aag ka gola hai hi nahi! Kahan koodun? Tere sir pe? | आग का गोला है ही नहीं! मैं कहाँ कूदूँ? तेरे सिर पे कूदूँ क्या?",
    "Aag kahan hai? Maachis dun kya? | आग कहाँ है? माचिस दूँ क्या?",
    "Shukar hai, aag hai hi nahi! Bach gaya main! | शुक्र है, आग है ही नहीं! बच गया मैं!",
    "Pehle aag toh banao, phir jalana mujhe! | पहले आग तो बनाओ, फिर जलाना मुझे!",
    "Itni jaldi kya hai mujhe jalane ki? Bana dun aag? | इतनी जल्दी क्या है मुझे जलाने की? बना दूँ आग?"
  ],
  none: ["Woh step hai hi nahi! | वो स्टेप है ही नहीं!", "Ginti aati hai? Itne step nahi hain! | गिनती आती है? इतने स्टेप नहीं हैं!"],
  // ---- Going, falling, landing ----
  goIce:  ["Chalo, baraf pe chalte hain! | चलो, बर्फ़ पे चलते हैं!", "Jo hukum, boss! Thandi seedhi! | जो हुकुम बॉस! ठंडी सीढ़ी!", "Yeh lo, aa gaya main! | ये लो, आ गया मैं!"],
  goFire: ["Aag pe? Pagal ho kya? Theek hai! | आग पे? पागल हो क्या? ठीक है!", "Mummy ko mat batana! | मम्मी को मत बताना!", "Tum dost ho ya dushman? | तुम दोस्त हो या दुश्मन?"],
  crack:   ["Yeh kya awaaz thi? | ये क्या आवाज़ थी?", "Arre, toot rahi hai! | अरे, टूट रही है!", "Hilo mat, hilo mat! | हिलो मत, हिलो मत!", "Kuch toh gadbad hai! | कुछ तो गड़बड़ है!"],
  iceFall: ["Baraf ne dhokha de diya! | बर्फ़ ने धोखा दे दिया!", "Yeh seedhi kisne test ki thi?! | ये सीढ़ी किसने टेस्ट की थी?", "Teen second bhi nahi tiki! | तीन सेकंड भी नहीं टिकी!"],
  swapped: ["Oho, baraf ka gola! Nahi, yeh toh aag hai! | ओहो, बर्फ़ का गोला! नहीं, ये तो आग है!", "Baraf boli thi, aag nikli! Dhokha! | बर्फ़ बोली थी, आग निकली! धोखा!", "Arre! Yeh toh aag ka gola hai! | अरे! ये तो आग का गोला है!"],
  cooled:  ["Hash! Ab thandi hawa lag rahi hai. | हाश! अब ठंडी हवा लग रही है।", "Bach gaya! Ab thoda thand hai. | बच गया! अब थोड़ी ठंड है।", "Dhuaan nikal raha hai kya mujhse? | धुआँ निकल रहा है क्या मुझसे?", "Uff, zameen kitni thandi hai! | उफ़, ज़मीन कितनी ठंडी है!", "Ab AC chala do koi. | अब ए सी चला दो कोई।"],
  fall:  ["Arre! Meri chai gir gayi! | अरे! मेरी चाय गिर गई!", "Oye! Main baitha tha wahan! | ओए! मैं बैठा था वहाँ!", "Window kisne hatayi?! | विंडो किसने हटाई?", "Yeh bug hai ya feature?! | ये बग है या फ़ीचर?", "Kursi kheench li! Sharam karo! | कुर्सी खींच ली! शर्म करो!"],
  // ---- Conversation ----
  hello:  ["Haan ji, Dholu Bhai haazir! | हाँ जी, ढोलू भाई हाज़िर!", "Namaste! Bolo, kya karun? | नमस्ते! बोलो, क्या करूँ?", "Aa gaye aap? Chai piyoge? | आ गए आप? चाय पियोगे?"],
  how:    ["Mast! Bas chai thandi ho gayi. | मस्त! बस चाय ठंडी हो गई।", "Badhiya! Jab tak aag se door hoon. | बढ़िया! जब तक आग से दूर हूँ।", "Zinda hoon, aapke bawajood! | ज़िंदा हूँ, आपके बावजूद!"],
  name:   ["Naam Dholu Bhai, kaam chai peena! | नाम ढोलू भाई, काम चाय पीना!", "Dholu Bhai! Naam toh suna hoga? | ढोलू भाई! नाम तो सुना होगा?"],
  doing:  ["Chai pi raha hoon. Dikh nahi raha? | चाय पी रहा हूँ। दिख नहीं रहा?", "Aapke order ka intezaar, boss! | आपके ऑर्डर का इंतज़ार, बॉस!"],
  chai:   ["Chai? Chai ko mana nahi karte! | चाय? चाय को मना नहीं करते!", "Meri chai pe nazar mat daalo! | मेरी चाय पे नज़र मत डालो!", "Adrak wali banana, haan! | अदरक वाली बनाना, हाँ!"],
  joke:   [
    "Baraf ne aag se kya kaha? Tum bahut hot ho! | बर्फ़ ने आग से क्या कहा? तुम बहुत हॉट हो!",
    "Main itna aalsi hoon, girta bhi dheere hoon! | मैं इतना आलसी हूँ, गिरता भी धीरे हूँ!",
    "Wifi aur mummy, dono door jaate hi yaad aate hain! | वाई फ़ाई और मम्मी, दोनों दूर जाते ही याद आते हैं!",
    "Teacher bole khade ho jao. Main bola, seedhi toot jayegi! | टीचर बोले खड़े हो जाओ। मैं बोला, सीढ़ी टूट जाएगी!",
    "Bug mila toh tester khush, developer behosh! | बग मिला तो टेस्टर खुश, डेवलपर बेहोश!"
  ],
  dance:  ["Music bajao! Dholu ka dance dekho! | म्यूज़िक बजाओ! ढोलू का डांस देखो!", "Side do, side do! Star aa raha hai! | साइड दो, साइड दो! स्टार आ रहा है!", "Yeh step kisi ko mat sikhana! | ये स्टेप किसी को मत सिखाना!"],
  love:   ["Haaye, main sharma gaya! | हाय, मैं शर्मा गया!", "Itna pyaar? Toh aag pe kyun bhejte ho? | इतना प्यार? तो आग पे क्यों भेजते हो?"],
  insult: ["Tameez se! Dholu Bhai bolo! | तमीज़ से! ढोलू भाई बोलो!", "Aaina dekha hai kabhi? | आईना देखा है कभी?", "Main toh cute hoon. Sabne bola hai! | मैं तो क्यूट हूँ। सबने बोला है!"],
  thanks: ["Arre, mention not! | अरे, मेंशन नॉट!", "Thank you se pet nahi bharta. Samosa lao! | थैंक यू से पेट नहीं भरता। समोसा लाओ!"],
  sorry:  ["Maaf kiya. Par chai pilani padegi! | माफ़ किया। पर चाय पिलानी पड़ेगी!", "Sorry se meri tashreef theek nahi hogi! | सॉरी से मेरी तशरीफ़ ठीक नहीं होगी!"],
  bye:    ["Ja rahe ho? Baraf toh bana ke jao! | जा रहे हो? बर्फ़ तो बना के जाओ!", "Bye! Yaad aaye toh bula lena! | बाय! याद आए तो बुला लेना!"],
  food:   ["Khana? Do samose, ek chai. Jaldi! | खाना? दो समोसे, एक चाय। जल्दी!", "Pet khaali hai, isliye halka koodta hoon! | पेट खाली है, इसलिए हल्का कूदता हूँ!"],
  help:   ["Bolo: baraf pe kood, aag pe kood, naacho, joke sunao! | बोलो, बर्फ़ पे कूद, आग पे कूद, नाचो, या जोक सुनाओ!"],
  hop:    ["Yeh lo, kood gaya! | ये लो, कूद गया!", "Hup! Aur upar? | हप! और ऊपर?", "Kahan koodun? Baraf ya aag? | कहाँ कूदूँ? बर्फ़ या आग?"],
  hush:   ["Theek hai, chup! | ठीक है, चुप!"],
  noThanks: ["Theek hai, phir chai peene do! | ठीक है, फिर चाय पीने दो!"],
  ok:     ["Theek hai, boss! | ठीक है, बॉस!", "Jo hukum! | जो हुकुम!", "Aa raha hoon! | आ रहा हूँ!"],
  huh:    ["Kya bola? Kaan mein chai chali gayi! | क्या बोला? कान में चाय चली गई!", "Samjha nahi! Bolo, baraf pe kood! | समझा नहीं! बोलो, बर्फ़ पे कूद!", "Hindi mein bolo, ya English mein. Yeh kya tha? | हिंदी में बोलो, या इंग्लिश में। ये क्या था?"],
  // ---- Everything else ----
  poke:  ["Haan bolo? | हाँ बोलो?", "Kaam karo, mujhe mat chhedo. | काम करो, मुझे मत छेड़ो।", "Chai peene do yaar. | चाय पीने दो यार।", "Hehe, gudgudi! | हे हे, गुदगुदी!"],
  angry: ["Bas! Bug raise kar dunga! | बस! बग रेज़ कर दूँगा!", "Ab bahut ho gaya! | अब बहुत हो गया!"],
  lift:  ["Neeche utaro! | नीचे उतारो!", "Arre arre arre! | अरे अरे अरे!"],
  chat:  ["Kuch bolo na, bore ho raha hoon! | कुछ बोलो ना, बोर हो रहा हूँ!", "Naam lo mera: Dholu Bhai! | नाम लो मेरा, ढोलू भाई!", "Joke sunaun kya? | जोक सुनाऊँ क्या?", "Ek chai aur? | एक चाय और?", "Aaj Friday hai kya? | आज फ़्राइडे है क्या?"],
  water: ["Paani piyo! | पानी पियो!", "Paani break, abhi. | पानी ब्रेक, अभी।"]
};
{ // line('ice') gives a random line, without repeats until the whole list has been used.
  const bags = {}; window.SPOKEN = {};
  for (const k in LINES) LINES[k] = LINES[k].map(s => { const [a, b] = s.split('|').map(x => x.trim()); if (b) SPOKEN[a] = b; return a; });
  window.line = k => { const b = bags[k]?.length ? bags[k] : bags[k] = LINES[k].map(t => [Math.random(), t]).sort((a, b) => a[0] - b[0]).map(p => p[1]); return b.pop(); };
}
