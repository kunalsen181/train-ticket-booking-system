import { React, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Warning from './Warning';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { AiOutlineCalendar } from 'react-icons/ai';

function SearchForm() {
    const navigate = useNavigate();
    const [source, setSource] = useState("");
    const [destination, setDestination] = useState("");
    const [travelDate, setTravelDate] = useState("");
    const [warning, setWarning] = useState(false);

    function submitHandler() {
        if (source && destination && travelDate) {
            navigate("/trains", {
                state: {
                    source: source.trim(),
                    destination: destination.trim(),
                }
            });
        } else {
            setWarning(true);
        }
    }

    return (
        <div className='min-h-screen w-full flex items-center justify-center flex-col font-bold gap-10 px-4 md:px-10'>
            <div className='text-3xl text-center'>
                <h1 className='text-[rgba(66,160,71,1)]'>Train Ticket Booking</h1>
            </div>

            <div className='border-2 border-[#e5e7eb] text-lg md:text-2xl rounded-xl w-full max-w-5xl flex flex-col md:flex-row'>
                <input
                    type="text"
                    placeholder='From'
                    className='focus:outline-none border-b md:border-b-0 md:border-r border-[#eaeaea] p-4 md:p-5 w-full md:w-1/4 text-gray-500'
                    onChange={(e) => setSource(e.target.value)}
                />
                <input
                    type="text"
                    placeholder='To'
                    className='focus:outline-none border-b md:border-b-0 md:border-r border-[#eaeaea] p-4 md:p-5 w-full md:w-1/4 text-gray-500'
                    onChange={(e) => setDestination(e.target.value)}
                />
                <div className='relative w-full md:w-1/4 border-b md:border-b-0 md:border-r border-[#eaeaea]'>
                    <DatePicker
                        selected={travelDate}
                        onChange={(date) => setTravelDate(date)}
                        placeholderText="Departure Date"
                        className='focus:outline-none p-4 md:p-5 w-full placeholder:text-[#B4B8C0] text-gray-500'
                        dateFormat="dd/MM/yyyy"
                        minDate={new Date()}
                    />
                    <AiOutlineCalendar className='absolute right-4 top-4 md:top-5 text-gray-500 pointer-events-none' />
                </div>

                <button
                    className='p-4 md:p-5 w-full rounded-bl-xl md:w-1/4 bg-[rgba(66,160,71,1)] text-white rounded-br-xl md:rounded-r-xl mt-2 md:mt-0 md:rounded-bl-none'
                    onClick={submitHandler}>
                    Search
                </button>
            </div>

            {warning && <Warning />}
        </div>
    );
}

export default SearchForm;
