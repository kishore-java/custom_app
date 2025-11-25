import { useEffect, useState , useRef } from "react"
import {GoChevronDown} from 'react-icons/go';
import Panel from "./Panel";

function Dropdown({options , selection, onSelect}) {
  
     const [isOpen , SetIsOpen] = useState(false);
     const divEl   = useRef();
     useEffect(() => {
        const handler= (event)=> {
               if(divEl.current && !divEl.current.contains(event.target)){
                SetIsOpen(false);
               }
        }

        document.addEventListener('click', handler , true);

        return () => {
            document.removeEventListener('click', handler);
        }
     },[ ])
    
     const handleSelectedOption = (option) => {
        console.log('option selected' , option);
        // closedropdown
         SetIsOpen(false);
        // get the value of the selected option
        onSelect(option.value);
     }
     const renderedOptions = options.map((option) => {
          return <div key={option.value} onClick={() => handleSelectedOption(option)}>
            {option.label}
          </div>
    })
    const handleClick=()=>{
        console.log('dropdown clicked');
        SetIsOpen(!isOpen)
    }

    return <div className="w-48 relative">
        <Panel ref={divEl} onClick={handleClick} className="flex justify-between items-center cursor-pointer">{selection ? selection : 'Select...'}
            <GoChevronDown className={`text-lg ${isOpen ? 'transform rotate-180' : ''}`} />
        </Panel>
       { isOpen && <Panel className="absolute top-full">{renderedOptions}</Panel>}
    </div>
    
}

export default Dropdown;