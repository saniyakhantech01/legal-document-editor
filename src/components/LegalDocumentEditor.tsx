import React, { useState } from 'react'
import EnhancedPaginationEditor from './EnhancedPaginationEditor'
import './LegalDocumentEditor.css'

const LegalDocumentEditor: React.FC = () => {
  const [activeTab, setActiveTab] = useState('page')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeView, setActiveView] = useState('thumbnail')

  return (
    <div className="legal-document-editor">
      <div className="sidebar">
        <div className="sidebar-content-wrapper">
          <div className="sidebar-header">
            <div className="logo-section">
              <div className="logo-icon">
                <div className="logo-vector"></div>
              </div>
              <span className="logo-text">Vettam.AI</span>
            </div>
            <button className="sidebar-toggle">
              <div className="toggle-vector"></div>
            </button>
          </div>

          <button className="new-chat-button">
            <span className="new-chat-text">New Chat</span>
          </button>

          <div className="sidebar-sections-container">
            {/* Features Section */}
            <div className="features-section">
              <div className="features-label-container">
                <span className="features-label-text">Features</span>
              </div>
              <div className="sidebar-item">
                <div className="sidebar-item-icon">
                  <div className="sidebar-item-icon-vector workspace-icon-vector"></div>
                </div>
                <span className="sidebar-item-text">Workspace</span>
              </div>
              <div className="sidebar-item">
                <div className="sidebar-item-icon">
                  <div className="sidebar-item-icon-vector research-icon-vector"></div>
                </div>
                <span className="sidebar-item-text">Research</span>
              </div>
              <div className="sidebar-item">
                <div className="sidebar-item-icon">
                  <div className="sidebar-item-icon-vector translate-icon-vector"></div>
                </div>
                <span className="sidebar-item-text">Translate</span>
              </div>
              <div className="sidebar-item">
                <div className="sidebar-item-icon">
                  <div className="sidebar-item-icon-vector write-icon-vector"></div>
                </div>
                <span className="sidebar-item-text">Write</span>
              </div>
            </div>

            {/* Tools Section */}
            <div className="tools-section">
              <div className="tools-label-container">
                <span className="tools-label-text">Tools</span>
              </div>
              <div className={`sidebar-item ${activeTab === 'editor' ? 'active' : ''}`} onClick={() => setActiveTab('editor')}>
                <div className="sidebar-item-icon">
                  <div className="sidebar-item-icon-vector editor-icon-vector"></div>
                </div>
                <span className="sidebar-item-text">Editor</span>
              </div>
              <div className={`sidebar-item ${activeTab === 'bookmarks' ? 'active' : ''}`} onClick={() => setActiveTab('bookmarks')}>
                <div className="sidebar-item-icon">
                  <div className="sidebar-item-icon-vector bookmarks-icon-vector"></div>
                </div>
                <span className="sidebar-item-text">Bookmarks</span>
              </div>
            </div>

            {/* Chat History Section */}
            <div className="chat-history-section">
              <div className="chat-history-label-container">
                <div className="chat-history-icon">
                  <div className="chat-history-icon-vector"></div>
                </div>
                <span className="chat-history-label-text">Chat History</span>
              </div>
              <div className="chat-history-list-container">
                <div className="chat-history-today-header">
                  <div className="chat-history-today-content">
                    <span className="chat-history-today-text">Today</span>
                    <div className="chat-history-caret-icon">
                      <div className="chat-history-caret-vector"></div>
                    </div>
                  </div>
                </div>
                <div className="chat-history-entries">
                  <div className="chat-history-item">
                    <span className="chat-history-item-text">Lorem ipsum dolor sit amet consectetur.</span>
                    <div className="chat-history-item-dots-icon">
                      <div className="chat-history-item-dots-vector"></div>
                    </div>
                  </div>
                  <div className="chat-history-item">
                    <span className="chat-history-item-text">Lorem ipsum dolor sit amet consectetur.</span>
                    <div className="chat-history-item-dots-icon">
                      <div className="chat-history-item-dots-vector"></div>
                    </div>
                  </div>
                  <div className="chat-history-item">
                    <span className="chat-history-item-text">Lorem ipsum dolor sit amet consectetur.</span>
                    <div className="chat-history-item-dots-icon">
                      <div className="chat-history-item-dots-vector"></div>
                    </div>
                  </div>
                </div>
                <div className="view-more-container">
                  <span className="view-more-text">View more</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* User Profile Section */}
        <div className="user-profile-section">
          <div className="user-profile-top-row">
            <div className="user-profile-avatars">
              <div className="user-avatar-placeholder"></div>
              <div className="user-avatar-placeholder"></div>
              <div className="user-avatar-placeholder"></div>
            </div>
            <div className="notification-bell-container">
              <div className="notification-bell-icon-vector"></div>
              <div className="notification-count-container">
                <span className="notification-count-text">12</span>
              </div>
            </div>
          </div>
          <div className="profile-separator"></div>
          <div className="user-info-row">
            <div className="user-details-container">
              <div className="user-avatar">
                <div className="user-avatar-background"></div>
                <div className="user-avatar-image-placeholder"></div>
                <div className="user-avatar-status-dot"></div>
              </div>
              <div className="user-name-container">
                <span className="user-name-text">Michael Smith</span>
              </div>
            </div>
            <div className="user-settings-icons">
              <div className="setting-icon">
                <div className="setting-icon-vector"></div>
              </div>
              <div className="question-icon">
                <div className="question-icon-vector"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="main-content">
        <div className="content-header">
          <div className="document-info">
            <div className="document-title">
              <span>Olga Tellis v. Bombay Municipal Corporation (1985).docx</span>
              <div className="info-icon"></div>
            </div>
            <div className="document-status">
              <div className="cloud-check-icon"></div>
              <span>Saved</span>
            </div>
          </div>
          <div className="header-actions">
            <div className="action-buttons">
              <button className="action-btn">
                <div className="chat-icon"></div>
              </button>
              <button className="action-btn active">
                <div className="note-icon"></div>
              </button>
              <button className="action-btn">
                <div className="dots-icon"></div>
              </button>
            </div>
          </div>
        </div>

        <div className="content-tabs">
          <button 
            className={`tab-btn ${activeTab === 'text' ? 'active' : ''}`}
            onClick={() => setActiveTab('text')}
          >
            Text
          </button>
          <button 
            className={`tab-btn ${activeTab === 'page' ? 'active' : ''}`}
            onClick={() => setActiveTab('page')}
          >
            Page
          </button>
        </div>

        <div className="document-toolbar">
          <div className="toolbar-section">
            <button className="toolbar-btn active">
              <span>Header & Footer</span>
              <div className="eye-icon"></div>
            </button>
            <button className="toolbar-btn">
              <span>Margin</span>
              <div className="eye-icon crossed"></div>
            </button>
            <button className="toolbar-btn">
              <span>Rulers</span>
              <div className="eye-icon crossed"></div>
            </button>
            <button className="toolbar-btn">
              <span>Watermark</span>
              <div className="eye-icon crossed"></div>
            </button>
          </div>
          <div className="toolbar-section">
            <div className="zoom-control">
              <span>Zoom</span>
              <select className="zoom-select">
                <option>Fill</option>
              </select>
            </div>
            <div className="character-count">
              <span>Character count</span>
              <div className="eye-icon"></div>
            </div>
          </div>
        </div>

        <div className="content-body">
          <div className="document-container">
            <div className="document-view">
              {activeTab === 'text' && (
                <div className="text-editor-container">
                  <EnhancedPaginationEditor />
                </div>
              )}
              {activeTab === 'page' && (
                <div className="page-view-container">
                  <div className="page-content">
                    <div className="page-header">This is a header area</div>
                    <div className="page-body">
                      <h1>Do Androids Dream of Electric Sheep?</h1>
                      <p>Do Androids Dream of Electric Sheep? is a 1968 dystopian science fiction novel by American writer Philip K. Dick. Set in a post-apocalyptic San Francisco, the story unfolds after a devastating global war.</p>
                      <ol>
                        <li><strong>Androids and Humans:</strong> The novel explores the distinction between androids and humans, particularly focusing on empathy as the defining characteristic.</li>
                        <li><strong>Empathy and Identity:</strong> The protagonist, Rick Deckard, questions his own humanity as he hunts down androids who appear more human than some humans.</li>
                      </ol>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="right-sidebar">
            <div className="sidebar-tabs">
              <button 
                className={`sidebar-tab ${activeView === 'thumbnail' ? 'active' : ''}`}
                onClick={() => setActiveView('thumbnail')}
              >
                Thumbnail
              </button>
              <button 
                className={`sidebar-tab ${activeView === 'index' ? 'active' : ''}`}
                onClick={() => setActiveView('index')}
              >
                Index
              </button>
              <button 
                className={`sidebar-tab ${activeView === 'search' ? 'active' : ''}`}
                onClick={() => setActiveView('search')}
              >
                Search
              </button>
            </div>
            <div className="thumbnail-container">
              <div className="thumbnail-item">
                <div className="thumbnail-header">PDF</div>
                <div className="thumbnail-content">
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem, quibusdam.</p>
                  <ul>
                    <li>Point 1</li>
                    <li>Point 2</li>
                  </ul>
                </div>
              </div>
              <div className="thumbnail-item">
                <div className="thumbnail-header">PDF</div>
                <div className="thumbnail-content">
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem, quibusdam.</p>
                  <ul>
                    <li>Point 1</li>
                    <li>Point 2</li>
                  </ul>
                </div>
              </div>
              <div className="thumbnail-item">
                <div className="thumbnail-header">PDF</div>
                <div className="thumbnail-content">
                  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem, quibusdam.</p>
                  <ul>
                    <li>Point 1</li>
                    <li>Point 2</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bottom-bar">
          <div className="bottom-left">
            <span className="character-count-text">900 characters</span>
          </div>
          <div className="bottom-center">
            <div className="page-navigation">
              <span>Page</span>
              <div className="page-controls">
                <button className="page-arrow">‹</button>
                <span className="page-number">1</span>
                <button className="page-arrow">›</button>
              </div>
              <span>of 152</span>
            </div>
          </div>
          <div className="bottom-right">
            <div className="ask-vettam">
              <input type="text" placeholder="Ask Vettam" className="ask-input" />
              <button className="send-button">
                <div className="paper-plane-icon"></div>
              </button>
            </div>
          </div>
        </div>

        <div className="bottom-banner">
          <div className="banner-content">
            <span>You can only view and comment on this file</span>
            <button className="ask-edit-btn">Ask to edit</button>
            <button className="close-btn">×</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LegalDocumentEditor
