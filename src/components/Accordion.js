import React from 'react';
function Accordion ({items}){

    const [expandedIndex, setExpandedIndex] = React.useState(-1);

    // const handleClick = (nextindex) => {
    //     if(expandedIndex === nextindex){
    //         return setExpandedIndex(-1);
    //     }
    //     setExpandedIndex(nextindex);
    // }
    const handleClick = (nextindex) => {
        setExpandedIndex((currentIndex) =>{
            if(currentIndex === nextindex){
                return -1;
            }
            return nextindex;
        })
    }

const renderedItems = items.map((item, index) => {
    const isExpanded = index === expandedIndex;
    const icon = isExpanded ? '▼' : '►';

    return(
        <div key={item.id}>
        <div onClick={() => handleClick(index)} className="flex p-3 bg-gray-50 border-b items-center cursor-pointer">{item.title} {icon}</div>
           {isExpanded && <div className="border-b p-5">{item.content}</div>}
        </div>
    )
})

    return(
        <div className="bordrer-x border-t rounded">
            {renderedItems}
        </div>
    )
}

export default Accordion