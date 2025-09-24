import './index.css'
import {v4 as uuidv4} from 'uuid'
import {Component} from 'react'
import PasswordItem from '../PasswordItem'

class PasswordManager extends Component {
  state = {
    passwordList: [],
    website: '',
    username: '',
    password: '',
    searchPassword: '',
    isShow: false,
  }

  addItemtoList = event => {
    event.preventDefault()
    const {website, username, password} = this.state
    const newPassword = {
      id: uuidv4(),
      website,
      username,
      password,
    }
    this.setState(previous => ({
      passwordList: [...previous.passwordList, newPassword],
      website: '',
      username: '',
      password: '',
    }))
  }

  changeWebsiteName = event => {
    this.setState({website: event.target.value})
  }

  changeUsernameName = event => {
    this.setState({username: event.target.value})
  }

  changePasswordName = event => {
    this.setState({password: event.target.value})
  }

  deletePassword = id => {
    this.setState(previousDelete => ({
      passwordList: previousDelete.passwordList.filter(
        filterDlist => id !== filterDlist.id,
      ),
    }))
  }

  updateSearch = event => {
    this.setState({searchPassword: event.target.value})
  }

  showPassword = () => {
    this.setState(previous1 => ({isShow: !previous1.isShow}))
  }

  render() {
    const {passwordList, website, username, password} = this.state
    const {searchPassword, isShow} = this.state
    const searchResult = passwordList.filter(filterS =>
      filterS.website.toLowerCase().includes(searchPassword.toLowerCase()),
    )
    return (
      <div className="mainContainer">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="appLogoImage"
        />
        <div className="addPasswordContainer">
          <form
            className="addPassword-content-container"
            onSubmit={this.addItemtoList}
          >
            <h1 className="heading">Add New Password</h1>
            <div className="inputFieldContainer">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
                className="websiteImage"
              />
              <input
                placeholder="Enter Website"
                type="text"
                className="WebsiteField"
                value={website}
                onChange={this.changeWebsiteName}
              />
            </div>
            <div className="inputFieldContainer">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
                className="websiteImage"
              />
              <input
                placeholder="Enter Username"
                type="text"
                className="WebsiteField"
                value={username}
                onChange={this.changeUsernameName}
              />
            </div>
            <div className="inputFieldContainer">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png "
                alt="password"
                className="websiteImage"
              />
              <input
                placeholder="Enter Password"
                type="password"
                className="WebsiteField"
                value={password}
                onChange={this.changePasswordName}
              />
            </div>
            <button className="addButton" type="submit">
              Add
            </button>
          </form>
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            alt="password manager"
            className="PasswordManagerImage"
          />
        </div>

        <div className="displayPasswordContainer">
          <div className="dpc-head-container">
            <div className="passwordCount-container">
              <h1 className="yp-heading">Your Passwords</h1>
              <div className="countNum">
                <p className="count1">{passwordList.length}</p>
              </div>
            </div>
            <div className="passwordSearch-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
                className="searchImage"
              />
              <input
                type="search"
                className="searchInput"
                placeholder="Search"
                value={searchPassword}
                onChange={this.updateSearch}
              />
            </div>
          </div>
          <div className="checkBoxContainer">
            <label className="checkboxName">
              <input
                type="checkbox"
                className="checkboxField"
                onChange={this.showPassword}
              />
              Show Passwords
            </label>
          </div>
          <ul className="tailContainer">
            {searchResult.map(eachItem => (
              <PasswordItem
                eachItem={eachItem}
                deletePassword={this.deletePassword}
                key={eachItem.id}
                isShow={isShow}
              />
            ))}
          </ul>
          {searchResult.length === 0 && (
            <div className="nopasswordContainer">
              <img
                src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                alt="no passwords"
                className="nopasswordImage"
              />
              <p className="np-text">No Passwords</p>
            </div>
          )}
        </div>
      </div>
    )
  }
}

export default PasswordManager
