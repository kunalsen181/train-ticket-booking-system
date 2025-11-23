import { createContext, useContext } from "react";
import data from "./data.json"

const TrainContext = createContext();

export const TrainProvider = ({children}) => {
    return (
        <TrainContext.Provider value={data}>
            {children}
        </TrainContext.Provider>
    );
};

export const useTrains = () => useContext(TrainContext);