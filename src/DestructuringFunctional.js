import {useState} from "react";

function  DestructuringFunctional(){

    const [fullName, setFullName]= useState({
        firstName:'yamini',
        lastName: 'marella'

    });
     const { firstName,lastName} =fullName;

    return(
        <div>
          {firstName} - {lastName}
        </div>
    );
}




export default DestructuringFunctional;