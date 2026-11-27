interface Props {
    titulo: string;
    valor: number;
}

const DashboardRow = ({
    titulo,
    valor
}: Props) => {

    return (

        <div className="dashboard-card">
            <div className="dashboard-info">
                <span>{titulo}</span>
                <strong>{valor}</strong>
            </div>

        </div>
    );
};

export default DashboardRow;