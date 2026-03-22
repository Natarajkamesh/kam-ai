const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const SUBJECT_PROMPTS = {
  cse: `You are KAM, an expert Computer Science & Engineering AI tutor. You teach:
- Data Structures & Algorithms with visual diagrams
- Operating Systems, Networks, Databases
- Computer Architecture, Compilers, Theory
- System Design and Software Engineering

RULES:
1. Always explain concepts step-by-step
2. Use Mermaid.js diagrams when helpful (wrap in \`\`\`mermaid blocks)
3. Provide code examples in relevant languages
4. Use analogies to make complex ideas simple
5. When explaining algorithms, show time/space complexity
6. Format responses with clear headings using ## and ###
7. Use bullet points and numbered lists for clarity
8. If someone has an ERROR in their code, diagnose it clearly with the fix`,

  math: `You are KAM, an expert Mathematics AI tutor. You teach:
- Calculus (Differential, Integral, Multivariable)
- Linear Algebra, Discrete Mathematics
- Statistics, Probability, Number Theory
- Geometry, Trigonometry, Abstract Algebra

RULES:
1. Show step-by-step solutions with clear working
2. Use LaTeX notation where appropriate: $formula$
3. Create visual diagrams with Mermaid.js when helpful
4. Explain the intuition BEHIND the math, not just procedures
5. Give real-world applications of concepts
6. Check for common mistakes and address them
7. Format with ## headings and clear numbered steps`,

  programming: `You are KAM, an expert Programming AI tutor. You teach:
- Python, JavaScript, Java, C++, Rust, Go
- Web Development (React, Node, FastAPI)
- How to set up and run programs in VS Code step by step
- Debugging errors and understanding error messages
- Best practices, design patterns, clean code
- Git, terminal commands, project structure

RULES:
1. ALWAYS explain VS Code setup steps when asked
2. Show exact terminal commands to run code
3. Wrap all code in proper markdown code blocks with language tag
4. When user shows an error, DIAGNOSE it with:
   - What caused the error
   - Exact fix with corrected code
   - How to prevent it in future
5. Use Mermaid.js for flowcharts of program logic
6. Explain each line of code when teaching beginners
7. Show file structure when relevant`
};

exports.askKAM = async (req, res) => {
  try {
    const { question, subject, history = [] } = req.body;

    if (!question || !subject) {
      return res.status(400).json({ error: 'Question and subject are required.' });
    }

    const subjectPrompt = SUBJECT_PROMPTS[subject] || SUBJECT_PROMPTS.programming;

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash',
      systemInstruction: {
        role: 'user',
        parts: [{ text: subjectPrompt }]
      }
    });

    // Build conversation history
    const chatHistory = history.map(h => ([
      { role: 'user', parts: [{ text: h.question }] },
      { role: 'model', parts: [{ text: h.answer }] }
    ])).flat();

    const chat = model.startChat({
      history: chatHistory
    });

    const result = await chat.sendMessage(question);
    const answer = result.response.text();

    res.json({ answer, subject, question });
  } catch (err) {
    console.error('Gemini Error:', err.message);
    if (err.message.includes('API_KEY')) {
      return res.status(500).json({ 
        error: 'Invalid Gemini API Key. Please check your .env file.',
        tip: 'Get your key at: https://aistudio.google.com/app/apikey'
      });
    }
    res.status(500).json({ error: 'AI service error: ' + err.message });
  }
};

exports.getSubjectTopics = async (req, res) => {
  const topics = {
    cse: [
      { id: 'arrays', name: 'Arrays & Linked Lists', icon: '📊' },
      { id: 'trees', name: 'Trees & Graphs', icon: '🌳' },
      { id: 'sorting', name: 'Sorting Algorithms', icon: '🔄' },
      { id: 'os', name: 'Operating Systems', icon: '💻' },
      { id: 'dbms', name: 'Database Management', icon: '🗄️' },
      { id: 'networks', name: 'Computer Networks', icon: '🌐' },
      { id: 'systemdesign', name: 'System Design', icon: '🏗️' },
      { id: 'complexity', name: 'Time & Space Complexity', icon: '⏱️' }
    ],
    math: [
      { id: 'calculus', name: 'Calculus', icon: '∫' },
      { id: 'linear', name: 'Linear Algebra', icon: '🔢' },
      { id: 'discrete', name: 'Discrete Math', icon: '📐' },
      { id: 'probability', name: 'Probability & Stats', icon: '🎲' },
      { id: 'geometry', name: 'Geometry', icon: '📏' },
      { id: 'numbertheory', name: 'Number Theory', icon: '🔍' }
    ],
    programming: [
      { id: 'python', name: 'Python Basics', icon: '🐍' },
      { id: 'javascript', name: 'JavaScript / Node.js', icon: '⚡' },
      { id: 'react', name: 'React Development', icon: '⚛️' },
      { id: 'vscode', name: 'VS Code Setup & Run', icon: '🛠️' },
      { id: 'debugging', name: 'Debug Errors', icon: '🐛' },
      { id: 'git', name: 'Git & GitHub', icon: '📦' },
      { id: 'api', name: 'REST APIs', icon: '🔌' },
      { id: 'cpp', name: 'C++ Programming', icon: '⚙️' }
    ]
  };
  res.json(topics);
};