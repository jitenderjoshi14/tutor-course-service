const  Course  = require('../models/course');
const Category = require('../models/category'); // import Category
const {fetchProfileForCourse} = require('../services/profile/fetchProfile')

const createCourse = async (req, res) => {
  try {
    const {
      name,
      creator,
      price,
      category, // should now be Category ObjectId!
      summary,
      topics,
      thumbnail
    } = req.body;

    // Basic validation
    if (!name || !creator || !price || !category || !topics || !Array.isArray(topics) || topics.length < 1 || !thumbnail) {
      return res.status(400).json({ error: 'Missing required fields or topics array' });
    }

    // Confirm the category exists
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(400).json({ error: 'Invalid category ID' });
    }

    // ... existing nested validation for topics/subtopics/media

    const course = new Course({
      name,
      creator,
      price,
      category, // ObjectId
      summary,
      topics,
      thumbnail,
      createdAt: new Date()
    });

    const savedCourse = await course.save();

    return res.status(201).json(savedCourse);
  } catch (err) {
    console.error('Course creation error', err);
    res.status(500).json({ error: 'Internal server error', details: err.message });
  }
};


const getAllCourses = async (req, res) => {
  try {
    const { page = 1, limit = 10, category } = req.query;
    const filter = {};
    if (category) filter.category = category; // now category is ObjectId

    const courses = await Course.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select('name creator price category summary thumbnail')
      .populate('creator', 'name email')
      .populate('category', 'name description') // new
      .exec();

    const total = await Course.countDocuments(filter);

    res.json({
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / limit),
      courses
    });
  } catch (err) {
    console.error('Error fetching courses:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const editCourse = async (req, res) => {
  try {
    const courseId = req.params.id;
    const {
      name,
      price,
      category,
      summary,
      topics,
      thumbnail
    } = req.body;

    // Validate required fields optionally (depends on partial/full update)
    if (!name || !price || !category || !topics || !Array.isArray(topics) || topics.length < 1 || !thumbnail) {
      return res.status(400).json({ error: 'Missing required fields or topics array' });
    }

    // Confirm category exists
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(400).json({ error: 'Invalid category ID' });
    }

    // Validate nested structure of topics
    for (const topic of topics) {
      if (!topic.title || !Array.isArray(topic.subtopics)) {
        return res.status(400).json({ error: 'Each topic must have a title and subtopics array' });
      }
      for (const subtopic of topic.subtopics) {
        if (!subtopic.title || !Array.isArray(subtopic.media)) {
          return res.status(400).json({ error: 'Each subtopic must have a title and media array' });
        }
        for (const media of subtopic.media) {
          if (!media.type || !media.url || !media.filename || !media.extension) {
            return res.status(400).json({ error: 'Each media must have type, url, filename, and extension' });
          }
        }
      }
    }

    // Find course by ID and update
    const updatedCourse = await Course.findByIdAndUpdate(
      courseId,
      {
        name,
        price,
        category,
        summary,
        topics,
        thumbnail,
        updatedAt: new Date()
      },
      { new: true, runValidators: true } // return updated doc and validate schema
    );

    if (!updatedCourse) {
      return res.status(404).json({ error: 'Course not found' });
    }

    res.json(updatedCourse);
  } catch (err) {
    console.error('Error updating course:', err);
    res.status(500).json({ error: 'Internal server error', details: err.message });
  }
};

const deleteCourse = async (req, res) => {
  try {
    const courseId = req.params.id;

    const deletedCourse = await Course.findByIdAndDelete(courseId);

    if (!deletedCourse) {
      return res.status(404).json({ error: 'Course not found' });
    }

    res.json({ message: 'Course deleted successfully', course: deletedCourse });
  } catch (err) {
    console.error('Error deleting course:', err);
    res.status(500).json({ error: 'Internal server error', details: err.message });
  }
};

const getCourse = async (req, res) => {
  try {
    const courseId = req.params.id;

    if (!courseId) {
      return res.status(400).json({ error: 'Course ID is required' });
    }

    // Find course by ID with populated category info
    const course = await Course.findById(courseId)
      .populate('category', 'name description')
      .lean();

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // Fetch creator profile details from profile service
    const creatorProfile = await fetchProfileForCourse(course.creator);
       // console.log(creatorProfile, "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee")

    // Attach the enriched creator profile object to course response
    const enrichedCourse = {
      ...course,
      creator: creatorProfile || course.creator, // fallback to just id if profile unavailable
    };



    res.json(enrichedCourse);
  } catch (error) {
    console.error('Error fetching course:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


module.exports = {
createCourse,
getAllCourses,
editCourse,
deleteCourse,
getCourse
};
