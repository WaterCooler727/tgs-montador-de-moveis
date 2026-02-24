import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import About from './components/About';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Envelopamento from './pages/Envelopamento';

type Route = 'home' | 'login' | 'admin' | 'envelopamento';

function getRouteFromPath(pathname: string): Route {
  if (pathname === '/admin') return 'admin';
  if (pathname === '/login') return 'login';
  if (pathname === '/envelopamento') return 'envelopamento';
  return 'home';
}

function AppContent() {
  const [route, setRoute] = useState<Route>(() => getRouteFromPath(window.location.pathname));
  const { isAdmin, loading } = useAuth();

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getRouteFromPath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (newRoute: Route) => {
    const path = newRoute === 'home' ? '/' : `/${newRoute}`;
    window.history.pushState(null, '', path);
    setRoute(newRoute);
  };

  // Rota de envelopamento
  if (route === 'envelopamento') {
    return <Envelopamento />;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Rota de login
  if (route === 'login') {
    if (isAdmin) {
      navigateTo('admin');
      return null;
    }
    return <Login onLoginSuccess={() => navigateTo('admin')} />;
  }

  // Rota de admin (protegida)
  if (route === 'admin') {
    if (!isAdmin) {
      navigateTo('login');
      return null;
    }
    return <Admin />;
  }

  // Rota home (site principal)
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
