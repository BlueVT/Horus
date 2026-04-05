import React from 'react';
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: 'How do I report an incident on campus?',
    answer:
      'You can report incidents by visiting the campus security office or using the campus safety app. Alternatively, you can reach out to the security hotline directly.',
  },
  {
    question: 'What should I do if I witness a theft on campus?',
    answer:
      'If you witness a theft, immediately call campus security at the provided emergency number and report the incident. If you feel safe, try to remember the details and provide a description of the thief.',
  },
  {
    question: 'What happens if there is a fire alarm?',
    answer:
      'If you hear a fire alarm, immediately evacuate the building and proceed to the nearest exit. Avoid using elevators and stay in designated assembly areas until it’s safe to return to the building.',
  },
  {
    question: 'What should I do if there is a medical emergency?',
    answer:
      'In case of a medical emergency, immediately call the campus health center or the emergency number for immediate assistance. Provide information about the situation, such as the location and type of emergency.',
  },
  {
    question: 'How do I report a power outage on campus?',
    answer:
      'To report a power outage, contact campus facilities or use the campus portal to submit an incident. Provide the location of the outage and any other details to help resolve the issue efficiently.',
  },
];

const FAQPage: React.FC = () => {
  return (
    <Box sx={{ padding: 3, maxWidth: 800, margin: 'auto' }}>
      <Typography variant="h3" align="center" sx={{ marginBottom: 3 }}>
        Frequently Asked Questions
      </Typography>

      {faqs.map((faq, index) => (
        <Accordion key={index} sx={{ marginBottom: 2 }}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`panel${index}-content`}
            id={`panel${index}-header`}
          >
            <Typography variant="h6">{faq.question}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>{faq.answer}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default FAQPage;
