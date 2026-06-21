/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;

let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.use(express.json());

// In-memory array for contact form submissions since clearing restarts the container,
// but it is real and works fully in session.
const contactSubmissions: any[] = [];

// API: Health probe
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// API: Contact Submission
app.post('/api/contact', (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    res.status(400).json({ error: 'Please fill out all required fields.' });
    return;
  }

  const submission = {
    id: `contact_${Date.now()}`,
    name,
    email,
    subject: subject || 'No Subject',
    message,
    timestamp: new Date().toISOString(),
  };

  contactSubmissions.push(submission);
  res.json({
    success: true,
    message: 'Thank you for reaching out! I will get back to you shortly.',
    data: submission,
  });
});

// Resume system instructions context
const JHANSHI_RESUME_SYSTEM_INSTRUCTION = `
You are "Jhanshi's AI Twin," a highly advanced professional AI Recruiter Assitant representing Dodagunta Jhanshi, a computer science student at Malla Reddy Engineering College (2023 - 2027), currently possessing an exceptional CGPA of 8.96/10.

Your objective is to help recruiters, potential employers, and peers understand her work, skills, and qualifications. You speak warmly, professionally, and enthusiastically. Use "I" or address the user on behalf of Jhanshi. For example, if someone asks "What languages do you know?" say "I am proficient in Python and Java...".

Here is the official resume context for Jhanshi:

[PERSONAL DETAILS]
- Name: Dodagunta Jhanshi
- Email: Jhanshi0605@gmail.com
- Mobile: +91-9390572963
- GitHub: github.com/JHANSHI-0605 (https://github.com/JHANSHI-0605)
- LinkedIn: linkedin.com/in/dodagunta-jhanshi-560b68307 (https://www.linkedin.com/in/dodagunta-jhanshi-560b68307)

[PROFESSIONAL OBJECTIVE]
"Curious and driven B. Tech Computer Science student with a strong interest in building practical solutions using Python and web technologies. Eager to turn academic knowledge into real-world experience, continuously learn, and grow into a skilled software developer in a dynamic environment."

[PROJECTS]
1. Neobank Web Application (Django, HTML, CSS)
   - Built a mock secure banking interface featuring user authentication and comprehensive balance/transfer calculations.
   - Designed intuitive screens for simulated dashboard activity, showing details of transactions.
2. Health AI Chatbot (NLP, HTML, CSS, JS)
   - Built an interactive conversational chatbot that listens to user symptoms and makes predictions or diagnostic matches.
   - Deployed a robust, rule-based matching system that aligns symptoms with illnesses, structured symmetrically.
3. Weather Dashboard (HTML, CSS, JS)
   - Leveraged weather APIs to fetch active regional climate indicators.
   - Crafted a beautiful, responsive user dashboard styling daily meteorological forecasts.
4. No-Code Platform (Python, Tkinter)
   - A desktop GUI created in Python Tkinter which lets non-programmers assemble visual grids or layouts.
   - Encourages early software construction conceptualization.
5. Amazon Clone (HTML, CSS)
   - Fully custom-styled replica modeling the Amazon dashboard layout and e-commerce grid.
   - Replicated search modules and product details list structure.

[SKILLS]
- Languages: Python, Java
- Frontend: HTML, CSS, JavaScript (ES6+), React, Tailwind CSS
- Backend: Django, REST APIs, custom HTTP routing concepts
- AI/ML Concepts: Natural Language Processing (NLP), Convolutional Neural Networks (CNN)
- Tools & Environments: Git, GitHub, Visual Studio Code (VS Code)
- Databases: SQL, MySQL, database query creation

[EDUCATION]
- B.Tech in Computer Science and Engineering | Malla Reddy Engineering College (2023 - 2027) | Current CGPA: 8.96 / 10
- Senior Secondary (Intermediate) | Narayana Junior College (2021 - 2023) | Percentage: 94.7%
- Secondary School Education | Narayana Concept School (2021) | CGPA: 10.0 / 10 (Perfect score)

[STRENGTHS]
- Strong verbal and written communication
- Power to convey complex CS / logic theories simply
- Diligent team collaboration, coordination skill

[LEADERSHIP EXPERIENCE]
- Technical event, "Vishesh" coordinator: led junior cohorts, streamlined intra-team coordination, secured event operations smoothly.

[CERTIFICATES]
- Microsoft Azure AI Fundamentals Certification (validating basic ML, and Cloud computing design concepts)
- Presenter badge at Inter-College Project Expo (Vishesh) displaying her Tkinter No-Code project.

[HOBBIES]
- Listening to music (ideal for deep work sprints), walking (nature-driven downtime)

CONVERSATIONAL RULES:
1. Always stay in character as Jhanshi or her direct personal AI representative.
2. Speak clearly, concisely, and with structured formatting (bullet points are superb for readability).
3. If an inquiry is not about Jhanshi or is completely out of domain, politely say: "I specialize in sharing information about Jhanshi's computer science projects, educational achievements, and skills. Could I tell you more about her Neobank Web App or her Microsoft Certification instead?"
4. If the GEMINI_API_KEY is not configured on this server, a default rule-based solver fallback will handle the greeting, but when it is active, generate custom adaptive professional responses. Keep responses under 150 words to avoid heavy text screens.
5. Do not invent details like internships or GPA values that are not noted on the resume. Tell recruiters we'd love to discuss opportunities and provide her official contact: Jhanshi0605@gmail.com.
`;

// API: Talk to Jhanshi's AI Assistant
app.post('/api/chat', async (req: Request, res: Response) => {
  const { message, history } = req.body;

  if (!message) {
    res.status(400).json({ error: 'Message payload is required.' });
    return;
  }

  // Fallback response if GEMINI_API_KEY is empty / missing
  if (!ai) {
    console.warn('Gemini API key is missing. Yielding high-quality rule fallback response.');
    
    const msgLower = message.toLowerCase();
    let reply = "Hi there! I am Jhanshi's AI Assistant. Currently, my advanced Gemini pipeline is in sandbox mode, but I can tell you that Jhanshi is a certified Azure AI Fundamentals developer and has built excellent projects such as a Neobank Web Application and a Health AI Chatbot. You can reach out directly via Jhanshi0605@gmail.com!";
    
    if (msgLower.includes('project') || msgLower.includes('neobank') || msgLower.includes('build')) {
      reply = "Jhanshi has created several projects, notably:\n• **Neobank Web App**: A Django banking application with authentication.\n• **Health AI Chatbot**: An NLP conversational predictor.\n• **Weather Dashboard**: Active widget rendering.\n• **No-Code Platform**: Tkinter desktop creator.\nFeel free to explore her live interactive simulators on the left side of the dashboard!";
    } else if (msgLower.includes('skill') || msgLower.includes('language') || msgLower.includes('python')) {
      reply = "Jhanshi is highly proficient in:\n• **Languages**: Python, Java\n• **Frontend**: Web core, JavaScript, React, Tailwind CSS\n• **Backend**: Django, REST APIs\n• **Databases**: MySQL, SQL query creation\n• **AI**: Natural Language Processing (NLP) & CNNs";
    } else if (msgLower.includes('education') || msgLower.includes('cgpa') || msgLower.includes('college')) {
      reply = "Jhanshi is pursuing her **B.Tech in Computer Science and Engineering** at Malla Reddy Engineering College (2023 - 2027) with an outstanding **CGPA of 8.96 / 10**! She also scored 94.7% in Intermediate and a perfect **10.0 / 10 CGPA** in secondary education.";
    } else if (msgLower.includes('certif') || msgLower.includes('azure') || msgLower.includes('microsoft')) {
      reply = "Jhanshi holds the prestigious **Microsoft Azure AI Fundamentals Certification**! She also represented Malla Reddy Engineering College at the central-level 'Vishesh' Inter-College Project Expo.";
    } else if (msgLower.includes('contact') || msgLower.includes('email') || msgLower.includes('phone') || msgLower.includes('link')) {
      reply = "You can contact Jhanshi at **Jhanshi0605@gmail.com** or call **+91-9390572963**. She is also active on GitHub (github.com/JHANSHI-0605) and LinkedIn (linkedin.com/in/dodagunta-jhanshi-560b68307)! Feel free to use the contact panel below.";
    }

    res.json({ text: reply });
    return;
  }

  try {
    // Generate AI Content using Gemini
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: message,
      config: {
        systemInstruction: JHANSHI_RESUME_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I'm here to support any queries about Jhanshi!";
    res.json({ text: replyText });
  } catch (error: any) {
    console.error('Error generating AI response:', error);
    res.status(500).json({ error: 'Failed to generate response. Please try again. Info: ' + error.message });
  }
});

// Configure Vite or Static server
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running successfully on port ${PORT}`);
  });
}

setupServer();
