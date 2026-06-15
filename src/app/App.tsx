import React, { useState, useEffect, useRef } from "react";
import {
  Heart, Users, MapPin, Leaf, BookOpen, Sparkles, TreePine, Hammer,
  Mail, Phone, Globe, ChevronRight, Star, Quote, Camera, ArrowRight,
  CheckCircle2, RefreshCw, TrendingUp, Calendar,
  Award, Zap, Target, BarChart3, MessageCircle, Instagram, Twitter,
  Facebook, Youtube, ExternalLink,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────
type IconComponent = React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;

// ─── Utility hooks ────────────────────────────────────────────────────────────
function useCountUp(target: number, duration: number, start: boolean): number {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, start]);
  return count;
}

function useInView(threshold: number): { ref: React.RefObject<HTMLDivElement>; inView: boolean } {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    const el = ref.current;
    if (el) obs.observe(el);
    return () => { if (el) obs.unobserve(el); obs.disconnect(); };
  }, [threshold]);
  return { ref, inView };
}

// ─── Design tokens ───────────────────────────────────────────────────────────
const PURPLE = "#6C5CE7";
const BLUE   = "#00C6FF";
const ORANGE = "#FF7A18";
const GREEN  = "#00FFB2";
const PINK   = "#FF4D8D";
const BG     = "#08011a";

// ─── Static data (no JSX) ────────────────────────────────────────────────────
const PROJECT_DATA: Array<{
  name: string; subtitle: string; Icon: IconComponent;
  color: string; badge: string; img: string; desc: string;
}> = [
  { name: "Project Seva", subtitle: "Food & Clothing Distribution", Icon: Heart, color: ORANGE, badge: "Community", img: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=400&h=260&fit=crop&auto=format", desc: "Distributing food, clothing and essentials to underprivileged families across Chhattisgarh." },
  { name: "Project Bachpanshala", subtitle: "Education for Underprivileged Children", Icon: BookOpen, color: BLUE, badge: "Education", img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=260&fit=crop&auto=format", desc: "Providing quality education and learning materials to children who lack access to schools." },
  { name: "Project Jeev", subtitle: "Animal Welfare & Rescue", Icon: Leaf, color: GREEN, badge: "Animal Welfare", img: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=260&fit=crop&auto=format", desc: "Rescuing, rehabilitating and rehoming injured and abandoned animals across India." },
  { name: "Project Udaan", subtitle: "Women Empowerment", Icon: Sparkles, color: PINK, badge: "Empowerment", img: "https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?w=400&h=260&fit=crop&auto=format", desc: "Skill training, legal support and entrepreneurship programs for women across rural India." },
  { name: "Project Prakriti", subtitle: "Environmental Sustainability", Icon: TreePine, color: GREEN, badge: "Environment", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=260&fit=crop&auto=format", desc: "Tree plantation drives, waste management campaigns and environmental awareness programs." },
  { name: "Project Vikas", subtitle: "Skill Development Programs", Icon: Hammer, color: PURPLE, badge: "Skills", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=260&fit=crop&auto=format", desc: "Vocational training and skill development for youth to improve employment prospects." },
];

const EVENT_DATA: Array<{
  title: string; date: string; type: string;
  img: string; color: string; desc: string;
}> = [
  { title: "World Water Day 2025", date: "March 22, 2025", type: "Campaign", img: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=500&h=300&fit=crop&auto=format", color: BLUE, desc: "Raising awareness about clean water access and organizing community conservation drives." },
  { title: "International Day of Happiness", date: "March 20, 2025", type: "Event", img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&h=300&fit=crop&auto=format", color: ORANGE, desc: "Spreading joy through community celebrations and mental wellness workshops." },
  { title: "Women & Girls in Science Day", date: "February 11, 2025", type: "Awareness", img: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=500&h=300&fit=crop&auto=format", color: PINK, desc: "Inspiring the next generation of women scientists through workshops and mentorship." },
];

const TESTIMONIAL_DATA: Array<{
  name: string; role: string; img: string; quote: string; color: string;
}> = [
  { name: "Priya Sharma", role: "Volunteer, Bilaspur", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format", quote: "InAmigos Foundation changed my perspective on community service. The team's dedication is truly inspiring. Every weekend visit to Bachpanshala fills my heart.", color: PURPLE },
  { name: "Rajan Verma", role: "Beneficiary, Sipat", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format", quote: "Project Seva helped my family during the hardest times. The food and clothing support was a lifeline. These volunteers are true angels in disguise.", color: BLUE },
  { name: "Meena Patel", role: "Donor, Raipur", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&auto=format", quote: "Transparent impact reports and regular updates make me confident my donations are making a real difference. A truly trustworthy organization.", color: GREEN },
  { name: "Arjun Mishra", role: "Corporate Partner", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&auto=format", quote: "Our CSR partnership with InAmigos has been incredibly meaningful. Their professionalism and impact data made board approval a breeze.", color: ORANGE },
];

const GALLERY_DATA: Array<{
  src: string; alt: string; label: string; tall: boolean;
}> = [
  { src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=400&h=300&fit=crop&auto=format", alt: "Food distribution camp", label: "Volunteer Activities", tall: true },
  { src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=200&fit=crop&auto=format", alt: "Children education program", label: "Education Programs", tall: false },
  { src: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=400&h=200&fit=crop&auto=format", alt: "Community outreach", label: "Community Outreach", tall: false },
  { src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop&auto=format", alt: "Environmental campaign", label: "Environmental Campaigns", tall: true },
  { src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=200&fit=crop&auto=format", alt: "Volunteer team", label: "Team Building", tall: false },
  { src: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=200&fit=crop&auto=format", alt: "Animal rescue", label: "Animal Welfare", tall: false },
];

const IMPROVEMENT_DATA: Array<{
  Icon: IconComponent; title: string; desc: string; color: string; status: string;
}> = [
  { Icon: TrendingUp, title: "Donation Progress Tracker", desc: "Real-time fundraising updates with animated progress bars per campaign.", color: GREEN, status: "Priority" },
  { Icon: Users, title: "Volunteer Dashboard", desc: "Personal profile, hours tracker, and achievement badges for each volunteer.", color: BLUE, status: "High" },
  { Icon: BarChart3, title: "Monthly Impact Reports", desc: "Automated PDF reports sent to donors showcasing monthly outcomes.", color: PURPLE, status: "High" },
  { Icon: Award, title: "CSR Partnership Portal", desc: "Dedicated portal for corporate partners with compliance documentation.", color: ORANGE, status: "Medium" },
  { Icon: Calendar, title: "Event Registration System", desc: "Online registration, reminders, and QR-code check-ins for all events.", color: GREEN, status: "High" },
  { Icon: MessageCircle, title: "Success Stories Section", desc: "Video and blog-style storytelling from beneficiaries and volunteers.", color: PINK, status: "Medium" },
  { Icon: Zap, title: "Real-Time Fundraising", desc: "Live donation ticker and goal thermometer visible on homepage.", color: BLUE, status: "Priority" },
  { Icon: MapPin, title: "Interactive Project Map", desc: "India map showing all active projects and beneficiary locations.", color: PURPLE, status: "Future" },
];

const STATUS_COLORS: Record<string, string> = {
  Priority: GREEN, High: BLUE, Medium: ORANGE, Future: "#a89ec8",
};

// ─── Shared style objects ─────────────────────────────────────────────────────
const glassStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 20,
};

const glassStrongStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.09)",
  backdropFilter: "blur(28px)",
  WebkitBackdropFilter: "blur(28px)",
  border: "1px solid rgba(255,255,255,0.18)",
  borderRadius: 24,
};

// ─── Shared components ────────────────────────────────────────────────────────
function Orb({ color, size, top, left, opacity = 0.25 }: {
  color: string; size: number; top: string; left: string; opacity?: number;
}) {
  return (
    <div style={{
      position: "absolute", top, left,
      width: size, height: size,
      background: color,
      borderRadius: "50%",
      filter: `blur(${size * 0.6}px)`,
      opacity,
      pointerEvents: "none",
      zIndex: 0,
    }} />
  );
}

function SectionLabel({ children, color = PURPLE }: { children: string; color?: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
      <span style={{
        background: `${color}22`, border: `1px solid ${color}55`, color,
        fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600,
        letterSpacing: "0.12em", padding: "6px 18px", borderRadius: 100,
        textTransform: "uppercase",
      }}>
        {children}
      </span>
    </div>
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 56 }}>
      <h2 style={{
        fontFamily: "Poppins, sans-serif",
        fontSize: "clamp(2rem, 4vw, 2.8rem)",
        fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: 16,
      }}>{title}</h2>
      {subtitle && (
        <p style={{
          fontFamily: "Inter, sans-serif", fontSize: 17, color: "#a89ec8",
          maxWidth: 600, margin: "0 auto", lineHeight: 1.7,
        }}>{subtitle}</p>
      )}
    </div>
  );
}

function FeatureNote({ children, color = BLUE }: { children: string; color?: string }) {
  return (
    <div style={{
      background: `${color}12`, border: `1px solid ${color}30`,
      borderRadius: 12, padding: "12px 18px", marginTop: 20,
    }}>
      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color, lineHeight: 1.6, fontStyle: "italic", margin: 0 }}>
        {children}
      </p>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
      <polygon points="10,8 16,12 10,16" fill="currentColor" />
    </svg>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
function Nav() {
  const navLinks = ["Hero", "Donate", "Volunteer", "Impact", "Projects", "Events"];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(8,1,26,0.88)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(255,255,255,0.10)",
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto", padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 68,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36,
            background: `linear-gradient(135deg, ${PURPLE}, ${BLUE})`,
            borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Heart size={18} color="#fff" fill="#fff" />
          </div>
          <div>
            <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 15, color: "#fff", lineHeight: 1 }}>InAmigos</div>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: GREEN, letterSpacing: "0.08em", textTransform: "uppercase" }}>Foundation</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {navLinks.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#a89ec8", padding: "6px 12px", borderRadius: 8, textDecoration: "none" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.color = "#a89ec8")}
            >{l}</a>
          ))}
        </div>
        <button style={{
          background: `linear-gradient(135deg, ${PURPLE}, ${BLUE})`,
          border: "none", borderRadius: 12, padding: "10px 22px",
          color: "#fff", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 14,
          cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
        }}>
          <Heart size={14} fill="#fff" /> Donate Now
        </button>
      </div>
    </nav>
  );
}

// ─── SECTION 1 – HERO ────────────────────────────────────────────────────────
function Hero() {
  const heroStats = [
    { n: "50K+", l: "Beneficiaries" },
    { n: "200+", l: "Volunteers" },
    { n: "28", l: "States" },
  ];
  return (
    <section id="hero" style={{
      position: "relative", minHeight: "100vh",
      display: "flex", alignItems: "center",
      overflow: "hidden", paddingTop: 100,
    }}>
      <Orb color={PURPLE} size={600} top="-10%" left="-15%" opacity={0.3} />
      <Orb color={BLUE} size={500} top="30%" left="60%" opacity={0.2} />
      <Orb color={ORANGE} size={300} top="70%" left="10%" opacity={0.18} />
      <Orb color={GREEN} size={250} top="10%" left="75%" opacity={0.15} />

      <div style={{
        maxWidth: 1280, margin: "0 auto", padding: "80px 24px",
        position: "relative", zIndex: 1,
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center",
      }}>
        <div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: `${GREEN}18`, border: `1px solid ${GREEN}40`,
            borderRadius: 100, padding: "8px 18px", marginBottom: 28,
          }}>
            <Sparkles size={14} color={GREEN} />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: GREEN, fontWeight: 600, letterSpacing: "0.06em" }}>
              Website Feature Proposal 2025
            </span>
          </div>
          <h1 style={{
            fontFamily: "Poppins, sans-serif",
            fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
            fontWeight: 900, color: "#fff", lineHeight: 1.15, marginBottom: 24,
          }}>
            Creating Impact Through{" "}
            <span style={{
              background: `linear-gradient(135deg, ${PURPLE}, ${BLUE})`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>Technology</span>{" "}
            &amp; Community
          </h1>
          <p style={{
            fontFamily: "Inter, sans-serif", fontSize: 17, color: "#a89ec8",
            lineHeight: 1.75, marginBottom: 36, maxWidth: 500,
          }}>
            Explore the features that can help InAmigos Foundation improve outreach,
            fundraising, volunteer management, and impact visibility.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <button style={{
              background: `linear-gradient(135deg, ${PURPLE}, ${BLUE})`,
              border: "none", borderRadius: 16, padding: "16px 32px",
              color: "#fff", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 16,
              cursor: "pointer", display: "flex", alignItems: "center", gap: 10,
              boxShadow: `0 12px 40px ${PURPLE}50`,
            }}>
              <Heart size={18} fill="#fff" /> Explore Features <ArrowRight size={18} />
            </button>
            <button style={{
              background: "transparent", border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 16, padding: "16px 32px", color: "#fff",
              fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 16,
              cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
            }}>
              <PlayIcon /> Watch Story
            </button>
          </div>
          <div style={{ display: "flex", gap: 32, marginTop: 48 }}>
            {heroStats.map(s => (
              <div key={s.l}>
                <div style={{ fontFamily: "Poppins, sans-serif", fontSize: 26, fontWeight: 800, color: "#fff" }}>{s.n}</div>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#a89ec8" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          position: "relative",
          display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr",
          gap: 12, height: 520,
        }}>
          <div style={{ gridColumn: "1 / 2", gridRow: "1 / 3", borderRadius: 24, overflow: "hidden", position: "relative" }}>
            <img src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=400&h=600&fit=crop&auto=format" alt="Volunteers serving community" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${PURPLE}80, transparent)` }} />
          </div>
          <div style={{ borderRadius: 24, overflow: "hidden", position: "relative" }}>
            <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=280&fit=crop&auto=format" alt="Children education" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${BLUE}60, transparent)` }} />
          </div>
          <div style={{ borderRadius: 24, overflow: "hidden", position: "relative" }}>
            <img src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=400&h=280&fit=crop&auto=format" alt="Environmental campaign" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${GREEN}50, transparent)` }} />
          </div>
          <div style={{
            position: "absolute", bottom: -20, left: "50%", transform: "translateX(-50%)",
            ...glassStyle, padding: "14px 24px",
            display: "flex", alignItems: "center", gap: 12, whiteSpace: "nowrap",
          }}>
            <div style={{ width: 40, height: 40, background: `linear-gradient(135deg, ${ORANGE}, ${PINK})`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <TrendingUp size={20} color="#fff" />
            </div>
            <div>
              <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 14, color: "#fff" }}>6 Active Projects</div>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#a89ec8" }}>Across India</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, textAlign: "center",
        padding: "20px 24px", background: "linear-gradient(to top, rgba(8,1,26,1), transparent)",
      }}>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#a89ec8" }}>
          "Proposed Features for InAmigos Foundation Website" — Enhancing engagement, transparency, fundraising &amp; community participation.
        </p>
      </div>
    </section>
  );
}

// ─── SECTION 2 – DONATION ────────────────────────────────────────────────────
function DonationSection() {
  const [amount, setAmount] = useState(500);
  const [recurring, setRecurring] = useState(false);
  const progress = 67;
  const quickAmounts = [250, 500, 1000, 2500, 5000];

  const miniProjects = [
    { title: "Project Seva", raised: "85,000", goal: "1,50,000", pct: 57, color: PURPLE },
    { title: "Project Bachpanshala", raised: "1,20,000", goal: "2,00,000", pct: 60, color: BLUE },
    { title: "Project Prakriti", raised: "62,000", goal: "80,000", pct: 77, color: GREEN },
  ];

  return (
    <section id="donate" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      <Orb color={ORANGE} size={400} top="0%" left="80%" opacity={0.15} />
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionLabel color={ORANGE}>Smart Donation System</SectionLabel>
        <SectionHeading title="Give With Confidence" subtitle="Transparent and easy donation experiences increase donor trust and contributions." />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
          <div style={{ ...glassStrongStyle, padding: 40 }}>
            <h3 style={{ fontFamily: "Poppins, sans-serif", fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 8 }}>Make a Donation</h3>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#a89ec8", marginBottom: 28 }}>100% of your donation goes to the cause</p>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
              {quickAmounts.map(q => (
                <button key={q} onClick={() => setAmount(q)} style={{
                  background: amount === q ? `linear-gradient(135deg, ${PURPLE}, ${BLUE})` : "rgba(255,255,255,0.08)",
                  border: amount === q ? "none" : "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 12, padding: "10px 18px", color: "#fff",
                  fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 14,
                  cursor: "pointer", transition: "all 0.2s",
                  boxShadow: amount === q ? `0 6px 24px ${PURPLE}40` : "none",
                }}>
                  &#x20B9;{q.toLocaleString()}
                </button>
              ))}
            </div>

            <input
              type="number"
              value={amount}
              onChange={e => setAmount(Number(e.target.value))}
              style={{
                width: "100%", background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)", borderRadius: 14,
                padding: "14px 18px", color: "#fff",
                fontFamily: "Inter, sans-serif", fontSize: 18, fontWeight: 700,
                marginBottom: 20, outline: "none", boxSizing: "border-box",
              }}
            />

            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              background: "rgba(255,255,255,0.04)", borderRadius: 14, padding: "14px 18px", marginBottom: 24,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <RefreshCw size={16} color={BLUE} />
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#fff" }}>Monthly Recurring Donation</span>
              </div>
              <div onClick={() => setRecurring(!recurring)} style={{
                width: 48, height: 26,
                background: recurring ? PURPLE : "rgba(255,255,255,0.15)",
                borderRadius: 100, cursor: "pointer", transition: "background 0.3s", position: "relative",
              }}>
                <div style={{
                  position: "absolute", top: 3, left: recurring ? 24 : 3,
                  width: 20, height: 20, background: "#fff", borderRadius: "50%", transition: "left 0.3s",
                }} />
              </div>
            </div>

            <button style={{
              width: "100%", background: `linear-gradient(135deg, ${ORANGE}, ${PINK})`,
              border: "none", borderRadius: 16, padding: "18px", color: "#fff",
              fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 18,
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              boxShadow: `0 12px 40px ${ORANGE}40`, marginBottom: 20,
            }}>
              <Heart size={20} fill="#fff" />
              Donate &#x20B9;{amount.toLocaleString()}{recurring ? " / month" : ""}
            </button>

            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              {(["SSL Secure 🔒", "80G Tax Exempt ✅", "FCRA Registered 🏆"] as const).map(label => (
                <div key={label} style={{
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 8, padding: "6px 12px",
                }}>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#a89ec8" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ ...glassStyle, padding: 32, marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h4 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 16, color: "#fff", margin: 0 }}>Current Campaign Goal</h4>
                <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 20, color: GREEN }}>{progress}%</span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 100, height: 10, marginBottom: 12, overflow: "hidden" }}>
                <div style={{
                  background: `linear-gradient(90deg, ${PURPLE}, ${BLUE})`,
                  height: "100%", width: `${progress}%`, borderRadius: 100,
                  boxShadow: `0 0 20px ${BLUE}60`,
                }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#a89ec8" }}>&#x20B9;3,35,000 raised</span>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#a89ec8" }}>Goal: &#x20B9;5,00,000</span>
              </div>
            </div>

            {miniProjects.map(p => (
              <div key={p.title} style={{ ...glassStyle, padding: 20, marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 34, height: 34, background: `${p.color}22`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Target size={18} color={p.color} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 13, color: "#fff" }}>{p.title}</div>
                    <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#a89ec8" }}>&#x20B9;{p.raised} of &#x20B9;{p.goal}</div>
                  </div>
                  <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 14, color: p.color }}>{p.pct}%</span>
                </div>
                <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 100, height: 6, overflow: "hidden" }}>
                  <div style={{ background: p.color, height: "100%", width: `${p.pct}%`, borderRadius: 100, boxShadow: `0 0 12px ${p.color}80` }} />
                </div>
              </div>
            ))}

            <FeatureNote color={BLUE}>Transparent and easy donation experiences increase donor trust and contributions.</FeatureNote>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 3 – VOLUNTEER ────────────────────────────────────────────────────
function VolunteerSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", skill: "" });
  const skills = ["Education", "Medical", "Environmental", "Food Distribution", "Animal Welfare", "Women Empowerment", "Tech", "Fundraising"];
  const volunteerStats = [["200+ Volunteers", "👥"], ["28 States", "🌍"], ["50K+ Helped", "❤️"]];

  return (
    <section id="volunteer" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      <Orb color={GREEN} size={500} top="50%" left="-10%" opacity={0.18} />
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionLabel color={GREEN}>Volunteer Registration Portal</SectionLabel>
        <SectionHeading title="Join Our Change-Makers" subtitle="A dedicated volunteer onboarding system helps build a stronger community network." />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
          <div>
            <img src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=500&fit=crop&auto=format" alt="Volunteers working together" style={{ width: "100%", height: 500, objectFit: "cover", borderRadius: 24, display: "block" }} />
            <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
              {volunteerStats.map(([label, icon]) => (
                <div key={label} style={{ flex: 1, ...glassStyle, padding: 14, textAlign: "center" }}>
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{icon}</div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#a89ec8" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ ...glassStrongStyle, padding: 40 }}>
            <h3 style={{ fontFamily: "Poppins, sans-serif", fontSize: 24, fontWeight: 800, color: "#fff", marginBottom: 8 }}>Become a Volunteer</h3>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#a89ec8", marginBottom: 32 }}>Join thousands making a difference across India</p>

            {(["name", "email", "phone"] as const).map(id => (
              <div key={id} style={{ marginBottom: 20 }}>
                <label style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: "#a89ec8", display: "block", marginBottom: 8 }}>
                  {id === "name" ? "Full Name" : id === "email" ? "Email Address" : "Phone Number"}
                </label>
                <input
                  type={id === "email" ? "email" : id === "phone" ? "tel" : "text"}
                  placeholder={id === "name" ? "Enter your full name" : id === "email" ? "your@email.com" : "+91 XXXXX XXXXX"}
                  value={form[id]}
                  onChange={e => setForm({ ...form, [id]: e.target.value })}
                  style={{
                    width: "100%", background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)", borderRadius: 14,
                    padding: "14px 18px", color: "#fff",
                    fontFamily: "Inter, sans-serif", fontSize: 15, outline: "none",
                    boxSizing: "border-box",
                  }}
                  onFocus={e => (e.target.style.borderColor = GREEN)}
                  onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.12)")}
                />
              </div>
            ))}

            <div style={{ marginBottom: 28 }}>
              <label style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: "#a89ec8", display: "block", marginBottom: 8 }}>Select Your Skill</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {skills.map(s => (
                  <button key={s} onClick={() => setForm({ ...form, skill: s })} style={{
                    background: form.skill === s ? `${GREEN}25` : "rgba(255,255,255,0.05)",
                    border: `1px solid ${form.skill === s ? GREEN : "rgba(255,255,255,0.12)"}`,
                    borderRadius: 100, padding: "7px 14px",
                    color: form.skill === s ? GREEN : "#a89ec8",
                    fontFamily: "Inter, sans-serif", fontSize: 12, cursor: "pointer",
                  }}>{s}</button>
                ))}
              </div>
            </div>

            <button style={{
              width: "100%", background: `linear-gradient(135deg, ${GREEN}, ${BLUE})`,
              border: "none", borderRadius: 16, padding: "18px", color: "#08011a",
              fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 18,
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              boxShadow: `0 12px 40px ${GREEN}30`,
            }}>
              <Users size={20} /> Join as Volunteer <ChevronRight size={20} />
            </button>

            <FeatureNote color={GREEN}>A dedicated volunteer onboarding system helps build a stronger community network.</FeatureNote>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 4 – IMPACT ──────────────────────────────────────────────────────
function StatCard({ value, suffix, label, color, start }: {
  value: number; suffix: string; label: string; color: string; start: boolean;
}) {
  const count = useCountUp(value, 2500, start);
  return (
    <div style={{ ...glassStyle, padding: 36, textAlign: "center", position: "relative", overflow: "hidden" }}
      onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-4px)")}
      onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
    >
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 0%, ${color}18, transparent 70%)` }} />
      <div style={{ fontFamily: "Poppins, sans-serif", fontSize: "clamp(2.4rem, 4vw, 3.2rem)", fontWeight: 900, color, lineHeight: 1, marginBottom: 8 }}>
        {count.toLocaleString()}{suffix}
      </div>
      <div style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#a89ec8" }}>{label}</div>
      <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 60, height: 3, background: color, borderRadius: 100, boxShadow: `0 0 16px ${color}` }} />
    </div>
  );
}

function ImpactSection() {
  const { ref, inView } = useInView(0.3);
  const secondaryStats = [
    { label: "Meals Distributed", value: "1,20,000+", color: ORANGE },
    { label: "Children Educated", value: "3,500+", color: PURPLE },
    { label: "Animals Rescued", value: "800+", color: GREEN },
    { label: "Women Empowered", value: "2,200+", color: BLUE },
    { label: "Trees Planted", value: "15,000+", color: GREEN },
    { label: "Skills Trained", value: "900+", color: ORANGE },
  ];

  return (
    <section id="impact" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${PURPLE}18, ${BLUE}12, transparent)` }} />
      <Orb color={BLUE} size={600} top="20%" left="30%" opacity={0.12} />
      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionLabel color={PURPLE}>Impact Dashboard</SectionLabel>
        <SectionHeading title="Our Numbers Speak" subtitle="Impact metrics showcase transparency and organizational success to donors and the community." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
          <StatCard value={50000} suffix="+" label="Beneficiaries Served" color={PURPLE} start={inView} />
          <StatCard value={200} suffix="+" label="Active Volunteers" color={BLUE} start={inView} />
          <StatCard value={28} suffix="" label="States Reached" color={ORANGE} start={inView} />
          <StatCard value={6} suffix="" label="Active Projects" color={GREEN} start={inView} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginTop: 24 }}>
          {secondaryStats.map(s => (
            <div key={s.label} style={{ ...glassStyle, padding: "18px 24px", display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 10, height: 10, background: s.color, borderRadius: "50%", boxShadow: `0 0 12px ${s.color}`, flexShrink: 0 }} />
              <div style={{ flex: 1, fontFamily: "Inter, sans-serif", fontSize: 14, color: "#a89ec8" }}>{s.label}</div>
              <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 16, color: "#fff" }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 5 – PROJECTS ────────────────────────────────────────────────────
function ProjectsSection() {
  return (
    <section id="projects" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      <Orb color={PURPLE} size={500} top="50%" left="85%" opacity={0.18} />
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionLabel color={PURPLE}>Project Showcase</SectionLabel>
        <SectionHeading title="Our Impact Initiatives" subtitle="Six transformative programs creating real change across communities in India." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {PROJECT_DATA.map(p => {
            const PIcon = p.Icon;
            return (
            <div key={p.name}
              style={{ ...glassStyle, overflow: "hidden", transition: "transform 0.3s, box-shadow 0.3s", cursor: "pointer" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 60px ${p.color}25`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ position: "relative", height: 200 }}>
                <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,1,26,0.9) 30%, transparent)" }} />
                <div style={{ position: "absolute", top: 14, right: 14, background: `${p.color}22`, border: `1px solid ${p.color}50`, borderRadius: 100, padding: "5px 12px" }}>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, color: p.color, textTransform: "uppercase", letterSpacing: "0.06em" }}>{p.badge}</span>
                </div>
                <div style={{ position: "absolute", bottom: 14, left: 14, display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 36, height: 36, background: `${p.color}30`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: p.color }}>
                    <PIcon size={20} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 15, color: "#fff" }}>{p.name}</div>
                    <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: p.color }}>{p.subtitle}</div>
                  </div>
                </div>
              </div>
              <div style={{ padding: "20px 24px 24px" }}>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#a89ec8", lineHeight: 1.65, margin: "0 0 16px" }}>{p.desc}</p>
                <button style={{
                  background: "transparent", border: `1px solid ${p.color}50`,
                  borderRadius: 10, padding: "8px 16px", color: p.color,
                  fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600,
                  cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = `${p.color}20`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
                >
                  Learn More <ExternalLink size={13} />
                </button>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 6 – EVENTS ──────────────────────────────────────────────────────
function EventsSection() {
  return (
    <section id="events" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      <Orb color={BLUE} size={400} top="20%" left="5%" opacity={0.15} />
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionLabel color={ORANGE}>Events &amp; Campaigns</SectionLabel>
        <SectionHeading title="Upcoming Events" subtitle="Regular event updates keep donors and volunteers engaged and connected to the cause." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {EVENT_DATA.map(ev => (
            <div key={ev.title}
              style={{ ...glassStyle, overflow: "hidden", transition: "transform 0.3s" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-5px)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <div style={{ position: "relative", height: 200 }}>
                <img src={ev.img} alt={ev.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,1,26,0.85), transparent)" }} />
                <div style={{ position: "absolute", top: 14, left: 14, background: `${ev.color}22`, border: `1px solid ${ev.color}50`, borderRadius: 100, padding: "4px 12px" }}>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, color: ev.color }}>{ev.type}</span>
                </div>
              </div>
              <div style={{ padding: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <Calendar size={14} color={ev.color} />
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: ev.color }}>{ev.date}</span>
                </div>
                <h4 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 17, color: "#fff", marginBottom: 10, lineHeight: 1.3 }}>{ev.title}</h4>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#a89ec8", lineHeight: 1.65, marginBottom: 18 }}>{ev.desc}</p>
                <button style={{
                  background: `${ev.color}18`, border: `1px solid ${ev.color}40`,
                  borderRadius: 10, padding: "9px 18px", color: ev.color,
                  fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600,
                  cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
                }}>
                  Register Now <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <FeatureNote color={ORANGE}>Regular event updates keep donors and volunteers engaged and remind them of ongoing organizational momentum.</FeatureNote>
      </div>
    </section>
  );
}

// ─── SECTION 7 – TESTIMONIALS ─────────────────────────────────────────────────
function TestimonialsSection() {
  const stars = [0, 1, 2, 3, 4];
  return (
    <section id="stories" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      <Orb color={PURPLE} size={500} top="30%" left="60%" opacity={0.15} />
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionLabel color={PURPLE}>Success Stories &amp; Testimonials</SectionLabel>
        <SectionHeading title="Voices of Change" subtitle="Real stories create emotional connections and build credibility with donors, volunteers, and supporters." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
          {TESTIMONIAL_DATA.map(t => (
            <div key={t.name}
              style={{ ...glassStyle, padding: 32, position: "relative", overflow: "hidden", transition: "transform 0.3s" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-4px)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <div style={{ position: "absolute", top: 20, right: 24, opacity: 0.15 }}>
                <Quote size={60} color={t.color} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                <img src={t.img} alt={t.name} style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover", border: `2px solid ${t.color}60` }} />
                <div>
                  <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 16, color: "#fff" }}>{t.name}</div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: t.color }}>{t.role}</div>
                </div>
                <div style={{ marginLeft: "auto", display: "flex", gap: 2 }}>
                  {stars.map(i => <Star key={i} size={14} fill={ORANGE} color={ORANGE} />)}
                </div>
              </div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#c8c0e8", lineHeight: 1.75, fontStyle: "italic", position: "relative", zIndex: 1 }}>
                "{t.quote}"
              </p>
              <div style={{ height: 3, background: `linear-gradient(90deg, ${t.color}, transparent)`, borderRadius: 100, marginTop: 24 }} />
            </div>
          ))}
        </div>

        <FeatureNote color={PURPLE}>Real stories create emotional connections and build credibility with donors and supporters.</FeatureNote>
      </div>
    </section>
  );
}

// ─── SECTION 8 – GALLERY ─────────────────────────────────────────────────────
function GallerySection() {
  return (
    <section id="gallery" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      <Orb color={GREEN} size={400} top="60%" left="50%" opacity={0.12} />
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionLabel color={GREEN}>Gallery Experience</SectionLabel>
        <SectionHeading title="Impact in Pictures" subtitle="A visual gallery demonstrates real-world impact and the human stories behind every initiative." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "200px 200px", gap: 16 }}>
          {GALLERY_DATA.map((img, i) => (
            <div key={i}
              style={{
                position: "relative", borderRadius: 20, overflow: "hidden",
                gridRow: img.tall ? "span 2" : "span 1",
                cursor: "pointer", transition: "transform 0.3s",
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            >
              <img src={img.src} alt={img.alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,1,26,0.75) 30%, transparent)" }}>
                <div style={{ position: "absolute", bottom: 16, left: 16, display: "flex", alignItems: "center", gap: 8 }}>
                  <Camera size={14} color={GREEN} />
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#fff", fontWeight: 600 }}>{img.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <FeatureNote color={GREEN}>A visual gallery demonstrates real-world impact and connects emotionally with site visitors.</FeatureNote>
      </div>
    </section>
  );
}

// ─── SECTION 9 – CONTACT ─────────────────────────────────────────────────────
function ContactRow({ Icon: CIcon, label, value, href, color }: {
  Icon: IconComponent; label: string; value: string; href: string | null; color: string;
}) {
  return (
    <div style={{ display: "flex", gap: 16, marginBottom: 24, alignItems: "flex-start" }}>
      <div style={{ width: 44, height: 44, background: "rgba(255,255,255,0.06)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <CIcon size={20} color={color} />
      </div>
      <div>
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#a89ec8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>{label}</div>
        {href ? (
          <a href={href} style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#fff", textDecoration: "none" }}
            onMouseEnter={e => (e.currentTarget.style.color = color)}
            onMouseLeave={e => (e.currentTarget.style.color = "#fff")}
          >{value}</a>
        ) : (
          <div style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#fff", lineHeight: 1.5 }}>{value}</div>
        )}
      </div>
    </div>
  );
}

function SocialButton({ Icon: SIcon, color, label }: { Icon: IconComponent; color: string; label: string }) {
  return (
    <button title={label} style={{
      width: 44, height: 44, background: `${color}18`,
      border: `1px solid ${color}40`, borderRadius: 14,
      display: "flex", alignItems: "center", justifyContent: "center",
      color, cursor: "pointer",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.background = `${color}30`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.background = `${color}18`; }}
    >
      <SIcon size={18} />
    </button>
  );
}

function ContactSection() {
  return (
    <section id="contact" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      <Orb color={ORANGE} size={400} top="30%" left="-5%" opacity={0.18} />
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionLabel color={ORANGE}>Contact &amp; Support</SectionLabel>
        <SectionHeading title="Get In Touch" subtitle="We're here to answer any questions about our programs, partnerships, and volunteer opportunities." />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
          <div style={{ ...glassStrongStyle, padding: 40 }}>
            <h3 style={{ fontFamily: "Poppins, sans-serif", fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 32 }}>InAmigos Foundation</h3>
            <ContactRow Icon={Mail} label="Email" value="support@inamigosfoundation.org.in" href="mailto:support@inamigosfoundation.org.in" color={PURPLE} />
            <ContactRow Icon={Phone} label="Phone" value="+91 6267309902" href="tel:+916267309902" color={BLUE} />
            <ContactRow Icon={MapPin} label="Address" value="Ward No. 5, Gram Post Sipat Ujwal Nagar, Bilaspur, Chhattisgarh – 495555" href={null} color={ORANGE} />
            <ContactRow Icon={Globe} label="Website" value="inamigosfoundation.org.in" href="#" color={GREEN} />

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 28, marginTop: 12 }}>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#a89ec8", marginBottom: 16 }}>Follow us on social media</p>
              <div style={{ display: "flex", gap: 12 }}>
                <SocialButton Icon={Instagram} color="#E1306C" label="Instagram" />
                <SocialButton Icon={Facebook} color="#1877F2" label="Facebook" />
                <SocialButton Icon={Twitter} color="#1DA1F2" label="Twitter" />
                <SocialButton Icon={Youtube} color="#FF0000" label="YouTube" />
              </div>
            </div>
          </div>

          <div>
            <div style={{ borderRadius: 20, overflow: "hidden", marginBottom: 20, position: "relative", height: 260 }}>
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=700&h=300&fit=crop&auto=format" alt="Bilaspur, Chhattisgarh" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${PURPLE}50, ${BLUE}30)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ ...glassStyle, padding: "14px 24px", display: "flex", alignItems: "center", gap: 10 }}>
                  <MapPin size={20} color={ORANGE} />
                  <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 14, color: "#fff" }}>Bilaspur, Chhattisgarh</span>
                </div>
              </div>
            </div>

            <div style={{ ...glassStyle, padding: 32 }}>
              <h4 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 17, color: "#fff", marginBottom: 20 }}>Send a Message</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {["Your Name", "Your Email"].map(ph => (
                  <input key={ph} placeholder={ph} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "13px 16px", color: "#fff", fontFamily: "Inter, sans-serif", fontSize: 14, outline: "none" }} />
                ))}
                <textarea placeholder="Your Message" rows={3} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "13px 16px", color: "#fff", fontFamily: "Inter, sans-serif", fontSize: 14, outline: "none", resize: "none" }} />
                <button style={{ background: `linear-gradient(135deg, ${PURPLE}, ${BLUE})`, border: "none", borderRadius: 14, padding: "15px", color: "#fff", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 16, cursor: "pointer", boxShadow: `0 8px 30px ${PURPLE}40` }}>
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 10 – ROADMAP ─────────────────────────────────────────────────────
function RoadmapSection() {
  return (
    <section id="roadmap" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, transparent, ${PURPLE}10, transparent)` }} />
      <Orb color={BLUE} size={500} top="30%" left="40%" opacity={0.12} />
      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionLabel color={GREEN}>Recommended Future Improvements</SectionLabel>
        <SectionHeading title="Digital Roadmap" subtitle="Strategic feature additions that will transform InAmigos Foundation's digital presence and community impact." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {IMPROVEMENT_DATA.map(item => {
            const IIcon = item.Icon;
            return (
            <div key={item.title}
              style={{ ...glassStyle, padding: 24, position: "relative", overflow: "hidden", transition: "transform 0.3s, box-shadow 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = `0 16px 50px ${item.color}25`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: item.color, boxShadow: `0 0 16px ${item.color}` }} />
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <div style={{ width: 42, height: 42, background: `${item.color}20`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", color: item.color }}>
                  <IIcon size={20} />
                </div>
                <div style={{ background: `${STATUS_COLORS[item.status]}20`, border: `1px solid ${STATUS_COLORS[item.status]}50`, borderRadius: 100, padding: "3px 10px" }}>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 700, color: STATUS_COLORS[item.status], textTransform: "uppercase", letterSpacing: "0.08em" }}>{item.status}</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                <CheckCircle2 size={16} color={item.color} style={{ flexShrink: 0, marginTop: 2 }} />
                <h4 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 14, color: "#fff", margin: 0, lineHeight: 1.3 }}>{item.title}</h4>
              </div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#a89ec8", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
            </div>
            );
          })}
        </div>

        <div style={{ ...glassStrongStyle, padding: "48px 64px", marginTop: 64, textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${PURPLE}20, ${BLUE}10, ${ORANGE}10)` }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 900, color: "#fff", marginBottom: 12 }}>
              Ready to Build the Future of InAmigos Foundation?
            </h2>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 16, color: "#a89ec8", maxWidth: 560, margin: "0 auto 32px" }}>
              This proposal outlines the digital transformation roadmap. Let's bring these features to life and create lasting impact together.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button style={{ background: `linear-gradient(135deg, ${PURPLE}, ${BLUE})`, border: "none", borderRadius: 16, padding: "16px 36px", color: "#fff", fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 17, cursor: "pointer", boxShadow: `0 12px 40px ${PURPLE}50`, display: "flex", alignItems: "center", gap: 10 }}>
                <Sparkles size={18} /> Approve Proposal
              </button>
              <button style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16, padding: "16px 36px", color: "#fff", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 17, cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
                <Heart size={18} color={ORANGE} /> Donate Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer() {
  const footerCols = [
    { title: "Projects", links: ["Project Seva", "Project Bachpanshala", "Project Jeev", "Project Udaan", "Project Prakriti", "Project Vikas"] },
    { title: "Get Involved", links: ["Volunteer", "Donate", "Corporate CSR", "Events", "Campaigns"] },
    { title: "Organization", links: ["About Us", "Impact Reports", "Team", "Transparency", "Contact"] },
  ];

  return (
    <footer style={{ background: "rgba(0,0,0,0.4)", borderTop: "1px solid rgba(255,255,255,0.12)", padding: "48px 24px 32px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, background: `linear-gradient(135deg, ${PURPLE}, ${BLUE})`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Heart size={20} color="#fff" fill="#fff" />
              </div>
              <div>
                <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 16, color: "#fff" }}>InAmigos Foundation</div>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: GREEN, letterSpacing: "0.08em" }}>Creating Impact Together</div>
              </div>
            </div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#a89ec8", lineHeight: 1.7, maxWidth: 280 }}>
              A grassroots NGO dedicated to creating lasting positive change in communities across India through education, health, environment, and social welfare.
            </p>
          </div>
          {footerCols.map(col => (
            <div key={col.title}>
              <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 16 }}>{col.title}</div>
              {col.links.map(l => (
                <div key={l} style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#a89ec8", marginBottom: 10, cursor: "pointer" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#a89ec8")}
                >{l}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#a89ec8", margin: 0 }}>
            © 2025 InAmigos Foundation. All rights reserved. | 80G &amp; FCRA Registered
          </p>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#6056a0", margin: 0 }}>
            Website Feature Proposal — Digital Transformation 2025
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: BG, minHeight: "100vh", color: "#f0eeff", overflowX: "hidden" }}>
      <style>{`* { scrollbar-width: none; } *::-webkit-scrollbar { display: none; }`}</style>
      <Nav />
      <Hero />
      <DonationSection />
      <VolunteerSection />
      <ImpactSection />
      <ProjectsSection />
      <EventsSection />
      <TestimonialsSection />
      <GallerySection />
      <ContactSection />
      <RoadmapSection />
      <Footer />
    </div>
  );
}
