 

import Button from '../components/Button';
import {GoBell, GoCloudDownload, GoDatabase} from 'react-icons/go';

function ButtonPage() {

  const handleClick = () => {
    console.log('Button clicked');
  }
  const handleMouseOver = () => {
    console.log('Button hovered');
  }
  return (
    <div className="App">
        <div>
          <Button primary rounded outline onClick={handleClick} >
            <GoBell/>
            click
            </Button>
        </div>
        <div>
          <Button secondary onMouseOver={handleMouseOver}>add</Button>
        </div>
        <div>
          <Button success rounded>fine</Button>
        </div>
        <div>
          <Button warning  >
            <GoDatabase />
            error
            </Button>
        </div>
        <div>
          <Button danger outline >
            <GoCloudDownload />
            danger</Button>
        </div>
    </div>
  );
}

export default ButtonPage;
