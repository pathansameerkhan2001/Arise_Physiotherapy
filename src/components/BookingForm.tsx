"use client";

import { useEffect, useRef, type FormEvent } from "react";
import { services, whatsapp } from "@/lib/site";
import { Icon } from "./Icon";

export const SELECT_SERVICE = "arise:select-service";

const field =
  "mt-1.5 block h-13 w-full rounded-xl border-2 border-navy/45 bg-white px-4 text-base text-navy focus:border-orange focus:outline-none";

/** Composes a WhatsApp message to the clinic. Nothing is stored or sent by this site. */
export function BookingForm() {
  const select = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const onSelect = (event: Event) => {
      if (select.current) select.current.value = (event as CustomEvent<string>).detail;
    };
    window.addEventListener(SELECT_SERVICE, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE, onSelect);
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const date = value("date").split("-").reverse().join("/");
    const lines = [
      "Hello ARISE, I would like to book an appointment.",
      `Name: ${value("name")}`,
      `Service: ${value("service") || "Not sure yet"}`,
      date && `Preferred date: ${date}`,
      value("time") && `Preferred time: ${value("time")}`,
    ];
    window.open(whatsapp(lines.filter(Boolean).join("\n")), "_blank", "noopener");
  };

  return (
    <form id="book" onSubmit={submit} className="rounded-[2rem] bg-white p-5 text-navy shadow-2xl min-[24rem]:p-6 sm:p-10">
      <h3 className="display text-[1.7rem] min-[24rem]:text-3xl sm:text-4xl">Book an Appointment</h3>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="font-semibold sm:col-span-2">
          Your name
          <input name="name" required autoComplete="name" maxLength={80} className={field} />
        </label>
        <label className="font-semibold sm:col-span-2">
          Service
          <select ref={select} name="service" defaultValue="" className={field}>
            <option value="">Not sure yet</option>
            {services.map(({ title }) => (
              <option key={title}>{title}</option>
            ))}
          </select>
        </label>
        <label className="font-semibold">
          Preferred date (optional)
          <input name="date" type="date" className={field} />
        </label>
        <label className="font-semibold">
          Preferred time (optional)
          <select name="time" defaultValue="" className={field}>
            <option value="">Any time</option>
            <option>Morning (10 AM – 12 PM)</option>
            <option>Afternoon (12 – 5 PM)</option>
            <option>Evening (5 – 10 PM)</option>
          </select>
        </label>
      </div>
      <button type="submit" className="btn mt-7 w-full bg-orange text-white hover:bg-navy">
        <Icon name="chat" />
        Continue on WhatsApp
      </button>
      <p className="mt-4 text-navy/85">
        This opens WhatsApp with your details filled in. Press send there, and the clinic will confirm your time.
      </p>
    </form>
  );
}
