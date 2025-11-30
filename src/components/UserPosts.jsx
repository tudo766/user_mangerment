import { useState, useEffect } from 'react'
import { fetchUserPosts } from '../services/api'
import '../styles/UserPosts.css'

function UserPosts({ userId }) {
  const [userPosts, setUserPosts] = useState([])
  const [isLoadingPosts, setIsLoadingPosts] = useState(false)
  const [postsError, setPostsError] = useState(null)

  useEffect(() => {
    if (userId) {
      setIsLoadingPosts(true)
      setPostsError(null)
      setUserPosts([])
      
      const loadPosts = async () => {
        try {
          const postsData = await fetchUserPosts(userId)
          if (postsData && Array.isArray(postsData) && postsData.length >= 0) {
            setUserPosts(postsData)
          } else {
            setUserPosts([])
          }
          setIsLoadingPosts(false)
        } catch (err) {
          const errorText = err.message || 'Không thể tải bài viết'
          setPostsError(errorText)
          setUserPosts([])
          setIsLoadingPosts(false)
        }
      }
      
      loadPosts()
    } else {
      setUserPosts([])
      setIsLoadingPosts(false)
    }
  }, [userId])

  return (
    <div className="posts">
      <h3 className="postsTitle">Bài viết của user</h3>
      
      {isLoadingPosts && (
        <div className="loadingPosts">Đang tải bài viết...</div>
      )}

      {postsError && (
        <div className="errorPosts">{postsError}</div>
      )}

      {!isLoadingPosts && !postsError && userPosts && userPosts.length > 0 && (
        <div className="postList">
          {userPosts.map((post) => {
            if (post && post.id) {
              return (
                <div key={post.id} className="post">
                  <h4 className="postTitle">{post.title || 'Không có tiêu đề'}</h4>
                  <p className="postContent">{post.body || 'Không có nội dung'}</p>
                </div>
              )
            }
            return null
          })}
        </div>
      )}

      {!isLoadingPosts && !postsError && (!userPosts || userPosts.length === 0) && userId && (
        <div className="emptyPosts">Chưa có bài viết nào</div>
      )}
    </div>
  )
}

export default UserPosts

