
type FormFieldProps = {
    label: string;
    name: string;
    type?: string;
    value: string;
    placeholder?: string;
    error?: string;
    touched: boolean;
    onChange: (value: string) => void;
    onBlur: () => void;
};

function FormField({
    label,
    name,
    type = "text",
    value,
    placeholder,
    error,
    touched,
    onChange,
    onBlur
}: FormFieldProps) {

    return (
        <div className="mb-4">

            <label className="block mb-1 font-semibold text-gray-900">
                {label}
            </label>

            <input
                type={type}
                name={name}
                value={value}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                className="w-full border border-gray-400 rounded-lg p-2 text-gray-900 placeholder:text-gray-500"
            />

            {touched && error && (
                <p className="text-red-700 text-sm mt-1 font-medium">
                    {error}
                </p>
            )}

        </div>
    );
}

export default FormField;
