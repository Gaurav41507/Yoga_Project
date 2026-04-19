import React from "react";
import { FiX, FiMail, FiPhone, FiMapPin, FiClock, FiDollarSign } from "react-icons/fi";
import { useGetTherapistById } from "../../Services/AdminapiHook";

export default function TherapistProfileModal({ therapist, onClose }) {
    const { data: therapistData, isLoading } = useGetTherapistById(
        therapist.id,
        true
    );

    const services = therapistData?.services || [];
    const languages = therapistData?.languages || [];
    const availability = therapistData?.availability || [];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                {/* HEADER */}
                <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center z-10">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            {therapist.full_name}
                        </h2>
                        <p className="text-sm text-gray-500">{therapist.role_type}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <FiX size={24} />
                    </button>
                </div>

                {isLoading ? (
                    <div className="p-8 text-center text-gray-500">
                        Loading profile...
                    </div>
                ) : (
                    <div className="p-6 space-y-6">
                        {/* BASIC INFO */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InfoCard icon={<FiMail />} label="Email" value={therapist.email} />
                            <InfoCard icon={<FiPhone />} label="Phone" value={therapist.phone_number} />
                            <InfoCard
                                icon={<FiMapPin />}
                                label="Location"
                                value={therapist.location || "Not specified"}
                            />
                            <InfoCard
                                icon={<FiClock />}
                                label="Experience"
                                value={`${therapist.years_of_experience} years`}
                            />
                            <InfoCard
                                icon={<FiDollarSign />}
                                label="Consultation Fee"
                                value={`₹${therapist.consultation_fee}`}
                            />
                            <InfoCard
                                label="Consultation Mode"
                                value={therapist.consultation_mode}
                            />
                        </div>

                        {/* BIO */}
                        {therapist.bio && (
                            <div className="bg-gray-50 rounded-lg p-4">
                                <h3 className="font-semibold text-gray-900 mb-2">Bio</h3>
                                <p className="text-gray-700 text-sm">{therapist.bio}</p>
                            </div>
                        )}

                        {/* SERVICES */}
                        {services.length > 0 && (
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3">Services Offered</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {services.map((service) => (
                                        <div
                                            key={service.id}
                                            className="bg-emerald-50 border border-emerald-200 rounded-lg p-3"
                                        >
                                            <p className="font-medium text-emerald-900">
                                                {service.service_name}
                                            </p>
                                            {service.price && (
                                                <p className="text-sm text-emerald-700">₹{service.price}</p>
                                            )}
                                            {service.duration_minutes && (
                                                <p className="text-xs text-emerald-600">
                                                    {service.duration_minutes} minutes
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* LANGUAGES */}
                        {languages.length > 0 && (
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3">Languages</h3>
                                <div className="flex flex-wrap gap-2">
                                    {languages.map((lang, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                                        >
                                            {lang.language}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* AVAILABILITY */}
                        {availability.length > 0 && (
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3">Availability</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {availability.map((slot, index) => (
                                        <div
                                            key={index}
                                            className="bg-purple-50 border border-purple-200 rounded-lg p-3 flex justify-between items-center"
                                        >
                                            <span className="font-medium text-purple-900">
                                                {slot.day_of_week}
                                            </span>
                                            <span className="text-sm text-purple-700">
                                                {slot.start_time.slice(0, 5)} - {slot.end_time.slice(0, 5)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* CERTIFICATIONS */}
                        {therapist.certifications && (
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-3">Certifications</h3>
                                <p className="text-gray-700 text-sm">{therapist.certifications}</p>
                            </div>
                        )}

                        {/* STATUS */}
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Status:</span>
                            <span
                                className={`px-3 py-1 rounded-full text-xs font-medium ${therapist.is_active
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                    }`}
                            >
                                {therapist.is_active ? "Active" : "Inactive"}
                            </span>
                        </div>
                    </div>
                )}

                {/* FOOTER */}
                <div className="sticky bottom-0 bg-white border-t px-6 py-4">
                    <button
                        onClick={onClose}
                        className="w-full px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

function InfoCard({ icon, label, value }) {
    return (
        <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
                {icon && <span className="text-gray-500">{icon}</span>}
                <span className="text-xs text-gray-500 font-medium">{label}</span>
            </div>
            <p className="text-sm text-gray-900 font-medium">{value}</p>
        </div>
    );
}
