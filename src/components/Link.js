import React from 'react'
import classNames from 'classnames';
 import useNavigation from '../hooks/use-navigation';

function Link({to , children , className}) {

      const {navigate , currentPath}= useNavigation();

      const classes = classNames("text-blue-500" ,className , currentPath === to && "font-bold border-l-4 border-blue-500 pl-2" );



     const handleClick=(e)=>{
        if( e.metaKey || e.ctrlKey){
            return;
        }
        e.preventDefault();
        navigate(to);
    }
    return <a href={to} className={classes} onClick={handleClick}>{children}</a>
      
}

export default Link