import React, { useRef, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../../api/axios';
import useAuth from '../../hooks/useAuth';

const Home = () => {
  const featuresRef = useRef(null);
  const coursesRef = useRef(null);
  const categoriesRef = useRef(null);
  const navigate = useNavigate();

  const { user, logout } = useAuth();
  const [categories, setCategories] = useState([]);
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [hoveredItem, setHoveredItem] = useState(null);

  // --- Theme Constants for UI Consistency ---
  const theme = {
    primary: '#2563eb',
    primaryHover: '#1d4ed8',
    textDark: '#0f172a',
    textLight: '#64748b',
    bgLight: '#f8fafc',
    white: '#ffffff',
    border: '#e2e8f0',
    accent: '#e0f2fe',
  };

  const features = [
    { title: 'Curated Courses', desc: 'Hand-picked quality content across top platforms.', icon: '📖' },
    { title: 'Personal Wishlist', desc: 'Save courses you love and revisit them anytime.', icon: '🤍' },
    { title: 'Study Planner', desc: 'Plan your learning schedule and stay consistent.', icon: '📅' },
    { title: 'Track Progress', desc: "Monitor completed and ongoing certifications.", icon: '📈' },
    { title: 'Easy Access', desc: 'Jump into learning with direct platform links.', icon: '⚡' },
    { title: 'Community Insights', desc: 'Honest reviews from a global student body.', icon: '⭐' },
  ];

  const scrollToSection = (elementRef) => {
    if (elementRef.current) {
      const offset = elementRef.current.offsetTop - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, courseRes] = await Promise.all([
          API.get('/categories'),
          API.get('/courses')
        ]);
        setCategories(catRes.data);
        setFeaturedCourses(courseRes.data.slice(0, 6));
      } catch (err) {
        console.error("Data fetch error:", err);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const formatDuration = (duration) => {
    const num = Number(duration);
    if (!num) return "";
    const hours = Math.floor(num);
    const mins = Math.round((num - hours) * 60);
    return hours > 0 ? `${hours}h ${mins > 0 ? mins + 'm' : ''}` : `${mins}m`;
  };

  // --- Styles Object ---
  const styles = {
    container: {
      fontFamily: 'Inter, -apple-system, system-ui, sans-serif',
      color: theme.textDark,
      backgroundColor: theme.white,
      lineHeight: '1.6',
    },
    nav: {
      position: 'fixed',
      top: 0,
      width: '100%',
      height: '72px',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderBottom: `1px solid ${theme.border}`,
      display: 'flex',
      justifyContent: 'center',
      zIndex: 1000,
    },
    navInner: {
      width: '100%',
      maxWidth: '1200px',
      padding: '0 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    navLink: (active) => ({
      background: 'none',
      border: 'none',
      color: active ? theme.primary : theme.textLight,
      fontWeight: '500',
      cursor: 'pointer',
      fontSize: '15px',
      transition: 'all 0.2s ease',
      padding: '8px 12px',
      borderRadius: '6px',
    }),
    btnPrimary: {
      backgroundColor: theme.primary,
      color: 'white',
      padding: '10px 20px',
      borderRadius: '8px',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s ease',
      boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.2)',
    },
    hero: {
      padding: '160px 24px 100px',
      textAlign: 'center',
      background: 'radial-gradient(circle at 50% 0%, #eff6ff 0%, #ffffff 50%)',
    },
    card: (hovering) => ({
      backgroundColor: theme.white,
      borderRadius: '20px',
      border: `1px solid ${hovering ? theme.primary : theme.border}`,
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      transform: hovering ? 'translateY(-8px)' : 'none',
      boxShadow: hovering ? '0 20px 25px -5px rgba(0,0,0,0.1)' : 'none',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }),
  };

  return (
    <div style={styles.container}>
      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.navInner}>
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '24px' }}>🎓</span>
            <span style={{ fontSize: '20px', fontWeight: '800', color: theme.textDark }}>EduTrack</span>
          </Link>

          <div style={{ display: 'flex', gap: '8px' }}>
            {['features', 'courses', 'categories'].map((item) => (
              <button
                key={item}
                style={styles.navLink(hoveredItem === item)}
                onMouseEnter={() => setHoveredItem(item)}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={() => scrollToSection(item === 'features' ? featuresRef : item === 'courses' ? coursesRef : categoriesRef)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {!user ? (
              <>
                <button onClick={() => navigate("/login")} style={{ ...styles.navLink(false), color: theme.textDark }}>Log in</button>
                <button onClick={() => navigate("/register")} style={styles.btnPrimary}>Get Started</button>
              </>
            ) : (
              <>
                <button onClick={handleLogout} style={{ ...styles.navLink(false), color: theme.textLight }}>Logout</button>
                <button onClick={() => navigate("/dashboard")} style={styles.btnPrimary}>Dashboard</button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header style={styles.hero}>
        <div style={{ display: 'inline-block', padding: '6px 16px', background: theme.accent, color: theme.primary, borderRadius: '100px', fontSize: '13px', fontWeight: '600', marginBottom: '24px' }}>
          ✨ Your complete learning OS
        </div>
        <h1 style={{ fontSize: 'clamp(40px, 8vw, 72px)', fontWeight: '800', letterSpacing: '-0.04em', lineHeight: '1.1', marginBottom: '24px' }}>
          Learn smarter. <br />
          <span style={{ color: theme.primary }}>Track everything.</span>
        </h1>
        <p style={{ fontSize: '19px', color: theme.textLight, maxWidth: '600px', margin: '0 auto 40px' }}>
          The elegant way to discover, plan, and master courses from the world's best platforms.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button 
            onClick={() => navigate(user ? "/dashboard" : "/login")} 
            style={{ ...styles.btnPrimary, padding: '16px 32px', fontSize: '16px' }}
          >
            {user ? "Go to Dashboard" : "Start Learning Free"}
          </button>
          <button 
            onClick={() => scrollToSection(coursesRef)}
            style={{ backgroundColor: 'white', border: `1px solid ${theme.border}`, padding: '16px 32px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '16px' }}
          >
            Browse Catalog
          </button>
        </div>
      </header>

      {/* Features Section */}
      <section ref={featuresRef} style={{ padding: '100px 24px', backgroundColor: theme.bgLight }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '16px' }}>Everything you need</h2>
          <p style={{ color: theme.textLight }}>Powerful tools designed for organized learners.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', maxWidth: '1200px', margin: '0 auto' }}>
          {features.map((f, i) => (
            <div 
              key={i} 
              style={{ ...styles.card(hoveredItem === `f-${i}`), padding: '32px' }}
              onMouseEnter={() => setHoveredItem(`f-${i}`)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div style={{ fontSize: '24px', marginBottom: '20px', background: theme.accent, width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '12px' }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px' }}>{f.title}</h3>
              <p style={{ color: theme.textLight, fontSize: '15px' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section ref={categoriesRef} style={{ padding: '100px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '16px' }}>Explore by category</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', maxWidth: '1200px', margin: '0 auto' }}>
          {categories.map((cat) => (
            <div 
              key={cat._id} 
              style={{ ...styles.card(hoveredItem === cat._id), padding: '24px', textAlign: 'center', cursor: 'pointer' }}
              onMouseEnter={() => setHoveredItem(cat._id)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => navigate(`/courses?category=${cat._id}`)}
            >
              <h4 style={{ fontWeight: '700', marginBottom: '4px' }}>{cat.name}</h4>
              <p style={{ fontSize: '12px', color: '#94a3b8' }}>{cat.coursesCount || 0} courses</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses Section */}
      <section ref={coursesRef} style={{ padding: '100px 24px', backgroundColor: theme.bgLight }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: '1200px', margin: '0 auto 48px' }}>
          <div>
            <h2 style={{ fontSize: '36px', fontWeight: '800' }}>Featured courses</h2>
            <p style={{ color: theme.textLight }}>Hand-picked by our community experts.</p>
          </div>
          <Link to="/courses" style={{ color: theme.primary, fontWeight: '700', textDecoration: 'none' }}>View all →</Link>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', maxWidth: '1200px', margin: '0 auto' }}>
          {featuredCourses.map((course) => (
            <div 
              key={course._id} 
              style={styles.card(hoveredItem === course._id)}
              onMouseEnter={() => setHoveredItem(course._id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div style={{ height: '200px', backgroundColor: '#eff6ff', overflow: 'hidden' }}>
                {course.image ? (
                  <img src={`http://localhost:5000/uploads/${course.image}`} alt={course.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '64px', color: '#bfdbfe' }}>{course.title?.charAt(0)}</div>
                )}
              </div>
              
              <div style={{ padding: '24px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontSize: '11px', background: theme.accent, color: theme.primary, padding: '4px 8px', borderRadius: '4px', fontWeight: '700', textTransform: 'uppercase' }}>
                    {course.category?.name || 'General'}
                  </span>
                  <span style={{ color: theme.primary, fontWeight: '800', fontSize: '18px' }}>
                    {course.type === "Free" ? "Free" : `₹${course.price}`}
                  </span>
                </div>
                
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '12px' }}>{course.title}</h3>
                <p style={{ fontSize: '14px', color: theme.textLight, marginBottom: '20px', flexGrow: 1 }}>
                  {course.description?.substring(0, 85)}...
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: `1px solid ${theme.border}`, marginBottom: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '13px', fontWeight: '700' }}>{course.platform}</span>
                    <span style={{ fontSize: '11px', color: '#94a3b8' }}>{course.instructor || 'EduTrack'}</span>
                  </div>
                  <span style={{ fontSize: '13px', color: theme.textLight }}>{formatDuration(course.duration)}</span>
                </div>
                
                <button 
                  onClick={() => window.open(course.link, "_blank")}
                  style={{ ...styles.btnPrimary, width: '100%', padding: '12px' }}
                >
                  View Course
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ padding: '60px 24px', textAlign: 'center', borderTop: `1px solid ${theme.border}`, color: '#94a3b8', fontSize: '14px' }}>
        © 2026 EduTrack. Built for curious minds.
      </footer>
    </div>
  );
};

export default Home;