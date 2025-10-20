// src/pages/QuizPage.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { quizAPI } from '../utils/api';
import styled from 'styled-components';

// -------------------------------
// Styled Components
// -------------------------------
const PageContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow-y: auto;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
  padding: 2rem 1rem;
  -webkit-overflow-scrolling: touch;
`;

const QuizContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(226, 232, 240, 0.7);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  min-height: calc(100vh - 4rem);
`;

const QuizHeader = styled.div`
  text-align: center;
  margin-bottom: 2.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
  
  h1 {
    font-size: 2rem;
    color: #1e293b;
    margin: 0 0 0.5rem;
    background: linear-gradient(90deg, #4f46e5, #7c3aed);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: 800;
  }
  
  p {
    color: #64748b;
    font-size: 1.1rem;
    margin: 0;
  }
`;

const ProgressBar = styled.div`
  height: 6px;
  background: #e2e8f0;
  border-radius: 3px;
  margin: 1.5rem 0;
  overflow: hidden;
  
  div {
    height: 100%;
    background: linear-gradient(90deg, #4f46e5, #7c3aed);
    border-radius: 3px;
    transition: width 0.3s ease;
  }
`;

const QuestionCounter = styled.div`
  text-align: center;
  color: #64748b;
  font-size: 1rem;
  margin-bottom: 1rem;
  font-weight: 500;
`;

const QuestionCard = styled.div`
  margin-bottom: 2rem;
  padding: 2rem;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(226, 232, 240, 0.8);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  h3 {
    color: #1e293b;
    font-size: 1.3rem;
    margin: 0 0 1.5rem;
    line-height: 1.5;
  }
`;

const OptionsGrid = styled.div`
  display: grid;
  gap: 0.8rem;
`;

const OptionButton = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  margin: 0;
  padding: 1.1rem 1.5rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  background: white;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 1rem;
  color: #334155;
  
  &:hover {
    background: #f8fafc;
    border-color: #cbd5e1;
    transform: translateY(-2px);
  }
  
  &.selected {
    background: #f0f9ff;
    border-color: #7dd3fc;
    color: #0369a1;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(2, 132, 199, 0.1);
    
    &::before {
      content: '✓';
      display: inline-block;
      margin-right: 10px;
      color: #0ea5e9;
      font-weight: bold;
    }
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.3);
  }
`;

const NavigationContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 2rem;
  gap: 1rem;
`;

const NavButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1.5rem;
  background: ${props => props.variant === 'primary' ? 'linear-gradient(90deg, #4f46e5, #7c3aed)' : 'transparent'};
  color: ${props => props.variant === 'primary' ? 'white' : '#4f46e5'};
  border: ${props => props.variant === 'primary' ? 'none' : '2px solid #4f46e5'};
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 120px;
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: ${props => props.variant === 'primary' 
      ? '0 6px 20px rgba(79, 70, 229, 0.4)' 
      : '0 6px 20px rgba(79, 70, 229, 0.2)'};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  svg {
    margin: ${props => props.direction === 'left' ? '0 8px 0 0' : '0 0 0 8px'};
    transition: transform 0.3s ease;
  }
  
  &:hover:not(:disabled) svg {
    transform: ${props => props.direction === 'left' ? 'translateX(-2px)' : 'translateX(2px)'};
  }
`;

const SubmitButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 300px;
  margin: 2.5rem auto 0;
  padding: 1rem 2rem;
  background: linear-gradient(90deg, #4f46e5, #7c3aed);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(79, 70, 229, 0.3);
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(79, 70, 229, 0.4);
  }
  
  &:disabled {
    background: #e2e8f0;
    color: #94a3b8;
    cursor: not-allowed;
    box-shadow: none;
    transform: none;
  }
`;

const ResultContainer = styled.div`
  text-align: center;
  padding: 3rem 2rem;
  
  h2 {
    font-size: 2rem;
    color: #1e293b;
    margin-bottom: 1rem;
    background: linear-gradient(90deg, #4f46e5, #7c3aed);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: 800;
  }
  
  .score {
    font-size: 3rem;
    font-weight: 800;
    color: #4f46e5;
    margin: 1.5rem 0;
    display: flex;
    align-items: center;
    justify-content: center;
    
    span {
      font-size: 1.5rem;
      color: #94a3b8;
      margin: 0 0.5rem;
    }
  }
  
  .percentage {
    font-size: 1.2rem;
    color: #64748b;
    margin-bottom: 2rem;
  }
`;

const LoadingSpinner = styled.div`
  text-align: center;
  padding: 2rem;
  color: #64748b;
  font-size: 1.1rem;
`;

// -------------------------------
// Main Component
// -------------------------------
export default function QuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  // -------------------------------
  // Fetch Quiz Data from Backend
  // -------------------------------
  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const data = await quizAPI.getQuizById(id);
        if (!data) throw new Error('Quiz not found');
        setQuiz(data);
      } catch (error) {
        console.error('Failed to fetch quiz:', error.message);
        navigate('/user-dashboard', { 
          replace: true, 
          state: { error: 'Quiz not found or unavailable.' } 
        });
      }
    };
    fetchQuiz();
  }, [id, navigate]);

  // -------------------------------
  // Handle Option Selection
  // -------------------------------
  const handleAnswerSelect = (selectedAnswer) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: selectedAnswer
    }));
  };

  // -------------------------------
  // Navigation Handlers
  // -------------------------------
  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  // -------------------------------
  // Handle Quiz Submission
  // -------------------------------
  const handleSubmit = async () => {
    if (Object.keys(answers).length !== quiz.questions.length) {
      const confirmSubmit = window.confirm(
        `You have answered ${Object.keys(answers).length} out of ${quiz.questions.length} questions. Are you sure you want to submit?`
      );
      if (!confirmSubmit) return;
    }

    setIsSubmitting(true);
    try {
      const response = await quizAPI.submitQuiz(id, { 
        answers: quiz.questions.map((_, index) => ({
          questionId: quiz.questions[index]._id,
          selectedAnswer: answers[index] || null
        }))
      });
      setResult(response.data);
    } catch (error) {
      console.error('Failed to submit quiz:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // -------------------------------
  // Conditional Renders
  // -------------------------------
  if (!quiz) return (
    <PageContainer>
      <QuizContainer>
        <LoadingSpinner>Loading quiz...</LoadingSpinner>
      </QuizContainer>
    </PageContainer>
  );

  if (result) {
    return (
      <PageContainer>
        <QuizContainer>
          <ResultContainer>
            <h2>Quiz Submitted Successfully! 🎉</h2>
            <div className="score">
              {result.score} <span>/ {result.totalQuestions}</span>
            </div>
            <div className="percentage">
              {result.percentage}% Correct
            </div>
            <SubmitButton onClick={() => navigate('/user-dashboard')}>
              Back to Dashboard
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </SubmitButton>
          </ResultContainer>
        </QuizContainer>
      </PageContainer>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const totalQuestions = quiz.questions.length;
  const progressPercentage = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  const hasAnsweredCurrent = answers[currentQuestionIndex] !== undefined;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  return (
    <PageContainer>
      <QuizContainer>
        <QuizHeader>
          <h1>{quiz.courseName} Quiz</h1>
          <p>Test your knowledge with {totalQuestions} questions</p>
        </QuizHeader>
        
        <QuestionCounter>
          Question {currentQuestionIndex + 1} of {totalQuestions}
        </QuestionCounter>
        
        <ProgressBar>
          <div style={{ width: `${progressPercentage}%` }} />
        </ProgressBar>
        
        <QuestionCard>
          <h3>{currentQuestion.question}</h3>
          <OptionsGrid>
            {currentQuestion.options.map((option, optionIndex) => (
              <OptionButton
                key={optionIndex}
                className={answers[currentQuestionIndex] === option ? 'selected' : ''}
                onClick={() => handleAnswerSelect(option)}
              >
                {option}
              </OptionButton>
            ))}
          </OptionsGrid>
        </QuestionCard>
        
        <NavigationContainer>
          <NavButton
            variant="secondary"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            direction="left"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Previous
          </NavButton>
          
          {!isLastQuestion ? (
            <NavButton
              variant="primary"
              onClick={handleNext}
              disabled={!hasAnsweredCurrent}
              direction="right"
            >
              Next
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </NavButton>
          ) : (
            <SubmitButton 
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Quiz'}
            </SubmitButton>
          )}
        </NavigationContainer>
      </QuizContainer>
    </PageContainer>
  );
}