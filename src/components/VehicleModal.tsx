import { Check, MessageCircle, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BUSINESS_INFO, type SampleVehicle } from '../data/vehicles';

interface VehicleModalProps {
  vehicle: SampleVehicle | null;
  onClose: () => void;
  onRequestQuote: (vehicle: SampleVehicle) => void;
}

export function VehicleModal({
  vehicle,
  onClose,
  onRequestQuote,
}: VehicleModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [vehicle?.id]);

  useEffect(() => {
    if (!vehicle) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  const whatsappUrl = `${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(
    `Hello NOTA MOTORS, I would like to inquire about the ${vehicle.year} ${vehicle.name} (${vehicle.categoryLabel}).`
  )}`;

  const specItems = [
    { label: 'Model Year', value: String(vehicle.year), mono: true },
    { label: 'Body Style', value: vehicle.specs.bodyStyle, mono: false },
    { label: 'Drivetrain', value: vehicle.specs.drivetrain, mono: false },
    { label: 'Transmission', value: vehicle.specs.transmission, mono: false },
    { label: 'Fuel Options', value: vehicle.specs.fuelType, mono: false },
    { label: 'Seating Capacity', value: vehicle.specs.seating, mono: true },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#102B46]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#AEBBC7]/50 shadow-[0_28px_70px_-15px_rgba(16,43,70,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close vehicle details"
          className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/95 text-[#102B46] border border-[#AEBBC7]/60 hover:bg-[#DCE5ED] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B46]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Vehicle Photo */}
        <div className="aspect-[16/9] w-full bg-[#DCE5ED] overflow-hidden">
          {!imgError ? (
            <img
              src={vehicle.image}
              alt={vehicle.alt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#DCE5ED] text-[#102B46] font-semibold">
              {vehicle.name}
            </div>
          )}
        </div>

        {/* Vehicle Details */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4B6278] mb-2">
            <span>Sample Showcase Vehicle</span>
            <span aria-hidden="true">·</span>
            <span className="font-[family-name:var(--font-mono)] tabular-nums">
              {vehicle.year}
            </span>
            <span aria-hidden="true">·</span>
            <span>{vehicle.categoryLabel}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
            <div>
              <h3
                id="vehicle-modal-title"
                className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#102B46]"
              >
                {vehicle.name}
              </h3>
              <p className="text-sm text-[#4B6278] mt-0.5">{vehicle.model}</p>
            </div>
            <div className="sm:text-right shrink-0">
              <span className="block text-xs uppercase tracking-wider text-[#6B8094]">
                Availability & Price
              </span>
              <span className="text-base font-bold text-[#102B46]">
                {vehicle.priceDisplay}
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#3E5266] leading-relaxed mb-6">
            {vehicle.description}
          </p>

          {/* Specification Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
            {specItems.map((item) => (
              <div
                key={item.label}
                className="p-3.5 rounded-xl bg-[#F7FAFC] border border-[#DCE5ED]"
              >
                <span className="block text-[11px] font-medium uppercase tracking-wider text-[#6B8094]">
                  {item.label}
                </span>
                <span
                  className={`block text-sm font-semibold text-[#102B46] mt-0.5 ${
                    item.mono ? 'font-[family-name:var(--font-mono)] tabular-nums' : ''
                  }`}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Highlights */}
          <div className="mb-7">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4B6278] mb-3">
              Showcase Notes
            </h4>
            <ul className="space-y-2">
              {vehicle.highlights.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-2.5 text-sm text-[#3E5266]"
                >
                  <Check className="w-4 h-4 text-[#102B46] shrink-0 mt-0.5" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="pt-5 border-t border-[#DCE5ED] flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => onRequestQuote(vehicle)}
              className="flex-1 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#102B46] hover:bg-[#193E62] rounded-xl transition-colors cursor-pointer"
            >
              Inquire About This Model
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#102B46] bg-[#DCE5ED] hover:bg-[#AEBBC7]/55 rounded-xl transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#102B46] bg-white border border-[#AEBBC7] hover:bg-[#F7FAFC] rounded-xl transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
