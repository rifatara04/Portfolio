import React from 'react'

const Navbar = () => {
    return (
        <>
            <div className="container nav_bar"
            data-aos="fade-down"
            data-aos-duration="1000"
            >
                <div className="left nav_items">RIFAT-ARA FIROZ</div>
                <div className="right">
                    <a href="#home" className="nav_items">Home</a>
                    <a href="#experience" className="nav_items">Experience</a>
                    <a href="#projects" className="nav_items">Projects</a>
                    <a href="#education" className="nav_items">Education</a>
                    <a href="#certificate" className="nav_items">Certificate</a>
                    <a href="#review" className="nav_items">Review</a>
                    <a href="#contact" className="nav_items">Contact</a>
                </div>
            </div>

        </>
    )
}

export default Navbar
