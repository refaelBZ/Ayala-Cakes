// FAQ items shared by landing pages and blog posts.
// Item shape: { question, blocks: [{ type: 'paragraph', text } | { type: 'list', items: [] }] }

export const FAQ_TITLE = 'שאלות נפוצות';

function clean(value) {
    return typeof value === 'string' ? value.trim() : '';
}

/** Keep only well-formed items with a question and some answer text. */
export function normalizeFaqItems(items) {
    if (!Array.isArray(items)) return [];
    return items
        .map((item) => ({
            question: clean(item?.question),
            blocks: (Array.isArray(item?.blocks) ? item.blocks : [])
                .map((block) => (block?.type === 'list'
                    ? { type: 'list', items: (Array.isArray(block.items) ? block.items : []).map(clean).filter(Boolean) }
                    : { type: 'paragraph', text: clean(block?.text) }))
                .filter((block) => (block.type === 'list' ? block.items.length > 0 : block.text)),
        }))
        .filter((item) => item.question && item.blocks.length > 0);
}

export const visibleFaqItems = normalizeFaqItems;

export function faqItemKey(item, index) {
    return `${index}-${item.question}`;
}

/** Plain-text answer, same words the reader sees. */
export function faqAnswerText(item) {
    return (item.blocks || [])
        .map((block) => (block.type === 'list' ? block.items.join('. ') : block.text))
        .join(' ');
}

/** schema.org FAQPage from the visible items; null when there are none. */
export function buildFaqPageSchema(items) {
    const list = normalizeFaqItems(items);
    if (list.length === 0) return null;
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: list.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: faqAnswerText(item) },
        })),
    };
}
