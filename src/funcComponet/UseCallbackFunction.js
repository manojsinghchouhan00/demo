import React, { memo } from 'react'

 function UseCallbackFunction({ name,getData }) {


    console.log("Rerender...",getData());
    return (
        <div>
            <h1>React Callbackfunction component my name is : {name},and age is : {getData()}</h1>
        </div>
    )
}

export default memo(UseCallbackFunction)
