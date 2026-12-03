import headerImg from './assets/DN_logo_full_lockup_RGB_outline-1-e1642598315862.png'
import facebookIcon from './assets/facebook.png'
import instagramIcon from './assets/instagram.png'
import youtubeIcon from './assets/youtube.png'
import linkedinIcon from './assets/linkedin.png'
import { useState } from 'react'
import './App.css'
import Search from './search.jsx'



function App() {
  const [isChannelsOpen, setIsChannelsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('home')

  function changeTab(tabName) {
    setActiveTab(tabName)
  }

  return activeTab === 'search' ? (
    <Search />
  ) : (
    <div id="homePage">
      <div>
  <header>
    <div className="header">
      <div className="headerLogo"><img src={headerImg} alt="Directors Note Logo" /></div>
      <div className="headerNav">
        <div
          className="headerNavItem"
          id="channels"
          onMouseEnter={() => setIsChannelsOpen(true)}
          onMouseLeave={() => setIsChannelsOpen(false)}
        >
          CHANNELS
          <div
            id="headerNavDropdown"
            className={isChannelsOpen ? 'is-open' : ''}
          >
            <div className="headerNavDropdownItem">LIVE ACTION</div>
            <div className="headerNavDropdownItem">DOCUMENTARY</div>
            <div className="headerNavDropdownItem">ANIMATION</div>
            <div className="headerNavDropdownItem">MUSIC VIDEO</div>
            <div className="headerNavDropdownItem">ART &amp; FASHION</div>
            <div className="headerNavDropdownItem">BRANDED</div>
            <div className="headerNavDropdownItem">DANCE</div>
            <div className="headerNavDropdownItem">FILM FESTIVALS</div>
            <div className="headerNavDropdownItem">AWARDS</div>
            <div className="headerNavDropdownItem">INDUSTRY INSIGHTS</div>
            <div className="headerNavDropdownItem">PODCASTS</div>
          </div>
        </div>
        <div className="headerNavItem" id="submit">SUBMIT</div>
        <div className="headerNavItem" id="awards">AWARDS</div>
        <div className="headerNavItem" id="about">ABOUT</div>
        <div className="headerNavItem" id="youtube">YOUTUBE</div>
        <div className="headerNavItem" id="search" onClick={() => changeTab('search')}>
          SEARCH
        </div>
        <div className="headerNavItem" id="socialMediaIcons">
          <div className="HeaderIcons"><img src={facebookIcon} alt="Facebook Icon" /></div>
          <div className="HeaderIcons"><img src={instagramIcon} alt="Instagram Icon" /></div>
          <div className="HeaderIcons"><img src={youtubeIcon} alt="Youtube Icon" /></div>
          <div className="HeaderIcons"><img src={linkedinIcon} alt="Linkedin Icon" /></div>
        </div>
      </div>
    </div>
  </header>
  <main>
    <div id="featuredImage">
      <p>Awards</p>
      <h1>Opperssion and Manipulation meets Isolation &amp; Fear on a Dark Lonley Road in Said Zagha's BIFA Thriller 'Coyotes'</h1>
      <div id="featuredReadMore">
        Read More
      </div>
    </div>
    <div id="FilmCardGrid">
      <div className="filmcard">
        <h2 />
      </div>
      <div className="filmcard">
        <h2 />
      </div>
      <div className="filmcard">
        <h2 />
      </div>
      <div className="filmcard">
        <h2 />
      </div>
      <div className="filmcard">
        <h2 />
      </div>
      <div className="filmcard">
        <h2 />
      </div>
      <div className="filmcard">
        <h2 />
      </div>
      <div className="filmcard">
        <h2 />
      </div>
      <div className="filmcard">
        <h2 />
      </div>
    </div>
    <div id="upButton">
      &gt;
    </div>
  </main>
  <footer>
    <hr />
    <div id="footerCards">
      <div className="footerCardItem" id="submitFilm">
        <div className="footerCardItemTitle">
          Submit Your Film
        </div>
        <p>Join the talented filmmakers featured on DN by submitting your film now (full submission details here).</p>
        <div id="submitFilmsCardContainer"><div id="submitFilmCardButton">Submit</div></div>
      </div>
      <div className="footerCardItem">
        <div id="footerCardYT">
        </div>
      </div>
      <div className="footerCardItem" id="newsletter">
        <div className="footerCardItemTitle">
          Subscribe to the DN Newsletter
        </div>
        <p>Get the What, How &amp; Why of the world’s best independent filmmaking straight to your inbox.</p>
        <form id="newsletterForm">
          <input id="newsletterEmail" type="email" placeholder="Enter Email" required />
          <button id="newsletterButton" type="submit">Subscribe</button>
        </form>
      </div>
    </div>
    <div id="newsletterToast" role="status" aria-live="polite" hidden>
    </div>
    <div id="footerLinks">
      <p>Privacy Policy</p>
      <p>Cookie Policy</p>
    </div>
  </footer>
</div>

    </div>
)
}

export default App
