export interface SearchableFAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export function filterFaqs(
  faqs: SearchableFAQ[],
  selectedCategory: string,
  searchQuery: string
): SearchableFAQ[] {
  const query = searchQuery.trim().toLowerCase();
  return faqs.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!query) return true;
    return (
      item.question.toLowerCase().includes(query) ||
      item.answer.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );
  });
}
