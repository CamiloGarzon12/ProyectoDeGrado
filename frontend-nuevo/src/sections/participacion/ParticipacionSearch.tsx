export const ParticipacionSearch = ({ busqueda, setBusqueda }: any) => {

    return (

        <section className="search-bar-container">

            <div className="search-wrapper">

                <div className="input-with-icon">

                    <i className="fa-solid fa-magnifying-glass search-icon"></i>

                    <input
                        placeholder="Buscar participación..."
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                    />

                </div>

            </div>

        </section>
    );
};