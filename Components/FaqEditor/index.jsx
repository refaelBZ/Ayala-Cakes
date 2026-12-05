'use client';

import { Trash2 } from 'lucide-react';
import { AddButton, Field, ItemCard, editorStyles as styles, moveInList } from '@/Components/LandingPageForm/parts';

export const EMPTY_FAQ_ITEM = { question: '', blocks: [{ type: 'paragraph', text: '' }] };

/**
 * Shared FAQ items editor (landing pages and blog posts).
 * items: [{ question, blocks: [{ type: 'paragraph', text } | { type: 'list', items }] }]
 */
export default function FaqEditor({ idPrefix = 'faq', items = [], onChange }) {
    const patchItem = (index, update) => onChange(items.map((item, itemIndex) => (
        itemIndex === index ? update(item) : item
    )));

    return (
        <>
            <div className={styles.stack}>
                {items.map((item, index) => {
                    const setBlocks = (update) => patchItem(index, (entry) => ({ ...entry, blocks: update(entry.blocks || []) }));
                    return (
                        <ItemCard
                            key={`${idPrefix}-${index}`}
                            label={item.question || 'שאלה חדשה'}
                            index={index}
                            count={items.length}
                            onMove={(step) => onChange(moveInList(items, index, step))}
                            onRemove={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))}
                        >
                            <Field
                                id={`${idPrefix}-question-${index}`}
                                label="שאלה"
                                value={item.question}
                                wide
                                onChange={(value) => patchItem(index, (entry) => ({ ...entry, question: value }))}
                            />
                            {(item.blocks || []).map((block, blockIndex) => (
                                <div key={`${idPrefix}-block-${index}-${blockIndex}`} className={`${styles.answerBlock} ${styles.wide}`}>
                                    <Field
                                        id={`${idPrefix}-block-${index}-${blockIndex}`}
                                        label={block.type === 'list' ? 'רשימה, פריט בכל שורה' : 'פסקת תשובה'}
                                        value={block.type === 'list' ? (block.items || []).join('\n') : block.text || ''}
                                        multiline
                                        onChange={(value) => setBlocks((blocks) => blocks.map((entryBlock, lineIndex) => (
                                            lineIndex !== blockIndex ? entryBlock
                                                : block.type === 'list'
                                                    ? { type: 'list', items: value.split('\n') }
                                                    : { type: 'paragraph', text: value }
                                        )))}
                                    />
                                    <button
                                        type="button"
                                        className={`${styles.iconButton} ${styles.danger}`}
                                        onClick={() => setBlocks((blocks) => blocks.filter((_, lineIndex) => lineIndex !== blockIndex))}
                                        aria-label={`הסרת חלק ${blockIndex + 1} מהתשובה לשאלה ${index + 1}`}
                                    >
                                        <Trash2 size={16} aria-hidden />
                                    </button>
                                </div>
                            ))}
                            <div className={`${styles.rowActions} ${styles.wide}`}>
                                <AddButton
                                    label="פסקה לתשובה"
                                    onClick={() => setBlocks((blocks) => [...blocks, { type: 'paragraph', text: '' }])}
                                />
                                <AddButton
                                    label="רשימה לתשובה"
                                    onClick={() => setBlocks((blocks) => [...blocks, { type: 'list', items: [''] }])}
                                />
                            </div>
                        </ItemCard>
                    );
                })}
            </div>
            <AddButton label="הוספת שאלה" onClick={() => onChange([...items, { ...EMPTY_FAQ_ITEM, blocks: [{ type: 'paragraph', text: '' }] }])} />
        </>
    );
}
