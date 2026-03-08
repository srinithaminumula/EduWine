const db = require('../config/db');

// 🍷 Fetch inquiries for the active assessment
exports.getTestQuestions = async (req, res) => {
  try {
    const { testId } = req.params;
    const result = await db.query(
      `SELECT id, question_text AS "questionText", 
              option_a AS "optionA", option_b AS "optionB", 
              option_c AS "optionC", option_d AS "optionD" 
       FROM test_questions WHERE test_id = $1 ORDER BY id ASC`,
      [testId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Error opening the inquiry bank." });
  }
};

// 🍷 Process the final Synthesis submission
exports.submitSynthesis = async (req, res) => {
  const { testId, answers } = req.body; 
  const studentId = req.user.id;

  try {
    const questions = await db.query('SELECT id, correct_option, merit_points FROM test_questions WHERE test_id = $1', [testId]);
    
    let totalScore = 0;
    questions.rows.forEach(q => {
      if (answers[q.id] === q.correct_option) {
        totalScore += q.merit_points;
      }
    });

    await db.query(
      'INSERT INTO test_submissions (student_id, test_id, score) VALUES ($1, $2, $3)',
      [studentId, testId, totalScore]
    );

    res.json({ message: "Synthesis submitted successfully!", score: totalScore });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Error finalizing your merit score." });
  }
};