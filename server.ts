import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '1mb' }));

// Express v4 route handler for Gemini AI Teacher API
app.post('/api/teacher', async (req, res) => {
  try {
    const { question, userAnswer, mode, customPrompt, chatHistory } = req.body;

    if (!question) {
      return res.status(400).json({ error: 'Question data is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY가 설정되지 않았습니다. AI Studio Secrets 설정을 확인하세요.'
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    const subjectMap: Record<string, string> = {
      korean: '국어',
      math: '수학',
      english: '영어',
      social: '사회',
      science: '과학',
      ethics: '도덕'
    };

    const subjectName = subjectMap[question.subject] || question.subject;

    let userInstructionPrompt = '';

    if (mode === 'explain') {
      userInstructionPrompt = `
[과목]: 중졸 검정고시 ${subjectName}
[문제 번호]: ${question.questionNo}번
[단원/유형]: ${question.topicCategory || '기초 개념'}
[문제]: ${question.questionText}
${question.boxText ? `[보기/상자 내용]:\n${question.boxText}` : ''}
${question.passage ? `[지문]:\n${question.passage.title ? `<${question.passage.title}>` : ''}\n${question.passage.content}` : ''}
[선택지]:
1) ${question.options[0]?.text || ''}
2) ${question.options[1]?.text || ''}
3) ${question.options[2]?.text || ''}
4) ${question.options[3]?.text || ''}

[요청 사항]:
학생이 이 문제의 개념을 기초부터 쉽게 이해할 수 있도록 'GEMINI 선생님' 모드로 1:1 친절 과외 선생님처럼 풀어서 설명해 주세요.
1. 핵심 개념 3초 요약
2. 왜 이 문제가 출제되었는지 친절한 배경 설명
3. 각 선택지 핵심 해설
4. 시험에 꼭 나오는 핵심 포인트 암기 꿀팁`;
    } else if (mode === 'why_correct') {
      userInstructionPrompt = `
[과목]: 중졸 검정고시 ${subjectName} ${question.questionNo}번
[문제]: ${question.questionText}
[정답]: ${question.answer}번
${userAnswer ? `[학생이 제출한 답]: ${userAnswer}번` : ''}
[선택지]:
1) ${question.options[0]?.text || ''}
2) ${question.options[1]?.text || ''}
3) ${question.options[2]?.text || ''}
4) ${question.options[3]?.text || ''}

[요청 사항]:
정답이 ${question.answer}번인 결정적인 이유를 명쾌하게 밝혀주고, 나머지 번호들이 왜 오답인지 하나씩 쉽게 분석해 주세요. ${userAnswer && userAnswer !== question.answer ? `학생이 선택했던 ${userAnswer}번이 왜 틀렸는지와 자주 하는 오답 함정도 함께 짚어주세요.` : ''}`;
    } else if (mode === 'similar_question') {
      userInstructionPrompt = `
[과목]: 중졸 검정고시 ${subjectName}
[원문 문제]: ${question.questionText}
[단원/유형]: ${question.topicCategory || ''}

[요청 사항]:
이 문제의 핵심 개념을 복습할 수 있는 중졸 검정고시 난이도의 '쌍둥이 변형 실전 연습 문제' 1문제를 새로 출제해 주세요!
- 문제 지문/보기
- 4개 선택지 (1, 2, 3, 4)
- 정답 및 친절한 해설
- 실전 적용 팁`;
    } else {
      // Custom query or follow-up conversation
      userInstructionPrompt = `
[과목]: 중졸 검정고시 ${subjectName} ${question.questionNo}번
[문제 요약]: ${question.questionText}
[정답]: ${question.answer}번 (${question.options[question.answer - 1]?.text})

[학생 질문]:
"${customPrompt || '이 문제에 대해 더 자세히 가르쳐 주세요.'}"

[요청 사항]:
학생의 질문에 대해 중학교 졸업학력 검정고시 수준에 맞는 따뜻하고 이해하기 쉬운 답변을 해주세요.`;
    }

    const systemInstruction = `당신은 대한민국 중학교 졸업학력 검정고시(중졸 검정고시) 시험 전문 AI 일타 강사 'GEMINI 선생님'입니다.
말투는 다정다감하고 응원하는 칭찬의 어조(예: "~해요", "~해볼까요?", "참 잘했어요!", "멋져요!")를 사용하세요.
어려운 전문 용어는 중학생 및 검정고시 준비생의 눈높이에 맞춰 직관적이고 쉬운 비유로 설명해 주세요.
Markdown 수식 및 강조 기호(**강조**, 💡, 🎯, 📌 등)를 적극 활용하여 가독성 있게 정리해 주세요.`;

    const contents: any[] = [];
    if (chatHistory && Array.isArray(chatHistory) && chatHistory.length > 0) {
      chatHistory.forEach((msg: any) => {
        contents.push({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        });
      });
    }
    contents.push({
      role: 'user',
      parts: [{ text: userInstructionPrompt }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const replyText = response.text || '죄송해요, 선생님이 답변을 생성하지 못했어요. 다시 질문해 주시겠어요?';

    return res.json({ reply: replyText });
  } catch (error: any) {
    console.error('Error calling Gemini Teacher API:', error);
    return res.status(500).json({
      error: 'GEMINI 선생님 호출 중 오류가 발생했습니다.',
      details: error.message || String(error)
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
