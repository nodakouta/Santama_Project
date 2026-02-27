import React, { useState, useRef, useEffect } from 'react';

interface CustomSelectProps {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    placeholder?: string;
    icon?: string;
    className?: string;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
    value,
    onChange,
    options,
    placeholder = '選択してください',
    icon,
    className = ''
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleSelect = (option: string) => {
        onChange(option);
        setIsOpen(false);
    };

    return (
        <div className={`relative ${className}`} ref={selectRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full appearance-none bg-white/80 backdrop-blur-md py-4 pl-6 pr-12 text-left rounded-full border border-stone-300 active:border-indigo-500/50 outline-none transition-all duration-300 relative group hover:bg-white ${isOpen ? 'ring-2 ring-indigo-500/30' : ''}`}
            >
                <div className="flex items-center gap-3">
                    {icon && <i className={`${icon} text-stone-500 group-hover:text-indigo-600 transition-colors`}></i>}
                    <span className="text-stone-700 font-bold text-sm tracking-widest uppercase truncate block max-w-[120px] md:max-w-full">
                        {value || placeholder}
                    </span>
                </div>

                <div className={`absolute right-4 top-1/2 -translate-y-1/2 text-stone-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-indigo-600' : ''}`}>
                    <i className="fas fa-chevron-down text-xs"></i>
                </div>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute bottom-full left-0 right-0 mb-2 z-[9999] overflow-hidden rounded-2xl border border-stone-300 shadow-xl shadow-stone-300/50 animate-in fade-in slide-in-from-bottom-2 duration-200">
                    <div className="bg-white/98 backdrop-blur-xl max-h-[300px] overflow-y-auto custom-scrollbar">
                        {options.map((option, index) => (
                            <button
                                key={option}
                                type="button"
                                onClick={() => handleSelect(option)}
                                className={`w-full text-left px-6 py-3 text-sm font-bold tracking-widest uppercase transition-colors hover:bg-indigo-100 hover:text-indigo-700 flex items-center justify-between group ${value === option ? 'bg-indigo-50 text-indigo-600' : 'text-stone-600'
                                    }`}
                                style={{ animationDelay: `${index * 30}ms` }}
                            >
                                <span>{option}</span>
                                {value === option && <i className="fas fa-check text-xs text-indigo-600"></i>}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
