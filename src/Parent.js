import React from 'react';
import Child from './Child';

function Parent(){
    return (
        <div>
         <h1>Welcome to the Parent component!</h1>
         <Child name="John" />
         </div>
        );
}
export default Parent;

