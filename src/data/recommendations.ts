import { AppType, Platform, StackRecommendation } from '../types';

export const getRecommendations = (
  appType: AppType,
  platforms: Platform[],
  requirements: string[]
): StackRecommendation => {
  const hasAuth = requirements.includes('auth');
  const hasChat = requirements.includes('chat');
  const hasPayments = requirements.includes('payments');
  const hasAI = requirements.includes('ai');
  const hasDatabase = requirements.includes('database');

  const recommendations: StackRecommendation = {
    frontend: [],
    backend: [],
    database: [],
    tools: [],
    description: ''
  };

  // Frontend recommendations
  if (appType === 'mobile') {
    if (platforms.includes('ios')) recommendations.frontend?.push('Swift/SwiftUI');
    if (platforms.includes('android')) recommendations.frontend?.push('Kotlin/Jetpack Compose');
    if (platforms.includes('both')) recommendations.frontend?.push('React Native', 'Flutter');
  } else if (appType === 'web' || appType === 'fullstack') {
    if (platforms.includes('react')) recommendations.frontend?.push('React.js', 'Next.js');
    if (platforms.includes('vue')) recommendations.frontend?.push('Vue.js', 'Nuxt.js');
    if (platforms.includes('angular')) recommendations.frontend?.push('Angular');
  }

  // Backend recommendations
  if (appType === 'backend' || appType === 'fullstack') {
    if (platforms.includes('nodejs')) recommendations.backend?.push('Node.js/Express');
    if (platforms.includes('django')) recommendations.backend?.push('Django/Python');
    if (platforms.includes('spring')) recommendations.backend?.push('Spring Boot/Java');
  }

  // Database recommendations
  if (hasDatabase || hasAuth || hasChat) {
    const dbOptions = [];
    if (hasChat) {
      dbOptions.push('PostgreSQL with RLS');
      dbOptions.push('Redis');
    } else {
      dbOptions.push('PostgreSQL');
    }
    recommendations.database = dbOptions;
  }

  // Tools recommendations
  if (hasAuth) recommendations.tools?.push('Supabase Auth', 'JWT');
  if (hasChat) recommendations.tools?.push('WebSocket', 'Socket.io');
  if (hasPayments) recommendations.tools?.push('Stripe', 'PayPal SDK');
  if (hasAI) recommendations.tools?.push('TensorFlow.js', 'OpenAI API');

  // Generate description
  recommendations.description = generateDescription(appType, platforms, requirements);

  return recommendations;
};

const generateDescription = (
  appType: AppType,
  platforms: Platform[],
  requirements: string[]
): string => {
  const stack = [];
  
  if (appType === 'mobile') {
    stack.push(platforms.includes('both') 
      ? 'a cross-platform mobile application'
      : `a native ${platforms.join(' & ')} application`
    );
  } else if (appType === 'web') {
    stack.push(`a web application using ${platforms.join(' or ')}`);
  } else if (appType === 'backend') {
    stack.push(`a backend service using ${platforms.join(' or ')}`);
  } else {
    stack.push('a full-stack application');
  }

  const features = requirements.map(req => {
    switch (req) {
      case 'auth': return 'user authentication';
      case 'chat': return 'real-time chat functionality';
      case 'payments': return 'payment processing';
      case 'ai': return 'AI/ML features';
      case 'database': return 'data storage';
      default: return '';
    }
  }).filter(Boolean);

  if (features.length > 0) {
    stack.push(`with ${features.join(', ')}`);
  }

  return `Based on your requirements, we recommend building ${stack.join(' ')}. The suggested tech stack provides a robust foundation for your project while ensuring scalability and maintainability.`;
};