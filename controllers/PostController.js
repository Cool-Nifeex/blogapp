
const Post = require("../model/PostModel");

const createPost = async (req, res) => {
  // return res.send(/)
  if (!req.body.title || !req.body.content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }
  //president tinubu is a leader
  //["president", "tinubu", "is", "a", "leader"]
  const slug = req.body.title
    .split(' ')
    .join('-')
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '');
  // return res.json(req.body)
  // return res.json({'res':req.file})
  
  const newPost = new Post({
    ...req.body,
    slug,
    userId: req.user.id,
    img: req.file ? req.file.path : '',
  });

  try {
    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(500).json({ message: 'Error creating post', error });
  }
}

module.exports = { createPost, getSinglePost }  