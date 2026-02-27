import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Cast } from '../types';

interface SortableCastItemProps {
    cast: Cast;
    onEdit: (cast: Cast) => void;
    onDelete: (id: string) => void;
}

export const SortableCastItem: React.FC<SortableCastItemProps> = ({ cast, onEdit, onDelete }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: cast.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="group relative bg-stone-50 rounded-[2rem] p-4 border border-stone-100 hover:bg-white hover:shadow-xl transition-all duration-500"
        >
            {/* Drag Handle */}
            <div
                {...attributes}
                {...listeners}
                className="absolute top-4 left-4 w-8 h-8 bg-white/90 backdrop-blur rounded-full shadow-lg flex items-center justify-center text-stone-400 hover:text-indigo-600 cursor-grab active:cursor-grabbing z-10"
            >
                <i className="fas fa-grip-vertical text-xs"></i>
            </div>

            <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 shadow-inner bg-stone-200">
                <img src={cast.imageUrl} className="w-full h-full object-cover" alt={cast.name} />
            </div>
            <div className="text-center">
                <div className="text-stone-900 font-serif font-bold">{cast.name}</div>
                <div className="text-[10px] text-stone-400 font-black uppercase tracking-widest mt-1">Order: {cast.order}</div>
            </div>
            <div className="absolute top-6 right-6 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => onEdit(cast)} className="w-8 h-8 bg-white/90 backdrop-blur rounded-full shadow-lg flex items-center justify-center text-indigo-600 hover:bg-white">
                    <i className="fas fa-edit text-[10px]"></i>
                </button>
                <button onClick={() => onDelete(cast.id)} className="w-8 h-8 bg-white/90 backdrop-blur rounded-full shadow-lg flex items-center justify-center text-rose-500 hover:bg-white">
                    <i className="fas fa-trash text-[10px]"></i>
                </button>
            </div>
        </div>
    );
};
