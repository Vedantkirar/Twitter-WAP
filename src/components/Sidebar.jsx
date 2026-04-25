import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h1 className="logo">CloneApp</h1>
      <nav>
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/profile" className="nav-link">Profile</Link>
      </nav>
      <button className="tweet-btn-large">Post</button>
    </div>
  );
};

export default Sidebar;
