import { useState, useEffect } from 'react';
import Tweet from './Tweet';
import TweetInput from './TweetInput';

const Feed = () => {
  const [tweets, setTweets] = useState([]);

  // Fetching mock data when component mounts
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=3')
      .then(response => response.json())
      .then(data => {
        // Transform the placeholder data to look like tweets
        const fetchedTweets = data.map(post => ({
          id: post.id,
          author: 'User ' + post.userId,
          handle: 'user' + post.userId,
          content: post.title,
          likes: Math.floor(Math.random() * 100)
        }));
        setTweets(fetchedTweets);
      });
  }, []); // Empty dependency array to run effect once

  const handleAddTweet = (newContent) => {
    const newTweet = {
      id: Date.now(),
      author: 'My Profile',
      handle: 'myprofile',
      content: newContent,
      likes: 0
    };
    // Updating array state
    setTweets([newTweet, ...tweets]);
  };

  return (
    <div className="feed">
      <div className="feed-header">
        <h2>Home</h2>
      </div>
      <TweetInput onAddTweet={handleAddTweet} />
      <div className="tweet-list">
        {tweets.map(tweet => (
          <Tweet 
            key={tweet.id} 
            author={tweet.author} 
            handle={tweet.handle} 
            content={tweet.content} 
            likes={tweet.likes} 
          />
        ))}
      </div>
    </div>
  );
};

export default Feed;
