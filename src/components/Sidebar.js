import React from 'react'
import Link from './Link'

function Sidebar() {
  const labels = [{
    label:'Dropdown' , path:'/'
  },
  {
    label:'Buttons' , path:'/buttons'
  },
  {
    label:'Accordion' , path:'/accordion'
  },
  {
    label:'Modals' , path:'/modals'
  }
]


//    const renderedLinks = 

  return <div className='sticky top-0 overflow-y-scroll flex flex-col items-start'> 
       {labels.map((item) => { 
        return <div key={item.path}>
                <Link to={item.path} className={'mb-3'}>{item.label}</Link>
            </div>
    })}
        </div>

    
  
}

export default Sidebar