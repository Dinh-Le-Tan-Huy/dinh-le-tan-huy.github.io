import { useState } from "react";
import { styles } from "./ChatBubbleItemTyle";

interface ChatBubbleItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onToggle: () => void;
}

const ChatBubbleItem = ({ question, answer, isOpen, onToggle }: ChatBubbleItemProps) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div style={styles.container}>
            <button
                type="button"
                aria-expanded={isOpen}
                onClick={onToggle}
                style={styles.questionButton(isOpen, isHovered)}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <span>{question}</span>
                <span style={styles.iconWrapper(isOpen)} aria-hidden="true">
                    +
                </span>
            </button>

            <div style={styles.answerWrapper(isOpen)}>
                <div style={styles.answerBubble}>
                    {answer}
                </div>
            </div>
        </div>
    );
};

export default ChatBubbleItem;
