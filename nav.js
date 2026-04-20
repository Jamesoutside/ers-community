// BC Healthcare Community — Nav Component
document.getElementById('mainNav').innerHTML = `
  <a href="index.html" style="display:flex;align-items:center;gap:0.6rem;text-decoration:none;">
    <span style="font-family:'Playfair Display',serif;font-weight:700;font-size:1.15rem;color:#fff;">
      BC Healthcare <span style="color:#c8a046;">Community</span>
    </span>
    <span style="background:rgba(200,160,70,0.15);border:1px solid rgba(200,160,70,0.3);color:#c8a046;font-size:0.65rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;padding:0.2rem 0.5rem;border-radius:4px;">by Elias Range Stays</span>
  </a>
  <ul class="sf-nav-links">
    <li><a href="#issues">The Issues</a></li>
    <li><a href="#voice">Your Voice</a></li>
    <li><a href="#volunteer">Volunteer</a></li>
    <li><a href="#media">Stories</a></li>
    <li><a href="#events">Events</a></li>
    <li><a href="#join" class="sf-nav-cta">Join</a></li>
  </ul>
`;
