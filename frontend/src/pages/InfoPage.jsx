import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import axios from "axios";
import { Box, Typography, Button } from "@mui/material";

const pages = {
  community: { title: "Community", text: ["Thinkly is for students who like to think out loud. Share an idea, read what others wrote and leave a kind, useful comment."], posts: true },
  forums: { title: "Forums", text: ["Recent public posts. Open one to join the discussion."], posts: true },
  "case-studies": { title: "Case Studies", text: ["We have no real case studies yet. Here are two ways you could use Thinkly.", "Exam week: make one task per chapter, give each a deadline and drag it to Completed when done.", "Group project: post your idea, tag it with the subject and collect comments from classmates."] },
  blogs: { title: "Blogs", text: ["Start small: pick one task you can finish today.", "Write it down: a short post about what you learned helps you remember it.", "Review weekly: look at your activity grid and plan the next week."] },
  about: { title: "About Us", text: ["Thinkly is a student project that brings idea sharing and task planning into one place."] },
  career: { title: "Careers", text: ["There are no open positions right now."] },
  contact: { title: "Contact Us", text: ["Email: thiatiff@gmail.com", "GitHub: https://github.com/theatiff"] },
  privacy: { title: "Privacy Policy", text: ["Thinkly stores the name, email and password you sign up with (the password is stored as a one-way hash), plus the posts, comments, reactions, tasks, products and newsletter email you submit.", "Your name appears on your public posts and comments. Your name and email appear on your product pages. Administrators can see and manage user accounts.", "The site uses cookies to keep you logged in."] },
  terms: { title: "Terms of Service", text: ["Post only content you have the right to share. Be respectful: no harassment, spam or illegal material.", "Administrators may remove accounts that break these rules.", "The service is provided as it is, without any warranty."] },
  "forgot-password": { title: "Forgot Password", text: ["Password reset by email is not available yet. Please contact the site administrator."] },
};

const InfoPage = ({ name }) => {
  const page = pages[name];
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setPosts([]);
    if (!page.posts) return;
    axios
      .get(`${import.meta.env.VITE_SERVER_ENDPOINT}/posts/search`)
      .then(({ data }) => setPosts(data.posts))
      .catch(() => setPosts([]));
  }, [page]);

  return (
    <Box maxWidth="800px" mx="auto" px={3} py={8} minHeight="50vh">
      <Typography variant="h3" component="h1" fontWeight="bold" color="#334155" mb={3}>{page.title}</Typography>
      {page.text.map((line) => (
        <Typography key={line} mb={2} color="#556274">{line}</Typography>
      ))}
      {posts.map((post) => (
        <Box key={post._id} py={1}>
          <Link to={`/posts/${post._id}`}>{post.title}</Link>
        </Box>
      ))}
      <Button component={Link} to="/" variant="contained" sx={{ mt: 3 }}>Back to home</Button>
    </Box>
  );
};

InfoPage.propTypes = { name: PropTypes.string.isRequired };

export default InfoPage;
