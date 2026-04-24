import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech Data Science</h4>
                <h5>Manipal University of Jaipur</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Current CGPA: 7.11/10. Studying core subjects in Data Science, Machine Learning,
              and AI while participating in innovation competitions.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Dev Intern</h4>
                <h5>Deepija Telecom</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed GenAI-enabled CRM workflow automation reducing manual queries by 30%.
              Architected automated secure email delivery pipelines for AI-generated chat insights.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Developer Intern</h4>
                <h5>Deepija Telecom</h5>
              </div>
              <h3>2026 </h3>
            </div>
            <p>
              Engineered highly scalable generative AI models and RAG pipelines to enhance NLP capabilities. Optimized machine learning infrastructure, improving inference speed and overall model efficiency.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
