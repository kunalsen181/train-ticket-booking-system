import React from 'react';

function PassengerDetails({ index, passenger, handleChange }) {
    return (
        <div className="mt-3 flex flex-col md:flex-row gap-3 md:gap-5">
            <input
                type="text"
                placeholder="Name"
                value={passenger.name}
                onChange={(e) => handleChange(index, 'name', e.target.value)}
                className="border focus:outline-none p-2 rounded-[10px] w-full md:w-1/3"
            />
            <input
                type="number"
                placeholder="Age"
                value={passenger.age}
                onChange={(e) => handleChange(index, 'age', e.target.value)}
                className="border focus:outline-none p-2 rounded-[10px] w-full md:w-1/3"
            />
            <select
                value={passenger.gender}
                onChange={(e) => handleChange(index, 'gender', e.target.value)}
                className="border focus:outline-none p-2 rounded-[10px] w-full md:w-1/4"
            >
                <option value="">Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
            </select>
        </div>
    );
}

export default PassengerDetails;
