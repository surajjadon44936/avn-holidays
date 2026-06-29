import { primaryPhone, primaryPhoneDisplay } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { IconPhone } from "@/components/icons";

export function CTABand() {
  return (
    <section className="bg-ocean py-16 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center lg:px-8">
        <h2 className="font-display text-3xl font-semibold md:text-4xl">
          Ready to plan your next journey?
        </h2>
        <p className="max-w-xl text-white/80">
          Speak with our Mysore-based team for personalised itineraries, Super Saver Club rates, and hassle-free bookings.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href={`tel:${primaryPhone}`} variant="secondary">
            <IconPhone size={18} />
            Call {primaryPhoneDisplay}
          </Button>
          <Button href="/contact" variant="outline" className="border-white text-white hover:bg-white hover:text-ocean">
            Send an Enquiry
          </Button>
        </div>
      </div>
    </section>
  );
}
