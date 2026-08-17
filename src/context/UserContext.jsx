import React, { createContext } from 'react'
export const DataContext = createContext()
const userData = {
    username: "ANANYA SINGH",
    age: 21,
    city: "PRAYAGRAJ"
}
const UserContext = ({ children }) => {
    return (
        <DataContext.Provider value={userData}>
            {children}
        </DataContext.Provider>
    )
}
export default UserContext