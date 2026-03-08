import { Check, ShieldCheck, Zap, Crown } from "lucide-react";
import Sidebar from "../../components/common/Sidebar";

const HRPayments = () => {
    const plans = [
        {
            name: "Basic Vintage",
            price: "₹4,999",
            duration: "/month",
            features: ["3 Active Job Postings", "Standard Support", "Basic Applicant Tracking", "7 Day Visibility"],
            icon: Zap,
            color: "text-blue-600",
            bg: "bg-blue-50"
        },
        {
            name: "Premium Reserve",
            price: "₹12,499",
            duration: "/month",
            features: ["10 Active Job Postings", "Priority Merit Review", "Direct Email Access", "30 Day Visibility", "Featured Institution Badge"],
            icon: ShieldCheck,
            color: "text-[#722F37]",
            bg: "bg-red-50",
            recommended: true
        },
        {
            name: "Grand Cru Elite",
            price: "₹24,999",
            duration: "/month",
            features: ["Unlimited Postings", "Dedicated Account Manager", "AI Talent Matching", "Custom Branding", "Early Access to New Merits"],
            icon: Crown,
            color: "text-amber-600",
            bg: "bg-amber-50"
        }
    ];

    return (
        <div className="min-h-screen bg-[#FDF2F2]/30 flex font-serif">
            {/* Sidebar */}
            <Sidebar />

            {/* Right Content */}
            <div className="flex flex-col w-full min-h-screen md:ml-64">
                
                {/* Page Content */}
                <main className="flex-grow px-4 sm:px-8 md:px-12 py-10 pt-20 md:pt-10">
                    <div className="mb-12 text-center">
                        <h1 className="text-3xl md:text-5xl font-bold text-[#4A0E0E] mb-4">
                            Subscription Vintages
                        </h1>
                        <p className="text-gray-600 font-sans italic max-w-2xl mx-auto">
                            "Choose a plan that reflects your institution's commitment to academic excellence."
                        </p>
                    </div>

                    {/* Pricing Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
                        {plans.map((plan, idx) => (
                            <div 
                                key={idx} 
                                className={`relative bg-white rounded-3xl p-8 shadow-sm border transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                                    plan.recommended ? 'border-[#722F37] border-2' : 'border-gray-100'
                                }`}
                            >
                                {plan.recommended && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#722F37] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest font-sans">
                                        Most Popular
                                    </div>
                                )}

                                <div className={`w-14 h-14 ${plan.bg} ${plan.color} rounded-2xl flex items-center justify-center mb-6`}>
                                    <plan.icon size={28} />
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1 mb-6">
                                    <span className="text-3xl font-black text-[#4A0E0E] font-sans">{plan.price}</span>
                                    <span className="text-gray-400 text-sm font-sans">{plan.duration}</span>
                                </div>

                                <ul className="space-y-4 mb-8 font-sans">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                                            <Check size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button className={`w-full py-4 rounded-xl font-bold font-sans transition-all ${
                                    plan.recommended 
                                    ? 'bg-[#722F37] text-white shadow-lg hover:bg-[#4A0E0E]' 
                                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                                }`}>
                                    Select This Plan
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="bg-[#4A0E0E] rounded-3xl p-8 text-center text-white shadow-xl max-w-4xl mx-auto">
                        <h3 className="text-xl font-bold mb-2">Need a custom solution for your University?</h3>
                        <p className="text-amber-100/70 text-sm mb-6 font-sans">Contact our concierge team for Enterprise-grade recruitment services.</p>
                        <button className="bg-amber-400 text-[#4A0E0E] px-8 py-3 rounded-full font-bold font-sans hover:bg-amber-500 transition shadow-lg">
                            Talk to an Academic Advisor
                        </button>
                    </div>
                </main>

                {/* Footer */}
                <footer className="bg-white border-t border-red-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-sm font-sans">
                        <div>
                            <h3 className="font-bold text-[#4A0E0E] mb-4 uppercase tracking-widest text-xs">Registry</h3>
                            <ul className="space-y-3 text-gray-500">
                                <li><a href="/" className="hover:text-[#722F37] transition-colors">Portal Home</a></li>
                                <li><a href="/jobs" className="hover:text-[#722F37] transition-colors">Global Vacancies</a></li>
                                <li><a href="/about" className="hover:text-[#722F37] transition-colors">Our Philosophy</a></li>
                                <li><a href="/contact" className="hover:text-[#722F37] transition-colors">Inquiry Desk</a></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-bold text-[#4A0E0E] mb-4 uppercase tracking-widest text-xs">Concierge</h3>
                            <p className="text-[#722F37] font-bold text-lg mb-1">+91 93471 18061</p>
                            <p className="text-gray-400 text-xs">Available Mon-Sat: 9AM - 6PM IST</p>
                        </div>

                        <div>
                            <h3 className="font-bold text-[#4A0E0E] mb-4 uppercase tracking-widest text-xs">Headquarters</h3>
                            <p className="text-gray-500 leading-relaxed">
                                EduWine Recruitment Cellar,<br />
                                Prestige Tower, Madhapur,<br />
                                Hyderabad, TS – 500 081
                            </p>
                        </div>
                    </div>

                    <div className="bg-[#4A0E0E] text-amber-50/50 text-center py-6 text-xs px-4">
                        <p>© 2026 EduWine. Fine Education aged to perfection. All Rights Reserved.</p>
                        <p className="mt-1 font-bold text-amber-400/30">Developed By – MerQ Digisol</p>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default HRPayments;