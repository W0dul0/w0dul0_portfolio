import './header_menu.css'
//import THREE from 'three'

export default function HeaderMenu(){
    return (
    <>
     <div className="header-menu">
        <button id="home-button">Home</button>
        <button id="about-button">About</button>
        <button>Contact</button>
        <button id="projects-button">Projects</button>
     </div>
    </>
    )
}