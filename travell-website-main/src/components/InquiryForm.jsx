import { useEffect, useRef, useState } from "react";
import { SendIcon } from "./Icons";
export default function InquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    // The captured site uses a 1.5 second timeout, not a network request.
    timer.current = setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 1500);
  }
  if (submitted) return <section id="inquiry" className="py-20 bg-secondary"><div className="container mx-auto px-4"><div className="max-w-2xl mx-auto rounded-xl bg-card shadow-xl py-12 px-6 text-center" role="status"><div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-6 text-green-600 text-3xl">✓</div><h3 className="text-2xl font-serif font-bold text-foreground mb-2">Thank You!</h3><p className="text-muted-foreground mb-6">Demo submission completed. No inquiry was sent to a server.</p><button type="button" className="border rounded-md px-4 py-2" onClick={() => setSubmitted(false)}>Submit Another Inquiry</button></div></div></section>;
  return (
    <section id="inquiry" className="py-20 bg-secondary">
  <div className="container mx-auto px-4">
    <div className="text-center mb-12">
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Get Your Free Quote</h2>
      <p className="text-muted-foreground max-w-2xl mx-auto">Tell us about your dream Ladakh trip and we'll create a customized itinerary just for you</p>
    </div>
    <div data-slot="card" className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl py-6 max-w-2xl mx-auto shadow-xl border-0">
      <div data-slot="card-header" className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6 pb-4">
        <div data-slot="card-title" className="font-semibold text-xl">Quick Inquiry Form</div>
        <div data-slot="card-description" className="text-muted-foreground text-sm">Fill in your details and get the best quote within 24 hours</div>
      </div>
      <div data-slot="card-content" className="px-6">
        <form className="space-y-5" onSubmit={handleSubmit}>
          <p className="text-xs text-muted-foreground">Demo form — details are not sent to a server.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label data-slot="label" className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50" htmlFor="name">Full Name</label>
              <input data-slot="input" className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-background" id="name" placeholder="Enter your name" required name="name" />
            </div>
            <div className="space-y-2">
              <label data-slot="label" className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50" htmlFor="phone">Phone Number</label>
              <input type="tel" data-slot="input" className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-background" id="phone" placeholder="+91 98765 43210" required name="phone" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label data-slot="label" className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50" htmlFor="travel-date">Travel Date</label>
              <input type="date" data-slot="input" className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-background" id="travel-date" required name="travel-date" />
            </div>
            <div className="space-y-2">
              <label data-slot="label" className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50" htmlFor="travelers">Number of Travelers</label>
              <select id="travelers" name="travelers" required className="clone-select border-input h-9 rounded-md border px-3 py-2 text-sm shadow-xs bg-background" defaultValue={""}>
                <option value="" disabled>Select</option>
                <option value="1">1 Person</option>
                <option value="2">2 People</option>
                <option value="3">3 People</option>
                <option value="4">4 People</option>
                <option value="5">5 People</option>
                <option value="6">6 People</option>
                <option value="7">7 People</option>
                <option value="8">8 People</option>
                <option value="9">9 People</option>
                <option value="10+">10+ People</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label data-slot="label" className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50" htmlFor="destination">Preferred Destination</label>
            <select id="destination" name="destination" required className="clone-select border-input h-9 rounded-md border px-3 py-2 text-sm shadow-xs bg-background" defaultValue={""}>
              <option value="" disabled>Choose a destination</option>
              <option value="leh-local-sightseeing">Leh Local Sightseeing</option>
              <option value="nubra-valley">Nubra Valley</option>
              <option value="pangong-lake">Pangong Lake</option>
              <option value="tso-moriri">Tso Moriri</option>
              <option value="hanle-&-umling-la">Hanle &amp; Umling La</option>
              <option value="kargil-&-lamayuru">Kargil &amp; Lamayuru</option>
              <option value="zanskar-valley">Zanskar Valley</option>
              <option value="complete-ladakh-tour">Complete Ladakh Tour</option>
            </select>
          </div>
          <button data-slot="button" className="inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-10 rounded-md px-6 has-[>svg]:px-4 w-full bg-accent hover:bg-accent/90 text-accent-foreground py-6 text-lg font-semibold" type="submit" disabled={submitting}>
            {submitting ? <><span className="animate-spin" aria-hidden="true">◌</span> Submitting...</> : <><SendIcon className="mr-2 h-5 w-5" />Get Best Quote</>}
          </button>
        </form>
      </div>
    </div>
  </div>
</section>
  );
}
