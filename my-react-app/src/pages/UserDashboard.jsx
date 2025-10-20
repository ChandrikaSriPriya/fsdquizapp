// src/pages/UserDashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { quizAPI } from '../utils/api';
import styled, { keyframes } from 'styled-components';

// -------------------------------
// Styled Components
// -------------------------------
const DashboardContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow-y: auto;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
  padding: 2rem 1rem;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  -webkit-overflow-scrolling: touch;
`;

const MainContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  animation: fadeIn 0.5s ease-in-out;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 3rem;
  padding: 2rem 0;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #2d3748;
  margin: 0 0 0.5rem;
  background: linear-gradient(90deg, #4f46e5, #7c3aed);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 800;
`;

const Subtitle = styled.p`
  color: #64748b;
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const CoursesSection = styled.section`
  margin: 2rem 0;
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
  color: #1e293b;
  margin-bottom: 1.5rem;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 60px;
    height: 4px;
    background: linear-gradient(90deg, #4f46e5, #7c3aed);
    border-radius: 2px;
  }
`;

const CoursesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.8rem;
  padding: 1rem 0;
`;

const CourseCard = styled.div`
  background: rgba(255, 255, 255, 0.9);
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(226, 232, 240, 0.7);
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #4f46e5, #7c3aed);
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
  }
`;

const CourseHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.25rem;
`;

const CourseTitle = styled.h3`
  font-size: 1.4rem;
  color: #1e293b;
  margin: 0 0 0.5rem;
  font-weight: 700;
`;

const CourseIcon = styled.span`
  font-size: 2rem;
  color: #4f46e5;
  background: rgba(79, 70, 229, 0.1);
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CourseDescription = styled.p`
  color: #64748b;
  margin: 0 0 1.5rem;
  line-height: 1.6;
  font-size: 1rem;
`;

const QuizButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(90deg, #4f46e5, #7c3aed);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 600;
  text-align: center;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  box-shadow: 0 4px 15px rgba(79, 70, 229, 0.3);
  position: relative;
  overflow: hidden;
  z-index: 1;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 0;
    height: 100%;
    background: linear-gradient(90deg, #7c3aed, #4f46e5);
    transition: width 0.3s ease;
    z-index: -1;
  }

  &:hover::before {
    width: 100%;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(79, 70, 229, 0.4);
  }

  &:active {
    transform: translateY(0);
  }

  &.disabled {
    background: #e2e8f0;
    color: #94a3b8;
    cursor: not-allowed;
    pointer-events: none;
    box-shadow: none;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem 2rem;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  max-width: 500px;
  margin: 2rem auto;
  border: 1px dashed #cbd5e1;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
  }

  h3 {
    color: #1e293b;
    margin-bottom: 0.5rem;
    font-size: 1.5rem;
  }

  p {
    color: #64748b;
    margin: 0 0 1.5rem;
    font-size: 1.05rem;
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
  width: 100%;

  &::after {
    content: '';
    width: 50px;
    height: 50px;
    border: 4px solid rgba(79, 70, 229, 0.1);
    border-top-color: #4f46e5;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const ProgressContainer = styled.div`
  width: 100%;
  background: #e2e8f0;
  border-radius: 8px;
  height: 8px;
  margin: 1rem 0;
  overflow: hidden;
`;

const ProgressBar = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #4f46e5, #7c3aed);
  border-radius: 8px;
  transition: width 0.5s ease;
`;

const QuizStats = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  color: #64748b;
`;

// Animation keyframes
const fadeIn = keyframes`
  from { 
    opacity: 0; 
    transform: translateY(10px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
`;

const AnimationWrapper = styled.div`
  animation: ${fadeIn} 0.5s ease-out forwards;
`;

// -------------------------------
// Main Component
// -------------------------------
export default function UserDashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // -------------------------------
  // Fetch quizzes from backend
  // -------------------------------
  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const data = await quizAPI.getAllQuizzes();
        console.log('Quizzes loaded:', data);
        setQuizzes(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Failed to fetch quizzes:', error);
        setQuizzes([]);
      } finally {
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, []);

  // Calculate completed quizzes
  const completedQuizzes = 0; // This should be fetched from user's progress
  const totalQuizzes = quizzes.length;
  const progressPercentage = totalQuizzes > 0 ? (completedQuizzes / totalQuizzes) * 100 : 0;

  // -------------------------------
  // Render
  // -------------------------------
  return (
    <DashboardContainer>
      <MainContent>
        <Header>
          <Title>Your Learning Dashboard</Title>
          <Subtitle>Track your progress and continue learning with our interactive quizzes</Subtitle>
          
          {totalQuizzes > 0 && (
            <div style={{ marginTop: '2rem', maxWidth: '600px', margin: '2rem auto 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Your Progress</span>
                <span>{Math.round(progressPercentage)}% Complete</span>
              </div>
              <div style={{ 
                width: '100%', 
                height: '10px', 
                backgroundColor: '#e2e8f0', 
                borderRadius: '5px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${progressPercentage}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #4f46e5, #7c3aed)',
                  borderRadius: '5px',
                  transition: 'width 0.5s ease'
                }} />
              </div>
              <div style={{ 
                textAlign: 'center', 
                marginTop: '0.75rem', 
                color: '#64748b',
                fontSize: '0.9rem'
              }}>
                {completedQuizzes} of {totalQuizzes} quizzes completed
              </div>
            </div>
          )}
        </Header>

        <CoursesSection>
          <SectionTitle>Available Quizzes</SectionTitle>

          {loading ? (
            <LoadingSpinner />
          ) : quizzes.length === 0 ? (
            <EmptyState>
              <h3>No quizzes available yet</h3>
              <p>We're working on adding new quizzes. Please check back soon!</p>
              <QuizButton to="/" style={{ marginTop: '1rem' }}>
                Refresh Page
              </QuizButton>
            </EmptyState>
          ) : (
            <AnimationWrapper>
              <CoursesGrid>
                {quizzes.map((quiz, index) => {
                  const isCompleted = index < completedQuizzes;
                  
                  return (
                    <CourseCard key={quiz._id}>
                      <CourseHeader>
                        <div>
                          <CourseTitle>{quiz.courseName}</CourseTitle>
                          <QuizStats>
                            <span>{quiz.questions?.length || 0} Questions</span>
                            <span>•</span>
                            <span>{Math.ceil((quiz.questions?.length || 0) * 1.5)} min</span>
                            {isCompleted && (
                              <>
                                <span>•</span>
                                <span style={{ color: '#10b981', fontWeight: '600' }}>Completed</span>
                              </>
                            )}
                          </QuizStats>
                        </div>
                        <CourseIcon>
                          {isCompleted ? '✅' : '📝'}
                        </CourseIcon>
                      </CourseHeader>
                      <CourseDescription>
                        {isCompleted 
                          ? `You've completed this quiz with a score of 90%.`
                          : `Test your knowledge with ${quiz.questions?.length || 0} carefully crafted questions on ${quiz.courseName}.`
                        }
                      </CourseDescription>
                      <ProgressContainer>
                        <ProgressBar style={{ width: isCompleted ? '100%' : '0%' }} />
                      </ProgressContainer>
                      <QuizButton 
                        to={isCompleted ? `#` : `/quiz/${quiz._id}`}
                        className={isCompleted ? 'disabled' : ''}
                      >
                        {isCompleted ? 'Completed' : 'Start Quiz'}
                        {!isCompleted && <span style={{ marginLeft: '8px' }}>→</span>}
                      </QuizButton>
                    </CourseCard>
                  );
                })}
              </CoursesGrid>
            </AnimationWrapper>
          )}
        </CoursesSection>
      </MainContent>
    </DashboardContainer>
  );
}
