"use client"

import {ButtonHTMLAttributes, CSSProperties, ReactElement, useState} from "react";
import {DayPicker} from "react-day-picker";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    className?: string;
    placeholder?: string;
}

const DatePicker = (
    {
        className,
        placeholder,
    }:ButtonProps
): ReactElement => {
    const [date, setDate] = useState<Date | undefined>();
    return (
        <>
            <label className={"floating-label " + className}>
                <span>{placeholder}</span>
                <button type="button" popoverTarget="rdp-popover" className="input input-border" style={{ anchorName: "--rdp" } as CSSProperties}>
                    {date ? date.toLocaleDateString() : "choisir une date"}
                </button>
            </label>
            <div popover="auto" id="rdp-popover" className="dropdown" style={{ positionAnchor: "--rdp" } as CSSProperties}>
                <DayPicker className="react-day-picker" mode="single" selected={date} onSelect={setDate} />
            </div>
        </>
    );
};

export default DatePicker;