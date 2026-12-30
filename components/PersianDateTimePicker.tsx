"use client";

import DatePicker from "react-multi-date-picker";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

import TimePicker from "react-multi-date-picker/plugins/time_picker";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
};

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function toLocalDateTimeString(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export default function PersianDateTimePicker({
  value,
  onChange,
  placeholder = "انتخاب تاریخ و ساعت",
  disabled = false,
}: Props) {
  const dateValue = value
    ? new DateObject({
        date: new Date(value),
        calendar: persian,
        locale: persian_fa,
      })
    : null;

  return (
    <div dir="rtl" className="w-full">
      <DatePicker
        value={dateValue}
        onChange={(date) => {
          if (!date) {
            onChange("");
            return;
          }

          if (Array.isArray(date)) return;

          onChange(toLocalDateTimeString(date.toDate()));
        }}
        calendar={persian}
        locale={persian_fa}
        calendarPosition="bottom-right"
        format="YYYY/MM/DD HH:mm"
        placeholder={placeholder}
        disabled={disabled}
        editable={false}
        digits={["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"]}
        plugins={[
          <TimePicker
            position="bottom"
            hideSeconds
          />,
        ]}
        inputClass="h-10 w-full rounded-md border border-input bg-background px-3 text-right text-sm shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
        containerClassName="w-full"
      />
    </div>
  );
}