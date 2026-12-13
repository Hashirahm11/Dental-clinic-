import test from 'node:test';
import assert from 'node:assert/strict';
import { filterFaqs, type SearchableFAQ } from './faqFilter';

const SAMPLE_FAQS: SearchableFAQ[] = [
  {
    id: '1',
    category: 'First Visit',
    question: 'How long is a consultation?',
    answer: 'Usually 45 to 60 minutes.',
  },
  {
    id: '2',
    category: 'Treatments',
    question: 'How does teeth whitening work?',
    answer: 'Enamel brightening is customized for comfort.',
  },
  {
    id: '3',
    category: 'Treatments',
    question: 'What are clear aligners?',
    answer: 'Removable orthodontic trays.',
  },
];

test('filterFaqs returns all entries for All category and empty search', () => {
  assert.equal(filterFaqs(SAMPLE_FAQS, 'All', '').length, 3);
});

test('filterFaqs narrows by category and keyword safely', () => {
  assert.equal(filterFaqs(SAMPLE_FAQS, 'Treatments', '').length, 2);
  const matched = filterFaqs(SAMPLE_FAQS, 'All', 'whitening');
  assert.equal(matched.length, 1);
  assert.equal(matched[0]?.id, '2');
  assert.equal(filterFaqs(SAMPLE_FAQS, 'First Visit', 'whitening').length, 0);
});
