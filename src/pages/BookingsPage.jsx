
import React, { useState } from 'react';


const BookingsPage = () => {
    const [captchaAnswer, setCaptchaAnswer] = useState('');
    // State to hold all form data
    const [formData, setFormData] = useState({
        contactFirstName: '',
        contactLastName: '',
        emailAddress: '',
        phone: '',
        companyOrganization: '',
        address: '',
        city: '',
        stateProvince: '',
        zipCode: '',
        country: '',
        organizationWebsite: '',
        organizationPhone: '',
        eventType: '',
        eventName: '',
        expectedAttendance: '',
        closestAirportStation: '',
        eventWebsite: '',
        appearanceType: '',
        venueName: '',
        venueAddress: '',
        venueCity: '',
        venueStateProvince: '',
        venueZipCode: '',
        venueCountry: '',
        eventDate: '',
        eventTimezone: '',
        eventStartTime: '',
        speakerStartTime: '',
        setDuration: '',
        additionalNotes: '',
    });



    const handleSubmit = async (e) => {
        e.preventDefault();
        if (parseInt(captchaAnswer) !== 5) {
            alert('Incorrect captcha. Please try again.');
            return;
        }

        try {
            const res = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const result = await res.json();

            if (res.ok) {
                alert('Thank you! Your booking request has been submitted.');
                // Reset form after successful submission
                setFormData({
                    contactFirstName: '',
                    contactLastName: '',
                    emailAddress: '',
                    phone: '',
                    companyOrganization: '',
                    address: '',
                    city: '',
                    stateProvince: '',
                    zipCode: '',
                    country: '',
                    organizationWebsite: '',
                    organizationPhone: '',
                    eventType: '',
                    eventName: '',
                    expectedAttendance: '',
                    closestAirportStation: '',
                    eventWebsite: '',
                    appearanceType: '',
                    venueName: '',
                    venueAddress: '',
                    venueCity: '',
                    venueStateProvince: '',
                    venueZipCode: '',
                    venueCountry: '',
                    eventDate: '',
                    eventTimezone: '',
                    eventStartTime: '',
                    speakerStartTime: '',
                    setDuration: '',
                    additionalNotes: '',
                });
                setCaptchaAnswer('');
            } else {
                alert(result.error || 'Submission failed.');
            }
        } catch (err) {
            console.error(err);
            alert('Network error. Please try again.');
        }
    };

    return (
        <div className="pt-24 pb-20 bg-white text-secondary">
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">BOOKINGS</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Thank you for your interest in having Dr. Tiffany K. Jordan speak at your event. Please fill out the form below to request a booking.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8">
                    {/* Contact Information */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-secondary border-b border-gray-200 pb-2">Contact Information</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Contact First Name</label>
                                <input type="text" required className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Contact Last Name</label>
                                <input type="text" required className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Email Address</label>
                                <input type="email" required className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Phone</label>
                                <input type="tel" required className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                        </div>
                    </div>

                    {/* Organization Information */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-secondary border-b border-gray-200 pb-2">Organization Information</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-500 mb-1">Company/Organization</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-500 mb-1">Address</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">City</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">State/Province</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Zip Code</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Country</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-500 mb-1">Organization Website</label>
                                <input type="url" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Organization Phone</label>
                                <input type="tel" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                        </div>
                    </div>

                    {/* Event Details */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-secondary border-b border-gray-200 pb-2">Event Details</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-500 mb-1">Event Type</label>
                                <select className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors">
                                    <option value="">Select Type</option>
                                    <option value="conference">Conference</option>
                                    <option value="service">Church Service</option>
                                    <option value="workshop">Workshop</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-500 mb-1">Event Name</label>
                                <input type="text" required className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Expected Attendance</label>
                                <input type="number" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Closest Airport / Station</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Event Website</label>
                                <input type="url" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Appearance Type</label>
                                <select className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors">
                                    <option value="">Select Type</option>
                                    <option value="in-person">In Person</option>
                                    <option value="virtual">Virtual</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Venue Details */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-secondary border-b border-gray-200 pb-2">Venue Details</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Venue Name</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-500 mb-1">Venue Address</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Venue City</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Venue State/Province</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Venue Zip Code</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Venue Country</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                        </div>
                    </div>

                    {/* Timing */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-secondary border-b border-gray-200 pb-2">Timing</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Event Date</label>
                                <input type="date" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Event Timezone</label>
                                <input type="text" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Event Start Time</label>
                                <input type="time" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">The Speaker&apos;s Start Time</label>
                                <input type="time" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-500 mb-1">Set Duration (In Minutes)</label>
                                <input type="number" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors" />
                            </div>
                        </div>
                    </div>

                    {/* Additional Notes */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-secondary border-b border-gray-200 pb-2">Additional Notes</h3>
                        <div>
                            <label className="block text-sm font-bold text-gray-500 mb-1">Additional Notes for Booking</label>
                            <textarea rows="4" className="w-full border-b-2 border-primary/50 focus:border-primary outline-none py-2 bg-transparent transition-colors"></textarea>
                        </div>
                    </div>

                    {/* Captcha and Submit */}
                    <div className="flex flex-col md:flex-row items-center justify-end gap-6 pt-8">
                        <div className="flex items-center gap-4">
                            <label className="font-bold text-gray-500">2 + 3 =</label>
                            <input
                                type="text"
                                value={captchaAnswer}
                                onChange={(e) => setCaptchaAnswer(e.target.value)}
                                className="w-20 border-b-2 border-primary/50 focus:border-primary outline-none py-2 text-center"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-blue-400 text-white px-10 py-3 font-bold uppercase tracking-widest hover:bg-blue-500 transition-all duration-300 rounded-full"
                        >
                            REQUEST BOOKING
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookingsPage;
