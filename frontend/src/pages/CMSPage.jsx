import React, { useState, useEffect } from 'react'
import './CMSPage.css'

const CMSPage = () => {
    const [activeTab, setActiveTab] = useState('festivals')
    const [festivals, setFestivals] = useState([])
    const [templates, setTemplates] = useState([])
    const [editingItem, setEditingItem] = useState(null)
    const [showEditor, setShowEditor] = useState(false)

    useEffect(() => {
        fetchFestivals()
        fetchTemplates()
    }, [])

    const fetchFestivals = async () => {
        try {
            const response = await fetch('http://localhost:8000/api/v1/cms/festivals')
            const data = await response.json()
            setFestivals(data.festivals)
        } catch (error) {
            console.error('Error fetching festivals:', error)
        }
    }

    const fetchTemplates = async () => {
        try {
            const response = await fetch('http://localhost:8000/api/v1/cms/templates')
            const data = await response.json()
            setTemplates(data.templates)
        } catch (error) {
            console.error('Error fetching templates:', error)
        }
    }

    const handleCreateFestival = () => {
        setEditingItem({
            name: '',
            name_tamil: '',
            date: '',
            type: 'cultural',
            description: '',
            description_tamil: '',
            significance: '',
            rituals: [],
            image_url: ''
        })
        setShowEditor(true)
    }

    const handleCreateTemplate = () => {
        setEditingItem({
            name: '',
            subject: '',
            subject_tamil: '',
            body: '',
            body_tamil: '',
            variables: [],
            category: 'welcome'
        })
        setShowEditor(true)
    }

    const handleSaveFestival = async () => {
        try {
            const url = editingItem.id
                ? `http://localhost:8000/api/v1/cms/festivals/${editingItem.id}`
                : 'http://localhost:8000/api/v1/cms/festivals'

            const method = editingItem.id ? 'PUT' : 'POST'

            await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editingItem)
            })

            fetchFestivals()
            setShowEditor(false)
            setEditingItem(null)
        } catch (error) {
            console.error('Error saving festival:', error)
        }
    }

    const handleSaveTemplate = async () => {
        try {
            const url = editingItem.id
                ? `http://localhost:8000/api/v1/cms/templates/${editingItem.id}`
                : 'http://localhost:8000/api/v1/cms/templates'

            const method = editingItem.id ? 'PUT' : 'POST'

            await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editingItem)
            })

            fetchTemplates()
            setShowEditor(false)
            setEditingItem(null)
        } catch (error) {
            console.error('Error saving template:', error)
        }
    }

    const handleDeleteFestival = async (id) => {
        if (!window.confirm('Are you sure you want to delete this festival?')) return

        try {
            await fetch(`http://localhost:8000/api/v1/cms/festivals/${id}`, { method: 'DELETE' })
            fetchFestivals()
        } catch (error) {
            console.error('Error deleting festival:', error)
        }
    }

    const handleDeleteTemplate = async (id) => {
        if (!window.confirm('Are you sure you want to delete this template?')) return

        try {
            await fetch(`http://localhost:8000/api/v1/cms/templates/${id}`, { method: 'DELETE' })
            fetchTemplates()
        } catch (error) {
            console.error('Error deleting template:', error)
        }
    }

    return (
        <div className="cms-page">
            <div className="cms-header">
                <h1>📝 Content Management System</h1>
            </div>

            <div className="cms-tabs">
                <button
                    className={activeTab === 'festivals' ? 'active' : ''}
                    onClick={() => setActiveTab('festivals')}
                >
                    🎉 Festivals
                </button>
                <button
                    className={activeTab === 'templates' ? 'active' : ''}
                    onClick={() => setActiveTab('templates')}
                >
                    ✉️ Email Templates
                </button>
            </div>

            {activeTab === 'festivals' && (
                <div className="cms-content">
                    <div className="cms-toolbar">
                        <button className="btn-primary" onClick={handleCreateFestival}>
                            + Add Festival
                        </button>
                    </div>

                    <div className="cms-grid">
                        {festivals.map(festival => (
                            <div key={festival.id} className="cms-card">
                                <div className="card-header">
                                    <h3>{festival.name}</h3>
                                    <span className="badge">{festival.type}</span>
                                </div>
                                <div className="card-body">
                                    <p className="tamil">{festival.name_tamil}</p>
                                    <p className="date">📅 {festival.date}</p>
                                    <p className="description">{festival.description}</p>
                                </div>
                                <div className="card-actions">
                                    <button onClick={() => { setEditingItem(festival); setShowEditor(true); }}>
                                        Edit
                                    </button>
                                    <button onClick={() => handleDeleteFestival(festival.id)} className="btn-danger">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'templates' && (
                <div className="cms-content">
                    <div className="cms-toolbar">
                        <button className="btn-primary" onClick={handleCreateTemplate}>
                            + Add Template
                        </button>
                    </div>

                    <div className="cms-grid">
                        {templates.map(template => (
                            <div key={template.id} className="cms-card">
                                <div className="card-header">
                                    <h3>{template.name}</h3>
                                    <span className="badge">{template.category}</span>
                                </div>
                                <div className="card-body">
                                    <p><strong>Subject:</strong> {template.subject}</p>
                                    <p className="tamil">{template.subject_tamil}</p>
                                    <p className="variables">
                                        Variables: {template.variables.join(', ')}
                                    </p>
                                </div>
                                <div className="card-actions">
                                    <button onClick={() => { setEditingItem(template); setShowEditor(true); }}>
                                        Edit
                                    </button>
                                    <button onClick={() => handleDeleteTemplate(template.id)} className="btn-danger">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {showEditor && editingItem && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>{editingItem.id ? 'Edit' : 'Create'} {activeTab === 'festivals' ? 'Festival' : 'Template'}</h2>
                            <button onClick={() => { setShowEditor(false); setEditingItem(null); }}>×</button>
                        </div>
                        <div className="modal-body">
                            {activeTab === 'festivals' ? (
                                <div className="form-grid">
                                    <input
                                        type="text"
                                        placeholder="Festival Name"
                                        value={editingItem.name}
                                        onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Tamil Name"
                                        value={editingItem.name_tamil}
                                        onChange={(e) => setEditingItem({ ...editingItem, name_tamil: e.target.value })}
                                    />
                                    <input
                                        type="date"
                                        value={editingItem.date}
                                        onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                                    />
                                    <select
                                        value={editingItem.type}
                                        onChange={(e) => setEditingItem({ ...editingItem, type: e.target.value })}
                                    >
                                        <option value="harvest">Harvest</option>
                                        <option value="cultural">Cultural</option>
                                        <option value="religious">Religious</option>
                                    </select>
                                    <textarea
                                        placeholder="Description"
                                        value={editingItem.description}
                                        onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                                    />
                                    <textarea
                                        placeholder="Tamil Description"
                                        value={editingItem.description_tamil}
                                        onChange={(e) => setEditingItem({ ...editingItem, description_tamil: e.target.value })}
                                    />
                                </div>
                            ) : (
                                <div className="form-grid">
                                    <input
                                        type="text"
                                        placeholder="Template Name"
                                        value={editingItem.name}
                                        onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                                    />
                                    <select
                                        value={editingItem.category}
                                        onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                                    >
                                        <option value="welcome">Welcome</option>
                                        <option value="notification">Notification</option>
                                        <option value="payment">Payment</option>
                                        <option value="booking">Booking</option>
                                    </select>
                                    <input
                                        type="text"
                                        placeholder="Subject"
                                        value={editingItem.subject}
                                        onChange={(e) => setEditingItem({ ...editingItem, subject: e.target.value })}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Tamil Subject"
                                        value={editingItem.subject_tamil}
                                        onChange={(e) => setEditingItem({ ...editingItem, subject_tamil: e.target.value })}
                                    />
                                    <textarea
                                        placeholder="Email Body"
                                        value={editingItem.body}
                                        onChange={(e) => setEditingItem({ ...editingItem, body: e.target.value })}
                                        rows="5"
                                    />
                                    <textarea
                                        placeholder="Tamil Body"
                                        value={editingItem.body_tamil}
                                        onChange={(e) => setEditingItem({ ...editingItem, body_tamil: e.target.value })}
                                        rows="5"
                                    />
                                </div>
                            )}
                        </div>
                        <div className="modal-footer">
                            <button onClick={() => { setShowEditor(false); setEditingItem(null); }}>
                                Cancel
                            </button>
                            <button
                                className="btn-primary"
                                onClick={activeTab === 'festivals' ? handleSaveFestival : handleSaveTemplate}
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default CMSPage
