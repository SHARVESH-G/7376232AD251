import React, { useState } from 'react'
import notificationFetcher from '../../utils/notificationFetcher'

const SearchBar = () => {

    const [time, setTime] = useState("Time ↓")
    const [type, setType] = useState("Type ↓")

    const changeTime = () => {
        if (time === "Time ↓"){
            setTime("Time ↑")
        }else setTime("Time ↓")
    }
    const changeType = () => {
        if (type === "Type ↓"){
            setType("Type ↑")
        }else setType("Type ↓")
    }

    const data = notificationFetcher()

    return (
        <div>
            <div>
                <button onClick={changeTime}>{time}</button>
                <button onClick={changeType}>{type}</button>
            </div>
            <div>{data}</div>
        </div>
    )
}

export default SearchBar