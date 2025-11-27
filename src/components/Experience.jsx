import React from "react";
import studentData from "../data/studentData.json";
import "./Profile.css"; // gunakan styling profile yang sama
import { useNavigate } from "react-router-dom";

export default function Experience() {
  const experiences = studentData.experiences;
  const navigate = useNavigate();

  return (
    <div className="page-center-exp">

    <div className="section-card">
          <div className="section-header">
            <h2>Experience</h2>
            
          </div>
          <br />

          <div className="timeline">
            {experiences.map((exp) => (
              <div className="timeline-item" key={exp.id}>
                <span className="circle" />
                <div className="exp-content">
                  <h3>{exp.title}</h3>
                  <p className="company">{exp.organization}</p>
                  <p className="date">
                    {exp.start_date} - {exp.is_current ? "Present" : exp.end_date}
                  </p>
                  <p className="desc">{exp.description}</p>

                  {exp.technologies && (
                    <div className="exp-tags">
                      {exp.technologies.map((tech, idx) => (
                        <span className="exp-tag" key={idx}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            
          </div>

           {/* Tombol Kembali */}
        <button className="back-btn" onClick={() => navigate("/")}>
                ← Kembali ke Profile
              </button>
        </div>

        </div>
  );
}
