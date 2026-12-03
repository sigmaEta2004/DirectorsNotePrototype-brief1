import { useState } from 'react'
import './App.css'
import Search from './search.jsx'
import HeaderSection from './headersection.jsx'

function App() {
  const [activeTab, setActiveTab] = useState('home')

  function changeTab(tabName) {
    setActiveTab(tabName)
  }

  return activeTab === 'search' ? (
    <div>
      <HeaderSection onSearchClick={() => changeTab('search')} onHomeClick={() => changeTab('home')} />
    <Search />
    </div>
  ) : (
    <div id="homePage">
      <div>
  <HeaderSection onSearchClick={() => changeTab('search')} onHomeClick={() => changeTab('home')} />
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
