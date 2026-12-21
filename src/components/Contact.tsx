import { MdArrowOutward } from "react-icons/md";
import TiltPhoto from "./TiltPhoto";
import "./styles/Contact.css";

const Contact = () => (
  <div className="contact-section section-container" id="contact">
    <div className="contact-container">
      <h3>Contact</h3>
      <div className="contact-flex">
        <div className="contact-box">
          <h4>Phone</h4>
          <p><a href="tel:+916002878373" data-cursor="disable">+91 60028 78373</a></p>
          <h4>Posting</h4>
          <p>CISF, Uttar Pradesh</p>
          <a href="https://www.instagram.com/pallab_bar0" target="_blank" rel="noreferrer" data-cursor="disable" className="contact-social">
            Instagram <MdArrowOutward />
          </a>
        </div>
        <TiltPhoto />
        <div className="contact-box">
          <h2><span>Pallab Baro</span><br />Officer and athlete</h2>
        </div>
      </div>
    </div>
  </div>
);

export default Contact;
