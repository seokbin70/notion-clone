import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import './CommandList.css';

const CommandList = forwardRef((props, ref) => {
    const [selectedIndex, setSelectedIndex] = useState(0);

    const selectItem = (index) => {
        const item = props.items[index];

        if (item) {
            props.command(item);
        }
    };

    const upHandler = () => {
        setSelectedIndex((selectedIndex + props.items.length - 1) % props.items.length);
    };

    const downHandler = () => {
        setSelectedIndex((selectedIndex + 1) % props.items.length);
    };

    const enterHandler = () => {
        selectItem(selectedIndex);
    };

    useEffect(() => {
        setSelectedIndex(0);
    }, [props.items]);

    useImperativeHandle(ref, () => ({
        onKeyDown: ({ event }) => {
            if (event.key === 'ArrowUp') {
                upHandler();
                return true;
            }

            if (event.key === 'ArrowDown') {
                downHandler();
                return true;
            }

            if (event.key === 'Enter') {
                enterHandler();
                return true;
            }

            return false;
        },
    }));

    return (
        <div className="command-list">
            {props.items.length ? (
                props.items.map((item, index) => (
                    <button
                        className={`command-item ${index === selectedIndex ? 'is-selected' : ''}`}
                        key={index}
                        onClick={() => selectItem(index)}
                    >
                        {item.icon && <span className="command-icon">{item.icon}</span>}
                        <div className="command-info">
                            <span className="command-title">{item.title}</span>
                            {item.description && <span className="command-description">{item.description}</span>}
                        </div>
                    </button>
                ))
            ) : (
                <div className="command-empty">No results</div>
            )}
        </div>
    );
});

export default CommandList;
