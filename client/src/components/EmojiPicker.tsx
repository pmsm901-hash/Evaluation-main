
import { useEffect, useRef, useState } from 'react';

interface EmojiPickerProps {
    onEmojiSelect: (emoji: string) => void;
    disabled?: boolean;
}

// Built-in emoji categories. No external emoji library is required.
const emojiCategories = {
    Smileys: ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😍', '🥰', '😘', '😋', '😎', '😭', '😢', '😡', '🤔', '🤗', '🥳', '😴', '🤩'],
    People: ['👋', '👌', '👍', '👎', '👏', '🙌', '🙏', '💪', '🤝', '❤️', '💔', '💕', '💖', '💗', '💯', '👀'],
    Nature: ['🐶', '🐱', '🐼', '🦁', '🐸', '🐵', '🦋', '🌸', '🌹', '🌻', '🌈', '☀️', '🌙', '⭐', '🔥', '🌍'],
    Food: ['🍎', '🍕', '🍔', '🍟', '🍩', '🍫', '🍰', '🎂', '🍓', '🍉', '☕', '🍵', '🥤', '🍿', '🍦', '🍪'],
    Activities: ['⚽', '🏀', '🏏', '🎮', '🎯', '🎸', '🎵', '🎤', '🏆', '🚴', '🏊', '🎉', '🎊', '🎁', '✈️', '🚗'],
};

type Category = keyof typeof emojiCategories;

export const EmojiPicker = ({
    onEmojiSelect,
    disabled = false,
}: EmojiPickerProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState<Category>('Smileys');

    const pickerRef = useRef<HTMLDivElement>(null);

    // Close the picker when clicking outside or pressing Escape.
    useEffect(() => {
        if (!isOpen) return;

        const handleOutsideClick = (event: PointerEvent) => {
            if (
                pickerRef.current &&
                !pickerRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };

        document.addEventListener('pointerdown', handleOutsideClick);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('pointerdown', handleOutsideClick);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen]);

    // Insert the selected emoji into the parent message input.
    const selectEmoji = (emoji: string) => {
        onEmojiSelect(emoji);
        setIsOpen(false);
    };

    return (
        <div ref={pickerRef} className='relative flex shrink-0 items-center'>
            <button
                type='button'
                disabled={disabled}
                aria-label='Open emoji picker'
                aria-haspopup='dialog'
                aria-expanded={isOpen}
                title='Choose an emoji'
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => setIsOpen((previous) => !previous)}
                className='flex h-10 w-10 items-center justify-center rounded-full text-xl text-gray-500 transition-colors hover:bg-purple-50 hover:text-purple-700 disabled:opacity-50'
            >
                😊
            </button>

            {isOpen && (
                <div
                    role='dialog'
                    aria-label='Emoji picker'
                    className='absolute bottom-full left-0 z-50 mb-2 w-[280px] rounded-xl border border-gray-200 bg-white p-3 shadow-xl'
                >
                    <div className='mb-3 flex flex-wrap gap-1 border-b border-gray-100 pb-2'>
                        {(Object.keys(emojiCategories) as Category[]).map(
                            (category) => (
                                <button
                                    key={category}
                                    type='button'
                                    aria-pressed={activeCategory === category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                                        activeCategory === category
                                            ? 'bg-purple-100 text-purple-800'
                                            : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                                >
                                    {category}
                                </button>
                            ),
                        )}
                    </div>

                    <div
                        className='grid max-h-44 grid-cols-8 gap-1 overflow-y-auto'
                        aria-label={`${activeCategory} emojis`}
                    >
                        {emojiCategories[activeCategory].map((emoji) => (
                            <button
                                key={emoji}
                                type='button'
                                aria-label={`Insert emoji ${emoji}`}
                                title={emoji}
                                onPointerDown={(event) => event.preventDefault()}
                                onClick={() => selectEmoji(emoji)}
                                className='flex h-8 w-8 items-center justify-center rounded-md text-xl hover:bg-purple-100 focus:bg-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-400'
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
