import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authAPI } from "../utils/api";
import styled, { keyframes } from 'styled-components';

// Animations
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideInLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const slideInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const pulse = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
`;

// Styled Components
const PageContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  margin: 0;
  padding: 20px;
  overflow: auto;
`;

const LeftSection = styled.div`
  flex: 0 0 57%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  position: relative;
  overflow-y: auto;
  -ms-overflow-style: none;
  scrollbar-width: none;
  
  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const LeftContent = styled.div`
  color: white;
  text-align: center;
  max-width: 500px;
  animation: ${slideInLeft} 0.8s ease-out;
  z-index: 2;
  position: relative;
`;

const LeftTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 20px;
  line-height: 1.2;
`;

const LeftSubtitle = styled.p`
  font-size: 1.2rem;
  opacity: 0.9;
  line-height: 1.6;
  margin-bottom: 40px;
`;

const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 40px;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 20px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const FeatureIcon = styled.div`
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  font-size: 1.2rem;
`;

const FeatureText = styled.div`
  text-align: left;
  
  h4 {
    margin: 0 0 5px 0;
    font-size: 1.1rem;
  }
  
  p {
    margin: 0;
    opacity: 0.8;
    font-size: 0.9rem;
  }
`;

const RightSection = styled.div`
  width: 100%;
  max-width: 450px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  animation: ${fadeIn} 0.6s ease-out;
  margin: auto;
  position: relative;
`;

const SignupContainer = styled.div`
  padding: 40px;
  display: flex;
  flex-direction: column;
  min-height: 100%;
  box-sizing: border-box;
`;

const Logo = styled.div`
  text-align: center;
  margin-bottom: 30px;
  
  h2 {
    font-size: 2rem;
    font-weight: 700;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin: 0;
  }
  
  p {
    color: #64748b;
    margin: 8px 0 0 0;
    font-size: 1.1rem;
  }
`;

const SignupCard = styled.div`
  background: white;
  width: 100%;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 8px 0;
`;

const Subtitle = styled.p`
  color: #64748b;
  font-size: 1rem;
  margin: 0;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Required = styled.span`
  color: #ef4444;
  font-size: 12px;
  font-weight: 400;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid ${props => props.error ? '#ef4444' : '#e2e8f0'};
  border-radius: 10px;
  font-size: 15px;
  transition: all 0.2s ease;
  background: white;
  color: #1e293b;
  
  &:focus {
    outline: none;
    border-color: ${props => props.error ? '#ef4444' : '#4f46e5'};
    box-shadow: 0 0 0 3px ${props => props.error ? 'rgba(239, 68, 68, 0.1)' : 'rgba(99, 102, 241, 0.1)'};
  }
  
  &:hover {
    border-color: ${props => props.error ? '#ef4444' : '#c7d2fe'};
  }
  
  &::placeholder {
    color: #9ca3af;
  }
`;

const PasswordSection = styled.div`
  background: transparent;
  border-radius: 12px;
  padding: 20px;
  margin: 10px 0;
`;

const PasswordHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 15px;
`;

const PasswordTitle = styled.h4`
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin: 0;
`;

const PasswordStrength = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: ${props => {
    if (props.strength === 'strong') return '#10b981';
    if (props.strength === 'medium') return '#f59e0b';
    return '#ef4444';
  }};
`;

const RequirementsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 8px;
`;

const RequirementItem = styled.li`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: ${props => props.met ? '#10b981' : '#64748b'};
  transition: color 0.2s ease;
  
  &::before {
    content: '${props => props.met ? '✓' : '○'}';
    font-weight: bold;
    font-size: 12px;
    width: 16px;
    height: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${props => props.met ? '#10b981' : 'transparent'};
    color: ${props => props.met ? 'white' : '#94a3b8'};
    border: 1.5px solid ${props => props.met ? '#10b981' : '#cbd5e1'};
    border-radius: 50%;
  }
`;

const ErrorMessage = styled.div`
  color: #ef4444;
  font-size: 13px;
  margin-top: 4px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 6px;
  
  &::before {
    content: '⚠';
    font-size: 12px;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 16px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  margin-top: 20px;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, #4338ca 0%, #6d28d9 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  span {
    position: relative;
    z-index: 1;
  }
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(79, 70, 229, 0.3);
    
    &::before {
      opacity: 1;
    }
  }
  
  &:active:not(:disabled) {
    transform: translateY(0);
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const LoginFooter = styled.div`
  text-align: center;
  margin-top: 25px;
  padding-top: 25px;
  border-top: 1px solid #e2e8f0;
  color: #64748b;
  font-size: 14px;
  
  a {
    color: #667eea;
    text-decoration: none;
    font-weight: 600;
    margin-left: 5px;
    transition: color 0.2s ease;
    
    &:hover {
      color: #5a6fdb;
      text-decoration: underline;
    }
  }
`;

const LoadingSpinner = styled.div`
  display: inline-block;
  width: 18px;
  height: 18px;
  border: 2px solid transparent;
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-right: 8px;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Password validation
  const validatePassword = (pass) => {
    const requirements = {
      minLength: pass.length >= 8,
      hasNumber: /[0-9]/.test(pass),
      hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(pass),
      hasUpperCase: /[A-Z]/.test(pass),
      hasLowerCase: /[a-z]/.test(pass),
    };
    
    const metCount = Object.values(requirements).filter(Boolean).length;
    const strength = metCount >= 4 ? 'strong' : metCount >= 3 ? 'medium' : 'weak';
    
    return { requirements, strength, metCount };
  };

  const passwordValidation = validatePassword(password);
  const passwordsMatch = password === confirmPassword;

  const handleSignup = async (e) => {
    e.preventDefault();
    
    // Validate form
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Please enter a valid email address';
    if (!password) newErrors.password = 'Password is required';
    else if (passwordValidation.metCount < 4) newErrors.password = 'Please meet all password requirements';
    if (!confirmPassword) newErrors.confirmPassword = 'Please confirm your password';
    else if (!passwordsMatch) newErrors.confirmPassword = 'Passwords do not match';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsLoading(true);
    try {
      await authAPI.register({ 
        name, 
        email, 
        password, 
        role: "user" 
      });
      
      alert("Registration Successful! You can now log in.");
      navigate("/login");
    } catch (err) {
      alert(err.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageContainer>
      {/* Left Section - Branding & Features */}

      {/* Right Section - Signup Form */}
      <RightSection>
        <SignupContainer>
          <Logo>
            <h2>Quiz Master</h2>
          </Logo>
          
          <SignupCard>
            <Header>
              <Title>Create Account</Title>
              <Subtitle>Join thousands of learners worldwide</Subtitle>
            </Header>
            
            <Form onSubmit={handleSignup}>
              <InputGroup>
                <Label htmlFor="name">
                  Full Name
                  <Required>*</Required>
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({...errors, name: ''});
                  }}
                  error={!!errors.name}
                  disabled={isLoading}
                />
                {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
              </InputGroup>
              
              <InputGroup>
                <Label htmlFor="email">
                  Email Address
                  <Required>*</Required>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({...errors, email: ''});
                  }}
                  error={!!errors.email}
                  disabled={isLoading}
                />
                {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
              </InputGroup>
              
              <InputGroup>
                <Label htmlFor="password">
                  Password
                  <Required>*</Required>
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create a strong password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({...errors, password: ''});
                  }}
                  error={!!errors.password}
                  disabled={isLoading}
                />
                {errors.password && <ErrorMessage>{errors.password}</ErrorMessage>}
              </InputGroup>
              
              <InputGroup>
                <Label htmlFor="confirmPassword">
                  Confirm Password
                  <Required>*</Required>
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) setErrors({...errors, confirmPassword: ''});
                  }}
                  error={!!errors.confirmPassword}
                  disabled={isLoading}
                />
                {errors.confirmPassword && <ErrorMessage>{errors.confirmPassword}</ErrorMessage>}
              </InputGroup>
              
              <SubmitButton type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <LoadingSpinner />
                    Creating Account...
                  </>
                ) : (
                  'Create Account'
                )}
              </SubmitButton>
            </Form>
            
            <LoginFooter>
              Already have an account?{' '}
              <Link to="/login">Sign in</Link>
            </LoginFooter>
          </SignupCard>
        </SignupContainer>
      </RightSection>
    </PageContainer>
  );
}