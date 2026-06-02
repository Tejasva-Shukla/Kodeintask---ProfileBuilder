import React from 'react'
import { useState, useEffect } from 'react'

const HomePage = () => {
  const checkIfSavedProfile = localStorage.getItem('profile')
  const checkIfSavedLinks = localStorage.getItem('links')
  const [profile, setProfile] = useState(checkIfSavedProfile ? JSON.parse(checkIfSavedProfile) : null)
  const [links, setLinks] = useState(checkIfSavedLinks ? JSON.parse(checkIfSavedLinks) : [])
  const [label, setLabel] = useState('')
  const [url, setUrl] = useState('')
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light')
  const [profileTheme, setProfileTheme] = useState(localStorage.getItem('profileTheme') || 'beige')

  useEffect(() => {
    localStorage.setItem('links', JSON.stringify(links))
  }, [links])

  useEffect(() => {
    document.body.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
  }

  const changeProfileTheme = (selectedTheme) => {
    setProfileTheme(selectedTheme)
    localStorage.setItem('profileTheme', selectedTheme)
  }

  const addLink = () => {
    if (label === '' || url === '') {
      alert('Please fill in both fields!')
      return
    }
    let finalUrl = url
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      finalUrl = 'https://' + url
    }
    const newLink = {
      id: links.length + 1,
      label: label,
      url: finalUrl,
      clickCount: 0,
      isActive: true,
    }
    setLinks([...links, newLink])
    setLabel('')
    setUrl('')
  }

  const deleteLink = (id) => {
    const updatedLinks = links.filter((link) => link.id !== id)
    setLinks(updatedLinks)
  }

  const toggleLink = (id) => {
    const updatedLinks = links.map((link) => {
      if (link.id === id) {
        return { ...link, isActive: !link.isActive }
      }
      return link
    })
    setLinks(updatedLinks)
  }

  const resetStats = () => {
    const updatedLinks = links.map((link) => {
      return { ...link, clickCount: 0 }
    })
    setLinks(updatedLinks)
  }

  const copyIndividualLink = (url) => {
    navigator.clipboard.writeText(url)
    alert('Link copied!')
  }

  const copyProfileLink = () => {
    if (profile && profile.username) {
      const shareableLink = window.location.origin + '/' + profile.username
      navigator.clipboard.writeText(shareableLink)
      alert('Profile link copied!')
    } else {
      alert('Set your username in About first!')
    }
  }

  return (
    <div className="homepage">

      <div className="homepage-header">
        <h1 className="homepage-title">Profile Builder</h1>
        <div className="homepage-buttons">
          <button className="btn toggle-btn" onClick={toggleTheme}>
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
          <button className="btn" onClick={() => { window.location.href = '/about' }}>Edit About</button>
          <button className="btn" onClick={copyProfileLink}>Copy Profile Link</button>
        </div>
      </div>

      <div className="welcome-section">
        {profile && profile.yourPic ? (
          <img className="welcome-pic" src={profile.yourPic} alt="your picture" />
        ) : (
          <div className="welcome-pic-placeholder">?</div>
        )}
        <div className="welcome-text">
          <h2 className="welcome-name">{profile ? profile.name : 'Your Name'}</h2>
          <p className="welcome-bio">{profile ? profile.bio : 'Add your bio in Edit About'}</p>
          {profile && profile.username && (
            <p className="welcome-username">{profile.username}</p>
          )}
        </div>
      </div>

      <div className="divider" />

      <div className="theme-section">
        <h3 className="section-heading">Public Profile Theme</h3>
        <div className="theme-options">
          <div
            className={'theme-card theme-beige ' + (profileTheme === 'beige' ? 'theme-active' : '')}
            onClick={() => changeProfileTheme('beige')}
          >
            <span>Beige</span>
          </div>
          <div
            className={'theme-card theme-midnight ' + (profileTheme === 'midnight' ? 'theme-active' : '')}
            onClick={() => changeProfileTheme('midnight')}
          >
            <span>Midnight</span>
          </div>
          <div
            className={'theme-card theme-forest ' + (profileTheme === 'forest' ? 'theme-active' : '')}
            onClick={() => changeProfileTheme('forest')}
          >
            <span>Forest</span>
          </div>
        </div>
      </div>

      <div className="divider" />

      <div className="add-link-section">
        <h3 className="section-heading">Add a Link</h3>
        <div className="add-link-form">
          <input
            className="input"
            type="text"
            placeholder="Label (for example YouTube)"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
          />
          <input
            className="input"
            type="text"
            placeholder="URL (for example https://youtube.com)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button className="btn" onClick={addLink}>Add</button>
        </div>
      </div>

      <div className="links-list">
        <div className="links-list-header">
          <h3 className="section-heading">Your Links</h3>
          {links.length > 0 && (
            <button className="btn btn-delete" onClick={resetStats}>Reset Stats</button>
          )}
        </div>
        {links.length === 0 && (
          <div className="empty-state">
            <p>No links yet!</p>
          </div>
        )}
        {links.map((link) => (
          <div className={'link-item ' + (!link.isActive ? 'link-inactive' : '')} key={link.id}>
            <div className="link-info">
              <span className="link-label">{link.label}</span>
              <span className="link-url">{link.url}</span>
            </div>
            <div className="link-actions">
              <span className="click-count">{link.clickCount} clicks</span>
              <button className="btn" onClick={() => toggleLink(link.id)}>
                {link.isActive ? 'Hide' : 'Show'}
              </button>
              <button className="btn" onClick={() => copyIndividualLink(link.url)}>Copy</button>
              <button className="btn btn-delete" onClick={() => deleteLink(link.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default HomePage