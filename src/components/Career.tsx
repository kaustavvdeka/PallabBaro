import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My education <span>&</span>
          <br /> journey
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Lower Primary</h4>
                <h5>Gomthapara LP School</h5>
              </div>
              <h3>School</h3>
            </div>
            <p>Where my schooling began.</p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>High School</h4>
                <h5>Sarabari High School</h5>
              </div>
              <h3>2015–20</h3>
            </div>
            <p>Completed high school.</p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Higher Secondary (Science)</h4>
                <h5>Deomornoi Higher Secondary School</h5>
              </div>
              <h3>2020–22</h3>
            </div>
            <p>Intermediate studies in the science stream.</p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Science</h4>
                <h5>Mangaldoi College</h5>
              </div>
              <h3>2022–25</h3>
            </div>
            <p>Three years of BSc studies.</p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>CISF Officer</h4>
                <h5>Central Industrial Security Force</h5>
              </div>
              <h3>Now</h3>
            </div>
            <p>Currently posted in Uttar Pradesh.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;