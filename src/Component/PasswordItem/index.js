import './index.css'

const PasswordItem = props => {
  const {eachItem, deletePassword, isShow} = props
  const firstChar = eachItem.website.slice(0, 1).toUpperCase()
  const deleteId = () => {
    deletePassword(eachItem.id)
  }
  return (
    <li className="li-container">
      <div className="firsrchar-container">
        <p className="fc-text">{firstChar}</p>
      </div>
      <div className="li-detail-container">
        <p className="li-web-text">{eachItem.website}</p>
        <p className="li-user-text">{eachItem.username}</p>
        {isShow === true && (
          <p className="li-password-text">{eachItem.password}</p>
        )}
        {isShow === false && (
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
            alt="stars"
            className="starImage"
          />
        )}
      </div>
      <button
        className="deleteButton"
        type="button"
        onClick={deleteId}
        data-testid="delete"
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
          className="deleteImage"
        />
      </button>
    </li>
  )
}

export default PasswordItem
