import React from 'react';
import { useLocation } from 'react-router-dom';

function Confirmation() {
    const location = useLocation();
    const { train_name, train_number, source, destination, arrival, departure, duration, passengers, phoneNumber, email } = location.state || {};

    return (
        <div className="bg-[#e0e0e0] flex min-h-screen w-full justify-center items-start py-10 px-4 md:px-6 lg:px-10">
            <div className="bg-[#ffffff] w-full sm:w-11/12 md:w-4/5 lg:w-2/3 xl:w-1/2 p-6 md:p-10 rounded-xl shadow-md">
                <div className="font-medium text-xl md:text-2xl text-[#42A047] wrap-break-word">
                    {train_name} ({train_number})
                </div>
                <div className="flex flex-col md:flex-row justify-between mt-2 font-medium text-sm md:text-base">
                    <div className="mb-1 md:mb-0">{departure} | {source}</div>
                    <div className="mb-1 md:mb-0">{duration}</div>
                    <div>{arrival} | {destination}</div>
                </div>

                <p className="text-[#42A047] mt-5 font-medium">
                    Congratulations! Your {passengers.length} ticket{passengers.length > 1 ? 's' : ''} has been confirmed.
                </p>

                <div className="overflow-x-auto mt-5">
                    <table className="table-auto border-collapse border border-gray-300 w-full text-left min-w-[400px]">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="border border-gray-300 p-2">#</th>
                                <th className="border border-gray-300 p-2">Name</th>
                                <th className="border border-gray-300 p-2">Age</th>
                                <th className="border border-gray-300 p-2">Gender</th>
                            </tr>
                        </thead>
                        <tbody>
                            {passengers.map((passenger, index) => (
                                <tr key={index}>
                                    <td className="border border-gray-300 p-2">{index + 1}</td>
                                    <td className="border border-gray-300 p-2">{passenger.name}</td>
                                    <td className="border border-gray-300 p-2">{passenger.age}</td>
                                    <td className="border border-gray-300 p-2">{passenger.gender}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-6">
                    <h2 className="font-medium text-xl text-[#42A047] mb-2">Contact Details</h2>
                    <p><span className="font-medium">Phone:</span> {phoneNumber}</p>
                    <p><span className="font-medium">Email:</span> {email}</p>
                </div>

                <p className="text-[#42A047] mt-5 font-medium">Happy and Safe Journey!</p>
                <a className="text-[#42A047] mt-5 underline inline-block" href="/">Click here to redirect to home page</a>
            </div>
        </div>
    );
}

export default Confirmation;
