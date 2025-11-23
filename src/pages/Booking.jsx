import { React, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PassengerDetails from '../components/PassengerDetails';
import Warning from '../components/Warning';

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const { train_name, train_number, source, destination, arrival, departure, duration } = location.state || {};
  const [passengers, setPassengers] = useState([{ name: '', age: '', gender: '' }]);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [warning, setWarning] = useState(false);

  const addPassenger = () => {
    setPassengers([...passengers, { name: '', age: '', gender: '' }]);
  }

  const handleChange = (index, field, value) => {
    const updatedPassengers = [...passengers];
    updatedPassengers[index][field] = value;
    setPassengers(updatedPassengers);
  }

  const handleSubmit = () => {
    const allPassengersValid = passengers.every(p =>
      p.name.trim() !== "" &&
      p.age.trim() !== "" &&
      p.gender.trim() !== ""
    );
    if (phoneNumber && email && allPassengersValid) {
      navigate("/confirmation", {
        state: {
          passengers,
          phoneNumber,
          email,
          train_name,
          train_number,
          source,
          destination,
          arrival,
          departure,
          duration
        }
      });
    } else {
      setWarning(true);
    }
  }

  return (
    <div className="bg-[#e0e0e0] flex min-h-screen w-full justify-center items-start py-10 px-4 md:px-6 lg:px-10">
      <div className="bg-[#ffffff] w-full sm:w-11/12 md:w-4/5 lg:w-2/3 xl:w-1/2 p-6 md:p-10 rounded-xl shadow-md">
        <div className="font-medium text-xl md:text-2xl text-[#42A047] wrap-break-word">{train_name} ({train_number})</div>
        <div className="flex flex-col md:flex-row justify-between mt-2 font-medium text-sm md:text-base">
          <div className="mb-1 md:mb-0">{departure} | {source}</div>
          <div className="mb-1 md:mb-0">{duration}</div>
          <div>{arrival} | {destination}</div>
        </div>

        <h1 className="mt-6 font-medium text-xl md:text-2xl mb-4">Passenger Details</h1>
        {passengers.map((passenger, index) => (
          <PassengerDetails key={index} index={index} passenger={passenger} handleChange={handleChange} />
        ))}
        <div
          className="text-[#42A047] font-medium mt-3 cursor-pointer"
          onClick={addPassenger}
        >
          + Add Passenger
        </div>

        <h1 className="mt-6 font-medium text-xl md:text-2xl mb-3">Contact Details</h1>
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            placeholder="Mobile Number"
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="border focus:outline-none p-2 rounded-[10px] w-full md:w-1/2"
          />
          <input
            type="text"
            placeholder="Email Address"
            onChange={(e) => setEmail(e.target.value)}
            className="border focus:outline-none p-2 rounded-[10px] w-full md:w-1/2"
          />
        </div>

        <button
          className="border border-[#42A047] p-2 rounded-xl mt-4 bg-[#42A047] text-white w-full md:w-auto"
          onClick={handleSubmit}
        >
          Submit
        </button>

        {warning && <Warning />}
      </div>
    </div>
  );
}

export default Booking;
