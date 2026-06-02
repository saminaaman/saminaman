import { useMemo, useState } from 'react';
import samiPhoto from './assets/sami-naaman-gym-photo.jpg';

const goals = {
  muscle: 'For muscle gain: focus on progressive overload, enough protein, and planned recovery days.',
  fat: 'For fat loss: combine strength training, cardio, hydration, and a realistic calorie deficit.',
  strength: 'For strength: prioritize compound lifts, good form, and weekly performance tracking.',
  endurance: 'For endurance: increase cardio volume gradually and improve cardiovascular conditioning.'
};

const plans = [
  { name: 'Starter', price: 25, tag: 'Basic', features: ['Gym access 5 days a week', '1 orientation session', 'Basic workout guidance'] },
  { name: 'Strength Plus', price: 45, tag: 'Popular', features: ['Unlimited gym access', '2 coach check-ins monthly', 'Group classes included'] },
  { name: 'Elite', price: 70, tag: 'Premium', features: ['Unlimited access and classes', 'Weekly personal coaching', 'Nutrition consultation'] }
];

function App() {
  const [page, setPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [goal, setGoal] = useState('Choose a goal to see your training recommendation.');
  const [selectedPlan, setSelectedPlan] = useState('Strength Plus');
  const [planFilter, setPlanFilter] = useState('all');
  const [status, setStatus] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const visiblePlans = useMemo(() => {
    if (planFilter === 'under50') return plans.filter(plan => plan.price < 50);
    if (planFilter === 'coaching') return plans.filter(plan => plan.name !== 'Starter');
    return plans;
  }, [planFilter]);

  const bmi = useMemo(() => {
    const h = Number(height) / 100;
    const w = Number(weight);
    if (!h || !w) return null;
    return (w / (h * h)).toFixed(1);
  }, [height, weight]);

  const goTo = nextPage => {
    setPage(nextPage);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const choosePlan = planName => {
    setSelectedPlan(planName);
    goTo('contact');
  };

  const handleSubmit = event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    const message = String(form.get('message') || '').trim();

    if (!name || !email.includes('@') || !message) {
      setStatus('Please complete your name, a valid email, and your message.');
      return;
    }

    setStatus(`Thank you, ${name}. Your ${selectedPlan} inquiry was prepared successfully.`);
    event.currentTarget.reset();
  };

  return (
    <div>
      <header className="site-header">
        <div className="container nav-wrap">
          <button className="logo button-logo" onClick={() => goTo('home')}>Sam<span>Gym</span></button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open navigation menu">☰</button>
          <nav className={menuOpen ? 'nav-links show' : 'nav-links'}>
            <button className={page === 'home' ? 'active' : ''} onClick={() => goTo('home')}>Home</button>
            <button className={page === 'about' ? 'active' : ''} onClick={() => goTo('about')}>About</button>
            <button className={page === 'services' ? 'active' : ''} onClick={() => goTo('services')}>Services</button>
            <button className={page === 'contact' ? 'active' : ''} onClick={() => goTo('contact')}>Contact</button>
          </nav>
        </div>
      </header>

      {page === 'home' && (
        <main>
          <section className="hero">
            <div className="container hero-grid">
              <div>
                <p className="eyebrow">Train hard. Recover smart. Stay consistent.</p>
                <h1>Welcome to SamGym, a modern fitness web app.</h1>
                <p className="hero-text">
                  SamGym is a React fitness website created by Sami Naaman. It helps members explore gym services,
                  compare memberships, calculate fitness information, and contact the gym through a responsive interface.
                </p>
                <div className="hero-actions">
                  <button className="btn btn-primary" onClick={() => goTo('services')}>View Services</button>
                  <button className="btn btn-secondary" onClick={() => goTo('contact')}>Join SamGym</button>
                </div>
                <div className="stats-grid">
                  <article className="stat-card"><h3>1,200+</h3><p>Monthly training sessions</p></article>
                  <article className="stat-card"><h3>8</h3><p>Specialized programs</p></article>
                  <article className="stat-card"><h3>4</h3><p>Responsive React pages</p></article>
                </div>
              </div>
              <article className="profile-card hero-photo-card">
                <img src={samiPhoto} alt="Sami Naaman showing fitness progress for SamGym" className="profile-image" />
                <div className="profile-content">
                  <h3>Sami Naaman Progress</h3>
                  <p>Discipline, consistency, and smart training are the mindset behind SamGym.</p>
                </div>
              </article>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <div className="section-heading">
                <p className="eyebrow">Quick interaction</p>
                <h2>Check your training focus</h2>
                <p>Click a goal to display a matching recommendation using React state.</p>
              </div>
              <div className="goal-buttons">
                <button className="goal-btn" onClick={() => setGoal(goals.muscle)}>Muscle Gain</button>
                <button className="goal-btn" onClick={() => setGoal(goals.fat)}>Fat Loss</button>
                <button className="goal-btn" onClick={() => setGoal(goals.endurance)}>Endurance</button>
                <button className="goal-btn" onClick={() => setGoal(goals.strength)}>Strength</button>
              </div>
              <div className="message-box">{goal}</div>
            </div>
          </section>
        </main>
      )}

      {page === 'about' && (
        <main className="page-main">
          <section className="page-banner">
            <div className="container">
              <p className="eyebrow">About SamGym</p>
              <h1>A fitness website focused on motivation, structure, and healthy routines.</h1>
              <p>SamGym presents gym services in a clear way so visitors can understand the gym, compare options, and contact the team.</p>
            </div>
          </section>
          <section className="section">
            <div className="container two-column">
              <div>
                <h2>Mission</h2>
                <p>SamGym promotes a balanced training lifestyle where members improve strength, confidence, discipline, and overall health.</p>
                <p>The React version transforms the original static website into a functional frontend application with page switching, interactive components, form validation, and responsive layouts.</p>
              </div>
              <div className="info-panel">
                <h3>Core Values</h3>
                <ul className="check-list">
                  <li>Commitment to progress</li>
                  <li>Welcoming atmosphere</li>
                  <li>Professional coaching support</li>
                  <li>Simple responsive user experience</li>
                </ul>
              </div>
            </div>
          </section>
          <section className="section section-light">
            <div className="container">
              <div className="section-heading"><p className="eyebrow">Facilities</p><h2>What members can access</h2></div>
              <div className="feature-grid">
                <article className="feature-card"><h3>Free Weights Zone</h3><p>Dumbbells, barbells, benches, racks, and open training space.</p></article>
                <article className="feature-card"><h3>Cardio Station</h3><p>Treadmills, bikes, rowers, and steppers for endurance work.</p></article>
                <article className="feature-card"><h3>Recovery Corner</h3><p>Mobility tools and space for cooldowns, warm-ups, and flexibility.</p></article>
                <article className="feature-card"><h3>Coaching Desk</h3><p>Members can ask about routines, form checks, and weekly adjustments.</p></article>
              </div>
            </div>
          </section>
        </main>
      )}

      {page === 'services' && (
        <main className="page-main">
          <section className="page-banner">
            <div className="container">
              <p className="eyebrow">Services and plans</p>
              <h1>Choose the membership that fits your training routine.</h1>
              <p>Filter packages, compare benefits, and move directly to the contact page with your preferred option.</p>
            </div>
          </section>
          <section className="section">
            <div className="container">
              <div className="filter-bar">
                <button className={planFilter === 'all' ? 'active-filter' : ''} onClick={() => setPlanFilter('all')}>All Plans</button>
                <button className={planFilter === 'under50' ? 'active-filter' : ''} onClick={() => setPlanFilter('under50')}>Under $50</button>
                <button className={planFilter === 'coaching' ? 'active-filter' : ''} onClick={() => setPlanFilter('coaching')}>With Coaching</button>
              </div>
              <div className="pricing-grid">
                {visiblePlans.map(plan => (
                  <article className={plan.name === 'Strength Plus' ? 'price-card featured-price' : 'price-card'} key={plan.name}>
                    <p className="badge">{plan.tag}</p>
                    <h2>{plan.name}</h2>
                    <p className="price">${plan.price}<span>/month</span></p>
                    <ul>{plan.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                    <button className="btn btn-primary" onClick={() => choosePlan(plan.name)}>Choose {plan.name}</button>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {page === 'contact' && (
        <main className="page-main">
          <section className="page-banner">
            <div className="container">
              <p className="eyebrow">Contact SamGym</p>
              <h1>Ask about memberships, coaching, or your first visit.</h1>
              <p>The contact form uses React inputs and validation before showing a success message.</p>
            </div>
          </section>
          <section className="section">
            <div className="container contact-grid">
              <form className="contact-form" onSubmit={handleSubmit}>
                <label>Name<input name="name" type="text" placeholder="Your name" /></label>
                <label>Email<input name="email" type="email" placeholder="your@email.com" /></label>
                <label>Plan
                  <select value={selectedPlan} onChange={event => setSelectedPlan(event.target.value)}>
                    {plans.map(plan => <option key={plan.name}>{plan.name}</option>)}
                  </select>
                </label>
                <label>Message<textarea name="message" placeholder="Tell us about your goal"></textarea></label>
                <button className="btn btn-primary" type="submit">Send Inquiry</button>
                {status && <p className="form-response">{status}</p>}
              </form>
              <div className="info-panel">
                <h3>Contact Information</h3>
                <p><strong>Owner:</strong> Sami Naaman</p>
                <p><strong>Location:</strong> Downtown Fitness Avenue</p>
                <p><strong>Phone:</strong> 7054242</p>
                <p><strong>Email:</strong> info@samgym.com</p>
                <h3>BMI Calculator</h3>
                <label>Height in cm<input value={height} onChange={event => setHeight(event.target.value)} type="number" placeholder="175" /></label>
                <label>Weight in kg<input value={weight} onChange={event => setWeight(event.target.value)} type="number" placeholder="75" /></label>
                <p className="form-response">{bmi ? `Estimated BMI: ${bmi}` : 'Enter height and weight to calculate BMI.'}</p>
              </div>
            </div>
          </section>
        </main>
      )}

      <footer className="site-footer">
        <div className="container footer-grid">
          <div><h3>SamGym</h3><p>React fitness web application created by Sami Naaman for CSCI390 Web Programming.</p></div>
          <div><h4>Pages</h4><button onClick={() => goTo('home')}>Home</button><button onClick={() => goTo('about')}>About</button><button onClick={() => goTo('services')}>Services</button><button onClick={() => goTo('contact')}>Contact</button></div>
          <div><h4>Hours</h4><p>Mon-Sat: 6:00 AM - 11:00 PM</p><p>Sunday: 8:00 AM - 8:00 PM</p></div>
        </div>
      </footer>
    </div>
  );
}

export default App;
