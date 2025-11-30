import { useState, useEffect, useMemo } from 'react'
import { fetchUsers } from '../services/api'
import debounce from '../utils/debounceUtil'
import UserModal from '../components/UserModal'
import '../styles/UserList.css'

function UserList() {
  const [users, setUsers] = useState([])
  const [allUsers, setAllUsers] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)
  const [sortOrder, setSortOrder] = useState('none')
  
  const usersPerPage = 5

  
  const debouncedSearch = useMemo(() => {
    return debounce((value) => {
      setCurrentPage(1)
      if (!value) {
        setUsers(allUsers)
        return
      }
   
      const searchValue = value.toLowerCase()
      const filtered = allUsers.filter(user => {
        const userName = user.name ? user.name.toLowerCase() : ''
        return userName.includes(searchValue)
      })
      setUsers(filtered)
    }, 2000) 
  }, [allUsers])

  
  const handleSearchChange = (e) => {
    const inputValue = e.target.value
    setSearchTerm(inputValue)
    debouncedSearch(inputValue)
  }
  
  const handleClearSearch = () => {
    setSearchTerm('')
    setUsers(allUsers)
    setCurrentPage(1)
  }

  useEffect(() => {
    setIsLoading(true)
    setError(null)
    
    fetchUsers()
      .then((data) => {
        if (data && Array.isArray(data)) {
          setAllUsers(data)
          setUsers(data)
        } else {
          setError('Dữ liệu không hợp lệ')
        }
        setIsLoading(false)
      })
      .catch((err) => {
        const errorMsg = err.message 
        setError(errorMsg)
        setIsLoading(false)
      })
  }, [])

  
  const resultCount = users.length
  const hasSearchTerm = searchTerm && searchTerm.trim() !== ''
  
  let sortedUsers = [...users]
  if (sortOrder === 'asc') {
    sortedUsers = sortedUsers.sort((a, b) => {
      const nameA = a.name ? a.name.toLowerCase().trim() : ''
      const nameB = b.name ? b.name.toLowerCase().trim() : ''
      if (nameA < nameB) {
        return -1
      }
      if (nameA > nameB) {
        return 1
      }
      return 0
    })
  } else if (sortOrder === 'desc') {
    sortedUsers = sortedUsers.sort((a, b) => {
      const nameA = a.name ? a.name.toLowerCase().trim() : ''
      const nameB = b.name ? b.name.toLowerCase().trim() : ''
      if (nameA > nameB) {
        return -1
      }
      if (nameA < nameB) {
        return 1
      }
      return 0
    })
  }
  
  const totalPages = Math.ceil(sortedUsers.length / usersPerPage)
  const startIndex = (currentPage - 1) * usersPerPage
  const endIndex = startIndex + usersPerPage
  const currentUsers = sortedUsers.slice(startIndex, endIndex)
  
  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }
  
  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  const handleUserClick = (user) => {
    if (user) {
      setSelectedUser(user)
      setIsModalOpen(true)
    }
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedUser(null)
  }

  const handleSort = (order) => {
    setSortOrder(order)
    setCurrentPage(1)
  }

  const handleDeleteUser = (userId, e) => {
    e.stopPropagation()
    
    const newAllUsers = allUsers.filter(u => u.id !== userId)
    const newUsers = users.filter(u => u.id !== userId)
    
    setAllUsers(newAllUsers)
    setUsers(newUsers)
    
    if (selectedUser && selectedUser.id === userId) {
      setIsModalOpen(false)
      setSelectedUser(null)
    }
    
    const newTotalPages = Math.ceil(newUsers.length / usersPerPage)
    if (currentPage > newTotalPages && newTotalPages > 0) {
      setCurrentPage(newTotalPages)
    } else if (newUsers.length === 0) {
      setCurrentPage(1)
    }
  }

  if (isLoading) {
    return (
      <div className="container">
        <div className="loading">Đang tải</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">{error}</div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1 className="title">Danh Sách Người Dùng</h1>
      
      <div className="searchArea">
        <div className="searchBox">
          <input 
            type="text" 
            className="searchInput"
            placeholder="Tìm kiếm theo tên..." 
            value={searchTerm} 
            onChange={handleSearchChange}
          />
          {hasSearchTerm && (
            <button 
              className="btnClear"
              onClick={handleClearSearch}
              aria-label="Xóa tìm kiếm"
            >
              Xoà
            </button>
          )}
        </div>
        {hasSearchTerm && (
          <div className="searchInfo">
            Tìm thấy <strong>{resultCount}</strong> kết quả
          </div>
        )}
      </div>

      <div className="sortArea">
        <span className="sortLabel">Sắp xếp:</span>
        <button 
          className={`sortBtn ${sortOrder === 'asc' ? 'active' : ''}`}
          onClick={() => handleSort('asc')}
        >
          A-Z
        </button>
        <button 
          className={`sortBtn ${sortOrder === 'desc' ? 'active' : ''}`}
          onClick={() => handleSort('desc')}
        >
          Z-A
        </button>
        {sortOrder !== 'none' && (
          <button 
            className="sortBtn"
            onClick={() => handleSort('none')}
          >
            Bỏ sắp xếp
          </button>
        )}
      </div>

      <div className="grid">
        {currentUsers.length === 0 ? (
          <div className="no-results">
            Không tìm thấy người dùng nào
          </div>
        ) : (
          currentUsers.map((user) => (
            <div 
              key={user.id} 
              className="card"
              onClick={() => handleUserClick(user)}
              style={{ cursor: 'pointer' }}
            >
              <div className="cardContent">
                <h3 className="name">{user.name}</h3>
                <p className="email">{user.email}</p>
              </div>
              <button 
                className="deleteBtn"
                onClick={(e) => handleDeleteUser(user.id, e)}
                title="Xóa user"
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>

      {sortedUsers.length > 0 && (
        <div className="pagination">
          <button 
            className="btnPagination"
            onClick={handlePrevious}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span className="pageNum">
            Trang {currentPage} / {totalPages}
          </span>
          <button 
            className="btnPagination"
            onClick={handleNext}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

      <UserModal 
        user={selectedUser}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default UserList

