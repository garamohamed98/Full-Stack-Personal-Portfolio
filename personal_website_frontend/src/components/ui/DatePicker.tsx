"use client"

import {ButtonHTMLAttributes, ReactElement,} from "react";
import {DayPicker} from "react-day-picker";
import {format} from "date-fns";
import {useTranslations} from "next-intl";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    className?: string;
    placeholder?: string;
    date?: Date;
    onDateChange?: (date: Date | undefined) => void;
}

const DatePicker = (
    {
        className,
        placeholder,
        date,
        onDateChange
    }:ButtonProps
): ReactElement => {
    const translation = useTranslations("ui")
    return (
        <div className={"flex flex-col gap-4 "+className}>
            <div>
                <span className="font-[500]">{date?translation("date_picker.date_selected") +": ":placeholder}</span>
                {date && (<span>{format(date, "PPP")}</span>)}
            </div>
            <DayPicker className={"react-day-picker"} mode="single" selected={date} onSelect={onDateChange} />

        </div>
    );
};

export default DatePicker;