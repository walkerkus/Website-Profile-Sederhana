import React from "react";
import "./Profile.css";
import studentData from "../data/studentData.json";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const { profile, skills, experiences } = studentData;

  const levelMap = {
    beginner: "30%",
    intermediate: "60%",
    advanced: "90%"
  };

  return (
    <div className="profile-wrapper">
      <div className="profile-container">

        {/* === PROFILE CARD === */}
        <div className="profile-card">
          <div className="profile-header">
            <img
              src={profile.photo_url} 
              alt="Avatar"
              className="profile-avatar"
            />
            <div>
              <h1>{profile.full_name}</h1>
              <p className="headline">{profile.headline}</p>
              <p className="tags">
                <span>{profile.prodi}</span> • <span>{profile.angkatan}</span>
              </p>
              <p className="location">{profile.location}</p>
              <p className="bio">{profile.short_bio}</p>

              <button
                className="profile-btn"
                onClick={() => navigate("/profile-detail")}
              >
                Lihat Profil Lengkap →
              </button>
            </div>
          </div>
        </div>

        {/* === SKILLS === */}
        <div className="section-card">
          <div className="section-header">
            <h2>Skills</h2>
            <button className="link-btn" onClick={() => navigate("/skills")}>
              Lihat Semua →
            </button>
          </div>
          <br />
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-box" key={skill.id}>
                <div className="skill-top">
                  <span className="skill-title">{skill.name}</span>
                  <span className="skill-level">{skill.level}</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: levelMap[skill.level] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* === EXPERIENCE === */}
        <div className="section-card">
          <div className="section-header">
            <h2>Experience</h2>
            <button className="link-btn" onClick={() => navigate("/experience")}>
              Lihat Semua →
            </button>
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
        </div>

      </div>
    </div>
  );
}
