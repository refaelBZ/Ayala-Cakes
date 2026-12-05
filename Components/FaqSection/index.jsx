import { faqItemKey, visibleFaqItems } from '@/utils/faq';
import styles from './style.module.scss';

function FaqAnswer({ blocks = [] }) {
    return (
        <div className={styles.answer}>
            {blocks.map((block, index) =>
                block.type === 'list' ? (
                    <ul key={`list-${index}`}>
                        {(block.items || []).filter(Boolean).map((line, lineIndex) => (
                            <li key={`${lineIndex}-${line}`}>{line}</li>
                        ))}
                    </ul>
                ) : (
                    <p key={`p-${index}`}>{block.text}</p>
                )
            )}
        </div>
    );
}

/**
 * Shared FAQ block.
 * - `collapsed`: <details> accordion (landing pages).
 * - `open`: every answer visible, question as H3 (blog posts; AI engines
 *   should not need to expand anything, per Bing's AI-answers guidance).
 */
export default function FaqSection({ title, description, items, variant = 'collapsed' }) {
    const list = visibleFaqItems(items);
    if (list.length === 0) return null;
    const isOpen = variant === 'open';

    return (
        <section className={`${styles.faq} ${isOpen ? styles.open : styles.collapsed}`}>
            {(title || description) && (
                <div className={styles.sectionHeader}>
                    {title && <h2>{title}</h2>}
                    {description && <p>{description}</p>}
                </div>
            )}
            <div className={styles.faqContainer}>
                {list.map((item, index) =>
                    isOpen ? (
                        <div key={faqItemKey(item, index)} className={styles.faqItem}>
                            <h3 className={styles.question}>{item.question}</h3>
                            <FaqAnswer blocks={item.blocks} />
                        </div>
                    ) : (
                        <details key={faqItemKey(item, index)} className={styles.faqItem}>
                            <summary>
                                <span className={styles.question}>{item.question}</span>
                                <span className={styles.icon}>▼</span>
                            </summary>
                            <FaqAnswer blocks={item.blocks} />
                        </details>
                    )
                )}
            </div>
        </section>
    );
}
