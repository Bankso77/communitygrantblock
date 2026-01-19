document.querySelector("#app").innerHTML = `
  <header class="header">
    <div class="header-content">
      <h1 class="title-animate">Community Development Block Grant (CDBG)</h1>
      <p class="subtitle-animate">Empowering people through grants, funding & opportunities</p>
      <a href="#apply" class="btn btn-primary">Apply for Grant</a>
    </div>
  </header>
<section class="section" id="about">
  <h2>About Us</h2>

  <div class="about-content">
    <!-- Text Content -->
    <div class="about-text">
      <p>
        <strong>Community Development Block Grant (CDBG)</strong> is a purpose-driven platform committed to empowering individuals, startups, and community organizations by providing access to grants, funding opportunities, and resources that fuel growth and innovation.
      </p>
      <p>
        We understand that great ideas often face financial and logistical barriers. Our mission is to bridge the gap between potential and opportunity by offering verified grant information, step-by-step guidance, and personalized support to help innovators, entrepreneurs, and communities turn their visions into reality.
      </p>
      <p>Through our platform, we aim to:</p>
      <ul>
        <li><strong>Connect communities to funding:</strong> Centralized, reliable grant opportunities.</li>
        <li><strong>Support innovation and social impact:</strong> Turning ideas into results.</li>
        <li><strong>Offer guidance and mentorship:</strong> Resources and expert advice.</li>
        <li><strong>Promote equity and inclusion:</strong> Access for underserved communities.</li>
      </ul>
    </div>

    <!-- Images -->
    <div class="about-images">
      <img src="/mulle/muller1.jpeg" alt="Community" class="about-img">
      <img src="/mulle/muller2.jpeg" alt="Success" class="about-img">
      <img src="/mulle/muller7.jpeg" alt="Impact" class="about-img">
    </div>
  </div>
</section>

<section class="section dark">
  <h2>What We Offer</h2>
  <p class="section-subtitle">Have questions? Get in touch with us — we're here to help!</p>

  <div class="contact-cards">
    <div class="contact-card">
      <div class="contact-icon" style="background: #FFD700;">📧</div>
      <div class="contact-details">
        <h3>Email Us</h3>
        <a href="mailto:edwardsaldivar973@gmail.com">edwardsaldivar973@gmail.com</a>
      </div>
    </div>

    <div class="contact-card">
      <div class="contact-icon" style="background: #1E90FF;">📞</div>
      <div class="contact-details">
        <h3>Call Us</h3>
        <a href="tel:+16064658626">+1 (606) 465-8626</a>
      </div>
    </div>
  </div>

  <div class="cards">
    <div class="card card-gradient-1">
      <span class="card-icon">🎓</span>
      <h3 class="card-title">Education Grants</h3>
      <p>Access scholarships and educational funding opportunities</p>
    </div>

    <div class="card card-gradient-2">
      <span class="card-icon">🚀</span>
      <h3 class="card-title">Startup Funding</h3>
      <p>Launch your business with verified funding sources</p>
    </div>

    <div class="card card-gradient-3">
      <span class="card-icon">🌍</span>
      <h3 class="card-title">Community Support</h3>
      <p>Build stronger communities with grant resources</p>
    </div>
  </div>
</section>

<section class="section gallery-section">
  <h2>Our Impact Gallery</h2>
  <div class="gallery">
    <div class="gallery-item">
      <img src="/mulle/muller3.jpeg" alt="Impact 1">
    </div>
    <div class="gallery-item">
      <img src="/mulle/muller6.jpeg" alt="Impact 2">
    </div>
    <div class="gallery-item">
      <img src="/mulle/muller7.jpeg" alt="Impact 3">
    </div>
    <div class="gallery-item">
      <img src="/mulle/muller7.jpeg" alt="Impact 4">
    </div>
  </div>
</section>

<section class="section" id="apply">
  <h2>Apply for a Grant</h2>

  <form class="form" id="grantForm">
    <input type="text" name="name" placeholder="Full Name" required />
    <input type="email" name="email" placeholder="Email Address" required />
    <textarea name="project" rows="4" placeholder="Tell us about your project" required></textarea>

    <button type="submit" class="btn">
      <span class="btn-text">Submit Application</span>
    </button>

    <p class="form-message" id="formMessage"></p>
  </form>
</section>

<footer class="footer">
  <p>© <span id="year">${new Date().getFullYear()}</span> Grant Community. All rights reserved.</p>
  <p>Address: 55 Trinity Ave SW, Atlanta, GA 30303</p>
</footer>
`;

// Form submission handler
document.getElementById('grantForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = this.name.value;
  const email = this.email.value;
  const project = this.project.value;

  // Simple submission feedback
  const messageEl = document.getElementById('formMessage');
  messageEl.textContent = 'Processing your application...';
  messageEl.style.color = 'var(--primary)';

  // Simulate form submission
  setTimeout(() => {
    messageEl.textContent = 'Application submitted successfully! We will review your application soon.';
    messageEl.style.color = 'green';
    this.reset();
    
    setTimeout(() => {
      messageEl.textContent = '';
    }, 3000);
  }, 800);
});
