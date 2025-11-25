import React from 'react'
import Accordion from '../components/Accordion';

function AccordionPage() {

    const items=[       
        {id: 'asdfsadf', title: 'Can I use React on a project?', content: 'You can use React on any project you want. It is maintained by Facebook and a community of individual developers and companies.'
        },
        {id: 'asdfsadf2', title: 'Can I use React on a project?', content: 'You can use React on any project you want. It is maintained by Facebook and a community of individual developers and companies.'
        },
        {id: 'asdfsadf3', title: 'Can I use React on a project?', content: 'You can use React on any project you want. It is maintained by Facebook and a community of individual developers and companies.'
        }
    ]
  return (
    <div><Accordion items={items}/></div>
  )
}

export default AccordionPage