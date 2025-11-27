import React from "react";
import { useNavigate } from "react-router-dom";
import studentData from "../data/studentData.json";
import "./Profile.css";

export default function ProfileDetail() {
  const navigate = useNavigate();
  const profile = studentData.profile;

  return (
    <div className="profile-wrapper">
      <div className="profile-container">

        {/* CARD PROFIL LENGKAP */}
        <div className="profile-card">
          <div className="profile-header">
            <img src={profile.photo_url} alt="Avatar" className="profile-avatar" />

            <div>
              <h1>{profile.full_name}</h1>
              <p className="headline">{profile.headline}</p>
              <p className="tags">
                <span>{profile.prodi}</span> • <span>{profile.angkatan}</span>
              </p>

              {/* Informasi tambahan */}
              <p className="nim"><strong>NIM:</strong> {profile.nim}</p>
              <p className="location">{profile.location}</p>
              <p>
                <strong>Portfolio:</strong>{" "}
                <a href={profile.portfolio_url} target="_blank" rel="noreferrer">
                  {profile.portfolio_url}
                </a>
              </p>

              <button className="back-btn" onClick={() => navigate("/")}>
                ← Kembali ke Profile
              </button>
            </div>
          </div>
        </div>

        {/* SUMMARY / Tentang Saya */}
        <div className="section-card">
          <h2>Tentang Saya</h2>
          <br />
          {profile.summary.map((text, idx) => (
            <p key={idx} className="desc">{text}</p>
          ))}
        </div>

        {/* PHOTO GALLERY */}
        <div className="section-card">
          <h2>Galeri Foto</h2>
          <br />
          <div className="gallery-grid">
            {profile.gallery_photos.map((photo, idx) => (
              <img key={idx} src={photo} alt={`gallery-${idx}`} className="gallery-photo" />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
