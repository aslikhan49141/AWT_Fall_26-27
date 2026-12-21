
type PassCardProps = {
    fullName: string;
    studentId: string;
    route: string;
    pickupSlot: string;
    months: string;
    onReset: () => void;
};

function PassCard({
    fullName,
    studentId,
    route,
    pickupSlot,
    months,
    onReset
}: PassCardProps) {

    const totalFee = Number(months) * 1500;

    return (
        <div className="max-w-lg mx-auto bg-white shadow-lg rounded-xl p-6 border border-gray-300">

            <h1 className="text-2xl font-bold text-green-700 text-center mb-4">
                Application Successful!
            </h1>

            <p className="text-center text-gray-900 mb-6">
                Your AIUB Transport Pass has been submitted successfully.
            </p>

            <div className="space-y-3 text-gray-900">

                <p>
                    <strong>Full Name:</strong> {fullName}
                </p>

                <p>
                    <strong>Student ID:</strong> {studentId}
                </p>

                <p>
                    <strong>Route:</strong> {route}
                </p>

                <p>
                    <strong>Pickup Slot:</strong> {pickupSlot}
                </p>

                <p>
                    <strong>Duration:</strong> {months} month(s)
                </p>

                <p className="text-lg font-bold text-blue-900">
                    Total Fee: {totalFee} Tk
                </p>

            </div>

            <button
                onClick={onReset}
                className="w-full mt-6 bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-900 font-semibold"
            >
                Apply Again
            </button>

        </div>
    );
}

export default PassCard;
