import { React, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function TrainsCard({ train }) {
    const [book, setBook] = useState(false);
    const navigate = useNavigate();

    function bookHandler() {
        navigate("/booking", {
            state: {
                train_name: train.train_name,
                train_number: train.train_number,
                source: train.source,
                destination: train.destination,
                arrival: train.arrival,
                departure: train.departure,
                duration: train.duration
            }
        });
    }

    return (
        <div className="w-full flex justify-center items-center flex-col bg-[#e0e0e0] py-5 px-2">
            <div className="w-full sm:w-11/12 md:w-3/4 lg:w-1/2 p-4 bg-white rounded-xl shadow-md">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div className="text-sm md:text-base font-medium mb-2 md:mb-0">
                        <span className="mr-2">{train.train_number}</span>
                        <span>{train.train_name}</span>
                    </div>
                    <div className="text-sm md:text-base">{train.days}</div>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-2 text-sm md:text-base">
                    <span>{train.departure} {train.source}</span>
                    <span className="my-1 md:my-0">{train.duration}</span>
                    <span>{train.arrival} {train.destination}</span>
                </div>

                <div className="mt-5 overflow-x-auto no-scrollbar">
                    <div className="flex gap-3 min-w-max cursor-pointer" onClick={() => setBook(!book)}>
                        {train.class.map((c, index) => (
                            <div key={index} className="shrink-0 h-20 w-32 rounded-xl bg-[#EDF9ED] p-2 border border-[#B3D9B5]">
                                <div className="flex justify-between text-xs md:text-sm font-medium">
                                    <span>{c}</span>
                                    <span>₹{train.price[c]}</span>
                                </div>
                                <div className="text-[#42A047] font-bold mt-1 text-sm">AVL 47</div>
                                <div className="text-[#42A047] text-xs md:text-sm">Available</div>
                            </div>
                        ))}
                    </div>
                </div>

                {book && (
                    <button className="border border-[#42A047] p-2 rounded-xl mt-4 w-full md:w-auto" onClick={bookHandler}>
                        Book Now
                    </button>
                )}
            </div>
        </div>
    );
}

export default TrainsCard;
