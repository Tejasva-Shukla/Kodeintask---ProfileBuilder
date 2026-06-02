import React, { useState } from 'react'

const AboutPage = () => {
  const checkIfSavedProfile = localStorage.getItem('profile')

  const [profile, setProfile] = useState(checkIfSavedProfile ? JSON.parse(checkIfSavedProfile) : {
    name: '',
    bio: '',
    username: '',
    yourPic: '',
  })

  const saveProfile = () => {
    if (profile.username === '') {
      alert('Please set a username!')
      return
    }
    localStorage.setItem('profile', JSON.stringify(profile))
    alert('Profile saved!')
    window.location.href = '/'
  }

  return (
    <div className="aboutpage">
      <div className="about-header">
        <button className="btn" onClick={() => { window.location.href = '/' }}>← Back</button>
        <h1 className="about-title">Edit About</h1>
      </div>

      <div className="about-form">
        <div className="form-group">
          <label className="form-label">Name</label>
          <input
            className="input"
            type="text"
            placeholder="Your name"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Username</label>
          <input
            className="input"
            type="text"
            placeholder="Your username"
            value={profile.username}
            onChange={(e) => setProfile({ ...profile, username: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Bio</label>
          <textarea
            className="input textarea"
            placeholder="A short bio about yourself"
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Your Picture</label>
          <input
            className="input"
            type="text"
            placeholder="Paste an image URL"
            value={profile.yourPic}
            onChange={(e) => setProfile({ ...profile, yourPic: e.target.value })}
          />
          {profile.yourPic && (
            <img className="pic-preview" src={profile.yourPic} alt="picture preview" />
          )}
        </div>

        <button className="btn" onClick={saveProfile}>Save & Go Back</button>
      </div>
    </div>
  )
}

export default AboutPage