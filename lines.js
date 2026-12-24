// Everything they say: "what the bubble shows | what the voice says". Add as many lines as you like to any list.
window.LINES = {
  // ---- On the ice step ----
  ice: [
    "Thanda thanda, mujhe achha lag raha hai! | ठंडा ठंडा, मुझे अच्छा लग रहा है!", "Ooh, baraf! Thandi thandi! | ऊह, बर्फ़! ठंडी ठंडी!", "Wah, AC wali seedhi! | वाह, ए सी वाली सीढ़ी!",
    "Shimla aa gayi kya main? | शिमला आ गई क्या मैं?", "Kulfi ban jaungi yahan! | कुल्फ़ी बन जाऊँगी यहाँ!", "Brrr! Sweater kahan hai mera? | बर्र! स्वेटर कहाँ है मेरा?",
    "Snow princess aa gayi! | स्नो प्रिंसेस आ गई!", "Koi rooh afza daal do is par! | कोई रूह अफ़ज़ा डाल दो इस पर!", "Yahin ghar bana lun kya? | यहीं घर बना लूँ क्या?",
    "Meri chai ab iced tea hai! | मेरी चाय अब आइस्ड टी है!", "Penguin jaisi lag rahi hoon na? | पेंगुइन जैसी लग रही हूँ ना?", "Snowman banayein? | स्नोमैन बनाएँ?",
    "Daant kit-kit kar rahe hain! | दाँत किट किट कर रहे हैं!", "Free ka Kashmir trip! | फ़्री का कश्मीर ट्रिप!", "Naak laal ho gayi meri! | नाक लाल हो गई मेरी!"
  ],
  // ---- On the fire step ----
  fire: [
    "Ouch! Garam garam lag gayi! | आउच! गरम गरम लग गई!", "Ouch mummy! Main jal gayi! | आउच मम्मी! मैं जल गई!", "Aag! Aag! Bhaago! | आग! आग! भागो!",
    "Tandoori Mishti ban gayi main! | तंदूरी मिष्टी बन गई मैं!", "Haaye, mere naye boots! | हाय, मेरे नए बूट्स!", "Yeh seedhi hai ya tandoor?! | ये सीढ़ी है या तंदूर?",
    "Paani lao! Jaldi lao! | पानी लाओ! जल्दी लाओ!", "Santa ji, bachao! | सैंटा जी, बचाओ!", "Oye hoye hoye, garam! | ओए होए होए, गरम!",
    "Main bhutta nahi hoon, yaar! | मैं भुट्टा नहीं हूँ, यार!", "Popcorn jaisi uchhal rahi hoon! | पॉपकॉर्न जैसी उछल रही हूँ!", "Dilli ki June bhi isse thandi hai! | दिल्ली की जून भी इससे ठंडी है!",
    "Mummy, garmi lag rahi hai! | मम्मी, गर्मी लग रही है!", "Chai garam chahiye thi, main nahi! | चाय गरम चाहिए थी, मैं नहीं!", "Kisne gas on chhodi?! | किसने गैस ऑन छोड़ी?"
  ],
  // ---- Toffee time ----
  tired: [
    "Bas yaar! Abhi na baraf, na aag. Mujhe Santa ke paas jaane do, toffee khani hai! | बस यार! अभी ना बर्फ़ का गोला, ना आग का गोला। मुझे सैंटा के पास जाने दो, मुझे टॉफ़ी खानी है!",
    "Thak gayi main! Santa ji toffee baant rahe hain, main ja rahi hoon! | थक गई मैं! सैंटा जी टॉफ़ी बाँट रहे हैं, मैं जा रही हूँ!",
    "Break time! Abhi gole mat banana, toffee khane do! | ब्रेक टाइम! अभी गोले मत बनाना, मुझे टॉफ़ी खाने दो!"
  ],
  toSanta: ["Yay! Santa ji, main aa rahi hoon! | ये! सैंटा जी, मैं आ रही हूँ!", "Toffee! Toffee! Toffee! | टॉफ़ी! टॉफ़ी! टॉफ़ी!"],
  ask: ["Santa ji, ek toffee do na! | सैंटा जी, एक टॉफ़ी दो ना!", "Santa ji, mere liye bhi! | सैंटा जी, मेरे लिए भी!"],
  eat: ["Mmm, strawberry wali! | म्म, स्ट्रॉबेरी वाली!", "Yummy! Ek aur! | यम्मी! एक और!", "Nom nom nom! | नोम नोम नोम!", "Yeh sabse achhi hai! | ये सबसे अच्छी है!", "Kisi ko nahi dungi! | किसी को नहीं दूँगी!"],
  busy: ["Disturb mat karo! Toffee kha rahi hoon! | डिस्टर्ब मत करो! टॉफ़ी खा रही हूँ!", "Pehle toffee, phir naach! | पहले टॉफ़ी, फिर नाच!", "Ruko na! Do minute! | रुको ना! दो मिनट!", "Shhh! Toffee time hai! | श्श! टॉफ़ी टाइम है!"],
  ready: ["Ho gaya! Ab nachao, ya baraf pe kudao! | हो गया! अब नचाओ, या बर्फ़ पे कुदाओ!", "Pet full! Ab baraf ya aag, kuch bhi lao! | पेट फ़ुल! अब बर्फ़ या आग, कुछ भी लाओ!", "Toffee power! Chalo khelte hain! | टॉफ़ी पावर! चलो खेलते हैं!"],
  santa: ["Ho ho ho! Merry Christmas! | हो हो हो! मेरी क्रिसमस!", "Ho ho ho! Toffee lo, toffee! | हो हो हो! टॉफ़ी लो, टॉफ़ी!", "Kaun achha bachcha hai? | कौन अच्छा बच्चा है?"],
  santaGift: [ // somebody tapped Santa
    "Yeh lo! Merry Christmas! | हो हो हो! ये लो, मेरी क्रिसमस!", "Yeh toffee sirf tumhare liye! | हो हो हो! ये टॉफ़ी सिर्फ़ तुम्हारे लिए!", "Merry Christmas! Meetha khao, khush raho! | हो हो हो! मेरी क्रिसमस! मीठा खाओ, खुश रहो!"
  ],
  santaGive: ["Yeh lo beta, toffee! | ये लो बेटा, टॉफ़ी!", "Ho ho ho! Mishti ke liye mithai! | हो हो हो! मिष्टी के लिए मिठाई!"],
  // ---- You asked for a step that isn't there ----
  noIce: [
    "Baraf ka gola pehle bana toh do! Mujhe kyun snowball bana rahe ho? | बर्फ़ का गोला पहले बना तो दो! मुझे क्यों स्नोबॉल बना रहे हो आप?", "Baraf hai kahan? Fridge mein koodun kya? | बर्फ़ है कहाँ? फ्रिज में कूदूँ क्या?",
    "Bina baraf ke kahan koodun? Ice dabao! | बिना बर्फ़ के कहाँ कूदूँ? आइस दबाओ!", "Baraf pighal gayi! Nayi banao na! | बर्फ़ पिघल गई! नई बनाओ ना!"
  ],
  noFire: [
    "Aag ka gola hai hi nahi! Kahan koodun? Tere sir pe? | आग का गोला है ही नहीं! मैं कहाँ कूदूँ? तेरे सिर पे कूदूँ क्या?", "Aag kahan hai? Santa ke packet mein? | आग कहाँ है? सैंटा के पैकेट में?",
    "Shukar hai, aag hai hi nahi! Bach gayi main! | शुक्र है, आग है ही नहीं! बच गई मैं!", "Pehle aag toh banao! Fire dabao! | पहले आग तो बनाओ! फ़ायर दबाओ!"
  ],
  none: ["Koi gola hai hi nahi! Pehle banao! | कोई गोला है ही नहीं! पहले बनाओ!"],
  // ---- Going, falling, landing ----
  goIce:  ["Chalo, baraf pe chalte hain! | चलो, बर्फ़ पे चलते हैं!", "Yay! Thandi seedhi! | ये! ठंडी सीढ़ी!", "Yeh lo, aa gayi main! | ये लो, आ गई मैं!"],
  goFire: ["Aag pe? Pagal ho kya? Theek hai! | आग पे? पागल हो क्या? ठीक है!", "Mummy ko mat batana! | मम्मी को मत बताना!", "Tum dost ho ya dushman? | तुम दोस्त हो या दुश्मन?"],
  crack:   ["Yeh kya awaaz thi? | ये क्या आवाज़ थी?", "Arre, toot rahi hai! | अरे, टूट रही है!", "Hilo mat, hilo mat! | हिलो मत, हिलो मत!", "Kuch toh gadbad hai! | कुछ तो गड़बड़ है!"],
  iceFall: ["Baraf ne dhokha de diya! | बर्फ़ ने धोखा दे दिया!", "Yeh seedhi kisne test ki thi?! | ये सीढ़ी किसने टेस्ट की थी?", "Teen second bhi nahi tiki! | तीन सेकंड भी नहीं टिकी!"],
  swapped: ["Oho, baraf ka gola! Nahi, yeh toh aag hai! | ओहो, बर्फ़ का गोला! नहीं, ये तो आग है!", "Baraf boli thi, aag nikli! Dhokha! | बर्फ़ बोली थी, आग निकली! धोखा!", "Arre! Yeh toh aag ka gola hai! | अरे! ये तो आग का गोला है!"],
  cooled:  ["Hash! Ab thandi hawa lag rahi hai. | हाश! अब ठंडी हवा लग रही है।", "Bach gayi! Ab thoda thand hai. | बच गई! अब थोड़ी ठंड है।", "Dhuaan nikal raha hai kya mujhse? | धुआँ निकल रहा है क्या मुझसे?", "Snow! Shukar hai snow hai! | स्नो! शुक्र है स्नो है!"],
  fall:  ["Arre! Meri chai gir gayi! | अरे! मेरी चाय गिर गई!", "Oye! Main baithi thi wahan! | ओए! मैं बैठी थी वहाँ!", "Window kisne hatayi?! | विंडो किसने हटाई?", "Kursi kheench li! Santa se shikayat karungi! | कुर्सी खींच ली! सैंटा से शिकायत करूँगी!"],
  // ---- Conversation ----
  how:    ["Mast! Bas chai thandi ho gayi. | मस्त! बस चाय ठंडी हो गई।", "Badhiya! Jab tak aag se door hoon. | बढ़िया! जब तक आग से दूर हूँ।", "Ekdum first class! Tum batao? | एकदम फ़र्स्ट क्लास! तुम बताओ?"],
  name:   ["Main Mishti! Naam bhi meetha, main bhi! | मैं मिष्टी! नाम भी मीठा, मैं भी!"],
  hello:  ["Hello! Main Mishti! | हेलो! मैं मिष्टी!", "Namaste! Khelna hai? | नमस्ते! खेलना है?"],
  joke:   [
    "Santa ki billi ka naam kya hai? Santa Claws! | सैंटा की बिल्ली का नाम क्या है? सैंटा क्लॉज़!", "Snowman ko garmi mein kya kehte hain? Paani! | स्नोमैन को गर्मी में क्या कहते हैं? पानी!",
    "Wifi aur mummy, dono door jaate hi yaad aate hain! | वाई फ़ाई और मम्मी, दोनों दूर जाते ही याद आते हैं!", "Teacher boli khadi ho jao. Main boli, seedhi toot jayegi! | टीचर बोलीं खड़ी हो जाओ। मैं बोली, सीढ़ी टूट जाएगी!",
    "Bug mila toh tester khush, developer behosh! | बग मिला तो टेस्टर खुश, डेवलपर बेहोश!"
  ],
  dance:  ["Music bajao! Mishti ka dance dekho! | म्यूज़िक बजाओ! मिष्टी का डांस देखो!", "Side do, side do! Star aa rahi hai! | साइड दो, साइड दो! स्टार आ रही है!", "Jingle bell, jingle bell, thumka maar ke! | जिंगल बेल, जिंगल बेल, ठुमका मार के!"],
  chai:   ["Meri chai pe nazar mat daalo! | मेरी चाय पे नज़र मत डालो!", "Adrak wali banana, haan! | अदरक वाली बनाना, हाँ!"],
  hop:    ["Yeh lo, kood gayi! | ये लो, कूद गई!", "Hup! Aur upar? | हप! और ऊपर?"],
  ok:     ["Theek hai, boss! | ठीक है, बॉस!", "Aa rahi hoon! | आ रही हूँ!"],
  huh:    ["Kya bola? Kaan mein toffee chali gayi! | क्या बोला? कान में टॉफ़ी चली गई!"],
  // ---- Everything else ----
  poke:  ["Haan bolo? | हाँ बोलो?", "Hehe, gudgudi! | हे हे, गुदगुदी!", "Chai peene do yaar. | चाय पीने दो यार।"],
  angry: ["Bas! Santa se shikayat kar dungi! | बस! सैंटा से शिकायत कर दूँगी!", "Ab bahut ho gaya! | अब बहुत हो गया!"],
  lift:  ["Neeche utaro! | नीचे उतारो!", "Arre arre arre! | अरे अरे अरे!"],
  chat:  ["Kitni pyaari snow hai! | कितनी प्यारी स्नो है!", "Santa ji kya laaye honge? | सैंटा जी क्या लाए होंगे?", "Joke sunaun kya? | जोक सुनाऊँ क्या?", "Kuch karo na, bore ho rahi hoon! | कुछ करो ना, बोर हो रही हूँ!"],
  water: ["Paani piyo! | पानी पियो!", "Paani break, abhi. | पानी ब्रेक, अभी।"]
};
{ // line('ice') gives a random line, without repeats until the whole list has been used.
  const bags = {}; window.SPOKEN = {};
  for (const k in LINES) LINES[k] = LINES[k].map(s => { const [a, b] = s.split('|').map(x => x.trim()); if (b) SPOKEN[a] = b; return a; });
  window.line = k => { const b = bags[k]?.length ? bags[k] : bags[k] = LINES[k].map(t => [Math.random(), t]).sort((a, b) => a[0] - b[0]).map(p => p[1]); return b.pop(); };
}
