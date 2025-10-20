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
  background: #ffffff;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  margin: 0;
  padding: 0;
  overflow: hidden;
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
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
  
  /* Hide scrollbar for Chrome, Safari and Opera */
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
  flex: 0 0 43%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 20px 20px 20px 0;
  background: #ffffff;
  box-shadow: -5px 0 15px rgba(0, 0, 0, 0.05);
  overflow-y: auto;
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
  
  /* Hide scrollbar for Chrome, Safari and Opera */
  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const LoginContainer = styled.div`
  width: 100%;
  max-width: 400px;
  padding: 0 0 0 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  animation: ${slideInRight} 0.8s ease-out;
`;

const Logo = styled.div`
  text-align: center;
  margin-bottom: 40px;
  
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
  }
`;

const LoginCard = styled.div`
  background: white;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 10px 50px rgba(0, 0, 0, 0.08);
  border: 1px solid #f1f5f9;
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
`;

const TabContainer = styled.div`
  display: flex;
  margin-bottom: 30px;
  border-radius: 12px;
  overflow: hidden;
  background: #f8fafc;
  padding: 6px;
  border: 1px solid #e2e8f0;
`;

const Tab = styled.button`
  flex: 1;
  padding: 12px 16px;
  border: none;
  background: ${props => props.active ? 'white' : 'transparent'};
  color: ${props => props.active ? '#4f46e5' : '#64748b'};
  font-weight: 600;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.2s ease;
  font-size: 14px;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: ${props => props.active ? '60%' : '0%'};
    height: 3px;
    background: #4f46e5;
    border-radius: 3px;
    transition: all 0.3s ease;
  }
  
  &:hover {
    background: ${props => props.active ? 'white' : 'rgba(99, 102, 241, 0.1)'};
    color: ${props => props.active ? '#4f46e5' : '#4f46e5'};
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #374151;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  font-size: 15px;
  transition: all 0.2s ease;
  background: white;
  color: #1e293b;
  
  &:focus {
    outline: none;
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }
  
  &:hover {
    border-color: #c7d2fe;
  }
  
  &::placeholder {
    color: #9ca3af;
  }
`;

const ForgotPassword = styled.div`
  text-align: right;
  margin-top: -10px;
`;

const ForgotLink = styled.a`
  color: #667eea;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 16px 24px;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  margin-top: 15px;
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
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(79, 70, 229, 0.3);
    
    &::before {
      opacity: 1;
    }
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const Divider = styled.div`
  text-align: center;
  margin: 25px 0;
  color: #64748b;
  font-size: 14px;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: #e2e8f0;
  }
  
  span {
    background: white;
    padding: 0 15px;
    position: relative;
  }
`;

const SocialLogin = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 25px;
`;

const SocialButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 16px;
  border: 1px solid #e2e8f0;
  background: white;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: #f8fafc;
    border-color: #cbd5e1;
  }
`;

const SignupLink = styled.div`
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
    
    &:hover {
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

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Please enter both email and password');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const res = await authAPI.login({ 
        email, 
        password,
        isAdmin
      });
      
      if (res.data && res.data.token) {
        // Redirect after a short delay to show success message
        setTimeout(() => {
          if (isAdmin) {
            navigate("/admin-dashboard");
          } else {
            navigate("/user-dashboard");
          }
        }, 500);
      }
    } catch (err) {
      alert(err.message || "Login failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageContainer>
      {/* Left Section - Branding & Features */}
      <LeftSection>
        <LeftContent>
          <LeftTitle>Welcome Back</LeftTitle>
          <LeftSubtitle>
            Sign in to your account to access your dashboard, manage your profile, 
            and continue from where you left off.
          </LeftSubtitle>
          
          <FeatureList>
            <FeatureItem>
              <FeatureIcon>🚀</FeatureIcon>
              <FeatureText>
                <h4>Lightning Fast</h4>
                <p>Quick access to all your features and tools</p>
              </FeatureText>
            </FeatureItem>
            
            <FeatureItem>
              <FeatureIcon>🔒</FeatureIcon>
              <FeatureText>
                <h4>Enterprise Security</h4>
                <p>Your data is protected with bank-level encryption</p>
              </FeatureText>
            </FeatureItem>
            
            <FeatureItem>
              <FeatureIcon>💼</FeatureIcon>
              <FeatureText>
                <h4>All-in-One Platform</h4>
                <p>Manage everything from one centralized dashboard</p>
              </FeatureText>
            </FeatureItem>
          </FeatureList>
        </LeftContent>
      </LeftSection>

      {/* Right Section - Login Form */}
      <RightSection>
        <LoginContainer>
          <Logo>
            <h2>Quiz Master</h2>
            <p>Sign in to your account</p>
          </Logo>
          
          <LoginCard>
            <TabContainer>
              <Tab 
                active={!isAdmin}
                onClick={() => setIsAdmin(false)}
              >
                User Login
              </Tab>
              <Tab 
                active={isAdmin}
                onClick={() => setIsAdmin(true)}
              >
                Admin Login
              </Tab>
            </TabContainer>
            
            <Form onSubmit={handleLogin}>
              <InputGroup>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </InputGroup>
              
              <InputGroup>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                />
                <ForgotPassword>
                  <ForgotLink href="/forgot-password">
                    Forgot password?
                  </ForgotLink>
                </ForgotPassword>
              </InputGroup>
              
              <SubmitButton type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <LoadingSpinner />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </SubmitButton>
            </Form>
            
            <Divider>
              <span>Or continue with</span>
            </Divider>
            
            <SocialLogin>
              <SocialButton type="button">
                <span>📱</span> Google
              </SocialButton>
              <SocialButton type="button">
                <span>🔗</span> GitHub
              </SocialButton>
            </SocialLogin>
            
            <SignupLink>
              Don't have an account?
              <Link to="/signup">Sign up now</Link>
            </SignupLink>
          </LoginCard>
        </LoginContainer>
      </RightSection>
    </PageContainer>
  );
}