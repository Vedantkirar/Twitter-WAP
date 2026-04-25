const Widgets = () => {
  return (
    <div className="widgets">
      <div className="search-bar">
        <input type="text" placeholder="Search CloneApp" />
      </div>
      <div className="trending-box">
        <h3>What's happening</h3>
        <div className="trend">
          <p className="trend-category">Technology · Trending</p>
          <p className="trend-title">ReactJS</p>
          <p className="trend-tweets">120K posts</p>
        </div>
        <div className="trend">
          <p className="trend-category">Education · Trending</p>
          <p className="trend-title">Web Development</p>
          <p className="trend-tweets">85K posts</p>
        </div>
      </div>
    </div>
  );
};

export default Widgets;
