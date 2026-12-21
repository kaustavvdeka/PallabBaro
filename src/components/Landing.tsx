import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              Pallab
              <br />
              <span>Baro</span>
            </h1>
            <p className="reveal-hint">Hover or tap the avatar<br />to see the real me</p>
          </div>
          <div className="landing-info">
            <h3>CISF</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Officer</div>
              <div className="landing-h2-2">Athlete</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Athlete</div>
              <div className="landing-h2-info-1">Officer</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
