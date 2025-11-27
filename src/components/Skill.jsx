import React from "react";
import "./Profile.css";
import studentData from "../data/studentData.json";
import { useNavigate } from "react-router-dom";

export default function Skill() {
  const navigate = useNavigate();
  const skills = studentData.skills;

  const levelMap = {
    beginner: "30%",
    intermediate: "60%",
    advanced: "90%"
  };

  return (
    <div className="page-center">
      <div className="section-card skill-page-card">
        <div className="section-header">
          <h2>Daftar Semua Skills</h2>
          
        </div>
        <br />

        <div className="skills-grid full-width">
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

        {/* Tombol Kembali */}
        <button className="back-btn" onClick={() => navigate("/")}>
                ← Kembali ke Profile
              </button>
      </div>
    </div>
  );
}
