import React from 'react';
import BlogPost from './BlogPost';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>My Blog</h1>

      <BlogPost
        title="React is Awesome"
        author="Affreen"
        content="React lets you build user interfaces using components. It's powerful, reusable, and easy to learn. You can manage state, use hooks, and create responsive apps easily."
      />

      <BlogPost
        title="Getting Started with Machine Learning"
        author="John Doe"
        content="Machine learning is a branch of AI that uses data to train models and make predictions. Python libraries like Scikit-learn, TensorFlow, and PyTorch are popular for ML development."
      />

      <BlogPost
        title="Why You Should Learn JavaScript"
        author="Jane Smith"
        content="JavaScript is the backbone of web development. It works with HTML and CSS to create dynamic pages. Frameworks like React, Vue, and Angular are built on it."
      />

      <BlogPost
        title="My First Coding Experience"
        author="Affreen"
        content="I started learning to code with Python. At first, it was challenging, but building small projects gave me confidence. Now, I enjoy exploring AI and web development!"
      />
    </div>
  );
}

export default App;
