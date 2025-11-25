import React from 'react'
import useNavigation from '../hooks/use-navigation';


function Route({pathname, children}) {
    const {currentPath}= useNavigation();

    if(currentPath===pathname){
        return children;
    }else{
        return null;
    }
   
}

export default Route