import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Coupon } from '../types';

interface SortableCouponItemProps {
    coupon: Coupon;
    onEdit: (coupon: Coupon) => void;
    onDelete: (id: string) => void;
}

export const SortableCouponItem: React.FC<SortableCouponItemProps> = ({ coupon, onEdit, onDelete }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: coupon.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="relative flex items-center gap-8 p-8 bg-stone-50 border-2 border-dashed border-stone-200 rounded-[2.5rem] group hover:bg-white hover:border-indigo-100 transition-all duration-500 overflow-hidden"
        >
            {/* Drag Handle */}
            <div
                {...attributes}
                {...listeners}
                className="w-10 h-10 bg-white/90 backdrop-blur rounded-full shadow-lg flex items-center justify-center text-stone-400 hover:text-indigo-600 cursor-grab active:cursor-grabbing"
            >
                <i className="fas fa-grip-vertical text-sm"></i>
            </div>

            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-sm ${coupon.isActive ? 'bg-indigo-600 text-white' : 'bg-stone-200 text-stone-400'}`}>
                <i className="fas fa-ticket-alt"></i>
            </div>
            <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                    <h5 className="text-xl font-serif font-bold text-stone-900">{coupon.title}</h5>
                    <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${coupon.isActive ? 'bg-emerald-100 text-emerald-600' : 'bg-stone-200 text-stone-400'}`}>
                        {coupon.isActive ? 'Active' : 'Disabled'}
                    </span>
                    {coupon.order !== undefined && (
                        <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-stone-100 text-stone-500">
                            Order: {coupon.order}
                        </span>
                    )}
                </div>
                <p className="text-indigo-600 font-bold mb-1">{coupon.discount}</p>
                <p className="text-stone-400 text-xs italic">有効期限: {coupon.expiry}</p>
            </div>
            <div className="flex gap-3">
                <button onClick={() => onEdit(coupon)} className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-stone-300 hover:text-indigo-600 border border-stone-100 shadow-sm transition-all">
                    <i className="fas fa-edit"></i>
                </button>
                <button onClick={() => onDelete(coupon.id)} className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-stone-300 hover:text-rose-500 border border-stone-100 shadow-sm transition-all">
                    <i className="fas fa-trash"></i>
                </button>
            </div>
            {/* Visual cutouts for coupon effect */}
            <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-inner border-r border-stone-100"></div>
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-inner border-l border-stone-100"></div>
        </div>
    );
};
