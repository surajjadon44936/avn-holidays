import { IconBed, IconCar, IconMapPin, IconMountain, IconPalm, IconSun } from "@/components/icons";

const features = [
  { icon: IconSun, title: "Agent hotel rates", desc: "Super Saver Club passes resort pricing to you" },
  { icon: IconBed, title: "Curated stays", desc: "Hand-picked hotels across South India & beyond" },
  { icon: IconCar, title: "Reliable drivers", desc: "Experienced chauffeurs for every terrain" },
  { icon: IconMapPin, title: "Local expertise", desc: "Mysore-based team with decades of knowledge" },
  { icon: IconMountain, title: "Hill & heritage", desc: "Coorg, Ooty, Sikkim, and temple circuits" },
  { icon: IconPalm, title: "Coastal Kerala", desc: "Backwaters, beaches, and Ayurveda retreats" },
];

export function WhyAVN() {
  return (
    <section className="bg-sand py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl bg-white p-6 shadow-warm transition-transform hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ocean/10 text-ocean">
                <Icon size={24} />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-ocean">{title}</h3>
              <p className="mt-2 text-sm text-charcoal-muted">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
