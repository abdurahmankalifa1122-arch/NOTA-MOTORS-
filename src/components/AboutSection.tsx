import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import executiveSedanImg from '../assets/images/vehicle_executive_sedan_1796128477628.jpg';
import { BUSINESS_INFO } from '../data/vehicles';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Showroom Photograph */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden bg-[#DCE5ED] border border-[#AEBBC7]/40 shadow-[0_18px_44px_-16px_rgba(16,43,70,0.16)] aspect-[4/3]">
              {!imgError ? (
                <img
                  src={executiveSedanImg}
                  alt="Modern pearl white sedan outside a glass automotive facility"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#DCE5ED] text-[#102B46] font-semibold">
                  NOTA MOTORS
                </div>
              )}
            </div>
          </div>

          {/* Concise Brand Introduction */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#4B6278] mb-3">
              About NOTA MOTORS
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#102B46] [text-wrap:balance] mb-5">
              Dedicated to Quality Vehicles and Attentive Service
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#3E5266] leading-relaxed mb-8">
              <p>
                NOTA MOTORS is an automotive dealership in Ethiopia focused on helping customers discover quality vehicles and receive professional automotive service.
              </p>
              <p>
                Whether you are searching for a versatile SUV, a refined sedan, a luxury vehicle, a capable 4x4, or a dependable pickup truck, our team provides clear guidance and responsive support so you can move forward with confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#DCE5ED] mb-8">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#102B46] mb-1">
                  Tailored Consultation
                </h3>
                <p className="text-xs sm:text-sm text-[#4B6278] leading-relaxed">
                  Direct assistance matching vehicle categories and specifications to how you drive.
                </p>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#102B46] mb-1">
                  Direct Communication
                </h3>
                <p className="text-xs sm:text-sm text-[#4B6278] leading-relaxed">
                  Reach our team directly by phone or WhatsApp for prompt answers and availability updates.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#102B46] hover:bg-[#193E62] rounded-xl transition-colors duration-150 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#102B46] bg-[#DCE5ED]/75 hover:bg-[#DCE5ED] rounded-xl transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
