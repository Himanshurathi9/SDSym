"use client";

import { useState, useEffect } from "react";

export default function SDFitnessClub() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [membershipCycle, setMembershipCycle] = useState("monthly");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "What makes S-D FITNESS CLUB different from other gyms?",
      answer:
        "We are not a public gym. S-D FITNESS CLUB is an exclusive sanctuary with strictly limited memberships, state-of-the-art equipment, personalized coaching, and luxury recovery amenities. Our members demand the highest standard of performance.",
    },
    {
      question: "Do you offer trial memberships or day passes?",
      answer:
        "We offer private consultations for prospective members. During this exclusive session, you'll experience our facilities, meet our master trainers, and understand the S-D standard of excellence.",
    },
    {
      question: "What are your operating hours?",
      answer:
        "S-D FITNESS CLUB is open 5:00 AM to 11:00 PM, seven days a week. Obsidian-tier members receive 24/7 access via biometric entry.",
    },
    {
      question: "Do you provide personal training?",
      answer:
        "Elite personal coaching is included with Gold and Obsidian memberships. All our trainers are certified biomechanics experts and performance specialists with proven track records.",
    },
    {
      question: "Is there parking available?",
      answer:
        "Complimentary valet parking is available for all members. Obsidian members have dedicated reserved spaces.",
    },
  ];

  const testimonials = [
    {
      name: "Arjun Mehta",
      role: "CEO & Entrepreneur",
      image:
        "https://ucarecdn.com/245858c5-fdec-4006-bcb1-9a02958e911a/-/format/auto/",
      text: "S-D FITNESS CLUB has completely transformed my approach to fitness. The personalized attention, uncrowded floors, and luxury amenities make every session feel exclusive. This isn't just a gym—it's a lifestyle.",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      role: "Professional Athlete",
      image:
        "https://ucarecdn.com/1e35a53b-bea1-4d1e-9d3e-fda287f9aeba/-/format/auto/",
      text: "The level of expertise here is unmatched. My coach understands biomechanics at a level I've never experienced. The recovery spa is world-class. Worth every rupee.",
      rating: 5,
    },
  ];

  const membershipTiers = [
    {
      name: "SILVER",
      price: membershipCycle === "monthly" ? "₹12,999" : "₹1,39,999",
      cycle: membershipCycle === "monthly" ? "/month" : "/year",
      features: [
        "Access to premium gym floor",
        "Group training sessions",
        "Basic nutrition consultation",
        "Locker room access",
        "Member events access",
      ],
      highlighted: false,
    },
    {
      name: "GOLD",
      price: membershipCycle === "monthly" ? "₹24,999" : "₹2,69,999",
      cycle: membershipCycle === "monthly" ? "/month" : "/year",
      features: [
        "All Silver benefits",
        "4 Personal training sessions/month",
        "Precision nutrition planning",
        "Recovery spa access (2x/week)",
        "Priority class booking",
        "Complimentary guest passes (2/month)",
      ],
      highlighted: false,
    },
    {
      name: "OBSIDIAN",
      price: membershipCycle === "monthly" ? "₹49,999" : "₹5,39,999",
      cycle: membershipCycle === "monthly" ? "/year" : "/year",
      features: [
        "All Gold benefits",
        "Unlimited personal training",
        "Dedicated biomechanics expert",
        "Unlimited recovery spa",
        "24/7 club access",
        "Concierge service",
        "Advanced body analytics",
        "Private training suite access",
        "Complimentary guest passes (unlimited)",
      ],
      highlighted: true,
    },
  ];

  return (
    <div className="bg-[#050505] text-white font-manrope">
      {/* Top Bar */}
      <div className="bg-[#D4AF37] text-black py-2 px-6 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span className="font-medium">VIP Concierge: +91 98765 43210</span>
          <span className="font-medium">Open Daily: 5:00 AM - 11:00 PM</span>
        </div>
      </div>

      {/* Sticky Navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/90 backdrop-blur-xl shadow-lg shadow-[#D4AF37]/10" : "bg-transparent"}`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-oswald font-bold tracking-wider">
            S-D <span className="text-[#D4AF37]">FITNESS CLUB</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#club" className="hover:text-[#D4AF37] transition">
              The Club
            </a>
            <a href="#services" className="hover:text-[#D4AF37] transition">
              Elite Services
            </a>
            <a href="#memberships" className="hover:text-[#D4AF37] transition">
              Memberships
            </a>
            <a href="#coaches" className="hover:text-[#D4AF37] transition">
              Coaches
            </a>
            <a href="#faq" className="hover:text-[#D4AF37] transition">
              FAQ
            </a>
          </div>
          <button className="bg-[#D4AF37] text-black px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-[#C4A137] transition">
            APPLY FOR MEMBERSHIP
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/40 z-10"></div>
        <img
          src="https://ucarecdn.com/67a05f5b-3b70-4f2e-9b13-17f72a50f165/-/format/auto/"
          alt="Elite Gym"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 text-center px-6 max-w-5xl">
          <h1 className="font-oswald text-6xl md:text-8xl font-bold uppercase mb-6 tracking-tight">
            AWAKEN YOUR
            <br />
            <span className="text-[#D4AF37]">POTENTIAL.</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#A0A0A0] mb-12 max-w-3xl mx-auto leading-relaxed">
            An exclusive sanctuary for those who demand the highest standard of
            performance and recovery.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-[#D4AF37] text-black px-8 py-4 rounded-full font-bold text-sm hover:bg-[#C4A137] transition">
              JOIN THE CLUB
            </button>
            <button className="border-2 border-[#D4AF37] text-[#D4AF37] px-8 py-4 rounded-full font-bold text-sm hover:bg-[#D4AF37] hover:text-black transition flex items-center gap-2">
              <span>▶</span> DISCOVER S-D FITNESS
            </button>
          </div>
          <div className="absolute bottom-8 right-8 flex gap-4">
            <div className="bg-black/60 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl px-6 py-3 text-sm">
              ✨ Premium Amenities
            </div>
            <div className="bg-black/60 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl px-6 py-3 text-sm">
              🏆 Certified Experts
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Banner */}
      <div className="bg-[#D4AF37] py-4 overflow-hidden">
        <div className="whitespace-nowrap animate-marquee text-black font-oswald text-xl font-bold tracking-widest">
          ⭐ THE CHOICE OF ELITE ATHLETES AND PROFESSIONALS ⭐ THE CHOICE OF
          ELITE ATHLETES AND PROFESSIONALS ⭐ THE CHOICE OF ELITE ATHLETES AND
          PROFESSIONALS ⭐
        </div>
      </div>

      {/* About / The Sanctuary */}
      <section id="club" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-oswald text-5xl md:text-6xl font-bold text-center mb-4 uppercase">
            NOT JUST A GYM.{" "}
            <span className="text-[#D4AF37]">AN EXCLUSIVE SANCTUARY.</span>
          </h2>
          <p className="text-[#A0A0A0] text-center max-w-3xl mx-auto mb-16 text-lg">
            Since 2017, S-D FITNESS CLUB has redefined elite fitness with
            uncompromising standards.
          </p>

          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-[#121212] border border-[#2A271D] rounded-2xl p-8 text-center">
              <div className="text-5xl font-oswald font-bold text-[#D4AF37] mb-2">
                100+
              </div>
              <div className="text-[#A0A0A0]">State-of-the-Art Equipment</div>
            </div>
            <div className="bg-[#121212] border border-[#2A271D] rounded-2xl p-8 text-center">
              <div className="text-5xl font-oswald font-bold text-[#D4AF37] mb-2">
                Limited
              </div>
              <div className="text-[#A0A0A0]">Exclusive Memberships</div>
            </div>
            <div className="bg-[#121212] border border-[#2A271D] rounded-2xl p-8 text-center">
              <div className="text-5xl font-oswald font-bold text-[#D4AF37] mb-2">
                360°
              </div>
              <div className="text-[#A0A0A0]">Wellness Ecosystem</div>
            </div>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="relative overflow-hidden rounded-2xl border border-[#2A271D] h-80 lg:col-span-2">
              <img
                src="https://ucarecdn.com/ae554cd3-4b7d-460f-a6e1-71e6806f8c93/-/format/auto/"
                alt="Gym Floor"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm border border-[#D4AF37]/30 rounded-full px-4 py-2 text-sm">
                🔥 Premium Floor
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-[#2A271D] h-80">
              <img
                src="https://ucarecdn.com/00e40acb-c645-4735-bc10-a0ce425c378c/-/format/auto/"
                alt="Equipment"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm border border-[#D4AF37]/30 rounded-full px-4 py-2 text-sm">
                ✨ Elite Equipment
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-[#2A271D] h-80">
              <img
                src="https://ucarecdn.com/426dc367-58d0-4d85-a7fe-7af8bd4c0697/-/format/auto/"
                alt="Cardio"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-[#2A271D] h-80 lg:col-span-2">
              <img
                src="https://ucarecdn.com/3373340d-4b03-41ed-b8a9-943b6807283e/-/format/auto/"
                alt="Training Area"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm border border-[#D4AF37]/30 rounded-full px-4 py-2 text-sm">
                💪 Performance Zone
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services - Sticky Split */}
      <section id="services" className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-oswald text-5xl md:text-6xl font-bold mb-6 uppercase">
              A NEW STANDARD OF{" "}
              <span className="text-[#D4AF37]">TRAINING.</span>
            </h2>
            <p className="text-[#A0A0A0] text-lg mb-8 leading-relaxed">
              Our elite services are designed for those who refuse to settle.
              Every program is personalized, every session is transformative,
              and every result is guaranteed.
            </p>
            <button className="border-2 border-[#D4AF37] text-[#D4AF37] px-8 py-4 rounded-full font-bold text-sm hover:bg-[#D4AF37] hover:text-black transition">
              EXPLORE MEMBERSHIPS
            </button>
          </div>
          <div className="space-y-12">
            {[
              {
                num: "01",
                title: "Elite Personal Coaching",
                desc: "One-on-one guidance from certified biomechanics experts who understand your unique physiology.",
              },
              {
                num: "02",
                title: "Precision Nutrition",
                desc: "Bespoke meal plans engineered for optimal performance, recovery, and body composition.",
              },
              {
                num: "03",
                title: "High-Performance Conditioning",
                desc: "Advanced training protocols used by professional athletes to maximize strength and endurance.",
              },
              {
                num: "04",
                title: "Luxury Recovery Spa",
                desc: "Cryotherapy, massage therapy, and infrared sauna to accelerate recovery and reduce inflammation.",
              },
            ].map((service, i) => (
              <div
                key={i}
                className="relative bg-[#121212] border border-[#2A271D] rounded-2xl p-8 hover:border-[#D4AF37]/50 transition-all group"
              >
                <div className="absolute -top-4 -left-4 text-8xl font-oswald font-bold text-[#D4AF37]/10 group-hover:text-[#D4AF37]/20 transition">
                  {service.num}
                </div>
                <h3 className="font-oswald text-2xl font-bold mb-3 relative z-10">
                  {service.title}
                </h3>
                <p className="text-[#A0A0A0] relative z-10">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaches */}
      <section id="coaches" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-oswald text-5xl md:text-6xl font-bold text-center mb-6 uppercase">
            GUIDED BY <span className="text-[#D4AF37]">THE BEST.</span>
          </h2>
          <div className="flex justify-center gap-4 mb-16 flex-wrap">
            <div className="border border-[#D4AF37] rounded-full px-6 py-2 text-sm">
              Master Trainers
            </div>
            <div className="border border-[#D4AF37] rounded-full px-6 py-2 text-sm">
              Biomechanic Experts
            </div>
            <div className="border border-[#D4AF37] rounded-full px-6 py-2 text-sm">
              Elite Mindset Coaches
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Coach Rajesh Kumar",
                specialty: "Strength & Conditioning",
                img: "https://ucarecdn.com/ce36368f-4c4a-46f2-a9c5-b6ed531d559d/-/format/auto/",
              },
              {
                name: "Coach Ananya Singh",
                specialty: "Nutrition & Wellness",
                img: "https://ucarecdn.com/5c76303b-adee-447f-8541-298c479a075d/-/format/auto/",
              },
              {
                name: "Coach Vikram Patel",
                specialty: "Athletic Performance",
                img: "https://ucarecdn.com/24240633-80f1-453f-b572-c90c5bbafea8/-/format/auto/",
              },
            ].map((coach, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-[#2A271D] h-96 cursor-pointer"
              >
                <img
                  src={coach.img}
                  alt={coach.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="h-1 w-16 bg-[#D4AF37] mb-3"></div>
                  <h3 className="font-oswald text-2xl font-bold">
                    {coach.name}
                  </h3>
                  <p className="text-[#D4AF37] text-sm">{coach.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-oswald text-5xl md:text-6xl font-bold text-center mb-16 uppercase">
            ELEVATE YOUR <span className="text-[#D4AF37]">STANDARD.</span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://ucarecdn.com/37c66937-833c-4205-8cbc-f29831a12e28/-/format/auto/"
                alt="Premium Space"
                className="rounded-2xl border border-[#2A271D]"
              />
            </div>
            <div className="space-y-8">
              {[
                {
                  title: "Uncrowded Floors",
                  desc: "Limited memberships ensure you never wait for equipment. Train in peace.",
                },
                {
                  title: "Concierge Service",
                  desc: "From valet parking to towel service, we handle the details so you can focus on performance.",
                },
                {
                  title: "Bespoke Plans",
                  desc: "Every program is tailored to your unique goals, body type, and lifestyle.",
                },
                {
                  title: "Advanced Analytics",
                  desc: "Track your progress with cutting-edge body composition and performance metrics.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center flex-shrink-0 text-black font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-oswald text-xl font-bold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[#A0A0A0]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-oswald text-5xl md:text-6xl font-bold text-center mb-16 uppercase">
            YOUR JOURNEY <span className="text-[#D4AF37]">BEGINS HERE.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                title: "Private Consultation",
                desc: "Schedule a one-on-one tour and assessment with our team.",
              },
              {
                num: "02",
                title: "In-Depth Assessment",
                desc: "We analyze your goals, fitness level, and create your roadmap.",
              },
              {
                num: "03",
                title: "Tailored Protocol",
                desc: "Begin your transformation with a personalized training and nutrition plan.",
              },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="text-7xl font-oswald font-bold text-[#D4AF37] mb-4">
                  {step.num}
                </div>
                <h3 className="font-oswald text-2xl font-bold mb-3">
                  {step.title}
                </h3>
                <p className="text-[#A0A0A0]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Tiers */}
      <section id="memberships" className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-oswald text-5xl md:text-6xl font-bold text-center mb-8 uppercase">
            CHOOSE YOUR <span className="text-[#D4AF37]">MEMBERSHIP.</span>
          </h2>

          {/* Toggle */}
          <div className="flex justify-center mb-16">
            <div className="bg-[#121212] border border-[#2A271D] rounded-full p-1 flex">
              <button
                onClick={() => setMembershipCycle("monthly")}
                className={`px-6 py-2 rounded-full font-semibold text-sm transition ${membershipCycle === "monthly" ? "bg-[#D4AF37] text-black" : "text-[#A0A0A0]"}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setMembershipCycle("annual")}
                className={`px-6 py-2 rounded-full font-semibold text-sm transition ${membershipCycle === "annual" ? "bg-[#D4AF37] text-black" : "text-[#A0A0A0]"}`}
              >
                Annual (Perks Included)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {membershipTiers.map((tier, i) => (
              <div
                key={i}
                className={`relative rounded-2xl p-8 transition-all ${
                  tier.highlighted
                    ? "bg-[#1A1A1A] border-2 border-[#D4AF37] scale-105 shadow-2xl shadow-[#D4AF37]/20"
                    : "bg-[#121212] border border-[#2A271D] hover:border-[#D4AF37]/50"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#D4AF37] text-black px-4 py-1 rounded-full text-xs font-bold">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="font-oswald text-3xl font-bold mb-2">
                  {tier.name}
                </h3>
                <div className="mb-6">
                  <span className="text-5xl font-oswald font-bold text-[#D4AF37]">
                    {tier.price}
                  </span>
                  <span className="text-[#A0A0A0]">{tier.cycle}</span>
                </div>
                <button
                  className={`w-full py-3 rounded-full font-bold mb-8 transition ${
                    tier.highlighted
                      ? "bg-[#D4AF37] text-black hover:bg-[#C4A137]"
                      : "border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black"
                  }`}
                >
                  SELECT {tier.name}
                </button>
                <ul className="space-y-3">
                  {tier.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm">
                      <span className="text-[#D4AF37] mt-0.5">✓</span>
                      <span className="text-[#A0A0A0]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-oswald text-5xl md:text-6xl font-bold text-center mb-16 uppercase">
            REDEFINING THE{" "}
            <span className="text-[#D4AF37]">FITNESS EXPERIENCE.</span>
          </h2>

          <div className="relative bg-[#121212] border border-[#2A271D] rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[testimonialIndex].rating)].map(
                    (_, i) => (
                      <span key={i} className="text-[#D4AF37] text-2xl">
                        ★
                      </span>
                    ),
                  )}
                </div>
                <p className="text-xl text-[#A0A0A0] mb-6 italic leading-relaxed">
                  "{testimonials[testimonialIndex].text}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[testimonialIndex].image}
                    alt={testimonials[testimonialIndex].name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#D4AF37]"
                  />
                  <div>
                    <div className="font-bold">
                      {testimonials[testimonialIndex].name}
                    </div>
                    <div className="text-sm text-[#D4AF37]">
                      {testimonials[testimonialIndex].role}
                    </div>
                  </div>
                </div>
              </div>
              <div className="hidden md:block">
                <img
                  src="https://ucarecdn.com/43a058b1-12b5-47c5-aed5-ea586df6692a/-/format/auto/"
                  alt="Gym"
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={() =>
                  setTestimonialIndex(
                    testimonialIndex === 0
                      ? testimonials.length - 1
                      : testimonialIndex - 1,
                  )
                }
                className="w-12 h-12 rounded-full border border-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition"
              >
                ←
              </button>
              <button
                onClick={() =>
                  setTestimonialIndex(
                    (testimonialIndex + 1) % testimonials.length,
                  )
                }
                className="w-12 h-12 rounded-full border border-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-oswald text-5xl md:text-6xl font-bold text-center mb-16 uppercase">
            FREQUENTLY ASKED <span className="text-[#D4AF37]">QUESTIONS.</span>
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-[#121212] border border-[#2A271D] rounded-2xl overflow-hidden hover:border-[#D4AF37]/50 transition"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full p-6 flex justify-between items-center text-left"
                >
                  <span className="font-bold text-lg pr-4">{faq.question}</span>
                  <span
                    className={`text-[#D4AF37] text-2xl transition-transform ${activeFaq === i ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${activeFaq === i ? "max-h-96" : "max-h-0"}`}
                >
                  <p className="px-6 pb-6 text-[#A0A0A0] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Form */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-oswald text-4xl font-bold mb-8 uppercase">
              PRIVATE <span className="text-[#D4AF37]">INQUIRIES</span>
            </h2>
            <div className="space-y-6 text-[#A0A0A0]">
              <div>
                <div className="font-bold text-white mb-1">Address</div>
                <div>S-D FITNESS CLUB, Sector 15, Gurugram, Haryana 122001</div>
              </div>
              <div>
                <div className="font-bold text-white mb-1">VIP Phone Line</div>
                <div>+91 98765 43210</div>
              </div>
              <div>
                <div className="font-bold text-white mb-1">WhatsApp</div>
                <div>+91 98765 43210</div>
              </div>
              <div>
                <div className="font-bold text-white mb-1">Follow Us</div>
                <div className="flex gap-4 mt-2">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition"
                  >
                    IG
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition"
                  >
                    FB
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition"
                  >
                    YT
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-[#1A1A1A] border border-[#2A271D] rounded-xl px-6 py-4 focus:outline-none focus:border-[#D4AF37] transition"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-[#1A1A1A] border border-[#2A271D] rounded-xl px-6 py-4 focus:outline-none focus:border-[#D4AF37] transition"
              />
              <input
                type="tel"
                placeholder="Mobile Number"
                className="w-full bg-[#1A1A1A] border border-[#2A271D] rounded-xl px-6 py-4 focus:outline-none focus:border-[#D4AF37] transition"
              />
              <select className="w-full bg-[#1A1A1A] border border-[#2A271D] rounded-xl px-6 py-4 focus:outline-none focus:border-[#D4AF37] transition text-[#A0A0A0]">
                <option>Membership Inquiry</option>
                <option>Personal Training</option>
                <option>Corporate Wellness</option>
                <option>Other</option>
              </select>
              <textarea
                placeholder="Your Message"
                rows="4"
                className="w-full bg-[#1A1A1A] border border-[#2A271D] rounded-xl px-6 py-4 focus:outline-none focus:border-[#D4AF37] transition"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-[#D4AF37] text-black py-4 rounded-xl font-bold hover:bg-[#C4A137] transition"
              >
                SEND INQUIRY
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* App Banner */}
      <section className="py-16 px-6 bg-gradient-to-r from-[#1A1A1A] to-[#0A0A0A] border-y border-[#2A271D]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-oswald text-4xl font-bold mb-4 uppercase">
              DOWNLOAD THE{" "}
              <span className="text-[#D4AF37]">S-D FITNESS APP</span>
            </h2>
            <p className="text-[#A0A0A0] mb-6">
              Track workouts, book classes, and monitor your progress on the go.
            </p>
            <div className="flex gap-4">
              <button className="bg-black border border-[#D4AF37] px-6 py-3 rounded-xl font-semibold hover:bg-[#D4AF37] hover:text-black transition">
                Google Play
              </button>
              <button className="bg-black border border-[#D4AF37] px-6 py-3 rounded-xl font-semibold hover:bg-[#D4AF37] hover:text-black transition">
                App Store
              </button>
            </div>
          </div>
          <div className="w-64">
            <img
              src="https://ucarecdn.com/26013bab-7a6c-4698-85ed-01565c70f3c4/-/format/auto/"
              alt="App Mockup"
              className="rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-black border-t border-[#2A271D]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="font-oswald text-2xl font-bold mb-4">
                S-D <span className="text-[#D4AF37]">FITNESS CLUB</span>
              </div>
              <p className="text-sm text-[#A0A0A0]">
                An exclusive sanctuary for elite performance.
              </p>
            </div>
            <div>
              <div className="font-bold mb-4">Quick Links</div>
              <div className="space-y-2 text-sm text-[#A0A0A0]">
                <div>
                  <a href="#" className="hover:text-[#D4AF37] transition">
                    About Us
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-[#D4AF37] transition">
                    Memberships
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-[#D4AF37] transition">
                    Coaches
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-[#D4AF37] transition">
                    Contact
                  </a>
                </div>
              </div>
            </div>
            <div>
              <div className="font-bold mb-4">Legal</div>
              <div className="space-y-2 text-sm text-[#A0A0A0]">
                <div>
                  <a href="#" className="hover:text-[#D4AF37] transition">
                    Privacy Policy
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-[#D4AF37] transition">
                    Terms of Service
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-[#D4AF37] transition">
                    Refund Policy
                  </a>
                </div>
              </div>
            </div>
            <div>
              <div className="font-bold mb-4">Hours</div>
              <div className="text-sm text-[#A0A0A0]">
                Monday - Sunday
                <br />
                5:00 AM - 11:00 PM
                <br />
                <span className="text-[#D4AF37]">
                  24/7 for Obsidian Members
                </span>
              </div>
            </div>
          </div>
          <div className="border-t border-[#2A271D] pt-8 text-center text-sm text-[#A0A0A0]">
            © 2026 S-D FITNESS CLUB. All Rights Reserved. Established 2017.
          </div>
        </div>
      </footer>

      {/* CSS Animations */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap');
        
        * {
          scroll-behavior: smooth;
        }
        
        .font-oswald {
          font-family: 'Oswald', sans-serif;
        }
        
        .font-manrope {
          font-family: 'Manrope', sans-serif;
        }
        
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        .animate-marquee {
          animation: marquee 30s linear infinite;
          display: inline-block;
          padding-left: 100%;
        }
      `}</style>
    </div>
  );
}
