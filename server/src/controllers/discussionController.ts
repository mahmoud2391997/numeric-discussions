
import { Request, Response } from 'express';
import Discussion from '../models/Discussion';
import User from '../models/User';

export const createDiscussion = async (req: Request, res: Response) => {
  const { title, content, authorId, number } = req.body;

  if (typeof number !== 'number') {
    return res.status(400).json({ message: 'The "number" field must be a number.' });
  }

  try {
    const author = await User.findById(authorId);
    if (!author) {
      return res.status(404).json({ message: 'Author not found' });
    }

    const discussion = new Discussion({
      title,
      content,
      author: author._id,
      participants: [author._id],
      number,
    });

    await discussion.save();
    res.status(201).json(discussion);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getDiscussions = async (req: Request, res: Response) => {
  try {
    const discussions = await Discussion.find().populate('author', 'username');
    res.json(discussions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const joinDiscussion = async (req: Request, res: Response) => {
  const { discussionId, userId } = req.body;

  try {
    const discussion = await Discussion.findById(discussionId);
    if (!discussion) {
      return res.status(404).json({ message: 'Discussion not found' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (!discussion.participants.includes(user._id)) {
      discussion.participants.push(user._id);
      await discussion.save();
    }

    res.json(discussion);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
