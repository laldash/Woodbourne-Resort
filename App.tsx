import { FormEvent, useMemo, useState } from "react";
import "./index.css";

type Tier = "Gold" | "Diamond" | "Platinum";
type Member = {
  name: string;
  phone: string;
  email: string;
  birthday: string;
  city: string;
  id: string;
  tier: Tier;
  roomNights: number;
  joined: string;
};

const tiers: { name: Tier; eyebrow: string; nights: string; intro: string; benefits: string[] }[] = [
  {
    name: "Gold",
    eyebrow: "A warm welcome",
    nights: "After your first completed stay",
    intro: "Your introduction to thoughtful recognition across our destinations.",
    benefits: [
      "Welcome drink",
      "Priority check-in",
      "Birthday dessert",
      "Reservation assistance across all properties",
      "Invitations to selected experiences",
      "Recognition across all properties",
    ],
  },
  {
    name: "Diamond",
    eyebrow: "A little more personal",
    nights: "4 completed room nights in 12 months",
    intro: "For guests who return and make more of every destination.",
    benefits: [
      "Special welcome amenity",
      "Late checkout until 2 PM, subject to availability",
      "One-category room upgrade, subject to availability",
      "Birthday dessert and non-alcoholic beverage",
      "Priority reservations and event invitations",
      "Priority recognition across properties",
    ],
  },
  {
    name: "Platinum",
    eyebrow: "Our highest recognition",
    nights: "8 completed room nights in 12 months",
    intro: "Our most personalised expression of Woodbourne hospitality.",
    benefits: [
      "Personalised welcome amenity",
      "Late checkout until 4 PM, subject to availability",
      "One-category room upgrade, subject to availability",
      "Birthday dining experience or special amenity",
      "Priority booking and personalised assistance",
      "Exclusive event invitations and annual appreciation gift",
    ],
  },
];

const destinations = [
  {
    city: "Goa",
    property: "Woodbourne Indismart Resort",
    tag: "Coastal escapes",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85",
    description:
      "Discover relaxed resort living, nature-inspired moments and the flavours of Goa.",
    experience: "The Goan Culinary Experience",
  },
  {
    city: "Bengaluru",
    property: "Chocolate House",
    tag: "A taste of creativity",
    image:
      "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=1200&q=85",
    description:
      "Explore chocolate artistry, pastry demonstrations and memorable patisserie experiences.",
    experience: "The Chocolate Experience",
  },
  {
    city: "Kolkata",
    property: "Indismart Hotel",
    tag: "Culture and cuisine",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85",
    description:
      "Experience thoughtful city hospitality, Bengali culinary traditions and seasonal events.",
    experience: "The Bengal Culinary Experience",
  },
];

const experiences = [
  {
    title: "The Goan Culinary Experience",
    place: "Goa",
    description: "Goan food tastings, seasonal menus and intimate chef-led experiences.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "The Chocolate Experience",
    place: "Bengaluru",
    description: "Chocolate tastings, pastry workshops and dessert demonstrations.",
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "The Bengal Culinary Experience",
    place: "Kolkata",
    description: "Traditional menu tastings, Bengali food festivals and seasonal events.",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=85",
  },
];

function getTier(roomNights: number): Tier {
  if (roomNights >= 8) return "Platinum";
  if (roomNights >= 4) return "Diamond";
  return "Gold";
}

function createMemberId() {
  return `WPC-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [member, setMember] = useState<Member | null>(null);
  const [loginPhone, setLoginPhone] = useState("");
  const [loginMessage, setLoginMessage] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [showDashboard, setShowDashboard] = useState(false);

  const nextTier = useMemo(() => {
    if (!member) return null;
    if (member.roomNights >= 8) return null;
    if (member.roomNights >= 4) return { name: "Platinum", remaining: 8 - member.roomNights };
    return { name: "Diamond", remaining: 4 - member.roomNights };
  }, [member]);

  function openJoin() {
    setFormMessage("");
    setJoinOpen(true);
    setMenuOpen(false);
  }

  function handleJoin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const birthday = String(data.get("birthday") || "");
    const city = String(data.get("city") || "");
    const accepted = data.get("terms") === "on";

    if (!name || !phone || !email || !birthday || !city || !accepted) {
      setFormMessage("Please complete all required fields and accept the membership terms.");
      return;
    }

    const newMember: Member = {
      name,
      phone,
      email,
      birthday,
      city,
      id: createMemberId(),
      tier: "Gold",
      roomNights: 1,
      joined: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };
    setMember(newMember);
    setJoinOpen(false);
    setShowDashboard(true);
    setFormMessage("");
  }

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginMessage("");
    if (member && member.phone.replace(/\s/g, "") === loginPhone.replace(/\s/g, "")) {
      setLoginOpen(false);
      setShowDashboard(true);
      return;
    }
    setLoginMessage(
      "No matching member is available in this preview session. Register for a preview membership or connect a member database for persistent accounts."
    );
  }

  function addPreviewNight() {
    if (!member) return;
    const roomNights = member.roomNights + 1;
    setMember({ ...member, roomNights, tier: getTier(roomNights) });
  }

  function closeOverlays() {
    setJoinOpen(false);
    setLoginOpen(false);
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a href="#home" className="brand" onClick={() => setShowDashboard(false)} aria-label="Woodbourne Privilege Club home">
          <span className="brand-mark">W</span>
          <span className="brand-copy">
            <strong>WOODBOURNE</strong>
            <small>PRIVILEGE CLUB</small>
          </span>
        </a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? "×" : "☰"}
        </button>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`}>
          <a href="#membership" onClick={() => setMenuOpen(false)}>Membership</a>
          <a href="#destinations" onClick={() => setMenuOpen(false)}>Destinations</a>
          <a href="#experiences" onClick={() => setMenuOpen(false)}>Experiences</a>
          <a href="#passport" onClick={() => setMenuOpen(false)}>Three-City Passport</a>
          <button className="nav-login" onClick={() => { setLoginOpen(true); setMenuOpen(false); }}>Member login</button>
          <button className="button button-dark nav-join" onClick={openJoin}>Join the club <span>↗</span></button>
        </nav>
      </header>

      {showDashboard && member ? (
        <main className="dashboard-wrap">
          <div className="dashboard-topline">
            <button className="text-button" onClick={() => setShowDashboard(false)}>← Back to website</button>
            <span className="eyebrow">MEMBER SPACE</span>
          </div>
          <section className="dashboard-heading">
            <div>
              <p className="eyebrow">WELCOME TO YOUR PRIVILEGE CLUB</p>
              <h1>Good to have you here, <em>{member.name.split(" ")[0]}.</em></h1>
              <p>Your membership connects your stays and experiences across Goa, Bengaluru and Kolkata.</p>
            </div>
            <span className={`tier-pill ${member.tier.toLowerCase()}`}>{member.tier} member</span>
          </section>
          <div className="dashboard-grid">
            <article className={`digital-card ${member.tier.toLowerCase()}`}>
              <div className="digital-card-top"><span>WOODBOURNE</span><span>PRIVILEGE CLUB</span></div>
              <div className="digital-card-main">
                <span className="digital-card-label">MEMBERSHIP</span>
                <h2>{member.tier}</h2>
                <p>{member.name}</p>
              </div>
              <div className="digital-card-bottom"><span>{member.id}</span><span>THREE DESTINATIONS · ONE MEMBERSHIP</span></div>
            </article>
            <article className="dashboard-panel room-night-panel">
              <p className="eyebrow">YOUR JOURNEY</p>
              <div className="night-number">{member.roomNights}<span> completed room nights</span></div>
              {nextTier ? (
                <>
                  <p className="muted">{nextTier.remaining} more completed {nextTier.remaining === 1 ? "night" : "nights"} to reach {nextTier.name}.</p>
                  <div className="progress-track"><span style={{ width: `${Math.min(100, (member.roomNights / (member.tier === "Gold" ? 4 : 8)) * 100)}%` }} /></div>
                  <small className="muted">Progress is based on completed room nights in a rolling 12-month period.</small>
                </>
              ) : (
                <p className="muted">You have reached our highest membership level. Thank you for being part of the club.</p>
              )}
              <button className="button button-outline preview-action" onClick={addPreviewNight}>＋ Add a sample room night</button>
              <small className="preview-note">Preview control only. Connect authorised staff tools before live use.</small>
            </article>
            <article className="dashboard-panel passport-panel">
              <p className="eyebrow">THREE-CITY PASSPORT</p>
              <h3>Where will your next stay take you?</h3>
              <div className="passport-mini-list">
                {destinations.map((destination) => <div key={destination.city}><span className="passport-dot" /> <span>{destination.city}</span><small>Awaiting your visit</small></div>)}
              </div>
            </article>
            <article className="dashboard-panel profile-panel">
              <p className="eyebrow">MEMBER DETAILS</p>
              <dl>
                <div><dt>Email</dt><dd>{member.email}</dd></div>
                <div><dt>Mobile</dt><dd>{member.phone}</dd></div>
                <div><dt>Home city</dt><dd>{member.city}</dd></div>
                <div><dt>Birthday</dt><dd>{member.birthday}</dd></div>
                <div><dt>Member since</dt><dd>{member.joined}</dd></div>
              </dl>
            </article>
          </div>
          <div className="dashboard-footer"><button className="text-button" onClick={() => { setMember(null); setShowDashboard(false); }}>End preview session</button><span>Your membership details are held only for this browser session in this demonstration.</span></div>
        </main>
      ) : (
        <main>
          <section className="hero" id="home">
            <div className="hero-image" />
            <div className="hero-overlay" />
            <div className="hero-content">
              <p className="eyebrow eyebrow-light">A PRIVILEGE CLUB BY WOODBOURNE</p>
              <h1>More than a stay.<br /><em>A relationship that welcomes you.</em></h1>
              <p className="hero-description">One thoughtful membership. Three distinctive destinations. A more personal way to experience hospitality.</p>
              <div className="hero-actions">
                <button className="button button-gold" onClick={openJoin}>Join the club <span>↗</span></button>
                <a className="button button-ghost" href="#membership">Discover privileges <span>↓</span></a>
              </div>
              <div className="hero-footnote"><span className="gold-line" /> GOA · BENGALURU · KOLKATA</div>
            </div>
            <div className="hero-side-note">HOSPITALITY, WITH A PERSONAL TOUCH</div>
          </section>

          <section className="intro-section section-pad">
            <div className="intro-kicker"><span className="eyebrow">THE PRIVILEGE OF BELONGING</span><span className="intro-number">01 / 04</span></div>
            <div className="intro-content">
              <h2>A familiar welcome,<br /><em>wherever you arrive.</em></h2>
              <div className="intro-copy"><p>Woodbourne Privilege Club brings together the warmth of three destinations through one considered membership. From coastal escapes in Goa to culinary creativity in Bengaluru and the character of Kolkata, every visit is an opportunity to feel recognised.</p><p>Enjoy thoughtful privileges, personal touches and experiences shaped around the things that make each destination distinctive.</p><a href="#destinations" className="underlined-link">Explore our destinations <span>↗</span></a></div>
            </div>
            <div className="intro-values">
              <div><span>01</span><h3>Recognition</h3><p>We remember the details that make each welcome personal.</p></div>
              <div><span>02</span><h3>Experiences</h3><p>Discover special moments inspired by each destination.</p></div>
              <div><span>03</span><h3>Connection</h3><p>One membership that travels with you across our locations.</p></div>
            </div>
          </section>

          <section className="membership-section section-pad" id="membership">
            <div className="section-heading centered-heading">
              <p className="eyebrow">FIND YOUR PLACE IN THE CLUB</p>
              <h2>Three levels. <em>One warm welcome.</em></h2>
              <p>As your stays bring you back to us, your membership grows with you.</p>
            </div>
            <div className="tier-grid">
              {tiers.map((tier, index) => (
                <article className={`tier-card tier-${tier.name.toLowerCase()}`} key={tier.name}>
                  <div className="tier-card-top"><span className="tier-index">0{index + 1}</span><span className="tier-ornament">✳</span></div>
                  <p className="eyebrow">{tier.eyebrow}</p>
                  <h3>{tier.name}</h3>
                  <p className="tier-intro">{tier.intro}</p>
                  <div className="qualification"><small>MEMBERSHIP QUALIFICATION</small><strong>{tier.nights}</strong></div>
                  <ul>{tier.benefits.map((benefit) => <li key={benefit}><span>✓</span>{benefit}</li>)}</ul>
                  <button className="tier-link" onClick={openJoin}>Become a member <span>↗</span></button>
                </article>
              ))}
            </div>
            <p className="membership-note">Membership progression is based on completed paid room nights across participating properties within a rolling 12-month period. Room upgrades and late checkout are subject to availability and operational conditions.</p>
          </section>

          <section className="destinations-section section-pad" id="destinations">
            <div className="section-heading split-heading"><div><p className="eyebrow">THREE DESTINATIONS, ONE MEMBERSHIP</p><h2>Different places.<br /><em>One sense of belonging.</em></h2></div><p>Each destination has its own character. Your Privilege Club membership brings them together, making it easier to discover something new while enjoying the recognition of a familiar welcome.</p></div>
            <div className="destination-grid">
              {destinations.map((destination, index) => (
                <article className="destination-card" key={destination.city}>
                  <div className="destination-image-wrap"><img src={destination.image} alt={`${destination.city} hospitality destination`} /><span className="destination-number">0{index + 1}</span></div>
                  <div className="destination-copy"><p className="eyebrow">{destination.tag}</p><h3>{destination.city}</h3><h4>{destination.property}</h4><p>{destination.description}</p><a href="#experiences" className="underlined-link">Discover the experience <span>↗</span></a></div>
                </article>
              ))}
            </div>
          </section>

          <section className="passport-section section-pad" id="passport">
            <div className="passport-copy"><p className="eyebrow eyebrow-light">THE SIGNATURE CLUB EXPERIENCE</p><h2>Your journey.<br /><em>Three city stories.</em></h2><p>The Three-City Passport celebrates the places you discover with us. Complete a stay in a new destination and add another chapter to your Woodbourne story.</p><div className="passport-steps"><div><span>01</span><strong>Your first stay</strong><small>Welcome to the club.</small></div><div><span>02</span><strong>Discover a second city</strong><small>Become a Two-City Explorer.</small></div><div><span>03</span><strong>Visit all three destinations</strong><small>Become a Three-City Explorer.</small></div></div><p className="passport-footnote">Complete stays in all three destinations within 12 months to receive an invitation to a special culinary experience.</p></div>
            <div className="passport-visual"><div className="passport-orbit orbit-one"/><div className="passport-orbit orbit-two"/><div className="passport-center"><span>W</span><small>THREE-CITY<br />PASSPORT</small></div><div className="city-node node-goa"><span>✳</span><strong>GOA</strong></div><div className="city-node node-bengaluru"><span>✳</span><strong>BENGALURU</strong></div><div className="city-node node-kolkata"><span>✳</span><strong>KOLKATA</strong></div></div>
          </section>

          <section className="experiences-section section-pad" id="experiences">
            <div className="section-heading centered-heading"><p className="eyebrow">IN COLLABORATION WITH IIHM</p><h2>Experiences made <em>to be savoured.</em></h2><p>Discover the culinary character of each destination through experiences created with the hospitality community at IIHM.</p></div>
            <div className="experience-grid">{experiences.map((experience) => <article className="experience-card" key={experience.title}><img src={experience.image} alt={experience.title} /><div className="experience-text"><p className="eyebrow">{experience.place}</p><h3>{experience.title}</h3><p>{experience.description}</p><span className="experience-arrow">↗</span></div></article>)}</div>
            <div className="experience-bottom"><span>CURATED WITH CARE</span><span>SHARED WITH YOU</span><span>INSPIRED BY PLACE</span></div>
          </section>

          <section className="closing-cta"><div className="closing-image"/><div className="closing-overlay"/><div className="closing-content"><p className="eyebrow eyebrow-light">YOUR NEXT CHAPTER STARTS HERE</p><h2>Let every visit<br /><em>feel like coming back.</em></h2><p>Join Woodbourne Privilege Club and discover a more personal way to experience Goa, Bengaluru and Kolkata.</p><button className="button button-gold" onClick={openJoin}>Join the club <span>↗</span></button></div></section>
        </main>
      )}

      <footer className="site-footer">
        <div className="footer-main"><a href="#home" className="brand footer-brand"><span className="brand-mark">W</span><span className="brand-copy"><strong>WOODBOURNE</strong><small>PRIVILEGE CLUB</small></span></a><p>One membership.<br />Three destinations.<br /><em>More reasons to return.</em></p><div className="footer-links"><a href="#membership">Membership</a><a href="#destinations">Destinations</a><a href="#experiences">Experiences</a><button onClick={() => setLoginOpen(true)}>Member login</button></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Woodbourne Privilege Club</span><span>Goa · Bengaluru · Kolkata</span><a href="#home">Back to top ↑</a></div>
      </footer>

      {joinOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeOverlays(); }}><section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="join-title"><button className="modal-close" onClick={closeOverlays} aria-label="Close registration">×</button><p className="eyebrow">BECOME A MEMBER</p><h2 id="join-title">A warm welcome<br /><em>starts here.</em></h2><p className="modal-intro">Register your details to create a preview membership card.</p><form onSubmit={handleJoin} className="member-form"><label>Full name<input name="name" autoComplete="name" placeholder="Your full name" required /></label><div className="form-row"><label>Mobile number<input name="phone" autoComplete="tel" placeholder="Mobile number" required /></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label></div><div className="form-row"><label>Birthday<input name="birthday" type="date" required /></label><label>City of residence<select name="city" defaultValue="" required><option value="" disabled>Select your city</option><option>Goa</option><option>Bengaluru</option><option>Kolkata</option><option>Other</option></select></label></div><label className="check-label"><input name="terms" type="checkbox" required /><span>I agree to the membership terms and understand that membership progression is based on completed room nights.</span></label><label className="check-label optional-check"><input name="marketing" type="checkbox" /><span>I would like to receive news and invitations from Woodbourne Privilege Club. (Optional)</span></label>{formMessage && <p className="form-error">{formMessage}</p>}<button className="button button-dark form-submit" type="submit">Create my membership <span>↗</span></button><small className="form-disclaimer">This is a front-end preview. Connect a secure membership database before collecting real guest information.</small></form></section></div>}

      {loginOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeOverlays(); }}><section className="modal-card login-modal" role="dialog" aria-modal="true" aria-labelledby="login-title"><button className="modal-close" onClick={closeOverlays} aria-label="Close login">×</button><p className="eyebrow">MEMBER SPACE</p><h2 id="login-title">Welcome <em>back.</em></h2><p className="modal-intro">Enter the mobile number used for your membership in this preview session.</p><form onSubmit={handleLogin} className="member-form"><label>Mobile number<input value={loginPhone} onChange={(event) => setLoginPhone(event.target.value)} placeholder="Your registered mobile number" required /></label>{loginMessage && <p className="form-error">{loginMessage}</p>}<button className="button button-dark form-submit" type="submit">Continue <span>↗</span></button></form><p className="login-register">Not a member yet? <button onClick={() => { setLoginOpen(false); openJoin(); }}>Join the club</button></p></section></div>}
    </div>
  );
}

export default App;
