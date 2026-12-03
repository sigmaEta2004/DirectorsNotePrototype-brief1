import { useState } from 'react'
import './headersection.css'
import headerImg from './assets/DN_logo_full_lockup_RGB_outline-1-e1642598315862.png'
import facebookIcon from './assets/facebook.png'
import instagramIcon from './assets/instagram.png'
import youtubeIcon from './assets/youtube.png'
import linkedinIcon from './assets/linkedin.png'

export default function HeaderSection({ onSearchClick, onHomeClick }) {

    const [isChannelsOpen, setIsChannelsOpen] = useState(false)


    return (
    <header>
        <div className="header">
            <div className="headerLogo"><img src={headerImg} alt="Directors Note Logo" onClick={onHomeClick} /></div>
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
                <div className="headerNavItem" id="search" onClick={onSearchClick}>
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
    )
}