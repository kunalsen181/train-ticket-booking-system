import React from 'react'
import { useLocation } from 'react-router-dom'
import { useTrains } from '../store/TrainCotext';
import TrainsCard from '../components/TrainsCard';

function Trains() {

  const location = useLocation();
  const { source, destination} = location.state || {};
  const data = useTrains();
  const { trains } = data;

  const filteredTrain = trains.filter(train => train.source_alias.some(s => s.toLowerCase() === source.toLowerCase()) && train.destination_alias.some(d => d.toLowerCase() === destination.toLowerCase()));
  console.log(filteredTrain);

  const s = source.charAt(0).toUpperCase() + source.slice(1);
  const d = destination.charAt(0).toUpperCase() + destination.slice(1);

  return (
    <div className='w-full min-h-screen flex items-center flex-col bg-[#e0e0e0] pb-10'>
      <div className='flex flex-col justify-start w-[50%]'>
        <h1 className='mt-5 text-3xl font-medium'>{s} to {d} Trains</h1>
        <p className='text-[#5E616E]'>{filteredTrain.length} Trains found between {s} to {d}</p>
      </div>
      {filteredTrain.length === 0 && (<p className='text-black mt-[15%] text-2xl'>No Trains Available in this Route...</p>)}
      {filteredTrain.map((train, index) => (
        <TrainsCard train={train}  key={index} />
      ))}
    </div>
  )
}

export default Trains
