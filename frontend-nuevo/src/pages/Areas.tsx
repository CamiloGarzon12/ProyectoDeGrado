import { useAreas } from '../hooks/useAreas';

import { AreasHeader }
from '../sections/areas/AreasHeader';

import { AreaList }
from '../sections/areas/AreaList';

import "../assets/css/areas.css";

const Areas = () => {

    const { areas } = useAreas();

    return (

        <section className="view-container">

            <AreasHeader />

            <AreaList
                areas={areas}
            />

        </section>
    );
};

export default Areas;