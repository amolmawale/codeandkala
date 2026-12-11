import { CheckCircle2, Palette, Send, Share2 } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Choose Your Design",
    description:
      "Select a digital invitation category, aesthetic style, or website & branding service that fits your vision.",
    icon: Palette,
  },
  {
    number: "02",
    title: "Share Your Details",
    description:
      "Submit your event schedule, photos, brand story, or project goals through our quick enquiry form or WhatsApp.",
    icon: Send,
  },
  {
    number: "03",
    title: "We Create Your Website",
    description:
      "Our designers and developers craft and customise your website with smooth animations, mobile polish, and revisions.",
    icon: CheckCircle2,
  },
  {
    number: "04",
    title: "Receive & Share",
    description:
      "Get your live website link and share it effortlessly with guests, family, or customers across WhatsApp and social media.",
    icon: Share2,
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 lg:py-24 bg-white border-y border-[#242424]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B9684B] font-semibold mb-3">
            Simple, Collaborative Process
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#242424] font-medium">
            How It Works
          </h2>
          <p className="text-[#4A4642] mt-4 leading-relaxed">
            From your first idea to a live, shareable digital experience in four
            effortless steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="group relative rounded-3xl bg-[#F7F3ED] border border-[#242424]/8 p-7 hover:border-[#B9684B]/40 hover:bg-white hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#B9684B]/25 text-[#B9684B] flex items-center justify-center group-hover:bg-[#B9684B] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-serif text-3xl text-[#242424]/20 group-hover:text-[#B9684B]/45 transition-colors">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-[#242424] font-medium mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4A4642] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
