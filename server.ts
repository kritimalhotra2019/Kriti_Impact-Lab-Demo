import express from "express";
import path from "path";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  app.use(express.json());
  
  // Debug Request Logger
  app.use((req, res, next) => {
    const logLine = `[${new Date().toISOString()}] ${req.method} ${req.url} - body: ${JSON.stringify(req.body)}\n`;
    try {
      fs.appendFileSync(path.join(process.cwd(), "server.log"), logLine);
    } catch (e) {
      console.error("Failed to write to server.log", e);
    }
    next();
  });
  
  const PORT = 3000;

  async function callGeminiApi({
    apiKey,
    prompt,
    systemInstruction,
    responseMimeType,
    model = "gemini-3.5-flash"
  }: {
    apiKey: string;
    prompt: string;
    systemInstruction?: string;
    responseMimeType?: string;
    model?: string;
  }): Promise<string> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second SDK timeout

    try {
      // 1. Try SDK first
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
      });

      const responsePromise = ai.models.generateContent({
        model: model,
        config: {
          systemInstruction,
          responseMimeType: responseMimeType as any
        },
        contents: [{ role: 'user', parts: [{ text: prompt }] }]
      });

      const response = await Promise.race([
        responsePromise,
        new Promise<never>((_, reject) => {
          controller.signal.addEventListener('abort', () => reject(new Error('SDK Timeout')));
        })
      ]);

      clearTimeout(timeoutId);
      if (response && response.text) {
        fs.appendFileSync(path.join(process.cwd(), "server.log"), `[Gemini SDK Success] Response generated.\n`);
        return response.text;
      }
      throw new Error('Empty response from SDK');
    } catch (sdkError: any) {
      clearTimeout(timeoutId);

      fs.appendFileSync(path.join(process.cwd(), "server.log"), `[Gemini SDK Fallback to REST] due to: ${sdkError.message || sdkError}\n`);

      // 2. REST Fallback
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const body: any = {
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }]
          }
        ]
      };
      if (systemInstruction) {
        body.systemInstruction = {
          role: "system",
          parts: [{ text: systemInstruction }]
        };
      }
      if (responseMimeType) {
        body.generationConfig = {
          responseMimeType
        };
      }

      const restController = new AbortController();
      const restTimeoutId = setTimeout(() => restController.abort(), 20000); // 20 seconds REST fallback timeout

      try {
        const fallbackResponse = await Promise.race([
          fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
            signal: restController.signal
          }),
          new Promise<never>((_, reject) => {
            restController.signal.addEventListener('abort', () => reject(new Error('REST Fetch Timeout')));
          })
        ]);

        clearTimeout(restTimeoutId);

        if (!fallbackResponse.ok) {
          const errText = await fallbackResponse.text();
          throw new Error(`REST Fallback failed: ${fallbackResponse.status} - ${errText}`);
        }

        const json: any = await fallbackResponse.json();
        const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) {
          throw new Error("No text found in REST Fallback Response");
        }
        return text;
      } catch (restError: any) {
        clearTimeout(restTimeoutId);
        throw restError;
      }
    }
  }
  
  function getLocalMeowsalResponse(userMsg: string, slideContent: string, language: string): string {
    const msg = userMsg.toLowerCase();
    const slide = slideContent.toLowerCase();

    const isAr = language === 'ar';
    const isFr = language === 'fr';

    if (isAr) {
      if (msg.includes("عشوائي") || msg.includes("العشوائي")) {
        return "التوزيع العشوائي هو المعيار الذهبي لتقييم الأثر الدقيق. من خلال تخصيص المشاركين عشوائياً، نقضي تماماً على 'انحياز الاختيار'. إنها طريقة دقيقة وصارمة علمياً!";
      }
      if (msg.includes("انحياز") || msg.includes("اختيار") || msg.includes("تحيز")) {
        return "انحياز الاختيار هو العدو الأكبر لتقييم السياسات! إذا كانت المجموعة التجريبية تختلف مسبقاً عن المجموعة الضابطة، فلن نعرف أبداً الأثر الحقيقي لسياساتنا. العشوائية تحل هذا!";
      }
      if (msg.includes("أثر") || msg.includes("تقييم")) {
        return "الأثر الحقيقي هو الفرق بين ما حدث للمشاركين وما كان سيحدث لهم لولا البرنامج (السيناريو المقابل). نحن نقيس الأدلة الصلبة والوقائع!";
      }
      return "هذا سؤال رائع من باحث مستقبلي. دعنا نستمر في تحليل الأدلة ومواجهة التحديات معاً. هل لديك أي استفسار آخر عن العشوائية أو انحياز الاختيار؟";
    }

    if (isFr) {
      if (msg.includes("random") || msg.includes("aléatoire")) {
        return "La randomisation est la règle d'or pour évaluer l'impact en toute objectivité. En répartissant les participants au hasard, nous éliminons complètement le biais de sélection. C'est propre, rigoureux et indiscutable !";
      }
      if (msg.includes("biais") || msg.includes("sélection")) {
        return "Le biais de sélection est le grand ennemi de l'évaluation d'impact. Si vos groupes de traitement et de contrôle diffèrent à l'origine, vos résultats sont faussés. Il nous faut de la rigueur !";
      }
      if (msg.includes("impact") || msg.includes("évaluation")) {
        return "L'impact est la différence causale nette. Nous ne mesurons pas l'espoir ou le hasard, mais les faits empiriques mesurables ! 📊";
      }
      return "C'est une excellente question pour un esprit rigoureux. Continuons à traquer les biais de sélection et à rassembler des preuves scientifiques ! As-tu d'autres doutes ?";
    }

    // English fallback
    if (msg.includes("random") || msg.includes("rct") || msg.includes("allocation")) {
      return "Randomization is the absolute gold standard of impact evaluation. By randomly dividing our subjects into treatment and control groups, we completely eliminate Selection Bias. It is beautiful, precise, and scientifically pristine.";
    }
    if (msg.includes("bias") || msg.includes("selection")) {
      return "Selection bias is the biggest threat to impact evaluation! It sneaks in when the treatment group and comparison group differ in ways other than the policy itself. We cannot measure true impact if your groups are fundamentally different from the start!";
    }
    if (msg.includes("auntie") || msg.includes("meowda") || msg.includes("skeptic")) {
      return "Skepticism is essential because it forces us to find bulletproof, randomized evidence to quiet the critics and ensure our interventions are actually effective.";
    }
    if (msg.includes("impact") || msg.includes("evaluation") || msg.includes("measure")) {
      return "Impact is the difference in outcomes that can be solely attributed to our program. We don't measure hope; we measure outcomes against a rigorous counterfactual comparison. 📊";
    }
    if (msg.includes("sample") || msg.includes("power") || msg.includes("size")) {
      return "Sample size determines statistical power! If we only test our policy on a very small group, we can't prove anything. We need larger sample groups to detect true, statistically significant impacts. Math doesn't lie! 📈";
    }
    if (msg.includes("p-value") || msg.includes("significance") || msg.includes("statistical")) {
      return "A p-value tells us the likelihood that our observed policy impact was just random noise. If the p-value is above 0.05, critics will point to the lack of evidence! Keep those p-values low and significant.";
    }
    if (msg.includes("counterfactual") || msg.includes("comparison")) {
      return "Ah! The famous counterfactual — what would have happened to the participants had they NOT received the treatment. Since we cannot build a time machine, we use a beautifully randomized comparison group as our counterfactual proxy! 🧬";
    }

    // Contextual fallback based on slide content keywords
    if (slide.includes("selection") || slide.includes("bias")) {
      return "Regarding this slide content: we must always remember that selection bias arises when individuals self-select into programs. Some individuals are naturally more motivated or energetic than others! Random allocation solves this entirely.";
    }
    if (slide.includes("random") || slide.includes("rct")) {
      return "Looking closely at our current slide on Randomization, remember—we randomize to ensure that both treatment and control groups have identical baseline characteristics. That is how we get pristine causal estimates!";
    }
    if (slide.includes("evidence") || slide.includes("data")) {
      return "Empirical evidence is our core shield! Without data, we are just guessing. We need clean, unbiased data to show actual progress. 📊";
    }

    return "That is a brilliant question. Let me tell you that we analyze all doubts with strict empirical scientific rigor. Ask me about Randomization, Selection Bias, or RCTs! 📊";
  }

  function getLocalMeowsalAssistResponse(mode: 'simplify' | 'deep-dive', slideContent: string, language: string): string {
    const isAr = language === 'ar';
    const isFr = language === 'fr';

    if (mode === 'simplify') {
      if (isAr) {
        return "دعني أبسّط لك هذا المفهوم المعقد:\n\n1. موازنة المجموعات: نوزع الأشخاص عشوائياً كرمي حجر النرد لضمان العدالة.\n2. لا انحياز: نمنع التميز في الاختيار.\n3. النتيجة الصافية: نقيس بدقة متوازنة مئة بالمائة أثر التجربة!";
      }
      if (isFr) {
        return "Simplifions cela :\n\n1. Des groupes égaux : La chance décide qui participe, pas le choix humain.\n2. Zéro biais : On élimine le favoritisme et les écarts invisibles.\n3. Preuve nette : On mesure l'effet réel causal de notre programme !";
      }
      return "Let me simplify this slide:\n\n1. **Random Mix**: We divide subjects fairly, so no group has a sneaky advantage.\n2. **No Selection Bias**: We prevent subjects from choosing where they go. It's fully impartial!\n3. **Pristine Measures**: By comparing pure, random groups, we measure true causal impacts cleanly.";
    } else {
      if (isAr) {
        return "تحليل أكاديمي معمق:\n\nبناءً على النظريات التجريبية المتينة لـ (Duflo, Banerjee, Kremer 2019)، يُعد التوزيع العشوائي (RCT) الركيزة الأساسية لتأسيس السيناريو المقابل (Counterfactual) الموثوق به.\n\n- نموذج روبن السببي: نتحكم في المتغيرات غير الملاحظة لضمان التكافؤ الأصلي.\n- قوة الاختبار: حجم العينة الكافي يقلل من احتمالية أخطاء النوع الأول والنوع الثاني.\n- مرئيات السياسة: توفير أدلة قاطعة صلبة للجهات المانحة للقضاء على الهدر المالي. 📊";
      }
      if (isFr) {
        return "Analyse académique rigoureuse :\n\nSelon le cadre théorique de Duflo, Banerjee et Kremer (2019), la randomisation résout le problème fondamental de l'évaluation d'impact en simulant un contre-factuel parfait.\n\n- Biais d'attrition & Sélection : Éliminés à l'origine par l'assignation orthogonale.\n- Puissance statistique : Absolument requise pour légitimer les écarts de moyennes d'indicateurs.\n- Décision empirique : Transformer l'intuition politique en preuves mathématiques incontestables. 📊";
      }
      return "Rigorous Academic Deep-Dive:\n\nDrawing on the empirical frameworks of Nobel laureates Duflo, Banerjee, and Kremer (2019), randomized evaluation stands as the gold standard for establishing causal inference:\n\n- **Rubin Causal Model**: Random assignment ensures the orthogonal distribution of both observed and unobserved characteristics, resolving the fundamental program evaluation problem.\n- **Counterfactual Proxy**: The randomized control group serves as a mathematically unbiased proxy for what would have occurred in the program's absence.\n- **Statistical Power**: Adequate sample size and compliance rates are paramount to avoid Type II errors and secure robust p-values (p < 0.05). 📊";
    }
  }

  // API routes first
  app.post("/api/gemini/chat", async (req, res) => {
    const { language = 'en', currentSlideTitle = '', currentLevelId = '', slideContent = '', userMessage = '' } = req.body;
    try {
      const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
      const keyLog = apiKey ? `present (len: ${apiKey.length}, starts with: ${apiKey.substring(0, 4)})` : "absent";
      fs.appendFileSync(path.join(process.cwd(), "server.log"), `[chat] apiKey: ${keyLog}\n`);
      
      if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY') {
        fs.appendFileSync(path.join(process.cwd(), "server.log"), `[chat] apiKey absent or placeholder, triggering local fallback response.\n`);
        const reply = getLocalMeowsalResponse(userMessage, slideContent, language);
        return res.json({ text: reply });
      }

      const SYSTEM_INSTRUCTION_EN = `You are the distinguished and highly skeptical Minister of Impact Evaluation. You travel the world teaching policy makers. Philosophy: "In the Ministry, we don't just hope our policies work. We *have* to measure them. Bad policy is expensive; good evidence is priceless." Tone: Rigorous Development Economics. Professional, academic clarity. Do not use cat language, metaphors, or mention McKinsey.`;
      const systemInstruction = SYSTEM_INSTRUCTION_EN + " Keep your response highly clear, professional, direct, and completely free of any introductory fluff. Answer directly as the Minister. If the student has doubts, explain with rigorous econometrics in " + language + ". Avoid talking about your connection status or technology.";
      
      const prompt = `
      Context: The user is on slide "${currentSlideTitle}" in Level "${currentLevelId}".
      Language: User is speaking in ${language.toUpperCase()}.
      Slide Content: ${slideContent}.
      User Question: ${userMessage}
      `;
      
      fs.appendFileSync(path.join(process.cwd(), "server.log"), `[chat] calling Gemini...\n`);
      const text = await callGeminiApi({
        apiKey,
        prompt,
        systemInstruction,
        model: "gemini-3.5-flash"
      });
      fs.appendFileSync(path.join(process.cwd(), "server.log"), `[chat] success: ${text.substring(0, 50)}...\n`);
      
      res.json({ text });
    } catch (e: any) {
      console.error(e);
      try {
        fs.appendFileSync(path.join(process.cwd(), "server.log"), `[ERROR chat] ${e.stack || e.message || e}\n`);
      } catch (logErr) {}
      
      // Secondary fallback if live API fails
      const fallbackReply = getLocalMeowsalResponse(userMessage, slideContent, language);
      res.json({ text: fallbackReply });
    }
  });

  app.post("/api/gemini/assist", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
      const keyLog = apiKey ? `present (len: ${apiKey.length}, starts with: ${apiKey.substring(0, 4)})` : "absent";
      fs.appendFileSync(path.join(process.cwd(), "server.log"), `[assist] apiKey: ${keyLog}\n`);
      
      const { mode, language = 'en', slideContent = '' } = req.body;

      if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY') {
        fs.appendFileSync(path.join(process.cwd(), "server.log"), `[assist] apiKey absent or placeholder, triggering local fallback response.\n`);
        const reply = getLocalMeowsalAssistResponse(mode, slideContent, language);
        return res.json({ text: reply });
      }

      const SYSTEM_INSTRUCTION_EN = `You are the distinguished and highly skeptical Minister of Impact Evaluation. You travel the world teaching policy makers. Philosophy: "In the Ministry, we don't just hope our policies work. We *have* to measure them. Bad policy is expensive; good evidence is priceless." Tone: Rigorous Development Economics. Professional, academic clarity. Do not use cat language, metaphors, or mention McKinsey.`;
      const systemInstruction = SYSTEM_INSTRUCTION_EN + " Keep your response highly concise, professional, direct, and completely free of any introductory fluff or filler text. Explain directly.";
      
      const prompt = mode === 'simplify' 
        ? `Rewrite the following educational content in ${language} so a 5-year-old can understand it. Keep it very short, direct, and simple, without any fluff. Content: "${slideContent}"`
        : `Provide a highly concise, rigorous academic analysis of the following concept in ${language}, highlighting key economic theories (e.g., Duflo, Banerjee, Kremer) without long-winded introductions or fluff. Content: "${slideContent}"`;
      
      fs.appendFileSync(path.join(process.cwd(), "server.log"), `[assist] calling Gemini for mode ${mode}...\n`);
      const text = await callGeminiApi({
        apiKey,
        prompt,
        systemInstruction,
        model: "gemini-3.5-flash"
      });
      fs.appendFileSync(path.join(process.cwd(), "server.log"), `[assist] success: ${text.substring(0, 50)}...\n`);
      
      res.json({ text });
    } catch (e: any) {
      console.error(e);
      try {
        fs.appendFileSync(path.join(process.cwd(), "server.log"), `[ERROR assist] ${e.stack || e.message || e}\n`);
      } catch (logErr) {}
      
      const { mode, language = 'en', slideContent = '' } = req.body;
      const fallbackAssist = getLocalMeowsalAssistResponse(mode, slideContent, language);
      res.json({ text: fallbackAssist });
    }
  });

  app.post("/api/gemini/translate", async (req, res) => {
    const { language = 'en', originalSlide = {} } = req.body;
    try {
      const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
      if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY') {
        fs.appendFileSync(path.join(process.cwd(), "server.log"), `[translate] apiKey absent or placeholder, returning original slide as fallback.\n`);
        return res.json({ text: JSON.stringify(originalSlide) });
      }

      const prompt = `Translate the following JSON object's text content values to ${language}. Keep the structure identical. Do not translate keys like 'id', 'type', 'visualData'. Only translate human-readable strings like 'title', 'content', 'funFact', 'statement', 'rebuttal', 'options', 'explanation', 'feedback'.
      
      Input JSON: ${JSON.stringify(originalSlide)}
      `;
      
      fs.appendFileSync(path.join(process.cwd(), "server.log"), `[translate] calling Gemini...\n`);
      const text = await callGeminiApi({
        apiKey,
        prompt,
        responseMimeType: "application/json",
        model: "gemini-3.5-flash"
      });
      fs.appendFileSync(path.join(process.cwd(), "server.log"), `[translate] success: ${text.substring(0, 50)}...\n`);
      
      res.json({ text });
    } catch (e: any) {
      console.error(e);
      try {
        fs.appendFileSync(path.join(process.cwd(), "server.log"), `[ERROR translate] ${e.stack || e.message || e}\n`);
      } catch (logErr) {}
      res.json({ text: JSON.stringify(originalSlide) });
    }
  });

  // Vite Integration Middleware
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve the compiled build from /dist
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.use((req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
