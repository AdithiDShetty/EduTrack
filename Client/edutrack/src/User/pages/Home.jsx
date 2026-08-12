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

  // Loading state for backend data
  const [loading, setLoading] = useState(true);

  // --- Enhanced Theme Constants ---
  const theme = {
    primary: '#4f46e5',
    primaryGradient:
      'linear-gradient(135deg, #3b82f6 0%, #4f46e5 100%)',
    textDark: '#0f172a',
    textLight: '#64748b',
    bgLight: '#f8fafc',
    white: '#ffffff',
    border: '#e2e8f0',
    accent: '#eef2ff',
    success: '#10b981',

    // Unique colors for features
    iconColors: [
      { bg: '#fee2e2', text: '#ef4444' },
      { bg: '#e0e7ff', text: '#4f46e5' },
      { bg: '#fef3c7', text: '#f59e0b' },
      { bg: '#d1fae5', text: '#10b981' },
      { bg: '#e0f2fe', text: '#0ea5e9' },
      { bg: '#f3e8ff', text: '#a855f7' },
    ],
  };

  const features = [
    {
      title: 'Curated Courses',
      desc: 'Hand-picked quality content across top platforms.',
      icon: '📖',
      colorIdx: 0,
    },
    {
      title: 'Personal Wishlist',
      desc: 'Save courses you love and revisit them anytime.',
      icon: '🤍',
      colorIdx: 1,
    },
    {
      title: 'Study Planner',
      desc: 'Plan your learning schedule and stay consistent.',
      icon: '📅',
      colorIdx: 2,
    },
    {
      title: 'Track Progress',
      desc: 'Monitor completed and ongoing certifications.',
      icon: '📈',
      colorIdx: 3,
    },
    {
      title: 'Easy Access',
      desc: 'Jump into learning with direct platform links.',
      icon: '⚡',
      colorIdx: 4,
    },
    {
      title: 'Community Insights',
      desc: 'Honest reviews from a global student body.',
      icon: '⭐',
      colorIdx: 5,
    },
  ];

  const scrollToSection = (elementRef) => {
    if (elementRef.current) {
      const offset = elementRef.current.offsetTop - 80;

      window.scrollTo({
        top: offset,
        behavior: 'smooth',
      });
    }
  };

  // Fetch categories and courses from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [catRes, courseRes] = await Promise.all([
          API.get('/categories'),
          API.get('/courses'),
        ]);

        setCategories(catRes.data);
        setFeaturedCourses(courseRes.data.slice(0, 6));
      } catch (err) {
        console.error('Data fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const formatDuration = (duration) => {
    const num = Number(duration);

    if (!num) return '';

    const hours = Math.floor(num);
    const mins = Math.round((num - hours) * 60);

    return hours > 0
      ? `${hours}h ${mins > 0 ? mins + 'm' : ''}`
      : `${mins}m`;
  };

  // --- Dynamic Styles Object ---
  const styles = {
    container: {
      fontFamily: '"Plus Jakarta Sans", Inter, -apple-system, sans-serif',
      color: theme.textDark,
      backgroundColor: theme.white,
      lineHeight: '1.6',
      overflowX: 'hidden',
    },

    nav: {
      position: 'fixed',
      top: 0,
      width: '100%',
      height: '76px',
      backgroundColor: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(226, 232, 240, 0.6)',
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
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '15px',
      transition: 'all 0.3s ease',
      padding: '8px 12px',
      borderRadius: '8px',
      backgroundColor: active ? theme.accent : 'transparent',
    }),

    btnPrimary: {
      background: theme.primaryGradient,
      color: 'white',
      padding: '10px 22px',
      borderRadius: '10px',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 14px 0 rgba(79, 70, 229, 0.3)',
    },

    hero: {
      padding: '180px 24px 120px',
      textAlign: 'center',
      background:
        'linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 50%, #fae8ff 100%)',
      position: 'relative',
    },

    card: (hovering) => ({
      backgroundColor: theme.white,
      borderRadius: '24px',
      border: `1px solid ${theme.border}`,
      transition:
        'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      transform: hovering ? 'translateY(-6px)' : 'none',
      boxShadow: hovering
        ? '0 20px 40px -10px rgba(0,0,0,0.08), 0 0 20px rgba(79, 70, 229, 0.05)'
        : '0 4px 6px -1px rgba(0,0,0,0.02)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }),

    categoryCard: (hovering) => ({
      backgroundColor: hovering ? theme.primary : theme.white,
      color: hovering ? theme.white : theme.textDark,
      borderRadius: '16px',
      border: `1px solid ${
        hovering ? theme.primary : theme.border
      }`,
      transition: 'all 0.3s ease',
      transform: hovering ? 'translateY(-4px)' : 'none',
      boxShadow: hovering
        ? '0 10px 25px -5px rgba(79, 70, 229, 0.3)'
        : '0 2px 4px rgba(0,0,0,0.02)',
    }),
  };

  return (
    <div style={styles.container}>
      {/* Spinner Animation */}
      <style>
        {`
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(5px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>

      {/* Loading Screen */}
      {loading && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(255, 255, 255, 0.97)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            animation: 'fadeIn 0.2s ease',
          }}
        >
          {/* Spinner */}
          <div
            style={{
              width: '46px',
              height: '46px',
              border: `4px solid ${theme.border}`,
              borderTop: `4px solid ${theme.primary}`,
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
              marginBottom: '22px',
            }}
          />

          {/* Loading text */}
          <p
            style={{
              margin: 0,
              fontSize: '18px',
              fontWeight: '700',
              color: theme.textDark,
            }}
          >
            Loading EduTrack...
          </p>

          <p
            style={{
              marginTop: '6px',
              fontSize: '14px',
              color: theme.textLight,
            }}
          >
            Fetching courses and categories
          </p>
        </div>
      )}

      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.navInner}>
          <Link
            to="/"
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span style={{ fontSize: '26px' }}>🚀</span>

            <span
              style={{
                fontSize: '22px',
                fontWeight: '800',
                background: theme.primaryGradient,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              EduTrack
            </span>
          </Link>

          <div style={{ display: 'flex', gap: '4px' }}>
            {['features', 'courses', 'categories'].map((item) => (
              <button
                key={item}
                style={styles.navLink(
                  hoveredItem === `nav-${item}`
                )}
                onMouseEnter={() =>
                  setHoveredItem(`nav-${item}`)
                }
                onMouseLeave={() => setHoveredItem(null)}
                onClick={() =>
                  scrollToSection(
                    item === 'features'
                      ? featuresRef
                      : item === 'courses'
                      ? coursesRef
                      : categoriesRef
                  )
                }
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            {!user ? (
              <>
                <button
                  onClick={() => navigate('/login')}
                  style={{
                    ...styles.navLink(false),
                    color: theme.textDark,
                  }}
                >
                  Log in
                </button>

                <button
                  onClick={() => navigate('/register')}
                  style={{
                    ...styles.btnPrimary,
                    padding: '10px 24px',
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.transform = 'translateY(-2px)')
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.transform = 'translateY(0)')
                  }
                >
                  Get Started
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleLogout}
                  style={{
                    ...styles.navLink(false),
                    color: theme.textLight,
                  }}
                >
                  Logout
                </button>

                <button
                  onClick={() =>
                    navigate(
                      user?.role === 'admin'
                        ? '/admin'
                        : '/dashboard'
                    )
                  }
                  style={styles.btnPrimary}
                >
                  Dashboard
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header style={styles.hero}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 20px',
            background: 'white',
            color: theme.primary,
            borderRadius: '100px',
            fontSize: '14px',
            fontWeight: '700',
            marginBottom: '32px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          }}
        >
          <span style={{ fontSize: '16px' }}>✨</span>
          Your complete learning OS
        </div>

        <h1
          style={{
            fontSize: 'clamp(46px, 8vw, 76px)',
            fontWeight: '800',
            letterSpacing: '-0.03em',
            lineHeight: '1.15',
            marginBottom: '24px',
          }}
        >
          Learn smarter. <br />

          <span
            style={{
              background: theme.primaryGradient,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Track everything.
          </span>
        </h1>

        <p
          style={{
            fontSize: '20px',
            color: theme.textLight,
            maxWidth: '640px',
            margin: '0 auto 48px',
            lineHeight: '1.7',
          }}
        >
          The elegant, colorful way to discover, plan, and
          master courses from the world's best platforms.
        </p>

        <div
          style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
          }}
        >
          <button
            onClick={() =>
              navigate(
                user
                  ? user.role === 'admin'
                    ? '/admin'
                    : '/dashboard'
                  : '/login'
              )
            }
            style={{
              ...styles.btnPrimary,
              padding: '18px 36px',
              fontSize: '16px',
              borderRadius: '14px',
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow =
                '0 8px 20px rgba(79,70,229,0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow =
                '0 4px 14px 0 rgba(79, 70, 229, 0.3)';
            }}
          >
            {user ? 'Go to Dashboard' : 'Start Learning Free'}
          </button>

          <button
            onClick={() => scrollToSection(coursesRef)}
            style={{
              backgroundColor: 'white',
              border: `1px solid ${theme.border}`,
              color: theme.textDark,
              padding: '18px 36px',
              borderRadius: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '16px',
              transition: 'all 0.2s ease',
              boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = theme.primary;
              e.target.style.color = theme.primary;
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = theme.border;
              e.target.style.color = theme.textDark;
            }}
          >
            Browse Catalog
          </button>
        </div>
      </header>

      {/* Features Section */}
      <section
        ref={featuresRef}
        style={{
          padding: '120px 24px',
          backgroundColor: theme.white,
        }}
      >
        <div
          style={{
            textAlign: 'center',
            marginBottom: '70px',
          }}
        >
          <h2
            style={{
              fontSize: '40px',
              fontWeight: '800',
              marginBottom: '16px',
            }}
          >
            Everything you need
          </h2>

          <p
            style={{
              color: theme.textLight,
              fontSize: '18px',
            }}
          >
            Powerful tools designed for organized learners.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '30px',
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          {features.map((f, i) => (
            <div
              key={i}
              style={{
                ...styles.card(
                  hoveredItem === `f-${i}`
                ),
                padding: '40px',
              }}
              onMouseEnter={() =>
                setHoveredItem(`f-${i}`)
              }
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div
                style={{
                  fontSize: '28px',
                  marginBottom: '24px',
                  background:
                    theme.iconColors[f.colorIdx].bg,
                  color:
                    theme.iconColors[f.colorIdx].text,
                  width: '64px',
                  height: '64px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '16px',
                }}
              >
                {f.icon}
              </div>

              <h3
                style={{
                  fontSize: '22px',
                  fontWeight: '700',
                  marginBottom: '12px',
                }}
              >
                {f.title}
              </h3>

              <p
                style={{
                  color: theme.textLight,
                  fontSize: '16px',
                  lineHeight: '1.6',
                }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section
        ref={categoriesRef}
        style={{
          padding: '100px 24px',
          backgroundColor: theme.bgLight,
        }}
      >
        <div
          style={{
            textAlign: 'center',
            marginBottom: '60px',
          }}
        >
          <h2
            style={{
              fontSize: '40px',
              fontWeight: '800',
              marginBottom: '16px',
            }}
          >
            Explore by category
          </h2>

          <p
            style={{
              color: theme.textLight,
              fontSize: '18px',
            }}
          >
            Find exactly what you want to learn next.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '20px',
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          {categories.map((cat) => (
            <div
              key={cat._id}
              style={{
                ...styles.categoryCard(
                  hoveredItem === cat._id
                ),
                padding: '24px 32px',
                textAlign: 'center',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onMouseEnter={() =>
                setHoveredItem(cat._id)
              }
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() =>
                navigate(
                  `/courses?category=${cat._id}`
                )
              }
            >
              <h4
                style={{
                  fontWeight: '700',
                  fontSize: '18px',
                  marginBottom: '6px',
                }}
              >
                {cat.name}
              </h4>

              <p
                style={{
                  fontSize: '14px',
                  color:
                    hoveredItem === cat._id
                      ? '#e0e7ff'
                      : theme.textLight,
                  fontWeight: '500',
                }}
              >
                {cat.coursesCount || 0} courses
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses Section */}
      <section
        ref={coursesRef}
        style={{
          padding: '120px 24px',
          backgroundColor: theme.white,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            maxWidth: '1200px',
            margin: '0 auto 56px',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <div>
            <h2
              style={{
                fontSize: '40px',
                fontWeight: '800',
                marginBottom: '12px',
              }}
            >
              Featured courses
            </h2>

            <p
              style={{
                color: theme.textLight,
                fontSize: '18px',
              }}
            >
              Hand-picked by our community experts.
            </p>
          </div>

          <Link
            to="/courses"
            style={{
              color: theme.primary,
              fontWeight: '700',
              textDecoration: 'none',
              padding: '10px 20px',
              background: theme.accent,
              borderRadius: '8px',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) =>
              (e.target.style.background = '#e0e7ff')
            }
            onMouseLeave={(e) =>
              (e.target.style.background = theme.accent)
            }
          >
            View all courses →
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '32px',
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          {featuredCourses.map((course) => (
            <div
              key={course._id}
              style={styles.card(
                hoveredItem === course._id
              )}
              onMouseEnter={() =>
                setHoveredItem(course._id)
              }
              onMouseLeave={() => setHoveredItem(null)}
            >
              {/* Course Image */}
              <div
                style={{
                  height: '220px',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                {course.image ? (
                  <img
                    src={
                      course.image?.startsWith('http')
                        ? course.image
                        : `${
                            import.meta.env.VITE_API_URL
                          }/uploads/${course.image}`
                    }
                    alt={course.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transform:
                        hoveredItem === course._id
                          ? 'scale(1.05)'
                          : 'scale(1)',
                      transition:
                        'transform 0.5s ease',
                    }}
                  />
                ) : (
                  <div
                    style={{
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '72px',
                      color: 'white',
                      background:
                        'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
                      transform:
                        hoveredItem === course._id
                          ? 'scale(1.05)'
                          : 'scale(1)',
                      transition:
                        'transform 0.5s ease',
                    }}
                  >
                    {course.title?.charAt(0)}
                  </div>
                )}
              </div>

              {/* Course Details */}
              <div
                style={{
                  padding: '32px 24px 24px',
                  flexGrow: 1,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '12px',
                      background: theme.accent,
                      color: theme.primary,
                      padding: '6px 12px',
                      borderRadius: '100px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {course.category?.name ||
                      'General'}
                  </span>

                  <span
                    style={{
                      color:
                        course.type === 'Free'
                          ? theme.success
                          : theme.textDark,
                      fontWeight: '800',
                      fontSize: '20px',
                    }}
                  >
                    {course.type === 'Free'
                      ? 'Free'
                      : `₹${course.price}`}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '20px',
                    fontWeight: '700',
                    marginBottom: '12px',
                    lineHeight: '1.4',
                  }}
                >
                  {course.title}
                </h3>

                <p
                  style={{
                    fontSize: '15px',
                    color: theme.textLight,
                    marginBottom: '24px',
                    flexGrow: 1,
                    lineHeight: '1.6',
                  }}
                >
                  {course.description?.substring(
                    0,
                    90
                  )}
                  ...
                </p>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '20px',
                    borderTop: `1px solid ${theme.border}`,
                    marginBottom: '24px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '14px',
                        fontWeight: '700',
                        color: theme.textDark,
                      }}
                    >
                      {course.platform}
                    </span>

                    <span
                      style={{
                        fontSize: '13px',
                        color: theme.textLight,
                        marginTop: '2px',
                      }}
                    >
                      {course.instructor || 'EduTrack'}
                    </span>
                  </div>

                  <span
                    style={{
                      fontSize: '13px',
                      color: theme.textLight,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      background: theme.bgLight,
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontWeight: '600',
                    }}
                  >
                    ⏱ {formatDuration(course.duration)}
                  </span>
                </div>

                <button
                  onClick={() =>
                    window.open(
                      course.link,
                      '_blank'
                    )
                  }
                  style={{
                    ...styles.btnPrimary,
                    width: '100%',
                    padding: '14px',
                    borderRadius: '12px',
                    fontSize: '15px',
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.background =
                      'linear-gradient(135deg, #2563eb 0%, #4338ca 100%)')
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.background =
                      theme.primaryGradient)
                  }
                >
                  View Course Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: '80px 24px',
          textAlign: 'center',
          backgroundColor: theme.bgLight,
          borderTop: `1px solid ${theme.border}`,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <span style={{ fontSize: '28px' }}>🚀</span>

          <span
            style={{
              fontSize: '20px',
              fontWeight: '800',
              color: theme.textDark,
            }}
          >
            EduTrack
          </span>

          <p
            style={{
              color: theme.textLight,
              fontSize: '15px',
              maxWidth: '400px',
              margin: '0 auto',
            }}
          >
            Your complete system for discovering and
            tracking the best educational content on the
            web.
          </p>

          <div
            style={{
              marginTop: '32px',
              color: '#94a3b8',
              fontSize: '14px',
            }}
          >
            © 2026 EduTrack. Built for curious minds.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;