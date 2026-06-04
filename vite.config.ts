import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { GoogleGenAI } from "@google/genai";

function getLocalMeowsalResponse(userMsg: string, slideContent: string, language: string): string {
  const msg = userMsg.toLowerCase();
  const slide = slideContent.toLowerCase();

  const isAr = language === 'ar';
  const isFr = language === 'fr';

  if (isAr) {
    if (msg.includes("عشوائي") || msg.includes("العشوائي")) {
      return "مواء! التوزيع العشوائي هو المعيار الذهبي في وزارتنا. من خلال تخصيص المشاركين عشوائياً، نقضي تماماً على 'انحياز الاختيار' المزعج للعلماء الصغار. إنها طريقة دقيقة وصارمة علمياً! 🐾";
    }
    if (msg.includes("انحياز") || msg.includes("اختيار") || msg.includes("تحيز")) {
      return "انحياز الاختيار هو العدو الأكبر لتقييم السياسات! إذا كانت المجموعة التجريبية تختلف مسبقاً عن المجموعة الضابطة، فلن نعرف أدنى أثر لسياساتنا. العشوائية تحل هذا تماماً! 🐱";
    }
    if (msg.includes("أثر") || msg.includes("تقييم")) {
      return "الأثر الحقيقي هو الفرق بين ما حدث للمشاركين وما كان سيحدث لهم لولا البرنامج (السيناريو المقابل). نحن في الوزارة نقيس الأدلة الصلبة والReceipts! 📊";
    }
    return "مواء! هذا سؤال متميز جداً من باحث مستقبلي ذكي! دعنا نستمر في تحليل الأدلة ومواجهة التحديات معاً. هل لديك أي استفسار آخر عن العشوائية أو انحياز الاختيار؟ 🐾";
  }

  if (isFr) {
    if (msg.includes("random") || msg.includes("aléatoire")) {
      return "Miaou ! La randomisation est la règle d'or de mon Ministère. En répartissant les chatons au hasard, nous éliminons complètement le biais de sélection. C'est propre, rigoureux et indiscutable ! 🐾";
    }
    if (msg.includes("biais") || msg.includes("sélection")) {
      return "Le biais de sélection est le grand ennemi de l'évaluation d'impact. Si vos groupes de traitement et de contrôle diffèrent à l'origine, vos résultats sont faussés. Il nous faut de la rigueur ! 🐱";
    }
    if (msg.includes("impact") || msg.includes("évaluation")) {
      return "L'impact est la différence causale nette. Dans mon Ministère, nous ne mesurons pas l'espoir ou le hasard, mais les faits empiriques mesurables ! 📊";
    }
    return "Miaou ! C'est une excellente question pour un esprit rigoureux. Continuons à traquer les biais de sélection et à rassembler des preuves scientifiques ! As-tu d'autres doutes ? 🐾";
  }

  // English fallback
  if (msg.includes("random") || msg.includes("rct") || msg.includes("allocation")) {
    return "Meow! Randomization is the absolute gold standard of the Ministry of Impact Evaluation. By randomly dividing our subjects into treatment and control groups, we completely eliminate the pesky Selection Bias. It is beautiful, precise, and scientifically pristine—just like a freshly groomed coat! 🐾";
  }
  if (msg.includes("bias") || msg.includes("selection")) {
    return "Selection bias is the giant stray dog of impact evaluation! It sneaks in when the treatment group and comparison group differ in ways other than the policy itself. We cannot measure true impact if your groups are fundamentally different from the start! 🐱";
  }
  if (msg.includes("auntie") || msg.includes("meowda")) {
    return "Auntie Meowda is lovable, but oh-so-skeptical! She demands receipts for everything. In the Ministry, we love her skepticism because it forces us to find bulletproof, randomized evidence to quiet the critics. 👵";
  }
  if (msg.includes("impact") || msg.includes("evaluation") || msg.includes("measure")) {
    return "Impact is the difference in outcomes that can be solely attributed to our program. We don't measure hope; we measure outcomes against a rigorous counterfactual comparison. 📊";
  }
  if (msg.includes("sample") || msg.includes("power") || msg.includes("size")) {
    return "Sample size determines statistical power! If we only test our policy on three kittens, we can't prove anything. We need larger sample groups to detect true, statistically significant impacts. Math doesn't lie! 📈";
  }
  if (msg.includes("p-value") || msg.includes("significance") || msg.includes("statistical")) {
    return "A p-value tells us the likelihood that our observed policy impact was just a lucky roll of the yarn ball. If the p-value is above 0.05, Auntie Meowda will laugh us out of the room! Keep those p-values low and significant. 🐈";
  }
  if (msg.includes("counterfactual") || msg.includes("comparison")) {
    return "Ah! The famous counterfactual — what would have happened to the kittens had they NOT received the treatment. Since we cannot build a time machine, we use a beautifully randomized comparison group as our counterfactual proxy! 🧬";
  }

  // Contextual fallback based on slide content keywords
  if (slide.includes("selection") || slide.includes("bias")) {
    return "Regarding this slide content: we must always remember that selection bias arises when individuals self-select into programs. The energetic kittens choose to play, and the tired ones rest! Random allocation solves this entirely. 🐾";
  }
  if (slide.includes("random") || slide.includes("rct")) {
    return "Looking closely at our current slide on Randomization, recuerden—we randomize to ensure that both treatment and control groups have identical baseline characteristics. That is how we get pristine causal estimates! 🐾";
  }
  if (slide.includes("evidence") || slide.includes("data")) {
    return "Empirical evidence is our core shield! Without data, we are just another cat chasing a laser pointer. We need clean, unbiased data to show actual progress. 📊";
  }

  return "Meow! That is a brilliant question. As high policy maker, let me tell you that in the Ministry of Impact Evaluation, we analyze all doubts with strict empirical scientific rigor. Ask me about Randomization, Selection Bias, RCTs, or Auntie Meowda's receipt collection! 🐾";
}

function getLocalMeowsalAssistResponse(mode: 'simplify' | 'deep-dive', slideContent: string, language: string): string {
  const isAr = language === 'ar';
  const isFr = language === 'fr';

  if (mode === 'simplify') {
    if (isAr) {
      return "مواء! دعني أبسّط لك هذا المفهوم المعقد مثل قطة صغيرة تشرح خيوط الصوف:\n\n1. موازنة المجموعات: نوزع الأشخاص عشوائياً كرمي حجر النرد لضمان العدالة.\n2. لا انحياز: نمنع الأذكياء والنشيطين من التجمع بمفردهم وخداعنا.\n3. النتيجة الصافية: نقيس بدقة متوازنة مئة بالمائة أثر التجربة! 🐾";
    }
    if (isFr) {
      return "Miaou ! Simplifions cela pour un petit chaton :\n\n1. Des groupes égaux : La chance décide qui participe, pas le choix humain.\n2. Zéro biais : On élimine le favoritisme et les écarts invisibles.\n3. Preuve nette : On mesure l'effet réel causal de notre programme ! 🐾";
    }
    return "Meow! Let me simplify this slide for a 5-year-old kitten:\n\n1. **Random Mix**: We roll a yarn ball to divide subjects fairly, so no group has a sneaky advantage.\n2. **No Selection Bias**: We prevent the energetic kittens from choosing where they go. It's fully impartial!\n3. **Pristine Measures**: By comparing pure, random groups, we measure true causal impacts cleanly. 🐾";
  } else {
    if (isAr) {
      return "تحليل أكاديمي معمق من ديوان الوزير:\n\nبناءً على النظريات التجريبية المتينة لـ (Duflo, Banerjee, Kremer 2019)، يُعد التوزيع العشوائي (RCT) الركيزة الأساسية لتأسيس السيناريو المقابل (Counterfactual) الموثوق به.\n\n- نموذج روبن السببي: نتحكم في المتغيرات غير الملاحظة لضمان التكافؤ الأصلي.\n- قوة الاختبار: حجم العينة الكافي يقلل من احتمالية أخطاء النوع الأول والنوع الثاني.\n- مرئيات السياسة: توفير أدلة قاطعة صلبة للجهات المانحة للقضاء على الهدر المالي. 📊";
    }
    if (isFr) {
      return "Analyse académique rigoureuse du Ministère :\n\nSelon le cadre théorique de Duflo, Banerjee et Kremer (2019), la randomisation résout le problème fondamental de l'évaluation d'impact en simulant un contre-factuel parfait.\n\n- Biais d'attrition & Sélection : Éliminés à l'origine par l'assignation orthogonale.\n- Puissance statistique : Absolument requise pour légitimer les écarts de moyennes d'indicateurs.\n- Décision empirique : Transformer l'intuition politique en preuves mathématiques incontestables. 📊";
    }
    return "Rigorous Academic Deep-Dive from the Minister's Desk:\n\nDrawing on the empirical frameworks of Nobel laureates Duflo, Banerjee, and Kremer (2019), randomized evaluation stands as the gold standard for establishing causal inference:\n\n- **Rubin Causal Model**: Random assignment ensures the orthogonal distribution of both observed and unobserved characteristics, resolving the fundamental program evaluation problem.\n- **Counterfactual Proxy**: The randomized control group serves as a mathematically unbiased proxy for what would have occurred in the program's absence.\n- **Statistical Power**: Adequate sample size and compliance rates are paramount to avoid Type II errors and secure robust p-values (p < 0.05). 📊";
  }
}

function getLocalMemoResponse(userName: string, levelTitle: string, language: string): string {
  const isAr = language === 'ar';
  const isFr = language === 'fr';

  if (isAr) {
    return `# مذكرة سياسات تنفيذية عاجلة

**إلى:** السيد رئيس الوزراء  
**من:** محلل السياسات الأول، **${userName}**  
**الموضوع:** استكمال الوحدة التدريبية التنفيذية بنجاح: **"${levelTitle}"**  
**بتاريخ:** ${new Date().toLocaleDateString('ar')}

---

### أولاً: ملخص تنفيذي
نتشرف بإحاطة سيادتكم علماً بأننا قد أتممنا بنجاح التدريب المكثف تحت إشراف معالي وزير تقييم الأثر **المستشار مياوسال**. تم اكتساب وتطبيق المنهجيات التجريبية الحديثة لتقييم السياسات العامة بدقة علمية متناهية.

### ثانياً: أبرز المخرجات والتعلم
1. **صياغة السيناريو المقابل (Counterfactual)**: فهم عميق لما كان سيحدث في غياب التدخل، وهو المقر الرئيسي لتفادي الأخطاء التقديرية.
2. **تحييد انحياز الاختيار (Selection Bias)**: تجنب الأخطاء الشائعة في الإسناد غير العشوائي بإدخال آليات التخصيص العشوائي.
3. **التصميم العشوائي الممنهج (RCT)**: محاكاة معايير Duflo, Banerjee, Kremer لتحديد الأثر السببي الصافي بدقة مقنعة للجهات التمويلية.

### ثالثاً: توصيات التطبيق العملي
- تطبيق التقييم التجريبي الفوري على كافة المشاريع التنموية الحالية قبل التوسع الرأسي لها.
- اعتماد الشفافية الإحصائية ومطالبة الإدارات التنفيذية بـ " receipts " (الأدلة الإحصائية الدامغة) لمنع الهدر.

---
🐾 *معتمد وموقع بصمة المخالب من معالي وزير تقييم الأثر مياوسال*`;
  }

  if (isFr) {
    return `# MÉMORANDUM DE POLITIQUE PUBLIQUE

**À l'attention de:** Monsieur le Premier Ministre  
**De la part de:** Analyste Principal des Politiques, **${userName}**  
**Objet:** Rapport de fin de formation analytique : **"${levelTitle}"**  
**Date:** ${new Date().toLocaleDateString('fr')}

---

### I. RÉSUMÉ EXÉCUTIF
Nous avons le plaisir de vous informer de la complétion réussie du module de formation intensive sous la supervision rigoureuse de **Minister Meowsal**. Les compétences acquises garantissent une évaluation d'impact scientifique et éliminent les décisions intuitives non sourcées.

### II. ACQUISITIONS CLÉS
1. **Le Contre-factuel Idéal** : Établissement d'un cadre de comparaison robuste pour isoler l'effet net réel de nos réformes.
2. **Rigueur Économétrique** : Application directe des méthodes de Duflo et Banerjee (2019) pour éradiquer définitivement le biais de sélection.
3. **Preuves Empiriques** : Analyse et calcul de la puissance statistique requise pour justifier les allocations budgétaires.

### III. RECOMMANDATIONS INSTITUTIONNELLES
- Exiger des audits d'impact randomisés pour tout nouveau programme public majeur.
- Rejeter tout rapport d'évaluation ne présentant pas de preuves empiriques solides ("Receipts").

---
🐾 *Approuvé et signé par empreinte officielle par le Ministre Meowsal*`;
  }

  return `# POLICY MEMORANDUM (EXECUTIVE UPDATE)

**TO:** The Prime Minister  
**FROM:** Senior Policy Analyst, **${userName}**  
**SUBJECT:** Successful Completion of Training Module: **"${levelTitle}"**  
**DATE:** ${new Date().toLocaleDateString('en')}

---

### I. EXECUTIVE SUMMARY
I am pleased to formally report the successful completion of the executive impact evaluation training under the strict oversight of **Minister Meowsal**. Our office is now equipped with the mathematical and practical tools to audit and design bulletproof policies using causal inference.

### II. KEY ACQUISITIONS & FOUNDATIONAL CONCEPTS
1. **Establishing the Counterfactual**: Mastering the science of comparing outcomes to a valid proxy of what would have happened in the program’s absence.
2. **Mitigating Selection Bias**: Eliminating systematic differences between baseline groups using robust allocation mechanisms.
3. **Rigorous RCT Frameworks**: Aligning our public program evaluations with the Nobel-prize-winning frameworks of *Duflo, Banerjee, and Kremer (2019)* to secure factual empirical receipts.

### III. POLICY RECOMMENDATIONS
- Ensure all pilot policies utilize randomized allocation before deploying nationwide budgets.
- Mandate standard checklist thresholds for statistical significance ($p < 0.05$) to eradicate wasted expenditures on ineffective programs.

---
🐾 *Approved and Claw-Signed by Minister Meowsal, Ministry of Impact Evaluation*`;
}

async function callViteGeminiApi({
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
  const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 seconds SDK timeout

  try {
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
      return response.text;
    }
    throw new Error('Empty response from SDK');
  } catch (sdkError: any) {
    clearTimeout(timeoutId);

    // REST Fallback in Vite config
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
    const restTimeoutId = setTimeout(() => restController.abort(), 20000); // 20 seconds REST timeout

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

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [
        react()
      ],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
