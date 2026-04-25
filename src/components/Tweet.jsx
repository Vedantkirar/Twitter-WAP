const Tweet = ({ author, handle, content, likes }) => {
  return (
    <div className="tweet">
      <div className="tweet-avatar">{author[0]}</div>
      <div className="tweet-body">
        <div className="tweet-header">
          <span className="tweet-author">{author}</span>
          <span className="tweet-handle">@{handle}</span>
        </div>
        <p className="tweet-content">{content}</p>
        <div className="tweet-footer">
          <span>❤️ {likes}</span>
        </div>
      </div>
    </div>
  );
};

export default Tweet;
