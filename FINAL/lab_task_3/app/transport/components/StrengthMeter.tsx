
function StrengthMeter({ password }: { password: string }) {

    let strength = 0;

    if (password.length >= 8) {
        strength++;
    }

    if (/[A-Z]/.test(password)) {
        strength++;
    }

    if (/[0-9]/.test(password)) {
        strength++;
    }

    if (/[!@#$%^&*]/.test(password)) {
        strength++;
    }

    return (
        <div className="mb-4">

            <p className="text-sm font-medium mb-2">
                Password Strength:
                {strength === 0 && " None"}
                {strength === 1 && " Weak"}
                {strength === 2 && " Medium"}
                {strength === 3 && " Strong"}
                {strength === 4 && " Very Strong"}
            </p>

            <div className="flex gap-1">

                <div className={`h-2 flex-1 rounded ${strength >= 1 ? "bg-red-500" : "bg-gray-200"}`}></div>

                <div className={`h-2 flex-1 rounded ${strength >= 2 ? "bg-yellow-500" : "bg-gray-200"}`}></div>

                <div className={`h-2 flex-1 rounded ${strength >= 3 ? "bg-green-500" : "bg-gray-200"}`}></div>

                <div className={`h-2 flex-1 rounded ${strength >= 4 ? "bg-blue-500" : "bg-gray-200"}`}></div>

            </div>

        </div>
    );
}

export default StrengthMeter;
