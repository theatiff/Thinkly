import { useState } from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';

const faqData = [
  { question: 'What can I do on Thinkly?', answer: 'You can post ideas, comment on what others share and organise your study tasks in one place.' },
  { question: 'How do I share my first idea?', answer: 'Log in, open Add Post, write a title and description, add at least one tag and press Post.' },
  { question: 'Can I keep a post to myself?', answer: 'Yes. In My Post, click the eye icon to switch a post between public and private.' },
  { question: 'How do I track my assignments?', answer: 'Add each one in Task Manager with a deadline and priority, then drag it along as you make progress.' },
  { question: 'Is Thinkly free to use?', answer: 'Creating an account is free. Paid plans are only a preview for now.' },
];

const FAQ = () => {
  const [selectedQuestion, setSelectedQuestion] = useState(faqData[0]);

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        border: '2px solid #334155',
        borderRadius: '20px',
        overflow: 'hidden',
        padding: '20px',
        maxWidth: '1280px',
        margin: '50px auto',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          width: '40%',
        }}
      >
        {faqData.map((faq, index) => (
          <Button
            key={index}
            onClick={() => setSelectedQuestion(faq)}
            sx={{
              textAlign: 'left',
              backgroundColor: selectedQuestion.question === faq.question ? '#334155' : 'white',
              color: selectedQuestion.question === faq.question ? 'white' : '#334155',
              borderRadius: '10px',
              padding: '10px',
              fontWeight: 'bold',
              boxShadow: selectedQuestion.question === faq.question ? '0px 4px 10px rgba(0, 0, 0, 0.2)' : 'none',
              transition: '0.3s',
              '&:hover': {
                backgroundColor: selectedQuestion.question === faq.question ? '#334155' : '#f0f0f0',
              },
            }}
          >
            {faq.question}
          </Button>
        ))}
      </Box>

      <Paper
        sx={{
          width: '55%',
          padding: '20px',
          backgroundColor: '#334155',
          borderRadius: '15px',
          color:"white"
        }}
        elevation={3}
      >
        <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '10px' }}>
          Answer
        </Typography>
        <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
          {selectedQuestion.answer}
        </Typography>
      </Paper>
    </Box>
  );
};

export default FAQ;
