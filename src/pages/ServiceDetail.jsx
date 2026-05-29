import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Star } from "lucide-react";

// THIS OBJECT STORES EVERYTHING ABOUT EVERY SERVICE
const serviceContent = {
  "servicenow": {
    title: "ServiceNow Solutions",
    subtitle: "Enterprise Transformation",
    detail: "We specialize in end-to-end ServiceNow implementation, customization, and support. Our approach focuses on making your digital workflows faster and more efficient.",
    points: ["ITSM Implementation", "CMDB Health & Cleanup", "Automated Workflow Engine", "Custom App Development"],
    impact: "99% Process Accuracy"
  },
  "mobile-dev": {
    title: "Mobile App Development",
    subtitle: "iOS & Android Engineering",
    detail: "Building high-performance, user-centric mobile applications using React Native and Flutter. We focus on scalability and seamless user experiences.",
    points: ["Cross-Platform Apps", "Native Performance", "App Store Management", "User Interface Design"],
    impact: "1M+ App Interactions"
  },
  "web-dev": {
    title: "Web Development",
    subtitle: "Modern Digital Stacks",
    detail: "Crafting fast, SEO-optimized, and secure websites that drive business growth. From landing pages to complex dashboards, we build it all.",
    points: ["React & Next.js", "Headless CMS Integration", "Cloud-Native Hosting", "API First Architecture"],
    impact: "100% Responsive Design"
  },
  "digital-marketing": {
    title: "Digital Marketing",
    subtitle: "Strategic Growth",
    detail: "Scale your online presence with data-backed marketing strategies including SEO, social media management, and paid advertising.",
    points: ["Technical SEO Audits", "Paid Search (SEM)", "Social Media Branding", "Content Conversion"],
    impact: "300% ROI Increase"
  },
  "bpo-services": {
    title: "BPO Services",
    subtitle: "Operational Efficiency",
    detail: "Optimize your back-office and business processes to save costs and increase accuracy. We handle the operations so you can focus on the core business.",
    points: ["Data Management", "Inbound Support", "Operational Scaling", "Resource Management"],
    impact: "40% Cost Reduction"
  },
  "voice-process": {
    title: "Voice Process",
    subtitle: "Technical Support",
    detail: "Professional 24/7 technical assistance and customer care. Our team ensures high-quality communication and global client satisfaction.",
    points: ["24/7 Helpdesk", "Multilingual Support", "Inbound/Outbound Care", "Issue Resolution Expert"],
    impact: "24/7 Availability"
  }
};

const ServiceDetail = () => {
  const { id } = useParams();
  const data = serviceContent[id];

  if (!data) return <div className="p-20 text-center">Service Not Found</div>;

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* BACK BUTTON */}
        <Link to="/services" className="inline-flex items-center gap-2 text-sky-400 mb-12 hover:gap-4 transition-all">
          <ArrowLeft size={16} />
          <span className="text-[10px] font-black uppercase tracking-widest">Back to Services</span>
        </Link>

        {/* CONTENT */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="text-sky-400 font-black tracking-[0.4em] text-[10px] uppercase mb-4 block">
            {data.subtitle}
          </span>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-10 leading-[0.8] uppercase">
            {data.title}
          </h1>
          
          <div className="grid md:grid-cols-3 gap-12 border-t border-white/10 pt-16">
            <div className="md:col-span-2">
              <p className="text-slate-300 text-xl md:text-2xl font-light mb-12 leading-relaxed">
                {data.detail}
              </p>

              <h3 className="text-white font-black uppercase text-xs tracking-widest mb-8">Capabilities</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.points.map((p, i) => (
                  <div key={i} className="flex items-center gap-4 text-lg font-bold">
                    <CheckCircle2 className="text-sky-500" size={24} /> {p}
                  </div>
                ))}
              </div>
            </div>

            {/* IMPACT CARD */}
            <div className="bg-white/5 border border-white/10 p-10 rounded-[3rem] h-fit text-center flex flex-col items-center">
              <Star className="text-sky-500 mb-4" size={32} />
              <span className="text-4xl font-black mb-2">{data.impact}</span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50">Business Impact</span>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default ServiceDetail;