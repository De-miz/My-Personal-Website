import "./css/Home.css";
import my_profile_pic from "./assets/img/demiz-profile.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


function Home () {
    return (
        <div className="intro-sec">

            {/* Profile Picture */}
            <div className="profile-img-container">
                <img src={my_profile_pic} alt="Demiz Profile Picture" />
            </div>

            {/* Introduction */}
            <div className="profile-desc-sec">
                <h1 className="climate-crisis-400">Emmanuel Joshua Kweh</h1>
                <span className="roles">Web Developer</span>
                <p className="profile-desc">
                    I am a Web Developer and Computer Science 
                    student at Regent University College of Science and Technology. Based 
                    in Ghana, I specialize in building functional, user-centric digital 
                    experiences with a strong foundation in Python and modern web technologies.
                </p>
                <div className="profile-ext-links">
                    <FontAwesomeIcon className="pointer margin-right-20" icon="fa-brands fa-linkedin" size="2x" color="var(--secondary-greenish)" />
                    <FontAwesomeIcon className="pointer margin-right-20" icon="fa-brands fa-whatsapp" size="2x" color="var(--secondary-greenish)" />
                    <FontAwesomeIcon className="pointer margin-right-20" icon="fa-brands fa-x-twitter" size="2x" color="var(--secondary-greenish)" />
                    <FontAwesomeIcon className="pointer margin-right-20" icon="fa-brands fa-instagram" size="2x" color="var(--secondary-greenish)" />
                </div>
                <div className="flex-shift-to-right">
                    <button className="btn1">Request a call&nbsp;&nbsp;<FontAwesomeIcon icon="fa-solid fa-arrow-right" shake={true} size="1.5x" /></button>
                </div>
            </div>
        </div>
    )
}


export default Home;