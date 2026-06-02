import React, { useState, useEffect } from 'react'

const ProfilePage = () => {
  const username = window.location.pathname.replace('/', '')
  const [profile, setProfile] = useState(null)
  const [links, setLinks] = useState([])
  const [notFound, setNotFound] = useState(false)
  const [profileTheme, setProfileTheme] = useState('beige')

  useEffect(() => {
    const savedProfile = localStorage.getItem('profile')
    const savedLinks = localStorage.getItem('links')
    const savedProfileTheme = localStorage.getItem('profileTheme')

    if (savedProfileTheme) {
      setProfileTheme(savedProfileTheme)
    }

    if (savedProfile) {
      const parsedProfile = JSON.parse(savedProfile)
      if (parsedProfile.username === username) {
        setProfile(parsedProfile)
        setLinks(savedLinks ? JSON.parse(savedLinks) : [])
      } else {
        setNotFound(true)
      }
    } else {
      setNotFound(true)
    }
  }, [])

  const handleLinkClick = (id) => {
    const savedLinks = localStorage.getItem('links')
    const parsedLinks = savedLinks ? JSON.parse(savedLinks) : []
    const updatedLinks = parsedLinks.map((link) => {
      if (link.id === id) {
        return { ...link, clickCount: link.clickCount + 1 }
      }
      return link
    })
    localStorage.setItem('links', JSON.stringify(updatedLinks))
    setLinks(updatedLinks)
  }

  if (notFound) {
    return (
      <div className="not-found">
        <h1>Profile not found</h1>
        <button className="btn" onClick={() => { window.location.href = '/' }}>Go Home</button>
      </div>
    )
  }

  if (!profile) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className={'profilepage profile-theme-' + profileTheme}>
      <div className="profile-card">
        {profile.yourPic && (
          <img className="profile-pic" src={profile.yourPic} alt="profile" />
        )}
        <h1 className="profile-name">{profile.name}</h1>
        <p className="profile-bio">{profile.bio}</p>
      </div>

      <div className="profile-links">
        {links.filter((link) => link.isActive !== false).map((link) => (
          <a
            className="profile-link"
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            onClick={() => handleLinkClick(link.id)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  )
}

export default ProfilePage