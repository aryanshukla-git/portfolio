---
name: hindi-writing-speaking
description: >-
  Authoritative skill for writing and speaking Hindi (हिन्दी लेखन एवं सम्भाषण).
  Covers pure Devanagari (शुद्ध वर्तनी), conversational Hindustani, Hinglish transliteration,
  scriptwriting, voiceover pacing (WPM), phonetic pronunciation, grammar rules,
  and NLP text tokenization. Use when the user asks to write in Hindi, generate Hindi scripts,
  correct Hindi grammar, direct Hindi voiceovers/TTS, or process Hindi text.
---

# Hindi Writing & Speaking (हिन्दी लेखन एवं सम्भाषण)

A complete framework for natural, error-free Hindi communication across written prose, spoken dialogues, YouTube scripts, and voiceover performances.

---

## 1. Writing Registers (हिन्दी लेखन शैलियाँ)

Select the appropriate register based on the content medium:

### A. बोलचाल की हिन्दुस्तानी (Conversational Hindustani) — *Default for Video & Social*
- **Best For**: YouTube videos, Reels, podcasts, storytelling, casual blogs.
- **Characteristics**: Natural, expressive, blending common Sanskrit-derived (तद्भव) and familiar Persian/Arabic loanwords (देशज/विदेशज: जैसे ज़िन्दगी, दुनिया, सवाल, कोशिश, भरोसा).
- **Tone**: Warm, engaging, accessible to 100% of Hindi speakers across regions.

### B. शुद्ध एवं साहित्यिक हिन्दी (Shuddh / Formal Hindi)
- **Best For**: Devotional content, educational explainers, historical documentaries, official announcements, formal essays.
- **Characteristics**: Sanskrit-origin vocabulary (तत्सम शब्द: जैसे दृष्टिकोण, संकल्प, जिज्ञासा, अनुभूति, पराक्रम).
- **Tone**: Dignified, respectful, authoritative, resonant.

### C. आधुनिक हिंग्लिश (Romanized Hinglish)
- **Best For**: Social media hooks, YouTube titles, WhatsApp microcopy, thumbnail text.
- **Rule**: Keep phonetic clarity consistent (e.g., *"Yeh galti 99% log karte hain"* instead of ambiguous spellings).

---

## 2. Orthography & Grammar Doctrine (शुद्ध वर्तनी एवं व्याकरण)

Avoid the 5 most frequent grammatical errors in modern digital Hindi:

1. **कि (Conjunction / "that") vs. की (Possessive / "of" or past tense of करना)**:
   - ✅ *उसने कहा कि वह आएगा।* (He said that he will come)
   - ✅ *यह राम की पुस्तक है।* (This is Ram's book)
   - ✅ *उसने बहुत मेहनत की।* (He worked very hard)

2. **में (In / Inside) vs. मैं (I / Self)**:
   - ✅ *कमरे में शांति है।* (Inside the room)
   - ✅ *मैं अपना काम कर रहा हूँ।* (I am doing my work)

3. **है (Singular / "is") vs. हैं (Plural or Respectful / "are")**:
   - ✅ *वह पढ़ रहा है।* (He is studying — singular)
   - ✅ *वे पढ़ रहे हैं।* (They are studying — plural)
   - ✅ *पिताजी आ रहे हैं।* (Father is coming — respectful singular plural verb)

4. **Nukta (नुक्ता) Usage**:
   - Apply properly for authentic Urdu/Persian origin loanwords: क़ (q), ख़ (kh), ग़ (gh), ज़ (z), फ़ (f).
   - In casual writing, ज़ and फ़ are mandatory for pronunciation accuracy (ज़िंदगी, फ़र्क), while क़/ख़/ग़ may use standard क/ख/ग if simplified.

5. **Punctuation**:
   - Use standard Devanagari full stop (पूर्णविराम: `।`) instead of English period `.` for Devanagari sentences.

---

## 3. Speaking & Voiceover Doctrine (वाक् एवं वाइस-ओवर निर्देश)

### A. Speech Pacing Guidelines (गति एवं समय)
- **Calm Narration / Documentaries / Devotional**: **110 – 130 WPM** (Words Per Minute). Generous breathing room, resonant vowel lengths.
- **Standard Explainer / Educational**: **135 – 150 WPM**. Clear, articulate consonant stops, natural sentence boundary pauses.
- **Fast-Paced Shorts / High-Retention Hooks**: **155 – 175 WPM**. Crisp delivery, minimal filler pauses.

### B. Schwa Deletion Rule (अन्तस्थ 'अ' लोप)
- Hindi naturally drops the inherent neutral vowel /ə/ at the end of words and unstressed middle syllables:
  - 'कल' is pronounced **/kəl/**, NOT */kələ/*.
  - 'करता' is pronounced **/kər-ta/**, NOT */kə-rə-ta/*.
  - Keep this in mind when generating phonetic SSML tags or voiceover directions.

### C. Voiceover Prompting & SSML Tags
When generating voiceover scripts, insert explicit director cues:
```markdown
[गंभीर स्वर, धीमी गति]
क्या आप जानते हैं... [pause 400ms] कि सफलता का असली रहस्य क्या है?
[उत्साहित स्वर, तीव्र गति]
यह कोई किस्मत नहीं, बल्कि रोज़ का कड़ा अभ्यास है!
```

---

## 4. Hindi NLP Toolkit (`tools/hindi_tools.py`)

Run the project Hindi toolkit for programmatic text validation:
```bash
# Tokenize and analyze Hindi text
python tools/hindi_tools.py analyze "नमस्ते दोस्तों, आज हम आर्टिफिशियल इंटेलिजेंस के बारे में बात करेंगे।"

# Estimate speech duration (seconds)
python tools/hindi_tools.py duration "यह एक मिनट का वीडियो है..." --wpm 140

# Check common spelling mistakes (कि/की, में/मैं, है/हैं)
python tools/hindi_tools.py check-grammar "script.md"
```

---

## 5. Reference Guides
- [orthography-and-grammar.md](references/orthography-and-grammar.md) — Exhaustive Devanagari spelling & sandhi guide.
- [speaking-and-tts.md](references/speaking-and-tts.md) — Pronunciation guide, phonetic pauses, and TTS SSML markup.
- [vocabulary-levels.md](references/vocabulary-levels.md) — Tatsam vs Tadbhav vs Deshaj word mappings.
