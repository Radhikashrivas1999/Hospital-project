import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

export default function Doctors() {
    let { id } = useParams();

    let [doctors, setDoctors] = useState([
        {
            id: 1,
            name: "Dr. Aman Singh",
            poster: "data:image/jpeg;base64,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",
            specialty: "Cardiologist ",
            experience: "5 years",
            dId: [1, 3, 5]
        },
        
        {
            id: 2,
            name: "Dr. Neha Verma",
            poster: "data:image/jpeg;base64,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",
            specialty: "Dermatologist",
            experience: "7 years",
            dId: [2, 3]
        },
        {
            id: 3,
            name: "Dr. Rajesh Kumar",
            poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4IkK8LeM_JT3PEKwusHe_Cv2mzvC2kA3KKg&s",
            specialty: "Neurologist",
            experience: "10 years",
            dId: [3, 4, 6]
        }
    ]);

    const doctorList = doctors.filter(doctor =>
        doctor.dId.includes(parseInt(id))
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-10">
            <h1 className="text-4xl font-bold text-center mb-6 text-blue-700 drop-shadow">
                Doctors List
            </h1>

            <hr className="border-gray-300 mb-10 w-1/2 mx-auto" />


            <div className="container mx-auto px-4">
                {doctorList.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                        {doctorList.map((doctor) => (
                            <div
                           
                                key={doctor.id}
                                className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition transform hover:-translate-y-2 overflow-hidden border border-gray-300"
                            >
                                <img src={doctor.poster} alt={doctor.name} className="w-full h-56 object-cover"/>

                                <div className="p-6">
                                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                                        {doctor.name}
                                    </h2>

                                    <p className="text-gray-700 mb-1">
                                        <span className="font-semibold text-blue-600">Specialty:</span> {doctor.specialty}
                                    </p>

                                    <p className="text-gray-700">
                                        <span className="font-semibold text-blue-600">Experience:</span> {doctor.experience}
                                    </p>

                                    <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition shadow-md">
                                        Book Appointment
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-gray-600 mt-10 text-lg">
                        No doctors available for this category.
                    </p>
                )}
            </div>
        </div>
    );
    
}
