import { useState } from 'react'
import UserPosts from './UserPosts'
import '../styles/UserModal.css'

function UserModal({ user, isOpen, onClose }) {
  const [showDetails, setShowDetails] = useState(false)

  if (!isOpen || !user) {
    return null
  }

  const toggleDetails = () => {
    const newValue = !showDetails
    setShowDetails(newValue)
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modalHeader">
          <h2>{user.name}</h2>
          <button className="btnClose" onClick={onClose}>
            ×
          </button>
        </div>
        
        <div className="modalBody">
          <div className="info">
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone }</p>
            {user.company && user.company.name && (
              <p><strong>Company:</strong> {user.company.name}</p>
            )}
          </div>

          <button className="btnToggle" onClick={toggleDetails}>
            {showDetails ? 'Ẩn' : 'Hiển thị'} chi tiết
          </button>

          {showDetails && user && (
            <div className="details">
              {user.address && (
                <div className="detailItem">
                  <h4>Địa chỉ:</h4>
                  <p>Street: {user.address.street ? user.address.street : 'unknown'}</p>
                  <p>City: {user.address.city ? user.address.city : 'unknown'}</p>
                  <p>Zipcode: {user.address.zipcode ? user.address.zipcode : 'unknown'}</p>
                </div>
              )}
              
              {user.website && (
                <div className="detailItem">
                  <h4>Website:</h4>
                  <a 
                    href={`https://${user.website}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="link"
                  >
                    {user.website}
                  </a>
                </div>
              )}
            </div>
          )}

          <UserPosts userId={user.id} />
        </div>
      </div>
    </div>
  )
}

export default UserModal

